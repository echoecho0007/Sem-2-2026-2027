// Fluid Experience System — one motion architecture for the whole app.
// Exposes: haptic, reducedMotion, pageTransition, rememberScroll/restoreScroll, animateNumber,
// installFluid (collapsing header, predictive-back bridge, diagram viewer, drawer/sheet exits).
const mq=globalThis.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false,addEventListener(){}};
export const reducedMotion=()=>mq.matches||document.documentElement.classList.contains('reduce-motion');

// Restrained haptics. Native bridge uses View.performHapticFeedback, which honours the system setting.
export function haptic(kind='tick'){try{globalThis.AcademicHaptics?.perform(kind)}catch{}}

// ---- Navigation depth → direction ----
const DEPTH={Home:0,Attendance:1,Settings:1,Course:1,Notes:2,Tutorials:2,Practice:2,PracticeProblems:2,Formulas:2,Revision:2,Materials:2,Visuals:2,Analysis:2,Chapter:3};
export const depthOf=p=>DEPTH[p]??2;
let running=null,fallbackTimer=0;
// Native View Transitions capture the visible root only; never capture a
// chapter-sized main. Shared hero names are owned by one navigation and cleaned
// on interruption as well as completion.
export async function pageTransition(dir,fn,{shared=null}={}){
 const root=document.documentElement,main=document.querySelector('main');
 if(running){const old=running;running=null;old.clean();try{old.t.skipTransition()}catch{}}
 clearTimeout(fallbackTimer);main?.classList.remove('enter-forward','enter-back','back-gesture','back-release');
 main?.style.removeProperty('--bp');
 if(reducedMotion()||dir==='none'||(navigator.webdriver&&!globalThis.__forceVT)){await fn();return}
 if(!document.startViewTransition){await fn();if(main&&dir!=='lateral'){main.classList.add(dir==='back'?'enter-back':'enter-forward');fallbackTimer=setTimeout(()=>main.classList.remove('enter-forward','enter-back'),250)}return}
 const source=shared?.source?.isConnected?shared.source:null;
 root.dataset.nav=source?'shared':dir;
 if(source)source.style.viewTransitionName='course-hero';
 let target=null,record;
 const t=document.startViewTransition(async()=>{if(running===record&&source)source.style.viewTransitionName='';await fn();
  if(running===record&&source){target=main?.querySelector(shared.target);if(target)target.style.viewTransitionName='course-hero'}});
 record={t,clean(){if(source)source.style.viewTransitionName='';if(target)target.style.viewTransitionName='';if(running===record||!running)delete root.dataset.nav}};
 running=record;window.__lastVT=t;
 const finish=()=>{if(running===record){record.clean();running=null}};
 t.ready.catch(()=>{});t.finished.then(finish,finish);
 try{await t.updateCallbackDone}catch{}
}
// ---- Visual continuity: per-destination scroll memory ----
const scrolls=new Map();
export function rememberScroll(key){scrolls.delete(key);scrolls.set(key,window.scrollY);if(scrolls.size>100)scrolls.delete(scrolls.keys().next().value)}
export function restoreScroll(key,fallback=0){const y=scrolls.get(key);window.scrollTo(0,y??fallback);return y!=null}

// ---- Fluid numerical updates: interpolates display text; the final (confirmed) value is set exactly. ----
const lastShown=new Map();
export function animateNumber(el,to,{decimals=1,suffix='',key=null,from=null}={}){
 if(!el||to==null||!Number.isFinite(to))return;
 const k=key??el.dataset.countKey;const start=from??(k&&lastShown.has(k)?lastShown.get(k):0);
 if(k)lastShown.set(k,to);
 const final=to.toFixed(decimals)+suffix;
 if(reducedMotion()||start===to){el.textContent=final;return}
 el.setAttribute('aria-live','off');const t0=performance.now(),dur=520;
 const step=now=>{if(!el.isConnected)return;const p=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-p,3);
  el.textContent=p<1?(start+(to-start)*e).toFixed(decimals)+suffix:final;if(p<1)requestAnimationFrame(step)};
 requestAnimationFrame(step);
}
// Progress fills: start from the previous width so updates animate, never jump.
export function animateWidth(el,pct,key){if(!el)return;const prev=key&&lastShown.has('w:'+key)?lastShown.get('w:'+key):0;if(key)lastShown.set('w:'+key,pct);
 el.style.width=prev+'%';if(reducedMotion()){el.style.width=pct+'%';return}requestAnimationFrame(()=>requestAnimationFrame(()=>{el.style.width=pct+'%'}))}

// ---- Intelligent collapsing header ----
function installCollapsingHeader(){const h=document.querySelector('body>header');if(!h)return;const setH=()=>document.documentElement.style.setProperty('--hdr-h',h.offsetHeight+'px');setH();new ResizeObserver(setH).observe(h);let last=scrollY,acc=0,ticking=false;
 const update=()=>{ticking=false;const y=scrollY,dy=y-last;last=y;
  if(document.querySelector('dialog[open], .ps:not([hidden])')){h.classList.remove('is-collapsed');return}
  if(y<80){h.classList.remove('is-collapsed');acc=0;return}
  acc=(Math.sign(dy)===Math.sign(acc)?acc:0)+dy;
  if(acc>24)h.classList.add('is-collapsed');else if(acc<-16)h.classList.remove('is-collapsed')};
 addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});
 // Navigation always restores the header.
 document.addEventListener('academic:navigated',()=>{h.classList.remove('is-collapsed');last=scrollY;acc=0});}

// ---- Predictive back bridge (Android 14+: progress events from OnBackAnimationCallback) ----
function installPredictiveBack(){
 let lastReport=null,reportPending=false,gesture=0,cancelTimer=0;
 const report=()=>{reportPending=false;const page=document.querySelector('main')?.dataset.page;const open=!!document.querySelector('dialog[open], .ps:not([hidden]), .dv');
  const on=Boolean(open||(page&&page!=='Home'));if(on===lastReport)return;lastReport=on;try{globalThis.AcademicNav?.setBackEnabled(on)}catch{}};
 const queueReport=()=>{if(!reportPending){reportPending=true;queueMicrotask(report)}};
 globalThis.__academicSyncBack=report;
 // Only relevant overlay/route mutations need a native bridge notification.
 const relevant=n=>n.nodeType===1&&(n.matches('dialog,.ps,.dv,main')||!!n.querySelector('dialog,.ps,.dv'));
 new MutationObserver(records=>{if(records.some(r=>r.type==='attributes'?(r.target.matches('dialog,.ps,main')):[...r.addedNodes,...r.removedNodes].some(relevant)))queueReport()}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open','hidden','data-page']});
 document.addEventListener('academic:navigated',report);report();
 globalThis.__academicBackGesture=(phase,progress,edge)=>{const m=document.querySelector('main');if(!m)return;
  if(document.querySelector('dialog[open], .ps:not([hidden]), .dv')||reducedMotion()){m.classList.remove('back-gesture','back-release');return}
  if(phase==='start'){gesture++;clearTimeout(cancelTimer);m.classList.remove('back-release');m.classList.add('back-gesture');m.style.setProperty('--be',edge===1?-1:1);m.style.setProperty('--bp',0)}
  else if(phase==='progress'){m.classList.add('back-gesture');m.style.setProperty('--bp',Math.max(0,Math.min(1,progress)))}
  else if(phase==='cancel'){const token=++gesture;clearTimeout(cancelTimer);m.classList.add('back-release');m.style.setProperty('--bp',0);cancelTimer=setTimeout(()=>{if(token===gesture)m.classList.remove('back-gesture','back-release')},250)}
  else if(phase==='commit'){gesture++;clearTimeout(cancelTimer);m.classList.remove('back-gesture','back-release');m.style.removeProperty('--bp')}};
}
// ---- Exit animations for dialogs (drawer + sheets): close after the exit animation, interruptible ----
export function animatedClose(d,cls='is-closing',ms=210){if(!d?.open)return;if(reducedMotion()){d.close();return}
 if(d.classList.contains(cls))return;d.inert=true;d.classList.add(cls);setTimeout(()=>{d.classList.remove(cls);d.inert=false;if(d.open)d.close()},ms)}

// ---- Diagram viewer: shared expansion, pinch-zoom, pan, double-tap, dismiss; reading position preserved ----
const FIG='.notes-figure-svg, .notes-diagram-svg, .notes-visual img, .book-figure svg, .book-figure img';
let nextViewer=0;
function cloneDiagram(source){
 const copy=source.cloneNode(true),ids=new Map(),prefix='expanded-'+(++nextViewer)+'-';
 const elements=[copy,...copy.querySelectorAll('*')];
 for(const node of elements)if(node.id){
  const old=node.id;node.id=prefix+old;ids.set(old,node.id);
 }
 const urls=text=>text.replace(/url\(#([^)]+)\)/g,(match,id)=>ids.has(id)?'url(#'+ids.get(id)+')':match);
 for(const node of elements){
  for(const attr of node.attributes){
   if(attr.name==='aria-labelledby'||attr.name==='aria-describedby'){
    attr.value=attr.value.split(/\s+/).map(id=>ids.get(id)??id).join(' ');
   }else if(attr.localName==='href'&&ids.has(attr.value.slice(1))&&attr.value.startsWith('#')){
    attr.value='#'+ids.get(attr.value.slice(1));
   }else if(attr.value.includes('url(#'))attr.value=urls(attr.value);
  }
  if(node.localName==='style')node.textContent=urls(node.textContent);
 }
 return copy;
}

export function openViewer(src){
 const scroll=scrollY,previousFocus=document.activeElement,previousBack=globalThis.__academicCloseViewer;
 const dv=document.createElement('dialog');dv.className='dv';dv.setAttribute('aria-label','Expanded diagram');
 const stage=document.createElement('div');stage.className='dv-stage';stage.append(cloneDiagram(src));
 const close=document.createElement('button');close.type='button';close.className='dv-close';
 close.textContent='×';close.setAttribute('aria-label','Close diagram');
 const hint=document.createElement('div');hint.className='dv-hint';hint.textContent='Pinch or double-tap to zoom · drag to pan';
 dv.append(stage,close,hint);document.body.append(dv);dv.showModal();haptic('tick');
 let zoom=1,x=0,y=0,dismissOffset=0,lastTap=null,pinch=null,closing=false;
 const pointers=new Map();
 const bounds=()=>[dv.clientWidth,dv.clientHeight];
 function place(){
  const [vw,vh]=bounds(),w=stage.offsetWidth*zoom,h=stage.offsetHeight*zoom;
  x=w<=vw?(vw-w)/2:Math.max(vw-w,Math.min(0,x));
  y=h<=vh?(vh-h)/2:Math.max(vh-h,Math.min(0,y));
  stage.style.transform='translate('+x+'px,'+(y+dismissOffset)+'px) scale('+zoom+')';
  stage.style.opacity=String(Math.max(.45,1-Math.abs(dismissOffset)/400));
 }
 function zoomAt(scale,px,py){
  const next=Math.min(6,Math.max(1,scale));
  x=px-(px-x)*next/zoom;y=py-(py-y)*next/zoom;zoom=next;
  place();
 }
 function pair(){
  const [a,b]=[...pointers.values()];
  return {distance:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)),x:(a.x+b.x)/2,y:(a.y+b.y)/2};
 }
 dv.addEventListener('pointerdown',event=>{
  if(event.target===close||pointers.size>=2)return;
  dv.setPointerCapture(event.pointerId);
  pointers.set(event.pointerId,{x:event.clientX,y:event.clientY,startX:event.clientX,startY:event.clientY,moved:false});
  if(pointers.size===2){pinch=pair();dismissOffset=0;for(const p of pointers.values())p.moved=true;}
 });
 dv.addEventListener('pointermove',event=>{
  const p=pointers.get(event.pointerId);if(!p)return;
  const dx=event.clientX-p.x,dy=event.clientY-p.y;
  p.x=event.clientX;p.y=event.clientY;p.moved ||= Math.hypot(p.x-p.startX,p.y-p.startY)>7;
  if(pointers.size===2){
   const next=pair();
   x+=next.x-pinch.x;y+=next.y-pinch.y;
   zoomAt(zoom*next.distance/pinch.distance,next.x,next.y);pinch=next;
  }else if(zoom>1){x+=dx;y+=dy;place();}
  else if(p.moved){dismissOffset=p.y-p.startY;place();}
 });
 function release(event){
  const p=pointers.get(event.pointerId);if(!p)return;
  pointers.delete(event.pointerId);pinch=null;
  if(pointers.size){const remaining=pointers.values().next().value;remaining.startX=remaining.x;remaining.startY=remaining.y;return;}
  if(event.type==='pointerup'){
   if(zoom===1&&Math.abs(dismissOffset)>115){done();return;}
   const now=performance.now();
   if(!p.moved&&lastTap&&now-lastTap.at<300&&Math.hypot(p.x-lastTap.x,p.y-lastTap.y)<36){
    zoomAt(zoom>1?1:2.5,p.x,p.y);lastTap=null;
   }else lastTap=p.moved?null:{x:p.x,y:p.y,at:now};
  }else lastTap=null;
  dismissOffset=0;place();
 }
 dv.addEventListener('pointerup',release);
 dv.addEventListener('pointercancel',release);
 dv.addEventListener('keydown',event=>{
  if(!['+','=','-','0'].includes(event.key))return;
  event.preventDefault();const [w,h]=bounds();
  zoomAt(event.key==='0'?1:event.key==='-'?zoom/1.3:zoom*1.3,w/2,h/2);
 });
 const ro=new ResizeObserver(place);ro.observe(dv);ro.observe(stage);place();
 function done(){
  if(closing)return true;
  closing=true;ro.disconnect();dv.classList.add('is-closing');
  setTimeout(()=>{
   dv.close();dv.remove();
   if(globalThis.__academicCloseViewer===done)globalThis.__academicCloseViewer=previousBack;
   if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true});
   window.scrollTo(0,scroll);globalThis.__academicSyncBack?.();
  },reducedMotion()?0:180);
  return true;
 }
 close.onclick=done;dv.addEventListener('cancel',event=>{event.preventDefault();done();});
 close.focus({preventScroll:true});globalThis.__academicCloseViewer=done;
}
function installViewer(){document.addEventListener('click',e=>{const f=e.target.closest?.(FIG);if(!f||!f.closest('main')||f.closest('.notes-tool,.book-lab,.visualization,button,a'))return;
 const target=f.matches('svg,img')?f:(f.querySelector('svg,img')??f);openViewer(target)});}

// ---- Contextual floating actions: only in a Notes chapter, only while scrolling up (never permanent). ----
// Both actions delegate to controls that already exist in the reader (section menu, topic bookmark).
function installContextualActions(){const bar=document.createElement('div');bar.className='cfab is-hidden';bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','Chapter actions');
 const mk=(label,path,fn)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',label);b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg><span></span>';b.lastChild.textContent=label;b.onclick=()=>{haptic('tick');fn()};bar.append(b);return b};
 const topic=()=>{const ts=[...document.querySelectorAll('main .studio-topic')];let cur=ts[0];for(const t of ts){if(t.getBoundingClientRect().top<=innerHeight*.3)cur=t;else break}return cur};
 mk('Sections','M4 6h16M4 12h16M4 18h10',()=>document.querySelector('main [aria-label="Choose Current section"]')?.click());
 const bm=mk('Bookmark','M6 3h12v18l-6-4-6 4z',()=>{markBtn(topic())?.click();setTimeout(sync,60)});
 // Short Notes have no topic bookmarks, so the floating bookmark action only exists where a topic offers one.
 bm.hidden=true;
 const markBtn=t=>t&&[...t.querySelectorAll('button')].find(b=>/^(Bookmark topic|Remove bookmark)$/.test((b.getAttribute('aria-label')||b.textContent).trim()));
 const sync=()=>{const m=markBtn(topic());bm.hidden=!m;const b=m&&/^Remove/.test((m.getAttribute('aria-label')||m.textContent).trim());bm.lastChild.textContent=b?'Bookmarked':'Bookmark';bm.setAttribute('aria-pressed',String(!!b))};
 document.body.append(bar);let last=scrollY,acc=0,t=0;const reading=()=>document.querySelector('main')?.dataset.page==='Notes'&&document.querySelector('main .studio-topic')&&document.querySelector('main [aria-label="Choose Current section"]');
 const hide=()=>bar.classList.add('is-hidden');
 addEventListener('scroll',()=>{const y=scrollY,dy=y-last;last=y;if(!reading()||y<500||document.querySelector('dialog[open]')){hide();return}acc=(Math.sign(dy)===Math.sign(acc)?acc:0)+dy;if(acc<-40){bar.classList.remove('is-hidden');sync();clearTimeout(t);t=setTimeout(hide,3500)}else if(acc>24)hide()},{passive:true});
 document.addEventListener('academic:navigated',hide)}
export function installFluid(){if(globalThis.__fluidInstalled)return;globalThis.__fluidInstalled=true;
 mq.addEventListener?.('change',()=>{});installCollapsingHeader();installPredictiveBack();installViewer();installContextualActions();
 // Haptic feedback for meaningful toggles/selections (not ordinary scrolling or reading).
 document.addEventListener('change',e=>{if(e.target.matches?.('input[type=checkbox],input[type=radio]'))haptic('toggle')},true);
}
