// Operates every control of every interactive component in every chapter: each control must change
// the output or the graphic somewhere in its range, values must stay finite, and Reset must restore.
// Usage: node tests/interaction-audit.mjs [--out file] [--courses A,B]
import {writeFile,mkdir} from 'node:fs/promises';
import {launch} from './qa-helpers.mjs';
import {courses} from '../courses/registry.mjs';
import {revisions} from '../courses/short-notes-registry.mjs';
const arg=(k,d)=>{const i=process.argv.indexOf('--'+k);return i<0?d:process.argv[i+1]};
const out=arg('out','audit/interactions.json'),shots=arg('shots'),theme=arg('theme','dark');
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
     const res=await page.evaluate(()=>{
      const sel='figure.notes-tool,.visualization,.pyl-lab';
      const tools=[...document.querySelectorAll('main '+sel.split(',').join(',main '))].filter(n=>!n.parentElement.closest(sel));
      const sig=t=>[...t.querySelectorAll('.sim-graphic svg,svg.tool-plot,.visualization svg')].map(s=>s.innerHTML).join('')+'|'+[...t.querySelectorAll('dd,.sim-outputs,.pyl-metrics,.tool-outputs,output')].map(n=>n.textContent).join(';');
      const fire=(c,v)=>{c.value=v;c.dispatchEvent(new Event(c.tagName==='SELECT'?'change':'input',{bubbles:true}))};
      const rows=[];
      for(const [n,t] of tools.entries()){
       const controls=[...t.querySelectorAll('input[type=range],select')],dead=[],invalid=[];let transitions=0;
       const initial=controls.map(c=>c.value),start=sig(t);
       for(const [k,c] of controls.entries()){
        const values=c.tagName==='SELECT'?[...c.options].map(o=>o.value):[c.min,c.max,String((+c.min+ +c.max)/2),String(+c.min+(+c.max-+c.min)*.8),initial[k]];
        const seen=new Set();
        for(const v of values){fire(c,v);transitions++;const s=sig(t);seen.add(s);if(/\b(NaN|Infinity|undefined)\b/.test(s))invalid.push(k+'='+v)}
        // A control may only matter for another setting (e.g. a second mode): retry from varied states.
        if(seen.size<2)for(const [j,o] of controls.entries()){if(j===k)continue;for(const alt of o.tagName==='SELECT'?[...o.options].map(x=>x.value):[o.min,o.max]){fire(o,alt);for(const v of values){fire(c,v);transitions++;seen.add(sig(t))}}fire(o,initial[j]);if(seen.size>1)break}
        fire(c,initial[k]);
        if(seen.size<2)dead.push((c.getAttribute('aria-label')??c.closest('label')?.textContent??'').slice(0,40));
       }
       let reset=null;const button=[...t.querySelectorAll('button')].find(b=>b.textContent.trim()==='Reset');
       if(button&&controls.length){controls.forEach(c=>fire(c,c.tagName==='SELECT'?c.options[c.options.length-1].value:c.max));button.click();reset=controls.every((c,k)=>c.tagName==='SELECT'||c.value===initial[k])}
       rows.push({ordinal:n,kind:t.dataset.tool??t.dataset.lab??t.querySelector('h3')?.textContent??t.className,controls:controls.length,transitions,dead,invalid:invalid.slice(0,4),reset});
      }
      return rows;
     });
     for(const c of res)components.push({id:id+'/'+String(c.ordinal).padStart(3,'0'),...c});
     chapters.push({id,tools:res.length,errors:qa.errors.slice(before)});
    }catch(e){chapters.push({id,failed:e.message.slice(0,200)})}
    if(section!=='Notes')await page.evaluate(()=>window.academicBack?.());
   }
   console.log(course.code,section,'done',components.length);
  }
 }
}finally{await mkdir(out.replace(/\/[^/]*$/,'')||'.',{recursive:true});const bad=components.filter(c=>c.dead.length||c.invalid.length||c.reset===false);
 const totals={chapters:chapters.length,failedChapters:chapters.filter(c=>c.failed).length,tools:components.length,controls:components.reduce((n,c)=>n+c.controls,0),transitions:components.reduce((n,c)=>n+c.transitions,0),flagged:bad.length,errors:qa.errors.length};
 await writeFile(out,JSON.stringify({totals,chapters,components}));console.log(JSON.stringify(totals));for(const c of bad.slice(0,40))console.log(c.id,c.kind,'dead:',c.dead.join(';'),'invalid:',c.invalid.join(';'),'reset:',c.reset);await qa.close()}
