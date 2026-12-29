package in.academichub.pilot;

import android.app.Activity;
import android.content.Context;
import android.content.SharedPreferences;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;


import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.security.KeyStore;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.GCMParameterSpec;
import javax.net.ssl.HttpsURLConnection;

/** Firebase public API key and project identifier are build configuration.
 * Credentials go directly to Firebase Auth; the refresh token stays in the native keystore envelope.
 */
final class AccessBridge {
    private final WebView web;
    private final Context context;
    private final SharedPreferences preferences;
    private final EntitledContent content;
    private static final String INDEX = "https://appassets.androidplatform.net/index.html";
    private static final String FULL = "https://appassets.androidplatform.net/entitled/index.html";
    private final ExecutorService background = Executors.newSingleThreadExecutor();
    private static final String ALIAS = "academic-hub-account";
    private static final String TOKEN = "account.refresh";

    AccessBridge(Activity context, WebView web) {
        this.web = web;
        this.context = context.getApplicationContext();
        preferences = context.getSharedPreferences("academic-account", Context.MODE_PRIVATE);
        content = new EntitledContent(context);
    }

    @JavascriptInterface public boolean configured() {
        return !BuildConfig.FIREBASE_PUBLIC_KEY.isEmpty() && !BuildConfig.FIREBASE_PROJECT_ID.isEmpty();
    }

    @JavascriptInterface public String edition() { return BuildConfig.HUB_EDITION; }

    boolean shareable() { return BuildConfig.HUB_EDITION.equals("shareable"); }

    InputStream openContent(String relative) throws Exception {
        // Compatible app code updates can override older cached archives after authorization.
        content.activeDirectory();
        switch (relative) {
            case "crystal.css":
            case "access-view.mjs":
                return context.getAssets().open(relative);
            case "pilot.mjs":
            case "practice-studio.mjs":
            case "practice-gaps.mjs":
                return context.getAssets().open("entitled-ui/" + relative);
            default:
                return content.open(relative);
        }
    }

    String startPage() {
        return shareable() && !preferences.getString(TOKEN, "").isEmpty() && content.resume() ? FULL : INDEX;
    }

    void verifyCachedAccess() {
        if (!configured() || !shareable() || preferences.getString(TOKEN, "").isEmpty()) return;
        background.execute(() -> {
            try {
                JSONObject status = session().status();
                if (!content.refresh(status.optString("uid"), "approved".equals(status.optString("status")))) showPreview();
            } catch (AccessFailure denied) {
                // An explicit access error from the service ends the local grant.
                if (denied.status == 400 || denied.status == 401 || denied.status == 403) {
                    content.disable();
                    showPreview();
                } else if (!content.resume()) {
                    showPreview();
                }
            } catch (Exception unavailable) {
                if (!content.resume()) showPreview();
            }
        });
    }

    private void showPreview() {
        web.post(() -> { if (FULL.equals(web.getUrl())) web.loadUrl(INDEX); });
    }

    @JavascriptInterface public String platform() {
        return "Android";
    }

    @JavascriptInterface public void send(String id, String operation, String data) {
        if (id == null || !id.matches("[0-9]{1,12}") || data == null || data.length() > 4096) return;
        background.execute(() -> {
            JSONObject result;
            try {
                result = execute(operation, new JSONObject(data));
            } catch (Exception failure) {
                result = new JSONObject();
                try { result.put("error", failure instanceof AccessFailure ? failure.getMessage() :
                        "Could not connect. Please try again."); } catch (Exception ignored) {}
            }
            final String javascript = "window.__academicAccessReply?.(" + JSONObject.quote(id) + ","
                    + result.toString().replace("\u2028", "\\u2028").replace("\u2029", "\\u2029") + ")";
            web.post(() -> web.evaluateJavascript(javascript, null));
        });
    }

    private JSONObject execute(String action, JSONObject input) throws Exception {
        if (!configured()) throw new AccessFailure("Online access is unavailable in this build.");
        switch (action) {
            case "signIn":
            case "signUp":
                return signIn(input, "signUp".equals(action));
            case "signOut":
                preferences.edit().remove(TOKEN).apply();
                content.disable();
                showPreview();
                return new JSONObject();
            case "verification":
                if (!shareable()) throw new AccessFailure("This action is available in the Shareable edition.");
                return verification(input.optBoolean("resend"));
            case "status":
                FirestoreLicenses account = session();
                return shareable() ? account.status()
                    : new JSONObject().put("administrator", account.administrator());
            case "redeem":
                if (!shareable()) throw new AccessFailure("Activate licenses in the Shareable edition.");
                session().redeem(input);
                return new JSONObject();
            case "download":
                if (!shareable()) throw new AccessFailure("This edition already includes course material.");
                FirestoreLicenses reader = session();
                JSONObject manifest = reader.manifest();
                content.install(reader.uid, manifest.getString("sha256"), destination -> reader.download(manifest, destination));
                web.post(() -> web.loadUrl(FULL));
                return new JSONObject();
            case "licenses":
                requireMasterEdition();
                return new JSONObject().put("licenses", session().list());
            case "initialize":
                requireMasterEdition();
                session().initialize();
                return new JSONObject();
            case "assign":
            case "revoke":
            case "restore":
            case "reset":
                requireMasterEdition();
                session().manage(action, input);
                return new JSONObject();
            default:
                throw new AccessFailure("Unknown operation.");
        }
    }

    private void requireMasterEdition() throws AccessFailure {
        if (!BuildConfig.HUB_EDITION.equals("master")) throw new AccessFailure("Administrator access required.");
    }

    private JSONObject signIn(JSONObject input, boolean create) throws Exception {
        if (create && !BuildConfig.HUB_EDITION.equals("shareable")) throw new AccessFailure("Account creation is unavailable.");
        JSONObject credentials = new JSONObject()
                .put("email", input.getString("email").trim())
                .put("password", input.getString("password"))
                .put("returnSecureToken", true);
        JSONObject tokens = authRequest(create ? "signUp" : "signInWithPassword", credentials);
        if (shareable()) {
            content.disable();
            showPreview();
        }
        saveToken(tokens.getString("refreshToken"));
        if (!create) return new JSONObject();
        try {
            sendVerification(tokens.getString("idToken"));
            return new JSONObject().put("emailSent", true);
        } catch (Exception deliveryFailure) {
            // The account already exists. Keep the session so it can retry sending.
            return new JSONObject().put("emailSent", false);
        }
    }

    private JSONObject authRequest(String method, JSONObject body) throws Exception {
        String base = "https://identitytoolkit.googleapis.com/v1/accounts:";
        return request(base + method + "?key=" + encode(BuildConfig.FIREBASE_PUBLIC_KEY), body, null, null);
    }

    private void sendVerification(String token) throws Exception {
        authRequest("sendOobCode", new JSONObject().put("requestType", "VERIFY_EMAIL").put("idToken", token));
    }

    private JSONObject verification(boolean resend) throws Exception {
        String token = refreshTokens().getString("id_token");
        JSONObject user = authRequest("lookup", new JSONObject().put("idToken", token))
                .getJSONArray("users").getJSONObject(0);
        boolean verified = user.optBoolean("emailVerified");
        if (resend && !verified) {
            try {
                sendVerification(token);
            } catch (Exception deliveryFailure) {
                throw new AccessFailure("Could not send a new verification email. Wait a moment and try again.");
            }
        }
        return new JSONObject().put("verified", verified);
    }

    private FirestoreLicenses session() throws Exception {
        JSONObject tokens = refreshTokens();
        return new FirestoreLicenses(tokens.getString("id_token"), tokens.getString("user_id"));
    }

    private JSONObject refreshTokens() throws Exception {
        String envelope = preferences.getString(TOKEN, "");
        if (envelope.isEmpty()) throw new AccessFailure("Sign in to continue.");
        String token;
        try {
            String[] parts = envelope.split(":", 2);
            Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
            cipher.init(Cipher.DECRYPT_MODE, encryptionKey(), new GCMParameterSpec(128, Base64.decode(parts[0], Base64.NO_WRAP)));
            token = new String(cipher.doFinal(Base64.decode(parts[1], Base64.NO_WRAP)), StandardCharsets.UTF_8);
        } catch (Exception invalid) {
            preferences.edit().remove(TOKEN).apply();
            throw new AccessFailure("Sign in again to continue.");
        }
        final String url = "https://securetoken.googleapis.com/v1/token?key=" + encode(BuildConfig.FIREBASE_PUBLIC_KEY);
        JSONObject tokens = request(url, null, null, "grant_type=refresh_token&refresh_token=" + encode(token));
        if (!tokens.getString("refresh_token").equals(token)) saveToken(tokens.getString("refresh_token"));
        return tokens;
    }

    private void saveToken(String token) throws Exception {
        Cipher cipher = Cipher.getInstance("AES/GCM/NoPadding");
        cipher.init(Cipher.ENCRYPT_MODE, encryptionKey());
        byte[] encrypted = cipher.doFinal(token.getBytes(StandardCharsets.UTF_8));
        preferences.edit().putString(TOKEN, Base64.encodeToString(cipher.getIV(), Base64.NO_WRAP)
                + ":" + Base64.encodeToString(encrypted, Base64.NO_WRAP)).apply();
    }

    private SecretKey encryptionKey() throws Exception {
        KeyStore keyStore = KeyStore.getInstance("AndroidKeyStore");
        keyStore.load(null);
        SecretKey key = (SecretKey) keyStore.getKey(ALIAS, null);
        if (key != null) return key;
        KeyGenerator generator = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore");
        generator.init(new KeyGenParameterSpec.Builder(ALIAS, KeyProperties.PURPOSE_ENCRYPT | KeyProperties.PURPOSE_DECRYPT)
                .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
                .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).build());
        return generator.generateKey();
    }

    private static String encode(String value) throws Exception {
        return URLEncoder.encode(value, "UTF-8");
    }

    static JSONObject request(String url, JSONObject body, String bearer, String form) throws Exception {
        HttpsURLConnection connection = (HttpsURLConnection) new URL(url).openConnection();
        connection.setConnectTimeout(9000);
        connection.setReadTimeout(9000);
        connection.setInstanceFollowRedirects(false);
        connection.setRequestProperty("Accept", "application/json");
        if (bearer != null) connection.setRequestProperty("Authorization", "Bearer " + bearer);
        try {
            if (body != null || form != null) {
                connection.setRequestMethod("POST");
                connection.setDoOutput(true);
                connection.setRequestProperty("Content-Type", form == null ? "application/json" : "application/x-www-form-urlencoded");
                try (java.io.OutputStream output = connection.getOutputStream()) {
                    output.write((form == null ? body.toString() : form).getBytes(StandardCharsets.UTF_8));
                }
            }
            int status = connection.getResponseCode();
            try (InputStream stream = status >= 200 && status < 300 ? connection.getInputStream() : connection.getErrorStream()) {
                ByteArrayOutputStream response = new ByteArrayOutputStream();
                byte[] chunk = new byte[4096];
                if (stream != null) for (int count; (count = stream.read(chunk)) != -1;) {
                    if (response.size() + count > 800000) throw new AccessFailure("Response exceeded the allowed size.");
                    response.write(chunk, 0, count);
                }
                JSONObject parsed = response.size() == 0 ? new JSONObject() : new JSONObject(response.toString("UTF-8"));
                if (status >= 200 && status < 300) return parsed;
                throw new AccessFailure(bearer == null ? "Could not sign in or verify this account." :
                        "Access could not be verified. Check your sign-in and try again.", status);
            }
        } finally {
            connection.disconnect();
        }
    }

    void destroy() { background.shutdownNow(); }

    static final class AccessFailure extends Exception {
        final int status;
        AccessFailure(String message) { this(message,0); }
        AccessFailure(String message,int status) { super(message);this.status=status; }
    }
}
