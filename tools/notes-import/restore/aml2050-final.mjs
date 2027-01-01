// Apply the sourceLine-anchored v0.24 corrections after the original AML2050 restore pass.
// The approved transcript remains intact. New sections have no transcript sourceLine.
import {strict as assert} from 'node:assert';
import {readFileSync,writeFileSync} from 'node:fs';

const fixes=JSON.parse(readFileSync(new URL('AML2050/final-corrections.json',import.meta.url),'utf8'));
const root=new URL('../../../courses/AML2050/notes/',import.meta.url);
const manifestPath=new URL('manifest.mjs',root);
const marker='export default ';

function read(path){
 const source=readFileSync(path,'utf8');
 const start=source.indexOf(marker)+marker.length;
 return {header:source.slice(0,start),data:JSON.parse(source.slice(start).trim().replace(/;$/,''))};
}
const manifest=read(manifestPath);

for(const [chapter,fix] of Object.entries(fixes)){
 const path=new URL(chapter+'.mjs',root);
 const {header,data}=read(path);
 function anchor(line,kind){
  const matches=data.blocks.map((b,i)=>[b,i]).filter(([b])=>b.sourceLine===line&&b.kind===kind);
  assert.equal(matches.length,1,chapter+' '+kind+' at sourceLine '+line);
  return matches[0][1];
 }
 for(const [line,kind,fields] of fix.updates??[])Object.assign(data.blocks[anchor(line,kind)],fields);
 for(const [line,kind,block] of fix.insertAfter??[]){
  const i=anchor(line,kind)+1;
  if(JSON.stringify(data.blocks[i])===JSON.stringify(block))continue;
  data.blocks.splice(i,0,block);
  for(const s of data.sections)if(s.start>=i)s.start++;
 }
 if(fix.newSections&&!data.sections.some(s=>s.id===fix.newSections[0].id)){
  for(const s of fix.newSections){
   const offset=fix.append.findIndex(b=>b.kind==='heading'&&b.value===s.title);
   assert(offset>=0,chapter+' missing new section '+s.title);
   data.sections.push({...s,start:data.blocks.length+offset});
  }
  data.blocks.push(...fix.append);
 }
 const entry=manifest.data.chapters.find(c=>c.file===chapter+'.mjs');
 assert(entry,chapter+' missing from manifest');
 entry.sections=data.sections.map(({id,title})=>({id,title}));
 const output=header+JSON.stringify(data)+';\n';
 if(readFileSync(path,'utf8')!==output)writeFileSync(path,output);
}
const output=manifest.header+JSON.stringify(manifest.data,null,1)+';\n';
if(readFileSync(manifestPath,'utf8')!==output)writeFileSync(manifestPath,output);
