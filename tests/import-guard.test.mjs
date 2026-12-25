// Import scripts must not overwrite restored notes without an explicit override.
import { spawnSync, execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import assert from 'node:assert/strict';
const st = () => execFileSync('git', ['status', '--porcelain', 'courses', 'tools/notes-import/reports'], { encoding: 'utf8' });
const before = st();
for (const c of ['AML2050', 'AML2060', 'AML2070', 'AML2080']) {
  assert.ok(existsSync('courses/' + c + '/notes/RESTORED.lock'), c + ' lock missing');
  const r = spawnSync('python3', ['tools/notes-import/import_notes.py', c], { encoding: 'utf8', env: { ...process.env, ACADEMIC_HUB_FORCE_OVERWRITE_RESTORED: '' } });
  assert.equal(r.status, 3, c + ': import did not refuse (status ' + r.status + ') ' + r.stderr);
}
const rb = spawnSync('bash', ['tools/notes-import/rebuild.sh', 'AML2070'], { encoding: 'utf8', env: { ...process.env, ACADEMIC_HUB_FORCE_OVERWRITE_RESTORED: '' } });
assert.notEqual(rb.status, 0, 'rebuild.sh did not refuse');
assert.equal(st(), before, 'files changed despite refusal');
console.log('import-guard: all checks passed');
