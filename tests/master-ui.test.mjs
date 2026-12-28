// Browser QA for Course Home, enhanced chapter index, imported Notes reader,
// course-specific themes (no leakage), wheel time picker and sidebar.
// Usage: node tests/master-ui.test.mjs [stageDir]   (CI stages assets into browser-stage/)
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
const stage=resolve(process.argv[2]||'browser-stage'),out=resolve('qa-screenshots');await mkdir(out,{recursive:true});
const types={'.html':'text/html','.mjs':'text/javascript','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2','.woff':'font/woff','.ttf':'font/ttf','.json':'application/json'};
const server=createServer(async(q,r)=>{try{let p=decodeURIComponent(new URL(q.url,'http://x').pathname);if(p==='/')p='/index.html';const f=resolve(stage+p);if(!f.startsWith(stage+sep))throw 0;r.writeHead(200,{'content-type':types[extname(f)]||'application/octet-stream'});r.end(await readFile(f))}catch{r.writeHead(404);r.end()}}).listen(0);
const url='http://127.0.0.1:'+server.address().port+'/';
const browser=await chromium.launch();const ctx=await browser.newContext({viewport:{width:412,height:915},deviceScaleFactor:2,isMobile:true,hasTouch:true,colorScheme:"dark"});
const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error'&&!/favicon/.test(m.text()))errors.push(m.text())});
const shot=async n=>page.screenshot({path:out+'/'+n+'.png'});
const back=()=>page.evaluate(()=>window.academicBack());
await page.goto(url);await page.waitForSelector('.home-course-card');
const results=[];const ok=(name,cond)=>{results.push((cond?'PASS ':'FAIL ')+name);if(!cond)process.exitCode=1};
for(const code of ['AML2050','AML2060','AML2070','AML2080','AMP2090','ELL1000','PYL1002']){
 await page.evaluate(()=>window.scrollTo(0,0));
 await page.click(`.home-course-card[data-code=${code}] .home-course-open`);await page.waitForSelector('.course-home');
 const tiles=await page.$$eval('.course-home .ch-attendance,.course-home .ch-notes-open,.course-home .ed-row',nodes=>nodes.map(node=>node.dataset.route??node.classList[0]));
 const labels=await page.locator('.course-home .ed-label').allTextContents();
 assert.deepEqual(tiles,['ch-attendance','ch-notes-open','Tutorials','Practice','Formulas','Revision'],code+' course home routes');
 assert.deepEqual(labels,['Tutorials','Practice Sheets','Formula Sheets','Short Notes'],code+' course home labels');
 assert.equal(await page.locator('.course-home .ch-sections').evaluate(list=>list.nextElementSibling===null),true,code+' course home ends with the section list');
 const attH=await page.$eval('.ch-attendance',n=>n.getBoundingClientRect().height/innerHeight);ok(code+' attendance ≈15% of viewport ('+(attH*100).toFixed(1)+'%)',attH>0.09&&attH<0.2);
 ok(code+' no Notes theme on Course Home',await page.$eval('#main',m=>!m.classList.contains('notes-themed')&&!m.querySelector('.notes-bg')));
 if(code==='AML2050'||code==='PYL1002')await shot(code+'-course-home');
 await page.click('.ch-notes-open');await page.waitForSelector('.chapter-index,.studio-library,#main h1');
 const hasDesc=await page.$$eval('.ci-row .ci-desc',n=>n.length);const rows=await page.$$eval('.ci-row',n=>n.length);
 if(rows){ok(code+' chapter index descriptions on every row ('+hasDesc+'/'+rows+')',hasDesc===rows);
  const rh=await page.$$eval('.ci-row',n=>n.map(x=>x.getBoundingClientRect().height));ok(code+' chapter row height ≤ 96px (max '+Math.max(...rh).toFixed(0)+')',Math.max(...rh)<=96);
  ok(code+' no Notes theme on chapter index',await page.$eval('#main',m=>!m.classList.contains('notes-themed')));
  if(['AML2050','ELL1000'].includes(code))await shot(code+'-chapter-index');
  await page.click('.ci-row');await page.waitForSelector('.chat-reader');await page.waitForSelector('.chat-reply .studio-topic h2',{timeout:20000});await page.waitForTimeout(700);
  ok(code+' reader themed',await page.$eval('#main',m=>m.classList.contains('notes-themed')&&!!m.querySelector('.notes-bg-piece')));
  const colors=await page.$eval('#main',m=>({h1:getComputedStyle(m.querySelector('.chat-reply h1')).color,p:getComputedStyle(m.querySelector('.chat-reply p')||m).color,bg:getComputedStyle(m).backgroundColor}));
  ok(code+' body text white and canvas black '+JSON.stringify(colors),colors.p==='rgb(255, 255, 255)'&&colors.bg==='rgb(0, 0, 0)');
  const mathErr=await page.$$eval('.math-error',n=>n.length);ok(code+' no math rendering errors in first sections ('+mathErr+')',mathErr===0);
  await page.evaluate(()=>window.scrollTo(0,innerHeight*1.2));await page.waitForTimeout(600);
  const bgLoaded=await page.$$eval('.notes-bg-piece',n=>n.filter(x=>x.style.backgroundImage).length);ok(code+' background artwork lazily loaded ('+bgLoaded+')',bgLoaded>0);
  await shot(code+'-reader');
  const tool=await page.$('.notes-tool input[type=range]');
  if(tool){await tool.scrollIntoViewIfNeeded();const before=await page.$eval('.notes-tool .tool-outputs',n=>n.textContent);const box=await tool.boundingBox();await page.mouse.click(box.x+box.width*0.85,box.y+box.height/2);const after=await page.$eval('.notes-tool .tool-outputs',n=>n.textContent);ok(code+' interactive tool responds to controls',before!==after);await page.waitForTimeout(200);await shot(code+'-tool')}
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);ok(code+' no horizontal page overflow ('+overflow+')',overflow<=1);
  await back();await page.waitForSelector('.ci-row');}
 await back();await page.waitForSelector('.course-home');
 await back();await page.waitForSelector('.home-course-card');
}
// sidebar
await page.click('#menu-toggle');await page.waitForTimeout(300);
const navLabels=await page.$$eval('#nav button',n=>n.map(x=>x.dataset.route));ok('sidebar has app + course groups '+navLabels.join(','),navLabels.includes('Course')&&navLabels.includes('Schedule')&&navLabels.includes('Settings'));await shot('sidebar');
await page.click('#nav button[data-route=Attendance]');await page.waitForSelector('.att-simple');
// wheel time picker
const pills=await page.$$('.as-day-pills button');if(!(await page.$('.as-time-row'))){await pills[0].click();await page.waitForSelector('.as-time-row')}
await page.click('.as-time-row .hub-control-trigger');await page.waitForSelector('.hub-wheel-view');await page.waitForTimeout(300);
await page.$$eval('.hub-wheel-view',v=>{v[0].scrollTop=44*14;v[1].scrollTop=44*35});await page.waitForTimeout(500);await shot('time-picker');
await page.click('.hub-sheet .hub-primary');await page.waitForTimeout(300);
const val=await page.$eval('.as-time-row input[type=time]',n=>n.value);ok('wheel picker sets time ('+val+')',val==='14:35');
ok('no page errors '+JSON.stringify(errors.slice(0,5)),errors.length===0);
console.log(results.join('\n'));await browser.close();server.close();
