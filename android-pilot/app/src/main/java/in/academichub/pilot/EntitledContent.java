package in.academichub.pilot;

import android.content.Context;
import android.content.SharedPreferences;

import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.security.MessageDigest;
import java.util.HashSet;
import java.util.Set;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

/** Installs only the digest approved by the authenticated access service.
 * The cache is app-private. No entitlement or token is read from WebView storage.
 */
final class EntitledContent {
    private static final long OFFLINE_WINDOW_MS = 7L * 24 * 60 * 60 * 1000;
    private static final long MAX_ZIP = 110_000_000L;
    private static final long MAX_UNPACKED = 200_000_000L;
    private final SharedPreferences grants;
    private final File cache;
    private volatile File active;

    EntitledContent(Context context) {
        grants = context.getSharedPreferences("academic-content-access", Context.MODE_PRIVATE);
        cache = new File(context.getFilesDir(), "approved-content");
    }

    boolean resume() {
        long elapsed = System.currentTimeMillis() - grants.getLong("checked", 0);
        String digest = grants.getString("digest", "");
        if (elapsed < 0 || elapsed > OFFLINE_WINDOW_MS || !digest.matches("[a-f0-9]{64}")) {
            active = null;
            return false;
        }
        File candidate = new File(cache, digest);
        active = new File(candidate, "index.html").isFile() ? candidate : null;
        return active != null;
    }

    boolean refresh(String owner, boolean approved) {
        if (!approved || !owner.equals(grants.getString("owner", ""))) {
            disable();
            return false;
        }
        grants.edit().putLong("checked", System.currentTimeMillis()).apply();
        return resume();
    }

    void disable() {
        active = null;
        grants.edit().clear().apply();
    }

    File activeDirectory() throws IOException {
        File directory = active;
        long elapsed = System.currentTimeMillis() - grants.getLong("checked", 0);
        if (directory == null || elapsed < 0 || elapsed > OFFLINE_WINDOW_MS)
            throw new IOException("Entitlement unavailable.");
        return directory;
    }

    InputStream open(String relative) throws IOException {
        return new FileInputStream(inside(activeDirectory(), relative));
    }

    interface Download {
        void write(java.io.OutputStream destination, int startPart) throws Exception;
    }

    interface Progress {
        void send(String stage, long received, long total);
    }

    void install(String owner, String digest, long size, Progress progress, Download download) throws Exception {
        if (!digest.matches("[0-9a-f]{64}") || size <= 0 || size > MAX_ZIP)
            throw new IOException("Invalid course download manifest.");
        if (!cache.isDirectory() && !cache.mkdirs()) throw new IOException("Cannot create content cache.");
        File release = new File(cache, digest);
        if (!new File(release, "index.html").isFile()) {
            File zip = new File(cache, digest + ".partial");
            long previous = zip.length();
            long offset = previous == size ? size : previous < size
                    ? previous - previous % FirestoreLicenses.CHUNK_BYTES : 0;
            try (java.io.RandomAccessFile partial = new java.io.RandomAccessFile(zip, "rw")) {
                partial.setLength(offset);
            }
            if (offset < size) {
                progress.send("downloading", offset, size);
                try (BufferedOutputStream output = new BufferedOutputStream(new FileOutputStream(zip, true))) {
                    download.write(output, (int) (offset / FirestoreLicenses.CHUNK_BYTES));
                }
            }
            progress.send("verifying", size, size);
            try {
                verify(zip, digest);
            } catch (IOException invalid) {
                zip.delete();
                throw invalid;
            }
            progress.send("preparing", size, size);
            File staging = Files.createTempDirectory(cache.toPath(), "install-").toFile();
            try {
                extract(zip, staging);
                if (!new File(staging, "index.html").isFile() || !new File(staging, "pilot.mjs").isFile())
                    throw new IOException("Incomplete content bundle.");
                Files.move(staging.toPath(), release.toPath(), StandardCopyOption.ATOMIC_MOVE);
            } finally {
                remove(staging);
            }
            zip.delete();
        }
        grants.edit().putString("owner", owner).putString("digest", digest)
                .putLong("checked", System.currentTimeMillis()).apply();
        active = release;
        File[] older = cache.listFiles();
        if (older != null) for (File child : older) if (!child.equals(release)) remove(child);
        progress.send("ready", size, size);
    }

    private static void verify(File zip, String expected) throws Exception {
        if (zip.length() <= 0 || zip.length() > MAX_ZIP) throw new IOException("Invalid course archive size.");
        MessageDigest sha256 = MessageDigest.getInstance("SHA-256");
        try (InputStream input = new BufferedInputStream(new FileInputStream(zip))) {
            byte[] data = new byte[32768];
            for (int n; (n = input.read(data)) != -1;) sha256.update(data, 0, n);
        }
        StringBuilder actual = new StringBuilder(64);
        for (byte b : sha256.digest()) {
            actual.append(Character.forDigit((b >>> 4) & 15, 16));
            actual.append(Character.forDigit(b & 15, 16));
        }
        if (!actual.toString().equals(expected)) throw new IOException("Content digest did not match.");
    }

    private static void extract(File archive, File target) throws IOException {
        long expanded = 0;
        Set<String> names = new HashSet<>();
        byte[] data = new byte[32768];
        try (ZipInputStream zip = new ZipInputStream(new BufferedInputStream(new FileInputStream(archive)))) {
            for (ZipEntry entry; (entry = zip.getNextEntry()) != null;) {
                String name = entry.getName();
                if (!names.add(name) || names.size() > 5000) throw new IOException("Invalid content manifest.");
                File file = inside(target, name);
                if (entry.isDirectory()) {
                    if (!file.isDirectory() && !file.mkdirs()) throw new IOException("Cannot create entry.");
                    continue;
                }
                File parent = file.getParentFile();
                if (!parent.isDirectory() && !parent.mkdirs()) throw new IOException("Cannot create entry.");
                try (BufferedOutputStream output = new BufferedOutputStream(new FileOutputStream(file))) {
                    for (int n; (n = zip.read(data)) != -1;) {
                        if ((expanded += n) > MAX_UNPACKED) throw new IOException("Content bundle is too large.");
                        output.write(data, 0, n);
                    }
                }
            }
        }
    }

    private static File inside(File root, String path) throws IOException {
        if (path.isEmpty() || path.startsWith("/") || path.contains("\\") || path.contains(".."))
            throw new IOException("Invalid content path.");
        File file = new File(root, path);
        String prefix = root.getCanonicalPath() + File.separator;
        if (!file.getCanonicalPath().startsWith(prefix)) throw new IOException("Invalid content path.");
        return file;
    }

    private static void remove(File file) {
        File[] children = file.listFiles();
        if (children != null) for (File child : children) remove(child);
        file.delete();
    }
}
