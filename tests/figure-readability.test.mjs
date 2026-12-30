import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {launch} from './qa-helpers.mjs';
import chapter from '../courses/AML2080/notes/ch02.mjs';

const qa=await launch(),{page}=qa;
const screenshots=process.env.AH_VISUAL_SCREENSHOTS;
if(screenshots)await mkdir(screenshots,{recursive:true});
const energy=chapter.blocks.find(b=>b.value?.includes('small element of a solid'));
const old=structuredClone(energy.fig);
old.el.find(op=>op[3]==='E_g (generation)')[2]=100;
function overlaps(a,b){
 return Math.min(a.right,b.right)>Math.max(a.left,b.left)&&
  Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top);
}
const panel=page.locator('[data-gallery=figure]').filter({hasText:'Energy entering, leaving and being generated within a small element'});
const measure=element=>element.evaluate(node=>{
 const labels=[...node.querySelectorAll('svg text')];
 const find=text=>labels.find(n=>n.textContent===text)?.getBoundingClientRect().toJSON();
 return [find('control volume'),find('E_g (generation)')];
});
try{
 await page.setViewportSize({width:1440,height:900});
 await qa.open('AML2080');await qa.chapter(2);
 await page.waitForFunction(()=>typeof document.querySelector('main').notesJump==='function');
 await page.evaluate(()=>document.querySelector('main').notesJump(3));
 await panel.waitFor();
 for(const theme of ['dark','light']){
  await page.emulateMedia({colorScheme:theme});
  await page.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
  for(const size of [{width:1440,height:900},{width:393,height:852}]){
   await page.setViewportSize(size);
   await panel.evaluate(element=>element.scrollIntoView({block:'center'}));
   const [name,generation]=await measure(panel);
   assert(name?.width&&generation?.width&&!overlaps(name,generation),theme+' figure labels overlap');
   assert(await panel.evaluate(n=>{
    const ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
    ctx.fillStyle=getComputedStyle(n).backgroundColor;
    ctx.fillRect(0,0,1,1);
    return ctx.getImageData(0,0,1,1).data[3]>=240 && getComputedStyle(n.querySelector('figcaption')).textShadow==='none';
   }));
   if(screenshots)await panel.screenshot({path:join(screenshots,'energy-'+theme+'-'+size.width+'.png')});
  }
 }
 await page.setViewportSize({width:1440,height:900});
 const compatible=await page.evaluate(async spec=>{
  const {renderFigure}=await import('/notes-figures.mjs');
  const host=document.createElement('div');host.innerHTML=renderFigure(spec)+renderFigure(spec);
  document.body.append(host);
  const [first,second]=host.querySelectorAll('svg');
  const center=[...first.querySelectorAll('text')].filter(n=>['control volume','E_g (generation)'].includes(n.textContent));
  const ok=Math.abs(Number(center[0].getAttribute('y'))-Number(center[1].getAttribute('y')))>=15;
  const isolated=first.querySelector('marker').id!==second.querySelector('marker').id;
  host.remove();
  return {ok,isolated};
 },old);
 assert.deepEqual(compatible,{ok:true,isolated:true},'Previously downloaded diagram data still renders correctly');
 const button=panel.getByRole('button',{name:'Expand figure'});
 await button.scrollIntoViewIfNeeded();
 const y=await page.evaluate(()=>scrollY);
 await button.click();
 const viewer=page.getByRole('dialog',{name:'Expanded diagram'});
 await viewer.waitFor();
 const [name,generation]=await measure(viewer);
 assert(name?.width&&generation?.width&&!overlaps(name,generation),'expanded labels');
 assert(await viewer.evaluate(d=>{
  for(const a of d.querySelectorAll('[marker-end]')){
   const id=a.getAttribute('marker-end').slice(5,-1);
   if(!id.startsWith('expanded-')||!d.contains(document.getElementById(id))) return false;
  }
  return d.open;
 }));
 await page.keyboard.press('+');
 assert(await viewer.locator('.dv-stage').evaluate(node=>new DOMMatrix(getComputedStyle(node).transform).a>1));
 await page.keyboard.press('Escape');
 await viewer.waitFor({state:'detached'});
 assert.equal(Math.round(await page.evaluate(()=>scrollY)),Math.round(y));
 assert(await button.evaluate(n=>n===document.activeElement));
 await page.setViewportSize({width:393,height:852});
 await button.click();await viewer.waitFor();
 const cdp=await qa.ctx.newCDPSession(page);
 const touch=(type,points)=>cdp.send('Input.dispatchTouchEvent',{
  type,touchPoints:points.map(([x,y,id])=>({x,y,id}))
 });
 await touch('touchStart',[[150,300,1],[230,300,2]]);
 await touch('touchMove',[[93,300,1],[290,300,2]]);
 await touch('touchEnd',[]);
 assert(await viewer.locator('.dv-stage').evaluate(n=>new DOMMatrix(getComputedStyle(n).transform).a>1.25),'pinch zoom');
 await page.keyboard.press('0');
 await touch('touchStart',[[180,300,1]]);
 await touch('touchMove',[[180,363,1]]);
 await touch('touchMove',[[180,472,1]]);
 await touch('touchEnd',[]);
 await viewer.waitFor({state:'detached'});
 assert.deepEqual(qa.errors,[]);
 console.log('Heat Transfer energy labels, cached diagrams, layered backgrounds, compact/tablet screens and expanded viewer passed.');
}finally{await qa.close()}
