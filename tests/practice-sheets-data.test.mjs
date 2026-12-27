import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {courses} from '../courses/registry.mjs';
import {practiceSheets,practiceComplete} from '../browser-stage/practice-sheets-registry.mjs';
import {collectionFor} from '../browser-stage/practice-sheets.mjs';
const expected=['AML2050','AML2060','AML2070','AML2080','ELL1000','PYL1002'];
const declared=Object.keys(practiceSheets);
assert(declared.every(c=>expected.includes(c)));
if(process.env.AH_FINAL_RELEASE==='1')assert.deepEqual([...declared].sort(),expected);
let chapters=0,questions=0,pages=0;
for(const code of declared){
 const collection=collectionFor(courses.find(c=>c.code===code));let q=0,p=0;
 for(const item of collection){
  const data=await readFile(new URL('../browser-stage/'+item.file,import.meta.url));assert.equal(data.subarray(0,5).toString(),'%PDF-');
  assert.equal(createHash('sha256').update(data).digest('hex'),item.sha256,code+' ch'+item.number+' PDF hash');
  chapters++;q+=item.questions;p+=item.pages;
 }
 questions+=q;pages+=p;console.log(code,collection.length+' chapters',q+' questions',p+' pages');
}
for(const [code,item] of Object.entries(practiceComplete)){
 const data=await readFile(new URL('../browser-stage/'+item.file,import.meta.url));
 assert.equal(createHash('sha256').update(data).digest('hex'),item.sha256,code+' original complete PDF hash');
}
if(process.env.AH_FINAL_RELEASE==='1'){
 assert.equal(chapters,69);assert.equal(questions,812);assert.equal(pages,501);
 assert.equal(practiceComplete.AML2050.pages,41);
}
console.log(JSON.stringify({courses:declared,chapters,questions,pages}));
