// Build the public preview from an explicit allowlist. Never copy the full course
// tree, full registry, APK assets directory, captured course transcripts or keys.
import {cp,mkdir,readFile,writeFile} from 'node:fs/promises';
import {dirname,join,resolve} from 'node:path';
import {writeMonoliths} from './artwork/monoliths.mjs';
import {courses} from '../courses/registry.mjs';
import {revisions} from '../courses/short-notes-registry.mjs';
import {modules as mathModules} from '../courses/AML2050/structure.mjs';
import {courseTitles} from '../android-pilot/app/src/main/assets/course-cards.mjs';
import electricalPreview from '../courses/ELL1000/studio/ch01.mjs';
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
const ui = [
 'prism.svg','math.mjs','theme.mjs','fluid.mjs','crystal.css','notes-theme.mjs','visual-gallery.mjs','notes-theme.css','approved-art.css',
 'hub-design.css','hub-experience.css','hub-controls.css','learning-studio.css','royal-theme.css',
 'course-home.css','prism.css','theme-light.css','access-view.mjs','course-cards.mjs','course-home.mjs',
 'chapter-index.mjs','attendance-core.mjs','hub-controls.mjs','magnetic-carousel.mjs','notes-studio.mjs','chapter-topics.mjs',
 'notes-diagrams.mjs','notes-figures.mjs','notes-tools.mjs','notes-tools-extra.mjs','aml2060-models.mjs','notes-assessment.mjs','svg-pen.mjs','notes-figure-source.mjs','scientific-labels.mjs','revision-models.mjs','search.mjs'
];
for(const file of new Set(ui))await copy(join(assets,file),file);
await copy(join(assets,'notes-art'),'notes-art');
await writeMonoliths(join(target,'monoliths'));
await copy(join(assets,'artwork'),'artwork');
for(const code of ['AML2050','AML2060'])await copy('courses/'+code+'/assets/cover.svg','preview-art/'+code+'.svg');
for(const file of ['pilot.mjs','practice-studio.mjs','practice-gaps.mjs','notes-studio.mjs','learning-studio.mjs',
 'chapter-topics.mjs','practice-landscape.mjs','practice-pen-settings.mjs','practice-handwriting.mjs'])
 await copy(join(assets,file),join('entitled-ui',file));
for(const file of ['preview.mjs','preview.css'])await copy(join('shareable',file),file);
const shell=await readFile(join(assets,'index.html'),'utf8');
if(!shell.includes('src="pilot.mjs"'))throw Error('Master HTML entry point changed.');
await writeFile(join(target,'index.html'),shell
 .replace(/<link rel="stylesheet" href="(?:attendance-center|practice-studio|practice-sheets)\.css">/g,'')
 .replace('<header>','<link rel="stylesheet" href="preview.css"><header>')
 .replace('src="pilot.mjs"','src="preview.mjs"'));

const pylModels=await readFile('courses/PYL1002/labs.mjs','utf8');
const pylPrefix=pylModels.split('export const labs=[')[0];
const pylChapter=pylModels.split('\n').filter(line=>line.startsWith('L(1,'));
if(pylChapter.length!==4)throw Error('PYL1002 preview model inventory changed.');
await writeFile(join(target,'preview-pyl-models.mjs'),pylPrefix+'export const labs=[\n'+pylChapter.join('\n')+'];\n');
const pylReader=await readFile('courses/PYL1002/studio.mjs','utf8');
await writeFile(join(target,'preview-pyl-render.mjs'),pylReader.slice(0,pylReader.indexOf('function replace('))
  .replace("import {labs} from './labs.mjs';","")
  +'\nexport function installStyle(){if(document.getElementById("preview-pyl-style"))return;const style=document.createElement("style");style.id="preview-pyl-style";style.textContent=sty;document.head.append(style); }\n');
const electricalTools=await readFile('courses/ELL1000/studio/artifacts.mjs','utf8');
const firstEnd=electricalTools.indexOf('\n],[',electricalTools.indexOf('const configs='));
const renderer=electricalTools.indexOf('const ns=');
if(firstEnd<0 || renderer<0 || electricalPreview.artifacts.length!==1)throw Error('ELL1000 preview model inventory changed.');
await writeFile(join(target,'preview-ell-tool.mjs'),electricalTools.slice(0,firstEnd)+'\n]];\n'
 +electricalTools.slice(renderer)
 +'\nexport const sample='+JSON.stringify(electricalPreview.artifacts[0])+';\n'
 +'export const previewConfig=configs[0][0];\n');
for(const dep of ['katex/dist/katex.min.js','katex/dist/katex.min.css','katex/dist/fonts','pdfjs-dist/legacy/build/pdf.mjs','pdfjs-dist/legacy/build/pdf.worker.mjs','pdfjs-dist/cmaps','pdfjs-dist/standard_fonts']){
 const path=dep.startsWith('katex')?dep.replace('katex/dist/','katex/'):'pdfjs/'+dep.split('/').at(-1);
 await copy(join('node_modules',dep),path);
}
const meta=(chapter,index)=>({
 id:chapter.id??String(index+1),number:chapter.number??index+1,title:chapter.title,
 description:chapter.description??(chapter.concepts??[]).slice(0,5).join(' · ')
});
function legacyChapter(chapter, sourceSections) {
 const sections=[], blocks=[];
 const points=sourceSections?.length ? sourceSections : [[0,chapter.title]];
 for (const [index,[start,title]] of points.entries()) {
  sections.push({id:(chapter.id??'preview')+'-s'+index,title,start:blocks.length});
  blocks.push({kind:'heading',value:title});
  for (const original of chapter.blocks.slice(start,points[index+1]?.[0]??chapter.blocks.length)) {
   if (original.kind==='component') {
    if (original.title) blocks.push({kind:'heading',value:original.title});
    blocks.push(...original.blocks);
   } else if (original.kind==='subheading') blocks.push({...original,kind:'heading'});
   else if (original.kind==='diagram' && !original.diagram) blocks.push({kind:'visual',value:original.caption??original.value});
   else if (original.kind==='artifact') blocks.push({kind:'revision-tool',modelId:original.value,value:original.value});
   else if (original.kind==='table') blocks.push({kind:'table',rows:(original.rows??original.cells??[]).map(row=>row.map(cell=>typeof cell==='string'?{kind:'text',value:cell}:cell))});
   else blocks.push(original);
  }
 }
 return {sections,blocks};
}
const catalog=[],figures=new Set();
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
  for (const block of chapter.blocks) {
   const image=block.fig?.img;
   if (!image) continue;
   if (!/^figs\/[A-Za-z0-9-]+\.webp$/.test(image))throw Error('Unexpected preview figure path: '+image);
   if (!figures.has(image)) {
    await copy(join(assets,image),image);
    figures.add(image);
   }
  }
  await writeFile(join(target,name),JSON.stringify({sections:chapter.sections,blocks:chapter.blocks}));
  return name;
 };
 if(notes.length){
  const first=notes[0];
  const chapter=c.notes?(await c.notes.load(first.file)).default:legacyChapter(first,c.sections?.[0]);
  sections.Notes[0].source=await writeChapter('notes',chapter);
 }
 if(revision){
  const first=revision.manifest.chapters[0];
  const chapter=(await revision.load(first.file)).default;
  sections['Short Notes'][0].source=await writeChapter('revision',chapter);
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
  sections.Tutorials[0].source=await writeChapter('tutorials',{sections:[{id:'tutorial-1',title:'Tutorial problems',start:0}],blocks:tutorials[0].items.map(item=>({kind:'text',value:item.question}))});
 }
 const modules=code==='AML2050'?mathModules:c.notes?.manifest.modules??c.modules;
 catalog.push({code,title:courseTitles[code]??c.title??code,sections,modules,theme:['AML2050','AML2060'].includes(code)?{cover:'preview-art/'+code+'.svg'}:undefined});
}
await writeFile(join(target,'preview-catalog.mjs'),'export const catalog='+JSON.stringify(catalog)+';\n');
console.log('Staged public preview for',catalog.length,'courses.');
