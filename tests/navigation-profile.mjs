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
try{
 const page=await browser.newPage({viewport:{width:393,height:852},reducedMotion:'no-preference'});
 await page.addInitScript(()=>{
  window.__forceVT=true;window.__profile={long:[],nav:[],observer:[],scans:[]};
  try{new PerformanceObserver(l=>{for(const e of l.getEntries())__profile.long.push({start:e.startTime,duration:e.duration})}).observe({type:'longtask',buffered:true})}catch{}
  const original=document.startViewTransition?.bind(document);
  if(original)document.startViewTransition=fn=>{const entry={start:performance.now()};__profile.nav.push(entry);const t=original(async()=>{entry.callback=performance.now();await fn();entry.update=performance.now()});t.ready.then(()=>entry.ready=performance.now(),()=>{});t.finished.then(()=>entry.finished=performance.now(),()=>{});return t};
  const MO=window.MutationObserver;window.MutationObserver=class extends MO{constructor(fn){super((records,self)=>{const start=performance.now();try{fn(records,self)}finally{const duration=performance.now()-start;if(duration>=1)__profile.observer.push({duration,count:records.length,at:start})}})}};
  const q=Document.prototype.querySelectorAll;Document.prototype.querySelectorAll=function(s){const t=performance.now(),out=q.call(this,s),d=performance.now()-t;if(d>=1)__profile.scans.push({selector:s,duration:d,at:t});return out};
  for(const code of ['aml2050','aml2060','aml2070','aml2080','amp2090','ell1000','pyl1002'])localStorage.setItem(code+':attendance:slots',JSON.stringify([1,2,3,4,5].map(day=>({id:'perf-'+day,day,time:'09:00',end:'09:50',component:'Lecture'}))));
 });
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const session=await page.context().newCDPSession(page);await session.send('Emulation.setCPUThrottlingRate',{rate:4});
 await page.goto(origin);await page.locator('.home-course-card').first().waitFor();
 async function operation(label,action,selector){const start=await page.evaluate(()=>({time:performance.now(),n:__profile.nav.length,obs:__profile.observer.length}));await action();await page.locator(selector).first().waitFor({state:'attached'});await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));const first=await page.evaluate(()=>performance.now());await page.evaluate(async()=>{try{await window.__lastVT?.finished}catch{}});const data=await page.evaluate(s=>({nav:__profile.nav.slice(s.n),long:__profile.long.filter(x=>x.start>=s.time),observer:__profile.observer.slice(s.obs),end:performance.now()}),start);return {label,firstFrameMs:+(first-start.time).toFixed(1),settledMs:+(data.end-start.time).toFixed(1),transition:data.nav.map(n=>({capture:+(n.callback-n.start).toFixed(1),render:+(n.update-n.callback).toFixed(1),ready:+(n.ready-n.start).toFixed(1),duration:+(n.finished-n.start).toFixed(1)})),longTasks:data.long.map(x=>Math.round(x.duration)),observerMs:+data.observer.reduce((s,x)=>s+x.duration,0).toFixed(1)}}
 const out=[];
 for(let round=0;round<2;round++)for(const code of codes){out.push(await operation('round '+round+' open '+code,()=>page.getByRole('button',{name:'Open '+code,exact:true}).click(),'.ch-head'));out.push(await operation('round '+round+' back '+code,()=>page.evaluate(()=>window.academicBack()),'.home-course-card'))}
 await page.getByRole('button',{name:'Open AML2050',exact:true}).click();await page.locator('.ch-head').waitFor();await page.evaluate(async()=>{try{await __lastVT?.finished}catch{}});
 await page.locator('.ch-attendance').click();await page.locator('.as-row').first().waitFor();await page.evaluate(async()=>{try{await __lastVT?.finished}catch{}});
 const row=page.locator('.as-row').nth(16);await row.scrollIntoViewIfNeeded();await page.waitForTimeout(100);const attendance=await row.evaluate(async r=>{const y=scrollY,top=r.getBoundingClientRect().top, samples=[];const run=()=>new Promise(ok=>{let n=0;const frame=()=>{samples.push(scrollY);if(++n<12)requestAnimationFrame(frame);else ok()};requestAnimationFrame(frame)});r.querySelector('[aria-label="Present"]').click();await run();return {before:y,after:scrollY,maxJump:Math.max(...samples.map(v=>Math.abs(v-y))),rowRetained:r.isConnected,top,samples}});
 console.log('NAVIGATION_PROFILE '+JSON.stringify({cpuThrottle:4,viewport:'393x852',operations:out,attendance,errors}));
}finally{await browser.close();server.close()}
