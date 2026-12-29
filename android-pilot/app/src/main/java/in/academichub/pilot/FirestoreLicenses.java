package in.academichub.pilot;

import java.io.OutputStream;
import java.security.SecureRandom;
import java.util.Locale;

import android.util.Base64;

import org.json.JSONArray;
import org.json.JSONObject;

final class FirestoreLicenses {
    private static final SecureRandom RANDOM = new SecureRandom();
    static final int SLOT_COUNT = 40;
    static final int CHUNK_BYTES = 512 * 1024;
    private final String documents;
    private final String bearer;
    final String uid;

    FirestoreLicenses(String bearer, String uid) throws AccessBridge.AccessFailure {
        if (!uid.matches("[A-Za-z0-9:_-]{1,128}"))
            throw new AccessBridge.AccessFailure("Sign in again to continue.", 401);
        this.bearer = bearer;
        this.uid = uid;
        documents = "projects/" + BuildConfig.FIREBASE_PROJECT_ID + "/databases/(default)/documents";
    }

    private JSONObject request(String path, JSONObject body) throws Exception {
        return AccessBridge.request("https://firestore.googleapis.com/v1/" + documents + path, body, bearer, null);
    }

    private static JSONObject fields(JSONObject document) throws Exception {
        return document.getJSONObject("fields");
    }

    private static String value(JSONObject fields, String key) throws Exception {
        return fields.getJSONObject(key).getString("stringValue");
    }

    private static JSONObject strings(String... pairs) throws Exception {
        JSONObject fields = new JSONObject();
        for (int i = 0; i < pairs.length; i += 2) {
            fields.put(pairs[i], new JSONObject().put("stringValue", pairs[i + 1]));
        }
        return fields;
    }

    private JSONObject write(String path, JSONObject values, JSONObject precondition) throws Exception {
        return new JSONObject().put("update", new JSONObject().put("name", documents + "/" + path)
            .put("fields", values)).put("currentDocument", precondition);
    }

    private void commit(JSONArray writes) throws Exception {
        request(":commit", new JSONObject().put("writes", writes));
    }

    boolean administrator() throws Exception {
        try {
            request("/licenses?pageSize=1", null);
            return true;
        } catch (AccessBridge.AccessFailure failure) {
            if (failure.status == 403) return false;
            throw failure;
        }
    }

    JSONObject status() throws Exception {
        try {
            request("/licenseGrants/" + uid, null);
            return new JSONObject().put("status", "approved").put("uid", uid);
        } catch (AccessBridge.AccessFailure failure) {
            if (failure.status == 403) return new JSONObject().put("status", "unavailable");
            if (failure.status == 404) return new JSONObject().put("status", "preview");
            throw failure;
        }
    }

    JSONArray list() throws Exception {
        JSONObject response = request("/licenses?pageSize=40", null);
        JSONArray documents = response.optJSONArray("documents");
        JSONArray result = new JSONArray();
        if (documents == null) return result;
        for (int i = 0; i < documents.length(); i++) {
            JSONObject document = documents.getJSONObject(i);
            JSONObject data = fields(document);
            String path = document.getString("name");
            JSONObject license = new JSONObject().put("slot", path.substring(path.lastIndexOf('/') + 1));
            for (String key : new String[]{"code", "name", "email", "state"}) license.put(key, value(data, key));
            result.put(license);
        }
        return result;
    }

    void initialize() throws Exception {
        JSONArray existing = list();
        JSONArray writes = new JSONArray();
        for (int i = 1; i <= SLOT_COUNT; i++) {
            String slot = String.format(Locale.ROOT, "%02d", i);
            boolean found = false;
            for (int j = 0; j < existing.length(); j++) {
                if (slot.equals(existing.getJSONObject(j).getString("slot"))) found = true;
            }
            if (!found) writes.put(write("licenses/" + slot, available(), new JSONObject().put("exists", false)));
        }
        if (writes.length() > 0) commit(writes);
    }

    private static JSONObject available() throws Exception {
        byte[] random = new byte[16];
        RANDOM.nextBytes(random);
        StringBuilder code = new StringBuilder(32);
        for (byte b : random) code.append(String.format(Locale.ROOT, "%02x", b & 255));
        return strings("code", code.toString(), "state", "available", "email", "", "name", "", "owner", "");
    }

    void manage(String action, JSONObject input) throws Exception {
        String slot = input.getString("slot");
        if (!slot.matches("0[1-9]|[1-3][0-9]|40")) throw new AccessBridge.AccessFailure("Invalid license slot.");
        String path = "licenses/" + slot;
        JSONObject document = request("/" + path, null);
        JSONObject data = fields(document);
        switch (action) {
            case "assign":
                data.put("state", new JSONObject().put("stringValue", "issued"));
                data.put("name", new JSONObject().put("stringValue", input.getString("name").trim()));
                data.put("email", new JSONObject().put("stringValue", input.getString("email").trim().toLowerCase(Locale.ROOT)));
                break;
            case "revoke":
            case "restore":
                data.put("state", new JSONObject().put("stringValue", action.equals("revoke") ? "revoked" : "active"));
                break;
            case "reset":
                data = available();
                break;
            default:
                throw new AccessBridge.AccessFailure("Unknown license action.");
        }
        commit(new JSONArray().put(write(path, data, new JSONObject().put("updateTime", document.getString("updateTime")))));
    }

    void redeem(JSONObject input) throws Exception {
        String code = input.getString("code").trim().toLowerCase(Locale.ROOT);
        String name = input.getString("name").trim();
        if (!code.matches("ah-(0[1-9]|[1-3][0-9]|40)-[0-9a-f]{32}") || name.isEmpty() || name.length() > 80)
            throw new AccessBridge.AccessFailure("Enter your assigned name and the complete access code.");
        String slot = code.substring(3, 5);
        JSONArray writes = new JSONArray().put(new JSONObject()
            .put("update", new JSONObject().put("name", documents + "/licenses/" + slot)
                .put("fields", strings("owner", uid, "state", "active")))
            .put("updateMask", new JSONObject().put("fieldPaths", new JSONArray().put("owner").put("state")))
            .put("currentDocument", new JSONObject().put("exists", true)));
        writes.put(new JSONObject().put("update", new JSONObject().put("name", documents + "/licenseGrants/" + uid)
            .put("fields", strings("slot", slot, "code", code.substring(6), "name", name))));
        try {
            commit(writes);
        } catch (AccessBridge.AccessFailure denied) {
            if (denied.status == 403)
                throw new AccessBridge.AccessFailure("Check your verified email, assigned name and access code.");
            throw denied;
        }
    }

    JSONObject manifest() throws Exception {
        JSONObject data = fields(request("/protectedContent/current", null));
        return new JSONObject().put("sha256", value(data, "sha256"))
            .put("size", data.getJSONObject("size").getLong("integerValue"))
            .put("parts", data.getJSONObject("parts").getInt("integerValue"));
    }

    void download(JSONObject manifest, OutputStream destination) throws Exception {
        String digest = manifest.getString("sha256");
        long size = manifest.getLong("size");
        int count = manifest.getInt("parts");
        if (!digest.matches("[0-9a-f]{64}") || size <= 0 || size > 110_000_000
                || count != (size + CHUNK_BYTES - 1) / CHUNK_BYTES)
            throw new AccessBridge.AccessFailure("Invalid course download manifest.");
        for (int part = 0; part < count; part++) {
            String path = "/protectedContent/" + digest + "/parts/" + String.format(Locale.ROOT, "%04d", part);
            JSONObject payload = fields(request(path, null)).getJSONObject("payload");
            byte[] bytes = Base64.decode(payload.getString("bytesValue"), Base64.DEFAULT);
            if (bytes.length != Math.min(CHUNK_BYTES, size - (long) part * CHUNK_BYTES))
                throw new AccessBridge.AccessFailure("Course download is incomplete.");
            destination.write(bytes);
        }
    }
}
