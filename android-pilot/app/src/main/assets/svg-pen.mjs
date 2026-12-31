// Small SVG drawing kit for schematic (non-graph) interactive figures.
const NS='http://www.w3.org/2000/svg';
const C={c:'var(--fig-c,#22d3ee)',a:'var(--fig-a,#f59e0b)',g:'var(--fig-g,#a3e635)',p:'var(--fig-p,#f472b6)',f:'currentColor'};
const rad=d=>d*Math.PI/180;
const num=x=>Number(x.toPrecision(3)).toString().replace('-','−');

export function pen(svg){
 const add=(tag,attrs)=>{const n=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);svg.append(n);return n};
 const d={add};
 d.line=(x1,y1,x2,y2,c=C.f,w=1.8,extra={})=>add('line',{x1,y1,x2,y2,stroke:c,'stroke-width':w,'stroke-linecap':'round',...extra});
 d.dash=(x1,y1,x2,y2,c=C.f)=>d.line(x1,y1,x2,y2,c,1,{'stroke-dasharray':'4 4',opacity:.75});
 d.path=(p,c=C.f,w=1.8,extra={})=>add('path',{d:p,stroke:c,'stroke-width':w,fill:'none','stroke-linejoin':'round',...extra});
 d.rect=(x,y,width,height,c=C.f,fill='none',opacity=1)=>add('rect',{x,y,width:Math.max(0,width),height:Math.max(0,height),stroke:c,'stroke-width':1.5,fill,'fill-opacity':opacity,rx:2});
 d.circle=(cx,cy,r,c=C.f,fill='none')=>add('circle',{cx,cy,r,stroke:c,'stroke-width':1.5,fill});
 d.dot=(x,y,c=C.f)=>d.circle(x,y,3,c,c);
 // Text with x_1 or x_{ab} subscripts.
 d.text=(x,y,value,c=C.f,anchor='middle',size=11)=>{const t=add('text',{x,y,fill:c,'font-size':size,'text-anchor':anchor});
  String(value).split(/(_\{[^}]*\}|_[A-Za-z0-9]+)/).forEach(part=>{if(!part)return;const s=document.createElementNS(NS,'tspan');
   if(part[0]==='_'){s.setAttribute('baseline-shift','sub');s.setAttribute('font-size','72%');s.textContent=part.replace(/^_\{?|\}$/g,'')}else s.textContent=part;t.append(s)});return t};
 d.arrow=(x1,y1,x2,y2,c=C.f,w=2)=>{d.line(x1,y1,x2,y2,c,w);const L=Math.hypot(x2-x1,y2-y1);if(L<3)return;const s=Math.min(8,L*.6),u=(x2-x1)/L,v=(y2-y1)/L;
  add('path',{d:'M'+x2+' '+y2+'L'+(x2-s*u-s*.5*v)+' '+(y2-s*v+s*.5*u)+'L'+(x2-s*u+s*.5*v)+' '+(y2-s*v-s*.5*u)+'Z',fill:c,stroke:'none'})};
 // Two-terminal elements drawn between the ends of a horizontal or vertical branch.
 const branch=(x1,y1,x2,y2,half,draw)=>{const L=Math.hypot(x2-x1,y2-y1),a=Math.atan2(y2-y1,x2-x1)*180/Math.PI;
  const g=add('g',{transform:'translate('+x1+' '+y1+') rotate('+a+')'});const n=svg.childNodes.length;const m=L/2;draw(m);
  d.line(0,0,m-half,0);d.line(m+half,0,L,0);while(svg.childNodes.length>n)g.append(svg.childNodes[n])};
 d.resistor=(x1,y1,x2,y2,c=C.f)=>branch(x1,y1,x2,y2,18,m=>d.path('M'+(m-18)+' 0l3 -7l6 14l6 -14l6 14l6 -14l6 14l3 -7',c));
 d.capacitor=(x1,y1,x2,y2,c=C.f)=>branch(x1,y1,x2,y2,4,m=>{d.line(m-4,-11,m-4,11,c,2.4);d.line(m+4,-11,m+4,11,c,2.4)});
 d.source=(cx,cy,symbol)=>{d.circle(cx,cy,14);if(symbol==='i')d.arrow(cx,cy+9,cx,cy-9);else{d.text(cx,cy-3,'+');d.text(cx,cy+11,'−')}};
 d.coil=(x,y,turns,height,dir=1)=>{const n=Math.max(2,Math.min(14,turns)),h=height/n;let p='M'+x+' '+y;for(let i=0;i<n;i++)p+='a'+(h/2)+' '+(h/2)+' 0 0 '+(dir>0?1:0)+' 0 '+h;d.path(p,C.a)};
 d.block=(x,y,w,h,label,c=C.f)=>{d.rect(x,y,w,h,c);d.text(x+w/2,y+h/2+4,label,c)};
 d.angle=(cx,cy,r,a0,a1,c=C.g)=>{if(Math.abs(a1-a0)<1)return;const pt=a=>(cx+r*Math.cos(rad(a)))+' '+(cy-r*Math.sin(rad(a)));d.path('M'+pt(a0)+'A'+r+' '+r+' 0 '+(Math.abs(a1-a0)>180?1:0)+' '+(a1>a0?0:1)+' '+pt(a1),c,1.3)};
 // Right triangle of an impedance or power: base along +x, rise positive upwards.
 d.triangle=(base,rise,names)=>{const k=Math.min(170/Math.max(Math.abs(base),1e-9),78/Math.max(Math.abs(rise),1e-9));const x0=70,y0=112,x1=x0+base*k,y1=y0-rise*k;
  d.arrow(x0,y0,x1,y0,C.c);if(Math.abs(y1-y0)>2)d.arrow(x1,y0,x1,y1,C.a);d.arrow(x0,y0,x1,y1,C.g,2.4);
  d.text((x0+x1)/2,rise<0?y0-8:y0+16,names[0],C.c);d.text(x1+8,(y0+y1)/2+4,names[1],C.a,'start');
  d.text((x0+x1)/2-8,(y0+y1)/2+(rise<0?20:-12),names[2],C.g,'end')};
 return d;
}

