import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {practiceSheets} from '../android-pilot/app/src/main/assets/practice-sheets-registry.mjs';
const expected={AML2050:14,AML2060:11,AML2070:9,AML2080:14,ELL1000:11,PYL1002:10};
const sha=file=>createHash('sha256').update(readFileSync(file)).digest('hex');
assert.deepEqual(Object.keys(practiceSheets).sort(),Object.keys(expected).sort());
let total=0,questions=0;
const missing=[];
for(const [course,count] of Object.entries(expected)){
 assert.equal(practiceSheets[course].length,count,course);
 for(const [idx,entry] of practiceSheets[course].entries()){
  const label=course+' chapter '+entry.number;
  assert.equal(entry.number,idx+1,label);
  assert.equal(sha(entry.file),entry.sha256,label+' original PDF bytes');
  if(!entry.studio){missing.push(label+': questions and solutions documents absent');continue}
  const spec=JSON.parse(readFileSync(entry.studio,'utf8'));
  assert.equal(sha(spec.source),spec.sourceSha256,label+' source fingerprint');
  assert.equal(sha(entry.questionsFile),entry.questionsFileSha256,label+' questions PDF');
  assert.equal(sha(spec.solutionFile),entry.solutionFileSha256,label+' solution PDF');
  assert.notEqual(entry.questionsFile,spec.solutionFile,label+' separate files');
  assert.equal(spec.questions.length,entry.questions,label);
  const checkRect=({page,x,y,width,height})=>{
   assert(Number.isInteger(page)&&page>=0,label+' page');
   assert([x,y,width,height].every(Number.isFinite)&&x>=0&&y>=0&&width>0&&height>0,label+' geometry');
  };
  assert(spec.solutions.length,label+' solution PDF map');
  [...spec.intro,...spec.solutions].forEach(checkRect);
  for(const [index,q] of spec.questions.entries()){
   assert.equal(q.number,index+1,label);
   assert(q.stem.length,label+' question stem');
   [...q.stem,...q.parts,...q.answer].forEach(checkRect);
   if(!q.answer.length)missing.push(label+' Q'+q.number+': source key incomplete');
  }
  total++;questions+=spec.questions.length;
 }
}
console.log(JSON.stringify({mappedChapters:total,mappedQuestions:questions,unresolved:missing},null,2));
if(process.env.AH_FINAL_RELEASE==='1') {
 assert.equal(total,69,'A final APK requires all 69 chapter maps');
 assert.deepEqual(missing,[],'A final APK requires a complete verified answer collection');
}
