// Compact, spec-driven SVG figure engine for reconstructed Notes visuals.
// Spec: {t:title?, ax:[x0,x1,y0,y1,xlab,ylab]?, img:'file'?, h:height?, el:[[op,...],...]}
// With ax, element coordinates are data units; otherwise raw units in a 400 x (h||260) box (y down).
import {escapeLabel as esc,labelFraction,svgLabelRuns} from './scientific-labels.mjs';

const C=Object.fromEntries(Object.entries({c:'#22d3ee',g:'#34d399',a:'#f59e0b',r:'#f43f5e',v:'#a78bfa',b:'#60a5fa',p:'#f472b6',o:'#fb923c',m:'#94a3b8'}).map(([k,v])=>[k,'var(--fig-'+k+','+v+')']));C.f='currentColor';
const col=k=>C[k]??k??C.f;
const fn=(args,body)=>{try{return new Function(...args,'with(Math){return ('+body+')}')}catch{return ()=>NaN}};
const labelWidth=(text,size)=>Array.from(String(text),c=>/[ilI.,:|]/.test(c)?.28:/[MW@]/.test(c)?.91:/\s/.test(c)?.33:.58).reduce((a,b)=>a+b,0)*size;
function flowLines(label, width, size){
 const lines=[];
 let line='';
 for(const part of String(label).match(/[^\s–-]+[–-]?|[–-]/gu)??[]){
  const next=line+(line&&!/[–-]$/.test(line)?' ':'')+part;
  if(line&&labelWidth(next,size)>width){lines.push(line);line=part;}else line=next;
 }
 if(line)lines.push(line);
 return lines;
}
let figSeq=0;
export function renderFigure(s){const cid='pc'+(++figSeq);
 const flow=s.el?.length===1&&s.el[0][0]==='flow'&&s.el[0][2]==='h';
 const W=400,H=flow?Math.min(s.h||260,98):s.h||260;
 const minimumTickSpace=(values,padding,multiplier)=>Math.max(...values.map(v=>labelWidth(+v.toFixed(2),10)*multiplier+padding));
 const P=s.ax?{
  l:Math.max(46,minimumTickSpace(s.ticks?.y??s.ax.slice(2,4),10,1)),
  r:Math.max(12,minimumTickSpace(s.ticks?.x??s.ax.slice(0,2),5,.5)),
  t:s.ax[5]?(labelFraction(s.ax[5])?38:34):12,
  b:labelFraction(s.ax[4])?43:34
 }:null;
 let o='',defs=new Set();
 let X=x=>x,Y=y=>y;
 if(s.ax){const[x0,x1,y0,y1]=s.ax;X=x=>P.l+(x-x0)/(x1-x0)*(W-P.l-P.r);Y=y=>H-P.b-(y-y0)/(y1-y0)*(H-P.t-P.b)}
 const markerId=c=>cid+'-arrow-'+c.replace(/\W/g,'');
 const mk=c=>{defs.add(c);return 'url(#'+markerId(c)+')'};
 const line=(x1,y1,x2,y2,c,d,w)=>'<line x1="'+X(x1)+'" y1="'+Y(y1)+'" x2="'+X(x2)+'" y2="'+Y(y2)+'" stroke="'+col(c)+'" stroke-width="'+(w||1.6)+'"'+(d?' stroke-dasharray="5 4"':'');
 const txt=(x,y,t,c,sz=11,an='middle',extra='')=>'<text x="'+x+'" y="'+y+'" fill="'+col(c)+'" font-size="'+sz+'" text-anchor="'+an+'" dominant-baseline="middle"'+extra+'>'+svgLabelRuns(t)+'</text>';
 function mathLabel(x,y,t,c='f',sz=11,an='middle'){
  const ratio=labelFraction(t);
  if(!ratio)return txt(x,y,t,c,sz,an);
  const [numerator,denominator,prefix]=ratio;
  const size=sz*.86,width=Math.max(labelWidth(numerator,size),labelWidth(denominator,size))+3;
  const lead=prefix?labelWidth(prefix,sz)+5:0;
  const start=x-(an==='start'?0:an==='end'?width+lead:(width+lead)/2);
  const cx=start+lead+width/2;
  return '<g role="img" aria-label="'+esc(t.replace(/_/g,' '))+'" class="figure-fraction">'+
   (prefix?txt(start,y,prefix,c,sz,'start'):'')+
   txt(cx,y-(/_/.test(numerator)?9:6),numerator,c,size)+txt(cx,y+7,denominator,c,size)+
   '<line x1="'+(cx-width/2)+'" x2="'+(cx+width/2)+'" y1="'+y+'" y2="'+y+'" stroke="'+col(c)+'"/></g>';
 }
 if(s.img)o+='<image href="'+s.img+'" x="0" y="0" width="'+W+'" height="'+H+'" preserveAspectRatio="xMidYMid slice"/>';
 if(s.ax){const[x0,x1,y0,y1,xl,yl]=s.ax;const zx=Math.min(Math.max(0,x0),x1),zy=Math.min(Math.max(0,y0),y1);
  o+=line(x0,zy,x1,zy,'m')+'/>'+line(zx,y0,zx,y1,'m')+'/>';
  const ticks=' class="figure-axis-tick"';
  for(const v of s.ticks?.x??[x0,x1])o+=txt(X(v),H-P.b+12,+v.toFixed(2),'m',10,'middle',ticks);
  for(const v of s.ticks?.y??[y0,y1])o+=txt(P.l-4,Y(v),+v.toFixed(2),'m',10,'end',ticks);
  if(xl)o+='<g class="figure-axis-label">'+mathLabel(W-P.r,H-(labelFraction(xl)?16:10),xl,'f',11,'end')+'</g>';
  if(yl)o+='<g class="figure-axis-label">'+mathLabel(6,labelFraction(yl)?16:12,yl,'f',11,'start')+'</g>'}
 const elements=s.el??[];
 const explicitLabels=elements.filter(([op])=>op==='t');
 const rectangles=elements.filter(([op,,,,,,,label])=>op==='r'&&label);
 const curveLabels=[];
 function rectLabel(x,y,w,h,label){
  const px=X(x+w/2),py=Y(y+h/2),halfHeight=Math.abs(Y(y+h)-Y(y))/2;
  // Put larger, concentric component labels above the enclosed component.
  const enclosed=rectangles.find(([,rx,ry,rw,rh,,,other])=>
   other!==label&&rh<h&&Math.abs(X(rx+rw/2)-px)<1&&Math.abs(Y(ry+rh/2)-py)<1);
  const nestedOffset=enclosed?Math.min(halfHeight-8,Math.abs(Y(enclosed[4])-Y(0))/2+12):0;
  // Older chapter data can place an explicit label at the center of a
  // labelled rectangle. Offset the implicit label so both remain readable.
  const explicit=explicitLabels.some(([,tx,ty,text])=>
   text!==label&&Math.abs(X(tx)-px)<1&&Math.abs(Y(ty)-py)<1);
  const offset=Math.max(nestedOffset,explicit?(halfHeight>=27?17:halfHeight+9):0);
  const room=Math.abs(X(x+w)-X(x))-8,need=labelWidth(label,11);
  return txt(px,py-offset,label,'f',need>room?Math.max(8,+(11*room/need).toFixed(1)):11);
 }
 function curveLabel(f,x0,x1,preferred,label,color){
  const positions=[preferred,...[.64,.39,.22,.54,.12].map(t=>x0+(x1-x0)*t)];
  const half=Math.min(80,String(label).length*2.9);
  const valid=positions.map(x=>[X(x),Y(f(x))-10])
   .filter(([x,y])=>Number.isFinite(x)&&Number.isFinite(y)&&
     x-half>=P.l&&x+half<=W-P.r&&y>=P.t+3&&y<=H-P.b+5);
  const pos=valid.find(([x,y])=>!curveLabels.some(other=>
   Math.abs(other.x-x)<other.half+half+4&&Math.abs(other.y-y)<15))??valid[0];
  const fallback=[Math.min(W-P.r-half,Math.max(P.l+half,X(preferred))),
   Math.min(H-P.b+5,Math.max(P.t+3,Y(f(preferred))-10))];
  const [x,y]=pos??fallback;
  if(!Number.isFinite(y))return txt(x,P.t+3,label,color,11);
  curveLabels.push({x,y,half});
  return txt(x,y,label,color,11);
 }
 for(const e of elements){const[op,...a]=e;
  if(op==='fn'){const f=fn(['x'],a[0]);const q=a.slice(3),fl=q.length>=4;const[x0,x1]=fl?[q[0],q[1]]:[s.ax[0],s.ax[1]];const dsh=fl?q[2]:q[0],LX=fl?q[3]:q[1];let d='',pen=0;for(let i=0;i<=240;i++){const x=x0+(x1-x0)*i/240,y=f(x);if(!isFinite(y)||y<s.ax[2]-(s.ax[3]-s.ax[2])||y>s.ax[3]+(s.ax[3]-s.ax[2])){pen=0;continue}d+=(pen?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1);pen=1}
   o+='<path d="'+d+'" fill="none" stroke="'+col(a[1])+'" stroke-width="2"'+(dsh?' stroke-dasharray="6 4"':'')+''+(s.ax?' clip-path="url(#'+cid+')"':'')+'/>';if(a[2]){const lx=LX??(x0+(x1-x0)*.82);o+=curveLabel(f,x0,x1,lx,a[2],a[1])}}
  else if(op==='par'){const fx=fn(['t'],a[0]),fy=fn(['t'],a[1]);let d='';for(let i=0;i<=240;i++){const t=a[2]+(a[3]-a[2])*i/240;d+=(i?'L':'M')+X(fx(t)).toFixed(1)+' '+Y(fy(t)).toFixed(1)}o+='<path d="'+d+'" fill="none" stroke="'+col(a[4])+'" stroke-width="2"'+(s.ax?' clip-path="url(#'+cid+')"':'')+''+(a[6]?' marker-end="'+mk(col(a[4]))+'"':'')+'/>';if(a[5])o+=txt(X(fx(a[3]))+4,Y(fy(a[3]))-8,a[5],a[4],11,'start')}
  else if(op==='field'||op==='vf'){const f=op==='field'?null:[fn(['x','y'],a[0]),fn(['x','y'],a[1])],g=op==='field'?fn(['x','y'],a[0]):null;const[x0,x1,y0,y1]=s.ax,n=a[op==='field'?1:2]||15;
   for(let i=0;i<=n;i++)for(let j=0;j<=Math.round(n*.65);j++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*j/Math.round(n*.65);let u,v;if(g){u=1;v=g(x,y)}else{u=f[0](x,y);v=f[1](x,y)}
    const px=u*(W-P.l-P.r)/(x1-x0),py=-v*(H-P.t-P.b)/(y1-y0),L=Math.hypot(px,py)||1,s2=7/L;if(!isFinite(L))continue;
    o+='<line x1="'+(X(x)-px*s2).toFixed(1)+'" y1="'+(Y(y)-py*s2).toFixed(1)+'" x2="'+(X(x)+px*s2).toFixed(1)+'" y2="'+(Y(y)+py*s2).toFixed(1)+'" stroke="'+C.m+'" stroke-width="1.1"'+(g?'':' marker-end="'+mk(C.m)+'"')+'/>'}}
  else if(op==='l')o+=line(a[0],a[1],a[2],a[3],a[4],a[5],a[6])+'/>';
  else if(op==='ar'){o+=line(a[0],a[1],a[2],a[3],a[4],a[6],a[7]||2)+' marker-end="'+mk(col(a[4]))+'"/>';if(a[5])o+=txt((X(a[0])+X(a[2]))/2+(a[8]||0),(Y(a[1])+Y(a[3]))/2-(a[9]??8),a[5],a[4],11)}
  else if(op==='pt'){o+='<circle cx="'+X(a[0])+'" cy="'+Y(a[1])+'" r="3.5" fill="'+col(a[3]||'a')+'"/>';if(a[2])o+=txt(X(a[0])+(a[4]??0),Y(a[1])-(a[5]??11),a[2],a[3]||'a',11)}
  else if(op==='t')o+=mathLabel(X(a[0]),Y(a[1]),a[2],a[3],a[4],a[5]);
  else if(op==='r'){o+='<rect x="'+Math.min(X(a[0]),X(a[0]+a[2]))+'" y="'+Math.min(Y(a[1]),Y(a[1]+a[3]))+'" width="'+Math.abs(X(a[0]+a[2])-X(a[0]))+'" height="'+Math.abs(Y(a[1]+a[3])-Y(a[1]))+'" rx="'+(a[7]??4)+'" fill="'+(a[5]?col(a[5]):'none')+'" fill-opacity="'+(a[5]?.22:0)+'" stroke="'+col(a[4])+'" stroke-width="1.6"/>';if(a[6])o+=rectLabel(a[0],a[1],a[2],a[3],a[6])}
  else if(op==='c'){o+='<circle cx="'+X(a[0])+'" cy="'+Y(a[1])+'" r="'+(s.ax?Math.abs(X(a[0]+a[2])-X(a[0])):a[2])+'" fill="'+(a[4]?col(a[4]):'none')+'" fill-opacity=".25" stroke="'+col(a[3])+'" stroke-width="1.6"/>';if(a[5])o+=txt(X(a[0]),Y(a[1]),a[5],'f',11)}
  else if(op==='pg'){o+='<polygon points="'+a[0].map((v,i)=>i%2?Y(v):X(v)).join(' ')+'" fill="'+(a[2]?col(a[2]):'none')+'" fill-opacity=".25" stroke="'+col(a[1])+'" stroke-width="1.6"/>'}
  else if(op==='pl'){o+='<polyline points="'+a[0].map((v,i)=>i%2?Y(v):X(v)).join(' ')+'" fill="none" stroke="'+col(a[1])+'" stroke-width="'+(a[3]||2)+'"'+(a[2]?' stroke-dasharray="5 4"':'')+'/>'}
  else if(op==='flow'){
   const [labs,dir,c]=a,n=labs.length,v=dir!=='h',gap=13;
   const bw=v?Math.min(300,W-40):(W-16-(n-1)*gap)/n;
   const bh=v?Math.min(34,(H-12-(n-1)*gap)/n):Math.min(66,H-12);
   labs.forEach((label,i)=>{
    const x=v?(W-bw)/2:8+i*(bw+gap);
    const y=v?(H-(n*bh+(n-1)*gap))/2+i*(bh+gap):(H-bh)/2;
    const cc=Array.isArray(c)?c[i%c.length]:(c||'c');
    const size=v?11:10, rows=flowLines(label,bw-11,size);
    o+='<rect class="figure-flow-node" x="'+x+'" y="'+y+'" width="'+bw+'" height="'+bh+'" rx="4" fill="'+col(cc)+'" fill-opacity=".14" stroke="'+col(cc)+'" stroke-width="1.25"/>';
    rows.forEach((part,j)=>{
     const length=labelWidth(part,size)>bw-10?' textLength="'+(bw-10)+'" lengthAdjust="spacingAndGlyphs"':'';
     o+=txt(x+bw/2,y+bh/2+(j-(rows.length-1)/2)*(size+7),part,'f',size,'middle',' class="figure-flow-label"'+length);
    });
    if(i<n-1)o+=v?line(W/2,y+bh+1,W/2,y+bh+gap-2,'m',0,1.1)+' marker-end="'+mk(C.m)+'"/>':line(x+bw+1,H/2,x+bw+gap-2,H/2,'m',0,1.1)+' marker-end="'+mk(C.m)+'"/>';
   });
  }
  else if(op==='spring'||op==='res'){const[x1,y,x2,c,lab]=a,n=op==='res'?6:8,w=(x2-x1),amp=op==='res'?6:8;let d='M'+X(x1)+' '+Y(y)+' L'+X(x1+w*.12)+' '+Y(y);for(let i=0;i<n;i++)d+=' L'+X(x1+w*(.12+.76*(i+.5)/n))+' '+(Y(y)+(i%2?amp:-amp));d+=' L'+X(x1+w*.88)+' '+Y(y)+' L'+X(x2)+' '+Y(y);
   o+='<path d="'+d+'" fill="none" stroke="'+col(c||'c')+'" stroke-width="1.8"/>';if(lab)o+=txt((X(x1)+X(x2))/2,Y(y)-16,lab,c||'c',11)}
  else if(op==='damper'){const[x1,y,x2,c,lab]=a,m=(X(x1)+X(x2))/2;o+=line(x1,y,(x1+x2)/2,y,c||'o')+'/><rect x="'+(m-14)+'" y="'+(Y(y)-9)+'" width="26" height="18" fill="none" stroke="'+col(c||'o')+'" stroke-width="1.8"/><line x1="'+(m-4)+'" y1="'+(Y(y)-7)+'" x2="'+(m-4)+'" y2="'+(Y(y)+7)+'" stroke="'+col(c||'o')+'" stroke-width="2.5"/>'+line(x2,y,x2,y,c||'o')+'/><line x1="'+(m-4)+'" y1="'+Y(y)+'" x2="'+X(x2)+'" y2="'+Y(y)+'" stroke="'+col(c||'o')+'" stroke-width="1.8"/>';if(lab)o+=txt(m,Y(y)+20,lab,c||'o',11)}
  else if(op==='wall'){const[x,y0,y1]=a;o+=line(x,y0,x,y1,'f',0,3)+'/>';for(let y=Y(y0);y<Y(y1);y+=8)o+='<line x1="'+X(x)+'" y1="'+y+'" x2="'+(X(x)-7)+'" y2="'+(y+7)+'" stroke="'+C.m+'"/>'}
  else if(op==='cap'){const[x,y,c,lab]=a;o+='<line x1="'+(X(x)-12)+'" y1="'+(Y(y)-4)+'" x2="'+(X(x)+12)+'" y2="'+(Y(y)-4)+'" stroke="'+col(c||'c')+'" stroke-width="2.5"/><line x1="'+(X(x)-12)+'" y1="'+(Y(y)+4)+'" x2="'+(X(x)+12)+'" y2="'+(Y(y)+4)+'" stroke="'+col(c||'c')+'" stroke-width="2.5"/>';if(lab)o+=txt(X(x)+26,Y(y),lab,c||'c',11)}
  else if(op==='ind'){const[x1,y,x2,c,lab]=a,n=4,w=(X(x2)-X(x1))/n;let d='M'+X(x1)+' '+Y(y);for(let i=0;i<n;i++)d+=' a'+w/2+' '+w/2+' 0 0 1 '+w+' 0';o+='<path d="'+d+'" fill="none" stroke="'+col(c||'g')+'" stroke-width="1.8"/>';if(lab)o+=txt((X(x1)+X(x2))/2,Y(y)-w/2-10,lab,c||'g',11)}
  else if(op==='src'){const[x,y,lab,ac]=a,current=/^(I|Current)/.test(lab||'');o+='<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="14" fill="none" stroke="currentColor" stroke-width="1.6"/>'+(current&&!ac?line(x,y+8,x,y-8,'f',1.6)+' marker-end="'+mk(col('f'))+'"/>':txt(X(x),Y(y),ac?'~':'±','f',12))+(lab?txt(X(x)-19,Y(y),lab,'f',11,'end'):'')}
  else if(op==='bars'){const[items,max,unit]=a;const bh=Math.min(22,(H-20)/items.length-6),left=Math.max(102,...items.map(([lab])=>labelWidth(lab,10)+14)),span=W-left-Math.max(48,...items.map(([,v])=>labelWidth(v+(unit||''),10)+12));items.forEach(([lab,v,c],i)=>{const y=10+i*(bh+6),w=span*v/max;o+=txt(left-6,y+bh/2,lab,'f',10,'end')+'<rect x="'+left+'" y="'+y+'" width="'+span+'" height="'+bh+'" rx="4" fill="'+C.m+'" fill-opacity=".15"/><rect x="'+left+'" y="'+y+'" width="'+w+'" height="'+bh+'" rx="4" fill="'+col(c||'c')+'" fill-opacity=".75"/>'+txt(left+4+w,y+bh/2,v+(unit||''),'f',10,'start')})}
  else if(op==='stem'){const[pts,c]=a;for(const[x,y]of pts)o+=line(x,0,x,y,c||'v')+'/><circle cx="'+X(x)+'" cy="'+Y(y)+'" r="3.5" fill="'+col(c||'v')+'"/>'}
  else if(op==='shade'){const f=fn(['x'],a[0]),g=fn(['x'],a[1]);const[x0,x1]=[a[2],a[3]];let up=[],dn=[];for(let i=0;i<=120;i++){const x=x0+(x1-x0)*i/120;up.push(X(x).toFixed(1)+','+Y(f(x)).toFixed(1));dn.unshift(X(x).toFixed(1)+','+Y(g(x)).toFixed(1))}o+='<polygon points="'+up.concat(dn).join(' ')+'" fill="'+col(a[4]||'c')+'" fill-opacity=".28" stroke="none"/>';if(a[5])o+=txt(X((x0+x1)/2),Y((f((x0+x1)/2)+g((x0+x1)/2))/2),a[5],'f',11)}
  else if(op==='sc'){const[n,fx,fy,c,seed]=a;let s0=seed||7;const rnd=()=>(s0=(s0*16807)%2147483647)/2147483647;const gx=fn(['i','u','v','w'],fx),gy=fn(['i','u','v','w','x'],fy);for(let i=0;i<n;i++){const u=rnd(),v=rnd(),w=rnd(),x=gx(i,u,v,w);o+='<circle cx="'+X(x).toFixed(1)+'" cy="'+Y(gy(i,u,v,w,x)).toFixed(1)+'" r="2.6" fill="'+col(c||'c')+'" fill-opacity=".8"/>'}}
  else if(op==='tbl'){const[rows,x0,y0,cw,rh]=a;rows.forEach((r,i)=>r.forEach((t,j)=>{const x=(x0||10)+j*(cw||60),y=(y0||10)+i*(rh||22);o+='<rect x="'+x+'" y="'+y+'" width="'+(cw||60)+'" height="'+(rh||22)+'" fill="'+(i===0?C.v:'none')+'" fill-opacity=".18" stroke="'+C.m+'"/>'+txt(x+(cw||60)/2,y+(rh||22)/2,t,'f',10)}))}
  else if(op==='lab'){const[x,y,t,an]=a;const w=labelWidth(t,11)+12;const x0=an==='start'?x:an==='end'?x-w:x-w/2;o+='<rect x="'+x0+'" y="'+(y-10)+'" width="'+w+'" height="20" rx="5" fill="var(--gallery-paper,#171b22)" stroke="'+C.m+'"/>'+txt(x0+w/2,y,t,'f',11)}
  else if(op==='leg'){a[0].forEach(([c,t],i)=>{o+='<rect x="'+(W-120)+'" y="'+(16+i*15)+'" width="10" height="3" fill="'+col(c)+'"/>'+txt(W-104,17+i*15,t,'f',10,'start')})}
 }
 const d=[...defs].map(c=>'<marker id="'+markerId(c)+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="'+c+'"/></marker>').join('');
 const clip=s.ax?'<clipPath id="'+cid+'"><rect x="'+P.l+'" y="'+P.t+'" width="'+(W-P.l-P.r)+'" height="'+(H-P.t-P.b)+'"/></clipPath>':'';
 return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="'+esc(s.t||'figure')+'" style="max-width:560px;font-family:system-ui,sans-serif"><defs>'+d+clip+'</defs>'+o+'</svg>';
}

const slidePositions=[0,7,-7,14,-14,22,-22,31,-31,42,-42];
// Sample curves and connectors so labels can be moved off them. Thin grid strokes are ignored.
function strokeSamples(svg){
 const out=[];
 for(const n of svg.querySelectorAll('path,polyline,line,circle,ellipse,rect,polygon')){
  if(n.closest('defs,marker,.figure-fraction')||!n.getTotalLength)continue;
  if(n.getAttribute('stroke')==='none'||+(n.getAttribute('stroke-width')??0)<1.05)continue;
  let length=0;try{length=n.getTotalLength()}catch{continue}
  const count=Math.min(160,Math.ceil(length/5));
  for(let i=0;i<=count&&length;i++){const q=n.getPointAtLength(length*i/count);out.push([q.x,q.y])}
  if(out.length>2500)break;
 }
 return out;
}
const crossings=(r,samples)=>{let hits=0;for(const [x,y] of samples)if(x>r.x+1&&x<r.x+r.width-1&&y>r.y+r.height*.2&&y<r.y+r.height*.8)hits++;return hits};
const bounds=(box,dx,dy)=>({x:box.x+dx,y:box.y+dy,width:box.width,height:box.height});
function interference(a,b){
 const width=Math.min(a.x+a.width,b.x+b.width)-Math.max(a.x,b.x);
 const height=Math.min(a.y+a.height,b.y+b.height)-Math.max(a.y,b.y);
 return width>1&&height>2?width*height:0;
}
function touchesArrow(rect,line){
 const [x1,y1,x2,y2]=line;
 // Slab intersection against the visible segment, including the arrow tip.
 let lo=0,hi=1;
 for(const [start,delta,min,max] of [[x1,x2-x1,rect.x-2,rect.x+rect.width+2],[y1,y2-y1,rect.y-2,rect.y+rect.height+2]]){
  if(!delta){if(start<min||start>max)return false;continue;}
  const ta=(min-start)/delta,tb=(max-start)/delta;
  lo=Math.max(lo,Math.min(ta,tb));hi=Math.min(hi,Math.max(ta,tb));
  if(hi<lo)return false;
 }
 return true;
}

// Read actual glyph bounds because author-space estimates miss subscripts,
// font differences and nearby labels. Shift text only, keeping geometry fixed.
export function measureFigureLabels(svg){
 const box=svg.viewBox.baseVal;
 const occupancy=[];
 const shifts=[];
 const points=[...svg.querySelectorAll('line[marker-end]')].map(n=>['x1','y1','x2','y2'].map(k=>+n.getAttribute(k)));
 const arrows=points.length<=36?points:[];
 const samples=strokeSamples(svg);
 const labels=[...svg.querySelectorAll('.figure-axis-tick,.figure-flow-label,.figure-axis-label,.figure-fraction:not(.figure-axis-label *)'),
  ...svg.querySelectorAll('text:not(.figure-axis-tick,.figure-flow-label,.figure-axis-label text,.figure-fraction text)')];
 for(const node of labels){
  const shape=node.getBBox();
  if(!shape.width||!shape.height)continue;
  const xMin=box.x+2,xMax=box.x+box.width-shape.width-2;
  const yMin=box.y+2,yMax=box.y+box.height-shape.height-2;
  const clamp=(n,min,max)=>Math.max(min,Math.min(n,max));
  if(node.matches('.figure-flow-label, .figure-axis-tick,.figure-axis-label')){
   const dx=clamp(shape.x,xMin,xMax)-shape.x,dy=clamp(shape.y,yMin,yMax)-shape.y;
   occupancy.push(bounds(shape,dx,dy));
   if(Math.abs(dx)>.1||Math.abs(dy)>.1)shifts.push([node,dx,dy]);
   continue;
  }
  const candidates=[];
  for(const dy of slidePositions)for(const dx of [0,-8,8,-16,16,-28,28,-42,42]){
   const moveX=clamp(shape.x+dx,xMin,xMax)-shape.x;
   const moveY=clamp(shape.y+dy,yMin,yMax)-shape.y;
   candidates.push([moveX,moveY]);
  }
  let bestCost=Infinity,best=candidates[0];
  for(const [dx,dy] of candidates){
   const next=bounds(shape,dx,dy);
   const distance=Math.hypot(dx,dy);
   const cost=distance+occupancy.reduce((sum,other)=>sum+interference(next,other)*4,0)+
    arrows.reduce((sum,arrow)=>sum+(touchesArrow(next,arrow)?32:0),0)+
    Math.min(10,crossings(next,samples))*24;
   if(cost<bestCost){bestCost=cost;best=[dx,dy];}
   if(!cost)break;
  }
  const [dx,dy]=best;
  occupancy.push(bounds(shape,dx,dy));
  if(Math.abs(dx)>.1||Math.abs(dy)>.1)shifts.push([node,dx,dy]);
 }
 return shifts;
}

let figureFrame=0;
const pendingFigures=new Set();
// A label centred in a box must stay inside it: reduce its size (never below 8 units).
export function fitBoxLabels(svg){
 const rects=[...svg.querySelectorAll('rect')].filter(r=>!r.closest('defs,marker')&&+(r.getAttribute('stroke-width')??0)>=1.05).map(r=>r.getBBox());
 const sizes=[];
 for(const node of svg.querySelectorAll('text:not(.figure-axis-tick,.figure-flow-label,.figure-axis-label text,.figure-fraction text)')){
  const t=node.getBBox();if(!t.width)continue;
  const cx=t.x+t.width/2,cy=t.y+t.height/2;
  const host=rects.filter(r=>cx>r.x&&cx<r.x+r.width&&cy>r.y&&cy<r.y+r.height&&Math.abs(cx-r.x-r.width/2)<8)
   .sort((a,b)=>a.width*a.height-b.width*b.height)[0];
  if(!host||host.height<14||t.width<=host.width-4)continue;
  const size=+(node.getAttribute('font-size')??11);
  sizes.push([node,Math.max(8,size*(host.width-6)/t.width)]);
 }
 for(const [node,size] of sizes)node.setAttribute('font-size',size.toFixed(1));
}
export function mountFigure(spec,host){
 host.innerHTML=renderFigure(spec);
 pendingFigures.add(host.firstElementChild);
 if(figureFrame)return;
 figureFrame=requestAnimationFrame(()=>{
  figureFrame=0;
  const figures=[...pendingFigures].filter(svg=>svg?.isConnected);figures.forEach(fitBoxLabels);
  const shifts=figures.flatMap(measureFigureLabels);
  pendingFigures.clear();
  for(const [label,x,y] of shifts)label.setAttribute('transform','translate('+x.toFixed(2)+' '+y.toFixed(2)+')');
 });
}
