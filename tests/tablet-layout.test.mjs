import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {launch} from './qa-helpers.mjs';

const qa=await launch(),{page}=qa;
const shots=process.env.AH_TABLET_SCREENSHOTS;
if(shots)await mkdir(shots,{recursive:true});
const screenshot=async name=>{if(shots)await page.screenshot({path:join(shots,name+'.png')})};
async function fits(selector='body > main'){
 const geometry=await page.locator(selector).first().evaluate(node=>{
  const r=node.getBoundingClientRect();
  return {left:r.left,right:innerWidth-r.right,width:r.width,overflow:document.documentElement.scrollWidth-innerWidth};
 });
 assert(geometry.width>0 && geometry.left<=32 && geometry.right<=32 && geometry.overflow<=2,
  selector+' must fill the safe viewport: '+JSON.stringify(geometry));
}
try{
 for(const [width,height] of [[360,760],[430,900],[900,1380],[1280,800],[1632,1016]]){
  await page.setViewportSize({width,height});
  await fits('body > header');
  await fits('.home-course-grid');
  if(width>=740)for(const card of await page.locator('.home-course-card').all()){
   const box=await card.boundingBox();
   assert(box.width/box.height>=1.65,'Course cards retain their landscape aspect ratio');
   assert.equal(await card.evaluate(e=>getComputedStyle(e).borderTopLeftRadius),'0px');
  }
 }
 await screenshot('dashboard-dark');
 for(const course of ['AML2050','AML2060','AML2070','AML2080','AMP2090','ELL1000','PYL1002']){
  await qa.open(course);
  await fits('main.course-home');
  if(course==='AMP2090'){
   await qa.nav('Notes');await fits();
   assert.equal(await page.locator('.notes-wide-nav').count(),0,'The intentionally empty course does not invent topics');
   continue;
  }
  await qa.chapter(1);
  await fits('.chat-thread');
  const topics=page.locator('.notes-wide-nav button');
  assert(await topics.count()>0,course+' uses its own within-chapter topics');
  await page.locator('.studio-topic h2').first().waitFor();
  if(course==='AML2050'){
   await screenshot('learning-studio-dark');
   const nav=page.locator('.notes-wide-nav');
   if(await topics.count()>1){
    await topics.nth(1).click();
    await page.waitForFunction(()=>document.querySelectorAll('.notes-wide-nav button')[1].getAttribute('aria-current')==='location');
    await page.evaluate(()=>window.scrollTo(0,0));
   }
   const opened=await page.locator('.notes-reading-column').boundingBox();
   await nav.locator('summary').click();
   const collapsed=await page.locator('.notes-reading-column').boundingBox();
   assert(collapsed.width>opened.width+150,'Collapsing the topics frees the reading width');
   await nav.locator('summary').click();
  }
  const prose=await page.locator('.chat-reply :is(.studio-topic>p,.notes-math,.equation)').evaluateAll(nodes=>
   nodes.filter(node=>!node.closest('[data-gallery]')).map(node=>[getComputedStyle(node).backgroundColor,getComputedStyle(node).backgroundImage]));
  assert(prose.every(([color,image])=>color==='rgba(0, 0, 0, 0)'&&image==='none'),course+' has boxed prose or equations');
 }
 await qa.open('AML2050');
 for(const screen of ['Tutorials','Formula sheets','Attendance','Settings','Short notes','Practice sheets']){
  await qa.nav(screen);
  await fits();
 }
 await page.evaluate(()=>{globalThis.AcademicStylus={nativeContactEvents:()=>true}});
 await page.locator('main .ci-row').first().click();
 await fits('.practice-split');
 await page.getByRole('button',{name:'Solution for question 1',exact:true}).click();
 const pane=page.getByRole('complementary',{name:'Solution workspace'});
 const ink=pane.locator('.practice-ink');
 await ink.scrollIntoViewIfNeeded();
 await page.waitForTimeout(300);
 await screenshot('practice-split-dark');
 const viewport=page.locator('.practice-document-viewport');
 assert((await pane.boundingBox()).width>500);
 assert((await viewport.boundingBox()).width>500);
 await page.getByRole('button',{name:'Full questions',exact:true}).click();
 assert(await pane.isHidden());
 await page.getByRole('button',{name:'Show Solution',exact:true}).click();
 assert(await pane.isVisible());
 const event=(phase,eraser,dx,dy)=>ink.evaluate((svg,{phase,eraser,dx,dy})=>{
  const r=svg.getBoundingClientRect();
  window.dispatchEvent(new CustomEvent('academic:stylus-contact',{detail:{
   phase,pointer:77,eraser,tool:2,buttons:eraser?32:0,keys:0,device:'QA stylus',
   samples:[[r.left+dx,r.top+dy,.7]]
  }}));
 },{phase,eraser,dx,dy});
 const stroke=ink.locator('g').first().locator('path');
 await event('down',false,35,50);
 await event('move',false,95,50);
 await event('up',false,95,50);
 assert.equal(await stroke.count(),1);
 await event('down',false,35,84);
 await event('button',true,35,84);
 await event('move',true,65,50);
 await event('button',false,65,50);
 await event('up',false,65,50);
 assert.equal(await stroke.count(),0,'Barrel erasing removes the stroke without leaving an ink dot');
 await page.getByRole('button',{name:'Undo handwriting'}).click();
 assert.equal(await stroke.count(),1);
 await page.getByRole('button',{name:'Redo handwriting'}).click();
 assert.equal(await stroke.count(),0);
 await event('down',false,35,80);
 await event('move',false,95,80);
 await event('up',false,95,80);
 assert.equal(await stroke.count(),1,'Pen writes again after barrel release');
 await page.emulateMedia({colorScheme:'light'});
 await qa.open('AML2080');await qa.chapter(1);
 await page.waitForFunction(()=>document.documentElement.dataset.theme==='light');
 const figure=page.locator('[data-gallery=figure]').first();
 await figure.waitFor();
 assert.equal(await figure.evaluate(node=>getComputedStyle(node).backgroundColor),'rgba(246, 248, 251, 0.96)','A light gallery protects the labels from the artwork');
 await screenshot('learning-studio-light');
 assert.deepEqual(qa.errors,[]);
 console.log('Responsive shell, seven course readers, topic rail, Practice split and synthetic native stylus transitions passed.');
}finally{await qa.close()}
