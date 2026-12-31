import {openViewer} from './fluid.mjs';

const interactive='.notes-tool,.visualization,.pyl-lab';
const staticVisual='.notes-diagram,.notes-visual.has-figure,.book-figure,.pyl-figure,figure:has(> img)';
const candidates=interactive+','+staticVisual;
const allowedControls='input:not([type=hidden]),select,textarea';
const heading='figcaption strong, h3, h4, figcaption';

function classify(node){
 if(!node.matches(interactive))return 'figure';
 const plots=node.querySelectorAll('svg[viewBox]:not(.katex *,[style*="display: none"]),canvas').length;
 const controls=node.querySelectorAll(allowedControls).length;
 if(plots>1||controls>4||node.querySelector('canvas,table'))return 'extended';
 return controls<=2?'compact':'standard';
}

function trimStaticSvg(svg){
 const v=svg.viewBox?.baseVal;
 if(!v?.width||!v.height||svg.querySelector('[filter],[mask],[marker-start],[marker-end]'))return;
 let box;
 try{box=svg.getBBox()}catch{return}
 if(box.width<=0||box.height<=0||box.x<v.x||box.y<v.y||
     box.x+box.width>v.x+v.width||box.y+box.height>v.y+v.height)return;
 const x=Math.max(v.x,box.x-v.width*.065),y=Math.max(v.y,box.y-v.height*.065);
 const right=Math.min(v.x+v.width,box.x+box.width+v.width*.065);
 const bottom=Math.min(v.y+v.height,box.y+box.height+v.height*.065);
 // Leave typographic breathing room and keep intentionally framed diagrams.
 if((right-x)*(bottom-y)>=v.width*v.height*.73)return;
 svg.setAttribute('viewBox',[x,y,right-x,bottom-y].join(' '));
}

// Preserve authored label geometry. When the reading column is too narrow
// for a diagram's smallest primary labels, allow horizontal exploration.
function diagramViewport(svg){
 if(svg.closest('.figure-detail-scroll'))return;
 const detail=document.createElement('div');
 detail.className='figure-detail-scroll';
 detail.tabIndex=0;
 detail.setAttribute('role','region');
 detail.setAttribute('aria-label','Diagram. Swipe horizontally if needed, or choose Expand.');
 svg.before(detail);
 detail.append(svg);
 const measure=()=>{
  const width=svg.viewBox?.baseVal.width;
  if(!width)return;
  let min=Infinity;
  for(const text of svg.querySelectorAll('text')){
   const size=Number.parseFloat(text.getAttribute('font-size'))||Number.parseFloat(getComputedStyle(text).fontSize);
   if(size>0)min=Math.min(min,size);
  }
  if(Number.isFinite(min))detail.style.setProperty('--figure-readable-width',Math.ceil(width*10/min)+'px');
 };
 measure();
 return measure;
}

export function installVisualGallery(root){
 let expansion=null;
 const seen=new WeakSet();
 const queue=new Set();
 const viewportMeasures=new WeakMap();
 const staticObserver=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   staticObserver.unobserve(entry.target);
   trimStaticSvg(entry.target);
   viewportMeasures.get(entry.target)?.();
  }
 },{rootMargin:'120px'});
 let frame=0;
 function close(){
  if(!expansion)return;
  const {node,placeholder,dialog,trigger,y,previousBack}=expansion;
  expansion=null;
  if(placeholder.isConnected)placeholder.replaceWith(node);
  dialog.remove();
  if(globalThis.__academicCloseViewer===close)globalThis.__academicCloseViewer=previousBack;
  if(trigger.isConnected){trigger.focus({preventScroll:true});window.scrollTo({top:y,behavior:'instant'});}
  return true;
 }
 function expand(node,trigger){
  if(expansion)return;
  const title=node.querySelector(heading)?.textContent.trim()||'Interactive tool';
  const y=window.scrollY;
  const placeholder=document.createElement('div');
  placeholder.className='gallery-placeholder';
  placeholder.style.height=node.getBoundingClientRect().height+'px';
  node.before(placeholder);
  const dialog=document.createElement('dialog');
  dialog.className='gallery-dialog';
  dialog.setAttribute('aria-label',title);
  const bar=document.createElement('header');
  const closeButton=document.createElement('button');
  closeButton.type='button';
  closeButton.textContent='Close';
  closeButton.setAttribute('aria-label','Close expanded interactive');
  closeButton.onclick=close;
  bar.append(closeButton);
  node.after(dialog);
  dialog.append(bar,node);
  expansion={node,placeholder,dialog,y,trigger,previousBack:globalThis.__academicCloseViewer};
  globalThis.__academicCloseViewer=close;
  dialog.addEventListener('cancel',event=>{event.preventDefault();close()});
  dialog.showModal();
  closeButton.focus({preventScroll:true});
 }
 function decorate(node){
  if(seen.has(node)||!node.isConnected)return;
  if(!node.querySelector('svg,canvas,img,input,select')||node.querySelector('.tool-missing'))return;
  seen.add(node);
  if(node.matches('.visualization')&&node.closest('.book-lab'))node.parentElement.closest('.book-lab').classList.add('gallery-host');
  const type=classify(node);
  node.dataset.gallery=type;
  const isFigure=type==='figure';
  const graphic=isFigure&&node.querySelector('svg:not(.katex *),img');
  if(isFigure&&!graphic)return;
  if(graphic?.localName==='svg'){
   viewportMeasures.set(graphic,diagramViewport(graphic));staticObserver.observe(graphic);
  }
  const plots=node.querySelector('.sim-graphic');
  if(plots){plots.tabIndex=0;plots.setAttribute('role','region');plots.setAttribute('aria-label','Simulation graphics');}
  const trigger=document.createElement('button');
  trigger.className='gallery-expand';
  trigger.type='button';
  trigger.textContent='Expand';
  trigger.setAttribute('aria-label',isFigure?'Expand figure':'Expand interactive');
  trigger.onclick=()=>{if(graphic)openViewer(graphic);else expand(node,trigger)};
  node.prepend(trigger);
 }
 function enqueue(node){
  if(node.nodeType!==Node.ELEMENT_NODE)return;
  const parent=node.closest(candidates);
  if(parent&&!seen.has(parent))queue.add(parent);
  if(parent&&seen.has(parent))return;
  for(const child of node.querySelectorAll(candidates))if(!seen.has(child))queue.add(child);
 }
 const flush=()=>{
  frame=0;
  for(const node of queue)decorate(node);
  queue.clear();
 };
 enqueue(root);flush();
 const observer=new MutationObserver(records=>{
  for(const record of records)for(const node of record.addedNodes)enqueue(node);
  if(queue.size&&!frame)frame=requestAnimationFrame(flush);
 });
 observer.observe(root,{childList:true,subtree:true});
 return ()=>{observer.disconnect();staticObserver.disconnect();cancelAnimationFrame(frame);close()};
}
