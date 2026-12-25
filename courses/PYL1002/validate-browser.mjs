import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {lessons} from './index.mjs';
import {labs} from './labs.mjs';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const root=resolve(process.env.ACADEMIC_HUB_ASSETS||'android-pilot/app/src/main/assets');
const mime={'.html':'text/html','.mjs':'text/javascript','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.woff2':'font/woff2','.woff':'font/woff'};
const server=createServer(async(req,res)=>{try{let p=resolve(root,'.'+(req.url==='/'?'/index.html':req.url.split('?')[0]));if(!p.startsWith(root+sep))throw Error('path');res.setHeader('Content-Type',mime[extname(p)]||'application/octet-stream');res.end(await readFile(p))}catch{res.statusCode=404;res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
let browser;try{
 browser=await chromium.launch({headless:true, executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});const page=await browser.newPage({viewport:{width:412,height:880}});page.setDefaultTimeout(25000);const errors=[],external=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&m.text().includes('Mathematics rendering failed'))errors.push(m.text())});await page.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():(external.push(r.request().url()),r.abort()));await page.addInitScript(()=>localStorage.setItem('academic:activeCourse','PYL1002'));await page.goto(origin);await page.locator('html[data-course=PYL1002]').waitFor();
 const NAVMAP={Formulas:'Formula sheet',Practice:'Practice sheets',Revision:'Short notes',Materials:'Course files',Visuals:'Interactive models'};
 const nav=async name=>{name=NAVMAP[name]??name;await page.getByRole('button',{name:'Open navigation'}).click();await page.locator('#nav').getByRole('button',{name,exact:true}).click()};
 await nav('Notes');await page.locator('.chapter-index h1').waitFor();
 for(const [i,d] of lessons.entries()){
  await page.locator('main').getByRole('button',{name:new RegExp('^'+(i+1)+'\\. ')}).first().click();
  await page.locator('.pyl-audit').waitFor();assert.equal(await page.locator('.studio-topic').count(),d.sections.length);
  assert.equal(await page.locator('.numbered-equation').count(),d.chapter.blocks.filter(b=>b.kind==='math').length);
  assert.equal(await page.locator('.math-error').count(),0);assert.equal(await page.locator('.pyl-lab').count(),labs.filter(x=>x.chapter===i+1).length);
  assert.equal(await page.locator('.pyl-figure').count(),d.images.length);assert.equal(await page.locator('.pyl-check').count(),d.checklist.length);assert.equal(await page.locator('.pyl-reveal').count(),d.practice.length);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'mobile overflow chapter '+(i+1));
  if(i===0){const check=page.locator('.pyl-check input').first();await check.check();assert(await check.isChecked());await page.locator('.studio-topic-actions button').first().click();await page.locator('.pyl-audit').waitFor();assert(await page.locator('.pyl-check input').first().isChecked());assert((await page.locator('.studio-topic-actions button').first().textContent()).includes('incomplete'));await page.locator('.pyl-reveal summary').first().click();assert(await page.locator('.pyl-reveal[open]').count());}
  console.log('PASS chapter',i+1,d.chapter.title);
  await page.getByRole('button',{name:'Back to chapters',exact:true}).click();
 }
 await nav('Visuals');const choose=page.locator('select[aria-label="Choose offline simulation"]');await choose.waitFor({state:'attached'});assert.equal(await choose.locator('option').count(),labs.length);
 for(let i=0;i<labs.length;i++){await choose.selectOption(String(i));const lab=page.locator('.pyl-lab');assert.equal(await lab.getAttribute('data-lab'),labs[i].title);assert(await lab.locator('svg').count());for(const c of labs[i].controls){const input=lab.getByLabel(c.label,{exact:true});if(c.options)await input.selectOption(c.options.at(-1));else {await input.press('Home');const lo=Number(await input.inputValue());assert(Math.abs(lo-c.min)<=Number(c.step)+1e-8);await input.press('End');const hi=Number(await input.inputValue());assert(Math.abs(hi-c.max)<=Number(c.step)+1e-8)}assert.equal(await lab.locator('.pyl-metrics').count(),1)}await lab.getByRole('button',{name:'Reset',exact:true}).click()}
 await nav('Practice problems & mock exams');await page.getByText('202 matching questions',{exact:true}).waitFor();
 await nav('Formula sheets');await page.locator('main input[type=file]').first().waitFor({state:'attached'});assert.equal(await page.locator('main .lib-item').count(),0);assert.equal(await page.locator('.math-error').count(),0);
 await nav('Attendance');assert.equal(await page.locator('html').getAttribute('data-course'),'PYL1002');
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);console.log('PASS all 10 chapters, all 41 labs and controls, practice, formula rendering, persisted checklist and topic state, mobile layout; no JS errors or external requests');
}finally{await browser?.close();server.close()}

