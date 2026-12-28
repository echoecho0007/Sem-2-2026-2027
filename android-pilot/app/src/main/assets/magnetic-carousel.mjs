// Magnetic Carousel — the Notes-only selection control.
// Native <select> stays in the DOM as the source of truth (value + change events unchanged).
// Native scroll-snap provides momentum and magnetic snapping; JS only maps distance → emphasis.
import {haptic,reducedMotion} from './fluid.mjs';
let uid=0;
export function magneticCarousel(n,el,commit){
 const wrap=el('span','hub-control mc',null);wrap.dataset.kind='carousel';n.before(wrap);wrap.append(n);
 n.dataset.hubControl='carousel';n.tabIndex=-1;n.setAttribute('aria-hidden','true');n.style.display='none';
 const id='mc'+(++uid),label=n.getAttribute('aria-label')||'Options';
 const prev=el('button','mc-step',wrap,'‹');prev.type='button';prev.setAttribute('aria-label','Previous: '+label);
 const track=el('div','mc-track',wrap);track.tabIndex=0;track.setAttribute('role','listbox');track.setAttribute('aria-label',label);track.setAttribute('aria-orientation','horizontal');
 const next=el('button','mc-step',wrap,'›');next.type='button';next.setAttribute('aria-label','Next: '+label);
 el('span','mc-focus',wrap).setAttribute('aria-hidden','true');
 const opts=[...n.options];const items=opts.map((o,i)=>{const b=el('button','mc-item',track,o.textContent);b.type='button';b.id=id+'-'+i;b.setAttribute('role','option');b.disabled=o.disabled;b.tabIndex=-1;b.onclick=()=>go(i);return b});
 let dots=null;if(opts.length>1&&opts.length<=12){dots=el('span','mc-dots',wrap);dots.setAttribute('aria-hidden','true');opts.forEach(()=>el('i','',dots))}
 let cur=Math.max(0,n.selectedIndex),settleT=0,raf=0,lastTick=-1,centered=false;
 const centerOf=b=>b.offsetLeft+b.offsetWidth/2;
 function nearest(){const c=track.scrollLeft+track.clientWidth/2;let best=0,bd=Infinity;items.forEach((b,i)=>{const d=Math.abs(centerOf(b)-c);if(d<bd){bd=d;best=i}});return best}
 function paint(){raf=0;const c=track.scrollLeft+track.clientWidth/2;for(const b of items){const d=Math.abs(centerOf(b)-c);b.style.setProperty('--f',Math.max(0,1-d/(b.offsetWidth*1.15)).toFixed(3))}
  const k=nearest();if(k!==lastTick){if(lastTick>=0)haptic('tick');lastTick=k;mark(k)}}
 function mark(k){items.forEach((b,i)=>b.setAttribute('aria-selected',String(i===k)));track.setAttribute('aria-activedescendant',items[k].id);prev.disabled=k<=0;next.disabled=k>=items.length-1;
  dots?.querySelectorAll('i').forEach((d,i)=>d.classList.toggle('on',i===k))}
 function settle(){const k=nearest();if(items[k].disabled)return;if(k!==n.selectedIndex){cur=k;commit(n,opts[k].value)}}
 function go(i,smooth=true){
  if(!track.clientWidth)return;
  // A direct tap can arrive before the lazy initial-centering callback. Treat
  // that tap as the first positioning so the observer cannot scroll it back.
  centered=true;io.disconnect();
  i=Math.max(0,Math.min(items.length-1,i));const b=items[i];track.scrollTo({left:centerOf(b)-track.clientWidth/2,behavior:smooth&&!reducedMotion()?'smooth':'auto'});if(!smooth||reducedMotion()){paint();settle()}}
 track.addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(paint);clearTimeout(settleT);settleT=setTimeout(settle,'onscrollend' in window?400:140)},{passive:true});
 if('onscrollend' in window)track.addEventListener('scrollend',()=>{clearTimeout(settleT);settle()});
 track.addEventListener('keydown',e=>{const k=nearest();if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();go(k+1)}else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();go(k-1)}else if(e.key==='Home'){e.preventDefault();go(0)}else if(e.key==='End'){e.preventDefault();go(items.length-1)}});
 prev.onclick=()=>go(nearest()-1);next.onclick=()=>go(nearest()+1);
 // External value changes (restored state, presets) re-centre without committing again.
 n.addEventListener('change',()=>{if(n.selectedIndex!==nearest())go(n.selectedIndex,false)});
 // Centre lazily when the carousel approaches the viewport (avoids forced layout for every carousel on chapter open).
 const io=new IntersectionObserver(es=>{if(!centered&&es.some(x=>x.isIntersecting))go(n.selectedIndex,false)},{rootMargin:'100% 0px'});io.observe(track);
 mark(cur);return wrap}
