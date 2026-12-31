import assert from 'node:assert/strict';
import {launch} from './qa-helpers.mjs';
import {pageAudit} from './page-audit.mjs';
const qa=await launch(),{page}=qa;
try{
 await page.setViewportSize({width:1280,height:800});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [course,section,n,match] of [
  ['AML2060','Notes',7,/aircraft angular motions/],
  ['AML2050','Short notes',11,/multimode heat equation/i],
  ['AML2070','Short notes',2,/four measurement techniques/],
  ['AML2080','Notes',4,/flat plate with fins/],
  ['ELL1000','Notes',6,/star–delta comparison/i],
  ['ELL1000','Short notes',6,/star–delta comparison/i]
 ]){
  await qa.open(course);
  if(section==='Notes')await qa.chapter(n);
  else{
   await qa.nav(section);
   await page.locator('main .ci-row').nth(n-1).click();
  }
  await page.locator('.studio-topic h2').first().waitFor();
  await page.evaluate(()=>window.document.querySelector('main').notesJump?.(document.querySelectorAll('.studio-topic').length-1));
  await page.evaluate(()=>{for(const d of document.querySelectorAll('main details:not(.chat-tools)'))d.open=true});
  await page.addStyleTag({content:'main .studio-topic {content-visibility:visible!important}'});
  await page.waitForTimeout(250);
  const r=await page.evaluate(pageAudit);
  assert(!r.overflow&&!r.mathErrors.length&&!r.leaks.length,course+' chapter '+n+' reader integrity');
  const figure=r.components.find(c=>match.test(c.title));
  assert(figure&&figure.geometry>0,course+' chapter '+n+' must draw its diagram');
  assert(!figure.defects.some(d=>/label-overlap|label-clipped/.test(d)),JSON.stringify(figure));
  console.log(course,section,n,figure.title,'no overlapping or clipped labels',r.components.length,'chapter visuals');
 }
 assert.deepEqual(qa.errors,[]);
}finally{await qa.close()}
