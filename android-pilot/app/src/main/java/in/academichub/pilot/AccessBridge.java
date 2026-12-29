package in.academichub.pilot;

import android.Manifest;
import android.app.Activity;
import android.content.pm.PackageManager;
import android.os.Build;
import android.content.Context;
import android.content.SharedPreferences;
import android.security.keystore.KeyGenParameterSpec;
import android.security.keystore.KeyProperties;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import com.google.firebase.messaging.FirebaseMessaging;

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

/** Firebase public project identifier and HTTPS API URL are build configuration.
 * Credentials go directly to Firebase Auth; the refresh token stays in the native keystore envelope.
 */
final class AccessBridge {
    private final Activity activity;
    private final WebView web;
    private final SharedPreferences preferences;
    private final EntitledContent content;
    private static final String INDEX = "https://appassets.androidplatform.net/index.html";
    private static final String FULL = "https://appassets.androidplatform.net/entitled/index.html";
    private final ExecutorService background = Executors.newSingleThreadExecutor();
    private static final String ALIAS = "academic-hub-account";
    private static final String TOKEN = "account.refresh";

    AccessBridge(Activity context, WebView web) {
        activity = context;this.web = web;
        preferences = context.getSharedPreferences("academic-account", Context.MODE_PRIVATE);
        content = new EntitledContent(context);
        if(notificationsConfigured() && FirebaseApp.getApps(context).isEmpty()){
            FirebaseApp.initializeApp(context,new FirebaseOptions.Builder()
                .setApplicationId(BuildConfig.FIREBASE_APP_ID).setProjectId(BuildConfig.FIREBASE_PROJECT_ID)
                .setGcmSenderId(BuildConfig.FIREBASE_SENDER_ID).setApiKey(BuildConfig.FIREBASE_PUBLIC_KEY).build());
        }
    }

    @JavascriptInterface public boolean configured() {
        return !BuildConfig.FIREBASE_PUBLIC_KEY.isEmpty() && !BuildConfig.ACCESS_API.isEmpty();
    }

    @JavascriptInterface public boolean notificationsConfigured() {
        return configured() && !BuildConfig.FIREBASE_APP_ID.isEmpty() && !BuildConfig.FIREBASE_PROJECT_ID.isEmpty()
                && !BuildConfig.FIREBASE_SENDER_ID.isEmpty();
    }

    @JavascriptInterface public void enableNotifications() {
        if (!notificationsConfigured() || preferences.getString(TOKEN, "").isEmpty()) return;
        activity.runOnUiThread(() -> {
            if (Build.VERSION.SDK_INT >= 33 && activity.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED)
                activity.requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS},27);
            else registerNotifications();
        });
    }

    void registerNotifications() {
        if(!notificationsConfigured() || !FirebaseMessaging.getInstance().isAutoInitEnabled()) {
            if(!notificationsConfigured())return;
            FirebaseMessaging.getInstance().setAutoInitEnabled(true);
        }
        FirebaseMessaging.getInstance().getToken().addOnSuccessListener(token -> {
            if(background.isShutdown())return;
            background.execute(()->{
                try{
                    request(BuildConfig.ACCESS_API + "/device",new JSONObject().put("token",token),refresh(),null);
                    preferences.edit().putString("notification.device",token).apply();
                }catch(Exception ignored){}
            });
        });
    }

    private void removeNotifications() {
        String token=preferences.getString("notification.device","");
        if(!token.isEmpty()) {
            try{request(BuildConfig.ACCESS_API + "/device/remove",new JSONObject().put("token",token),refresh(),null);}
            catch(Exception unavailable) { if(notificationsConfigured()) FirebaseMessaging.getInstance().deleteToken(); }
        }
        preferences.edit().remove("notification.device").apply();
        if(notificationsConfigured())FirebaseMessaging.getInstance().setAutoInitEnabled(false);
    }

    @JavascriptInterface public String edition() { return BuildConfig.HUB_EDITION; }

    boolean shareable() { return BuildConfig.HUB_EDITION.equals("shareable"); }

    InputStream openContent(String relative) throws Exception { return content.open(relative); }

    String startPage() {
        return shareable() && !preferences.getString(TOKEN, "").isEmpty() && content.resume() ? FULL : INDEX;
    }

    void verifyCachedAccess() {
        if (!configured() || !shareable() || preferences.getString(TOKEN, "").isEmpty()) return;
        background.execute(() -> {
            try {
                JSONObject status = request(BuildConfig.ACCESS_API + "/status", null, refresh(), null);
                if (!content.refresh(status.optString("uid"), "approved".equals(status.optString("status")))) showPreview();
            } catch (AccessFailure denied) {
                // An explicit access error from the service ends the local grant.
                if (denied.status == 400 || denied.status == 401 || denied.status == 403) { content.disable(); showPreview(); }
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
                removeNotifications();
                preferences.edit().remove(TOKEN).apply();
                content.disable();showPreview();
                return new JSONObject();
            case "status":
                return request(BuildConfig.ACCESS_API + "/status", null, refresh(), null);
            case "request":
                if (!BuildConfig.HUB_EDITION.equals("shareable")) throw new AccessFailure("Use the Shareable edition to request access.");
                return request(BuildConfig.ACCESS_API + "/request",
                        new JSONObject().put("name", input.getString("name")).put("platform", platform()), refresh(), null);
            case "download":
                if (!shareable()) throw new AccessFailure("This edition already includes course material.");
                String bearer = refresh();
                JSONObject status = request(BuildConfig.ACCESS_API + "/status", null, bearer, null);
                if (!"approved".equals(status.optString("status"))) throw new AccessFailure("Full access is required.");
                JSONObject source = request(BuildConfig.ACCESS_API + "/content", null, bearer, null);
                content.install(status.getString("uid"), source.getString("url"), source.getString("sha256"));
                web.post(() -> web.loadUrl(FULL));
                return new JSONObject();
            case "requests":
                requireMasterEdition();
                String url = BuildConfig.ACCESS_API + "/requests?status=" + encode(input.getString("status"));
                if (!input.isNull("cursor")) url += "&cursor=" + encode(input.getString("cursor"));
                return request(url, null, refresh(), null);
            case "requestDetail":
                requireMasterEdition();
                return request(BuildConfig.ACCESS_API + "/request-detail?uid=" + encode(input.getString("uid")), null, refresh(), null);
            case "decision":
                requireMasterEdition();
                return request(BuildConfig.ACCESS_API + "/decision",
                        new JSONObject().put("uid", input.getString("uid")).put("decision", input.getString("decision")), refresh(), null);
            default:
                throw new AccessFailure("Unknown operation.");
        }
    }

    private void requireMasterEdition() throws AccessFailure {
        if (!BuildConfig.HUB_EDITION.equals("master")) throw new AccessFailure("Administrator access required.");
    }

    private JSONObject signIn(JSONObject input, boolean create) throws Exception {
        if (create && !BuildConfig.HUB_EDITION.equals("shareable")) throw new AccessFailure("Account creation is unavailable.");
        final String base = "https://identitytoolkit.googleapis.com/v1/accounts:";
        final String suffix = "?key=" + encode(BuildConfig.FIREBASE_PUBLIC_KEY);
        JSONObject credentials = new JSONObject()
                .put("email", input.getString("email").trim())
                .put("password", input.getString("password"))
                .put("returnSecureToken", true);
        JSONObject tokens = request(base + (create ? "signUp" : "signInWithPassword") + suffix, credentials, null, null);
        if (create) {
            request(base + "sendOobCode" + suffix, new JSONObject()
                    .put("requestType", "VERIFY_EMAIL").put("idToken", tokens.getString("idToken")), null, null);
        } else {
            removeNotifications();
            if(shareable()){content.disable();showPreview();}
            saveToken(tokens.getString("refreshToken"));
        }
        return new JSONObject();
    }

    private String refresh() throws Exception {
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
        return tokens.getString("id_token");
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

    private static JSONObject request(String url, JSONObject body, String bearer, String form) throws Exception {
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
                    if (response.size() + count > 131072) throw new AccessFailure("Response exceeded the allowed size.");
                    response.write(chunk, 0, count);
                }
                JSONObject parsed = response.size() == 0 ? new JSONObject() : new JSONObject(response.toString("UTF-8"));
                if (status >= 200 && status < 300) return parsed;
                throw new AccessFailure(bearer == null ? "Could not sign in or verify this account." :
                        parsed.optString("message", "Access request failed."), status);
            }
        } finally {
            connection.disconnect();
        }
    }

    void destroy() { background.shutdownNow(); }

    private static final class AccessFailure extends Exception {
        final int status;
        AccessFailure(String message) { this(message,0); }
        AccessFailure(String message,int status) { super(message);this.status=status; }
    }
}
