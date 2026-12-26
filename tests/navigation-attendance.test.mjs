import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
const root=resolve(process.env.AH_PROFILE_ASSETS||'browser-stage');
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.json':'application/json'};
const server=createServer(async(req,res)=>{try{const p=resolve(root,'.'+new URL(req.url,'http://localhost').pathname.replace(/^\/$/,'/index.html'));if(!p.startsWith(root+sep))throw Error('path');res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream'});res.end(await readFile(p))}catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({headless:true});
const codes=['AML2050','AML2060','AML2070','AML2080','AMP2090','ELL1000','PYL1002'];
try {
 for(const [width,height,theme] of [[393,852,'dark'],[360,780,'light']]){
  const page=await browser.newPage({viewport:{width,height},colorScheme:theme,reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{
   for(const code of ['aml2050','aml2060','aml2070','aml2080','amp2090','ell1000','pyl1002']){
    if(!localStorage.getItem(code+':attendance:slots'))localStorage.setItem(code+':attendance:slots',JSON.stringify([1,2,3,4,5].map(day=>({id:'perf-'+day,day,time:'09:00',end:'09:50',component:'Lecture'}))));
   }
  });
  await page.goto(origin);await page.locator('.home-course-card').first().waitFor();
  async function mark(row,status,expected){
   await row.evaluate(r=>r.scrollIntoView({block:'center'}));await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
   const result=await row.evaluate(async(r,{status,expected})=>{
    const before=scrollY,top=r.getBoundingClientRect().top,samples=[before];
    const sample=()=>samples.push(scrollY);window.addEventListener('scroll',sample);
    r.querySelector('button[data-status="'+status+'"]').click();sample();
    await new Promise(ok=>{let n=0;function frame(){sample();if(++n<8)requestAnimationFrame(frame);else ok()}requestAnimationFrame(frame)});
    window.removeEventListener('scroll',sample);
    return {before,after:scrollY,delta:r.getBoundingClientRect().top-top,jump:Math.max(...samples.map(x=>Math.abs(x-before))),connected:r.isConnected,pressed:[...r.querySelectorAll('button[data-status][aria-pressed="true"]')].map(b=>b.dataset.status),id:r.dataset.attId}
   },{status,expected});
   assert(result.before>300,JSON.stringify(result));assert(result.connected,JSON.stringify(result));assert(result.jump<=4&&Math.abs(result.delta)<=4,JSON.stringify(result));assert.deepEqual(result.pressed,expected?[expected]:[]);return result;
  }
  async function home(){await page.evaluate(()=>window.academicBack());await page.locator('.ch-head').waitFor();await page.evaluate(()=>window.academicBack());await page.locator('.home-course-card').first().waitFor()}
  for(const code of codes){
   await page.getByRole('button',{name:'Open '+code,exact:true}).click();await page.locator('.ch-head').waitFor();
   await page.locator('.ch-attendance').click();await page.locator('.as-row').nth(16).waitFor();
   const row=page.locator('.as-row').nth(16),second=page.locator('.as-row').nth(17);
   const a=await mark(row,'present','present');
   assert.equal(await page.locator('.as-counts [data-status="present"] strong').textContent(),'1');
   await mark(row,'absent','absent');assert.equal(await page.locator('.as-counts [data-status="absent"] strong').textContent(),'1');
   await mark(row,'excused','excused');assert.equal(await page.locator('.as-counts [data-status="excused"] strong').textContent(),'1');
   await mark(row,'excused',null);await mark(row,'present','present');await mark(second,'absent','absent');
   assert.equal(await page.locator('.as-percent strong').textContent(),'50.0%');
   await home();await page.getByRole('button',{name:'Open '+code,exact:true}).click();await page.locator('.ch-attendance').click();await page.locator('.as-row').nth(16).waitFor();
   assert.equal(await page.locator('.as-row').nth(16).locator('[data-status="present"]').getAttribute('aria-pressed'),'true');
   await page.reload();await page.locator('.home-course-card').first().waitFor();
   await page.getByRole('button',{name:'Open '+code,exact:true}).click();await page.locator('.ch-attendance').click();await page.locator('.as-row').nth(16).waitFor();
   assert.equal(await page.locator('.as-row').nth(16).locator('[data-status="present"]').getAttribute('aria-pressed'),'true');
   await home();console.log('Attendance scroll/persistence PASS',theme,code,a.before);
  }
  assert.deepEqual(errors,[]);await page.close();
 }
 console.log('NAVIGATION_ATTENDANCE PASS');
} finally {await browser.close();server.close()}
