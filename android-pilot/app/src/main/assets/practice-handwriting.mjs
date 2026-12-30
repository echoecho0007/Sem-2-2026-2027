const SVG='http://www.w3.org/2000/svg';
export const pageWidth=1000;
const minHeight=230,margin=28;
const db=()=>new Promise((resolve,reject)=>{
 const request=indexedDB.open('academic-hub-practice-ink',1);
 request.onupgradeneeded=()=>request.result.createObjectStore('questions');
 request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);
});
let database;
async function transaction(mode,key,record){
 const connection=await (database??=db().catch(error=>{database=null;throw error}));
 return new Promise((resolve,reject)=>{
  const tx=connection.transaction('questions',mode),store=tx.objectStore('questions');
  const request=mode==='readonly'?store.get(key):store.put(record,key);
  tx.oncomplete=()=>resolve(request.result);
  tx.onabort=()=>reject(tx.error??request.error??Error('Handwriting could not be saved.'));
 });
}
const sqDistance=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2;
const bounds=strokes=>{
 let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
 for(const stroke of strokes)for(const {x,y} of stroke.points){
  left=Math.min(left,x-stroke.size);right=Math.max(right,x+stroke.size);
  top=Math.min(top,y-stroke.size);bottom=Math.max(bottom,y+stroke.size);
 }
 return {left,right,top,bottom};
};
function intersects(point,a,b,r) {
 const dx=b.x-a.x,dy=b.y-a.y,d=dx*dx+dy*dy;
 const t=d?Math.max(0,Math.min(1,((point.x-a.x)*dx+(point.y-a.y)*dy)/d)):0;
 return sqDistance(point,{x:a.x+t*dx,y:a.y+t*dy})<=r*r;
}
function inside(point,polygon){
 let hit=false;
 for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
  const a=polygon[i],b=polygon[j];
  if((a.y>point.y)!==(b.y>point.y)&&point.x<(b.x-a.x)*(point.y-a.y)/(b.y-a.y)+a.x)hit=!hit;
 }
 return hit;
}
export const brushRadius=(size,pressure,brush)=>size*(
 brush==='ballpoint' ? .43+.09*pressure : brush==='pencil' ? .15+.32*pressure : .25+.45*pressure
);
function outline(points,size,brush){
 if(points.length===1){
  const {x,y,p}=points[0],r=brushRadius(size,p,brush);
  return 'M '+(x-r)+' '+y+' a '+r+' '+r+' 0 1 0 '+(2*r)+' 0 a '+r+' '+r+' 0 1 0 '+(-2*r)+' 0';
 }
 const edges=[[],[]];
 for(let i=0;i<points.length;i++){
  const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)],p=points[i];
  const length=Math.hypot(b.x-a.x,b.y-a.y)||1,r=brushRadius(size,p.p,brush);
  const x=(b.y-a.y)*r/length,y=(a.x-b.x)*r/length;
  edges[0].push([p.x+x,p.y+y]);edges[1].push([p.x-x,p.y-y]);
 }
 const trace=edge=>{
  let path='';for(let i=1;i<edge.length-1;i++){
   const a=edge[i],b=edge[i+1];path+=' Q '+a.join(' ')+' '+((a[0]+b[0])/2)+' '+((a[1]+b[1])/2);
  }
  return path+' L '+edge.at(-1).join(' ');
 };
 edges[1].reverse();
 return 'M '+edges[0][0].join(' ')+trace(edges[0])+' L '+edges[1][0].join(' ')+trace(edges[1])+' Z';
}

export function workspace(host,{id,settings,onActivate,onError,onInteraction,signal}){
 const nativeContact=globalThis.AcademicStylus?.nativeContactEvents?.()===true;
 let legacyBarrel=false;
 if(!nativeContact){
  window.addEventListener('academic:stylus',ev=>{legacyBarrel=ev.detail?.eraser===true},{signal});
  window.addEventListener('blur',()=>{legacyBarrel=false},{signal});
 }
 const svg=document.createElementNS(SVG,'svg'), layer=document.createElementNS(SVG,'g'), overlay=document.createElementNS(SVG,'g');
 const handle=document.createElement('button');
 svg.classList.add('practice-ink');svg.setAttribute('aria-label','Personal Solution handwriting surface');svg.append(layer,overlay);
 handle.className='practice-resize';handle.type='button';handle.setAttribute('aria-label','Resize Solution');
 host.append(svg,handle);

 let record={strokes:[],height:minHeight},undo=[],redo=[],selection=new Set(),nodes=new Map(),active=null,drag=null,dirty=false,ready=false,stopped=false,timer=0,pending=Promise.resolve(),frame=0;
 const snapshot=()=>({height:record.height,strokes:[...record.strokes]});
 const flush=()=>{
  clearTimeout(timer);
  if(!dirty||!ready)return;
  const saved=snapshot();dirty=false;
  pending=pending.catch(()=>{}).then(()=>transaction('readwrite',id,saved)).catch(error=>{onError(error)});
 };
 const save=()=>{dirty=true;clearTimeout(timer);timer=setTimeout(flush,180)};
 function height(value){
  record.height=Math.max(minHeight, Math.ceil(bounds(record.strokes).bottom+margin)||0,value);
  svg.setAttribute('viewBox','0 0 '+pageWidth+' '+record.height);
  svg.style.aspectRatio=pageWidth+' / '+record.height;
 }
 function path(stroke){
  let el=nodes.get(stroke.id);
  if(!el){el=document.createElementNS(SVG,'path');nodes.set(stroke.id,el);layer.append(el)}
  el.setAttribute('fill',stroke.color);el.setAttribute('d',outline(stroke.points,stroke.size,stroke.brush));
  el.setAttribute('fill-opacity',stroke.brush==='pencil'?'.62':'1');
  el.classList.toggle('selected',selection.has(stroke.id));return el;
 }
 function draw(){
  cancelAnimationFrame(frame);frame=0;
  const ids=new Set(record.strokes.map(x=>x.id));
  for(const [id,el] of nodes)if(!ids.has(id)){el.remove();nodes.delete(id)}
  for(const stroke of record.strokes)path(stroke);
  redrawSelection();
 }
 function redrawSelection(){
  overlay.replaceChildren();
  const box=bounds(record.strokes.filter(s=>selection.has(s.id)));
  if(Number.isFinite(box.left)){
   const rect=document.createElementNS(SVG,'rect'),knob=document.createElementNS(SVG,'circle');
   for(const [k,v] of Object.entries({x:box.left,y:box.top,width:box.right-box.left,height:box.bottom-box.top}))rect.setAttribute(k,v);
   rect.classList.add('practice-lasso-box');rect.dataset.adjust='move';
   knob.setAttribute('cx',box.right);knob.setAttribute('cy',box.bottom);knob.setAttribute('r',17);
   knob.classList.add('practice-lasso-handle');knob.dataset.adjust='scale';overlay.append(rect,knob);
  }
  if(active?.tool==='lasso'&&active.points.length){
   const line=document.createElementNS(SVG,'polyline');line.setAttribute('points',active.points.map(p=>p.x+','+p.y).join(' '));line.classList.add('practice-lasso-trace');overlay.append(line);
  }
 }
 const load=transaction('readonly',id).then(value=>{
  if(stopped)return;
  if(value?.strokes&&Number.isFinite(value.height))record=value;
  ready=true;height(record.height);draw();
 }).catch(onError);
 height(record.height);
 function replace(value){record=value;height(record.height);selection.clear();draw();save()}
 function checkpoint(before){
  undo.push(before);if(undo.length>30)undo.shift();
  redo.length=0;save();
 }
 function points(event){
  const r=svg.getBoundingClientRect(),scale=pageWidth/r.width;
  const samples=event.getCoalescedEvents?.();
  return (samples?.length?samples:[event]).map(ev=>({
   x:Math.max(0,Math.min(pageWidth,(ev.clientX-r.left)*scale)),y:Math.max(0,(ev.clientY-r.top)*scale),p:ev.pointerType==='pen'?Math.max(.1,ev.pressure):.5
  }));
 }
 function toolFor(ev,pref){
  if(pref.tool==='pen'&&ev.pointerType==='pen'&&(ev.nativeEraser||(!ev.native&&legacyBarrel)||(ev.buttons&34)))return 'eraser';
  return pref.tool;
 }
 function beginStroke(a,p){
  const {color,size,brush}=a.pref;
  a.stroke={id:crypto.randomUUID(),color,size,brush,points:[p]};
  record.strokes.push(a.stroke);path(a.stroke);a.changed=true;
 }
 function start(ev){
  if(!ready||active||drag||ev.pointerType==='touch')return;
  const pref={...settings()},tool=toolFor(ev,pref);
  if(ev.button!==0&&!(ev.pointerType==='pen'&&tool==='eraser'))return;
  ev.preventDefault();onActivate();
  const p=points(ev)[0],adjust=tool==='eraser'?undefined:ev.target.dataset.adjust;
  const box=bounds(record.strokes.filter(s=>selection.has(s.id)));
  active={id:ev.pointerId,tool:adjust??tool,adjust,pref,before:snapshot(),points:[p],origin:p,last:p,box,changed:false};
  if(!ev.native)svg.setPointerCapture(ev.pointerId);
  onInteraction(true,ev.pointerType==='pen');
  if(active.tool==='pen'){
   selection.clear();beginStroke(active,p);redrawSelection();
  }else if(active.tool==='eraser'){
   if(erase(p))draw();
  }else if(active.tool==='lasso'){selection.clear();redrawSelection()}
 }
 function erase(p){
  const previous=record.strokes.length;
  record.strokes=record.strokes.filter(s=>!s.points.some((v,i)=>intersects(p,s.points[i-1]??v,v,s.size+14)));
  const changed=previous!==record.strokes.length;
  active.changed ||= changed;
  return changed;
 }
 function move(ev){
  if(active?.id!==ev.pointerId)return;
  const samples=points(ev),p=samples.at(-1),a=active;
  const tool=a.adjust??toolFor(ev,a.pref);
  if(tool!==a.tool){
   // A button press immediately after tip contact must not leave a pen dot.
   if(tool==='eraser'&&a.stroke?.points.length===1){
    record.strokes=record.strokes.filter(stroke=>stroke!==a.stroke);
    nodes.get(a.stroke.id)?.remove();nodes.delete(a.stroke.id);
    a.changed=record.height!==a.before.height||record.strokes.some((stroke,i)=>stroke!==a.before.strokes[i])||record.strokes.length!==a.before.strokes.length;
   }else if(a.stroke)path(a.stroke);
   a.stroke=null;a.tool=tool;a.last=samples[0];
   // A barrel-button release can fire a stationary pointermove.
   if(tool==='pen')return;
  }
  if(tool==='pen'){
   if(!a.stroke){
    if(sqDistance(a.last,p)<=1)return;
    beginStroke(a,a.last);
   }
   for(const point of samples){
    const last=a.stroke.points.at(-1);
    if(sqDistance(last,point)>1)a.stroke.points.push(point);
   }
   if(p.y>record.height-55)height(record.height+220);
   if(!frame)frame=requestAnimationFrame(()=>{frame=0;if(active?.stroke)path(active.stroke)});
   return;
  }
  if(tool==='eraser'){
   let changed=false;
   for(const point of samples){
    const from=a.last,steps=Math.max(1,Math.ceil(Math.sqrt(sqDistance(from,point))/12));
    for(let i=1;i<=steps;i++){
     changed=erase({x:from.x+(point.x-from.x)*i/steps,y:from.y+(point.y-from.y)*i/steps})||changed;
    }
    a.last=point;
   }
   if(changed)draw();
   return;
  }
  if(a.tool==='lasso'){a.points.push(...samples);redrawSelection();return}
  const box=a.box;
  const dx=Math.max(-box.left,Math.min(pageWidth-box.right,p.x-a.origin.x)),dy=Math.max(-box.top,p.y-a.origin.y);
  const f=a.tool==='scale'?Math.max(.25,Math.min(4,Math.min((p.x-box.left)/Math.max(1,box.right-box.left),(p.y-box.top)/Math.max(1,box.bottom-box.top),(pageWidth-box.left)/Math.max(1,box.right-box.left)))):1;
  const originals=new Map(a.before.strokes.map(stroke=>[stroke.id,stroke]));
  record.strokes=record.strokes.map(stroke=>{
   if(!selection.has(stroke.id))return stroke;
   const original=originals.get(stroke.id);
   const points=original.points.map(v=>({...v,x:Math.max(0,Math.min(pageWidth,a.tool==='move'?v.x+dx:box.left+(v.x-box.left)*f)),y:Math.max(0,a.tool==='move'?v.y+dy:box.top+(v.y-box.top)*f)}));
   return {...original,points,size:original.size*f};
  });
  a.changed=true;height(record.height);draw();
 }
 function end(ev){
  if(active?.id!==ev.pointerId)return;
  const a=active;active=null;onInteraction(false,ev.pointerType==='pen');
  if(ev.type==='pointercancel'){replace(a.before);return}
  if(a.tool==='lasso'&&a.points.length>=3){
   selection=new Set(record.strokes.filter(s=>s.points.some(p=>inside(p,a.points))).map(s=>s.id));
  }
  if(a.changed)checkpoint(a.before);
  draw();
 }
 svg.addEventListener('contextmenu',ev=>ev.preventDefault());
 function domPointer(handler){
  return ev=>{if(!nativeContact||ev.pointerType!=='pen')handler(ev)};
 }
 svg.addEventListener('pointerdown',domPointer(start));
 svg.addEventListener('pointermove',domPointer(move));
 for(const event of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(event,domPointer(end));
 if(nativeContact)window.addEventListener('academic:stylus-contact',ev=>{
  const {phase,pointer,samples,eraser}=ev.detail;
  const [x,y,p]=samples.at(-1)??[];
  if(phase==='down'&&!svg.contains(document.elementFromPoint(x,y)))return;
  if(phase!=='down'&&active?.id!==pointer)return;
  const input={native:true,pointerId:pointer,pointerType:'pen',nativeEraser:eraser,button:0,
   clientX:x,clientY:y,pressure:p,target:document.elementFromPoint(x??0,y??0)??svg,preventDefault(){},
   getCoalescedEvents:()=>samples.map(([clientX,clientY,pressure])=>({clientX,clientY,pressure,pointerType:'pen'}))};
  const previous=record.strokes.length,tool=active?.tool;
  if(phase==='down')start(input);
  else if(phase==='move'||(phase==='button'&&samples.length))move(input);
  else if(phase==='up'||phase==='cancel')end({...input,type:phase==='cancel'?'pointercancel':'pointerup'});
  if(samples.length&&((active&&tool!==active.tool)||record.strokes.length<previous)){
   const local=points(input).at(-1);
   window.dispatchEvent(new CustomEvent('academic:ink-diagnostic',{detail:
    'Canvas '+(active?.tool??phase)+' · '+Math.round(local.x)+', '+Math.round(local.y)+
    ' · strokes '+previous+' → '+record.strokes.length}));
  }
 },{signal});
 handle.onpointerdown=ev=>{
  if(active||drag||!ready)return;onActivate();handle.setPointerCapture(ev.pointerId);onInteraction(true,false);
  drag={id:ev.pointerId,y:ev.clientY,scale:pageWidth/svg.getBoundingClientRect().width,before:snapshot()};
 };
 handle.onpointermove=ev=>{
  if(drag?.id===ev.pointerId)height(drag.before.height+(ev.clientY-drag.y)*drag.scale);
 };
 let tap=0;
 handle.onpointerup=handle.onpointercancel=handle.onlostpointercapture=ev=>{
  if(drag?.id!==ev.pointerId)return;
  const {before,y}=drag;drag=null;onInteraction(false,false);
  if(ev.type!=='pointerup'){height(before.height);return}
  const now=performance.now();
  if(Math.abs(ev.clientY-y)<7){if(now-tap<330&&tap){height(minHeight);tap=0}else tap=now}
  else tap=0;
  if(record.height!==before.height)checkpoint(before);
 };
 handle.onkeydown=ev=>{if(ev.key==='ArrowUp'||ev.key==='ArrowDown'){ev.preventDefault();const before=snapshot();height(record.height+(ev.key==='ArrowDown'?60:-60));if(before.height!==record.height)checkpoint(before)}};
 return {
  load,flush,
  undo:()=>{if(active||drag||!undo.length)return;redo.push(record);replace(undo.pop())},
  redo:()=>{if(active||drag||!redo.length)return;undo.push(record);replace(redo.pop())},
  destroy:()=>{stopped=true;flush();cancelAnimationFrame(frame);if(active){const a=active;active=null;if(svg.hasPointerCapture(a.id))svg.releasePointerCapture(a.id)}}
 };
}
