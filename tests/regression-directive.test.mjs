// Static regression checks for the comprehensive-notes-quality directive.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const run = (...a) => execFileSync('node', a, { encoding: 'utf8' });
run('tools/notes-import/fix-hierarchy.mjs', '--check');
run('tools/notes-import/scan-missing-visuals.mjs', '--strict');
const css = readFileSync('android-pilot/app/src/main/assets/theme-light.css', 'utf8');
assert.ok(!/notes-math[^}]*radial-gradient/.test(css), 'equation background gradient returned');
assert.ok(!readFileSync('android-pilot/app/src/main/assets/notes-tools.mjs','utf8').includes('Reconstruction:'), 'tool label returned');
const g = readFileSync('android-pilot/app/build.gradle', 'utf8');
assert.ok(g.includes('VERSION_CODE') && g.includes('ACADEMIC_HUB_KEYSTORE'), 'signing/version config missing');
console.log('regression-directive: all checks passed');
