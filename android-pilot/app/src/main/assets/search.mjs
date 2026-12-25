// Universal search across all seven courses (offline; built lazily from bundled course data).
// The header search icon morphs into the search surface via a shared View Transition.
import {haptic,reducedMotion} from './fluid.mjs';
let index=null,ctx=null,panel=null,input=null,results=null,scope='all',kind='all';
const KINDS=[['all','All'],['chapter','Chapters'],['topic','Topics'],['formula','Formulas'],['tutorial','Tutorials'],['practice','Practice'],['bookmark','Bookmarks']];
const norm=s=>String(s??'').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'');
function build(){const out=[];const {courses}=ctx;
 for(const c of courses){const code=c.code;
  if(c.notes){c.notes.manifest.chapters.forEach((ch,i)=>{out.push({kind:'chapter',code,title:'Chapter '+ch.number+' · '+ch.title,sub:ch.description,go:()=>ctx.openChapter(i,0)});
   (ch.sections??[]).forEach((s,j)=>out.push({kind:'topic',code,title:s.title,sub:'Chapter '+ch.number+' · '+ch.title,go:()=>ctx.openChapter(i,j)}))})}
  else (c.chapters??[]).forEach((ch,i)=>{out.push({kind:'chapter',code,title:'Chapter '+(i+1)+' · '+ch.title,go:()=>ctx.openChapter(i,0)});
   (c.sections?.[i]??[]).forEach((s,j)=>out.push({kind:'topic',code,title:Array.isArray(s)?s[1]:s.title??String(s),sub:'Chapter '+(i+1)+' · '+ch.title,go:()=>ctx.openChapter(i,j)}))});
  (c.chapters??[]).forEach((ch,i)=>(ch.formulas??[]).forEach(f=>out.push({kind:'formula',code,title:f.name??f.variables??'Formula',tex:f.tex,sub:(ch.title??'')+(f.units?' · '+f.units:''),go:()=>ctx.navigate('Formulas')})));
  (c.exercises??[]).flat().filter(Boolean).forEach((q,n)=>{const tut=/tutorial/i.test(q.type??'');const text=String(q.displayQuestion??q.question??'').replace(/\$+[^$]*\$+/g,' … ').replace(/\s+/g,' ').slice(0,140);
   out.push({kind:tut?'tutorial':'practice',code,title:text||(q.type+' '+(n+1)),sub:[q.type,q.difficulty,q.marks?q.marks+' marks':''].filter(Boolean).join(' · '),go:()=>ctx.navigate(tut?'Tutorials':'PracticeProblems')})});
  // Bookmarks saved by the reader (both Notes generations).
  for(const k of ['notes2:bookmarks','reading:bookmarks']){let v=[];try{v=JSON.parse(localStorage.getItem(code.toLowerCase()+':'+k))??[]}catch{}
   for(const b of v){const i=typeof b==='number'?b:(b?.chapter??b?.i??null);if(i==null)continue;const list=k.startsWith('notes2')&&c.notes?c.notes.manifest.chapters:c.chapters;const ch=list?.[i];if(!ch)continue;
    out.push({kind:'bookmark',code,title:(ch.number?'Chapter '+ch.number:'Chapter '+(i+1))+' · '+ch.title,sub:'Bookmarked',go:()=>ctx.openChapter(i,b?.section??0)})}}
 }
 for(const r of out)r.key=norm(r.code+' '+r.title+' '+(r.sub??'')+' '+(r.tex??''));return out}
function hl(text,q){const t=String(text??'');if(!q)return document.createTextNode(t);const i=norm(t).indexOf(q);const f=document.createDocumentFragment();if(i<0){f.append(t);return f}
 const m=document.createElement('mark');m.textContent=t.slice(i,i+q.length);f.append(t.slice(0,i),m,t.slice(i+q.length));return f}
function draw(){const q=norm(input.value.trim());results.replaceChildren();const cur=ctx.current().code;
 let hits=index.filter(r=>(kind==='all'||r.kind===kind)&&(scope==='all'||r.code===cur));
 if(q){const words=q.split(/\s+/);hits=hits.filter(r=>words.every(w=>r.key.includes(w)));hits.sort((a,b)=>(norm(b.title).startsWith(q)-norm(a.title).startsWith(q))||((b.code===cur)-(a.code===cur)))}
 else if(kind==='all'){hits=hits.filter(r=>r.code===cur&&(r.kind==='chapter'||r.kind==='bookmark'))}
 if(!hits.length){const p=document.createElement('p');p.className='ps-empty';p.textContent=q?'No matches in '+(scope==='all'?'all seven courses':cur)+'.':'Type to search chapters, topics, formulas, tutorials and bookmarks.';results.append(p);return}
 let group=null;for(const r of hits.slice(0,120)){const g=r.kind;if(g!==group){group=g;const h=document.createElement('div');h.className='ps-group';h.textContent=KINDS.find(k=>k[0]===g)[1];results.append(h)}
  const b=document.createElement('button');b.type='button';b.className='ps-hit';const sm=document.createElement('small');sm.textContent=r.code;const sp=document.createElement('span');sp.append(hl(r.title,q));
  if(r.tex&&globalThis.katex){const m=document.createElement('em');try{katex.render(r.tex,m,{throwOnError:false})}catch{m.textContent=r.tex}sp.append(m)}else if(r.sub){const m=document.createElement('em');m.append(hl(r.sub.slice(0,120),q));sp.append(m)}
  b.append(sm,sp);b.onclick=()=>{haptic('tick');close(false);ctx.open(r.code,r.go)};results.append(b)}}
function chips(){const c=document.createElement('div');c.className='ps-chips';c.setAttribute('role','toolbar');c.setAttribute('aria-label','Search filters');
 const sc=document.createElement('button');sc.type='button';const setSc=()=>{sc.textContent=scope==='all'?'All courses':'This course';sc.setAttribute('aria-pressed','true')};setSc();sc.onclick=()=>{scope=scope==='all'?'course':'all';setSc();haptic('tick');draw()};c.append(sc);
 for(const [k,l] of KINDS){const b=document.createElement('button');b.type='button';b.textContent=l;b.setAttribute('aria-pressed',String(k===kind));b.onclick=()=>{kind=k;c.querySelectorAll('button[data-k]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.k===k)));haptic('tick');draw()};b.dataset.k=k;c.append(b)}return c}
function ensurePanel(){if(panel)return;panel=document.createElement('div');panel.className='ps';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Search Academic Hub');
 const bar=document.createElement('div');bar.className='ps-bar';const back=document.createElement('button');back.type='button';back.textContent='‹';back.setAttribute('aria-label','Close search');back.onclick=()=>close();
 input=document.createElement('input');input.type='search';input.placeholder='Search all courses';input.setAttribute('aria-label','Search all courses');input.setAttribute('enterkeyhint','search');input.autocomplete='off';
 let t;input.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(draw,90)});input.addEventListener('keydown',e=>{if(e.key==='Enter')results.querySelector('.ps-hit')?.click()});
 const clr=document.createElement('button');clr.type='button';clr.textContent='×';clr.setAttribute('aria-label','Clear search');clr.onclick=()=>{input.value='';input.focus();draw()};
 bar.append(back,input,clr);results=document.createElement('div');results.className='ps-results';
 panel.append(bar,chips(),results);panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close()}});document.body.append(panel);
 // Keyboard-aware: keep the results list above the on-screen keyboard (visualViewport tracks the IME).
 const vv=globalThis.visualViewport;if(vv)vv.addEventListener('resize',()=>{if(!panel.hidden)panel.style.height=vv.height+'px'})}
function swap(fn,btn){if(reducedMotion()||!document.startViewTransition){fn();return}if(btn)btn.style.viewTransitionName='search';const t=document.startViewTransition(()=>{if(btn)btn.style.viewTransitionName='';fn()});t.finished.finally(()=>{if(btn)btn.style.viewTransitionName=''})}
export function openSearch(){ensurePanel();index??=build();const btn=document.querySelector('#hub-search-open');
 swap(()=>{panel.hidden=false;document.documentElement.style.overflow='hidden';draw()},btn);setTimeout(()=>input.focus(),reducedMotion()?0:60);haptic('tick')}
function close(animate=true){if(!panel||panel.hidden)return false;const btn=document.querySelector('#hub-search-open');
 const fn=()=>{panel.hidden=true;panel.style.height='';document.documentElement.style.overflow='';if(btn)btn.style.viewTransitionName='search'};
 if(animate)swap(fn,null);else fn();setTimeout(()=>{if(btn)btn.style.viewTransitionName=''},450);return true}
export function installSearch(c){ctx=c;globalThis.__academicCloseSearch=()=>close();const b=document.querySelector('#hub-search-open');if(b)b.onclick=openSearch;
 // Bookmarks may change during a session: rebuild lazily on the next open.
 document.addEventListener('academic:navigated',()=>{if(!panel||panel.hidden)index=null})}
