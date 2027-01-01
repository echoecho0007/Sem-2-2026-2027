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
   assert(Number.isInteger(b.sourceLine)||(code==='AML2050'&&b.authored===true),context);
   assert(!['artifact-spec','image-ref'].includes(b.kind),context);
   if(b.kind==='math')verify(b.value,context);
   if(b.kind==='text')assert(!/^\|[^\r\n]*\|\s*$/m.test(b.value),context+' raw Markdown table');
   if(b.kind==='table'){
    assert(b.rows.length>=2&&b.rows[0].length>=2,context+' table needs heading and body');
    for(const row of b.rows){
     assert.equal(row.length,b.rows[0].length,context+' inconsistent column count');
     for(const cell of row){assert(cell.value?.trim(),context);if(cell.kind==='math')verify(cell.value,context)}
    }
   }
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
assert.equal(chapters,69);assert.deepEqual(missing,[]);
assert(!revisions.AMP2090);
// The legacy transcript footer must not hide the restored sections in the actual course loader.
const aml2050=courses.find(course=>course.code==='AML2050');
const pde=(await aml2050.notes.load('ch09.mjs')).default;
assert.deepEqual(pde.sections.slice(-2).map(section=>section.title),[
 '9.9 Characteristics and canonical forms','9.10 Initial and boundary data'
]);
assert(pde.blocks.some(b=>b.kind==='visual'&&b.value.startsWith('The two characteristic families')));

console.log(JSON.stringify({chapters,math,figures,tools,missing}));
// The supplemental revision models use analytical, not screenshot-derived, values.
const defaults=id=>Object.fromEntries(revisionModels[id].params.map(q=>[q.k,q.v]));
const result=(id,over={})=>Object.fromEntries(revisionModels[id].out({...defaults(id),...over}));
assert.equal(+result('revGaussianTransport',{c:2,D:0,t:4,sigma0:.6})['Profile center ct'],8);
assert.equal(+result('revGaussianTransport',{c:2,D:0,t:4,sigma0:.6})['Profile width σ'],.6);
assert.equal(+result('revGaussianTransport',{c:0,D:.5,t:3,sigma0:1})['Profile width σ'],2);
assert.equal(+result('revGaussianTransport',{c:0,D:.5,t:3,sigma0:1})['Integral over the real line'],1);
assert.equal(+result('rev11Eigen',{bc:'Neumann',n:1})['λL²'],0);
const lifting=revisionModels.rev11Lift;
const liftState={...defaults('rev11Lift'),left:3,right:-2,length:2,amplitude:4,time:0};
const liftPlot=lifting.plot(liftState);
const [steady,transient,total]=liftPlot.series;
assert.deepEqual(total.points[0],[0,3]);
assert(Math.abs(total.points.at(-1)[1]+2)<1e-12);
assert(Math.abs(transient.points[80][1]-4)<1e-12);
assert(Math.abs(total.points[80][1]-steady.points[80][1]-4)<1e-12);
const late=lifting.plot({...liftState,time:4}).series[1];
assert(Math.abs(late.points[80][1]-4*Math.exp(-4*liftState.alpha*(Math.PI/2)**2))<1e-12);
assert.equal(+result('rev11Orth',{m:3,n:4})['Normalized integral'],0);
assert.equal(+result('rev11Orth',{m:3,n:3})['Normalized integral'],.5);
assert.equal(+result('rev11Heat',{t:0})['First mode amplitude'],3);
assert.equal(+result('rev11Heat',{t:0})['Third mode amplitude'],2);
assert(Math.abs(+result('rev12Parseval',{N:1})['Captured energy (%)']-81.0569)<.01);
assert(Math.abs(+result('rev12Gibbs',{N:100})['Relative overshoot (%)']-8.949)<.02);
assert.equal(+result('rev13Pulse',{a:2,A:3})['F(0)'],12);
assert.equal(+result('rev13Gaussian',{a:4})['Product'],.5);
assert.equal(+result('rev13Shift',{x:2})['Magnitude change'],0);
for(const n of [11,12,13]){
 const ch=(await revisions.AML2050.load('ch'+n+'.mjs')).default;
 assert.equal(ch.sourceKind,'conversation-supplement');
 assert.equal(ch.blocks.filter(b=>b.kind==='revision-tool').length,({11:5,12:4,13:3})[n]);
 assert.equal(ch.blocks.filter(b=>b.kind==='visual').length,1);
 for(const b of ch.blocks.filter(b=>b.kind==='revision-tool')){
  const model=revisionModels[b.modelId];const p=defaults(b.modelId);
  for(const q of model.params)for(const v of q.options??[q.min,q.max]){
   const state={...p,[q.k]:v};const panels=[model.plot(state),...(model.extraPlots?.(state)??[])];
   for(const panel of panels)for(const series of panel.series??[])for(const point of series.points)assert(point.every(Number.isFinite),b.modelId+' finite plot');
  }
 }
}
