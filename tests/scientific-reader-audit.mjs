import assert from 'node:assert/strict';
import {launch} from './qa-helpers.mjs';
import {courses} from '../courses/registry.mjs';
import {revisions} from '../courses/short-notes-registry.mjs';

const section=process.env.AH_SECTION??'Notes';
const included=process.env.AH_COURSES?.split(',');
const selected=courses.filter(course=>!included||included.includes(course.code));
const sizes=[{width:393,height:852},{width:430,height:932},{width:820,height:1180},{width:1366,height:882},{width:1600,height:1000}];
const qa=await launch();
const {page}=qa;
const totals={chapters:0,visuals:0,tools:0,controls:0,transitions:0};
const issues=[];
try{
 for(const course of selected){
  await qa.open(course.code);
  await qa.nav(section);
  const count=section==='Notes'
   ?course.notes?.manifest.chapters.length??course.chapters.length
   :revisions[course.code]?.manifest.chapters.length??0;
  if(!count){console.log(course.code,section,'no authored chapters');continue;}
  for(let i=0;i<count;i++){
   const size=sizes[i%sizes.length];
   await page.setViewportSize(size);
   if(section==='Notes')await qa.chapter(i+1);
   else await page.locator('main .ci-row').nth(i).click();
   await page.locator('main .studio-topic h2').first().waitFor();
   await page.evaluate(()=>{const main=document.querySelector('main');main.notesJump?.(main.querySelectorAll('.studio-topic').length-1);});
   await page.waitForFunction(()=>[...document.querySelectorAll('main .studio-topic')].every(node=>node.querySelector('h2')));
   if(course.code==='PYL1002')await page.waitForTimeout(160);
   const result=await page.evaluate(async()=>{
    const main=document.querySelector('main');
    const toolSelector='figure.notes-tool,.visualization,.pyl-lab,.book-lab';
    const tools=[...main.querySelectorAll(toolSelector)].filter(node=>!node.parentElement.closest(toolSelector));
    const galleries=[...main.querySelectorAll('[data-gallery]')];
    const flaws=[];
    const locate=node=>node.closest('.studio-topic')?.querySelector('h2')?.textContent??'';
    const report=(kind,node,detail)=>flaws.push({kind,topic:locate(node),detail});
    const controls=tools.flatMap(tool=>[...tool.querySelectorAll('input[type=range],select')]);
    let transitions=0;
    const invalid=tool=>[...tool.querySelectorAll('svg :is(path,polyline,polygon,line,circle,rect)')].some(node=>
      node.getAttributeNames().some(attr=>/(?:NaN|Infinity)/.test(node.getAttribute(attr)??'')))||
      [...tool.querySelectorAll('dd,output')].some(node=>/(?:^|\s)(?:NaN|Infinity)(?:$|\s)/.test(node.textContent));
    for(const control of controls){
     const owner=control.closest(toolSelector), saved=control.value, select=control.tagName==='SELECT';
     const values=select?[...control.options].map(option=>option.value)
      :[control.min,(Number(control.min)+Number(control.max))/2,control.max];
     for(const value of new Set([...values,saved])){
      control.value=value;
      control.dispatchEvent(new Event(select?'change':'input',{bubbles:true}));
      transitions++;
      if(invalid(owner)){report('invalid numeric output',owner,(owner.getAttribute('data-tool')??owner.className)+' at '+value);break;}
     }
     control.value=saved;
     control.dispatchEvent(new Event(select?'change':'input',{bubbles:true}));
    }
    const leaked=/(?:<|&(?:amp;)?lt;)\/?(?:svg|rect|path|circle|polyline|defs|script|style|div|foreignObject)\b|^```|(?:Description for AI replication|Recreation specification|Visual reconstruction specification|Artifact ID)\s*:/im;
    const tree=document.createTreeWalker(main,NodeFilter.SHOW_TEXT);
    while(tree.nextNode()){
     const node=tree.currentNode;
     if(!leaked.test(node.data)||node.parentElement.closest('pre,code,.katex,[hidden]'))continue;
     if(node.parentElement.getClientRects().length)report('leaked source',node.parentElement,node.data.slice(0,120));
    }
    for(const node of main.querySelectorAll('.katex-error,.math-error,.tool-missing')){
     report('unrendered content',node,node.textContent.slice(0,100));
    }
    for(const img of main.querySelectorAll('.studio-topic img')){
     try{await img.decode();}catch{report('broken image',img,img.getAttribute('src'));}
    }
    return {visuals:galleries.length,tools:tools.length,controls:controls.length,transitions,flaws};
   });
   totals.chapters++;
   for(const key of ['visuals','tools','controls','transitions'])totals[key]+=result[key];
   const name=course.code+' '+section+' '+(i+1);
   if(result.flaws.length)issues.push({name,flaws:result.flaws});
   console.log(name,JSON.stringify(result));
   if(section!=='Notes'){await page.evaluate(()=>window.academicBack());await page.locator('main .ci-row').first().waitFor();}
  }
 }
 console.log(JSON.stringify({section,totals,issues,errors:qa.errors},null,2));
 assert.deepEqual(qa.errors,[],'application runtime errors');
 assert.deepEqual(issues,[],'content and simulation audit');
}finally{
 await qa.close();
}
