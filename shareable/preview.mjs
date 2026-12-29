import {catalog} from './preview-catalog.mjs';
import {equation,smartProse} from './math.mjs';
import {installSystemTheme} from './theme.mjs';
import {applyNotesTheme} from './notes-theme.mjs';
import {mountDiagram} from './notes-diagrams.mjs';
import {accessPanel} from './access-view.mjs';

installSystemTheme();
const main=document.querySelector('main'),settings=document.querySelector('#settings');
const nameKey='academic:display-name';
const readName=()=>localStorage.getItem(nameKey)??'';
let back=()=>dashboard(),epoch=0,cleanup=()=>{};
function add(parent,tag,value){
 const node=document.createElement(tag);
 if(value!==undefined)node.textContent=value;
 parent.append(node);return node;
}
function button(parent,label,action){
 const node=add(parent,'button',label);node.type='button';node.onclick=action;return node;
}
function screen(title,previous){
 epoch++;cleanup();cleanup=()=>{};
 main.className='';main.removeAttribute('data-notes-theme');main.replaceChildren();scrollTo(0,0);
 back=previous??dashboard;
 if(previous)button(main,'‹ Back',previous);
 if(title)add(main,'h1',title);
}
window.academicBack=()=>{back();return true};
function nameForm(parent,initial,onSave){
 const form=add(parent,'form'),label=add(form,'label','What is your name?');
 const name=add(label,'input');name.required=true;name.maxLength=70;name.value=readName();name.autocomplete='given-name';
 const send=add(form,'button',initial?'Continue':'Save name');send.type='submit';
 form.onsubmit=event=>{
  event.preventDefault();const value=name.value.normalize('NFKC').trim().replace(/\s+/g,' ');
  if(!value||/[\p{C}]/u.test(value)){name.setCustomValidity('Enter a valid display name.');name.reportValidity();return}
  localStorage.setItem(nameKey,value);onSave();
 };
 name.oninput=()=>name.setCustomValidity('');
}
function welcome(){
 screen('Welcome to Academic Hub');settings.hidden=true;
 nameForm(main,true,dashboard);
}
function dashboard(){
 settings.hidden=false;screen('Courses');
 const grid=add(main,'div');grid.className='preview-courses';
 for(const c of catalog){
  const row=button(grid,'',()=>courseHome(c));
  add(row,'small',c.code);add(row,'strong',c.title);
 }
}
function courseHome(course){
 screen(course.title,dashboard);
 for(const section of ['Notes','Tutorials','Practice Sheets','Formula Sheets','Short Notes'])button(main,section,()=>index(course,section));
}
function index(course,section){
 screen(section,()=>courseHome(course));
 const entries=course.sections[section];
 if(!entries.length){add(main,'p','No built-in '+section.toLowerCase()+' are available for this course.');return}
 for(const chapter of entries){
  const row=button(main,'',()=>chapter.source?openChapter(course,section,chapter):locked(course,section));
  row.className='preview-row';add(row,'strong',chapter.number+' · '+chapter.title);
  if(chapter.description)add(row,'small',chapter.description);
  if(!chapter.source)add(row,'small','🔒 Full access');
 }
}
function locked(course,section){
 screen('Full access required',()=>index(course,section));
 add(main,'p','The first chapter is available in preview. Ask the administrator for access to the remaining chapters.');
 button(main,'Unlock Full App',unlock);
}
async function openChapter(course,section,chapter){
 screen(chapter.title,()=>index(course,section));
 const current=epoch;
 try{
  if(chapter.source.endsWith('.pdf')){
   const pdfjs=await import('./pdfjs/pdf.mjs');
   pdfjs.GlobalWorkerOptions.workerSrc=new URL('./pdfjs/pdf.worker.mjs',import.meta.url).href;
   const loader=pdfjs.getDocument({
    url:new URL(chapter.source,import.meta.url).href,isEvalSupported:false,
    cMapPacked:true,cMapUrl:new URL('./pdfjs/cmaps/',import.meta.url).href,
    standardFontDataUrl:new URL('./pdfjs/standard_fonts/',import.meta.url).href
   });
   cleanup=()=>void loader.destroy();
   const pdf=await loader.promise;
   if(current!==epoch)return;
   for(let page=1;page<=pdf.numPages&&current===epoch;page++){
    const sheet=await pdf.getPage(page);
    if(current!==epoch)return;
    const canvas=add(main,'canvas');canvas.className='preview-paper';
    const base=sheet.getViewport({scale:1});
    const viewport=sheet.getViewport({scale:Math.min(main.clientWidth,820)*Math.min(devicePixelRatio,3)/base.width});
    canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
    await sheet.render({canvasContext:canvas.getContext('2d'),viewport}).promise;
   }
  }else{
   const result=await fetch(chapter.source);
   if(!result.ok)throw Error('This chapter is unavailable.');
   const {blocks}=await result.json();
   if(current!==epoch)return;
   const theme=applyNotesTheme(main,course.code);
   cleanup=()=>theme?.destroy();
   const reply=add(main,'div');reply.className='chat-reply';
   for(const block of blocks)renderBlock(reply,block);
   theme?.refresh();
  }
 }catch(error){if(current===epoch)add(main,'p',error.message)}
}
function renderBlock(parent,block){
 if(block.kind==='math'){equation(block.value,parent);return}
 if(block.kind==='table'&&Array.isArray(block.rows)){
  const table=add(parent,'table');
  block.rows.forEach((row,i)=>{
   const tr=add(table,'tr');
   for(const cell of row){
    const td=add(tr,i?'td':'th');
    if(cell?.kind==='math')equation(cell.value,td,false);
    else smartProse(String(cell?.value??cell??''),td);
   }
  });
  return;
 }
 if(block.kind==='diagram'){
  mountDiagram(block.diagram,parent,(tag,value,target)=>add(target,tag,value),block.value);
  return;
 }
 if(block.kind==='visual'||block.kind==='figure-title'){
  const figure=add(parent,'figure');
  if(block.svg)add(figure,'div').innerHTML=block.svg; // Generated from the packaged chapter figure spec.
  if(block.value)smartProse(block.value,add(figure,'figcaption'));
  return;
 }
 if(block.kind==='component')for(const child of block.blocks??[])renderBlock(parent,child);
 if(typeof block.value!=='string'||!['heading','subheading','text','bullet','quote','caption','excerpt'].includes(block.kind))return;
 if(['heading','subheading'].includes(block.kind))smartProse(block.value,add(parent,'h2'));
 else smartProse(block.value,parent);
}
function showSettings(){
 screen('Settings',dashboard);
 nameForm(main,false,showSettings);
 const group=add(main,'fieldset');add(group,'legend','Display orientation');
 const current=globalThis.AcademicSystem?.orientation?.()??localStorage.getItem('academic:orientation')??'portrait';
 for(const [value,label] of [['portrait','Portrait'],['landscape','Landscape']]){
  const option=add(group,'label'),input=add(option,'input');input.type='radio';input.name='orientation';input.value=value;input.checked=value===current;
  add(option,'span',label);
  input.onchange=()=>{localStorage.setItem('academic:orientation',value);globalThis.AcademicSystem?.setOrientation?.(value)};
 }
 button(main,'Unlock Full App',unlock);
}
function unlock(){
 screen('Unlock Full App',showSettings);
 accessPanel(main,{name:readName()});
}
window.__academicOpenAccess=unlock;
settings.onclick=showSettings;
if(readName())dashboard();else welcome();
