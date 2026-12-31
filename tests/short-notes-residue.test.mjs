// Regression: imported authoring text and widget readouts must not reach the Short Notes reader,
// tool titles must be human titles, and Short Notes carry no bookmark / mark-complete controls.
// Needs browser-stage (sh tools/stage.sh).
import assert from 'node:assert/strict';
import {launch} from './qa-helpers.mjs';
const qa=await launch();const {page}=qa;
let tools=0;
try{
 await page.setViewportSize({width:1280,height:800});
 for(const [code,chapters] of [['AML2050',[1,3,6,7,8,10]],['AML2060',[1,2,3]],['AML2070',[8,9]]]){
  await qa.open(code);
  for(const n of chapters){
   await qa.nav('Short notes');
   const back=page.getByRole('button',{name:'Back to chapters',exact:true});if(await back.count())await back.click();
   await page.locator('main .ci-row').nth(n-1).click();await page.locator('main .studio-topic h2').first().waitFor();
   await page.evaluate(()=>{const m=document.querySelector('main');m.notesJump?.(m.querySelectorAll('.studio-topic').length-1)});
   await page.waitForFunction(()=>[...document.querySelectorAll('main .studio-topic')].every(t=>t.querySelector('h2')));
   // Scroll down, then up, so the contextual floating actions appear and are inspected too.
   await page.evaluate(()=>scrollTo(0,3000));await page.waitForTimeout(150);await page.evaluate(()=>scrollTo(0,2500));await page.waitForTimeout(400);
   const r=await page.evaluate(()=>({text:document.querySelector('main').innerText,titles:[...document.querySelectorAll('main .notes-tool figcaption strong')].map(x=>x.textContent),
    buttons:[...document.querySelectorAll('button')].filter(b=>!b.hidden&&/bookmark|mark (topic|chapter) (in)?complete/i.test(b.textContent+' '+(b.getAttribute('aria-label')??''))).map(b=>b.textContent)}));
   const where=code+' short ch'+n;
   assert.deepEqual(r.buttons,[],where+' bookmark/complete controls');
   assert(!/Learning objective:/.test(r.text),where+' tool-spec text visible');
   assert(!/[━┄■]|ResampleAs|n=1n=5/.test(r.text),where+' copied widget readouts visible');
   for(const t of r.titles){tools++;assert(!/^specification/i.test(t)&&/[A-Za-z]{3}/.test(t),where+' tool title '+JSON.stringify(t))}
  }
 }
 // Positive control: full Notes still offer the floating bookmark.
 await qa.chapter(1);await page.waitForTimeout(400);await page.evaluate(()=>scrollTo(0,3000));await page.waitForTimeout(250);await page.evaluate(()=>scrollTo(0,2500));await page.waitForTimeout(400);
 assert.equal(await page.evaluate(()=>[...document.querySelectorAll('.cfab:not(.is-hidden) button')].filter(b=>b.checkVisibility()&&/Bookmark/.test(b.textContent)).length),1,'Notes floating bookmark missing');
 // Framed-figure CSS must never restyle KaTeX radical glyphs (padding hid the square-root sign).
 await qa.open('ELL1000');await qa.chapter(4);
 await page.evaluate(()=>{const m=document.querySelector('main');m.notesJump?.(m.querySelectorAll('.studio-topic').length-1)});await page.waitForTimeout(700);
 const radicals=await page.evaluate(()=>[...document.querySelectorAll('main .visualization .katex svg')].map(s=>{const c=getComputedStyle(s);return c.paddingTop+' '+c.borderTopWidth+' '+c.marginTop+(s.getBoundingClientRect().height>5?' drawn':' collapsed')}));
 assert(radicals.length>0,'no radicals found');assert.deepEqual([...new Set(radicals)],['0px 0px 0px drawn'],'KaTeX radical restyled');
 assert(tools>10,'tools rendered: '+tools);assert.deepEqual(qa.errors,[]);
 console.log('PASS short notes residue:',tools,'tool titles checked');
}finally{await qa.close()}
