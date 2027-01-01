import assert from 'node:assert/strict';import {launch} from './qa-helpers.mjs';
const qa=await launch();const {page}=qa;let checked=0;
try{
 for(const [code,chapters] of [['AML2060',[1]],['AML2070',[1,2,5,9]],['AML2080',[1,3,14]]]){
  await qa.open(code);
  for(const chapter of chapters){
   await qa.chapter(chapter);
   // Lazy sections: materialize all content by invoking the existing chapter jump action.
   await page.evaluate(()=>{const m=document.querySelector('main');for(let i=0;i<m.querySelectorAll('.studio-topic').length;i++)m.notesJump?.(i)});
   const tool=page.locator('.notes-assessment').first();await tool.waitFor({timeout:15000});
   const option=tool.locator('input[type=radio],input[type=checkbox]').first();
   if(await option.count())await option.check();else{await tool.locator('input[type=number]').fill('0')}
   await tool.getByRole('button',{name:'Check answer',exact:true}).click();
   assert.match(await tool.locator('[aria-live=polite]').first().innerText(),/1 checked/);
   await tool.getByRole('button',{name:'Reset assessment',exact:true}).click();
   assert.match(await tool.locator('[aria-live=polite]').first().innerText(),/0 checked/);
   checked++;
  }
 }
 assert.deepEqual(qa.errors,[]);console.log('PASS: mounted and checked/reset '+checked+' chapter assessments.');
}finally{await qa.close()}
