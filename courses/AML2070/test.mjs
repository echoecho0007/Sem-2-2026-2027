import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import course from './index.mjs';
import {axial} from './models.mjs';
import {foundationPractice} from './practice.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,`expected ${b}, got ${a}`);
const r=axial(.8,20,4,10);near(r.stressMPa,.2);near(r.strain,.02);near(r.extensionMM,.4);near(r.stiffnessNPerM,2000);near(axial(.8,20,8,10).extensionMM,.2);near(axial(0,20,4,10).strain,0);near(axial(-.8,20,4,10).strain,-.02);assert.throws(()=>axial(1,20,0,10),RangeError);assert.throws(()=>axial(NaN,20,4,10),RangeError);
assert.equal(course.syllabus.length,17);assert.equal(course.chapters.length,1);assert.equal(new Set(course.syllabus.map(s=>s.id)).size,17);assert.equal(new Set(course.chapters[0].formulas.map(f=>f.id)).size,7);assert.equal(foundationPractice.length,4);assert.ok(course.syllabus.every(s=>s.topics.length&&s.artifactPlan));assert.ok(course.chapters.every(c=>course.syllabus.some(s=>s.id===c.id)));assert.equal(course.instructor,null);for(const b of course.chapters[0].blocks.filter(b=>b.kind==='diagram'))assert.ok(existsSync(new URL('../../'+b.value,import.meta.url)));const html=readFileSync(new URL('./artifacts/axial.html',import.meta.url),'utf8');assert.ok(!/https?:\\/\\//.test(html));console.log('AML2070 initial structural and numerical checks passed');
