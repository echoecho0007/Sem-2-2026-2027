import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {launch} from './qa-helpers.mjs';

const qa=await launch(),{page}=qa;
const path=process.env.AH_VISUAL_SCREENSHOTS;
if(path)await mkdir(path,{recursive:true});
const snap=async name=>{if(path)await page.screenshot({path:join(path,name+'.png')})};
const sizes=[[393,852],[900,1300],[1280,800],[1632,1016]];
try{
 for(const theme of ['dark','light']){
  await page.emulateMedia({colorScheme:theme});
  await page.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
  for(const [width,height] of sizes){
   await page.setViewportSize({width,height});
   const cards=await page.locator('.home-course-card').evaluateAll(nodes=>nodes.map(n=>{
    const r=n.getBoundingClientRect(),s=getComputedStyle(n),title=n.querySelector('.home-course-copy');
    return {width:r.width,height:r.height,radius:s.borderRadius,metal:s.backgroundImage,
     themeMetal:s.getPropertyValue('--pg-metal').trim(),source:n.querySelector('img')?.getAttribute('src'),
     titleFits:title.getBoundingClientRect().top>=r.top&&title.getBoundingClientRect().bottom<=r.bottom};
   }));
   assert.equal(cards.length,7);
   assert(cards.every(c=>c.radius==='0px'&&c.metal!=='none'&&c.themeMetal&&c.source.startsWith('monoliths/')&&c.titleFits));
   assert(cards.every(c=>Math.abs(c.width-cards[0].width)<2&&Math.abs(c.height-cards[0].height)<2));
   assert(cards.every(c=>Math.abs(c.width/c.height-16/9)<.04));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  }
  await snap('monoliths-'+theme);
 }
 const resolution=await page.evaluate(async()=>{
  const art=new Image();
  art.src='notes-art/hd/AML2050/g1.webp';
  await art.decode();
  return [art.naturalWidth,art.naturalHeight];
 });
 assert.deepEqual(resolution,[3840,3840],'Large-screen artwork is rendered at UHD dimensions');
 await qa.open('AML2050');
 await qa.chapter(1);
 await page.locator('[data-gallery]').first().waitFor();
 const first=page.locator('.studio-topic [data-gallery=figure]').first();
 await first.getByRole('button',{name:'Expand figure'}).click();
 await page.getByRole('dialog',{name:'Expanded diagram'}).waitFor();
 await page.getByRole('button',{name:'Close diagram'}).click();
 await page.getByRole('dialog',{name:'Expanded diagram'}).waitFor({state:'detached'});
 await page.evaluate(()=>document.querySelector('main').notesJump(14));
 const wideTool=page.locator('main [data-gallery]:is([data-gallery=standard],[data-gallery=extended]):has(input[type=range])').first();
 await wideTool.scrollIntoViewIfNeeded();
 const state=await wideTool.evaluate(node=>{
  const input=node.querySelector('input[type=range]');
  input.value=input.max;input.dispatchEvent(new Event('input',{bubbles:true}));
  window.__galleryTestInput=input;return input.value;
 });
 const position=await page.evaluate(()=>scrollY);
 await wideTool.getByRole('button',{name:'Expand interactive'}).click();
 const dialog=page.locator('dialog.gallery-dialog[open]');
 await dialog.waitFor();
 assert(await dialog.locator('input[type=range]').count()>0);
 assert(await page.evaluate(value=>document.querySelector('.gallery-dialog').contains(window.__galleryTestInput)&&
  window.__galleryTestInput.value===value,state));
 await snap('expanded-interactive');
 await dialog.getByRole('button',{name:'Close expanded interactive'}).click();
 await dialog.waitFor({state:'detached'});
 assert(await page.evaluate(value=>window.__galleryTestInput.isConnected&&window.__galleryTestInput.value===value,state));
 assert(Math.abs((await page.evaluate(()=>scrollY))-position)<100,'Closing restores the reading position');
 const before=await wideTool.boundingBox();
 await page.setViewportSize({width:900,height:1300});
 const after=await wideTool.boundingBox();
 assert(after.width<before.width || Math.abs(after.width-before.width)<2);
 assert(await page.evaluate(()=>window.__galleryTestInput.isConnected));
 for(const code of ['AML2050','AML2060','AML2070','AML2080','ELL1000','PYL1002']){
  await page.setViewportSize({width:1280,height:800});
  await qa.open(code);
  await qa.chapter(1);
  await page.locator('.studio-topic [data-gallery]').first().waitFor();
  const panels=await page.locator('.studio-topic [data-gallery]').evaluateAll(nodes=>nodes.map(node=>{
   const s=getComputedStyle(node),ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
   ctx.fillStyle=s.backgroundColor;ctx.fillRect(0,0,1,1);
   return [ctx.getImageData(0,0,1,1).data[3],s.borderRadius,node.clientWidth,node.parentNode.clientWidth];
  }));
  assert(panels.every(([fill,radius,w,parent])=>fill>=240&&radius==='0px'&&w<=parent+2),code+' gallery');
  if(code==='PYL1002'){await page.locator('.pyl-lab').first().scrollIntoViewIfNeeded();if(path)await page.locator('.pyl-lab').first().screenshot({path:join(path,'physics-gallery.png')});}
 }
 assert.deepEqual(qa.errors,[]);
 console.log('Gallery frames, live expansion, equal-size card artwork, both themes, six authored courses and responsive scaling passed.');
}finally{await qa.close()}
