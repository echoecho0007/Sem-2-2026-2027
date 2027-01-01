import assert from 'node:assert/strict';
import {launch} from './qa-helpers.mjs';
import {mkdir} from 'node:fs/promises';
const q=await launch(),{page}=q;const results=[];
try{
 await mkdir('qa-screenshots',{recursive:true});
 for(const theme of ['dark','light']){
  await page.emulateMedia({colorScheme:theme});
  for(const code of ['AML2050','AML2060','AML2070','AML2080','ELL1000','PYL1002']){
   await q.open(code);
   for(const section of ['Notes','Short notes']){
    if(section==='Notes')await q.chapter(1);else{await q.nav(section);await page.locator('main .ci-row').first().click();await page.locator('.studio-topic h2').first().waitFor()}
    for(const [width,height] of [[360,800],[412,915],[800,360],[832,384],[915,412],[1024,768],[1280,800]]){
     await page.setViewportSize({width,height});await page.waitForTimeout(75);
     const rail=page.locator('.notes-wide-nav[open] summary');if(width>height&&await rail.isVisible())await rail.click();
     const result=await page.evaluate(()=>{let p=[...document.querySelectorAll('.chat-reply .studio-topic p,.chat-reply p')].find(e=>e.textContent.length>90&&e.getBoundingClientRect().width>0);let parent=p?.closest('.studio-topic')??p?.parentElement;let col=document.querySelector('.notes-reading-column')??document.querySelector('.chat-reply');return {prose:p?.getBoundingClientRect().width,parent:parent?.getBoundingClientRect().width,column:col?.getBoundingClientRect().width,viewport:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,proseMax:p?getComputedStyle(p).maxInlineSize:null}});
     results.push({theme,code,section,width,height,...result});
     if(width>height&&result.prose&&result.column){assert(result.prose>=result.column*.90,JSON.stringify(results.at(-1)));assert(result.column>=width*.87,JSON.stringify(results.at(-1)))}
     assert(result.overflow<=2,JSON.stringify(results.at(-1)));
     if(code==='AML2050'&&section==='Notes'&&width===915)await page.screenshot({path:'qa-screenshots/landscape-after-'+theme+'.png'});
    }
   }
  }
 }
 console.log(JSON.stringify({checks:results.length,errors:q.errors,results},null,2));assert.deepEqual(q.errors,[]);
}finally{await q.close()}
