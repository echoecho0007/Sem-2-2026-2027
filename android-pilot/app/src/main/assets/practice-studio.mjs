import {practiceLandscape} from './practice-landscape.mjs';
import {workspace} from './practice-handwriting.mjs';
import {calculator} from './practice-calculator.mjs';
import {penSettings} from './practice-pen-settings.mjs';
import {practiceReaderHeader} from './practice-reader-header.mjs';
import {compactPracticeRects} from './practice-gaps.mjs';

const icons={
 eye:'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
 pen:'m3 21 4-1 13-13-3-3L4 17zm12-15 3 3',
 eraser:'m7 20-4-4a2 2 0 0 1 0-3l8-8a2 2 0 0 1 3 0l6 6a2 2 0 0 1 0 3l-6 6H7zm0-11 9 9m-4 2h9',
 lasso:'M6 16c-3-1-4-3-4-5 0-4 4-6 10-6s10 2 10 6-4 6-9 6H8c-2 0-3 2-2 3 1 1 4 0 5-1',
 undo:'M4 10h9a5 5 0 1 1 0 10H9m0-15-5 5 5 5',
 redo:'M20 10h-9a5 5 0 1 0 0 10h4m0-15 5 5-5 5',
 timer:'M12 8v5l4 2M9 2h6m-3 0v3m6 1 2-2m1 10a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
 calculator:'M6 3h12v18H6z M9 7h6m-6 4h1m4 0h1m-6 4h1m4 0h1m-6 3h1m4 0h1',
 document:'M6 3h8l4 4v14H6z M14 3v5h4M9 11h6m-6 4h6',
 chevron:'m6 9 6 6 6-6',
};
function make(tag,parent,options={}){
 const el=document.createElement(tag);Object.assign(el,options);parent?.append(el);return el;
}
function icon(name,parent){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
 path.setAttribute('d',icons[name]);svg.append(path);parent.append(svg);return svg;
}
function iconButton(parent,name,label,click){
 const b=make('button',parent,{type:'button',title:label,onclick:click});b.setAttribute('aria-label',label);icon(name,b);return b;
}
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const midpoint=touches=>({x:(touches[0].clientX+touches[1].clientX)/2,y:(touches[0].clientY+touches[1].clientY)/2});
const distance=touches=>Math.hypot(touches[0].clientX-touches[1].clientX,touches[0].clientY-touches[1].clientY);
let pdfRuntime;
async function openPdf(path){
 const pdfjs=await (pdfRuntime??=import('./pdfjs/pdf.mjs'));
 pdfjs.GlobalWorkerOptions.workerSrc=new URL('./pdfjs/pdf.worker.mjs',import.meta.url).href;
 return pdfjs.getDocument({
  url:new URL(path,import.meta.url).href,isEvalSupported:false,enableXfa:false,
  cMapUrl:new URL('./pdfjs/cmaps/',import.meta.url).href,cMapPacked:true,
  standardFontDataUrl:new URL('./pdfjs/standard_fonts/',import.meta.url).href,useSystemFonts:true
 });
}
function createTimer(parent,{get,put,key}){
 let state=get(key,{elapsed:0,since:0}),tick;
 const now=()=>state.elapsed+(state.since?Math.max(0,Date.now()-state.since):0);
 const panel=make('div',parent,{className:'practice-popup practice-timer',hidden:true});
 const clock=make('output',panel);clock.setAttribute('aria-label','Elapsed practice time');
 const toggle=make('button',panel,{type:'button',onclick:()=>{
  if(state.since)state={elapsed:now(),since:0};else state.since=Date.now();
  put(key,state);refresh();
 }});
 make('button',panel,{type:'button',textContent:'Reset',onclick:()=>{state={elapsed:0,since:0};put(key,state);refresh()}});
 function refresh(){
  const sec=Math.floor(now()/1000),unit=n=>String(n).padStart(2,'0');
  clock.textContent=unit(Math.floor(sec/3600))+':'+unit(Math.floor(sec/60)%60)+':'+unit(sec%60);
  toggle.textContent=state.since?'Pause':state.elapsed?'Resume':'Start';
 }
 return {toggle(){
  panel.hidden=!panel.hidden;clearInterval(tick);
  if(!panel.hidden){refresh();tick=setInterval(refresh,250)}
 },destroy(){clearInterval(tick)}};
}

export async function mountPracticeStudio(root,{entry,solutions=false,get,put,goIndex,registerCleanup}){
 const posKey='practice-studio:position:'+entry.id+(solutions?':solutions':'');
 const saved=get(posKey,{zoom:1,left:0,top:0});
 const questionFile=entry.questionsFile??entry.file;
 const chapterKey='practice-studio:'+entry.id;
 let zoom=clamp(Number(saved.zoom)||1,1,4),disposed=false,active=null,pinch=null,penActive=false,barrelEraser=false,timerHandle=0;
 let questionTask,solutionTask,questionPdf,solutionPdf,solutionLoading;
 let generation=0,resizeTimer=0,frame=0,painting=false;
 const fragments=new Map(),nearby=new Set(),workspaces=new Map();
 const inkPrefs={tool:'pen',color:'#17212c',size:4,...get('practice:pen',{})};
 const events=new AbortController(),signal=events.signal;
 root.classList.add('practice-studio');
 const header=make('div',root,{className:'practice-pdf-head'});
 const back=make('button',header,{type:'button',textContent:'‹',onclick:goIndex});back.setAttribute('aria-label','Back to chapters');
 const title=make('div',header);
 const subtitle=make('small',title,{textContent:'Chapter '+entry.number+' · '+(solutions?'Solutions':'Practice Sheets')});
 const completion=solutions?null:make('span',subtitle,{className:'practice-completion'});
 let completed=0;
 function updateCompletion(){if(completion)completion.textContent=' · '+completed+'/'+entry.questions+' complete'}
 updateCompletion();
 make('h1',title,{textContent:entry.sourceTitle??entry.title});
 const controls=make('div',root,{className:'practice-controls'});
 const toolbar=make('div',controls,{className:'practice-tools',hidden:solutions});toolbar.setAttribute('role','toolbar');toolbar.setAttribute('aria-label','Practice tools');
 const settings=make('div',controls,{className:'practice-popup practice-pen-settings',hidden:true});
 const reference=make('div',controls,{className:'practice-reference',hidden:true});
 const status=make('div',root,{className:'practice-status',role:'status',textContent:'Opening chapter…'});
 const viewport=make('div',root,{className:'practice-document-viewport',tabIndex:0});
 viewport.setAttribute('aria-label',solutions?'Official chapter answers':'Practice sheet document');
 const paper=make('div',viewport,{className:'practice-paper'});
 let hiddenPaperAnchor=null;
 const landscape=solutions?null:practiceLandscape({
  viewport,header,signal,get,put,onResize:()=>active,onLayout:change=>{
   const anchor=hiddenPaperAnchor??captureAnchor();change();
   if(!viewport.clientWidth){hiddenPaperAnchor=anchor;return}
   hiddenPaperAnchor=null;setWidth();restoreAnchor(anchor);
   clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{generation++;schedule()},100);
  }
 });
 const reader=solutions?null:practiceReaderHeader(root,header,viewport,signal);
 window.addEventListener('academic:stylus',ev=>{barrelEraser=ev.detail?.eraser===true},{signal});
 window.addEventListener('blur',()=>{barrelEraser=false},{signal});

 const refToggle=make('button',reference,{type:'button',className:'practice-reference-toggle'});
 const refTitle=make('span');icon('document',refToggle);refToggle.append(refTitle);icon('chevron',refToggle);
 const refContent=make('div',reference,{className:'practice-reference-content',hidden:true});
 refToggle.setAttribute('aria-expanded','false');
 const toolButtons={},answers=[];
 let showAnswers=false;
 const eye=iconButton(toolbar,'eye','Show official answers',()=>{
  const focus=captureAnchor();
  showAnswers=!showAnswers;
  for(const answer of answers)answer.hidden=!showAnswers;
  eye.setAttribute('aria-pressed',String(showAnswers));
  restoreAnchor(focus);schedule();
 });
 eye.setAttribute('aria-pressed','false');
 const selectTool=name=>{
  const toggle=name==='pen'&&inkPrefs.tool==='pen';
  inkPrefs.tool=name;
  if(toggle)penPanel.toggle();else penPanel.hide();
  for(const [id,b] of Object.entries(toolButtons))b.setAttribute('aria-pressed',String(id===name));
 };
 for(const name of ['pen','eraser','lasso'])toolButtons[name]=iconButton(toolbar,name,name.charAt(0).toUpperCase()+name.slice(1),()=>selectTool(name));
 toolButtons[inkPrefs.tool]?.setAttribute('aria-pressed','true');
 iconButton(toolbar,'undo','Undo handwriting',()=>active?.ink?.undo());
 iconButton(toolbar,'redo','Redo handwriting',()=>active?.ink?.redo());
 iconButton(toolbar,'timer','Practice timer',()=>timer.toggle());
 iconButton(toolbar,'calculator','Scientific calculator',()=>calc.toggle());
 const timer=createTimer(controls,{get,put,key:chapterKey+':timer'});
 const calc=calculator({get,put,onInteraction:busy=>reader?.busy('calculator',busy)});
 const penPanel=penSettings(settings,toolButtons.pen,inkPrefs,()=>put('practice:pen',inkPrefs),signal);

 function captureAnchor(x=viewport.clientWidth/2,y=32){
  const r=viewport.getBoundingClientRect(),el=document.elementFromPoint(r.left+x,r.top+y)?.closest('[data-anchor]');
  return {element:el&&paper.contains(el)?el:null,y,x,offset:el?(r.top+y-el.getBoundingClientRect().top)/Math.max(1,el.getBoundingClientRect().height):0,
   paperX:(viewport.scrollLeft+x)/zoom,paperY:(viewport.scrollTop+y)/zoom};
 }
 function restoreAnchor(a,x=a.x,y=a.y){
  reader?.protect();
  viewport.scrollLeft=a.paperX*zoom-x;
  if(a.element?.isConnected){
   const top=a.element.getBoundingClientRect().top-viewport.getBoundingClientRect().top;
   viewport.scrollTop+=top+a.offset*a.element.getBoundingClientRect().height-y;
  }else viewport.scrollTop=a.paperY*zoom-y;
 }
 function setWidth(){
  const width=Math.min(viewport.clientWidth,840);
  paper.style.width=Math.max(1,width)*zoom+'px';paper.style.setProperty('--paper-width',Math.max(1,width)*zoom+'px');
 }
 function persist(){
  if(questionPdf||solutionPdf)put(posKey,{
   left:hiddenPaperAnchor?hiddenPaperAnchor.paperX*zoom-hiddenPaperAnchor.x:viewport.scrollLeft,
   top:hiddenPaperAnchor?hiddenPaperAnchor.paperY*zoom-hiddenPaperAnchor.y:viewport.scrollTop,
   zoom
  });
 }
 function report(error){if(!disposed){status.textContent=error.message??String(error);status.setAttribute('role','alert')}}
 // Only the mount for the official solutions route loads the answer PDF up front.
 function getSolutions(path){
  return solutionLoading??=openPdf(path).then(async task=>{
   if(disposed){await task.destroy();return null}
   solutionTask=task;solutionPdf=await task.promise;return solutionPdf;
  }).catch(error=>{solutionLoading=null;throw error});
 }
 async function renderFragment(el,f,g){
  try{
   const pdf=typeof f.pdf==='function'?await f.pdf():f.pdf;
   if(!pdf||disposed||g!==generation||!nearby.has(el))return;
   const pg=await pdf.getPage(f.page+1);
   if(disposed||g!==generation||!nearby.has(el)||!el.clientWidth)return;
   const dpr=clamp(devicePixelRatio||1,1,4);
   const scale=Math.min(el.clientWidth/f.width*dpr,8192/f.width,8192/f.height,Math.sqrt(4000000/(f.width*f.height)));
   const position=pg.getViewport({scale,offsetX:-f.x*scale,offsetY:-f.y*scale});
   const c=make('canvas',null,{width:Math.ceil(f.width*scale),height:Math.ceil(f.height*scale)});
   const context=c.getContext('2d',{alpha:false});context.fillStyle='#fff';context.fillRect(0,0,c.width,c.height);
   f.task=pg.render({canvasContext:context,viewport:position,background:'#ffffff'});
   await f.task.promise;
   if(!disposed&&g===generation&&nearby.has(el))el.replaceChildren(c);
  }catch(error){if(error.name!=='RenderingCancelledException')report(error)}
  finally{f.task=null}
 }
 function schedule(){
  if(disposed||frame||pinch||painting)return;
  frame=requestAnimationFrame(async()=>{
   frame=0;
   const el=[...nearby].find(node=>fragments.get(node)?.g!==generation);
   if(!el||pinch)return;
   const f=fragments.get(el),g=generation;
   f.g=g;painting=true;
   try{await renderFragment(el,f,g)}
   finally{painting=false;schedule()}
  });
 }
 function observeFragments(scrollRoot){
  return new IntersectionObserver(entries=>{
   for(const {target,isIntersecting,boundingClientRect} of entries){
    const f=fragments.get(target);
    if(!f)continue;
    if(isIntersecting&&boundingClientRect.height>0){nearby.add(target);continue}
    nearby.delete(target);f.task?.cancel();f.g=-1;
    if(target.firstChild){target.firstChild.width=0;target.replaceChildren()}
   }
   schedule();
  },{root:scrollRoot,rootMargin:'320px 0px 480px'});
 }
 const paperObserver=observeFragments(viewport),referenceObserver=observeFragments(refContent);
 function addFragment(parent,pdf,rect,anchor){
  const el=make('div',parent,{className:'practice-fragment'});
  el.dataset.anchor=anchor;
  el.style.aspectRatio=rect.width+' / '+rect.height;
  fragments.set(el,{...rect,pdf,g:-1});
  (refContent.contains(el)?referenceObserver:paperObserver).observe(el);
 }
 function addFragments(parent,pdf,list,anchor){
  for(const [i,rect] of (list??[]).entries())addFragment(parent,pdf,rect,anchor+'-'+i);
 }
 function clearReference(){
  if(refContent.hidden)return;
  refContent.hidden=true;refToggle.setAttribute('aria-expanded','false');
  for(const el of refContent.querySelectorAll('.practice-fragment')){referenceObserver.unobserve(el);nearby.delete(el);fragments.get(el)?.task?.cancel();fragments.delete(el)}
  refContent.replaceChildren();
 }
 function refreshReference(){
  if(landscape?.split||!active||active.host.hidden){reference.hidden=true;clearReference();return}
  const r=viewport.getBoundingClientRect(),q=active.question.getBoundingClientRect(),w=active.host.getBoundingClientRect();
  const show=q.bottom<=r.top+2&&w.bottom>r.top&&w.top<r.bottom;
  if(!show){reference.hidden=true;clearReference();return}
  refTitle.textContent='Q'+active.data.number+' · View question text';reference.hidden=false;
 }
 function activate(working){
  if(active!==working)clearReference();
  active=working;landscape?.sync(active);refreshReference();
 }
 refToggle.onclick=()=>{
  if(refContent.hidden&&active){
   refContent.hidden=false;
   addFragments(refContent,questionPdf,active.data.stem,'ref-stem');
   addFragments(refContent,questionPdf,active.data.parts,'ref-parts');
   refToggle.setAttribute('aria-expanded','true');schedule();
  }else clearReference();
 };
 function addQuestion(q,answersPdf){
  const id=chapterKey+':q'+q.number,section=make('section',paper,{className:'practice-question'});
  section.dataset.question=String(q.number);
  const question=make('div',section,{className:'practice-prompt'});question.dataset.anchor=id+':question';
  const stem=make('div',question,{className:'practice-stem'});
  addFragments(stem,questionPdf,q.stem,id+':stem');
  const checkbox=make('input',stem,{type:'checkbox',checked:get(id+':complete',false),className:'practice-check'});
  checkbox.setAttribute('aria-label','Question '+q.number+' complete');
  if(checkbox.checked)completed++;
  checkbox.onchange=()=>{put(id+':complete',checkbox.checked);completed+=checkbox.checked?1:-1;updateCompletion()};
  addFragments(question,questionPdf,q.parts,id+':parts');
  const answer=make('aside',section,{className:'practice-official-answer',hidden:true});answers.push(answer);
  make('p',answer,{className:'practice-answer-label',textContent:q.supplemental?'Worked solution':'Official answer'});
  if(q.answer?.length)addFragments(answer,answersPdf,q.answer,id+':answer');
  else make('p',answer,{textContent:'The supplied key does not contain an answer for this question.'});
  const work=make('button',section,{type:'button',className:'practice-solution-toggle'});
  icon('pen',work);make('span',work,{textContent:'Solution'});icon('chevron',work);
  work.setAttribute('aria-expanded','false');work.setAttribute('aria-label','Solution for question '+q.number);
  const host=make('div',section,{className:'practice-ink-host',hidden:true});host.dataset.anchor=id+':work';
  const working={host,question,data:q,ink:null};workspaces.set(id,working);
  question.addEventListener('click',event=>{
   if(landscape?.split&&!event.target.closest('input,button')&&(host.hidden||active!==working)){
    if(host.hidden)work.click();else activate(working);
   }
  },{signal});
  work.onclick=()=>{
   const anchor=captureAnchor(),open=host.hidden;host.hidden=!open;work.setAttribute('aria-expanded',String(open));
   if(open){working.ink??=workspace(host,{
     id,settings:()=>inkPrefs,onActivate:()=>activate(working),onError:report,
     stylusEraser:()=>globalThis.AcademicStylus?.eraserActive?.()??barrelEraser,onInteraction:(busy,pen)=>{
      if(pen)penActive=busy;
      reader?.busy('handwriting',busy);
     }
    });activate(working)}
   else if(active===working){active=null;landscape?.sync(null);refreshReference()}
   restoreAnchor(anchor);schedule();
  };
 }
 viewport.addEventListener('scroll',()=>{
  clearTimeout(timerHandle);timerHandle=setTimeout(persist,200);if(active)refreshReference();
 },{passive:true,signal});
 viewport.addEventListener('touchstart',ev=>{
  if(penActive){ev.preventDefault();return}
  if(ev.touches.length!==2)return;
  ev.preventDefault();
  const r=viewport.getBoundingClientRect(),m=midpoint(ev.touches);
  reader?.busy('pinch',true);
  pinch={distance:distance(ev.touches),zoom,anchor:captureAnchor(m.x-r.left,m.y-r.top)};
 },{passive:false,signal});
 viewport.addEventListener('touchmove',ev=>{
  if(penActive){ev.preventDefault();return}
  if(!pinch||ev.touches.length!==2)return;
  ev.preventDefault();
  const r=viewport.getBoundingClientRect(),m=midpoint(ev.touches);
  zoom=clamp(pinch.zoom*distance(ev.touches)/Math.max(1,pinch.distance),1,4);
  setWidth();restoreAnchor(pinch.anchor,m.x-r.left,m.y-r.top);
 },{passive:false,signal});
 function endPinch(ev){if(pinch&&ev.touches.length<2){pinch=null;reader?.busy('pinch',false);generation++;persist();schedule();refreshReference()}}
 viewport.addEventListener('touchend',endPinch,{passive:true,signal});
 viewport.addEventListener('touchcancel',endPinch,{passive:true,signal});
 window.addEventListener('resize',()=>{
  if(!viewport.clientWidth)return;
  const anchor=captureAnchor();setWidth();restoreAnchor(anchor);clearTimeout(resizeTimer);
  resizeTimer=setTimeout(()=>{generation++;schedule()},120);
 },{passive:true,signal});
 window.addEventListener('pagehide',()=>{persist();for(const w of workspaces.values())w.ink?.flush()},{signal});
 registerCleanup(()=>{
  persist();disposed=true;events.abort();cancelAnimationFrame(frame);clearTimeout(timerHandle);clearTimeout(resizeTimer);
  for(const {ink} of workspaces.values())ink?.destroy();
  paperObserver.disconnect();referenceObserver.disconnect();nearby.clear();
  for(const f of fragments.values())f.task?.cancel();
  for(const task of [questionTask,solutionTask])task?.destroy().catch(()=>{});
  timer.destroy();calc.destroy();
 });
 try{
  const store=await fetch(new URL(entry.studio,import.meta.url),{signal});
  if(!store.ok)throw Error('The chapter document is unavailable.');
  const spec=await store.json();
  if(spec.questions.length!==entry.questions||spec.questions.some((q,i)=>q.number!==i+1||!q.stem?.length))throw Error('The chapter question map did not pass validation.');
  if(!solutions){questionTask=await openPdf(questionFile);if(disposed){questionTask.destroy();return}questionPdf=await questionTask.promise}
  if(solutions)await getSolutions(spec.solutionFile);
  if(disposed)return;
  if(solutions){addFragments(paper,solutionPdf,spec.solutions,'solutions-page')}
  else {
   addFragments(paper,questionPdf,compactPracticeRects(questionFile,spec.intro),'intro');
   for(const question of spec.questions) {
    addQuestion({
     ...question,
     stem:compactPracticeRects(questionFile,question.stem),
     parts:compactPracticeRects(questionFile,question.parts),
     answer:compactPracticeRects(spec.solutionFile,question.answer)
    },()=>getSolutions(spec.solutionFile));
   }
  }
  updateCompletion();status.remove();setWidth();reader?.protect();viewport.scrollTop=saved.top??0;viewport.scrollLeft=saved.left??0;schedule();
 }catch(error){if(error.name!=='AbortError')report(error)}
}
