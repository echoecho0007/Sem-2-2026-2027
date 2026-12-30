// Original procedural cover art. Run with an output directory to generate
// self-contained vector images with a UHD nominal canvas and no text.
import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';

const pi=Math.PI, tau=2*pi;
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const f=x=>Number(x.toFixed(1));
const point=(x,y)=>f(x)+','+f(y);
const path=(d,stroke,width=1,opacity=1,fill='none')=>
 `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" opacity="${opacity}"/>`;
const trace=(n,fn)=>Array.from({length:n},(_,i)=>i?'L'+point(...fn(i/(n-1),i)):'M'+point(...fn(0,i))).join('');
const circle=(x,y,r,fill,stroke='none',w=1,o=1)=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" opacity="${o}"/>`;
const ellipse=(x,y,a,b,stroke,w=1,o=1,fill='none')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" stroke="${stroke}" stroke-width="${w}" opacity="${o}" fill="${fill}"/>`;
const rect=(x,y,w,h,fill,stroke='none',o=1)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}" stroke="${stroke}" opacity="${o}"/>`;
const poly=(coords,fill,stroke,w=1,o=1)=>path('M'+coords.map(p=>point(...p)).join('L')+'Z',stroke,w,o,fill);
const polar=(x,y,r,t,k=1)=>[x+r*Math.cos(t),y+r*k*Math.sin(t)];
function random(seed){
 let v=seed;
 return ()=>{v=(Math.imul(v,1664525)+1013904223)>>>0;return v/4294967296};
}
function particles(seed,colors,n=180){
 const r=random(seed);
 return seq(n,()=>{
  const x=430+r()*533,y=32+r()*476,s=.28+r()*1.85;
  return circle(x,y,s,colors[Math.floor(r()*colors.length)],'none',1,f(.09+r()*.58));
 });
}
function wrap(content,{c,d,seed,extra=''}) {
 return `<svg xmlns="http://www.w3.org/2000/svg" width="3840" height="2160" viewBox="0 0 960 540">
 <defs>
  <radialGradient id="field" cx="75%" cy="58%" r="63%"><stop stop-color="${d}"/><stop offset=".56" stop-color="${d}" stop-opacity=".36"/><stop offset=".87" stop-color="#010207"/><stop offset="1" stop-color="#000"/></radialGradient>
  <radialGradient id="light"><stop stop-color="${c}" stop-opacity=".44"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>
  <linearGradient id="steel" x2="1" y2="1"><stop stop-color="#07131b"/><stop offset=".2" stop-color="${c}"/><stop offset=".32" stop-color="#e8f1ec"/><stop offset=".42" stop-color="#57727e"/><stop offset=".61" stop-color="#041019"/><stop offset=".82" stop-color="${c}"/><stop offset="1" stop-color="#102631"/></linearGradient>
  <linearGradient id="fade"><stop stop-color="#000"/><stop offset=".30" stop-color="#000"/><stop offset=".53" stop-color="#000" stop-opacity=".57"/><stop offset=".72" stop-color="#000" stop-opacity="0"/></linearGradient>
  ${extra}
 </defs>
 <rect width="960" height="540" fill="#000"/>
 <rect width="960" height="540" fill="url(#field)"/>
 ${particles(seed,[c,'#c6daee'])}
 ${content}
 <rect width="960" height="540" fill="url(#fade)"/>
 </svg>`;
}
function probability(){
 const density=(u,v)=>Math.exp(-((u+.40)**2*2.2+(v+.15)**2*3.5))+
  .79*Math.exp(-((u-.64)**2*6.1+(v-.5)**2*5.4));
 const project=(u,v,h)=>[681+u*113+v*62,348+v*38-u*15-h*126];
 const colors=['#9169ff','#8a84ff','#54d5f9','#47eed4'];
 let art=ellipse(723,351,242,108,'none',1,.94,'url(#light)');
 for(let b=0;b<39;b++){
  const v=-1.7+b*.09;
  const ridge=t=>{const u=-2+t*4;return project(u,v,density(u,v))};
  const floor=t=>{const u=2-t*4;return project(u,v,0)};
  art+=path(trace(62,ridge)+trace(38,floor).replace(/^M/,'L')+'Z','none',1,.045,colors[b%4]);
  art+=path(trace(82,ridge),colors[Math.min(3,Math.floor(b/10))],b%6===0?1.95:.68,b%6===0?.91:.64);
 }
 for(let b=0;b<36;b++){
  const u=-2+b*.112;
  art+=path(trace(66,t=>{const v=-1.7+t*3.5;return project(u,v,density(u,v))}),'#bc9eff',.65,.42);
 }
 const r=random(161);
 art+=seq(410,()=>{
  const u=(r()-.5)*4.1,v=(r()-.5)*3.4, h=density(u,v)*(1+r()*.74);
  return circle(...project(u,v,h),.36+r()*1.12,colors[Math.floor(r()*4)],'none',1,.55);
 });
 return wrap(art,{c:'#9e75ff',d:'#22104d',seed:2050});
}
function precision(){
 let art='';
 for(const [index,r] of [225,207,194,164,149,130,96,72,43].entries()){
  const y=269-index*8;
  art+=ellipse(720,y+9,r,f(r*.74),'#01141b',11,.82);
  art+=ellipse(720,y,r,f(r*.74),'url(#steel)',index%2===0?10:3,.94);
  art+=ellipse(720,y-2,r-4,f((r-4)*.74),'#c5e9ff',1,.56);
  if(index<5)art+=seq(100,i=>{
   const t=i*tau/100;
   return path('M'+point(...polar(720,y,r-8,t,.74))+'L'+point(...polar(720,y,r-(i%5?12:22),t,.74)),
    i%5?'#83a9bc':'#effaff',i%5?.72:1.45,i%5?.62:.85);
  });
 }
 art+=poly([[445,350],[919,151],[960,179],[471,382]],'#2e85c6','#67c6ff',1,.29);
 art+=path('M452 368L953 160M720 104V425M520 269H925','#a2f0ff',1,.78);
 art+=ellipse(720,219,64,52,'#5cd7fa',1,.94,'url(#light)');
 for(const q of [[544,195],[866,140],[893,320],[583,384]]){
  art+=circle(...q,10,'url(#steel)','#b2e0f7',1.3)+circle(...q,4,'#020913','#567a94');
 }
 return wrap(art,{c:'#7db7ee',d:'#102b42',seed:2060});
}
function biology(){
 const bones=[
  [701,97,36,47],[711,207,93,75],[708,312,52,36],
  [641,201,23,30],[779,203,23,30],[611,270,15,25],[819,271,14,22],
  [677,375,19,47],[750,376,20,45],[667,462,13,46],[775,463,13,44],
 ];
 let art=ellipse(715,280,205,245,'none',1,.38,'url(#light)');
 art+=path('M710 141 C694 167 705 195 709 223 S725 277 711 327 M634 198 Q710 169 788 200 M634 204 Q616 251 591 310 M784 203 Q813 250 838 307 M696 327 Q667 392 664 495 M729 329 Q750 384 781 495','#2ac4a4',17,.22);
 for(const [x,y,a,b] of bones){
  art+=ellipse(x,y,a,b,'#4da6a4',.7,.85,'url(#anatomy)');
  art+=ellipse(x-2,y-2,a*.68,b*.74,'#a7fbe3',.7,.35);
 }
 for(let i=0;i<12;i++){
  const y=174+i*7,w=94-i*4.5;
  art+=path(`M710 ${y}Q${710-w} ${y-17} ${710-w*.85} ${y+18}Q${710-w*.48} ${y+29} 710 ${y+24}Q${710+w*.48} ${y+29} ${710+w*.85} ${y+18}Q${710+w} ${y-17} 710 ${y}`,'#9ae6c7',1.6,.61);
 }
 for(const [x,y,dx,dy] of [[672,187,-46,64],[753,187,61,66],[693,321,-21,92],[730,320,35,94],[702,128,7,79]]){
  for(let i=-5;i<=5;i++)art+=path(`M${x+i*2} ${y}Q${x+dx*.55+i*4} ${y+dy*.56} ${x+dx+i*.7} ${y+dy}`,i%3?'#2bd39a':'#83f8da',i===0?2.6:.8,.54);
  const ex=x+dx,ey=y+dy;
  art+=path(`M${x} ${y}L${ex} ${ey}l-11 -7M${ex} ${ey}l10 -9`,'#a5fff0',1.1,.87);
 }
 for(const [x,y] of [[641,203],[779,203],[706,312],[670,419],[765,419]]){
  art+=circle(x,y,16,'none','#64fbce',.8,.75)+circle(x,y,23,'none','#6eacd2',.7,.43);
 }
 return wrap(art,{c:'#5ce8bb',d:'#073736',seed:2070,extra:'<radialGradient id="anatomy" cx="35%" cy="27%"><stop stop-color="#a1ffe5" stop-opacity=".86"/><stop offset=".42" stop-color="#168e81" stop-opacity=".69"/><stop offset="1" stop-color="#051924" stop-opacity=".12"/></radialGradient>'});
}
function solar(){
 const x=741,y=269,r=173,rng=random(2080);
 const colors=['#611303','#b52c08','#ff4e13','#ff8b22','#ffdc79'];
 let art=circle(x,y,245,'url(#light)')+circle(x,y,r,'url(#sun)','#fb6c15',1.1);
 for(let i=0;i<850;i++){
  const t=rng()*tau,rr=r*Math.sqrt(rng());
  const [cx,cy]=polar(x,y,rr,t);
  art+=circle(cx,cy,.32+rng()*2.7,colors[Math.floor(rng()*5)],'none',1,.45);
 }
 for(let j=0;j<50;j++){
  const t=j*tau/50, v=.09+rng()*.56, lift=15+rng()*74;
  const a=polar(x,y,r*.99,t), b=polar(x,y,r,t+v);
  const p1=polar(x,y,r+lift,t+v*.18), p2=polar(x,y,r+lift*.72,t+v*.73);
  art+=path(`M${point(...a)}C${point(...p1)} ${point(...p2)} ${point(...b)}`,colors[2+j%3],j%6===0?2.2:.78,.74);
 }
 art+=seq(26,i=>path(trace(96,t=>polar(x,y,r+4+i*.65+Math.sin(t*32+i*.29)*(2+i*.24),t*tau)),'#ff651f',.42,.35));
 return wrap(art,{c:'#ff8624',d:'#3f1109',seed:2080,extra:'<radialGradient id="sun" cx="25%" cy="38%" r="73%"><stop stop-color="#ffaf34"/><stop offset=".24" stop-color="#ca4111"/><stop offset=".58" stop-color="#541610"/><stop offset=".93" stop-color="#070407"/><stop offset="1" stop-color="#1b0b07"/></radialGradient>'});
}
function turbine(){
 let art='';
 for(const [x,y,r] of [[820,229,153],[792,244,166],[753,263,174],[716,284,182]]){
  art+=ellipse(x,y,r,f(r*.82),'url(#steel)',6,.9,'#0b1519');
  art+=ellipse(x-2,y-2,r-11,f((r-11)*.82),'#d09156',1.1,.74);
 }
 const xx=714,yy=284;
 art+='<g transform="translate(714 284) scale(1 .82) translate(-714 -284)">';
 for(let j=0;j<27;j++){
  const t=j*360/27;
  art+=`<g transform="rotate(${f(t)} 714 284)">`+
   path('M748 276 C771 226 822 161 879 174 C877 203 839 255 778 290 L750 299 Z','#bad7e5',1.13,.96,'url(#blade)')+
   path('M751 282 Q803 198 879 174M768 287 Q827 235 863 203','#d8c2aa',.75,.63)+'</g>';
 }
 art+='</g>';
 art+=ellipse(xx,yy,58,49,'#d6f1ff',1.3,.98,'url(#steel)')+ellipse(xx,yy,33,26,'#cd8d58',3,.88,'#122831')+ellipse(xx-3,yy-2,12,9,'#a0c5d8',1.4,1,'#03070b');
 art+=seq(15,i=>path(trace(110,t=>[423+t*552,97+i*22+Math.sin(t*10+i*.12)*(19+t*21)]),i%3?'#dc9359':'#9ee6ff',.76,.60));
 return wrap(art,{c:'#d7a187',d:'#3a251e',seed:2090,extra:'<linearGradient id="blade" x2=".93" y2=".95"><stop stop-color="#071821"/><stop offset=".22" stop-color="#e0ae81"/><stop offset=".41" stop-color="#6f99a4"/><stop offset=".62" stop-color="#1c3e4d"/><stop offset=".82" stop-color="#97c8d3"/><stop offset="1" stop-color="#291f20"/></linearGradient>'});
}
function circuits(){
 const project=(x,y,z=0)=>[764+x*28-y*28,310+x*13+y*13-z];
 let art=poly([project(-9,-9),project(9,-9),project(9,9),project(-9,9)],'#091622','#0b7792',2,.83);
 const rng=random(11000);
 for(let j=-9;j<=9;j++){
  art+=path('M'+point(...project(j,-9))+'L'+point(...project(j,9))+'M'+point(...project(-9,j))+'L'+point(...project(9,j)),'#21637c',.65,.43);
 }
 for(let i=0;i<95;i++){
  const u=(rng()-.52)*19,v=(rng()-.5)*19,dx=rng()*6-3,dy=rng()*5-2.5;
  const color=i%4?'#42cbe9':'#efbb62';
  art+=path('M'+point(...project(u,v))+'L'+point(...project(u+dx,v))+'L'+point(...project(u+dx,v+dy)),color,i%5?1:2,.67);
  art+=circle(...project(u+dx,v+dy),1.6,color);
 }
 for(let z=0;z<21;z++){
  const u=(rng()-.55)*12,v=(rng()-.45)*12,h=15+rng()*63,w=.34+rng()*.62;
  const a=project(u,v,h),b=project(u+w,v,h),c=project(u+w,v+w,h),d=project(u,v+w,h);
  art+=poly([d,c,project(u+w,v+w),project(u,v+w)],'#0c4056','#42acd4',.7,.96);
  art+=poly([c,b,project(u+w,v),project(u+w,v+w)],'#101c26','#d5ad59',.7,.96);
  art+=poly([a,b,c,d],'url(#steel)','#b6ecf5',.85,.89);
 }
 for(let l=4;l>=0;l--){
  const h=60+l*8,w=2.4-l*.24;
  art+=poly([project(-w,-w,h),project(w,-w,h),project(w,w,h),project(-w,w,h)],l===4?'url(#steel)':'#061620',l%2?'#77e5ff':'#eacd8e',1.4,.95);
 }
 const a=project(-.62,-.62,101),b=project(.62,-.62,101),c=project(.62,.62,101),d=project(-.62,.62,101);
 art+=poly([a,b,c,d],'#103956','#7af9ff',2,.93);
 return wrap(art,{c:'#52def9',d:'#112838',seed:11000});
}
function waves(){
 const rng=random(1002);
 const gap=[[505,149],[570,115],[605,70],[682,110],[751,54],[747,126],[818,149],[893,101],[876,181],[958,212],[926,267],[954,331],[867,346],[838,436],[794,389],[740,468],[693,427],[626,479],[623,417],[560,378],[531,311],[493,269],[547,215]];
 const opening=gap.map(p=>point(...p)).join(' ');
 let art=poly(gap,'url(#dimension)','#b561e8',2,.9);
 art+='<g clip-path="url(#rift)">';
 for(let i=0;i<31;i++){
  const r=18+i*13;
  art+=ellipse(642,331,r,f(r*.42),i%5?'#71f5fd':'#fff0bc',i%5?1.4:2.2,.78);
  art+=ellipse(795,251,r,f(r*.42),i%4?'#d68ffd':'#faf1ff',i%4?1.1:2.65,.68);
 }
 art+=seq(13,i=>path(trace(132,t=>[479+t*478,196+i*11+Math.sin(t*28+i*.37)*(10+i*2.2)]),i%3?'#755cff':'#f397f9',i%4?.82:1.8,.72));
 art+='</g>';
 for(let i=0;i<gap.length;i++){
  const a=gap[i],b=gap[(i+1)%gap.length],cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2;
  const far=[cx+(cx-730)*(.46+rng()*.45),cy+(cy-262)*(.42+rng()*.45)];
  art+=poly([a,b,far],i%3===0?'url(#shard)':'#080b19',i%5===0?'#75a6d2':'#41263d',i%4===0?1.7:.62,.78);
 }
 art+=poly(gap,'none','#cf89ff',1.5,.87);
 return wrap(art,{c:'#bc74ef',d:'#231034',seed:1002,extra:`<clipPath id="rift"><polygon points="${opening}"/></clipPath>
 <radialGradient id="dimension"><stop stop-color="#5948ad"/><stop offset=".52" stop-color="#201349"/><stop offset="1" stop-color="#050416"/></radialGradient>
 <linearGradient id="shard" x2="1" y2="1"><stop stop-color="#070c18"/><stop offset=".37" stop-color="#574070"/><stop offset=".55" stop-color="#101121"/><stop offset="1" stop-color="#020208"/></linearGradient>`});
}

const artwork={AML2050:probability,AML2060:precision,AML2070:biology,AML2080:solar,AMP2090:turbine,ELL1000:circuits,PYL1002:waves};

export async function writeMonoliths(directory){
 await mkdir(directory,{recursive:true});
 await Promise.all(Object.entries(artwork).map(([code,render])=>writeFile(join(directory,code+'.svg'),render())));
}
if(import.meta.url===pathToFileURL(process.argv[1]??'').href){
 await writeMonoliths(process.argv[2]??'android-pilot/app/src/main/assets/monoliths');
}
