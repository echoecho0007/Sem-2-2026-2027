import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import course from '../index.mjs';
import * as ch01 from './ch01.mjs';
assert.equal(course.chapters.length,11);
assert.deepEqual(course.chapters.map(c=>c.id),course.syllabus.map(s=>s.id));
assert.equal(course.chapters[0].id,'aml2060-foundations');
assert.equal(course.lessons[0].length,13);
assert.equal(course.exercises[0].length,14);
assert.equal(course.chapters[0].formulas.length,13);
assert.equal(course.additionalLabs[0].length,6);
assert.equal(course.figures[0].length,8);
const ids=new Set(),math=[];
for(const l of ch01.lessons){
 assert(!ids.has(l.id),l.id);ids.add(l.id);
 assert(course.sections[0].some(s=>s[0]===l.section),l.id);
 if(l.kind==='diagram')assert(existsSync(new URL('../../../'+l.value,import.meta.url)),l.value);
 else{assert(l.blocks.length>=2,l.id);for(const b of l.blocks.filter(x=>x.kind==='math')){assert(b.value.trim()&&!b.value.includes('\\\\frac'),l.id);math.push(b.value)}}
}
for(const q of ch01.exercises){assert(!ids.has(q.id),q.id);ids.add(q.id);assert(q.marks>0&&q.hint&&q.answer,q.id)}
for(const f of ch01.formulas){assert(f.name&&f.variables&&f.units&&f.conditions&&f.example,f.id);math.push(f.tex)}
for(const {section,spec} of ch01.labs){
 const [title,param,min,max,step,initial,x0,x1,y0,y1,fn,xlabel,ylabel,caption,mode]=spec;
 assert(section>=0&&section<5&&min<=initial&&initial<=max&&step>0&&x0<x1&&y0<y1&&caption,title);
 for(const a of [min,initial,max])for(let j=0;j<=12;j++){
  const x=mode==='bars'?Math.round(x0+(x1-x0)*j/12):x0+(x1-x0)*j/12,y=fn(x,a);
  assert(Number.isFinite(y)&&y>=y0-1e-8&&y<=y1+1e-8,title+' '+y)
 }
}
for(const f of ch01.figures){assert(f.section>=0&&f.section<5&&f.series.length>0);for(const s of f.series)for(let i=0;i<=20;i++){let x=f.mode==='bars'?Math.round(f.x0+(f.x1-f.x0)*i/20):f.x0+(f.x1-f.x0)*i/20;assert(Number.isFinite(s.fn(x)),f.title)}}
const curve=ch01.labs[4].spec[10];for(const k of [-.004,0,.004]){assert(Math.abs(curve(0,k)-.1)<1e-10);assert(Math.abs(curve(20,k)-2.3)<1e-10)}
const load=ch01.labs[3].spec[10];assert(Math.abs(load(99,1)-1)<1e-10);assert(load(100,5)>load(100,1));
console.log('PASS: chapter-one tutoring metadata, section identities, assets, sampled plot values, loading and endpoint invariants.');
if(process.argv.includes('--math')){const {default:katex}=await import('katex');for(const tex of math)katex.renderToString(tex,{throwOnError:true,strict:'ignore',displayMode:true});console.log('PASS: '+math.length+' new display and formula expressions rendered by KaTeX.')}
