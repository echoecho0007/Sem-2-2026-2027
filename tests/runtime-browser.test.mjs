import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile,stat,mkdir} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
const root=resolve('browser-stage');
const mime={'.html':'text/html','.mjs':'text/javascript','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.woff2':'font/woff2','.woff':'font/woff','.ttf':'font/ttf'};
const server=createServer(async(req,res)=>{try{const path=resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(!path.startsWith(root+sep))throw Error('invalid');res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream'});res.end(await readFile(path))}catch{res.writeHead(404);res.end()}});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));const origin='http://127.0.0.1:'+server.address().port;
let browser;
try{
 browser=await chromium.launch({headless:true});const context=await browser.newContext({viewport:{width:393,height:852},deviceScaleFactor:1,acceptDownloads:true});const errors=[];const external=[];
 await context.route('**/*',route=>{if(route.request().url().startsWith(origin+'/')||route.request().url().startsWith('blob:'))return route.continue();external.push(route.request().url());return route.abort()});
 const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
 await page.goto(origin+'/index.html');await page.waitForFunction(()=>!!window.katex);await page.getByRole('heading',{name:'AML2050',exact:true}).waitFor();await mkdir('qa-screenshots',{recursive:true});
 const nav=label=>page.locator('#nav').getByRole('button',{name:label,exact:true});
 const index=async()=>{await nav('Notes').click();let back=page.getByRole('button',{name:'← Chapter index',exact:true});if(await back.count())await back.click();await page.getByRole('heading',{name:'Digital textbook'}).waitFor()};
 await index();
 for(let i=1;i<=14;i++){await page.locator('main').getByRole('button',{name:new RegExp('^'+i+'\\. ')}).first().click();const select=page.locator('main select').first();const count=await select.locator('option').count();assert(count>=4);for(let j=0;j<count;j++){await select.selectOption(String(j));assert.equal(await page.locator('main .math-error').count(),0);assert(await page.locator('main h2').count());assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));if(i===2&&j===1)await page.screenshot({path:'qa-screenshots/notes-mobile.png',fullPage:true})}await page.getByRole('button',{name:'← Chapter index',exact:true}).click()}
 await nav('Formulas').click();assert.equal(await page.locator('main .math-error').count(),0);assert.equal(await page.locator('main .equation').count(),64);await page.locator('main input').first().fill('Fourier');assert(await page.locator('main .equation').count()>0);await page.screenshot({path:'qa-screenshots/formulas-mobile.png',fullPage:true});
 await nav('Attendance').click();await page.getByRole('heading',{name:'Attendance',exact:true}).waitFor();let target=page.locator('main input[type=number]').first();await target.fill('75');await page.getByRole('button',{name:'Save target'}).click();await page.locator('main input[type=time]').first().fill('09:00');await page.locator('main select').first().selectOption('Tuesday');await page.getByRole('button',{name:'Add weekly class'}).click();await page.getByText('Tuesday · 09:00 · Lecture',{exact:true}).waitFor();let statuses=page.locator('main select').filter({has:page.locator('option[value="present"]')});assert(await statuses.count()>0);await statuses.first().selectOption('present');await page.getByRole('heading',{name:'100.0% combined attendance'}).waitFor();await page.reload();await nav('Attendance').click();await page.getByRole('heading',{name:'100.0% combined attendance'}).waitFor();await page.screenshot({path:'qa-screenshots/attendance-mobile.png',fullPage:true});
 await nav('Visuals').click();for(let i=0;i<14;i++){await page.locator('main select').selectOption(String(i));assert.equal(await page.locator('main .visualization svg').count(),1);const slider=page.locator('main input[type=range]');await slider.fill(await slider.getAttribute('max'));assert(await page.locator('main output').textContent());}
 await page.screenshot({path:'qa-screenshots/visual-mobile.png',fullPage:true});
 await nav('Materials').click();await page.locator('main input[type=file]').first().setInputFiles({name:'sample.txt',mimeType:'text/plain',buffer:Buffer.from('Offline test material')});await page.getByRole('button',{name:'Upload',exact:true}).click();await page.getByRole('heading',{name:'sample.txt'}).waitFor();await page.getByRole('button',{name:'Preview',exact:true}).click();await page.getByText('Offline test material',{exact:true}).waitFor();await page.reload();await nav('Materials').click();await page.getByRole('heading',{name:'sample.txt'}).waitFor();
 await nav('Settings').click();let download=page.waitForEvent('download');await page.getByRole('button',{name:'Export backup'}).click();assert.equal((await download).suggestedFilename(),'AcademicHub-AML2050-backup.json');
 await page.setViewportSize({width:1440,height:900});await index();await page.locator('main').getByRole('button',{name:/^2\. /}).first().click();await page.locator('main select').first().selectOption('1');await page.screenshot({path:'qa-screenshots/notes-desktop.png',fullPage:true});
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 console.log('PASS: browser navigation for all chapters and sections, all formulas, attendance persistence, all visual controls, document storage and backup export; no page errors or external requests');
}finally{await browser?.close();server.close()}
