// Compact, spec-driven SVG figure engine for reconstructed Notes visuals.
// Spec: {t:title?, ax:[x0,x1,y0,y1,xlab,ylab]?, img:'file'?, h:height?, el:[[op,...],...]}
// With ax, element coordinates are data units; otherwise raw units in a 400 x (h||260) box (y down).
const C=Object.fromEntries(Object.entries({c:'#22d3ee',g:'#34d399',a:'#f59e0b',r:'#f43f5e',v:'#a78bfa',b:'#60a5fa',p:'#f472b6',o:'#fb923c',m:'#94a3b8'}).map(([k,v])=>[k,'var(--fig-'+k+','+v+')']));C.f='currentColor';
const col=k=>C[k]??k??C.f;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const fn=(args,body)=>{try{return new Function(...args,'with(Math){return ('+body+')}')}catch{return ()=>NaN}};
let figSeq=0;
export function renderFigure(s){const cid='pc'+(++figSeq);
 const W=400,H=s.h||260,P=s.ax?{l:46,r:12,t:12,b:34}:null;let o='',defs=new Set();
 let X=x=>x,Y=y=>y;
 if(s.ax){const[x0,x1,y0,y1]=s.ax;X=x=>P.l+(x-x0)/(x1-x0)*(W-P.l-P.r);Y=y=>H-P.b-(y-y0)/(y1-y0)*(H-P.t-P.b)}
 const markerId=c=>cid+'-arrow-'+c.replace(/\W/g,'');
 const mk=c=>{defs.add(c);return 'url(#'+markerId(c)+')'};
 const line=(x1,y1,x2,y2,c,d,w)=>'<line x1="'+X(x1)+'" y1="'+Y(y1)+'" x2="'+X(x2)+'" y2="'+Y(y2)+'" stroke="'+col(c)+'" stroke-width="'+(w||1.6)+'"'+(d?' stroke-dasharray="5 4"':'');
 const txt=(x,y,t,c,sz,an)=>'<text x="'+x+'" y="'+y+'" fill="'+col(c)+'" font-size="'+(sz||11)+'" text-anchor="'+(an||'middle')+'" dominant-baseline="middle">'+esc(t)+'</text>';
 if(s.img)o+='<image href="'+s.img+'" x="0" y="0" width="'+W+'" height="'+H+'" preserveAspectRatio="xMidYMid slice"/>';
 if(s.ax){const[x0,x1,y0,y1,xl,yl]=s.ax;const zx=Math.min(Math.max(0,x0),x1),zy=Math.min(Math.max(0,y0),y1);
  o+=line(x0,zy,x1,zy,'m')+'/>'+line(zx,y0,zx,y1,'m')+'/>';
  for(const[v,isx]of [[x0,1],[x1,1],[y0,0],[y1,0]])o+=isx?txt(X(v),H-P.b+12,+v.toFixed(2),'m',9):txt(P.l-4,Y(v),+v.toFixed(2),'m',9,'end');
  if(xl)o+=txt(W-P.r,H-6,xl,'f',11,'end');if(yl)o+=txt(6,8,yl,'f',11,'start')}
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
  return txt(px,py-offset,label,'f',11);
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
  else if(op==='t')o+=txt(X(a[0]),Y(a[1]),a[2],a[3],a[4],a[5]);
  else if(op==='r'){o+='<rect x="'+Math.min(X(a[0]),X(a[0]+a[2]))+'" y="'+Math.min(Y(a[1]),Y(a[1]+a[3]))+'" width="'+Math.abs(X(a[0]+a[2])-X(a[0]))+'" height="'+Math.abs(Y(a[1]+a[3])-Y(a[1]))+'" rx="'+(a[7]??4)+'" fill="'+(a[5]?col(a[5]):'none')+'" fill-opacity="'+(a[5]?.22:0)+'" stroke="'+col(a[4])+'" stroke-width="1.6"/>';if(a[6])o+=rectLabel(a[0],a[1],a[2],a[3],a[6])}
  else if(op==='c'){o+='<circle cx="'+X(a[0])+'" cy="'+Y(a[1])+'" r="'+(s.ax?Math.abs(X(a[0]+a[2])-X(a[0])):a[2])+'" fill="'+(a[4]?col(a[4]):'none')+'" fill-opacity=".25" stroke="'+col(a[3])+'" stroke-width="1.6"/>';if(a[5])o+=txt(X(a[0]),Y(a[1]),a[5],'f',11)}
  else if(op==='pg'){o+='<polygon points="'+a[0].map((v,i)=>i%2?Y(v):X(v)).join(' ')+'" fill="'+(a[2]?col(a[2]):'none')+'" fill-opacity=".25" stroke="'+col(a[1])+'" stroke-width="1.6"/>'}
  else if(op==='pl'){o+='<polyline points="'+a[0].map((v,i)=>i%2?Y(v):X(v)).join(' ')+'" fill="none" stroke="'+col(a[1])+'" stroke-width="'+(a[3]||2)+'"'+(a[2]?' stroke-dasharray="5 4"':'')+'/>'}
  else if(op==='flow'){const[labs,dir,c]=a;const n=labs.length,v=dir!=='h',bw=v?Math.min(300,W-40):(W-20)/n-14,bh=v?Math.min(34,(H-10)/n-12):46;
   labs.forEach((t,i)=>{const x=v?(W-bw)/2:10+i*(bw+14),y=v?6+i*(bh+12):(H-bh)/2;const cc=Array.isArray(c)?c[i%c.length]:(c||'c');
    o+='<rect x="'+x+'" y="'+y+'" width="'+bw+'" height="'+bh+'" rx="7" fill="'+col(cc)+'" fill-opacity=".18" stroke="'+col(cc)+'" stroke-width="1.5"/>'+txt(x+bw/2,y+bh/2,t,'f',v?11:10);
    if(i<n-1)o+=v?line(W/2,y+bh,W/2,y+bh+11,'m')+' marker-end="'+mk(C.m)+'"/>':line(x+bw,H/2,x+bw+13,H/2,'m')+' marker-end="'+mk(C.m)+'"/>'})}
  else if(op==='spring'||op==='res'){const[x1,y,x2,c,lab]=a,n=op==='res'?6:8,w=(x2-x1),amp=op==='res'?6:8;let d='M'+X(x1)+' '+Y(y)+' L'+X(x1+w*.12)+' '+Y(y);for(let i=0;i<n;i++)d+=' L'+X(x1+w*(.12+.76*(i+.5)/n))+' '+(Y(y)+(i%2?amp:-amp));d+=' L'+X(x1+w*.88)+' '+Y(y)+' L'+X(x2)+' '+Y(y);
   o+='<path d="'+d+'" fill="none" stroke="'+col(c||'c')+'" stroke-width="1.8"/>';if(lab)o+=txt((X(x1)+X(x2))/2,Y(y)-16,lab,c||'c',11)}
  else if(op==='damper'){const[x1,y,x2,c,lab]=a,m=(X(x1)+X(x2))/2;o+=line(x1,y,(x1+x2)/2,y,c||'o')+'/><rect x="'+(m-14)+'" y="'+(Y(y)-9)+'" width="26" height="18" fill="none" stroke="'+col(c||'o')+'" stroke-width="1.8"/><line x1="'+(m-4)+'" y1="'+(Y(y)-7)+'" x2="'+(m-4)+'" y2="'+(Y(y)+7)+'" stroke="'+col(c||'o')+'" stroke-width="2.5"/>'+line(x2,y,x2,y,c||'o')+'/><line x1="'+(m-4)+'" y1="'+Y(y)+'" x2="'+X(x2)+'" y2="'+Y(y)+'" stroke="'+col(c||'o')+'" stroke-width="1.8"/>';if(lab)o+=txt(m,Y(y)+20,lab,c||'o',11)}
  else if(op==='wall'){const[x,y0,y1]=a;o+=line(x,y0,x,y1,'f',0,3)+'/>';for(let y=Y(y0);y<Y(y1);y+=8)o+='<line x1="'+X(x)+'" y1="'+y+'" x2="'+(X(x)-7)+'" y2="'+(y+7)+'" stroke="'+C.m+'"/>'}
  else if(op==='cap'){const[x,y,c,lab]=a;o+='<line x1="'+(X(x)-12)+'" y1="'+(Y(y)-4)+'" x2="'+(X(x)+12)+'" y2="'+(Y(y)-4)+'" stroke="'+col(c||'c')+'" stroke-width="2.5"/><line x1="'+(X(x)-12)+'" y1="'+(Y(y)+4)+'" x2="'+(X(x)+12)+'" y2="'+(Y(y)+4)+'" stroke="'+col(c||'c')+'" stroke-width="2.5"/>';if(lab)o+=txt(X(x)+26,Y(y),lab,c||'c',11)}
  else if(op==='ind'){const[x1,y,x2,c,lab]=a,n=4,w=(X(x2)-X(x1))/n;let d='M'+X(x1)+' '+Y(y);for(let i=0;i<n;i++)d+=' a'+w/2+' '+w/2+' 0 0 1 '+w+' 0';o+='<path d="'+d+'" fill="none" stroke="'+col(c||'g')+'" stroke-width="1.8"/>';if(lab)o+=txt((X(x1)+X(x2))/2,Y(y)-w/2-10,lab,c||'g',11)}
  else if(op==='src'){const[x,y,lab,ac]=a;o+='<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="14" fill="none" stroke="currentColor" stroke-width="1.6"/>'+txt(X(x),Y(y),ac?'~':'±','f',12)+(lab?txt(X(x)-30,Y(y),lab,'f',11):'')}
  else if(op==='bars'){const[items,max,unit]=a;const bh=Math.min(22,(H-20)/items.length-6);items.forEach(([lab,v,c],i)=>{const y=10+i*(bh+6),w=(W-150)*v/max;o+=txt(96,y+bh/2,lab,'f',10,'end')+'<rect x="102" y="'+y+'" width="'+(W-150)+'" height="'+bh+'" rx="4" fill="'+C.m+'" fill-opacity=".15"/><rect x="102" y="'+y+'" width="'+w+'" height="'+bh+'" rx="4" fill="'+col(c||'c')+'" fill-opacity=".75"/>'+txt(106+w,y+bh/2,v+(unit||''),'f',10,'start')})}
  else if(op==='stem'){const[pts,c]=a;for(const[x,y]of pts)o+=line(x,0,x,y,c||'v')+'/><circle cx="'+X(x)+'" cy="'+Y(y)+'" r="3.5" fill="'+col(c||'v')+'"/>'}
  else if(op==='shade'){const f=fn(['x'],a[0]),g=fn(['x'],a[1]);const[x0,x1]=[a[2],a[3]];let up=[],dn=[];for(let i=0;i<=120;i++){const x=x0+(x1-x0)*i/120;up.push(X(x).toFixed(1)+','+Y(f(x)).toFixed(1));dn.unshift(X(x).toFixed(1)+','+Y(g(x)).toFixed(1))}o+='<polygon points="'+up.concat(dn).join(' ')+'" fill="'+col(a[4]||'c')+'" fill-opacity=".28" stroke="none"/>';if(a[5])o+=txt(X((x0+x1)/2),Y((f((x0+x1)/2)+g((x0+x1)/2))/2),a[5],'f',11)}
  else if(op==='sc'){const[n,fx,fy,c,seed]=a;let s0=seed||7;const rnd=()=>(s0=(s0*16807)%2147483647)/2147483647;const gx=fn(['i','u','v','w'],fx),gy=fn(['i','u','v','w','x'],fy);for(let i=0;i<n;i++){const u=rnd(),v=rnd(),w=rnd(),x=gx(i,u,v,w);o+='<circle cx="'+X(x).toFixed(1)+'" cy="'+Y(gy(i,u,v,w,x)).toFixed(1)+'" r="2.6" fill="'+col(c||'c')+'" fill-opacity=".8"/>'}}
  else if(op==='tbl'){const[rows,x0,y0,cw,rh]=a;rows.forEach((r,i)=>r.forEach((t,j)=>{const x=(x0||10)+j*(cw||60),y=(y0||10)+i*(rh||22);o+='<rect x="'+x+'" y="'+y+'" width="'+(cw||60)+'" height="'+(rh||22)+'" fill="'+(i===0?C.v:'none')+'" fill-opacity=".18" stroke="'+C.m+'"/>'+txt(x+(cw||60)/2,y+(rh||22)/2,t,'f',10)}))}
  else if(op==='lab'){const[x,y,t,an]=a;const w=String(t).length*6+12;const x0=an==='start'?x:an==='end'?x-w:x-w/2;o+='<rect x="'+x0+'" y="'+(y-10)+'" width="'+w+'" height="20" rx="5" fill="#0b1220" fill-opacity=".78"/>'+'<text x="'+(x0+w/2)+'" y="'+y+'" fill="#f8fafc" font-size="11" text-anchor="middle" dominant-baseline="middle">'+esc(t)+'</text>'}
  else if(op==='leg'){a[0].forEach(([c,t],i)=>{o+='<rect x="'+(W-120)+'" y="'+(16+i*15)+'" width="10" height="3" fill="'+col(c)+'"/>'+txt(W-104,17+i*15,t,'f',10,'start')})}
 }
 const d=[...defs].map(c=>'<marker id="'+markerId(c)+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="'+c+'"/></marker>').join('');
 const clip=s.ax?'<clipPath id="'+cid+'"><rect x="'+P.l+'" y="'+P.t+'" width="'+(W-P.l-P.r)+'" height="'+(H-P.t-P.b)+'"/></clipPath>':'';
 return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="'+esc(s.t||'figure')+'" style="max-width:560px;font-family:system-ui,sans-serif"><defs>'+d+clip+'</defs>'+o+'</svg>';
}
