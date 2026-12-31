// Local interactive SVG plots, independent of external services.
import {setHtmlLabel} from './scientific-labels.mjs';
const ns='http://www.w3.org/2000/svg';
function svg(tag,attrs,p){const x=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,v);p.append(x);return x}
function label(p,x,y,t){const n=svg('text',{x,y,fill:'currentColor','font-size':10},p);n.textContent=t}
export function visualization(s,parent){if(!s)return;
 const [title,param,min,max,step,initial,x0,x1,y0,y1,fn,xlabel,ylabel,caption,mode]=s;
 const box=document.createElement('section');box.className='visualization sim';parent.append(box);
 const eyebrow=document.createElement('small');eyebrow.className='visual-eyebrow';eyebrow.textContent='INTERACTIVE SIMULATION';box.append(eyebrow);const h=document.createElement('h3');h.textContent=title;box.append(h);
 const desc=document.createElement('p');setHtmlLabel(desc,caption);box.append(desc);
 const body=document.createElement('div');body.className='sim-body';box.append(body);const graphic=document.createElement('div');graphic.className='sim-graphic';const panel=document.createElement('div');panel.className='sim-panel';body.append(graphic,panel);
 const l=document.createElement('label');l.textContent=param+' ';panel.append(l);
 const input=document.createElement('input');input.type='range';input.min=min;input.max=max;input.step=step;input.value=initial;l.append(input);
 const out=document.createElement('output');l.append(out);
 const reset=document.createElement('button');reset.textContent='Reset';reset.onclick=()=>{input.value=initial;draw()};panel.append(reset);
 const chart=svg('svg',{viewBox:'0 0 340 230',role:'img','aria-label':title},graphic);
 function draw(){let a=Number(input.value);out.textContent=String(a);chart.replaceChildren();const X=x=>42+(x-x0)/(x1-x0)*280,Y=y=>190-(y-y0)/(y1-y0)*165;
 for(let j=0;j<=4;j++){let x=x0+(x1-x0)*j/4,y=y0+(y1-y0)*j/4;svg('path',{d:'M'+X(x)+' 25V190 M42 '+Y(y)+'H322',stroke:'currentColor',opacity:.14,fill:'none'},chart);label(chart,X(x)-10,204,Number(x.toFixed(2)));label(chart,2,Y(y)+4,Number(y.toFixed(2)))}
 label(chart,145,224,xlabel);label(chart,5,15,ylabel);
 if(mode==='bars'){for(let x=x0;x<=x1;x++){let y=fn(x,a);svg('rect',{x:X(x)-4,y:Y(y),width:8,height:Math.max(0,Y(0)-Y(y)),fill:'#34d399'},chart)}}else{let lo=mode==='circle'?-Math.sqrt(a):x0,hi=mode==='circle'?Math.sqrt(a):x1;
 let points=[];for(let j=0;j<=240;j++){let x=lo+(hi-lo)*j/240;points.push(X(x)+','+Y(fn(x,a)))}svg('polyline',{points:points.join(' '),stroke:'#22d3ee','stroke-width':2.5,fill:'none'},chart);
 if(mode==='circle'){let p=[];for(let j=0;j<=240;j++){let x=lo+(hi-lo)*j/240;p.push(X(x)+','+Y(-fn(x,a)))}svg('polyline',{points:p.join(' '),stroke:'#22d3ee','stroke-width':2.5,fill:'none'},chart)}
 if(mode==='marker')svg('circle',{cx:X(a),cy:Y(fn(a,a)),r:5,fill:'#a3e635'},chart);
 if(mode==='marker')out.textContent=a+' → '+fn(a,a).toFixed(3);
 }}
 input.oninput=draw;draw();
}
