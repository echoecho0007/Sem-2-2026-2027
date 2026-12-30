import assert from 'node:assert/strict';
import {readFileSync,mkdirSync} from 'node:fs';
import {launch} from './qa-helpers.mjs';
import {courses} from '../courses/registry.mjs';
const code=process.env.AH_COURSE;
const selected=code?courses.filter(c=>c.code===code):courses;
const out='qa-screenshots/light-theme';mkdirSync(out,{recursive:true});
const oldCSS=process.env.AH_DARK_BASE_CSS?readFileSync(process.env.AH_DARK_BASE_CSS,'utf8'):null;
const q=await launch({colorScheme:'light'}),{page}=q;
const visual='.notes-tool,.visualization,.pyl-lab,.pyl-figure,.book-lab,.book-figure,.notes-diagram,.notes-visual.has-figure';
const inspect=()=>page.evaluate(({visual})=>{
 const main=document.querySelector('main');
 const style=(e,p)=>getComputedStyle(e)[p];
 const rgba=s=>(s.match(/[\d.]+/g)||[]).map(Number);
 const luminance=s=>{const a=rgba(s);if(a.length<3)return 0;return a.slice(0,3).map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4}).reduce((v,x,i)=>v+x*[.2126,.7152,.0722][i],0)};
 const contrast=(a,b)=>{let x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
 const transparent=s=>s==='transparent'||(rgba(s).length===4&&rgba(s)[3]===0);
 const nodes=[...main.querySelectorAll('.studio-topic :is(p,li,h2,h3,h4,figcaption,.notes-label,.notes-math,.recovered-math,.equation,.katex),.studio-heading h1')].filter(e=>e.textContent.trim()&&e.getClientRects().length);
 const tools=[...main.querySelectorAll(visual)];
 const unframed=tools.filter(e=>!e.matches('.book-lab')&&!e.querySelector('.tool-missing')&&e.querySelector('svg,canvas,img,input,select')&&!e.dataset.gallery).map(e=>e.className);
 const framed=tools.filter(e=>e.dataset.gallery);
 const svgs=[...main.querySelectorAll('.tool-plot,.notes-diagram-svg svg,.notes-figure-svg svg,.visualization svg,.pyl-lab svg,.pyl-figure svg,.book-figure svg')];
 const badPatches=nodes.filter(e=>!transparent(style(e,'backgroundColor'))||style(e,'backgroundImage')!=='none'||style(e,'boxShadow')!=='none').slice(0,6).map(e=>[e.className,e.tagName,e.textContent.slice(0,45),style(e,'backgroundColor')]);
 const surface=e=>{for(let n=e;n;n=n.parentElement){const c=style(n,'backgroundColor');if(!transparent(c))return c}return 'rgb(255,255,255)'};
 const darkPanels=tools.filter(e=>luminance(surface(e))<.62).slice(0,8).map(e=>[e.className,surface(e)]);
 const lowInk=nodes.filter(e=>!e.closest('svg')&&contrast(style(e,'color'),'rgb(207,207,207)')<4.5).slice(0,8).map(e=>[e.tagName,e.className,e.textContent.slice(0,45),style(e,'color')]);
 const lowLabels=svgs.flatMap(s=>[...s.querySelectorAll('text')]).filter(e=>e.textContent.trim()&&contrast(style(e,'fill'),'rgb(255,255,255)')<3).slice(0,8).map(e=>[e.textContent.slice(0,40),style(e,'fill')]);
 const plots=[...main.querySelectorAll('.tool-plot rect[fill="#05070c" i]')].filter(e=>style(e,'fill')!=='none'&&!transparent(style(e,'fill'))&&luminance(style(e,'fill'))<.7).length;
 return {topics:main.querySelectorAll('.studio-topic').length,nodes:nodes.length,tools:tools.length,framed:framed.length,unframed,svgs:svgs.length,badPatches,darkPanels,lowInk,lowLabels,plots,art:[...main.querySelectorAll('.notes-bg-piece')].slice(0,2).map(e=>+style(e,'opacity')),paper:style(main,'backgroundColor'),primary:style(main,'color'),math:main.querySelectorAll('.katex').length,errors:main.querySelectorAll('.math-error,.katex-error').length};
},{visual});
const darkSnapshot=()=>page.evaluate(({visual})=>{
 const selectors=['main','.notes-bg-piece','.studio-topic p','.studio-topic h2','.notes-math .katex','.equation',visual,'.tool-plot rect','.tool-plot text','.mc-item','.cfab','.chat-bar','.notes-figure-svg svg text'];
 return selectors.map(s=>{const e=document.querySelector(s);if(!e)return null;const c=getComputedStyle(e);return [s,c.color,c.backgroundColor,c.backgroundImage,c.borderColor,c.boxShadow,c.textShadow,c.opacity,c.filter,c.fill,c.stroke]});
},{visual});
async function scheme(s){await page.emulateMedia({colorScheme:s});await page.waitForFunction(t=>document.documentElement.dataset.theme===t,s);await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))}
try{
 for(const course of selected){
  await q.open(course.code);let home=page.locator('.course-home');await home.waitFor();
  assert(await page.locator('.ch-attendance').count());await page.screenshot({path:out+'/'+course.code+'-home-light.png'});
  await scheme('dark');await page.screenshot({path:out+'/'+course.code+'-home-dark.png'});await scheme('light');
  const n=course.notes?.manifest.chapters.length??course.chapters.length;
  if(!n){await q.nav('Notes');assert.equal(await page.locator('.notes-themed').count(),0);await scheme('dark');assert.equal(await page.locator('.notes-themed').count(),0);await scheme('light');console.log(course.code,'course home/empty Notes verified in both themes; no authored chapters');continue}
  let count=0,tools=0,svgs=0,math=0,interactions=0;
  for(let i=1;i<=n;i++){
   await q.chapter(i);await page.locator('.studio-topic h2').first().waitFor();
   // Imported Notes fills sections lazily. The actual jump action materializes
   // the entire chapter before inspection, without simulating content.
   if(course.notes){
    await page.evaluate(()=>{const m=document.querySelector('main'),parts=m.querySelectorAll('.studio-topic');m.notesJump(parts.length-1)});
    await page.waitForFunction(()=>[...document.querySelectorAll('main .studio-topic')].every(e=>e.querySelector('h2')));
   }
   // Existing PYL extras are inserted by its live observer.
   if(course.code==='PYL1002')await page.waitForTimeout(120);
   await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
   const result=await inspect();assert(result.topics&&result.nodes,course.code+' ch'+i+' empty');
   assert.deepEqual(result.badPatches,[],course.code+' ch'+i+' text patches');assert.deepEqual(result.darkPanels,[],course.code+' ch'+i+' dark panels');
   assert.deepEqual(result.lowInk,[],course.code+' ch'+i+' low-contrast prose');assert.deepEqual(result.lowLabels,[],course.code+' ch'+i+' low-contrast SVG labels');
   assert.deepEqual(result.unframed,[],course.code+' ch'+i+' unframed scientific visuals');
   assert.equal(result.plots,0,course.code+' ch'+i+' dark plot');assert.equal(result.errors,0);
   assert(result.art.every(a=>a>0&&a<=.3),course.code+' ch'+i+' light artwork intensity');
   count+=result.nodes;tools+=result.tools;svgs+=result.svgs;math+=result.math;
   if(i===1||i===n){
    await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(150);await page.screenshot({path:out+'/'+course.code+'-ch'+i+'-light.png'});
    const control=page.locator('main :is(.notes-tool,.visualization,.pyl-lab,.book-lab) input[type=range]').first();
    const panel=page.locator('main '+visual.split(',').map(s=>s.trim()).join(',main ')).first();
    if(await panel.count()){await panel.scrollIntoViewIfNeeded();await page.waitForTimeout(180);await page.screenshot({path:out+'/'+course.code+'-ch'+i+'-panel-light.png'})}
    if(await control.count()){
     const changed=await control.evaluate(e=>{let prev=e.value;let min=+e.min,max=+e.max;e.value=Number(prev)===min?max:min;e.dispatchEvent(new Event('input',{bubbles:true}));return e.value!==prev});assert(changed,course.code+' slider');interactions++;
    }
   }
   await scheme('dark');let after=await darkSnapshot();assert.equal(after[0][2],'rgb(0, 0, 0)',course.code+' dark canvas');
   if(i===1&&oldCSS){
    await page.evaluate(css=>{const link=document.querySelector('link[href="theme-light.css"]');link.disabled=true;const old=document.createElement('style');old.id='baseline-dark';old.textContent=css;link.after(old)},oldCSS);
    const before=await darkSnapshot();
    await page.evaluate(()=>{document.querySelector('#baseline-dark').remove();document.querySelector('link[href="theme-light.css"]').disabled=false});
    assert.deepEqual(after,before,course.code+' AMOLED regression');
   }
   if(i===1||i===n){await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(100);await page.screenshot({path:out+'/'+course.code+'-ch'+i+'-dark.png'})}
   await scheme('light');
   console.log('THEME PASS',course.code,i,JSON.stringify({topics:result.topics,prose:result.nodes,tools:result.tools,svg:result.svgs,math:result.math}));
  }
  console.log('COURSE PASS',course.code,JSON.stringify({chapters:n,prose:count,tools,svgs,math,interactions}));
 }
 assert.deepEqual(q.errors,[]);console.log('LIGHT THEME PASS',selected.map(x=>x.code).join(','));
}finally{await q.close()}
