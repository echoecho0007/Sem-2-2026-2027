import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import course,{lessons} from './index.mjs';
import {labs} from './labs.mjs';
const manifest=JSON.parse(readFileSync(new URL('./source/manifest.json',import.meta.url)));
const src=readFileSync(new URL('./source/chapters.txt',import.meta.url));
assert.equal(createHash('sha256').update(src).digest('hex'),manifest.sha256);
assert.equal(course.chapters.length,10);
assert.equal(course.exercises.flat().length,202);
assert.equal(lessons.flatMap(x=>x.images).length,41);
assert.equal(lessons.flatMap(x=>x.checklist).length,240);
let equations=0;
for(const [i,d] of lessons.entries()){
 const c=d.chapter,m=manifest.chapters[i];assert.equal(c.blocks.length,m.blocks);assert.equal(d.sections.length,m.sections);assert.equal(c.blocks.filter(x=>x.kind==='math').length,m.equations);equations+=m.equations;
 assert.equal(d.practice.length,m.practice);assert.equal(c.blocks.filter(x=>x.role==='reveal').length,m.practice);
 assert.equal(d.checklist.length,m.checklist);assert.equal(d.gaps.filter(g=>g.status==='review-needed').length,0);for(const b of c.blocks.filter(b=>b.cells))assert(b.cells.every(row=>row.every(cell=>cell.trim())));for(const q of d.practice)assert(q.answerProvenance&&q.answer.length>5);
 for(const [j,s] of d.sections.entries()){assert(s[0]>=0&&s[0]<c.blocks.length);if(j)assert(s[0]>d.sections[j-1][0])}
 for(const b of c.blocks){assert(b.value&&Number.isInteger(b.sourceLine));assert(b.sourceLine>=m.sourceStart&&b.sourceLine<=m.sourceEnd+1)}
}
for(const lab of labs){assert.equal(lessons[lab.chapter-1].chapter.blocks.filter(b=>b.value===lab.title).length,1,lab.title);
 const initial=Object.fromEntries(lab.controls.map(c=>[c.id,c.value]));
 const variants=[initial,...lab.controls.flatMap(c=>(c.options??[c.min,c.max]).map(v=>({...initial,[c.id]:v})))];
 for(const input of variants){const d=lab.compute(input);assert(d.plots.length>0);for(const p of d.plots){assert(p.xMax>p.xMin&&p.yMax>p.yMin,lab.title);for(const s of p.series){for(let i=0;i<=10;i++){let x=s.param?s.from+(s.to-s.from)*i/10:p.xMin+(p.xMax-p.xMin)*i/10;let y=s.param?s.param(x):[x,s.fn(x)];assert(y.every(v=>typeof v==='number'),lab.title)}}}assert(d.metrics.length>0)}
}
console.log('PASS: canonical source SHA-256, 10 chapter boundaries, '+equations+' equations, 202 questions/reveals, 240 checklist items, 41 image references, '+labs.length+' simulation models and control extremes.');
