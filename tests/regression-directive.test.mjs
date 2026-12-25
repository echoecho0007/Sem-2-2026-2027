// Static regression checks for the comprehensive-notes-quality directive.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const run = (...a) => execFileSync('node', a, { encoding: 'utf8' });
run('tools/notes-import/fix-hierarchy.mjs', '--check');
run('tools/notes-import/scan-missing-visuals.mjs', '--strict');
run('tools/notes-import/scan-filler.mjs', '--strict');
run('tools/notes-import/scan-raw-latex.mjs', '--strict');
import { existsSync } from 'node:fs';
for (const f of ['5-6','6-25','9-61']) assert.ok(!existsSync('android-pilot/app/src/main/assets/figs/AML2070-'+f+'.webp'), 'garbled figure returned: '+f);
assert.ok(!/AML2070-(5-6|6-25|9-61)\.webp/.test(readFileSync('tools/notes-import/figures/AML2070.mjs','utf8')), 'garbled figure referenced');
const css = readFileSync('android-pilot/app/src/main/assets/theme-light.css', 'utf8');
assert.ok(!/notes-math[^}]*radial-gradient/.test(css), 'equation background gradient returned');
assert.ok(!readFileSync('android-pilot/app/src/main/assets/notes-tools.mjs','utf8').includes('Reconstruction:'), 'tool label returned');
const g = readFileSync('android-pilot/app/build.gradle', 'utf8');
assert.ok(g.includes('VERSION_CODE') && g.includes('ACADEMIC_HUB_KEYSTORE'), 'signing/version config missing');
console.log('regression-directive: all checks passed');
