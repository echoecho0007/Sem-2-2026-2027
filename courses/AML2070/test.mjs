import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import course from './index.mjs';
import {axial} from './models.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10);
const r=axial(.8,20,4,10);near(r.stressMPa,.2);near(r.strain,.02);near(r.extensionMM,.4);near(r.stiffnessNPerM,2000);near(axial(.8,20,8,10).extensionMM,.2);near(axial(0,20,4,10).strain,0);near(axial(-.8,20,4,10).strain,-.02);assert.throws(()=>axial(1,20,0,10),RangeError);assert.throws(()=>axial(NaN,20,4,10),RangeError);
assert.equal(course.chapters.length,17);assert.deepEqual(course.chapters.map(c=>c.id),course.syllabus.map(s=>s.id));
const f=course.chapters.flatMap(c=>c.formulas),q=course.practiceQuestions;assert.equal(f.length,126);assert.equal(q.length,90);assert.equal(new Set(f.map(x=>x.id)).size,f.length);assert.equal(new Set(q.map(x=>x.id)).size,q.length);
for(const c of course.chapters){assert.ok(c.sections.every(([i,h],j)=>Number.isInteger(i)&&i>=0&&i<c.blocks.length&&h&&(!j||i>c.sections[j-1][0])));for(const b of c.blocks.filter(b=>b.kind==='diagram'))assert.ok(existsSync(new URL('../../'+b.value,import.meta.url)));}
assert.deepEqual(course.revisionGroups.flatMap(r=>r.chapterIds),course.chapters.map(c=>c.id));assert.ok(course.revisionGroups.every(r=>r.formulaIds.every(id=>f.some(x=>x.id===id))&&r.questionIds.every(id=>q.some(x=>x.id===id))));assert.equal(course.instructor,null);const html=readFileSync(new URL('./artifacts/axial.html',import.meta.url),'utf8');assert.ok(!html.includes('http://')&&!html.includes('https://'));console.log('AML2070 academic structure and axial numerical checks passed');
