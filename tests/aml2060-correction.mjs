import assert from 'node:assert/strict';
import {resolveToolId,specs} from '../android-pilot/app/src/main/assets/notes-tools.mjs';
import {checkAnswer} from '../android-pilot/app/src/main/assets/notes-assessment.mjs';
let tools=0,assessments=0,questions=0,errors=[],runs=0,chapters=0;
for(const folder of ['notes','short-notes'])for(let i=1;i<=11;i++){
 const ch=(await import('../courses/AML2060/'+folder+'/ch'+String(i).padStart(2,'0')+'.mjs')).default;chapters++;
 assert(ch.blocks.length&&ch.sections.length);
 for(let j=0;j<ch.sections.length;j++){assert(ch.sections[j].start<ch.blocks.length);if(j)assert(ch.sections[j].start>ch.sections[j-1].start);}
 for(const b of ch.blocks){
  if(b.artifact)continue;
  if(b.kind==='assessment'){
   assessments++;
   for(const q of b.questions){questions++;assert(q.prompt&&q.explanation);assert(q.options?.length>1);assert(q.correct.every(k=>Number.isInteger(k)&&k>=0&&k<q.options.length));assert(checkAnswer(q,q.correct));assert(!checkAnswer(q,[]));}
  }
  if(b.kind==='tool'){
   tools++;const id=resolveToolId(b),s=specs[id];assert(s,'No spec for '+b.title);
   const def=Object.fromEntries(s.params.map(p=>[p.k,p.v]));const cases=[def];
   for(const p of s.params){for(const v of p.options??[p.min,p.max,(Math.round((p.max-p.min)/2/p.step)*p.step+p.min)])cases.push({...def,[p.k]:v})}
   for(const p of cases){runs++;try{
    const out=s.out(p);assert(Array.isArray(out));for(const [name,value] of out){if(/\b(?:NaN|Infinity)\b/.test(String(value)))throw Error(name+': '+value);}
    for(const plot of [s.plot(p),...(s.extraPlots?.(p)??[])])if(plot){for(const series of plot.series??[])for(const point of series.points){if(!point.every(Number.isFinite))throw Error('Non-finite plot '+series.name);}}
   }catch(e){errors.push({i,id,p,error:e.message});}}
  }
 }
}
assert(checkAnswer({type:'numeric',answer:5,tolerance:.01,unit:'N'},{value:'5.001',unit:'N'}));assert(!checkAnswer({type:'numeric',answer:5,tolerance:.01,unit:'N'},{value:'5',unit:'Pa'}));assert(checkAnswer({type:'multiple',correct:[0,2]},[2,0]));assert(!checkAnswer({type:'multiple',correct:[0,2]},[0]));
console.log(JSON.stringify({chapters,tools,assessments,questions,runs,errors},null,2));
if(errors.length)process.exitCode=1;
