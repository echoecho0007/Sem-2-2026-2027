// Sweeps every non-chapter application page for runtime errors, horizontal overflow,
// visible source/markup, unrendered mathematics and broken images.
import {launch} from './qa-helpers.mjs';
import {courses} from '../courses/registry.mjs';
import {pageAudit} from './page-audit.mjs';
const sizes=(process.env.AH_SIZES??'360x800,1280x800').split(',').map(s=>s.split('x').map(Number)),themes=(process.env.AH_THEMES??'dark,light').split(',');
const issues=[];let pages=0;
for(const theme of themes){
 const qa=await launch({colorScheme:theme});const {page}=qa;
 try{
  for(const [width,height] of sizes){
   await page.setViewportSize({width,height});
   for(const course of courses){
    await qa.open(course.code);
    for(const name of ['Course home','Tutorials','Formula sheets','Practice sheets','Attendance','Class schedule','Settings','Home']){
     if(!['AML2050'].includes(course.code)&&['Attendance','Class schedule','Settings','Home'].includes(name))continue;
     try{
      await qa.nav(name);await page.waitForTimeout(450);
      await page.evaluate(()=>{for(const d of document.querySelectorAll('main details:not(.chat-tools)'))d.open=true});await page.waitForTimeout(150);
      const r=await page.evaluate(pageAudit);pages++;
      const images=await page.evaluate(()=>[...document.querySelectorAll('main img')].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.getAttribute('src')));
      const bad={leaks:r.leaks.slice(0,3),mathErrors:r.mathErrors,overflow:r.overflow,images,components:r.components.filter(c=>c.defects.length).map(c=>c.kind+' '+c.defects[0]).slice(0,4)};
      if(bad.leaks.length||bad.mathErrors.length||bad.overflow||images.length||bad.components.length)issues.push({theme,width,course:course.code,name,...bad});
      if(process.env.AH_SHOTS&&['AML2050','AML2080','ELL1000'].includes(course.code))await page.screenshot({path:process.env.AH_SHOTS+'/'+[theme,width,course.code,name.replaceAll(' ','-')].join('_')+'.png'});
     }catch(e){issues.push({theme,width,course:course.code,name,failed:e.message.slice(0,160)});await qa.page.keyboard.press('Escape')}
    }
   }
  }
  if(qa.errors.length)issues.push({theme,errors:qa.errors.slice(0,5)});
 }finally{await qa.close()}
}
console.log(JSON.stringify({pages,issues}));
if(issues.length)process.exitCode=1;
