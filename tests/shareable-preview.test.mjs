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
 const page=await browser.newPage({viewport:{width:390,height:800}});
 await page.addInitScript(() => {
  const operations = [];
  window.testEmailVerified = false;
  Object.assign(window, {
   testAccessOperations:operations,
   AcademicAccess:{
    configured:() => true,
    edition:() => 'shareable',
    send:(id, operation, input) => {
     const payload = JSON.parse(input);
     operations.push({operation, payload});
     let result = {};
     if (operation === 'verification') {
      result = operations.some(record => record.operation === 'signIn' || record.operation === 'signUp')
       ? {verified:window.testEmailVerified} : {error:'Sign in to continue.'};
     }
     if (operation === 'signUp') result = {emailSent:true};
     if (operation === 'status') {
      const approved = operations.some(record => record.operation === 'redeem' && record.payload.name === 'Aarav');
      result = operations.some(record => record.operation === 'signIn' || record.operation === 'signUp')
       ? {status:approved ? 'approved' : 'preview'} : {error:'Sign in to continue.'};
     }
     if (operation === 'redeem' && payload.name !== 'Aarav') result = {error:'Check your assigned name.'};
     queueMicrotask(() => window.__academicAccessReply(id,result));
    }
   }
  });
 });
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.route('**/*',route=>route.request().url().startsWith(origin)?route.continue():route.abort());
 await page.goto(origin+'/index.html');
 await page.evaluate(()=>document.documentElement.dataset.theme='dark');
 assert.equal(await page.locator('body').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(0, 0, 0)');
 assert.equal(await page.locator('header').evaluate(e=>getComputedStyle(e).backdropFilter),'none');
 const input=page.getByRole('textbox',{name:'What is your name?'});
 await input.fill('   ');await page.getByRole('button',{name:'Continue'}).click();
 assert(await input.isVisible());
 await input.fill('Aarav');await page.getByRole('button',{name:'Continue'}).click();
 await page.getByRole('button',{name:/AML2050/}).click();
 await page.getByRole('button',{name:'Notes',exact:true}).click();
 const entries=page.locator('.preview-row');
 await entries.nth(1).click();
 await page.getByRole('heading',{name:'Full access required'}).waitFor();
 await page.getByRole('button',{name:'‹ Back'}).click();
 await entries.first().click();
 await page.locator('.chat-reply .katex').first().waitFor();
 assert(!await page.locator('main').textContent().then(text=>text.includes('[object Object]')));
 await page.getByRole('button',{name:'‹ Back'}).click();
 await page.getByRole('button',{name:'‹ Back'}).click();
 await page.getByRole('button',{name:'Practice Sheets',exact:true}).click();
 await entries.first().click();
 await page.locator('canvas.preview-paper').first().waitFor();
 await page.reload();
 await page.getByRole('heading',{name:'Courses'}).waitFor();
 assert.equal(await page.locator('.preview-courses button').count(),7);
 assert.deepEqual(errors,[]);
 await page.getByRole('button',{name:'Settings',exact:true}).click();
 assert.equal(await page.getByRole('textbox',{name:'What is your name?'}).inputValue(),'Aarav');
 await page.getByRole('button',{name:'Unlock Full App'}).click();
 const access=page.locator('.access-panel');
 await access.getByRole('button',{name:'Create an account',exact:true}).click();
 await access.getByLabel('Email address',{exact:true}).fill('student@example.test');
 const newPassword=access.getByLabel('Create a password (at least 8 characters)',{exact:true});
 assert.equal(await newPassword.getAttribute('autocomplete'),'new-password');
 await newPassword.fill('test-account-password');
 await access.getByRole('button',{name:'Create account',exact:true}).click();
 await access.getByText('Verification email sent to student@example.test.',{exact:true}).waitFor();
 assert(await newPassword.isHidden());
 assert.equal(await access.getByLabel('Access code').count(),0);
 await access.getByRole('button',{name:'Resend verification email',exact:true}).click();
 await access.getByText('Verification email sent. Check your inbox and Spam folder.',{exact:true}).waitFor();
 assert.deepEqual(await page.evaluate(()=>window.testAccessOperations.at(-1)),{
  operation:'verification',payload:{resend:true}
 });
 await page.evaluate(()=>{window.testEmailVerified=true});
 await access.getByRole('button',{name:'I’ve verified my email',exact:true}).click();
 assert.equal(await access.getByLabel('Assigned name').inputValue(),'Aarav');
 await access.getByLabel('Assigned name').fill('Wrong name');
 const fixture = 'AH-01-' + 'a'.repeat(32);
 await access.getByLabel('Access code').fill(fixture);
 await access.getByRole('button',{name:'Activate full access'}).click();
 await access.getByText('Check your assigned name.').waitFor();
 await access.getByLabel('Assigned name').fill('Aarav');
 await access.getByRole('button',{name:'Activate full access'}).click();
 await access.getByText('Downloading full course content…').waitFor();
 assert.deepEqual(await page.evaluate(() => window.testAccessOperations.slice(-4)), [
  {operation:'redeem',payload:{name:'Aarav',code:fixture}},
  {operation:'verification',payload:{}},
  {operation:'status',payload:{}},
  {operation:'download',payload:{}}
 ]);
 assert.deepEqual(errors,[]);
 console.log('License form activation, incorrect name and full download entry passed against the native bridge contract.');
 console.log('Offline preview onboarding, chapter gating, math, original PDF and persisted name passed.');
}finally{
 await browser.close();server.closeAllConnections();server.close();
}
