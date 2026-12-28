// No synthetic substitution: this suite exercises all actual imported PDFs.
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {launch} from './qa-helpers.mjs';
import {practiceSheets,practiceComplete} from '../browser-stage/practice-sheets-registry.mjs';
const expected=['AML2050','AML2060','AML2070','AML2080','ELL1000','PYL1002'];
const codes=Object.keys(practiceSheets);if(process.env.AH_FINAL_RELEASE==='1')assert.deepEqual([...codes].sort(),expected);
if(!codes.length){console.log('No actual imported Practice Sheets available; actual-PDF validation deferred.');process.exit(0)}
const q=await launch({colorScheme:'dark'}),{page}=q;let total=0;
await mkdir('qa-screenshots/practice-sheets/imported',{recursive:true});
try{
 for(const code of codes){
  await q.open(code);await q.nav('Notes');await page.locator('main .ci-row').first().waitFor();
  const titles=await page.locator('main .ci-title').allTextContents();
  await q.nav('Practice sheets');await page.locator('main .ci-row').first().waitFor();assert.deepEqual(await page.locator('main .ci-title').allTextContents(),practiceSheets[code].map((m,i)=>m.useSourceTitle?m.sourceTitle:titles[i]));
  for(const [i,m] of practiceSheets[code].entries()){
   await page.locator('main .ci-row').nth(i).click();
   const canvas=m.studio?'.practice-fragment canvas':'.practice-original-page[data-rendered=true]';
   try{await page.locator(canvas).first().waitFor({timeout:20000})}
   catch(error){throw Error(code+' chapter '+m.number+' failed to open: '+await page.locator('main').innerText(),{cause:error})}
   if(m.studio){
    assert.equal(await page.locator('main .practice-question').count(),m.questions);
    assert.equal(await page.locator('main .practice-check').count(),m.questions);
   }else assert.equal(await page.locator('.practice-page-slot').count(),m.pages);
   // Hash sampled actual original page pixels and verify CSS surfaces in both themes.
   const sample=()=>page.locator(canvas).first().evaluate(c=>{const ctx=c.getContext('2d'),a=[];for(let y=0;y<16;y++)for(let x=0;x<16;x++)a.push(...ctx.getImageData(Math.round((c.width-1)*x/15),Math.round((c.height-1)*y/15),1,1).data);return {a,filter:getComputedStyle(c).filter,background:getComputedStyle(c).backgroundColor}});
   const dark=await sample();assert.equal(dark.filter,'none');assert.equal(dark.background,'rgb(255, 255, 255)');
   if(i===0)await page.screenshot({path:'qa-screenshots/practice-sheets/imported/'+code+'-dark.png'});
   await page.emulateMedia({colorScheme:'light'});await page.waitForFunction(()=>document.documentElement.dataset.theme==='light');
   assert.deepEqual(await sample(),dark,code+' chapter '+m.number+' original PDF pixels changed in light mode');
   if(i===0)await page.screenshot({path:'qa-screenshots/practice-sheets/imported/'+code+'-light.png'});
   await page.emulateMedia({colorScheme:'dark'});await page.waitForFunction(()=>document.documentElement.dataset.theme==='dark');
   await page.evaluate(()=>window.academicBack());await page.locator('main .ci-row').first().waitFor();
   if(m.studio){
    await page.getByRole('link',{name:'Solutions for chapter '+m.number,exact:true}).click();
    await page.locator('.practice-fragment canvas').first().waitFor({timeout:20000});
    assert.equal(await page.locator('main .practice-question').count(),0);
    await page.evaluate(()=>window.academicBack());await page.locator('main .ci-row').first().waitFor();
   }
   total++;
   console.log('Practice chapter PASS',code,m.number);
  }
  if(practiceComplete[code]){
   await page.getByRole('button',{name:'Original complete PDF ›',exact:true}).click();
   await page.locator('.practice-original-page[data-rendered=true]').first().waitFor({timeout:20000});
   assert.equal(await page.locator('.practice-page-slot').count(),practiceComplete[code].pages);
   await page.evaluate(()=>window.academicBack());await page.locator('main .ci-row').first().waitFor();
  }
  console.log('PASS '+code+' '+practiceSheets[code].length+' real chapter PDFs');
 }
 assert.deepEqual(q.errors,[]);console.log('Verified '+total+' actual original PDF chapters in both themes.');
}finally{await q.close()}
