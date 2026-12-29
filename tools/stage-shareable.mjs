// Build the public preview from an explicit allowlist. Never copy the full course
// tree, full registry, APK assets directory, captured course transcripts or keys.
import {cp,mkdir,writeFile} from 'node:fs/promises';
import {dirname,join,resolve} from 'node:path';
import {courses} from '../courses/registry.mjs';
import {revisions} from '../courses/short-notes-registry.mjs';
import {diagrams} from '../android-pilot/app/src/main/assets/notes-diagrams.mjs';
import {renderFigure} from '../android-pilot/app/src/main/assets/notes-figures.mjs';
import {practiceSheets} from '../android-pilot/app/src/main/assets/practice-sheets-registry.mjs';

const args=process.argv.slice(2);
if(args.length!==1)throw Error('Pass one empty staging directory.');
const target=resolve(args[0]);
await mkdir(target,{recursive:false});
const assets='android-pilot/app/src/main/assets';
async function copy(source,dest){
 const path=join(target,dest);
 await mkdir(dirname(path),{recursive:true});
 await cp(source,path,{recursive:true,errorOnExist:true,force:false});
}
for(const file of ['prism.svg','math.mjs','theme.mjs','fluid.mjs','crystal.css','notes-theme.mjs','notes-theme.css','approved-art.css'])await copy(join(assets,file),file);
await copy(join(assets,'notes-art'),'notes-art');
await copy(join(assets,'access-view.mjs'),'access-view.mjs');
// App code and numeric crop coordinates only. Academic files remain in the
// verified archive and the native shells serve updates after authorization.
for(const file of ['pilot.mjs','practice-studio.mjs','practice-gaps.mjs'])
 await copy(join(assets,file),join('entitled-ui',file));
for(const file of ['index.html','preview.mjs','preview.css'])await copy(join('shareable',file),file);
for(const dep of ['katex/dist/katex.min.js','katex/dist/katex.min.css','katex/dist/fonts','pdfjs-dist/legacy/build/pdf.mjs','pdfjs-dist/legacy/build/pdf.worker.mjs','pdfjs-dist/cmaps','pdfjs-dist/standard_fonts']){
 const path=dep.startsWith('katex')?dep.replace('katex/dist/','katex/'):'pdfjs/'+dep.split('/').at(-1);
 await copy(join('node_modules',dep),path);
}
const meta=(chapter,index)=>({
 number:chapter.number??index+1,title:chapter.title,
 description:chapter.description??(chapter.concepts??[]).slice(0,5).join(' · ')
});
const catalog=[];
for(const c of courses){
 const code=c.code;
 const notes=c.notes?.manifest.chapters??c.chapters;
 const revision=revisions[code];
 const worksheets=practiceSheets[code]??[];
 const sections={Notes:notes.map(meta),'Short Notes':(revision?.manifest.chapters??[]).map(meta),
  'Practice Sheets':worksheets.map((chapter,i)=>meta({...chapter,title:chapter.sourceTitle??notes[i]?.title},i)),
  'Formula Sheets':[],'Tutorials':[]};
 const writeChapter=async(section,chapter)=>{
  const name='preview/'+code+'/'+section+'.json';
  await mkdir(join(target,'preview',code),{recursive:true});
  const blocks=chapter.blocks.filter(block=>!block.artifact).map(block=>{
   if(block.kind==='diagram'&&Object.hasOwn(diagrams,block.diagram)){
    return {kind:'visual',value:block.value,svg:diagrams[block.diagram]()};
   }
   if(!block.fig)return block;
   const {fig,...content}=block;
   const clean={...fig};delete clean.img;
   return {...content,svg:renderFigure(clean)};
  });
  await writeFile(join(target,name),JSON.stringify({blocks}));
  return name;
 };
 if(notes.length){
  const first=notes[0],chapter=c.notes?(await c.notes.load(first.file)).default:first;
  sections.Notes[0].source=await writeChapter('notes',{blocks:chapter.blocks});
 }
 if(revision){
  const first=revision.manifest.chapters[0];
  const chapter=(await revision.load(first.file)).default;
  sections['Short Notes'][0].source=await writeChapter('revision',{blocks:chapter.blocks});
 }
 if(worksheets.length){
  const original=worksheets[0].questionsFile;
  if(!original||!original.endsWith('-questions.pdf'))throw Error('Missing questions-only preview for '+code);
  const name='preview/'+code+'/questions.pdf';
  await copy(original,name);
  sections['Practice Sheets'][0].source=name;
 }
 // The legacy tutorial bank is indexed by chapter. Preserve an empty course
 // wherever there are no authored tutorial questions.
 const tutorials=(c.exercises??[]).map((rows,index)=>({
  ...meta(notes[index]??{title:'Chapter '+(index+1)},index),
  items:rows.filter(item=>/tutorial/i.test(item?.type??''))
 })).filter(chapter=>chapter.items.length);
 sections.Tutorials=tutorials.map(({items,...chapter})=>chapter);
 if(tutorials.length){
  sections.Tutorials[0].source=await writeChapter('tutorials',{blocks:tutorials[0].items.map(item=>({kind:'text',value:item.question}))});
 }
 catalog.push({code,title:c.title,sections});
}
await writeFile(join(target,'preview-catalog.mjs'),'export const catalog='+JSON.stringify(catalog)+';\n');
console.log('Staged public preview for',catalog.length,'courses.');
