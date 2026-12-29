import {library as studioLibrary} from './learning-studio.mjs';
import {notesIndexAdapter} from './notes-studio.mjs';
import {practiceSheets} from './practice-sheets-registry.mjs';

export function collectionFor(course,catalog=practiceSheets){
 const entries=catalog[course.code];if(!entries)return null;
 const source=course.notes?.manifest.chapters??course.chapters;
 if(!Array.isArray(entries)||entries.length!==source.length)throw Error('Incomplete Practice Sheets import: '+course.code);
 const files=new Set();
 return entries.map((x,i)=>{
  if(x.number!==(source[i].number??i+1)||!Number.isInteger(x.pages)||x.pages<1||
    !Number.isInteger(x.questions)||x.questions<1||(x.marks!==null&&(!Number.isFinite(x.marks)||x.marks<=0))||
    typeof x.file!=='string'||!x.file.startsWith('courses/'+course.code+'/practice-sheets/')||
    !/^courses\/[A-Z0-9]+\/practice-sheets\/[A-Za-z0-9._-]+\.pdf$/.test(x.file)||
    !/^[a-f0-9]{64}$/.test(x.sha256)||files.has(x.file))
   throw Error('Invalid Practice Sheets chapter metadata: '+course.code+' '+(i+1));
  files.add(x.file);return Object.freeze({...x,title:x.useSourceTitle?x.sourceTitle:source[i].title,notesTitle:source[i].title,id:course.code+'-practice-'+x.number});
 });
}
export function openPracticeIndex(root,{course,title,modules,e,button,get,openChapter,openSolutions,openPersonal,openProblems,openComplete,collection}){
 const items=collection;
 const source=course.notes?notesIndexAdapter(course):null;
 const chapters=items.map((m,i)=>({...m,concepts:m.useSourceTitle?[]:source?.chapters[i]?.concepts??[]}));
 studioLibrary(root,{course:{code:course.code,title,chapters},title,modules,sections:()=>[],
  get:(k,d)=>k==='reading:chapter'?get('practice-sheets:last',null):d,e,button,openChapter,
  done:[],marks:[],documentIndex:true,referenceIndex:false,
  afterChapter:(row,entry,i)=>{
   if(!entry.studio||!openSolutions)return;
   const link=e('a','Solutions',row);
   link.className='practice-solutions-link';link.href='#';
   link.setAttribute('aria-label','Solutions for chapter '+entry.number);
   link.onclick=ev=>{ev.preventDefault();openSolutions(i)};
   return true;
  },
  meta:c=>({description:[c.questions+' questions',c.marks===null?null:c.marks+' marks'+(c.declaredMarks!==undefined&&c.declaredMarks!==c.marks?' (sum)':''),(c.questionsPages??c.pages)+' PDF page'+((c.questionsPages??c.pages)===1?'':'s')].filter(Boolean).join(' · ')})});
 root.querySelector('.ci-head small').textContent=course.code+' / PRACTICE SHEETS';
 if(openComplete){const complete=button('Original complete PDF ›',openComplete,root);complete.className='ci-resume practice-personal';}
 const personal=button('Personal Practice Sheets library ›',openPersonal,root);personal.className='ci-resume practice-personal';
 const problems=button('Practice problems & mock exams ›',openProblems,root);problems.className='ci-resume practice-personal';
}
export async function mountPracticePdf(root,{entry,e,button,get,put,goIndex,registerCleanup}){
 root.classList.add('practice-pdf');
 const header=e('div',undefined,root);header.className='practice-pdf-head';
 const back=button('‹',goIndex,header);back.setAttribute('aria-label','Back to chapters');
 const heading=e('div',undefined,header);e('small',entry.number===0?'Complete collection · Practice Sheets':'Chapter '+entry.number+' · Practice Sheets',heading);e('h1',entry.sourceTitle??entry.title,heading);
 const toolbar=e('div',undefined,root);toolbar.className='practice-pdf-toolbar';
 const minus=button('−',()=>zoomTo(zoom/1.25),toolbar);minus.setAttribute('aria-label','Zoom out');
 const fit=button('Fit width',()=>zoomTo(1),toolbar);fit.setAttribute('aria-label','Fit width');
 const plus=button('+',()=>zoomTo(zoom*1.25),toolbar);plus.setAttribute('aria-label','Zoom in');
 const wide=matchMedia('(orientation:landscape) and (min-width:740px)');
 let pair=get('practice:two-page',false);
 const spread=button('Two pages',()=>{
  pair=!pair;put('practice:two-page',pair);resize();
 },toolbar);
 spread.hidden=!wide.matches;
 const status=e('span','Opening PDF…',toolbar);status.setAttribute('role','status');
 const viewport=e('div',undefined,root);viewport.className='practice-pdf-viewport';viewport.tabIndex=0;viewport.setAttribute('aria-label','Practice sheet PDF pages');
 const pages=e('div',undefined,viewport);pages.className='practice-pdf-pages';
 const storageKey='practice-sheets:position:'+entry.number;
 const saved=get(storageKey,null)??{};let zoom=Math.max(1,Math.min(4,Number(saved.zoom)||1));
 let disposed=false,loaded=false,pdf,task,slots=[],frame=0,saveTimer=0,queue=Promise.resolve(),generation=0,active=0,pinch=null,requestSerial=0;
 const refreshButtons=()=>{minus.disabled=zoom<=1;plus.disabled=zoom>=4;fit.disabled=zoom===1};
 const nearest=()=>{const y=viewport.scrollTop+Math.min(60,viewport.clientHeight/4);let best=0;for(let i=0;i<slots.length;i++){if(slots[i].el.offsetTop<=y)best=i;else break}return best};
 const mark=()=>{if(!loaded||disposed)return;active=nearest();status.textContent='Page '+(active+1)+' / '+slots.length+' · '+Math.round(100*zoom)+'%';refreshButtons()};
 const readAnchor=()=>{const i=nearest(),s=slots[i]?.el;return {page:i,offset:s?Math.max(0,(viewport.scrollTop-s.offsetTop)/Math.max(1,s.offsetHeight)):0,x:viewport.scrollLeft/Math.max(1,viewport.scrollWidth-viewport.clientWidth),zoom}};
 const persist=()=>{if(loaded&&!disposed)put(storageKey,readAnchor())};
 const layout=()=>{
  const columns=wide.matches&&pair?2:1;
  spread.hidden=!wide.matches;spread.setAttribute('aria-pressed',String(columns===2));spread.textContent=columns===2?'One page':'Two pages';
  pages.classList.toggle('practice-pdf-spread',columns===2);
  const width=Math.max(1,viewport.clientWidth/columns-12)*zoom;
  for(const s of slots){s.el.style.width=width+'px';s.el.style.height=width*s.ratio+'px'}
 };
 const restore=(a)=>{const s=slots[Math.min(slots.length-1,Math.max(0,a.page||0))]?.el;if(s)viewport.scrollTop=s.offsetTop+(a.offset||0)*s.offsetHeight;viewport.scrollLeft=(a.x||0)*Math.max(0,viewport.scrollWidth-viewport.clientWidth)};
 let pinchFrame=0;
 function zoomTo(v,{preview=false,anchor=null}={}){
  if(!loaded||disposed)return;const z=Math.max(1,Math.min(4,v));if(z===zoom)return;
  const a=anchor??readAnchor();zoom=z;generation++;layout();restore(a);mark();if(!preview){schedule();persist()}
 }
 function discard(s){if(s.render){s.render.cancel();s.render=null}if(s.canvas){s.canvas.width=0;s.canvas.height=0;s.canvas.remove();s.canvas=null}s.generation=-1}
 function schedule(){if(disposed||!loaded||frame)return;frame=requestAnimationFrame(()=>{frame=0;mark();if(pinch)return;
   const i=nearest();const visible=slots.map((s,k)=>({s,k})).filter(({s})=>s.el.offsetTop+s.el.offsetHeight>viewport.scrollTop-viewport.clientHeight*.35&&s.el.offsetTop<viewport.scrollTop+viewport.clientHeight*1.35).sort((a,b)=>Math.abs(a.k-i)-Math.abs(b.k-i)).slice(0,4);
   const keep=new Set(visible.map(v=>v.k));for(const [k,s] of slots.entries())if(!keep.has(k))discard(s);
   const g=generation,serial=++requestSerial;
   queue=queue.catch(()=>{}).then(async()=>{for(const {s,k} of visible){if(disposed||g!==generation||serial!==requestSerial||!keep.has(k))return;if(s.generation===g)continue;
     try{const pg=await pdf.getPage(k+1);if(disposed||g!==generation||serial!==requestSerial||Math.abs(nearest()-k)>3)return;
      const base=pg.getViewport({scale:1}),cssScale=s.el.clientWidth/base.width,dpr=Math.max(1,Math.min(devicePixelRatio||1,4)),
       scale=Math.min(cssScale*dpr,Math.sqrt(3500000/(base.width*base.height))),view=pg.getViewport({scale});
      discard(s);const c=document.createElement('canvas');c.className='practice-original-page';c.setAttribute('role','img');c.setAttribute('aria-label','Original PDF page '+(k+1));c.width=Math.ceil(view.width);c.height=Math.ceil(view.height);s.canvas=c;s.el.append(c);
      const context=c.getContext('2d',{alpha:false});context.fillStyle='#fff';context.fillRect(0,0,c.width,c.height);
      s.render=pg.render({canvasContext:context,viewport:view,background:'#ffffff'});await s.render.promise;
      s.render=null;if(!disposed&&g===generation){s.generation=g;c.dataset.rendered='true'}
     }catch(err){if(!disposed&&err?.name!=='RenderingCancelledException'){status.textContent='PDF rendering error · '+(err.message??err);return}}
   }});
  })}
 const scroll=()=>{schedule();clearTimeout(saveTimer);saveTimer=setTimeout(persist,180)};
 const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
 const touchStart=ev=>{if(ev.touches.length!==2||!loaded)return;ev.preventDefault();pinch={distance:dist(ev.touches),zoom,anchor:readAnchor(),value:zoom}};
 const touchMove=ev=>{if(!pinch||ev.touches.length!==2)return;ev.preventDefault();pinch.value=pinch.zoom*dist(ev.touches)/Math.max(1,pinch.distance);if(!pinchFrame)pinchFrame=requestAnimationFrame(()=>{pinchFrame=0;if(pinch)zoomTo(pinch.value,{preview:true,anchor:pinch.anchor})})};
 const touchEnd=()=>{if(!pinch)return;const p=pinch;pinch=null;cancelAnimationFrame(pinchFrame);pinchFrame=0;zoomTo(p.value,{anchor:p.anchor});schedule();persist()};
 const resize=()=>{if(!loaded||disposed)return;const a=readAnchor();generation++;layout();restore(a);schedule()};
 const cleanup=()=>{if(disposed)return;persist();disposed=true;cancelAnimationFrame(frame);cancelAnimationFrame(pinchFrame);clearTimeout(saveTimer);viewport.removeEventListener('scroll',scroll);viewport.removeEventListener('touchstart',touchStart);viewport.removeEventListener('touchmove',touchMove);viewport.removeEventListener('touchend',touchEnd);viewport.removeEventListener('touchcancel',touchEnd);window.removeEventListener('resize',resize);window.removeEventListener('pagehide',persist);for(const s of slots)discard(s);task?.destroy().catch(()=>{})};
 registerCleanup(cleanup);
 try{
  const pdfjs=await import('./pdfjs/pdf.mjs');if(disposed)return;
  pdfjs.GlobalWorkerOptions.workerSrc=new URL('./pdfjs/pdf.worker.mjs',import.meta.url).href;
  task=pdfjs.getDocument({url:new URL(entry.file,import.meta.url).href,isEvalSupported:false,enableXfa:false,cMapUrl:new URL('./pdfjs/cmaps/',import.meta.url).href,cMapPacked:true,standardFontDataUrl:new URL('./pdfjs/standard_fonts/',import.meta.url).href,useSystemFonts:true});
  pdf=await task.promise;if(disposed)return;
  if(pdf.numPages!==entry.pages)throw Error('PDF page count does not match verified catalog.');
  for(let i=1;i<=pdf.numPages;i++){const p=await pdf.getPage(i);if(disposed)return;const v=p.getViewport({scale:1}),el=e('div',undefined,pages);el.className='practice-page-slot';el.dataset.page=String(i);slots.push({el,ratio:v.height/v.width,generation:-1})}
  loaded=true;layout();restore(saved);mark();schedule();
  viewport.addEventListener('scroll',scroll,{passive:true});viewport.addEventListener('touchstart',touchStart,{passive:false});viewport.addEventListener('touchmove',touchMove,{passive:false});viewport.addEventListener('touchend',touchEnd,{passive:true});viewport.addEventListener('touchcancel',touchEnd,{passive:true});window.addEventListener('resize',resize,{passive:true});window.addEventListener('pagehide',persist)
 }catch(err){if(!disposed){status.textContent='Unable to open PDF: '+(err.message??err);status.setAttribute('role','alert')}}
 return cleanup;
}
