import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {courses} from '../courses/registry.mjs';
import {revisions} from '../courses/short-notes-registry.mjs';
import {specs} from '../browser-stage/notes-tools.mjs';
import {revisionModels} from '../browser-stage/revision-models.mjs';
import {artifactRegistry} from '../courses/ELL1000/studio/course.mjs';
import {labs} from '../courses/PYL1002/labs.mjs';
import {renderFigure} from '../browser-stage/notes-figures.mjs';
const require=createRequire(import.meta.url),katex=require('katex');
let chapters=0,math=0,figures=0,tools=0,missing=[];
const verify=(v,context)=>{assert(v.trim(),context);assert.doesNotThrow(()=>katex.renderToString(v,{throwOnError:true,strict:'ignore',trust:false}),context);math++};
for(const [code,r] of Object.entries(revisions)){
 const c=courses.find(x=>x.code===code);
 const source=c.notes?.manifest.chapters??c.chapters;
 assert.deepEqual(r.manifest.chapters.map(m=>m.title),source.map(m=>m.title));
 for(const m of r.manifest.chapters){
  if(m.missing){missing.push(code+':'+m.number);continue}
  const ch=(await r.load(m.file)).default;assert(ch.id.includes('-revision-'));assert.equal(ch.format,'chat-v2');assert(ch.blocks.length&&ch.sections.length);chapters++;
  assert.equal(ch.sections[0].start,0);for(const [i,s] of ch.sections.entries()){assert(s.start<ch.blocks.length);if(i)assert(s.start>ch.sections[i-1].start)}
  for(const b of ch.blocks){
   const context=code+' ch'+m.number+' line'+b.sourceLine;
   assert(Number.isInteger(b.sourceLine),context);
   assert(!['artifact-spec','image-ref'].includes(b.kind),context);
   if(b.kind==='math')verify(b.value,context);
   if(b.kind==='table')for(const row of b.rows)for(const cell of row){assert(cell.value,context);if(cell.kind==='math')verify(cell.value,context)}
   if(b.kind==='visual'){assert(b.fig,context);assert(!/="(?:NaN|Infinity|undefined)"/.test(renderFigure(b.fig)),context);figures++}
   if(b.kind==='diagram'){assert(b.diagram,context);figures++}
   if(b.kind==='revision-tool'){
    const id=b.modelId;tools++;
    if(id.startsWith('ell1000-tool-')){assert(artifactRegistry.has(id),context);continue}
    if(id.startsWith('pyl:')){assert(labs[+id.slice(4)],context);continue}
    const model=revisionModels[id]??specs[id];assert(model,context);
    const p=Object.fromEntries(model.params.map(q=>[q.k,q.v]));assert.doesNotThrow(()=>{model.out(p);model.plot(p)},context);
   }
  }
 }
}
assert.equal(chapters,66);assert.deepEqual(missing,['AML2050:11','AML2050:12','AML2050:13']);
assert(!revisions.AMP2090);
console.log(JSON.stringify({chapters,math,figures,tools,missing}));
