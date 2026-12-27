import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {courses} from '../courses/registry.mjs';
import {chapterSections} from '../android-pilot/app/src/main/assets/notes-structure.mjs';
const root=resolve('browser-stage');
const mime={'.html':'text/html','.mjs':'text/javascript','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.woff2':'font/woff2','.woff':'font/woff','.ttf':'font/ttf'};
const server=createServer(async(req,res)=>{try{const path=resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(!path.startsWith(root+sep))throw Error('invalid');const body=await readFile(path);res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream'});res.end(body)}catch{if(process.env.QA_LOG_404)console.error('404',req.url);if(!res.headersSent)res.writeHead(404);res.end()}});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));const origin='http://127.0.0.1:'+server.address().port;
let browser;
try{
 browser=await chromium.launch({headless:true});
 const context=await browser.newContext({viewport:{width:393,height:852},deviceScaleFactor:1});
 const external=[],errors=[];
 await context.route('**/*',route=>{if(route.request().url().startsWith(origin+'/')||route.request().url().startsWith('blob:'))return route.continue();external.push(route.request().url());return route.abort()});
 const page=await context.newPage();page.setDefaultTimeout(60000);page.on('pageerror',e=>errors.push(e.message));await mkdir('qa-screenshots',{recursive:true});
 await page.goto(origin+'/index.html');await page.waitForFunction(()=>!!window.katex);await page.getByRole('heading',{name:'AML2050',exact:true}).waitFor();
 const NAVMAP={Formulas:'Formula sheets',Practice:'Practice problems & mock exams',Revision:'Short notes',Materials:'Course files',Visuals:'Interactive models',Analysis:'Heat transfer analysis'};
 const nav=async name=>{name=NAVMAP[name]??name;if(!await page.locator('#hub-drawer').evaluate(d=>d.open))await page.getByRole('button',{name:'Open navigation',exact:true}).click();await page.locator('#nav').getByRole('button',{name,exact:true}).click();await page.locator('#hub-drawer').waitFor({state:'hidden'})};
 for(const [code,count] of [['AML2080',14],['ELL1000',11]]){
  const course=courses.find(c=>c.code===code);assert.equal(course.chapters.length,count);
  await nav('Home');await page.getByRole('button',{name:'Open '+code,exact:true}).click();await nav('Notes');await page.locator('.chapter-index h1').waitFor();
  const list=course.notes?course.notes.manifest.chapters:course.chapters;
  for(const [i,c] of list.entries()){
   await page.locator('main').getByRole('button',{name:new RegExp('^'+(i+1)+'\\. ')}).first().click();await page.locator('.studio-topic').first().waitFor();
   const topics=page.locator('.studio-topic');
   assert.equal(await topics.count(),course.notes?c.sections.length:chapterSections(c,course.sections[i],course.lessons?.[i]??[]).length);
   assert.equal(await page.locator('main .math-error').count(),0,code+' chapter '+(i+1));
   assert.equal(await page.locator('.book-page').count(),0);
   const overflow=await page.evaluate(()=>{if(document.documentElement.scrollWidth<=innerWidth+2)return null;return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,scrollX,offenders:[...document.querySelectorAll('body *')].filter(el=>{const r=el.getBoundingClientRect();return r.width>0&&r.right+scrollX>innerWidth+2}).slice(0,20).map(el=>({tag:el.tagName,cls:typeof el.className==='string'?el.className:el.className.baseVal,rect:el.getBoundingClientRect().toJSON(),parent:el.parentElement?.className,overflow:getComputedStyle(el).overflowX,text:el.textContent.slice(0,80)}))}});
   if(overflow)await page.screenshot({path:'qa-screenshots/'+code+'-overflow-'+(i+1)+'.png'});assert.equal(overflow,null,code+' overflow chapter '+(i+1)+': '+JSON.stringify(overflow));
   const imgs=page.locator('.studio-stream img');if(!course.notes)assert(await imgs.count()>0,code+' missing diagrams '+(i+1));
   await imgs.evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
   const slider=page.locator('.studio-stream input[type=range]').first();
   if(await slider.count()){await slider.fill(await slider.getAttribute('max'));await slider.fill(await slider.getAttribute('min'));}
   if(i===0||i===list.length-1){
    await page.screenshot({path:'qa-screenshots/'+code+'-chapter-'+(i+1)+'.png'});
    if(await imgs.count())await page.locator('.studio-stream img').first().scrollIntoViewIfNeeded();await page.screenshot({path:'qa-screenshots/'+code+'-figure-'+(i+1)+'.png'});
    if(await slider.count()){await slider.scrollIntoViewIfNeeded();await page.screenshot({path:'qa-screenshots/'+code+'-lab-'+(i+1)+'.png'});}
   }
   console.log('PASS browser',code,i+1,c.title);
   await page.getByRole('button',{name:'Back to chapters',exact:true}).click();
  }
  await nav('Formulas');assert.equal(await page.locator('main .lib-empty').count(),1);assert.equal(await page.locator('main .lib-item').count(),0);assert.equal(await page.locator('main .equation').count(),0);
  await nav('Practice');await page.getByText(/matching questions/).first().waitFor();assert.equal(await page.locator('.math-error').count(),0);
  if(code==='AML2080'){
   const scope=page.locator('main select').nth(4);
   assert.equal(await scope.locator('option').first().textContent(),'All material');
   const match=page.getByText(/matching questions/).first(),all=Number((await match.textContent()).split(' ')[0]);
   await scope.selectOption('0');
   const scoped=Number((await match.textContent()).split(' ')[0]);assert(scoped>0&&scoped<all,'revision scope should filter questions');
   await nav('Analysis');await page.getByRole('heading',{name:'Heat transfer analysis',exact:true}).waitFor();
   await page.getByRole('button',{name:'Calculate',exact:true}).first().click();await page.getByText(/Power \(W\) =/).first().waitFor();
   await page.screenshot({path:'qa-screenshots/AML2080-analysis.png'});
  }
  await nav('Revision');await page.locator('main .ci-row').first().waitFor();assert.equal(await page.locator('main .ci-row').count(),count,code+' complete Short Notes index');assert.deepEqual(await page.locator('main .ci-title').allTextContents(),list.map(c=>c.title));await page.locator('main .ci-row').first().click();await page.locator('main .studio-topic').first().waitFor();assert.equal(await page.locator('main .math-error,.tool-missing').count(),0);await page.getByRole('button',{name:'Back to chapters',exact:true}).click();await page.locator('main .ci-row').first().waitFor();
 }
 // PYL is also covered by the detailed dedicated test; capture its real rendered UI here.
 await nav('Home');await page.getByRole('button',{name:'Open PYL1002',exact:true}).click();await nav('Notes');await page.locator('.chapter-index h1').waitFor();
 await page.locator('main').getByRole('button',{name:/^1\. /}).first().click();await page.locator('.studio-topic').first().waitFor();await page.locator('.studio-topic').first().waitFor();assert.equal(await page.locator('.pyl-audit').count(),0);await page.screenshot({path:'qa-screenshots/PYL1002-chapter-1.png'});
 const lab=page.locator('.pyl-lab').first();await lab.scrollIntoViewIfNeeded();await page.screenshot({path:'qa-screenshots/PYL1002-lab-1.png'});
 await page.setViewportSize({width:1440,height:900});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));await page.screenshot({path:'qa-screenshots/PYL1002-desktop.png'});
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);console.log('PASS new course browser QA, formula counts, image decode, mobile layout and offline routing');
}finally{await browser?.close();server.close()}
