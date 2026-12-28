// Shared native-free in-app selection, calendar, time, and confirmation surfaces.
// Native form elements retain values and events for existing data logic and automation.
import {magneticCarousel} from './magnetic-carousel.mjs';import {haptic,reducedMotion} from './fluid.mjs';
const names={AML2050:'Applied Mathematics for Engineers',AML2060:'Experimental Methods',AML2070:'Biomechanics',AML2080:'Heat Transfer',AMP2090:'Experiments in Solid and Fluid Mechanics',ELL1000:'Introduction to Electrical Engineering',PYL1002:'Waves and Oscillations'};
const accents={AML2050:'#b7a5ff',AML2060:'#65e0cb',AML2070:'#b7a5ff',AML2080:'#ffad68',AMP2090:'#64d9fa',ELL1000:'#72dcff',PYL1002:'#e8a3f9',all:'#8cb9ff'};
const approved=new Set(['AML2070','AML2080','AMP2090','ELL1000','PYL1002']);
const el=(tag,cls,parent,text)=>{let n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;if(parent)parent.append(n);return n};
const btn=(parent,text,cls,fn)=>{let n=el('button',cls,parent,text);n.type='button';n.onclick=fn;return n};
let current=null,installed=false;
function sheet(title,kicker='ACADEMIC HUB',trigger=null){
 if(current)current.finish(null);
 const d=el('dialog','hub-sheet',document.body);d.setAttribute('aria-label',title);
 const content=el('div','hub-sheet-content',d);el('div','hub-sheet-grip',content);
 const head=el('div','hub-sheet-head',content),copy=el('div','hub-sheet-heading',head);
 el('small','hub-sheet-kicker',copy,kicker);el('h2','',copy,title);
 let resolve;const promise=new Promise(r=>resolve=r);
 const state={d,content,promise,finish(value){if(current!==state)return;current=null;if(reducedMotion()){d.close();d.remove()}else{d.removeAttribute('aria-label');d.inert=true;d.setAttribute('aria-hidden','true');d.classList.add('is-closing');setTimeout(()=>{d.close();d.remove()},190)}if(trigger?.isConnected){trigger.setAttribute('aria-expanded','false');trigger.focus({preventScroll:true})}resolve(value)}};
 btn(head,'×','hub-sheet-close',()=>state.finish(null)).setAttribute('aria-label','Close dialog');
 d.addEventListener('cancel',e=>{e.preventDefault();state.finish(null)});
 d.addEventListener('click',e=>{if(e.target!==d)return;let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)state.finish(null)});
 current=state;trigger?.setAttribute('aria-expanded','true');d.showModal();dragDismiss(d,content,()=>state.finish(null));return state;
}
export function closeHubDialog(){if(!current)return false;current.finish(null);return true}
function commit(n,v){if(!n.isConnected)return;haptic('tick');n.value=v;n.dispatchEvent(new Event('input',{bubbles:true}));n.dispatchEvent(new Event('change',{bubbles:true}));if(n.isConnected)refreshControls(n.closest('main')??document)}
function titleFor(n){let label=n.getAttribute('aria-label');if(label)return label;const l=n.labels?.[0];if(l){const c=l.cloneNode(true);c.querySelectorAll('select,input,textarea,button,.hub-control').forEach(x=>x.remove());label=c.textContent.trim()}return label||n.getAttribute('placeholder')||(n.tagName==='SELECT'?'Select an option':n.type==='date'?'Choose date':n.type==='time'?'Choose time':'Choose file')}
const pad=n=>String(n).padStart(2,'0');
const formatDate=v=>v?new Date(v+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}):'Choose date';
function labelValue(n){if(n.tagName==='SELECT')return n.selectedOptions[0]?.textContent||'Choose option';if(n.type==='date')return formatDate(n.value);if(n.type==='file')return n.files?.[0]?.name||'Choose a local file';return n.value||'Choose time'}
function sync(n){let b=n.parentElement?.querySelector(':scope > .hub-control-trigger');if(!b)return;let txt=b.querySelector('.hub-control-value'),v=labelValue(n);if(txt.textContent!==v)txt.textContent=v;if(b.disabled!==n.disabled)b.disabled=n.disabled;if(b.getAttribute('aria-disabled')!==String(n.disabled))b.setAttribute('aria-disabled',String(n.disabled));if(b.getAttribute('aria-description')!==v)b.setAttribute('aria-description',v)}
export function refreshControls(root=document){if(root.matches?.('[data-hub-control]'))sync(root);root.querySelectorAll('[data-hub-control]').forEach(sync)}
function selectSheet(n,trigger,title){let s=sheet(title,'SELECT / WORKSPACE',trigger);
 const list=el('div','hub-option-list',s.content);list.setAttribute('role','listbox');list.setAttribute('aria-label',title);
 let entries=[...n.options];if(entries.length>=9){let q=el('input','hub-option-search',s.content);q.type='search';q.placeholder='Find an option';q.setAttribute('aria-label','Find an option');s.content.insertBefore(q,list);q.oninput=()=>draw(q.value)}
 function draw(query=''){list.replaceChildren();let visible=entries.filter(o=>(o.textContent+' '+(names[o.value]||'')).toLowerCase().includes(query.toLowerCase()));for(const [oi,o] of visible.entries()){let code=o.value,selected=o.selected,b=btn(list,'','hub-option',()=>{s.finish(code);commit(n,code)});b.setAttribute('role','option');b.setAttribute('aria-selected',String(selected));b.disabled=o.disabled;el('span','hub-option-num',b,String(oi+1).padStart(2,'0'));let thumb=el('span','hub-option-thumb',b);thumb.style.setProperty('--option-accent',accents[code]||'var(--accent)');if(approved.has(code)){let img=el('img','',thumb);img.src='artwork/'+code+'.svg';img.alt=''}else if(code==='all')thumb.textContent='▦';else thumb.remove();let text=el('span','hub-option-text',b);el('strong','',text,names[code]?code:o.textContent);if(names[code]||code==='all')el('small','',text,names[code]||'Combined attendance and course overview');el('span','hub-option-check',b,selected?'✓':'');}if(!visible.length)el('p','hub-option-empty',list,'No matching options.')}
 list.addEventListener('keydown',ev=>{if(!['ArrowDown','ArrowUp','Home','End'].includes(ev.key))return;ev.preventDefault();const opts=[...list.querySelectorAll('button:not(:disabled)')];if(!opts.length)return;let i=opts.indexOf(document.activeElement);let next=ev.key==='Home'?0:ev.key==='End'?opts.length-1:Math.max(0,Math.min(opts.length-1,i+(ev.key==='ArrowDown'?1:-1)));opts[next].focus()});draw();
}
function dateSheet(n,trigger,title){const s=sheet(title,'CALENDAR / SELECT DATE',trigger);let selected=n.value||new Date().toISOString().slice(0,10),month=new Date(selected.slice(0,7)+'-01T00:00:00Z');if(!Number.isFinite(+month))month=new Date();
 const bar=el('div','hub-month-nav',s.content);const prev=btn(bar,'‹','hub-month-step',()=>move(-1));prev.setAttribute('aria-label','Previous month');const caption=el('strong','',bar);const next=btn(bar,'›','hub-month-step',()=>move(1));next.setAttribute('aria-label','Next month');const grid=el('div','hub-date-grid',s.content);
 function move(k){month=new Date(Date.UTC(month.getUTCFullYear(),month.getUTCMonth()+k,1));draw()}
 function draw(){grid.replaceChildren();const y=month.getUTCFullYear(),m=month.getUTCMonth();caption.textContent=month.toLocaleDateString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'});for(const day of ['M','T','W','T','F','S','S'])el('span','hub-weekday',grid,day);let offset=(new Date(Date.UTC(y,m,1)).getUTCDay()+6)%7;for(let i=0;i<offset;i++)el('span','',grid);let last=new Date(Date.UTC(y,m+1,0)).getUTCDate();for(let day=1;day<=last;day++){let date=y+'-'+pad(m+1)+'-'+pad(day),b=btn(grid,String(day),'hub-date-cell',()=>{selected=date;draw()});b.setAttribute('aria-label',date);b.setAttribute('aria-pressed',String(date===selected));b.disabled=Boolean(n.min&&date<n.min||n.max&&date>n.max)}}
 const footer=el('div','hub-sheet-actions',s.content);btn(footer,'Cancel','hub-secondary',()=>s.finish(null));btn(footer,'Apply date','hub-primary',()=>{if(n.min&&selected<n.min||n.max&&selected>n.max)return;s.finish(selected);commit(n,selected)});draw();
}
// Scrollable, snapping wheel time picker (24-hour, as used by the timetable data model).
export function wheelColumn(parent,label,count,selected,format=pad){
 const ITEM=44;const box=el('div','hub-wheel',parent);el('small','hub-wheel-label',box,label);
 const view=el('div','hub-wheel-view',box);view.tabIndex=0;view.setAttribute('role','listbox');view.setAttribute('aria-label',label);
 const items=[];for(let i=0;i<count;i++){const it=el('div','hub-wheel-item',view,format(i));it.setAttribute('role','option');it.dataset.value=String(i);it.onclick=()=>set(i,true);items.push(it)}
 let value=selected,raf=0,settle=0;
 function mark(){for(const [i,it] of items.entries()){it.classList.toggle('is-selected',i===value);it.setAttribute('aria-selected',String(i===value));const d=Math.abs(i-value);it.style.opacity=String(d===0?1:d===1?0.55:d===2?0.28:0.14)}}
 function set(i,smooth){value=Math.max(0,Math.min(count-1,i));view.scrollTo({top:value*ITEM,behavior:smooth?'smooth':'auto'});mark()}
 view.addEventListener('scroll',()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const i=Math.round(view.scrollTop/ITEM);if(i!==value){value=Math.max(0,Math.min(count-1,i));mark()}});clearTimeout(settle);settle=setTimeout(()=>{if(Math.abs(view.scrollTop-value*ITEM)>1)view.scrollTo({top:value*ITEM,behavior:'smooth'})},140)},{passive:true});
 view.addEventListener('keydown',ev=>{if(ev.key==='ArrowDown'){set(value+1,true);ev.preventDefault()}if(ev.key==='ArrowUp'){set(value-1,true);ev.preventDefault()}});
 requestAnimationFrame(()=>set(value,false));mark();
 return {get value(){return value},set};
}
function timeSheet(n,trigger,title){const s=sheet(title,'TIMETABLE · 24-HOUR CLOCK',trigger);let [h,m]=(n.value||'09:00').split(':').map(Number);if(!Number.isFinite(h))h=9;if(!Number.isFinite(m))m=0;
 const clocks=el('div','hub-wheel-grid',s.content);const hours=wheelColumn(clocks,'Hour',24,h);el('span','hub-wheel-colon',clocks,':');const mins=wheelColumn(clocks,'Minute',60,m);
 el('div','hub-wheel-band',clocks).setAttribute('aria-hidden','true');
 const f=el('div','hub-sheet-actions',s.content);btn(f,'Cancel','hub-secondary',()=>s.finish(null));btn(f,'Apply time','hub-primary',()=>{const v=pad(hours.value)+':'+pad(mins.value);s.finish(v);commit(n,v)});
}
function enhance(n){if(n.dataset.hubControl||n.multiple||n.closest('.hub-sheet, [data-native-controls]'))return;if(n.tagName==='SELECT'&&n.closest('.notes-themed')&&n.getAttribute('aria-label')!=='Current section'&&n.options.length>1&&n.options.length<=40){magneticCarousel(n,el,commit);return}const title=titleFor(n);if(!n.hasAttribute('aria-label'))n.setAttribute('aria-label',title);n.dataset.hubControl='true';const wrap=el('span','hub-control',null);wrap.dataset.kind=n.tagName==='SELECT'?'select':n.type;n.before(wrap);wrap.append(n);n.tabIndex=-1;n.setAttribute('aria-hidden','true');
 const trigger=btn(wrap,'','hub-control-trigger',()=>{if(n.disabled)return;if(n.type==='file'){n.click();return}if(n.tagName==='SELECT')selectSheet(n,trigger,title);else if(n.type==='date')dateSheet(n,trigger,title);else timeSheet(n,trigger,title)});trigger.setAttribute('aria-label','Choose '+title);if(n.type!=='file'){trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-expanded','false')}
 el('span','hub-control-symbol',trigger,n.type==='date'?'▦':n.type==='time'?'◷':n.type==='file'?'↥':'◈');el('span','hub-control-value',trigger,labelValue(n));el('span','hub-control-chevron',trigger,n.type==='file'?'＋':'⌄');
 n.addEventListener('input',()=>sync(n));n.addEventListener('change',()=>sync(n));sync(n)
}
export function installControls(){if(installed)return;installed=true;
 const selector='select,input[type=date],input[type=time],input[type=file]';
 // Scan added subtrees only. Numerical text animations and lazy math/diagram
 // inserts must not cause repeated document-wide control initialization.
 const visit=(node,set)=>{if(node.nodeType!==1)return;if(node.matches(selector))set.add(node);node.querySelectorAll(selector).forEach(n=>set.add(n))};
 new MutationObserver(records=>{const controls=new Set();for(const r of records){if(r.type==='attributes'){if(r.target.matches(selector))controls.add(r.target);continue}
  const select=r.target.nodeType===1?r.target.closest('select'):null;if(select)controls.add(select);
  for(const n of r.addedNodes)visit(n,controls);
 }for(const n of controls)if(n.isConnected){enhance(n);sync(n)}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['disabled']});
 document.querySelectorAll(selector).forEach(enhance);refreshControls();
}
function message(title,message,kind,initial=''){let s=sheet(title,'ACADEMIC HUB / ACTION');el('p','hub-message',s.content,message);let input;if(kind==='prompt'){input=el('input','hub-message-input',s.content);input.value=initial;input.setAttribute('aria-label','New name');input.addEventListener('keydown',e=>{if(e.key==='Enter')s.finish(input.value)})}const f=el('div','hub-sheet-actions',s.content);if(kind!=='alert')btn(f,'Cancel','hub-secondary',()=>s.finish(null));btn(f,kind==='alert'?'OK':kind==='prompt'?'Save':'Confirm','hub-primary',()=>s.finish(kind==='prompt'?input.value:true));if(input)input.focus();return s.promise}
export const hubConfirm=async messageText=>Boolean(await message('Confirm action',String(messageText),'confirm'));
export const hubAlert=messageText=>message('Notice',String(messageText),'alert');
export const hubPrompt=(messageText,initial='')=>message('Edit details',String(messageText),'prompt',initial);

// Gesture-responsive sheet: the sheet follows the finger from its grip/header and settles with a spring
// or dismisses past a distance/velocity threshold. Content scrolling is untouched.
function dragDismiss(d,content,dismiss){let y0=null,t0=0,dy=0;const zone=e=>e.target.closest('.hub-sheet-grip,.hub-sheet-head')&&!e.target.closest('button');
 content.addEventListener('pointerdown',e=>{if(!zone(e))return;y0=e.clientY;t0=performance.now();dy=0;d.style.transition='none';content.setPointerCapture(e.pointerId)});
 content.addEventListener('pointermove',e=>{if(y0===null)return;dy=Math.max(0,e.clientY-y0);d.style.transform='translateY('+dy+'px)'});
 const end=()=>{if(y0===null)return;const v=dy/Math.max(1,performance.now()-t0);y0=null;d.style.transition='transform 260ms cubic-bezier(.2,.8,.2,1)';
  if(dy>110||v>.6){d.style.transform='translateY(100%)';setTimeout(dismiss,200)}else d.style.transform=''};
 content.addEventListener('pointerup',end);content.addEventListener('pointercancel',end)}
