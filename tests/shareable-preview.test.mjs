import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {chromium} from 'playwright';

const root=resolve(process.argv[2]);
const mime={'.html':'text/html','.mjs':'text/javascript','.js':'text/javascript','.css':'text/css','.json':'application/json','.pdf':'application/pdf','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2'};
const server=createServer(async(req,res)=>{
 try{
  const file=resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
  if(!file.startsWith(root+sep))throw Error('path');
  const data=await readFile(file);
  res.writeHead(200,{'content-type':mime[extname(file)]??'application/octet-stream'});res.end(data);
 }catch{res.writeHead(404);res.end()}
});
await new Promise(done=>server.listen(0,'127.0.0.1',done));
const origin='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch(process.env.AH_CHROMIUM?{executablePath:process.env.AH_CHROMIUM}:{});
try{
 const page=await browser.newPage({viewport:{width:390,height:800},colorScheme:'dark',reducedMotion:'reduce'});
 await page.addInitScript(()=>{
  let signed=false;
  const trace=[];
  window.trace=trace;
  window.verified=false;
  window.accessState='preview';
  window.failDownload=true;
  window.AcademicAccess={
   configured:()=>true,edition:()=>'shareable',hasSession:()=>signed,
   send:(id,operation,input)=>{
    const payload=JSON.parse(input);
    trace.push({operation,payload:operation==='signUp'?{email:payload.email}:payload});
    let result={};
    if(operation==='signUp'){signed=true;result={emailSent:true};}
    if(operation==='verification')result={verified:window.verified};
    if(operation==='requestAccess')window.accessState='pending';
    if(operation==='status')result={status:window.accessState};
    if(operation==='download'){
     window.__academicAccessProgress(id,'downloading',9700000,41400000);
     if(window.failDownload)result={error:'Connection lost.'};
     else{
      window.__academicAccessProgress(id,'verifying',41400000,41400000);
      window.__academicAccessProgress(id,'preparing',41400000,41400000);
     }
    }
    queueMicrotask(()=>window.__academicAccessReply(id,result));
   }
  };
 });
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.route('**/*',route=>route.request().url().startsWith(origin)?route.continue():route.abort());
 await page.goto(origin+'/index.html');
 await page.getByRole('textbox',{name:'What is your name?'}).fill('Aarav');
 await page.getByRole('button',{name:'Continue'}).click();
 await page.getByRole('heading',{name:'Your courses'}).waitFor();
 assert.equal(await page.locator('.home-course-card').count(),7);
 assert.equal(await page.locator('body').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(0, 0, 0)');
 for(const code of ['AML2050','AML2060','AML2070','AML2080','AMP2090','ELL1000','PYL1002']){
  await page.getByRole('button',{name:'Open '+code,exact:true}).click();
  assert(await page.locator('main.course-home').waitFor().then(()=>true));
  await page.getByRole('button',{name:/^Notes/}).click();
  await page.getByRole('heading',{name:'Notes',exact:true}).waitFor();
  if(code!=='AMP2090'){
   await page.locator('.ci-row').nth(1).click();
   await page.getByRole('dialog',{name:'Full access required'}).waitFor();
   assert(await page.locator('.ci-row .academic-lock').count()>0);
   await page.getByRole('button',{name:'Back to preview'}).click();
   await page.locator('.ci-row').first().click();
   await page.locator('.studio-topic h2').first().waitFor({timeout:10000});
   if(code==='AML2050')assert(await page.locator('.chat-reply .katex').count()>0);
  }
  await page.getByRole('button',{name:'Open navigation'}).click();
  await page.getByRole('button',{name:'Home',exact:true}).click();
  await page.locator('#hub-drawer').waitFor({state:'hidden'});
  await page.getByRole('heading',{name:'Your courses'}).waitFor();
 }
 await page.emulateMedia({colorScheme:'light'});
 await page.waitForFunction(()=>document.documentElement.dataset.theme==='light');
 await page.getByRole('button',{name:'Open AML2050'}).click();
 await page.getByRole('button',{name:/Practice Sheets/}).click();
 await page.locator('.ci-row').first().click();
 await page.locator('canvas.preview-paper').first().waitFor();
 await page.getByRole('button',{name:'Open navigation'}).click();
 await page.getByRole('button',{name:'Full access',exact:true}).click();
 const access=page.locator('.access-panel');
 await access.getByRole('button',{name:'Create an account',exact:true}).click();
 await access.getByLabel('Email address').fill('student@example.test');
 await access.getByLabel('Create an Academic Hub password',{exact:true}).fill('test-account-password');
 await access.getByLabel('Confirm your Academic Hub password',{exact:true}).fill('test-account-password');
 await access.getByRole('button',{name:'Create account',exact:true}).click();
 await access.getByText('Verification email sent to student@example.test.',{exact:true}).waitFor();
 await access.getByRole('button',{name:'Resend verification email',exact:true}).click();
 await access.getByText('Verification email sent. Check your inbox and Spam folder.',{exact:true}).waitFor();
 await page.evaluate(()=>{window.verified=true});
 await access.getByRole('button',{name:'I’ve verified my email',exact:true}).click();
 await access.getByRole('button',{name:'Request full access',exact:true}).click();
 await access.getByText('Awaiting administrator approval',{exact:true}).waitFor();
 assert.deepEqual(await page.evaluate(()=>window.trace.at(-1)),{operation:'requestAccess',payload:{name:'Aarav'}});
 await page.evaluate(()=>{window.accessState='approved';window.dispatchEvent(new Event('focus'));});
 const activation=page.getByRole('dialog',{name:'Academic Hub activation'});
 await activation.getByText(/Download paused/).waitFor();
 await activation.getByText('23% · 9.7 MB of 41.4 MB').waitFor();
 await page.evaluate(()=>{window.failDownload=false});
 await activation.getByRole('button',{name:'Resume download'}).click();
 await page.waitForFunction(()=>window.trace.some(x=>x.operation==='openFull'));

 // A previously activated user can update without signing out or losing the
 // offline reader when the connection drops.
 await page.reload();
 await page.evaluate(async()=>{
  window.accessState='approved';
  window.verified=true;
  window.AcademicAccess.hasSession=()=>true;
  history.replaceState(null,'','/entitled/index.html');
  const {accessPanel}=await import('/access-view.mjs');
  document.body.replaceChildren();
  accessPanel(document.body);
 });
 const update=page.getByRole('button',{name:'Update offline content'});
 await update.click();
 const updater=page.getByRole('dialog',{name:'Update offline content'});
 await updater.getByText(/Download paused/).waitFor();
 await updater.getByRole('button',{name:'Back to Academic Hub'}).click();
 await updater.waitFor({state:'detached'});
 assert.equal(new URL(page.url()).pathname,'/entitled/index.html');
 await update.click();
 await updater.getByText(/Download paused/).waitFor();
 await page.evaluate(()=>{window.failDownload=false});
 await updater.getByRole('button',{name:'Resume download'}).click();
 await page.waitForFunction(()=>window.trace.some(x=>x.operation==='openFull'));
 assert.deepEqual(errors,[]);
 console.log('Shareable previews, theme parity, registration, approval, activation and interrupted content updates passed.');
}finally{
 await browser.close();server.closeAllConnections();server.close();
}
