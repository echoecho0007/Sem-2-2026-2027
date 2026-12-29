import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const stage=resolve(process.argv[2]);
const {catalog}=await import(pathToFileURL(join(stage,'preview-catalog.mjs')));
const paths=readdirSync(stage,{recursive:true});
const allowed=new Set();
assert.equal(catalog.length,7);
for(const {code,sections} of catalog){
 assert.deepEqual(Object.keys(sections),['Notes','Short Notes','Practice Sheets','Formula Sheets','Tutorials']);
 for(const chapters of Object.values(sections)){
  for(const [i,chapter] of chapters.entries()){
   assert(chapter.title,code);
   if(i===0){
    assert(chapter.source,code);
    assert.match(chapter.source,new RegExp('^preview/'+code+'/[a-z]+\\.(json|pdf)$'));
    assert(readFileSync(join(stage,chapter.source)).length>0);
    allowed.add(chapter.source);
   }else assert(!chapter.source,code+' chapter '+chapter.number+' must stay locked');
  }
 }
}
for(const path of paths){
 assert(!path.startsWith('courses')&&!['pilot.mjs','practice-handwriting.mjs','practice-calculator.mjs'].includes(path),path);
 if(path.startsWith('preview/')&&/\.(pdf|json)$/.test(path))assert(allowed.has(path),path);
}
assert.equal(paths.filter(path=>path.endsWith('.pdf')).length,6);
console.log('Public assets contain only allowlisted chapter files, seven indexes and six question PDFs.');
