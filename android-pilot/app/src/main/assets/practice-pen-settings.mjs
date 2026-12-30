import {brushRadius} from './practice-handwriting.mjs';

const brushes={
 ballpoint:['Ballpoint','M9 19l3 2 3-2V5H9zm0-11h6m-3 13v1'],
 fountain:['Fountain','M12 2l5 8-3 9h-4l-3-9zm0 0v10m-2 9h4'],
 pencil:['Pencil','M9 6l3-4 3 4v14H9zm0 0h6m-6 11h6'],
};
const palette=['#17212c','#505967','#808894','#c1c7d1','#355b9c','#246bd1','#007c92','#34765d',
 '#39813b','#84690b','#b17729','#b65c31','#aa413b','#be3970','#78569e','#493a9b'];
const hex=/^#[0-9a-f]{6}$/i;
const ns='http://www.w3.org/2000/svg';

const clamp=value=>Math.min(1,Math.max(0,value));
function toSpectrum(colour){
 const [r,g,b]=colour.slice(1).match(/../g).map(channel=>parseInt(channel,16)/255);
 const v=Math.max(r,g,b),d=v-Math.min(r,g,b);
 const sector=!d?0:v===r?(g-b)/d:v===g?2+(b-r)/d:4+(r-g)/d;
 return {h:(sector*60+360)%360,s:v?d/v:0,v};
}
function fromSpectrum({h,s,v}){
 const c=v*s,x=c*(1-Math.abs(h/60%2-1)),m=v-c;
 const channels=[[c,x,0],[x,c,0],[0,c,x],[0,x,c],[x,0,c],[c,0,x]][Math.floor(h/60)%6];
 return '#'+channels.map(n=>Math.round((n+m)*255).toString(16).padStart(2,'0')).join('');
}

export function penSettings(panel,button,prefs,save,signal){
 const add=(tag,parent,options)=>{const el=document.createElement(tag);Object.assign(el,options);parent.append(el);return el};
 const label=(text,parent)=>add('span',parent,{className:'practice-pen-label',textContent:text});
 const svg=(parent,viewBox)=>{
  const el=document.createElementNS(ns,'svg');el.setAttribute('viewBox',viewBox);el.setAttribute('aria-hidden','true');parent.append(el);return el;
 };
 prefs.brush=Object.hasOwn(brushes,prefs.brush)?prefs.brush:'fountain';
 prefs.color=hex.test(prefs.color)?prefs.color:palette[0];
 prefs.recent=Array.isArray(prefs.recent)?Array.from(new Set(prefs.recent.filter(x=>hex.test(x)))).slice(0,5):[];
 prefs.size=Math.min(14,Math.max(1,Number(prefs.size)||4));

 panel.id='practice-pen-settings';panel.setAttribute('role','group');panel.setAttribute('aria-label','Pen settings');
 button.setAttribute('aria-controls',panel.id);button.setAttribute('aria-expanded','false');
 label('Pen tip',panel);
 const tips=add('div',panel,{className:'practice-pen-tips'});
 const tipButtons=Object.entries(brushes).map(([key,[name,d]])=>{
  const tip=add('button',tips,{type:'button',textContent:name,onclick:()=>{prefs.brush=key;refresh();save()}});
  const graphic=svg(tip,'0 0 24 24'),path=document.createElementNS(ns,'path');
  path.setAttribute('d',d);graphic.append(path);tip.prepend(graphic);
  return [key,tip];
 });

 const colourHead=add('div',panel,{className:'practice-pen-colour-head'});
 label('Colour',colourHead);
 const sample=add('output',colourHead,{className:'practice-pen-colour-sample'});
 sample.setAttribute('aria-label','Selected pen colour');
 const tabs=add('div',panel,{className:'practice-pen-colour-modes'});
 const swatchesButton=add('button',tabs,{type:'button',textContent:'Swatches',onclick:()=>showSpectrum(false)});
 const spectrumButton=add('button',tabs,{type:'button',textContent:'Spectrum',onclick:()=>showSpectrum(true)});
 const swatches=add('div',panel,{className:'practice-pen-swatches practice-pen-palette'});
 const track=add('div',swatches,{className:'practice-pen-palette-track',tabIndex:0});
 track.setAttribute('aria-label','Swipe through pen palettes');
 const dots=add('div',swatches,{className:'practice-pen-palette-dots'});
 const spectrum=add('div',panel,{className:'practice-pen-spectrum',hidden:true});
 const plane=add('div',spectrum,{className:'practice-pen-plane',tabIndex:0});
 plane.setAttribute('role','group');
 plane.setAttribute('aria-label','Saturation and brightness, adjust with arrow keys');
 const point=add('span',plane,{className:'practice-pen-spectrum-point'});
 point.setAttribute('aria-hidden','true');
 const hue=add('input',spectrum,{className:'practice-pen-hue',type:'range',min:'0',max:'359',step:'1'});
 hue.setAttribute('aria-label','Hue');
 const hexRow=add('label',spectrum,{className:'practice-pen-hex',textContent:'Hex'});
 const color=add('input',hexRow,{type:'text',maxLength:7,spellcheck:false,autocomplete:'off',value:prefs.color});
 const recent=add('div',panel,{className:'practice-pen-recent',hidden:true});
 label('Recent',recent);
 const recentSwatches=add('div',recent,{className:'practice-pen-swatches'});
 let hsv=toSpectrum(prefs.color),pointer=null;
 function showSpectrum(show){
  swatches.hidden=show;spectrum.hidden=!show;
  swatchesButton.setAttribute('aria-pressed',String(!show));spectrumButton.setAttribute('aria-pressed',String(show));
 }
 function swatch(parent,value){
  const b=add('button',parent,{type:'button',className:'practice-pen-swatch'});
  const [r,g,blue]=value.slice(1).match(/../g).map(channel=>parseInt(channel,16));
  b.style.setProperty('--swatch',value);
  b.style.setProperty('--swatch-check',r*.299+g*.587+blue*.114>155?'#101010':'#fff');
  b.setAttribute('aria-label','Pen colour '+value);
  b.dataset.colour=value;b.onclick=()=>choose(value);
 }
 const pages=[];
 for(let i=0;i<palette.length;i+=8){
  const row=add('div',track,{className:'practice-pen-palette-page'});
  for(const value of palette.slice(i,i+8))swatch(row,value);
  const pageIndex=pages.length;
  const dot=add('button',dots,{type:'button',onclick:()=>track.scrollTo({left:track.clientWidth*pageIndex,behavior:'smooth'})});
  dot.setAttribute('aria-label','Colour palette '+(pages.length+1));
  pages.push(dot);
 }
 function markPage(){
  const index=Math.round(track.scrollLeft/Math.max(track.clientWidth,1));
  pages.forEach((dot,i)=>dot.setAttribute('aria-pressed',String(i===index)));
 }
 track.addEventListener('scroll',markPage,{passive:true,signal});markPage();
 showSpectrum(false);
 const widthLabel=add('label',panel,{className:'practice-pen-width'});
 label('Thickness',widthLabel);
 const value=add('output',widthLabel);
 const thickness=add('input',widthLabel,{type:'range',min:'1',max:'14',step:'.5',value:String(prefs.size)});
 thickness.setAttribute('aria-label','Thickness');
 const preview=svg(panel,'0 0 240 46');preview.classList.add('practice-pen-preview');
 const stroke=document.createElementNS(ns,'path');stroke.setAttribute('fill','none');stroke.setAttribute('stroke-linecap','round');preview.append(stroke);
 if(globalThis.AcademicStylus?.nativeContactEvents?.()){
  const diagnostics=add('details',panel,{className:'practice-stylus-diagnostics'});
  add('summary',diagnostics,{textContent:'S Pen diagnostics'});
  const report=add('pre',diagnostics,{textContent:'Write or erase on a Solution, then open Pen settings to review.'});
  const events=[];
  const log=line=>{
   if(events.at(-1)!==line){events.push(line);if(events.length>12)events.shift()}
   if(diagnostics.open)report.textContent=events.join('\n');
  };
  diagnostics.ontoggle=()=>{if(events.length)report.textContent=events.join('\n')};
  window.addEventListener('academic:stylus-contact',({detail:d})=>{
   const sample=d.samples.at(-1);
   if(d.phase==='move')return;
   log(d.device+' · '+d.phase+' · tool '+d.tool+' · buttons '+d.buttons+' · keys '+d.keys+
    (d.eraser?' · eraser':'')+(sample?' · screen '+sample.slice(0,2).map(Math.round).join(', '):''));
  },{signal});
  window.addEventListener('academic:ink-diagnostic',({detail})=>log(detail),{signal});
 }
 function refresh(){
  for(const [key,tip] of tipButtons)tip.setAttribute('aria-pressed',String(prefs.brush===key));
  for(const b of panel.querySelectorAll('[data-colour]'))b.setAttribute('aria-pressed',String(b.dataset.colour===prefs.color));
  color.value=prefs.color;value.textContent=String(prefs.size);
  button.style.setProperty('--pen-ink',prefs.color);
  sample.textContent=prefs.color.toUpperCase();sample.style.setProperty('--swatch',prefs.color);
  plane.style.setProperty('--hue',hsv.h);hue.value=String(Math.floor(hsv.h));
  point.style.left=(hsv.s*100)+'%';point.style.top=((1-hsv.v)*100)+'%';
  point.style.backgroundColor=prefs.color;
  stroke.setAttribute('d','M26 30 C82 30 65 8 114 14 S164 39 214 16');
  stroke.setAttribute('stroke',prefs.color);stroke.setAttribute('stroke-width',String(brushRadius(prefs.size,.55,prefs.brush)*2));
  stroke.setAttribute('stroke-opacity',prefs.brush==='pencil'?'.62':'1');
 }
 function drawRecents(){
  recentSwatches.replaceChildren();
  recent.hidden=!prefs.recent.length;
  for(const item of prefs.recent)swatch(recentSwatches,item);
 }
 function choose(value,keepSpectrum=false){
  if(!keepSpectrum)hsv=toSpectrum(value);
  prefs.color=value;prefs.recent=[value,...prefs.recent.filter(c=>c!==value)].slice(0,5);
  drawRecents();refresh();save();
 }
 function updateColour(){prefs.color=fromSpectrum(hsv);refresh()}
 function commitColour(){choose(prefs.color,true)}
 function movePoint(event){
  const bounds=plane.getBoundingClientRect();
  hsv.s=clamp((event.clientX-bounds.left)/bounds.width);
  hsv.v=1-clamp((event.clientY-bounds.top)/bounds.height);
  updateColour();
 }
 plane.onpointerdown=event=>{
  if(pointer!==null||event.button!==0)return;
  event.preventDefault();plane.focus({preventScroll:true});
  pointer=event.pointerId;plane.setPointerCapture(pointer);movePoint(event);
 };
 plane.onpointermove=event=>{if(event.pointerId===pointer)movePoint(event)};
 plane.onpointerup=plane.onpointercancel=plane.onlostpointercapture=event=>{
  if(event.pointerId!==pointer)return;
  pointer=null;commitColour();
 };
 plane.onkeydown=event=>{
  const step={ArrowLeft:[-.05,0],ArrowRight:[.05,0],ArrowDown:[0,-.05],ArrowUp:[0,.05]}[event.key];
  if(!step)return;
  event.preventDefault();hsv.s=clamp(hsv.s+step[0]);hsv.v=clamp(hsv.v+step[1]);
  updateColour();commitColour();
 };
 hue.oninput=()=>{hsv.h=Number(hue.value);updateColour()};
 hue.onchange=commitColour;
 color.onchange=()=>{
  const value=color.value.trim().replace(/^#?/,'#').toLowerCase();
  if(hex.test(value))choose(value);else refresh();
 };
 color.onkeydown=event=>{if(event.key==='Enter'){event.preventDefault();color.blur()}};
 thickness.oninput=()=>{prefs.size=Number(thickness.value);refresh();save()};
 function hide(){
  panel.hidden=true;button.setAttribute('aria-expanded','false');
 }
 document.addEventListener('pointerdown',event=>{
  if(!panel.hidden&&!panel.contains(event.target)&&!button.contains(event.target))hide();
 },{capture:true,signal});
 document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&!panel.hidden){hide();button.focus({preventScroll:true})}
 },{signal});
 drawRecents();refresh();
 return {hide,toggle(){
  if(!panel.hidden){hide();return}
  panel.hidden=false;button.setAttribute('aria-expanded','true');
 }};
}
