const NS='http://www.w3.org/2000/svg';
const palette=['#0e91b2','#26956d','#d58c23','#a66ac4','#e16a66'];
let counter=0;
function node(p,tag,attrs={}){const n=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));p.append(n);return n}
function text(p,x,y,t,attrs={}){let n=node(p,'text',{x,y,fill:'currentColor','font-size':11,...attrs});n.textContent=t;return n}
export function staticFigure(spec,parent,number){
 const figure=document.createElement('figure');figure.className='book-figure';figure.id='figure-'+number.replace('.','-');parent.append(figure);
 const title=document.createElement('div');title.className='figure-title';title.textContent='Figure '+number+' · '+spec.title;figure.append(title);
 const {x0,x1,y0,y1,xlabel,ylabel,series,mode}=spec;
 const s=node(figure,'svg',{viewBox:'0 0 440 278',role:'img','aria-label':spec.title+'. '+spec.caption});
 let defs=node(s,'defs'),id='fig-clip-'+(++counter),clip=node(defs,'clipPath',{id});node(clip,'rect',{x:53,y:22,width:370,height:202});
 const X=x=>53+370*(x-x0)/(x1-x0),Y=y=>224-202*(y-y0)/(y1-y0);
 for(let i=0;i<=4;i++){let x=x0+(x1-x0)*i/4,y=y0+(y1-y0)*i/4;node(s,'path',{d:'M'+X(x)+' 22V224 M53 '+Y(y)+'H423',stroke:'currentColor',opacity:.13,fill:'none'});text(s,X(x),239,Number(x.toFixed(2)),{'text-anchor':'middle'});text(s,46,Y(y)+4,Number(y.toFixed(2)),{'text-anchor':'end'})}
 node(s,'rect',{x:53,y:22,width:370,height:202,stroke:'currentColor',opacity:.28,fill:'none'});if(y0<0&&y1>0)node(s,'line',{x1:53,x2:423,y1:Y(0),y2:Y(0),stroke:'currentColor',opacity:.4});if(x0<0&&x1>0)node(s,'line',{x1:X(0),x2:X(0),y1:22,y2:224,stroke:'currentColor',opacity:.4});
 text(s,238,260,xlabel,{'text-anchor':'middle'});text(s,13,123,ylabel,{transform:'rotate(-90 13 123)','text-anchor':'middle','font-size':10});
 const g=node(s,'g',{'clip-path':'url(#'+id+')'});
 if(mode==='heatmap'){
 const cols=64,rows=36,zmin=spec.zmin,zmax=spec.zmax;
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
  const x=x0+(x1-x0)*(i+.5)/cols,y=y0+(y1-y0)*(j+.5)/rows,z=series[0].fn(x,y);
  if(!Number.isFinite(z))continue;
  const v=Math.max(-1,Math.min(1,z/(z>=0?Math.max(zmax,1e-12):Math.max(-zmin,1e-12))));
  const neutral=[239,241,235],end=v<0?[29,100,181]:[201,76,24],a=Math.abs(v),rgb=neutral.map((n,k)=>Math.round(n+(end[k]-n)*a));
  node(g,'rect',{x:53+370*i/cols,y:224-202*(j+1)/rows,width:370/cols+.3,height:202/rows+.3,fill:'rgb('+rgb.join(',')+')'});
 }
 }else if(mode==='field'||mode==='vector'){
 for(let i=0;i<=10;i++)for(let j=0;j<=8;j++){
 const x=x0+(x1-x0)*i/10,y=y0+(y1-y0)*j/8;
 let v=series[0].fn(x,y),dx=mode==='field'?1:v[0],dy=mode==='field'?v:v[1],sx=dx*370/(x1-x0),sy=-dy*202/(y1-y0),len=Math.hypot(sx,sy);
 if(len<1e-9){node(g,'circle',{cx:X(x),cy:Y(y),r:2,fill:palette[0]});continue}let ux=sx/len,uy=sy/len,a=8,xx=X(x),yy=Y(y);
 node(g,'line',{x1:xx-a*ux,y1:yy-a*uy,x2:xx+a*ux,y2:yy+a*uy,stroke:palette[0],'stroke-width':1.5});
 if(mode==='vector')node(g,'path',{d:'M'+(xx+a*ux-4*ux+3*uy)+' '+(yy+a*uy-4*uy-3*ux)+' L'+(xx+a*ux)+' '+(yy+a*uy)+' L'+(xx+a*ux-4*ux-3*uy)+' '+(yy+a*uy-4*uy+3*ux),stroke:palette[0],fill:'none'})
 }
 }else if(mode==='bars'){
 const span=Math.max(1,x1-x0+1),width=Math.min(22,280/span/series.length);
 series.forEach((v,j)=>{for(let x=Math.ceil(x0);x<=x1;x++){let y=v.fn(x);if(!Number.isFinite(y))continue;let base=Y(Math.max(y0,0));node(g,'rect',{x:X(x)+(j-(series.length-1)/2)*width-width/2,y:Math.min(Y(y),base),height:Math.abs(Y(y)-base),width:width*.87,fill:palette[j%palette.length]})}})
 }else series.forEach((v,j)=>{let d='',open=false;for(let i=0;i<=420;i++){let x=x0+(x1-x0)*i/420,y=v.fn(x);if(!Number.isFinite(y)){open=false;continue}d+=(open?'L':'M')+X(x).toFixed(2)+' '+Y(y).toFixed(2);open=true}node(g,'path',{d,stroke:palette[j%palette.length],fill:'none','stroke-width':2.4,'stroke-linejoin':'round'})});
 const legend=document.createElement('div');legend.className='figure-legend';for(const [i,v] of (mode==='heatmap'?[{label:'Negative '+spec.zmin},{label:'Zero'},{label:'Positive '+spec.zmax}]:series).entries()){let label=document.createElement('span'),sw=document.createElement('i');sw.style.background=mode==='heatmap'?['#1d64b5','#eff1eb','#c94c18'][i]:palette[i%palette.length];label.append(sw,document.createTextNode(v.label));legend.append(label)}figure.append(legend);
 const caption=document.createElement('figcaption');caption.textContent=spec.caption;figure.append(caption);return figure;
}
