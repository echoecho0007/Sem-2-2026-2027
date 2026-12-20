import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import module from './index.mjs';
assert.equal(module.code,'AML2050');
assert.equal(module.chapters.length,14);
assert.equal(new Set(module.chapters.map(c=>c.id)).size,14);
for(const c of module.chapters){
 for(const k of ['id','title','source','shortNotes']) assert.equal(typeof c[k],'string');
 for(const b of c.blocks){assert.ok(['text','math','diagram','quiz'].includes(b.kind));assert.equal(typeof b.value,'string');if(b.kind==='quiz'){const q=JSON.parse(b.value);assert.ok(q.question&&q.answer);}if(b.kind==='diagram')assert.ok(existsSync(new URL('../../'+b.value,import.meta.url)));}
 for(const f of c.formulas)for(const k of ['id','tex','variables','units','conditions','example'])assert.ok(typeof f[k]==='string'&&f[k]);
}
assert.ok(existsSync(new URL('../../'+module.theme.cover,import.meta.url)));
console.log('AML2050 contract smoke test passed');
