import assert from 'node:assert/strict';
import course from '../courses/AML2060/index.mjs';
import {chapterSections} from '../android-pilot/app/src/main/assets/notes-structure.mjs';
import {schedule,statistics,teachingDay} from '../android-pilot/app/src/main/assets/attendance-core.mjs';
if(!process.argv.includes('--math'))process.argv.push('--math');
await import('../courses/AML2060/tutoring/course.test.mjs');
assert.deepEqual(course.ltp,[3,0,2]);
for(const [i,c] of course.chapters.entries()){
 const sections=chapterSections(c,course.sections[i],course.lessons[i]);
 assert.equal(sections.length,course.sections[i].length);
 assert.equal(sections.flatMap(s=>s.items).length,c.blocks.filter(b=>b.kind!=='quiz').length+course.lessons[i].length,c.title);
 const ids=sections.flatMap(s=>s.items.map(b=>b.id));assert.equal(new Set(ids).size,ids.length,c.title);
}
assert.equal(teachingDay('2027-01-09'),2);assert.equal(teachingDay('2027-04-29'),5);
const rows=schedule([{id:'lab',day:2,time:'10:00',component:'Practical'}]);assert(rows.some(r=>r.date==='2027-01-09'));assert(!rows.some(r=>r.date==='2027-01-26'));
const s=statistics([{status:'present'},{status:'absent'},{status:'excused'},{status:'unmarked',date:'2027-04-20'}],'2027-04-01',75);assert.equal(s.n,2);assert.equal(s.percent,50);assert.equal(s.remaining,1);assert.equal(s.possible,false);
console.log('PASS: AML2060 expanded reader section identities, course credits and attendance fixtures.');
