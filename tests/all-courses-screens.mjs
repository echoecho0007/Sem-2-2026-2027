// Rendered-interface sweep: Course Home, chapter index and Notes reader for all seven courses.
import {chromium} from 'playwright';import {createServer} from 'node:http';import {readFile,mkdir} from 'node:fs/promises';import {resolve,extname} from 'node:path';import assert from 'node:assert/strict';
const root=resolve('browser-stage');const mime={'.html':'text/html','.mjs':'text/javascript','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2','.svg':'image/svg+xml','.png':'image/png'};
const srv=createServer(async(q,s)=>{try{const p=new URL(q.url,'http://x').pathname;const b=await readFile(resolve(root,'.'+p));s.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream'});s.end(b)}catch{if(!s.headersSent)s.writeHead(404);s.end()}});await new Promise(o=>srv.listen(0,'127.0.0.1',o));
const origin='http://127.0.0.1:'+srv.address().port;await mkdir('qa-screenshots/courses',{recursive:true});
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:393,height:852},deviceScaleFactor:2,isMobile:true,hasTouch:true});
await ctx.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():r.abort());
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(origin+'/index.html');await p.waitForFunction(()=>!!window.katex);await p.getByRole('heading',{name:'AML2050',exact:true}).waitFor();
const nav=async n=>{await p.getByRole('button',{name:'Open navigation'}).click();await p.locator('#nav').getByRole('button',{name:n,exact:true}).click();await p.locator('#hub-drawer').waitFor({state:'hidden'})};
const res={};
for(const code of ['AML2050','AML2060','AML2070','AML2080','AMP2090','ELL1000','PYL1002']){
 await nav('Home');await p.getByRole('button',{name:'Open '+code,exact:true}).click();await p.waitForTimeout(400);
 const att=await p.locator('.ch-attendance, [class*=attendance]').first().boundingBox().catch(()=>null);
 const tiles=await p.locator('main button, main a').allInnerTexts();
 await p.screenshot({path:'qa-screenshots/courses/'+code+'-1-course-home.png'});
 const r={attendanceHeightPct:att?Math.round(att.height/852*100):null,attendanceTop:att?Math.round(att.y):null,sections:['Attendance','Notes','Tutorials','Practice','Formula','Short notes'].filter(s=>tiles.some(t=>t.toLowerCase().includes(s.toLowerCase())))};
 await nav('Notes');const idx=await p.locator('.chapter-index h1').waitFor({timeout:15000}).then(()=>true).catch(()=>false);
 if(idx){const rows=p.locator('.ci-row');r.chapters=await rows.count();const hs=await rows.evaluateAll(a=>a.map(x=>x.getBoundingClientRect().height));r.maxRowPx=Math.round(Math.max(...hs,0));r.withDescription=await p.locator('.ci-row .ci-desc').count();
  await p.screenshot({path:'qa-screenshots/courses/'+code+'-2-index.png'});
  await p.locator('main').getByRole('button',{name:/^1\. /}).first().click();await p.locator('.studio-topic').first().waitFor({timeout:20000});await p.waitForTimeout(600);
  await p.screenshot({path:'qa-screenshots/courses/'+code+'-3-notes.png'});
  for(let i=0;i<6;i++){await p.mouse.wheel(0,1400);await p.waitForTimeout(150)}await p.waitForTimeout(500);
  r.artPiecesLoaded=await p.locator('.notes-bg-piece img, .notes-bg-piece[style*=background]').count();r.mathErrors=await p.locator('.math-error').count();r.overflow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);
  await p.screenshot({path:'qa-screenshots/courses/'+code+'-4-notes-art.png'});}
 else r.index='no chapter index (course has no Notes yet)';
 res[code]=r}
console.log(JSON.stringify({res,errs},null,1));await b.close();srv.close();