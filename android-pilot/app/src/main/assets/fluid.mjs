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
function openViewer(src){const y=scrollY;const dv=document.createElement('div');dv.className='dv';dv.setAttribute('role','dialog');dv.setAttribute('aria-label','Expanded diagram');
 const stage=document.createElement('div');stage.className='dv-stage';const clone=src.cloneNode(true);clone.removeAttribute('id');clone.querySelectorAll('[id]').forEach(n=>{if(!n.closest('defs'))n.removeAttribute('id')});stage.append(clone);
 const close=document.createElement('button');close.className='dv-close';close.textContent='×';close.setAttribute('aria-label','Close diagram');
 const hint=document.createElement('div');hint.className='dv-hint';hint.textContent='Pinch or double-tap to zoom · drag to pan';
 dv.append(stage,close,hint);document.body.append(dv);haptic('tick');
 let s=1,x=0,y0=0;const vw=()=>innerWidth,vh=()=>innerHeight;
 const fit=()=>{const r=stage.getBoundingClientRect();const w=r.width/s,h=r.height/s;return{w,h}};
 const layout=()=>{const {w,h}=fit();const minx=Math.min(0,vw()-w*s),miny=Math.min(0,vh()-h*s);
  if(w*s<=vw())x=(vw()-w*s)/2;else x=Math.max(minx,Math.min(0,x));if(h*s<=vh())y0=(vh()-h*s)/2;else y0=Math.max(miny,Math.min(0,y0));
  stage.style.transform='translate('+x+'px,'+y0+'px) scale('+s+')'};
 stage.style.position='absolute';stage.style.left='0';stage.style.top='0';requestAnimationFrame(layout);
 const pts=new Map();let startD=0,startS=1,last=null,lastTap=0,moved=false;
 dv.addEventListener('pointerdown',e=>{if(e.target===close)return;dv.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=false;
  if(pts.size===2){const [a,b]=[...pts.values()];startD=Math.hypot(a.x-b.x,a.y-b.y);startS=s}last={x:e.clientX,y:e.clientY}});
 dv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pts.size===2){const [a,b]=[...pts.values()];const d=Math.hypot(a.x-b.x,a.y-b.y),cx=(a.x+b.x)/2,cy=(a.y+b.y)/2;const ns=Math.max(1,Math.min(6,startS*d/startD));
   x=cx-(cx-x)*ns/s;y0=cy-(cy-y0)*ns/s;s=ns;moved=true;layout()}
  else if(last){const dx=e.clientX-last.x,dy=e.clientY-last.y;if(Math.abs(dx)+Math.abs(dy)>2)moved=true;x+=dx;y0+=dy;last={x:e.clientX,y:e.clientY};
   if(s===1&&Math.abs(dy)>0){stage.style.opacity=String(Math.max(.4,1-Math.abs(y0-(vh()-fit().h)/2)/400))}layout()}});
 const up=e=>{pts.delete(e.pointerId);if(pts.size===1){last=[...pts.values()][0]}else last=null;
  if(!pts.size){if(s===1){const {h}=fit();const off=Math.abs(y0-(vh()-h)/2);stage.style.opacity='';if(off>120){done();return}}
   const now=performance.now();if(!moved&&now-lastTap<280){const ns=s>1?1:2.5;x=e.clientX-(e.clientX-x)*ns/s;y0=e.clientY-(e.clientY-y0)*ns/s;s=ns;stage.style.transition='transform 220ms cubic-bezier(.2,.8,.2,1)';layout();setTimeout(()=>stage.style.transition='',240)}
   lastTap=now;layout()}};
 dv.addEventListener('pointerup',up);dv.addEventListener('pointercancel',up);
 function done(){if(!dv.isConnected)return;dv.classList.add('is-closing');setTimeout(()=>{dv.remove();window.scrollTo(0,y);globalThis.__academicSyncBack?.()},reducedMotion()?0:180)}
 close.onclick=done;dv.addEventListener('keydown',e=>{if(e.key==='Escape')done()});close.focus({preventScroll:true});
 globalThis.__academicCloseViewer=()=>{if(!dv.isConnected)return false;done();return true};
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
 const markBtn=t=>t&&[...t.querySelectorAll('button')].find(b=>/^(Bookmark topic|Remove bookmark)$/.test((b.getAttribute('aria-label')||b.textContent).trim()));
 const sync=()=>{const m=markBtn(topic());const b=m&&/^Remove/.test((m.getAttribute('aria-label')||m.textContent).trim());bm.lastChild.textContent=b?'Bookmarked':'Bookmark';bm.setAttribute('aria-pressed',String(!!b))};
 document.body.append(bar);let last=scrollY,acc=0,t=0;const reading=()=>['Notes','Revision'].includes(document.querySelector('main')?.dataset.page)&&document.querySelector('main .studio-topic')&&document.querySelector('main [aria-label="Choose Current section"]');
 const hide=()=>bar.classList.add('is-hidden');
 addEventListener('scroll',()=>{const y=scrollY,dy=y-last;last=y;if(!reading()||y<500||document.querySelector('dialog[open]')){hide();return}acc=(Math.sign(dy)===Math.sign(acc)?acc:0)+dy;if(acc<-40){bar.classList.remove('is-hidden');sync();clearTimeout(t);t=setTimeout(hide,3500)}else if(acc>24)hide()},{passive:true});
 document.addEventListener('academic:navigated',hide)}
export function installFluid(){if(globalThis.__fluidInstalled)return;globalThis.__fluidInstalled=true;
 mq.addEventListener?.('change',()=>{});installCollapsingHeader();installPredictiveBack();installViewer();installContextualActions();
 // Haptic feedback for meaningful toggles/selections (not ordinary scrolling or reading).
 document.addEventListener('change',e=>{if(e.target.matches?.('input[type=checkbox],input[type=radio]'))haptic('toggle')},true);
}
