import assert from 'node:assert/strict';
import {courses} from '../courses/registry.mjs';
import {labs} from '../courses/PYL1002/labs.mjs';
import {artifactConfigs,computeArtifact} from '../courses/ELL1000/studio/artifacts.mjs';
import {checkAnswer} from '../android-pilot/app/src/main/assets/notes-assessment.mjs';
import {renderFigure} from '../android-pilot/app/src/main/assets/notes-figures.mjs';
import {readdir} from 'node:fs/promises';
let modules=0,assessments=0,questions=0,figures=0,pylRuns=0,ellRuns=0;
for(const course of courses)for(const dir of ['notes','short-notes','studio','content']){
 let files;try{files=await readdir(new URL('../courses/'+course.code+'/'+dir+'/',import.meta.url))}catch{continue}
 for(const file of files.filter(f=>/^ch\d+\.mjs$/.test(f))){
  const mod=await import('../courses/'+course.code+'/'+dir+'/'+file);assert(mod.default);modules++;
 }
}
for(const c of courses.filter(c=>['AML2070','AML2080'].includes(c.code)))for(const ch of c.notes.manifest.chapters){
 if(ch.legacyIndex!==undefined)continue;
 const d=(await c.notes.load('ch'+String(ch.number).padStart(2,'0')+'.mjs')).default;
 for(const b of d.blocks){
  if(b.artifact)continue;
  if(b.kind==='assessment'){assessments++;for(const q of b.questions){questions++;assert(q.explanation&&q.prompt&&q.options.length===4);assert(checkAnswer(q,q.correct));assert(!checkAnswer(q,[(q.correct[0]+1)%4]));}}
  if(b.fig&&b.originalKind==='image-ref'){assert(renderFigure(b.fig).includes('<svg'));figures++}
 }
}
assert.equal(assessments,22);assert.equal(figures,9);
for(const lab of labs){
 const init=Object.fromEntries(lab.controls.map(c=>[c.id,c.value]));
 for(const state of [init,...lab.controls.flatMap(c=>(c.options??[c.min,c.max]).map(v=>({...init,[c.id]:v})))]){
  const d=lab.compute(state);pylRuns++;for(const m of d.metrics??[])if(typeof m.value==='number')assert(Number.isFinite(m.value),lab.title+' '+m.label);
  for(const p of d.plots){assert(p.xMax>p.xMin&&p.yMax>p.yMin,lab.title);for(const s of p.series){if(!s.param)assert(Number.isFinite(s.fn((p.xMin+p.xMax)/2))||lab.title.includes('Mach'),lab.title+' '+s.label)}}
 }
}
for(const cs of artifactConfigs)for(const c of cs){
 const init=c.params.map(p=>p.value);
 for(const v of [init,...c.params.flatMap((p,i)=>[p.min,p.max].map(x=>init.map((a,j)=>i===j?x:a)))]){
  ellRuns++;for(const m of computeArtifact(c,v,{}))if(typeof m.value==='number')assert(Number.isFinite(m.value),m.name);
 }
}
console.log(JSON.stringify({modules,assessments,questions,figures,pylRuns,ellRuns},null,2));
