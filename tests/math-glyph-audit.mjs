// Sweeps every chapter for KaTeX stretchy/radical glyphs that collapsed or were restyled by figure CSS,
// and for figure text that spills outside its SVG viewport. Needs browser-stage (sh tools/stage.sh).
import {launch} from './qa-helpers.mjs';
import {courses} from '../courses/registry.mjs';
import {revisions} from '../courses/short-notes-registry.mjs';
const qa=await launch();const {page}=qa;const bad=[];let glyphs=0,chapters=0;
try{
 await page.setViewportSize({width:1280,height:800});
 for(const course of courses)for(const section of ['Notes','Short notes']){
  const list=section==='Notes'?(course.notes?.manifest.chapters??course.chapters):(revisions[course.code]?.manifest.chapters??[]);
  if(!list.length)continue;
  await qa.open(course.code);
  for(let i=0;i<list.length;i++){
   await qa.nav(section);
   const back=page.getByRole('button',{name:'Back to chapters',exact:true});if(await back.count())await back.click();
   await page.locator('main .ci-row').first().waitFor();
   if(section==='Notes')await page.locator('main').getByRole('button',{name:new RegExp('^'+(i+1)+'\\. ')}).first().click();
   else await page.locator('main .ci-row').nth(i).click();
   await page.locator('main .studio-topic h2').first().waitFor();
   await page.evaluate(()=>{const m=document.querySelector('main');m.notesJump?.(m.querySelectorAll('.studio-topic').length-1)});
   await page.waitForFunction(()=>[...document.querySelectorAll('main .studio-topic')].every(t=>t.querySelector('h2')));
   await page.evaluate(()=>{for(const d of document.querySelectorAll('main details:not(.chat-tools)'))d.open=true});
   await page.waitForTimeout(300);
   const r=await page.evaluate(()=>{const out=[];let n=0;
    for(const s of document.querySelectorAll('main .katex svg')){const host=s.parentElement.getBoundingClientRect();if(!host.width)continue;n++;
     const c=getComputedStyle(s),b=s.getBoundingClientRect();
     if(b.height<host.height*.6||parseFloat(c.paddingTop)||parseFloat(c.borderTopWidth))out.push('glyph '+s.closest('figure,.visualization,p,div').className+' '+(s.closest('.katex').querySelector('annotation')?.textContent??'').slice(0,50))}
    for(const svg of document.querySelectorAll('main svg')){if(svg.closest('.katex'))continue;const v=svg.getBoundingClientRect();if(v.width<60)continue;
     for(const t of svg.querySelectorAll('text')){if(!t.checkVisibility())continue;const q=t.getBoundingClientRect();if(q.width&&(q.right>v.right+1.5||q.left<v.left-1.5||q.bottom>v.bottom+2||q.top<v.top-2))out.push('clip '+(svg.closest('figure,.visualization,.pyl-lab')?.textContent??'').slice(0,40)+' :: '+t.textContent.slice(0,30))}}
    return{n,out}});
   glyphs+=r.n;chapters++;for(const x of r.out)bad.push(course.code+' '+section+' ch'+(i+1)+' '+x);
  }
 }
}finally{await qa.close()}
console.log(JSON.stringify({chapters,glyphs,problems:bad.length}));for(const x of bad.slice(0,80))console.log(x);
process.exitCode=bad.length?1:0;
