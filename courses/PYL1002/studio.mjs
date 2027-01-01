// Course-local enhancements. Shared Learning Studio, navigation and data keys are untouched.
import {labs} from './labs.mjs';
const palette=['#d66ca8','#36b9d3','#dfa84e','#56af79','#9d86e6','#e17864','#599ad7'];
const ns='http://www.w3.org/2000/svg';
const el=(tag,text,parent)=>{const x=document.createElement(tag);if(text!==null&&text!==undefined)x.textContent=text;if(parent)parent.append(x);return x};
const svg=(tag,attrs,p)=>{const x=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))x.setAttribute(k,v);p.append(x);return x};
const sty=`
html[data-course="PYL1002"] .pyl-lab {border:1px solid color-mix(in srgb,var(--accent,#c45f9d) 45%,transparent);border-radius:12px;padding:14px;margin:18px 0;min-width:0;max-width:100%;box-sizing:border-box}
html[data-course="PYL1002"] .pyl-lab > div:not(.sim-body) {display:block;width:100%;min-width:0;}
html[data-course="PYL1002"] .pyl-lab h4 {margin:5px 0 10px}
html[data-course="PYL1002"] .pyl-lab label {display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;margin:4px 0}
html[data-course="PYL1002"] .pyl-lab label input,html[data-course="PYL1002"] .pyl-lab label select {grid-column:1/-1;width:100%;min-width:0}
html[data-course="PYL1002"] .pyl-lab svg:where(:not(.katex *)),html[data-course="PYL1002"] .pyl-figure svg:where(:not(.katex *)) {display:block;width:100%;height:auto;max-width:100%;overflow:hidden}
html[data-course="PYL1002"] .pyl-lab .pyl-metrics {display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:6px;margin:8px 0 0}
html[data-course="PYL1002"] .pyl-metrics div {padding:5px 8px;border:1px solid #8884;border-radius:8px;overflow-wrap:anywhere}
html[data-course="PYL1002"] .pyl-metrics strong {display:block;font-size:1.05em;margin-top:3px}
html[data-course="PYL1002"] .pyl-key {display:flex;flex-wrap:wrap;gap:5px 14px;font-size:.8em;margin-bottom:10px}
html[data-course="PYL1002"] .pyl-key span {display:inline-flex;gap:6px;align-items:center}
html[data-course="PYL1002"] .pyl-key i {width:14px;height:3px;border-radius:3px;display:inline-block}
html[data-course="PYL1002"] .pyl-table {overflow:auto;max-width:100%;margin:12px 0}
html[data-course="PYL1002"] .pyl-table table {width:100%;border-collapse:collapse;min-width:260px;font-size:.9em}
html[data-course="PYL1002"] .pyl-table th,html[data-course="PYL1002"] .pyl-table td {padding:8px;border:1px solid #8885;text-align:left;vertical-align:top;white-space:normal;overflow-wrap:anywhere}
html[data-course="PYL1002"] .pyl-check {display:flex;gap:10px;align-items:flex-start;margin:9px 0}
html[data-course="PYL1002"] .pyl-check input {width:18px;height:18px;flex:0 0 auto;margin:3px 0}
html[data-course="PYL1002"] .pyl-figure {margin:15px 0;border:1px solid #8885;border-radius:10px;padding:10px}
html[data-course="PYL1002"] .pyl-figure figcaption,html[data-course="PYL1002"] .pyl-note {font-size:.8em;opacity:.8;overflow-wrap:anywhere}
html[data-course="PYL1002"] .studio-stream p {white-space:pre-line;overflow-wrap:anywhere}
html[data-course="PYL1002"] .pyl-reveal {margin:10px 0}
html[data-course="PYL1002"] .pyl-figure[hidden] {display:none}
html[data-course="PYL1002"] .pyl-audit {border-left:3px solid #c45f9d;padding:9px 12px;margin:10px 0;font-size:.88em}
`;
function drawPlot(p,root,cursor){el('h5',p.title,root).style.margin='0 0 4px';const chart=svg('svg',{viewBox:'0 0 360 235',role:'img','aria-label':p.title},root);
 const ratio=(p.xMax-p.xMin)/(p.yMax-p.yMin),w=p.equalAxes?Math.min(302,170*ratio):302,h=p.equalAxes?Math.min(170,302/ratio):170,left=44+(302-w)/2,right=left+w,top=26+(170-h)/2,bottom=top+h;
 const X=x=>left+(x-p.xMin)/(p.xMax-p.xMin)*w,Y=y=>bottom-(y-p.yMin)/(p.yMax-p.yMin)*h;
 const label=(x,y,t,anchor='start')=>{let a=svg('text',{x,y,fill:'currentColor','font-size':10,'text-anchor':anchor},chart);a.textContent=t};
 const defs=svg('defs',{},chart),clip=svg('clipPath',{id:'pyl-clip-'+(++plotId)},defs);
 svg('rect',{x:left,y:top,width:w,height:h},clip);const frame=svg('g',{'clip-path':'url(#pyl-clip-'+plotId+')'},chart);
 for(let j=0;j<5;j++){let x=p.xMin+(p.xMax-p.xMin)*j/4,y=p.yMin+(p.yMax-p.yMin)*j/4;svg('path',{d:'M'+X(x)+' '+top+'V'+bottom+' M'+left+' '+Y(y)+'H'+right,stroke:'currentColor',opacity:.15,fill:'none'},chart);label(X(x),211,Number(x.toPrecision(3)),'middle');label(left-6,Y(y)+3,Number(y.toPrecision(3)),'end')}
 label(194,230,p.xLabel||'x','middle');label(4,13,p.yLabel||'y');
 if(p.yMin<0&&p.yMax>0)svg('path',{d:'M'+left+' '+Y(0)+'H'+right,stroke:'currentColor',opacity:.35},frame);
 if(p.xMin<0&&p.xMax>0)svg('path',{d:'M'+X(0)+' '+top+'V'+bottom,stroke:'currentColor',opacity:.35},frame);
 if(Number.isFinite(cursor)&&cursor>=p.xMin&&cursor<=p.xMax)svg('path',{d:'M'+X(cursor)+' '+top+'V'+bottom,stroke:'currentColor',opacity:.6,'stroke-dasharray':'4 4'},frame);
 const legend=el('div',null,root);legend.className='pyl-key';
 for(const [i,s] of p.series.entries()){let d='',started=false;const N=Math.min(8192,Math.max(960,p.samples??0));for(let j=0;j<=N;j++){let t=s.param?s.from+(s.to-s.from)*j/N:p.xMin+(p.xMax-p.xMin)*j/N;let [x,y]=s.param?s.param(t):[t,s.fn(t)];if(!Number.isFinite(x)||!Number.isFinite(y)){started=false;continue}d+=(started?'L':'M')+X(x).toFixed(2)+' '+Y(y).toFixed(2);started=true}let color=palette[i%palette.length];svg('path',{d,stroke:color,'stroke-width':2.1,'stroke-dasharray':i>0&&i%3===1?'5 2':'none',fill:'none'},frame);let key=el('span',null,legend),swatch=el('i',null,key);swatch.style.background=color;el('span',s.label,key)}
 if(p.point)svg('circle',{cx:X(p.point[0]),cy:Y(p.point[1]),r:4,fill:'currentColor'},frame);
 return chart;
}
let plotId=0;
export function renderLab(model,parent){
 const box=el('section',null,parent);box.className='pyl-lab sim';box.dataset.lab=model.title;el('small','OFFLINE INTERACTIVE RECONSTRUCTION',box);el('h4',model.title,box);
 const state={},inputs={},outputs={},body=el('div',null,box),result=el('div',null,body),panel=el('div',null,body),controls=el('div',null,panel),actions=el('div',null,panel),readings=el('div',null,panel);body.className='sim-body';result.className='pyl-result sim-graphic';panel.className='sim-panel';controls.className='sim-controls';actions.className='sim-actions';
 for(const c of model.controls){state[c.id]=c.value;const label=el('label',null,controls);el('span',c.label,label);const out=el('output',null,label);outputs[c.id]=out;let input=el(c.options?'select':'input',null,label);input.setAttribute('aria-label',c.label);if(c.options){for(const option of c.options){let o=el('option',option,input);o.value=option}}else{input.type='range';input.min=c.min;input.max=c.max;input.step=c.step}input.value=c.value;inputs[c.id]=input;input.oninput=()=>{state[c.id]=c.options?input.value:Number(input.value);draw()};input.onchange=input.oninput}
 const reset=el('button','Reset',actions);reset.type='button';reset.onclick=()=>{for(const c of model.controls){if(!c.options){inputs[c.id].min=c.min;inputs[c.id].max=c.max}inputs[c.id].value=c.value;state[c.id]=c.value}draw()};
 const presets=model.title==='Interactive damping simulator'?[['Underdamped',{z:.25}],['Critical',{z:1}],['Overdamped',{z:1.5}]]:model.title==='Polarization explorer'?[['Linear',{a:1,b:.65,d:0}],['Circular',{a:1,b:1,d:90}],['Elliptical',{a:1,b:.65,d:65}]]:[];
 for(const [name,changes] of presets){const b=el('button',name,actions);b.type='button';b.onclick=()=>{for(const [id,v] of Object.entries(changes)){state[id]=v;inputs[id].value=v}draw()}}
 const motion=model.controls.find(c=>!c.options&&(c.id==='t'||c.id==='p')&&/time|phase/i.test(c.label));
 if(motion){let running=false,last=0;const b=el('button','Play',actions);b.type='button';const tick=now=>{if(!running||!box.isConnected){running=false;b.textContent='Play';return}if(!last||now-last>80){last=now;let next=state[motion.id]+Math.max(motion.step,(motion.max-motion.min)/120);if(next>motion.max)next=motion.min;state[motion.id]=Number(next.toFixed(5));inputs[motion.id].value=state[motion.id];draw()}requestAnimationFrame(tick)};b.onclick=()=>{running=!running;b.textContent=running?'Pause':'Play';last=0;if(running)requestAnimationFrame(tick)}}
  function draw(){result.replaceChildren();const data=model.compute(state);
  // Apply controlConstraints before updating display (R2-003: synchronize clamped controls)
  if(data.controlConstraints){for(const [id,con] of Object.entries(data.controlConstraints)){if(inputs[id]){if(con.min!==undefined)inputs[id].min=con.min;if(con.max!==undefined){inputs[id].max=con.max;if(Number(state[id])>con.max){state[id]=con.max;inputs[id].value=con.max}}if(con.value!==undefined&&Number(state[id])!==con.value){state[id]=con.value;inputs[id].value=con.value}}}}
  for(const c of model.controls)outputs[c.id].textContent=String(state[c.id])+(c.unit?' '+c.unit:'');
  for(const p of data.plots)drawPlot(p,result,data.cursor);readings.replaceChildren();const metrics=el('div',null,readings);metrics.className='pyl-metrics';for(const m of data.metrics??[]){let cell=el('div',null,metrics);el('small',m.label,cell);el('strong',String(m.value)+(m.unit?' '+m.unit:''),cell)}}draw();return box;
}
function replace(old,tag,cls){const node=el(tag);node.id=old.id;if(cls)node.className=cls;old.replaceWith(node);return node}
function reconstructImage(old,info,chapter){
 // New educational schematics for missing source pixels (never request/cache original remote URLs).
 const f=replace(old,'figure','pyl-figure');const title='Schematic: '+String(info.section).replace(/^[\d.]+\s*/,'');const caption=el('figcaption',title,f);
 const subject=(info.section+' '+info.alt).toLowerCase();const chart=svg('svg',{viewBox:'0 0 360 170',role:'img','aria-label':'Reconstructed '+title},f);
 const line=(x1,y1,x2,y2,color='currentColor',w=1.6)=>svg('line',{x1,y1,x2,y2,stroke:color,'stroke-width':w},chart);
 const label=(x,y,t)=>{let a=svg('text',{x,y,'font-size':11,fill:'currentColor','text-anchor':'middle'},chart);a.textContent=t};
 const circle=(cx,cy,r,color=palette[0])=>svg('circle',{cx,cy,r,stroke:color,'stroke-width':1.6,fill:'none'},chart);
 const path=(d,color=palette[0])=>svg('path',{d,fill:'none',stroke:color,'stroke-width':2},chart);
 function wave(x1,x2,y,a,k,phi,color){let d='';for(let i=0;i<=180;i++){let x=x1+(x2-x1)*i/180;d+=(i?'L':'M')+x+' '+(y+a*Math.sin(k*(x-x1)+phi))}path(d,color)}
 if(chapter===2){line(40,32,40,142);for(let i=0;i<6;i++)line(28,36+i*18,40,25+i*18);path('M40 50 H67 L78 34 L95 66 L112 34 L129 66 L146 34 L163 66 L178 50 H230');path('M40 115 H95 V95 H145 V135 H95 V115 M145 115 H230',palette[1]);svg('rect',{x:230,y:35,width:62,height:96,fill:'#8883',stroke:'currentColor'},chart);label(183,24,'spring');label(140,154,'damper');label(260,85,'mass')}
 else if(chapter===6){const closed=/clarinet/.test(subject);line(35,38,325,38);line(35,132,325,132);if(closed)line(35,38,35,132,'currentColor',5);wave(35,325,85,40,closed?Math.PI/580:Math.PI/290,closed?0:Math.PI/2,palette[0]);label(184,18,closed?'Closed–open pipe':'Open pipe');label(45,151,closed?'Closed':'Open');label(311,151,'Open')}
 else if(/film|bubble|thin layer|oil/.test(subject)){line(35,65,325,65);line(35,105,325,105);path('M65 15 L130 65 L195 15',palette[0]);path('M130 65 L175 105 L220 65 L285 15',palette[1]);label(318,90,'thin film');label(180,151,'reflected rays interfere')}
 else if(/circular aperture|airy pattern|resolution|microscop|photolith/.test(subject)){
  // Airy intensity from the Bessel series; valid over the plotted central rings.
  const airy=u=>{if(Math.abs(u)<1e-9)return 1;let term=u/2,sum=term;for(let j=1;j<40;j++){term*=-u*u/(4*j*(j+1));sum+=term}return (2*sum/u)**2};
  const resolution=/resolution|microscop|photolith/.test(info.alt.toLowerCase());
  if(resolution){line(24,142,335,142);for(let j=0;j<3;j++){let d='';for(let x=24;x<=335;x++){const u=(x-180)/12,y=142-100*(j===0?airy(u+1.916):j===1?airy(u-1.916):airy(u+1.916)+airy(u-1.916));d+=(x===24?'M':'L')+x+' '+y}path(d,palette[j])}label(180,16,'Two incoherent Airy profiles (Rayleigh spacing)');label(180,159,'Position · summed intensity in third color')}
  else {for(let r=65;r>=1;r--){const u=r/65*13,alpha=Math.min(1,Math.max(.014,airy(u)));svg('circle',{cx:107,cy:85,r,fill:palette[3],opacity:alpha},chart)}line(190,142,338,142);let d='';for(let x=190;x<=338;x++){const u=(x-264)/6,y=142-112*airy(u);d+=(x===190?'M':'L')+x+' '+y}path(d,palette[1]);label(107,12,'Circular-aperture pattern');label(264,159,'I/I₀ vs radial coordinate')}
 }
 else if(/prism|dispersion of light|colors are/.test(subject)){
  path('M110 132 L190 20 L270 132 Z','currentColor');line(26,77,150,77,'currentColor',3);for(let i=0;i<6;i++){const c=['#ed655b','#ed9d51','#e6d96c','#51b47a','#4b9cda','#a079e3'][i];path('M150 77 L'+(238-2*i)+' '+(92+5*i)+' L345 '+(105+8*i),c)}label(65,65,'white light');label(188,146,'Prism');label(318,159,'violet deviates more')
 }
 else if(/water wakes|ripples and wakes|what is a wake|neworbit/.test(subject)){
  const cx=294,cy=80;line(45,cy,cx,cy,'currentColor');path('M294 80 L40 169 M294 80 L40 0',palette[1]);for(let j=1;j<=6;j++){const x=cx-37*j,y=13*j;path('M'+x+' '+(cy-y)+' Q'+(x-18)+' '+cy+' '+x+' '+(cy+y),palette[0])}svg('path',{d:'M285 74 L311 80 L285 86 Z',stroke:'currentColor',fill:palette[3]},chart);label(275,60,'moving source');label(145,18,'Kelvin wake envelope');label(160,159,'cusp angle ≈ 19.5° (deep water)')
 }
 else if(/grating|espectro|optoelektroniky|spectrum|dispersion of light|colors are/.test(subject)){line(30,85,125,85);line(125,28,125,142);for(let i=-3;i<=3;i++)line(127,85,325,85+i*20,palette[(i+3)%palette.length],2.8);label(125,20,'dispersive element');label(275,161,'wavelength separation')}
 else if(/resolution|microscop|photolith|fraunhofer/.test(subject)){wave(15,345,138,0,0,0,'currentColor');for(let j=0;j<2;j++){let d='';for(let x=24;x<=336;x++){let z=(x-(j?200:150))/26,y=137-98*(Math.abs(z)<1e-6?1:Math.sin(z)/z)**2;d+=(x===24?'M':'L')+x+' '+y}path(d,palette[j])}label(180,17,'Overlapping diffraction peaks');label(180,157,'screen position')}
 else if(chapter===9){const slit=/slit|diffraction/.test(subject);for(let i=1;i<=5;i++){circle(115,slit?92:74,i*(slit?13:11),palette[0]);if(!slit)circle(115,108,i*11,palette[1])}circle(115,slit?92:74,3);if(!slit)circle(115,108,3,palette[1]);line(280,20,280,150);label(115,13,slit?'Aperture wavefronts':'Coherent sources');label(304,160,'screen')}
 else if(/seismic|earthquake|ondas sísimicas/.test(subject)){line(26,55,333,55,palette[0]);for(let x=30;x<330;x+=10)svg('circle',{cx:x+5*Math.sin(x*.08),cy:55,r:2.5,fill:palette[0]},chart);line(25,103,335,103,'currentColor');for(let x=30;x<330;x+=15){const y=103+18*Math.sin(x*.08);line(x,103,x,y,palette[1]);svg('circle',{cx:x,cy:y,r:2.5,fill:palette[1]},chart)}label(180,19,'P wave: longitudinal compression / rarefaction');label(180,160,'S wave: transverse displacement')}
 else if(/fibre|fiber|chromatic|wavepacket|wave packet/.test(subject)){for(let j=0;j<2;j++){let d='';for(let x=25;x<=335;x++){let a=35*(j?Math.sqrt(26/67):1)*Math.exp(-(((x-179)/(j?67:26))**2)),y=(j?112:47)+a*Math.cos(x*.32);d+=(x===25?'M':'L')+x+' '+y}path(d,palette[j])}label(178,14,'Initial packet');label(178,164,'Dispersed packet')}
 else if(/piano|string/.test(subject)){for(let j=0;j<4;j++)wave(30,330,35+j*33,14,Math.PI*(j+1)/300,0,palette[j]);label(180,16,'String modes')}
 else if(/mach|neworbit|technology/.test(subject)){for(let j=1;j<=5;j++)circle(275-28*j,85,13*j,palette[1]);path('M275 85 L53 0 M275 85 L53 170');label(276,65,'source')}
 else {for(let j=0;j<4;j++)wave(15,345,35+j*33,12,.05+j*.025,0,palette[j]);label(180,16,'Waves of different wavelengths')}
 el('small','Reconstructed schematic — original image pixels were not present in the supplied transcript.',f).className='pyl-note';
 const topic=f.closest('.studio-topic'),shape=chart.innerHTML;
 if(topic&&[...topic.querySelectorAll('.pyl-figure')].some(o=>o!==f&&o.querySelector('svg')?.innerHTML===shape)){f.replaceChildren();f.className='pyl-figure pyl-duplicate';f.hidden=true}
}
// Render explicit inline math only, with the same KaTeX settings as the host renderer.
function inlineContent(parent,value){for(const p of value.split(/(\\\([\s\S]*?\\\))/g)){if(p.startsWith('\\(')&&p.endsWith('\\)')){const span=el('span',null,parent);span.className='inline-equation';try{globalThis.katex.render(p.slice(2,-2),span,{displayMode:false,throwOnError:true,strict:'ignore',trust:false,output:'htmlAndMathml'})}catch(e){span.classList.add('math-error');span.textContent='Equation unavailable — rendering error';console.error(e)}}else parent.append(document.createTextNode(p))}}
function table(old,b){const wrap=replace(old,'div','pyl-table'),t=el('table',null,wrap);const rows=b.cells??b.value.split('\n').filter(x=>!/^\s*\|[\s|:-]+\|\s*$/.test(x)).map(x=>x.trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim()));for(const [i,cells] of rows.entries()){const row=el('tr',null,t);for(const c of cells){let cell=el(i?'td':'th',null,row);inlineContent(cell,c||'—');if(!c){cell.title='Not present in copied transcript';cell.setAttribute('aria-label','Missing in copied transcript')}}}}
function enhanceReader(stream,d){const c=d.chapter;let progress=null;const key='pyl1002:mastery:'+c.id;let checked;try{checked=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{checked=new Set()}
 const update=()=>{if(progress)progress.textContent=checked.size+'/'+checkIds.size;try{localStorage.setItem(key,JSON.stringify([...checked]))}catch{}};
 // R2-006: Transcript reconstruction info is preserved in documentation, not injected into Notes content.
 const byImage=new Map(d.images.map(x=>[x.block,x]));const byLab=new Map(labs.filter(x=>x.chapter===Number(c.id.slice(-2))).map(x=>[x.title,x]));const checkIds=new Map(c.blocks.flatMap((b,i)=>b.role==='check'?[[i,'source:'+String(b.sourceLine??i)]]:[]));const legacyIds=[...checkIds.values()];checked=new Set([...checked].map(id=>typeof id==='number'?legacyIds[id]:id).filter(id=>legacyIds.includes(id)));
 // R2-005: Track processed block indices to allow re-processing when lazy sections load.
 const processed=new Set();
 function processBlocks(){for(const [i,b] of c.blocks.entries()){if(processed.has(i))continue;let node=document.getElementById(c.id+'-b'+i);if(!node)continue;processed.add(i);
  if(b.role==='section-heading'){if(node.parentElement.querySelector('h2')?.textContent===b.value)node.hidden=true}
  else if(b.role==='heading'){node=replace(node,'h3');inlineContent(node,b.value)}
  else if(b.role==='table'){table(node,b)}
  else if(b.role==='image'){reconstructImage(node,byImage.get(i),Number(c.id.slice(-2)))}
  else if(b.role==='check-progress'){node=replace(node,'output');node.setAttribute('aria-label','Mastery checklist progress');progress=node;update()}
  else if(b.role==='check'){const n=checkIds.get(i);let lab=replace(node,'label','pyl-check'),input=el('input',null,lab);input.type='checkbox';input.checked=checked.has(n);el('span',b.value,lab);input.onchange=()=>{if(input.checked)checked.add(n);else checked.delete(n);update()}}
  else if(b.role==='reveal'){const details=replace(node,'details','pyl-reveal');el('summary',b.value,details);const q=d.practice.find(q=>q.id===b.questionId);const p=el('p',null,details);inlineContent(p,q?.answer??'The original hidden solution was not included in the supplied transcript.');el('small','Reconstructed worked answer',details)}
  if(byLab.has(b.value)&&!node.dataset.labMounted){node.dataset.labMounted='1';let mount=el('div',null);node.after(mount);renderLab(byLab.get(b.value),mount)}
 }}
 processBlocks();
 // R2-005: Observe newly rendered sections (IntersectionObserver fills sections lazily).
 new MutationObserver(()=>processBlocks()).observe(stream,{childList:true,subtree:true});
}
export function installStudio(chapters){if(typeof document==='undefined'||typeof MutationObserver==='undefined')return;const boot=()=>{const main=document.querySelector('#main');if(!main)return;let style=el('style',sty,document.head);style.id='pyl1002-course-style';const done=new WeakSet();let queued=false;
 const render=()=>{queued=false;if(document.documentElement.dataset.course!=='PYL1002')return;
 if(main.dataset.page==='Notes'){const stream=main.querySelector('.studio-stream');if(!stream||done.has(stream))return;done.add(stream);const id=stream.querySelector('.studio-topic')?.id;const d=chapters.find(x=>id?.startsWith(x.chapter.id+'-'));if(d)enhanceReader(stream,d)}
 if(main.dataset.page==='Visuals'){const article=main.querySelector('article');if(!article||done.has(article))return;done.add(article);const selector=main.querySelector('select');if(selector)selector.hidden=true;article.replaceChildren();const label=el('label','Simulation',article);const select=el('select',null,label);select.setAttribute('aria-label','Choose offline simulation');for(const [i,m] of labs.entries()){let o=el('option',m.chapter+'. '+m.title,select);o.value=i}const holder=el('div',null,article);const draw=()=>{holder.replaceChildren();renderLab(labs[Number(select.value)],holder)};select.onchange=draw;draw()}
 };const queue=()=>{if(!queued){queued=true;queueMicrotask(render)}};new MutationObserver(queue).observe(main,{childList:true,subtree:true});queue()};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
}
