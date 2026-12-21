import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import course from './index.mjs';
import {ohmicCurrent} from './models.mjs';
assert.equal(course.code,'ELL1000');assert.deepEqual(course.ltp,[2,1,2]);assert.equal(course.syllabus.length,11);assert.equal(course.chapters.length,1);assert.equal(course.syllabus.filter(s=>s.status==='initial-authored-draft').length,course.chapters.length);
const c=course.chapters[0];assert.equal(c.id,course.syllabus[0].id);assert.equal(new Set(c.formulas.map(f=>f.id)).size,c.formulas.length);assert.equal(new Set(c.practice.map(q=>q.id)).size,c.practice.length);assert.ok(c.sections.every(([i],j)=>c.blocks[i]?.type==='Section'&&(j===0||i>c.sections[j-1][0])));for(const b of c.blocks.filter(b=>b.kind==='diagram'))assert.ok(existsSync(new URL(b.value.replace('courses/ELL1000/','./'),import.meta.url)));assert.equal(ohmicCurrent(3,2),1.5);assert.equal(ohmicCurrent(-3,2),-1.5);assert.equal(ohmicCurrent(0,5),0);assert.equal(ohmicCurrent(3,0.5),6);assert.equal(ohmicCurrent(3,5),0.6);assert.throws(()=>ohmicCurrent(3,0),RangeError);assert.ok(course.visualizations[0][10](3,2)===1.5);console.log('ELL1000 initial module checks passed');
