// Distributable APKs must be signed with the persistent key; never unsigned or with a random debug key.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const g = readFileSync('android-pilot/app/build.gradle', 'utf8');
const w = readFileSync('.github/workflows/android-pilot.yml', 'utf8');
for (const s of ['ACADEMIC_HUB_KEYSTORE_PASSWORD', 'ACADEMIC_HUB_KEY_ALIAS', 'ACADEMIC_HUB_KEY_PASSWORD']) assert.ok(g.includes(s), 'gradle missing ' + s);
assert.match(g, /System\.getenv\('CI'\) == 'true'/, 'CI builds must require the key');
assert.match(g, /throw new GradleException\('Persistent signing key missing/, 'missing-key build must fail');
assert.match(g, /debug \{ if \(hasPersistentKey\) signingConfig signingConfigs\.persistent \}/);
assert.match(g, /release \{[^}]*signingConfig signingConfigs\.persistent/);
assert.ok(!/SIGNING=ephemeral/.test(w), 'workflow must not fall back to an ephemeral key');
assert.match(w, /secret not set - refusing[^\n]*\n\s*exit 1/, 'workflow must stop when the keystore secret is missing');
assert.match(w, /CN=Android Debug/, 'workflow must reject debug-signed APKs');
assert.match(w, /does not match the persistent keystore/, 'workflow must compare the APK certificate with the keystore');
assert.match(w, /apksigner" verify/);
assert.match(readFileSync('.gitignore', 'utf8'), /\*\.jks/, 'keystores must be git-ignored');
console.log('signing-config: all checks passed');
