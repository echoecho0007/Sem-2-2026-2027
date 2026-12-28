import {chromium} from 'playwright';import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import {resolve,extname} from 'node:path';
export async function launch({colorScheme='dark',root='browser-stage'}={}){
 const base=resolve(root);const mime={'.html':'text/html','.mjs':'text/javascript','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2','.svg':'image/svg+xml','.png':'image/png','.json':'application/json'};
 const srv=createServer(async(q,s)=>{try{const p=decodeURIComponent(new URL(q.url,'http://x').pathname);const b=await readFile(resolve(base,'.'+p));s.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream'});s.end(b)}catch{if(!s.headersSent)s.writeHead(404);s.end()}});
 await new Promise(o=>srv.listen(0,'127.0.0.1',o));const origin='http://127.0.0.1:'+srv.address().port;
 const browserServer=await chromium.launchServer(process.env.AH_CHROMIUM?{executablePath:process.env.AH_CHROMIUM}:{});const browser=await chromium.connect(browserServer.wsEndpoint());const ctx=await browser.newContext({viewport:{width:393,height:852},deviceScaleFactor:2,isMobile:true,hasTouch:true,colorScheme});
 await ctx.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():r.abort());
 const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 if(process.env.FORCE_VT)await page.addInitScript(()=>{window.__forceVT=true});await page.goto(origin+'/index.html');await page.waitForFunction(()=>!!window.katex);await page.getByRole('heading',{name:'AML2050',exact:true}).waitFor();
 const nav=async n=>{await page.evaluate(()=>document.querySelector('body>header')?.classList.remove('is-collapsed'));await page.getByRole('button',{name:'Open navigation'}).click();await page.locator('#nav').getByRole('button',{name:n,exact:true}).click();await page.locator('#hub-drawer').waitFor({state:'hidden'})};
 const open=async code=>{await nav('Home');await page.getByRole('button',{name:'Open '+code,exact:true}).click();await page.waitForTimeout(300)};
 const chapter=async n=>{await nav('Notes');const back=page.getByRole('button',{name:'Back to chapters',exact:true});if(await back.count())await back.click();await page.locator('.chapter-index h1').waitFor();await page.locator('main').getByRole('button',{name:new RegExp('^'+n+'\\. ')}).first().click();await page.locator('.notes-themed').first().waitFor()};
 return {browser,ctx,page,errors,nav,open,chapter,origin,close:async()=>{
  // A finished assertion suite must not retain a renderer or an HTTP connection indefinitely.
  const bounded=async(p,ms)=>{let timer;try{return await Promise.race([p,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('browser teardown deadline')),ms)})])}finally{clearTimeout(timer)}};
  try{await bounded(browser.close(),8000);await bounded(browserServer.close(),8000)}
  catch(err){console.warn('QA browser teardown: terminating renderer after timeout:',err.message);try{await bounded(browserServer.kill(),5000)}catch{browserServer.process().kill('SIGKILL')}}
  finally{srv.closeAllConnections();await bounded(new Promise((resolve,reject)=>srv.close(err=>err?reject(err):resolve())),3000)}
 }};
}
