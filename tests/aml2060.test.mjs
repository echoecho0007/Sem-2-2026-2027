import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import katex from 'katex';
import course from '../courses/AML2060/index.mjs';
import {chapterSections} from '../android-pilot/app/src/main/assets/notes-structure.mjs';
import {schedule,statistics,teachingDay} from '../android-pilot/app/src/main/assets/attendance-core.mjs';
assert.equal(course.code,'AML2060');assert.deepEqual(course.ltp,[3,0,2]);assert.equal(course.chapters.length,11);
assert.deepEqual(course.chapters.map(c=>c.id),course.syllabus.map(s=>s.id));
assert(existsSync(course.theme.cover));
let displays=0,inline=0,quizzes=0;const formulaIds=new Set();
const math=tex=>katex.renderToString(tex,{throwOnError:true,strict:'ignore'});
for(let i=0;i<course.chapters.length;i++){
 const c=course.chapters[i],sections=chapterSections(c,course.sections[i],course.lessons?.[i]??[]);
 assert(sections.length>=4);assert.equal(sections.flatMap(s=>s.items).length,c.blocks.filter(b=>b.kind!=='quiz').length+(course.lessons?.[i]??[]).length);
 assert(course.firstLabSection[i]<sections.length);
 for(const b of c.blocks){
  if(b.kind==='math'){math(b.value);displays++}
  if(b.kind==='text')for(const match of b.value.matchAll(/\\\(([\s\S]*?)\\\)/g)){math(match[1]);inline++}
  if(b.kind==='diagram')assert(existsSync(b.value));
  if(b.kind==='quiz'){const q=JSON.parse(b.value);assert(q.question&&q.answer);quizzes++}
 }
 for(const f of c.formulas){assert(!formulaIds.has(f.id));formulaIds.add(f.id);assert(f.name&&f.variables&&f.units&&f.conditions&&f.example);math(f.tex);displays++}
 const [title,param,min,max,step,initial,x0,x1,y0,y1,fn,xlabel,ylabel,caption,mode]=course.visualizations[i];
 assert(title&&caption&&xlabel&&ylabel&&min<max&&step>0&&initial>=min&&initial<=max&&x0<x1&&y0<y1);
 for(const a of [min,initial,max])for(let j=0;j<=10;j++){const x=mode==='bars'?Math.round(x0+(x1-x0)*j/10):x0+(x1-x0)*j/10;assert(Number.isFinite(fn(x,a)),title)}
 for(const f of course.figures[i])assert(f.section<sections.length&&f.series.length>0);
}
assert.equal(formulaIds.size,121);assert.equal(quizzes,13);
assert.equal(teachingDay('2027-01-09'),2);assert.equal(teachingDay('2027-04-29'),5);
const rows=schedule([{id:'lab',day:2,time:'10:00',component:'Practical'}]);
assert(rows.some(r=>r.date==='2027-01-09'));assert(!rows.some(r=>r.date==='2027-01-26'));
const s=statistics([{status:'present'},{status:'absent'},{status:'excused'},{status:'unmarked',date:'2027-04-20'}],'2027-04-01',75);
assert.equal(s.n,2);assert.equal(s.percent,50);assert.equal(s.remaining,1);assert.equal(s.possible,false);
console.log('PASS: AML2060 11 chapters, '+displays+' display/formula expressions, '+inline+' inline expressions, '+quizzes+' practice questions, 11 plots, assets and attendance fixtures.');
