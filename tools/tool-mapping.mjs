// Lists every imported Notes / Short-notes interactive-tool block with the simulator it resolves to.
import {courses} from '../courses/registry.mjs';
import {revisions} from '../courses/short-notes-registry.mjs';
import {resolveToolId} from '../android-pilot/app/src/main/assets/notes-tools.mjs';
export async function toolBlocks(){
 const out=[];
 for(const course of courses)for(const [section,src] of [['n',course.notes],['s',revisions[course.code]]]){
  if(!src)continue;
  for(const [i,m] of src.manifest.chapters.entries()){
   if(!m.file)continue;
   const ch=(await src.load(m.file)).default;
   for(const b of ch.blocks)if(b.kind==='tool'||b.kind==='revision-tool'&&!/^(?:pyl:|ell1000-tool-)/.test(b.modelId)){
    const block=b.kind==='revision-tool'
     ?{toolId:b.modelId,title:b.value.replace(/^specification\s*[—:-]\s*/i,''),description:[]}
     :b;
    const id=block.toolId?.startsWith('rev')?block.toolId:resolveToolId(block);
    out.push({key:course.code+'/'+section+'/'+(i+1),course:course.code,title:block.title.replace(/^(Interactive tool\s*)?[\d.]*\s*[—:-]?\s*/i,''),id,explicit:!!block.toolId,description:(block.description||[]).join(' '),block});
   }
  }
 }
 return out;
}
if(import.meta.url==='file://'+process.argv[1]){
 const all=await toolBlocks();
 all.forEach((t,i)=>console.log([i,t.key.replace('AML20','A'),t.id+(t.explicit?'!':''),t.title.slice(0,55),t.description.replace(/\\\(|\\\)/g,'').replace(/^(A|An|The) /,'').slice(0,+process.argv[2]||110)].join('|')));
}
