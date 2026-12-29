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
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.route('**/*',route=>route.request().url().startsWith(origin)?route.continue():route.abort());
 await page.goto(origin+'/index.html');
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
 console.log('Offline preview onboarding, chapter gating, math, original PDF and persisted name passed.');
}finally{
 await browser.close();server.closeAllConnections();server.close();
}
