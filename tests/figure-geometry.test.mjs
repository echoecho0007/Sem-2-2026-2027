import assert from 'node:assert/strict';
import {readdir} from 'node:fs/promises';
import {launch} from './qa-helpers.mjs';

const specs=[];
for(const course of (await readdir('courses')).filter(code=>/^[A-Z]{3}\d{4}$/.test(code))){
 for(const section of ['notes','short-notes']){
  const dir='../courses/'+course+'/'+section;
  const path=new URL(dir+'/',import.meta.url);
  const files=await readdir(path).catch(error=>{if(error.code==='ENOENT')return [];throw error;});
  for(const file of files.filter(name=>/^ch\d+\.mjs$/.test(name))){
   const {default:chapter}=await import(new URL(file,path));
   for(const [i,block] of chapter.blocks.entries())if(block.fig)specs.push({id:course+'/'+section+'/'+file+':'+i,fig:block.fig});
  }
 }
}

const qa=await launch();
const findings=[];
try{
 for(let i=0;i<specs.length;i+=25){
  findings.push(...await qa.page.evaluate(async entries=>{
   const {mountFigure}=await import('/notes-figures.mjs');
   const area=document.createElement('div');
   area.style.cssText='position:fixed;left:-600px;top:0;width:400px;';
   document.body.append(area);
   for(const item of entries)mountFigure(item.fig,area.appendChild(document.createElement('div')));
   await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
   const results=[];
   for(const [index,entry] of entries.entries()){
    const svg=area.children[index].querySelector('svg'),pageBox=svg.getBoundingClientRect();
    const labels=[...svg.querySelectorAll('text:not(.figure-fraction text),.figure-fraction')].map(node=>
     ({parts:node.textContent, rect:node.getBoundingClientRect()}));
    const issues=[];
    for(const [j,a] of labels.entries()){
     const r=a.rect;
     if(r.left<pageBox.left-1||r.top<pageBox.top-1||r.right>pageBox.right+1||r.bottom>pageBox.bottom+1)
      issues.push(['clipped',a.parts]);
     for(const b of labels.slice(j+1)){
      const s=b.rect,width=Math.min(r.right,s.right)-Math.max(r.left,s.left);
      const height=Math.min(r.bottom,s.bottom)-Math.max(r.top,s.top);
      if(width>2&&height>3&&width*height>.28*Math.min(r.width*r.height,s.width*s.height))
       issues.push(['overlap',a.parts,b.parts]);
     }
    }
    if(issues.length)results.push({id:entry.id,issues});
   }
   area.remove();
   return results;
  },specs.slice(i,i+25)));
 }
 assert.deepEqual(qa.errors,[]);
 assert(specs.length>=765,'The geometry test must cover the full structured figure catalog.');
 console.log(JSON.stringify({figures:specs.length,findings},null,2));
 assert.deepEqual(findings,[],'Rendered geometry must keep scientific labels legible and within view.');
}finally{await qa.close();}
