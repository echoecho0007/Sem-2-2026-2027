import {brushRadius} from './practice-handwriting.mjs';

const brushes={
 ballpoint:['Ballpoint','M9 19l3 2 3-2V5H9zm0-11h6m-3 13v1'],
 fountain:['Fountain','M12 2l5 8-3 9h-4l-3-9zm0 0v10m-2 9h4'],
 pencil:['Pencil','M9 6l3-4 3 4v14H9zm0 0h6m-6 11h6'],
};
const palette=['#17212c','#505967','#355b9c','#34765d','#aa413b','#78569e','#b17729'];
const hex=/^#[0-9a-f]{6}$/i;
const ns='http://www.w3.org/2000/svg';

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

 label('Colour',panel);
 const swatches=add('div',panel,{className:'practice-pen-swatches'});
 const custom=add('label',swatches,{className:'practice-pen-custom',textContent:'+'});
 const color=add('input',custom,{type:'color',value:prefs.color});
 color.setAttribute('aria-label','Custom pen colour');
 const recent=add('div',panel,{className:'practice-pen-recent',hidden:true});
 label('Recent',recent);
 const recentSwatches=add('div',recent,{className:'practice-pen-swatches'});
 function swatch(parent,value,before=null){
  const b=add('button',parent,{type:'button',className:'practice-pen-swatch'});
  b.style.setProperty('--swatch',value);b.setAttribute('aria-label','Pen colour '+value);
  b.dataset.colour=value;b.onclick=()=>choose(value);
  if(before)parent.insertBefore(b,before);
  return b;
 }
 for(const value of palette)swatch(swatches,value,custom);
 const widthLabel=add('label',panel,{className:'practice-pen-width'});
 label('Thickness',widthLabel);
 const value=add('output',widthLabel);
 const thickness=add('input',widthLabel,{type:'range',min:'1',max:'14',step:'.5',value:String(prefs.size)});
 thickness.setAttribute('aria-label','Thickness');
 const preview=svg(panel,'0 0 240 46');preview.classList.add('practice-pen-preview');
 const stroke=document.createElementNS(ns,'path');stroke.setAttribute('fill','none');stroke.setAttribute('stroke-linecap','round');preview.append(stroke);
 function refresh(){
  for(const [key,tip] of tipButtons)tip.setAttribute('aria-pressed',String(prefs.brush===key));
  for(const b of panel.querySelectorAll('[data-colour]'))b.setAttribute('aria-pressed',String(b.dataset.colour===prefs.color));
  color.value=prefs.color;value.textContent=String(prefs.size);
  stroke.setAttribute('d','M26 30 C82 30 65 8 114 14 S164 39 214 16');
  stroke.setAttribute('stroke',prefs.color);stroke.setAttribute('stroke-width',String(brushRadius(prefs.size,.55,prefs.brush)*2));
  stroke.setAttribute('stroke-opacity',prefs.brush==='pencil'?'.62':'1');
 }
 function drawRecents(){
  recentSwatches.replaceChildren();
  recent.hidden=!prefs.recent.length;
  for(const item of prefs.recent)swatch(recentSwatches,item);
 }
 function choose(value){
  prefs.color=value;prefs.recent=[value,...prefs.recent.filter(c=>c!==value)].slice(0,5);
  drawRecents();refresh();save();
 }
 color.oninput=()=>{prefs.color=color.value;refresh()};
 color.onchange=()=>choose(color.value);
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
