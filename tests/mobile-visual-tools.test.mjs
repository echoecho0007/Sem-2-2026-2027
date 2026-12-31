import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {launch} from './qa-helpers.mjs';
import {pageAudit} from './page-audit.mjs';

const qa=await launch({colorScheme:'light'});
const {page}=qa;
const shots=process.env.AH_MOBILE_VISUAL_SCREENSHOTS;
if(shots)await mkdir(shots,{recursive:true});

async function materialize(){
 await page.locator('main .studio-topic h2').first().waitFor();
 await page.evaluate(()=>{
  const main=document.querySelector('main');
  main.notesJump(main.querySelectorAll('.studio-topic').length-1);
 });
}

async function check(id){
 const tool=page.locator(`.notes-tool[data-tool="${id}"]`).first();
 await tool.scrollIntoViewIfNeeded();
 const caption=tool.locator('figcaption strong');
 assert(await caption.textContent(),id+' has a meaningful caption');
 const plot=tool.locator('svg.tool-plot').first();
 assert(await plot.isVisible(),id+' renders a scientific graphic');
 assert(await plot.locator('line,path,circle,rect,polyline,ellipse').count(),id+' has visible diagram geometry');
 await page.waitForFunction(id=>document.querySelector(`[data-tool="${id}"] select`)?.dataset.hubControl||document.querySelector(`[data-tool="${id}"] input[type=range]`),id);
 const range=tool.locator('input[type=range]').first(),select=tool.locator('select').first();
 const before=await tool.locator('.tool-outputs').textContent();
 if(await range.count())await range.fill(await range.getAttribute('max'));
 else if(await tool.locator('.mc-step[aria-label^=Next]').count())await tool.locator('.mc-step[aria-label^=Next]').click();
 else await select.selectOption({index:1});
 await page.waitForFunction(({id,before})=>document.querySelector(`[data-tool="${id}"] .tool-outputs`)?.textContent!==before,{id,before});
 const result=await tool.evaluate(node=>({
  widths:[node.getBoundingClientRect().width,innerWidth,document.documentElement.scrollWidth],
  finite:!/NaN|Infinity|undefined/.test(node.querySelector('.tool-outputs').textContent)
 }));
 assert(result.widths[0]<=result.widths[1]&&result.widths[2]<=result.widths[1]+1,id+' fits the phone viewport');
 assert(result.finite,id+' reports finite readings');
 if(shots)await tool.screenshot({path:join(shots,id+'.png'),animations:'disabled'});
 return tool;
}

try{
 await page.setViewportSize({width:360,height:800});
 await qa.open('AML2060');
 for(const [chapter,ids] of [[8,['micrometer']],[11,['elasticGaugeCompare','vacuumGaugeCompare']]]){
  await qa.nav('Short notes');
  await page.locator('main .ci-row').nth(chapter-1).click();
  await materialize();
  for(const id of ids)await check(id);
  await page.evaluate(()=>window.academicBack());
 }
 for(const [code,chapters] of [
  ['AML2060',[[2,'Notes',/Sensitivity from|Linear and nonlinear response/],[3,'Notes',/First-order step response/],[4,'Notes',/differential output/],[3,'Short notes',/First-order step response/]]],
  ['AML2080',[[5,'Notes',/Thermal penetration into/],[6,'Notes',/Semi-infinite solid/],[6,'Short notes',/Transient temperature penetration/]]]
 ]){
  await qa.open(code);
  for(const [chapter,section,pattern] of chapters){
   if(section==='Notes')await qa.chapter(chapter);
   else{
    await qa.nav(section);
    await page.locator('main .ci-row').nth(chapter-1).click();
   }
   await materialize();
   assert(await page.evaluate(()=>{
    const figures=[...document.querySelectorAll('.notes-figure-svg>svg')];
    return figures.length&&figures.every(svg=>{
     const a=svg.getBoundingClientRect(),b=svg.parentElement.getBoundingClientRect();
     return a.width>0&&a.left>=b.left-1&&a.right<=b.right+1;
    });
   }),code+' chapter '+chapter+' shows whole figures on the phone');
   const figure=await page.evaluate(pageAudit);
   const matching=figure.components.filter(c=>pattern.test(c.title));
   assert(matching.length,code+' chapter '+chapter+' figure audit matched no visual');
   for(const component of matching)assert(!component.defects.some(d=>d.startsWith('label-overlap')),JSON.stringify(component));
  }
 }
 await qa.open('AML2070');
 for(const [chapter,id] of [[1,'jointKinematics'],[5,'muscleGeometry'],[6,'jointPower'],[8,'priesViscosity'],[9,'markerAngle']]){
  await qa.chapter(chapter);
  await materialize();
  const tool=await check(id);
  if(id==='jointKinematics'){
   await tool.getByRole('button',{name:'Reset time'}).click();
   const time=tool.locator('input[type=range]').last();
   assert.equal(await time.inputValue(),'0');
   await tool.getByRole('button',{name:'Play',exact:true}).click();
   await page.waitForFunction(()=>+Array.from(document.querySelectorAll('[data-tool=jointKinematics] input[type=range]')).at(-1).value>0);
   await tool.getByRole('button',{name:'Pause',exact:true}).click();
   const before=await time.inputValue();
   await tool.getByRole('button',{name:'Expand interactive'}).click();
   await page.setViewportSize({width:1280,height:800});
   assert.equal(await time.inputValue(),before);
   await page.getByRole('button',{name:'Close expanded interactive'}).click();
   await page.setViewportSize({width:360,height:800});
   assert.equal(await time.inputValue(),before);
  }
 }
 assert.deepEqual(qa.errors,[]);
 console.log('Eight corrected tools rendered and reacted to inputs. Mobile layout, chart label spacing and interactive expansion passed.');
}finally{await qa.close()}
