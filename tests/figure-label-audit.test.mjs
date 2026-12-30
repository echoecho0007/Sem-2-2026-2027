import assert from 'node:assert/strict';
import {readdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {revisions} from '../courses/short-notes-registry.mjs';
import {renderFigure} from '../android-pilot/app/src/main/assets/notes-figures.mjs';

const root=resolve('courses');
let figures=0;
function audit(code,file,chapter){
 for(const [i,block] of (chapter?.blocks??[]).entries()){
  if(!block.fig)continue;
  const seen=new Map();
  for(const m of renderFigure(block.fig).matchAll(/<text x="([^"]+)" y="([^"]+)"[^>]*>([^<]+)<\/text>/g)){
   const key=[Number(m[1]).toFixed(1),Number(m[2]).toFixed(1)].join(',');
   const first=seen.get(key);
   assert(!first||first===m[3],code+' '+file+' figure '+i+' labels "'+first+'" and "'+m[3]+'" share '+key);
   seen.set(key,m[3]);
  }
  figures++;
 }
}
for(const code of await readdir(root)){
 const dir=resolve(root,code,'notes');
 let names;
 try{names=await readdir(dir)}catch(error){if(error.code==='ENOENT'||error.code==='ENOTDIR')continue;throw error}
 for(const name of names.filter(name=>/^ch\d+\.mjs$/.test(name))){
  const {default:chapter}=await import(pathToFileURL(resolve(dir,name)));
  audit(code,name,chapter);
 }
}
for(const [code,revision] of Object.entries(revisions))for(const match of revision.manifest.chapters){
 if(match.missing)continue;
 const {default:chapter}=await revision.load(match.file);
 audit(code,match.file,chapter);
}
assert(figures>=765,'The audit must cover Notes and Short Notes');
console.log(figures+' Notes and Short Notes figure specs verified with no coincident distinct labels.');
