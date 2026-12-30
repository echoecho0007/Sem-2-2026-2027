import {installVisualGallery} from './visual-gallery.mjs';
// Course-specific Notes (chapter-reading) themes.  Scope: ONLY the chapter reader
// root receives the theme class and background layer; no global tokens change.
const fam=(...names)=>names;
// Recurrence: distance between consecutive background pieces relative to the original baseline
// (0.75 = 25 % closer, requested after on-device review). Theme 'spacing' still scales per course.
export const RECURRENCE=0.75;
export const NOTES_THEMES={
 AML2050:{name:'Royal Violet & Gold',primary:'#B388FF',secondary:'#FFD166',kind:'gradient',images:['g1','g2','g3','g4','g5','g6'],scale:1.25,spacing:1,intensity:1},
 AML2060:{name:'Atlantic Steel',primary:'#A7B5C5',secondary:'#5D9CBF',kind:'gradient',geometry:'crossflow',images:['g1','g2','g3','g4','g5','g6'],scale:1.3,spacing:1,intensity:1},
 AML2070:{name:'Deep Ocean',primary:'#34D399',secondary:null,kind:'gradient',geometry:'liquid-flow',images:['g1','g2','g3','g4','g5','g6'],scale:1.3,spacing:1,intensity:1},
 AML2080:{name:'Solar AMOLED',primary:'#FF453A',secondary:null,kind:'art',images:fam('solar-dominion','black-sun','plasma-arcs','molten-obsidian','helios-field','stellar-inferno','solar-granulation','thermal-cartography'),scale:1.35,spacing:1.2,intensity:1},
 AMP2090:{name:'Mechanical Noir',primary:'#C5D0DC',secondary:'#E5A078',kind:'art',images:fam('turbine-core','vortex-dominion','stress-matrix','mechanical-anatomy','liquid-sculpture','engineering-archives','material-genesis','hydraulic-titan'),scale:1.35,spacing:1.2,intensity:1},
 ELL1000:{name:'Electric Universe · Cyber Voltage',primary:'#00D9FF',secondary:'#FFD166',kind:'art',images:fam('tesla-dominion','circuit-metropolis','electromagnetic-nexus','thunder-veins','induction-core','signal-universe','plasma-nexus','circuit-archives'),scale:1,spacing:1,intensity:1},
 PYL1002:{name:'Reality Shattered',primary:'#A5F3FC',secondary:null,kind:'fracture',
  worlds:['cosmic-rupture','prismatic-shatter','oceanic-rift','gravity-breach','fractal-abyss','aurora-tear','quantum-fracture','infinite-mirror'],
  fractures:['jagged-diagonal','impact','organic','branching','edge-collapse','floating-fragments'],scale:1.3,spacing:1.2,intensity:1},
};
// The 16 pre-rendered PYL1002 world × fracture compositions (each world twice, each geometry ≥ twice).
export function fractureImages(t){const out=[];t.worlds.forEach((w,k)=>{for(let j=0;j<2;j++)out.push(w+'--'+t.fractures[(k*2+j)%t.fractures.length])});return out}

function seeded(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}}

// Stable, seeded background composition that scrolls with the chapter.
export function applyNotesTheme(root,code){
 const t=NOTES_THEMES[code];if(!t)return null;
 root.classList.add('notes-themed');root.dataset.notesTheme=code;root.dataset.notesKind=t.kind;
 root.style.setProperty('--nt-primary',t.primary);root.style.setProperty('--nt-secondary',t.secondary??'#FFFFFF');
 const layer=document.createElement('div');layer.className='notes-bg';layer.setAttribute('aria-hidden','true');root.prepend(layer);
 const pool=t.kind==='fracture'?fractureImages(t):t.images;
 const stopGallery=installVisualGallery(root);
 const seed=code+':'+(root.querySelector('.chat-bar-title strong')?.textContent??'');
 let rand=seeded(seed),bag=[],last=null,cursor=0,side=rand()<.5?-1:1;
 const next=()=>{
  if(!bag.length){
   bag=[...pool];
   for(let i=bag.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}
   if(bag[0]===last)bag.push(bag.shift());
  }
  last=bag.shift();return last;
 };
 const pieces=[],near=new Set();
 let hd=null,paintFrame=0,lastSize='',pending=0;
 const vh=()=>Math.max(560,window.innerHeight),vw=()=>root.clientWidth||window.innerWidth;
 const imageUrl=path=>'url("'+path+'")';
 function pickDetail(){
  paintFrame=0;
  // At most one 3840 px gradient is referenced at once; preserve the small
  // raster under it while decoding. On phones the original gradient suffices.
  let closest=null,distance=Infinity;
  if(t.kind==='gradient'&&window.innerWidth>=880&&window.devicePixelRatio*vw()>1400){
   const center=window.innerHeight*.55;
   for(const el of near){
    const r=el.getBoundingClientRect(),d=Math.abs(r.top+r.height*.5-center);
    if(d<distance){distance=d;closest=el}
   }
   if(distance>window.innerHeight*.8)closest=null;
  }
  if(closest===hd)return;
  if(hd&&near.has(hd))hd.style.backgroundImage=imageUrl(hd.dataset.src);
  hd=closest;
  if(hd)hd.style.backgroundImage=imageUrl('notes-art/hd/'+code+'/'+hd.dataset.name+'.webp')+', '+imageUrl(hd.dataset.src);
 }
 function scheduleDetail(){if(!paintFrame)paintFrame=requestAnimationFrame(pickDetail)}
 const io=new IntersectionObserver(entries=>{
  for(const en of entries){
   const el=en.target;
   if(en.isIntersecting){
    near.add(el);
    if(!el.style.backgroundImage)el.style.backgroundImage=imageUrl(el.dataset.src);
   }else{
    near.delete(el);el.style.backgroundImage='';
   }
  }
  scheduleDetail();
 },{rootMargin:'95% 0px 95% 0px'});
 function extend(){
  const H=root.offsetHeight,unit=vh(),W=vw();
  const size=W+':'+unit;
  if(lastSize!==size){
   io.disconnect();near.clear();pieces.length=0;layer.replaceChildren();hd=null;cursor=0;
   rand=seeded(seed);side=rand()<.5?-1:1;bag=[];last=null;lastSize=size;
  }
  layer.style.height=H+'px';
  if(!cursor)cursor=unit*.35;
  const fragment=document.createDocumentFragment(),added=[];
  while(cursor<H-unit*.4){
   const big=rand()<.18,w=W*t.scale*(big?1.5:.95+rand()*.45),h=w*(.85+rand()*.35);
   const el=document.createElement('div');el.className='notes-bg-piece';
   const name=next();el.dataset.src='notes-art/'+code+'/'+name+'.webp';el.dataset.name=name;
   const centre=W/2+side*W*(big?.05:.18+rand()*.22);side=-side;if(rand()<.25)side=-side;
   el.style.cssText=`top:${Math.round(cursor-h*.25)}px;left:${Math.round(centre-w/2)}px;width:${Math.round(w)}px;height:${Math.round(h)}px;transform:rotate(${Math.round((rand()-.5)*(t.kind==='gradient'?160:50))}deg) scale(${rand()<.5?-1:1},1);opacity:${t.intensity}`;
   fragment.append(el);added.push(el);pieces.push(el);
   cursor+=unit*(1.5+rand())*t.spacing*RECURRENCE;
  }
  layer.append(fragment);
  for(const el of added)io.observe(el);
 }
 function refresh(){
  if(!pending)pending=requestAnimationFrame(()=>{pending=0;extend()});
 }
 extend();
 const ro=new ResizeObserver(refresh);ro.observe(root);
 window.addEventListener('scroll',scheduleDetail,{passive:true});
 window.addEventListener('resize',refresh);
 return {pieces,refresh,destroy(){
  stopGallery();cancelAnimationFrame(pending);cancelAnimationFrame(paintFrame);
  window.removeEventListener('scroll',scheduleDetail);window.removeEventListener('resize',refresh);
  io.disconnect();ro.disconnect();layer.remove();
 }};
}
