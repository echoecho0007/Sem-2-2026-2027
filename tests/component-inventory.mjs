// Inventory + rendered-geometry audit of every visual component in every authored chapter.
// Usage: node tests/component-inventory.mjs [--out file] [--courses A,B] [--sections Notes,Short Notes] [--size WxH] [--theme dark] [--shots dir]
import {writeFile,mkdir} from 'node:fs/promises';
import {launch} from './qa-helpers.mjs';
import {courses} from '../courses/registry.mjs';
import {revisions} from '../courses/short-notes-registry.mjs';
import {pageAudit} from './page-audit.mjs';
const arg=(k,d)=>{const i=process.argv.indexOf('--'+k);return i<0?d:process.argv[i+1]};
const out=arg('out','audit/inventory.json'),shots=arg('shots'),theme=arg('theme','dark');
const [W,H]=arg('size','1280x800').split('x').map(Number);
const only=arg('courses')?.split(','),sections=arg('sections','Notes,Short notes').split(',');
const qa=await launch({colorScheme:theme});const {page}=qa;await page.setViewportSize({width:W,height:H});
const chapters=[],components=[];
try{
 for(const course of courses){
  if(only&&!only.includes(course.code))continue;
  for(const section of sections){
   const list=section==='Notes'?(course.notes?.manifest.chapters??course.chapters):(revisions[course.code]?.manifest.chapters??[]);
   if(!list.length){chapters.push({id:course.code+'/'+section,count:0,note:'no authored chapters'});continue}
   await qa.open(course.code);
   for(let i=0;i<list.length;i++){
    const id=course.code+'/'+(section==='Notes'?'notes':'short')+'/ch'+String(i+1).padStart(2,'0');
    const before=qa.errors.length;
    try{
     await qa.nav(section);
     const back=page.getByRole('button',{name:'Back to chapters',exact:true});if(await back.count())await back.click();
     await page.locator('main .ci-row').first().waitFor();
     if(section==='Notes')await page.locator('main').getByRole('button',{name:new RegExp('^'+(i+1)+'\\. ')}).first().click();
     else await page.locator('main .ci-row').nth(i).click();
     await page.locator('main .studio-topic h2').first().waitFor();
     await page.evaluate(()=>{const m=document.querySelector('main');if(m.classList.contains('notes-v2'))m.notesJump?.(m.querySelectorAll('.studio-topic').length-1)});
     await page.waitForFunction(()=>[...document.querySelectorAll('main .studio-topic')].every(n=>n.querySelector('h2')));
     await page.evaluate(()=>{for(const d of document.querySelectorAll('main details:not(.chat-tools)'))d.open=true});
     await page.addStyleTag({content:'main .studio-topic{content-visibility:visible!important}'});
     await page.waitForTimeout(350);
     const res=await page.evaluate(pageAudit);
     if(shots){
      await mkdir(shots,{recursive:true});
      for(const c of res.components){
       const file=id.replaceAll('/','_')+'_'+String(c.ordinal).padStart(3,'0')+'.png';
       try{await page.locator('[data-audit-id="'+c.ordinal+'"]').screenshot({path:shots+'/'+file,timeout:8000,animations:'disabled'});c.shot=file}catch(e){c.shotError=e.message.slice(0,80)}
      }
     }
     for(const c of res.components)components.push({id:id+'/'+String(c.ordinal).padStart(3,'0'),course:course.code,section,chapter:i+1,...c});
     chapters.push({id,title:list[i].title,topics:res.topics,components:res.components.length,leaks:res.leaks,mathErrors:res.mathErrors,overflow:res.overflow,errors:qa.errors.slice(before)});
    }catch(e){chapters.push({id,failed:e.message.slice(0,200)})}
    if(section!=='Notes')await page.evaluate(()=>window.academicBack?.());
   }
   console.log(course.code,section,'done',components.length);
  }
 }
}finally{await mkdir(out.replace(/\/[^/]*$/,'')||'.',{recursive:true});await writeFile(out,JSON.stringify({viewport:[W,H],theme,chapters,components}));await qa.close()}
