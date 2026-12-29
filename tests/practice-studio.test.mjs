import assert from 'node:assert/strict';
import {launch} from './qa-helpers.mjs';
import {practiceSheets} from '../browser-stage/practice-sheets-registry.mjs';
const code='AML2050';
const chapter=practiceSheets[code][0];
assert(chapter.studio,'The rebuilt AML2050 chapter fixture is required.');
const qa=await launch(),{page,ctx}=qa;
try{
 await qa.open(code);await qa.nav('Practice sheets');
 await page.locator('main .ci-row').first().click();
 await page.locator('.practice-fragment canvas').first().waitFor();
 assert.equal(await page.getByRole('toolbar',{name:'Practice tools'}).getByRole('button').count(),8);
 const q1=page.locator('[data-question="1"]'),q2=page.locator('[data-question="2"]');
 assert.equal(await page.locator('main input[type=checkbox]').count(),chapter.questions);
 assert.equal(await q1.locator('.practice-check').evaluate(c=>c.previousElementSibling.matches('.practice-fragment')&&c.parentElement.nextElementSibling.matches('.practice-fragment')),true);
 assert(!await q1.locator('.practice-official-answer').isVisible());
 await q1.getByRole('checkbox').check();
 assert(!await q2.getByRole('checkbox').isChecked());
 const solution=q1.getByRole('button',{name:'Solution for question 1'});
 await solution.click();
 const surface=q1.locator('.practice-ink');
 await surface.waitFor();await surface.scrollIntoViewIfNeeded();
 const cdp=await ctx.newCDPSession(page);
 const box=await surface.boundingBox();
 const x=box.x+box.width/3,y=box.y+box.height/3;
 const pen=async(type,x,y)=>cdp.send('Input.dispatchMouseEvent',{type,x,y,button:'left',buttons:type==='mouseReleased'?0:1,pointerType:'pen',force:type==='mouseReleased'?0:.65,clickCount:1});
 await pen('mousePressed',x,y);await pen('mouseMoved',x+15,y+9);await pen('mouseMoved',x+22,y+13);await pen('mouseReleased',x+22,y+13);
 await surface.locator('path').first().waitFor();
 const drawing=await surface.locator('path').first().getAttribute('d');
 await page.getByRole('button',{name:'Undo handwriting'}).click();assert.equal(await surface.locator('path').count(),0);
 await page.getByRole('button',{name:'Redo handwriting'}).click();assert.equal(await surface.locator('path').first().getAttribute('d'),drawing);
 await page.getByRole('button',{name:'Show official answers'}).click();await q1.locator('.practice-official-answer').waitFor();
 assert.equal(await surface.locator('path').first().getAttribute('d'),drawing);assert(await q1.getByRole('checkbox').isChecked());
 const handle=q1.getByRole('button',{name:'Resize Solution'});
 const h0=await surface.getAttribute('viewBox');await handle.focus();await page.keyboard.press('ArrowDown');
 assert.notEqual(await surface.getAttribute('viewBox'),h0);
 const h1=await surface.getAttribute('viewBox');await solution.click();await solution.click();
 assert.equal(await surface.getAttribute('viewBox'),h1);
 await page.getByRole('button',{name:'Scientific calculator',exact:true}).click();
 const calc=page.locator('.practice-calculator');await calc.locator('input').fill('2^5+1');await calc.getByRole('button',{name:'Calculate'}).click();
 await page.waitForFunction(()=>document.querySelector('.practice-calculator output').textContent==='33');
 await page.getByRole('button',{name:'Close calculator'}).click();
 for(const colorScheme of ['light','dark']){
  await page.emulateMedia({colorScheme});
  assert.equal(await surface.evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(255, 255, 255)');
  await page.waitForFunction(theme=>document.documentElement.dataset.theme===theme,colorScheme);
  const checkStyle=await q1.getByRole('checkbox').evaluate(input=>{
   const cb=input.getBoundingClientRect(), prompt=input.parentElement.getBoundingClientRect(),style=getComputedStyle(input);
   return {width:cb.width,height:cb.height,right:prompt.right-cb.right,left:cb.left-prompt.left,fill:style.backgroundColor};
  });
  assert(Math.abs(checkStyle.right)<=12&&checkStyle.left>0,'completion checkbox is anchored to the final stem line');
  assert(checkStyle.width<=16&&checkStyle.height<=16,'completion checkbox retains its compact size');
  assert.equal(checkStyle.fill,'rgb(71, 118, 90)');

 }
 await page.evaluate(()=>window.academicBack());await page.locator('main .ci-row').first().waitFor();
 await page.getByRole('link',{name:'Solutions for chapter 1',exact:true}).click();
 await page.locator('.practice-fragment canvas').first().waitFor();
 assert.equal(await page.getByRole('toolbar',{name:'Practice tools'}).count(),0);
 await page.evaluate(()=>window.academicBack());await page.locator('main .ci-row').first().click();
 await q1.getByRole('checkbox').waitFor();assert(await q1.getByRole('checkbox').isChecked());
 await solution.click();assert.equal(await surface.locator('path').first().getAttribute('d'),drawing);assert.equal(await surface.getAttribute('viewBox'),h1);
 // Exercise selection and editing using stylus events.
 await surface.scrollIntoViewIfNeeded();
 const inkBox=await surface.boundingBox();
 const sx=inkBox.x+inkBox.width/3,sy=inkBox.y+box.height/3;
 await page.getByRole('button',{name:'Lasso',exact:true}).click();
 await pen('mousePressed',sx-12,sy-14);
 for(const point of [[sx+34,sy-14],[sx+34,sy+26],[sx-12,sy+26],[sx-12,sy-14]])await pen('mouseMoved',...point);
 await pen('mouseReleased',sx-12,sy-14);
 const lasso=surface.locator('.practice-lasso-box');await lasso.waitFor();
 const selection=await lasso.boundingBox();
 const cx=selection.x+selection.width/2,cy=selection.y+selection.height/2;
 await pen('mousePressed',cx,cy);await pen('mouseMoved',cx+20,cy+15);await pen('mouseReleased',cx+20,cy+15);
 assert.notEqual(await surface.locator('path').first().getAttribute('d'),drawing);
 await page.getByRole('button',{name:'Undo handwriting'}).click();
 assert.equal(await surface.locator('path').first().getAttribute('d'),drawing);
 await page.getByRole('button',{name:'Eraser',exact:true}).click();
 await pen('mousePressed',sx+13,sy+7);await pen('mouseReleased',sx+13,sy+7);
 assert.equal(await surface.locator('path').count(),0);
 await page.getByRole('button',{name:'Undo handwriting'}).click();
 assert.equal(await surface.locator('path').first().getAttribute('d'),drawing);

 const viewport=page.locator('.practice-document-viewport');
 const rect=await viewport.boundingBox(),bwidth=await viewport.locator('.practice-paper').evaluate(p=>p.offsetWidth);
 const mx=rect.x+rect.width/2,my=rect.y+80;
 const touch=(type,p)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:p});
 await touch('touchStart',[{x:mx-35,y:my,id:0},{x:mx+35,y:my,id:1}]);
 await touch('touchMove',[{x:mx-57,y:my,id:0},{x:mx+57,y:my,id:1}]);
 await touch('touchEnd',[]);
 assert((await viewport.locator('.practice-paper').evaluate(p=>p.offsetWidth))>bwidth*1.3);
 assert.equal(await surface.locator('path').first().getAttribute('d'),drawing);
 if(practiceSheets[code][1].solutionMissing?.length===0){
  await page.evaluate(()=>window.academicBack());
  await page.locator('main .ci-row').nth(1).click();
  const supplemented=page.locator('main [data-question="11"] .practice-official-answer');
  await supplemented.waitFor({state:'attached'});
  assert.equal(await supplemented.isVisible(),false);
  await page.getByRole('button',{name:'Show official answers'}).click();
  assert.equal(await supplemented.locator('.practice-answer-label').textContent(),'Worked solution');
  await supplemented.scrollIntoViewIfNeeded();
  await supplemented.locator('canvas').first().waitFor();
 }
 assert.deepEqual(qa.errors,[]);
 console.log('Practice Studio browser smoke test passed for AML2050 chapter 1.');
}finally{await qa.close()}
