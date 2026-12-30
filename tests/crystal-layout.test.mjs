import assert from 'node:assert/strict';
import {launch} from './qa-helpers.mjs';

const qa=await launch(),{page}=qa;
try{
 const homeStyle=await page.locator('.home-course-card').first().evaluate(node=>{
  const style=getComputedStyle(node);
  return {clip:style.clipPath,background:getComputedStyle(document.body).backgroundColor,shadow:style.boxShadow};
 });
 assert.equal(homeStyle.clip,'none','Course cards must not have chamfered glass clipping');
 assert.equal(homeStyle.background,'rgb(0, 0, 0)','Royal Black uses pure AMOLED black');
 assert(!homeStyle.shadow.includes('inset'),'No reflective glass rim');
 await page.evaluate(()=>{
  globalThis.AcademicSystem={orientation:()=>localStorage.getItem('native:test-orientation')??'portrait',
   setOrientation:value=>localStorage.setItem('native:test-orientation',value)};
 });
 await page.getByRole('button',{name:'Open navigation'}).click();
 const sidebar=page.locator('#nav');
 assert.deepEqual(await sidebar.locator('.drawer-course-group button').evaluateAll(
  buttons=>buttons.map(button=>button.getAttribute('aria-label'))
 ),['Course home','Notes','Tutorials','Practice sheets','Formula sheets','Short notes']);
 assert.equal(await sidebar.locator('.drawer-more').count(),0);
 await page.getByRole('button',{name:'Close navigation'}).click();
 await page.locator('#hub-drawer').waitFor({state:'hidden'});
 await qa.nav('Settings');
 const options=page.locator('input[name=display-orientation]');
 assert.deepEqual(await options.evaluateAll(nodes=>nodes.map(x=>x.value)),['portrait','landscape']);
 await page.getByRole('radio',{name:'Landscape',exact:true}).check();
 await qa.open('AML2050');await qa.nav('Settings');
 assert(await page.getByRole('radio',{name:'Landscape',exact:true}).isChecked());

 await page.setViewportSize({width:1120,height:680});
 await qa.nav('Practice sheets');await page.locator('main .ci-row').first().click();
 const document=page.getByRole('complementary',{name:'Solution workspace'});
 const shell=page.locator('.practice-split');
 await shell.locator('canvas').first().waitFor();
 assert(await document.isVisible());
 const one=page.getByRole('button',{name:'Solution for question 1',exact:true});
 await one.click();
 const ink=document.locator('.practice-ink');
 assert(await ink.isVisible());
 await ink.evaluate(e=>e.dataset.testIdentity='same workspace');
 await page.getByRole('separator',{name:'Resize question and Solution panels'}).press('ArrowRight');
 assert.equal(await page.getByRole('separator',{name:'Resize question and Solution panels'}).getAttribute('aria-valuenow'),'53');
 await document.getByRole('button',{name:'Full width'}).click();
 assert(await shell.locator('.practice-document-viewport').isHidden());
 await document.getByRole('button',{name:'Split view',exact:true}).click();
 assert(await shell.locator('.practice-document-viewport').isVisible());
 await page.setViewportSize({width:393,height:852});
 await page.locator('.practice-paper .practice-ink').waitFor();
 assert.equal(await page.locator('.practice-paper .practice-ink').getAttribute('data-test-identity'),'same workspace');
 assert(await document.isHidden());
 const complete=page.getByRole('checkbox',{name:'Question 1 complete'});
 await complete.check();
 assert.equal(await page.locator('.practice-completion').textContent(),' · 1/12 complete');
 await complete.uncheck();
 assert.equal(await page.locator('.practice-completion').textContent(),' · 0/12 complete');
 await qa.open('PYL1002');
 await qa.nav('Practice sheets');
 await page.locator('main .ci-row').nth(1).click();
 const stem=page.locator('.practice-question[data-question="2"] .practice-stem');
 const text=stem.locator('.practice-fragment').first();
 const diagram=stem.locator('.practice-fragment').nth(1);
 assert((await text.boundingBox()).height<50,'Q2 page break should leave only the statement');
 assert((await diagram.boundingBox()).height>140,'Q2 diagram must retain its full height');
 await page.evaluate(()=>{
  const states=[{uid:'preview-user',name:'Sample Applicant',email:'sample@example.test',
   requestedAt:'2026-12-29T10:00:00Z',status:'pending',slot:''}];
  globalThis.AcademicAccess={
   configured:()=>true,edition:()=>'master',hasSession:()=>true,
   send(id,operation,input){
    if(operation==='grant'){
     const row=states.find(x=>x.uid===JSON.parse(input).uid);
     row.status='approved';row.approvedAt='2026-12-29T10:10:00Z';
    }
    const licenses=states[0].status==='approved'?[{state:'approved'}]:[];
    const payload=operation==='status'?{administrator:true}:{requests:states,licenses};
    queueMicrotask(()=>window.__academicAccessReply(id,payload));
   }
  };
 });
 await qa.nav('Settings');
 await page.getByRole('button',{name:'Access Management',exact:true}).click();
 await page.getByRole('heading',{name:'Harshit · Administrator'}).waitFor();
 await page.getByRole('heading',{name:'Sample Applicant'}).waitFor();
 assert(await page.getByLabel('Account password').isHidden());
 await page.getByRole('button',{name:'Approve',exact:true}).click();
 await page.getByText('1 / 40 active · 39 available',{exact:true}).waitFor();
 await page.getByRole('button',{name:'Approved (1)',exact:true}).click();
 await page.getByRole('button',{name:'Revoke access',exact:true}).waitFor();
 assert.deepEqual(qa.errors,[]);
 console.log('Orientation preference, split layout, width control, ink relocation and completion counter passed.');
}finally{await qa.close()}
