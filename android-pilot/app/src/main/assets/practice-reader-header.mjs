// The document has its own scrolling viewport. Only sustained scroll in that viewport
// changes the expanded header, and programmatic anchor adjustments suspend detection.
export function practiceReaderHeader(root,chapterHeader,viewport,signal){
 const branding=document.querySelector('body > header');
 let hidden=false,last=viewport.scrollTop,distance=0,ignoreUntil=0;
 const interactions=new Set();
 root.classList.add('practice-reading');
 const measure=()=>{
  root.style.setProperty('--practice-chapter-height',chapterHeader.offsetHeight+'px');
  document.body.style.setProperty('--practice-brand-height',branding.offsetHeight+'px');
 };
 measure();
 const sizes=new ResizeObserver(measure);sizes.observe(branding);sizes.observe(chapterHeader);
 const setHidden=next=>{
  if(next===hidden)return;
  hidden=next;distance=0;
  root.classList.toggle('practice-headers-hidden',next);
  branding.inert=chapterHeader.inert=next;
 };
 function protect(){
  ignoreUntil=performance.now()+200;distance=0;last=viewport.scrollTop;
 }
 viewport.addEventListener('scroll',()=>{
  const y=viewport.scrollTop,delta=y-last;
  last=y;
  if(interactions.size||performance.now()<ignoreUntil)return;
  if(y<=1){setHidden(false);return}
  if(!delta)return;
  distance=(Math.sign(delta)===Math.sign(distance)?distance:0)+delta;
  if(!hidden&&distance>=36&&y>64)setHidden(true);
  else if(hidden&&distance<=-28)setHidden(false);
 },{passive:true,signal});
 signal.addEventListener('abort',()=>{
  sizes.disconnect();setHidden(false);root.classList.remove('practice-reading');
  root.style.removeProperty('--practice-chapter-height');
  document.body.style.removeProperty('--practice-brand-height');
 },{once:true});
 return {protect,busy(key,value){
  if(value)interactions.add(key);else interactions.delete(key);
  protect();
 }};
}
