import {catalog} from './preview-catalog.mjs';
import {equation,prose} from './math.mjs';
import {installSystemTheme} from './theme.mjs';
import {accessPanel,watchApproval} from './access-view.mjs';
import {installFluid,pageTransition,haptic,animatedClose} from './fluid.mjs';
import {installControls,closeHubDialog} from './hub-controls.mjs';
import {courseHome} from './course-home.mjs';
import {renderCourseCards} from './course-cards.mjs';
import {chapterIndex,lockIcon} from './chapter-index.mjs';
import {chatReader} from './notes-studio.mjs';
import {mountTool,specs} from './notes-tools.mjs';
import {revisionModels} from './revision-models.mjs';
import {labs} from './preview-pyl-models.mjs';
import {renderLab,installStyle} from './preview-pyl-render.mjs';
import {sample,previewConfig,renderArtifact} from './preview-ell-tool.mjs';
import {installSearch} from './search.mjs';

const main=document.querySelector('main');
const drawer=document.querySelector('#hub-drawer');
const menu=document.querySelector('#menu-toggle');
const selector=document.querySelector('#drawer-course');
const navigation=document.querySelector('#nav');
const title=document.querySelector('body>header small');
const nameKey='academic:display-name';
const readName=()=>localStorage.getItem(nameKey)??'';
const sections={
 Notes:'Notes',Tutorials:'Tutorials',Practice:'Practice Sheets',Formulas:'Formula Sheets',Revision:'Short Notes'
};
const allCourses=catalog.map(course=>({...course,chapters:course.sections.Notes}));
let current=allCourses.find(course=>course.code===localStorage.getItem('academic:activeCourse'))??allCourses[0];
let back=()=>false,epoch=0,cleanup=()=>{},route='Home',lockedDialog;
function e(tag,value,parent=main){
 const node=document.createElement(tag);
 if(value!==undefined)node.textContent=value;
 parent.append(node);return node;
}
function button(label,action,parent=main){
 const node=e('button',label,parent);node.type='button';node.onclick=action;return node;
}
function read(code,key,fallback){
 try{return JSON.parse(localStorage.getItem(code.toLowerCase()+':'+key))??fallback}catch{return fallback}
}
function write(code,key,value){localStorage.setItem(code.toLowerCase()+':'+key,JSON.stringify(value));}
function navigate(next,paint,previous,shared){
 const direction=next==='Home'||next==='Course'&&['Notes','Revision','Practice','Tutorials','Formulas'].includes(route)?'back':'forward';
 return pageTransition(direction,async()=>{
  route=next;epoch++;cleanup();cleanup=()=>{};
  main.className='';main.removeAttribute('data-notes-theme');main.replaceChildren();main.dataset.page=next;
  delete document.documentElement.dataset.course;
  title.textContent='IIT Delhi · '+current.code;
  scrollTo(0,0);back=previous?()=>{previous();return true}:()=>false;
  document.dispatchEvent(new Event('academic:navigated'));
  await paint();
 },{shared});
}
window.academicBack=()=>{
 if(document.querySelector('.access-download[open]'))return true;
 if(window.__academicCloseViewer?.()||window.__academicCloseSearch?.()||closeHubDialog())return true;
 if(lockedDialog?.open){lockedDialog.close();return true}
 if(drawer.open){closeDrawer();return true}
 return back();
};
function nameForm(initial,onSave){
 const form=e('form'),label=e('label',initial?'What is your name?':'Full name',form);
 const input=e('input',undefined,label);input.required=true;input.maxLength=70;input.value=readName();input.autocomplete='given-name';
 const send=e('button',initial?'Continue':'Save name',form);send.type='submit';
 form.onsubmit=event=>{
  event.preventDefault();const value=input.value.normalize('NFKC').trim().replace(/\s+/g,' ');
  if(!value||/[\p{C}]/u.test(value)){input.setCustomValidity('Enter a valid display name.');input.reportValidity();return}
  localStorage.setItem(nameKey,value);onSave();
 };
 input.oninput=()=>input.setCustomValidity('');
}
function heading(text,previous){
 const head=e('div');head.className='ci-head';
 if(previous){const b=button('‹ Back',previous,head);b.className='preview-back'}
 e('h1',text,head);
 return head;
}
function welcome(){
 navigate('Welcome',()=>{
  menu.hidden=true;document.querySelector('#hub-search-open').hidden=true;
  heading('Welcome to Academic Hub');nameForm(true,dashboard);
 });
}
function dashboard(){
 navigate('Home',()=>{
  menu.hidden=false;document.querySelector('#hub-search-open').hidden=false;
  const shell=e('div');shell.className='hub-dashboard home-v4';
  const courses=e('section',undefined,shell);courses.className='home-courses';
  e('h1','Your courses',courses);
  const cards=e('div',undefined,courses);cards.className='home-course-grid preview-courses';
  renderCourseCards(cards,allCourses,{e,button,title:c=>c.title,open:(c,art)=>{
   haptic('tick');openCourse(c,{source:art,target:'.ch-head'});
  }});
 });
}
function setCourse(course){
 current=course;
 localStorage.setItem('academic:activeCourse',course.code);
}
function openCourse(course,shared){
 setCourse(course);
 navigate('Course',()=>{
  const first=course.chapters.find(chapter=>chapter.source);
  const completed=read(course.code,'notes2:done',[]);
  courseHome(main,{course,title:course.title,e,button,navigate:go,
   readCourse:read,progress:{done:completed.length,bookmarks:read(course.code,'notes2:bookmarks',[]).length},
   continueReading:first&&read(course.code,'preview:reading',false)?{
    label:'Chapter '+first.number+' · '+first.title,open:()=>openChapter(course,'Notes',first)
   }:null});
 },dashboard,shared);
}
function go(target){
 if(target==='Home')return dashboard();
 if(target==='Course')return openCourse(current);
 if(target==='Settings')return showSettings();
 if(target==='Access')return unlock();
 if(target==='Attendance'||target==='Schedule')return locked('Attendance');
 return index(current,target);
}
function index(course,section){
 setCourse(course);
 navigate(section,()=>{
  const entries=course.sections[sections[section]];
  button('‹ Back',()=>openCourse(course)).className='preview-back';
  if(!entries.length){
   heading(sections[section]);e('p','No '+sections[section].toLowerCase()+' have been added for this course.');
   return;
  }
  const modules=(section==='Notes'||section==='Revision')&&course.modules?.length
   ? course.modules : [{title:sections[section],start:0,end:entries.length}];
  chapterIndex(main,{course:{...course,chapters:entries},title:sections[section],modules,
   e,button,sections:()=>[],get:(_,fallback)=>fallback,
   openChapter:i=>openChapter(course,section,entries[i]),
   meta:entry=>entry,done:read(course.code,'notes2:done',[]),marks:[],
   locked:entry=>!entry.source,preview:true});
 },()=>openCourse(course));
}
function locked(chapterTitle){
 if(lockedDialog?.open)lockedDialog.close();
 const box=e('dialog',undefined,document.body);
 lockedDialog=box;box.className='hub-sheet';box.setAttribute('aria-label','Full access required');
 const content=e('div',undefined,box);content.className='hub-sheet-content preview-lock-sheet';
 lockIcon(content);
 e('h2','Full access required',content);
 e('p',chapterTitle,content);
 button('Request full access',()=>{box.close();unlock()},content).className='preview-primary';
 button('Back to preview',()=>box.close(),content);
 box.addEventListener('close',()=>{box.remove();if(lockedDialog===box)lockedDialog=undefined});
 box.showModal();
}
async function paper(source,currentEpoch){
 const pdfjs=await import('./pdfjs/pdf.mjs');
 if(currentEpoch!==epoch)return;
 pdfjs.GlobalWorkerOptions.workerSrc=new URL('./pdfjs/pdf.worker.mjs',import.meta.url).href;
 const loader=pdfjs.getDocument({
  url:new URL(source,import.meta.url).href,isEvalSupported:false,cMapPacked:true,
  cMapUrl:new URL('./pdfjs/cmaps/',import.meta.url).href,
  standardFontDataUrl:new URL('./pdfjs/standard_fonts/',import.meta.url).href
 });
 cleanup=()=>void loader.destroy();
 const pdf=await loader.promise;
 for(let page=1;page<=pdf.numPages&&currentEpoch===epoch;page++){
  const sheet=await pdf.getPage(page);
  if(currentEpoch!==epoch)return;
  const canvas=e('canvas');canvas.className='preview-paper';
  const base=sheet.getViewport({scale:1});
  const viewport=sheet.getViewport({scale:Math.min(main.clientWidth,820)*Math.min(devicePixelRatio,3)/base.width});
  canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
  await sheet.render({canvasContext:canvas.getContext('2d'),viewport}).promise;
 }
}
function mountPreviewTool(block,parent,element,renderText){
 const id=block.modelId;
 if(id.startsWith('pyl:')&&labs[Number(id.slice(4))]){
  installStyle();return renderLab(labs[Number(id.slice(4))],parent);
 }
 if(id===sample.id)return renderArtifact(previewConfig,sample.title,parent);
 if(revisionModels[id]&&!specs[id])specs[id]=revisionModels[id];
 if(specs[id])return mountTool({toolId:id,title:block.value,description:[]},parent,element,renderText);
}
function openChapter(course,section,chapter,sectionIndex=0){
 if(!chapter?.source){locked(chapter?.title??sections[section]);return}
 setCourse(course);
 navigate('Chapter',()=>{
  const goIndex=()=>index(course,section);
  const currentEpoch=epoch;
  if(chapter.source.endsWith('.pdf')){
   heading(chapter.title,goIndex);
   void paper(chapter.source,currentEpoch).catch(error=>{if(epoch===currentEpoch)e('p',error.message)});
   return;
  }
  const entries=course.sections[sections[section]].map(ch=>({...ch,sections:[]}));
  const model={...course,notes:{manifest:{chapters:entries},load:async()=>{
   const response=await fetch(chapter.source);
   if(!response.ok)throw Error('This chapter is unavailable.');
   return {default:await response.json()};
  }}};
  const get=(key,value)=>read(course.code,key,value),put=(key,value)=>write(course.code,key,value);
  function flip(key,id){
   const set=new Set(get(key,[]));
   const add=!set.delete(id);
   if(add)set.add(id);
   put(key,[...set]);
   return add;
  }
  const chapterIndex=entries.findIndex(ch=>ch.id===chapter.id);
  document.documentElement.dataset.course=course.code;
  if(section==='Notes')put('preview:reading',true);
  chatReader(main,{course:model,e,button,equation,prose,get,put,index:chapterIndex,section:sectionIndex,
   marks:get('notes2:bookmarks',[]),sectionDone:get('notes2:sectionsDone',[]),done:get('notes2:done',[]),
   onMark:id=>flip('notes2:bookmarks',id),onComplete:id=>flip('notes2:sectionsDone',id),
   onChapterComplete:()=>flip('notes2:done',chapter.id),onSection:()=>{},
   registerCleanup:fn=>{cleanup=fn},goIndex,openChapter:i=>openChapter(course,section,entries[i]),
   revision:section==='Revision',mountRevisionTool:mountPreviewTool});
 },()=>index(course,section));
}
function showSettings(){
 navigate('Settings',()=>{
  heading('Reading preferences',dashboard);
  const panel=e('article');panel.className='settings-panel';
  e('h2','Appearance',panel);
  const current=globalThis.AcademicSystem?.orientation?.()??localStorage.getItem('academic:orientation')??'portrait';
  const group=e('fieldset',undefined,panel);group.className='orientation-preference';e('legend','Display orientation',group);
  for(const [value,label] of [['portrait','Portrait'],['landscape','Landscape']]){
   const option=e('label',undefined,group),input=e('input',undefined,option);input.type='radio';input.name='orientation';input.value=value;input.checked=value===current;
   e('span',label,option);
   input.onchange=()=>{localStorage.setItem('academic:orientation',value);globalThis.AcademicSystem?.setOrientation?.(value)};
  }
  nameForm(false,showSettings);
  button('Full access',unlock).className='preview-primary';
 },dashboard);
}
function unlock(){
 navigate('Access',()=>{heading('Full access',showSettings);accessPanel(main,{name:readName()});},showSettings);
}
function closeDrawer(){animatedClose(drawer);menu.setAttribute('aria-expanded','false')}
function openDrawer(){
 selector.replaceChildren();navigation.replaceChildren();
 const label=e('label','Current course',selector),select=e('select',undefined,label);
 select.setAttribute('aria-label','Select course');
 for(const c of allCourses)e('option',c.code+' · '+c.title,select).value=c.code;
 select.value=current.code;
 select.onchange=()=>{closeDrawer();openCourse(allCourses.find(c=>c.code===select.value))};
 for(const [heading,items] of [
  ['Academic Hub',[['Home','Home','⌂'],['Attendance','Attendance','▦'],['Schedule','Class schedule','◷'],['Settings','Settings','⚙'],['Access','Full access','◇']]],
  [current.code+' · '+current.title,[['Course','Course home','◫'],['Notes','Notes','▤'],['Tutorials','Tutorials','✎'],['Practice','Practice sheets','✓'],['Formulas','Formula sheets','∑'],['Revision','Short notes','≡']]]
 ]){
  const group=e('div',undefined,navigation);group.className='drawer-group';e('small',heading,group).className='drawer-group-title';
  for(const [target,label,glyph] of items){
   const item=button(undefined,()=>{closeDrawer();go(target)},group);
   item.setAttribute('aria-label',label);item.setAttribute('aria-current',target===route?'page':'false');
   e('span',glyph,item).className='drawer-icon';e('span',label,item);
  }
 }
 drawer.showModal();menu.setAttribute('aria-expanded','true');
}
menu.onclick=openDrawer;document.querySelector('#menu-close').onclick=closeDrawer;
drawer.addEventListener('close',()=>menu.setAttribute('aria-expanded','false'));
installSystemTheme();
installControls();
installFluid();
installSearch({courses:allCourses,courseTitles:Object.fromEntries(allCourses.map(c=>[c.code,c.title])),
 open:(code,fn)=>{setCourse(allCourses.find(c=>c.code===code));fn()},
 openChapter:(i,j)=>openChapter(current,'Notes',current.chapters[i],j),navigate:go,current:()=>current});
watchApproval();
if(readName())dashboard();else welcome();
