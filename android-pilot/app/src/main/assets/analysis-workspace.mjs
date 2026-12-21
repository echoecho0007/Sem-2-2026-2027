import {hubConfirm as confirm} from './hub-controls.mjs';
import {descriptive,linearFit,independentUncertainty,parseNumericCsv} from './courses/AML2060/analysis.mjs';

export function analysisWorkspace(root,{e,button,get,put,exportFile,equation}){
 root.classList.add('analysis-workspace');const section=e('article',undefined,root);section.className='analysis-panel';e('h1','Experimental data analysis',section);e('p','Enter paired numerical readings or import a two-column numeric CSV. Original values remain unchanged. The built-in example is synthetic and never represents laboratory observations.',section);
 const label=(name,tag,parent)=>{let l=e('label',name,parent),x=e(tag,undefined,l);x.setAttribute('aria-label',name);return x};
 let saved=get('analysis:saved',[]);if(!Array.isArray(saved))saved=[];
 let title=label('Dataset name','input',section),unitsX=label('Input unit','input',section),unitsY=label('Response unit','input',section),csv=label('Paired readings CSV','textarea',section);csv.rows=8;
 title.value='';unitsX.value='';unitsY.value='';csv.placeholder='0,1\n1,3\n2,5';
 let header=label('CSV includes header','input',section);header.type='checkbox';
 let synthetic=label('Synthetic or simulated dataset','input',section);synthetic.type='checkbox';
 let file=label('Import CSV','input',section);file.type='file';file.accept='.csv,text/csv,text/plain';const notice=e('p','',section);notice.setAttribute('role','status');
 const out=e('section',undefined,section);out.className='analysis-results';
 function clear(){out.replaceChildren();notice.textContent='';}
 function load(record){title.value=record.title;unitsX.value=record.unitsX;unitsY.value=record.unitsY;csv.value=record.csv;header.checked=record.header;synthetic.checked=record.synthetic;clear();}
 file.onchange=async()=>{try{const f=file.files[0];if(!f)return;if(f.size>1024*1024)throw Error('CSV limit is 1 MB');csv.value=await f.text();title.value=f.name;header.checked=false;synthetic.checked=false;clear();notice.textContent='Imported locally. Review the header setting, units and provenance.';}catch(err){notice.textContent=err.message;}};
 button('Load synthetic example',()=>load({title:'Synthetic calibration',unitsX:'mm',unitsY:'V',csv:'0,0.18\n2,0.64\n4,0.97\n6,1.42\n8,1.78\n10,2.21',header:false,synthetic:true}),section);
 for(const el of [title,unitsX,unitsY,csv,header,synthetic])el.addEventListener('input',clear);
 const fmt=n=>n===null?'Undefined':Number(n).toPrecision(6);
 const val=(name,value,p)=>e('p',name+': '+value,p);
 const svgNS='http://www.w3.org/2000/svg';
 function plot(p,x,y,fit,xUnit,yUnit,residual=false){
  const figure=e('figure',undefined,p);figure.className='analysis-figure';const s=document.createElementNS(svgNS,'svg');s.setAttribute('viewBox','0 0 420 270');s.setAttribute('role','img');s.setAttribute('aria-label',residual?'Residual plot':'Paired data and fitted straight line');s.style.width='100%';figure.append(s);
  const n=(tag,attrs,txt)=>{let a=document.createElementNS(svgNS,tag);for(const [k,v] of Object.entries(attrs))a.setAttribute(k,v);if(txt!==undefined)a.textContent=txt;s.append(a);return a};
  const z=residual?fit.residuals:y;const other=residual?[0]:fit.fitted;let loX=Math.min(...x),hiX=Math.max(...x),loY=Math.min(...z,...other),hiY=Math.max(...z,...other);if(loY===hiY){const d=Math.max(1,Math.abs(loY)*.1);loY-=d;hiY+=d;}const X=v=>52+348*(v-loX)/(hiX-loX),Y=v=>220-190*(v-loY)/(hiY-loY);
  for(let i=0;i<=4;i++){const a=loX+(hiX-loX)*i/4,b=loY+(hiY-loY)*i/4;n('path',{d:'M'+X(a)+' 30V220 M52 '+Y(b)+'H400',stroke:'currentColor',opacity:'.16'});n('text',{x:X(a),y:238,fill:'currentColor','font-size':9,'text-anchor':'middle'},Number(a.toPrecision(3)));n('text',{x:47,y:Y(b)+3,fill:'currentColor','font-size':9,'text-anchor':'end'},Number(b.toPrecision(3)));}
  let left=residual?0:fit.fitted[x.indexOf(loX)],right=residual?0:fit.fitted[x.indexOf(hiX)];n('line',{x1:X(loX),x2:X(hiX),y1:Y(left),y2:Y(right),stroke:'#d58c23','stroke-width':2});for(let i=0;i<x.length;i++)n('circle',{cx:X(x[i]),cy:Y(z[i]),r:3,fill:'#159f98'});
  n('text',{x:225,y:258,fill:'currentColor','font-size':11,'text-anchor':'middle'},'Input ('+xUnit+')');n('text',{x:52,y:18,fill:'currentColor','font-size':11},(residual?'Residual':'Response')+' ('+yUnit+')');e('figcaption',residual?'Residuals versus input; reference line = zero.':'Teal = entered readings; amber = fitted model.',figure);
 }
 function calculate(){
  clear();
  try{
   if(!title.value.trim()||!unitsX.value.trim()||!unitsY.value.trim())throw Error('Provide a dataset name and both units (use 1 for dimensionless).');
   if(title.value.length>160||unitsX.value.length>24||unitsY.value.length>24)throw Error('Dataset name or units too long.');
   if(csv.value.length>1024*1024)throw Error('CSV limit is 1 MB.');
   let rows=parseNumericCsv(csv.value,header.checked);if(rows.length>2000)throw Error('Maximum 2000 paired observations per analysis.');
   const x=rows.map(r=>r[0]),y=rows.map(r=>r[1]),d=descriptive(y),fit=linearFit(x,y);
   e('h2',synthetic.checked?'Synthetic analysis results':'User-entered analysis results',out);
   equation(String.raw`s^2=\frac{\sum_i(y_i-\bar y)^2}{n-1},\quad y=a+bx`,out);
   val('Observations',d.n,out);val('Response mean',fmt(d.mean)+' '+unitsY.value,out);val('Sample SD',fmt(d.sampleSD)+' '+unitsY.value,out);val('Standard error (iid assumption)',fmt(d.standardError)+' '+unitsY.value,out);val('Slope',fmt(fit.slope)+' '+unitsY.value+'/'+unitsX.value,out);val('Intercept',fmt(fit.intercept)+' '+unitsY.value,out);val('R²',fmt(fit.rSquared),out);val('Residual SD',fmt(fit.residualSD),out);for(const w of fit.warnings)e('p',w,out);
   plot(out,x,y,fit,unitsX.value,unitsY.value);plot(out,x,y,fit,unitsX.value,unitsY.value,true);
   const record={id:crypto.randomUUID(),title:title.value,unitsX:unitsX.value,unitsY:unitsY.value,csv:csv.value,header:header.checked,synthetic:synthetic.checked,createdAt:new Date().toISOString()};
   button('Save analysis locally',()=>{try{saved=[record,...saved.filter(r=>r.title!==record.title)].slice(0,30);put('analysis:saved',saved);drawSaved();notice.textContent='Saved locally.'}catch(err){notice.textContent='Save failed: '+err.message}},out);
   button('Export fit and residuals CSV',async()=>{try{const data='input,response,fitted,residual\n'+rows.map((r,i)=>[...r,fit.fitted[i],fit.residuals[i]].join(',')).join('\n');await exportFile('AML2060-'+(synthetic.checked?'synthetic-':'')+'fit.csv',new Blob([data],{type:'text/csv'}))}catch(err){notice.textContent=err.message}},out);
  }catch(err){notice.textContent=err.message;}
 }
 button('Calculate statistics and fit',calculate,section);
 const list=e('article',undefined,root);function drawSaved(){list.replaceChildren();e('h2','Saved analyses',list);if(!saved.length)e('p','No saved analyses.',list);for(const r of saved){const p=e('div',undefined,list);e('p',r.title+(r.synthetic?' (synthetic)':''),p);button('Open '+r.title,()=>load(r),p);button('Delete '+r.title,async()=>{if(!await confirm('Delete this saved analysis?'))return;saved=saved.filter(x=>x.id!==r.id);put('analysis:saved',saved);drawSaved()},p)}}drawSaved();
 const u=e('article',undefined,root);e('h2','Independent uncertainty calculator',u);e('p','Enter two numeric columns: sensitivity coefficient and standard uncertainty, with no header. All products must have the same output unit. This is a first-order uncorrelated-input calculation, not a worst-case bound.',u);const inp=label('Sensitivity, standard uncertainty','textarea',u);inp.value='1,3\n1,4';const res=e('div',undefined,u);button('Combine uncertainties',()=>{res.replaceChildren();try{let r=independentUncertainty(parseNumericCsv(inp.value).map(([sensitivity,standardUncertainty])=>({sensitivity,standardUncertainty})));equation(String.raw`u_y=\sqrt{\sum_i(c_i u_i)^2}`,res);val('Signed contributions',r.contributions.map(fmt).join(', '),res);val('Combined uncertainty',fmt(r.combined),res);e('p',r.assumptions,res)}catch(err){e('p',err.message,res)}},u);
}
