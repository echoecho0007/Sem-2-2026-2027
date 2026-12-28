import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
import {launch} from './qa-helpers.mjs';
import {courses} from '../courses/registry.mjs';
import {revisions} from '../courses/short-notes-registry.mjs';
const code=process.env.AH_COURSE,selected=code?courses.filter(c=>c.code===code):courses;
const q=await launch({colorScheme:'light'}),{page}=q;const out='qa-screenshots/short-notes';mkdirSync(out,{recursive:true});
const selector='.notes-visual.has-figure,.notes-diagram,.notes-tool,.visualization,.pyl-lab';
async function scheme(s){await page.emulateMedia({colorScheme:s});await page.waitForFunction(t=>document.documentElement.dataset.theme===t,s);await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))}
async function index(){await page.locator('main.chapter-index .ci-row').first().waitFor();return page.locator('main .ci-row .ci-title').allTextContents()}
try{
 for(const c of selected){
  await q.open(c.code);await q.nav('Notes');
  if(!revisions[c.code]){
   await q.nav('Short notes');await page.waitForFunction(()=>document.querySelector('main').dataset.page==='Revision');assert.equal(await page.locator('main h1').textContent(),'Revision collections');continue;
  }
  const notesTitles=await index();await q.nav('Short notes');assert.deepEqual(await index(),notesTitles);
  const groups=await page.locator('main .ci-group h2').allTextContents();assert.deepEqual(groups,c.notes?[]:(c.modules?.length>1?c.modules.map(m=>m.title):[]));
  await page.screenshot({path:out+'/'+c.code+'-index.png'});
  let totalMath=0,totalTools=0,totalFigures=0,actions=0;
  for(const [i,m] of revisions[c.code].manifest.chapters.entries()){
   await page.locator('main .ci-row').nth(i).click();
   if(m.missing){await page.getByText('Revision material for this chapter was not supplied.',{exact:false}).waitFor();await page.getByRole('button',{name:'Back to chapters'}).click();await index();continue}
   await page.locator('main .studio-topic h2').first().waitFor();
   await page.waitForFunction(()=>typeof document.querySelector('main').notesJump==='function');
   await page.evaluate(()=>{const main=document.querySelector('main');main.notesJump(main.querySelectorAll('.studio-topic').length-1)});
   await page.waitForFunction(()=>[...document.querySelectorAll('main .studio-topic')].every(s=>s.querySelector('h2')));
   assert.equal(await page.locator('main').getAttribute('data-notes-theme'),c.code);
   const document=(await revisions[c.code].load(m.file)).default;
   const expectedTools=document.blocks.filter(b=>b.kind==='revision-tool').length;
   const expectedFigures=document.blocks.filter(b=>b.kind==='visual'||b.kind==='diagram').length;
   const metrics=await page.evaluate(({selector})=>{
    const main=window.document.querySelector('main'),nodes=[...main.querySelectorAll('.studio-topic :is(p,li,h2,h3,.notes-math,figcaption)')];
    return {math:main.querySelectorAll('.katex').length,errors:main.querySelectorAll('.math-error,.katex-error,.tool-missing').length,tools:main.querySelectorAll('.notes-tool,.visualization,.pyl-lab').length,figures:main.querySelectorAll('.notes-visual.has-figure,.notes-diagram').length,patches:nodes.filter(e=>!e.closest('.notes-tool,.visualization,.pyl-lab')&&getComputedStyle(e).backgroundColor!=='rgba(0, 0, 0, 0)').length,body:main.innerText,svg:main.querySelectorAll(selector+' svg').length};
   },{selector});
   assert.equal(metrics.errors,0,c.code+' '+i+' math/model error');assert.equal(metrics.tools,expectedTools,c.code+' '+i+' tools');assert.equal(metrics.figures,expectedFigures,c.code+' '+i+' figures');
   assert.equal(metrics.patches,0,c.code+' '+i+' white patches');
   assert(!/Artifact ID:|(?:recreation|replication|reconstruction) specification:|Description for AI replication:/i.test(metrics.body),c.code+' '+i+' specification leaked');
   totalMath+=metrics.math;totalTools+=metrics.tools;totalFigures+=metrics.figures;
   if(expectedTools){
    const changed=await page.evaluate(()=>{let n=document.querySelector('main :is(.notes-tool,.visualization,.pyl-lab) input[type=range]');if(!n)return null;const old=n.value;n.value=+old===+n.min?n.max:n.min;n.dispatchEvent(new Event('input',{bubbles:true}));return n.value!==old});
    if(changed!==null){assert(changed);actions++}
   }
   if(c.code==='AML2050'&&[11,12,13].includes(m.number)){
    const result=await page.evaluate(()=>{let controls=0;const tools=[...document.querySelectorAll('main .notes-tool')];
     for(const tool of tools){for(const c of tool.querySelectorAll('input[type=range],select')){
      c.value=c.tagName==='SELECT'?c.options[c.options.length-1].value:c.max;
      c.dispatchEvent(new Event(c.tagName==='SELECT'?'change':'input',{bubbles:true}));controls++;
     }}
     return {controls,plots:tools.reduce((n,t)=>n+t.querySelectorAll('.tool-plot').length,0),invalid:tools.some(t=>[...t.querySelectorAll('svg')].some(s=>/NaN|Infinity/.test(s.innerHTML)))};
    });
    assert(result.controls>=expectedTools);assert.equal(result.invalid,false);assert(result.plots>expectedTools);
    await page.locator('main .notes-tool').first().screenshot({path:out+'/'+c.code+'-ch'+m.number+'-light-tool.png'});
   }
   assert.equal(await page.locator('main .studio-topic-actions,main .chat-complete').count(),0);
   assert.equal(await page.locator('.cfab:not(.is-hidden)').count(),0);
   assert(!/^\s*\|(?:\s*:?-{3,}:?\s*\|){2,}\s*$/m.test(metrics.body),c.code+' '+i+' raw Markdown table');
   if(i===0){await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:out+'/'+c.code+'-light.png'});}
   await scheme('dark');assert.equal(await page.locator('main').evaluate(x=>getComputedStyle(x).backgroundColor),'rgb(0, 0, 0)');if(i===0)await page.screenshot({path:out+'/'+c.code+'-dark.png'});if(c.code==='AML2050'&&[11,12,13].includes(m.number))await page.locator('main .notes-tool').first().screenshot({path:out+'/'+c.code+'-ch'+m.number+'-dark-tool.png'});
   await scheme('light');await page.evaluate(()=>window.academicBack());await index();
   console.log('REVISION PASS',c.code,m.number,JSON.stringify({math:metrics.math,tools:metrics.tools,figures:metrics.figures}));
  }
  console.log('COURSE PASS',c.code,JSON.stringify({totalMath,totalTools,totalFigures,actions}));await q.nav('Notes');assert.deepEqual(await index(),notesTitles);
 }
 assert.deepEqual(q.errors,[]);
}finally{await q.close()}
