import {calculate} from './practice-calculation.mjs';

const modes={
 scientific:{label:'Scientific',ops:{evaluate:['Evaluate','Expression']}},
 matrix:{label:'Matrix',ops:{
  add:['Add','Matrix A','Matrix B'],multiply:['Multiply','Matrix A','Matrix B'],
  determinant:['Determinant','Matrix'],inverse:['Inverse','Matrix'],transpose:['Transpose','Matrix'],
  solve:['Solve Ax = b','Matrix A','Vector b']
 }},
 complex:{label:'Complex',ops:{
  evaluate:['Arithmetic','Expression'],polar:['To polar','Complex expression'],
  rectangular:['From polar','Magnitude','Phase']
 }},
 equation:{label:'Equation solver',ops:{
  polynomial:['Polynomial roots','Coefficients, constant term first (degree ≤ 3)'],
  bracket:['Numerical root','f(x)','Lower bound','Upper bound']
 }},
 calculus:{label:'Calculus',ops:{
  differentiate:['Numerical derivative','f(x)','At x'],integrate:['Definite integral','f(x)','Lower bound','Upper bound']
 }},
 engineering:{label:'Engineering',ops:{
  convert:['Unit conversion','Value','From unit','To unit'],notation:['Engineering notation','Value']
 }},
 statistics:{label:'Statistics',ops:{
  mean:['Mean','Values'],variance:['Sample variance','Values'],deviation:['Sample standard deviation','Values'],
  regression:['Linear regression','X values','Y values']
 }}
};
const keys=['7','8','9','÷','4','5','6','×','1','2','3','−','0','.','(',')','^','π','e','ans','sin(','cos(','tan(','sqrt(','log10(','ln(','abs(','!'];
const shifted=['7','8','9','÷','4','5','6','×','1','2','3','−','0','.','(',')','^','π','e','ans','asin(','acos(','atan(','cbrt(','sinh(','cosh(','tanh(','recip('];
let loading;
function mathRuntime(){
 return loading??=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src=new URL('./vendor/mathjs/math.js',import.meta.url);
  script.onload=()=>globalThis.math?.parse?resolve(globalThis.math):reject(Error('Calculator runtime could not be initialized.'));
  script.onerror=()=>{script.remove();reject(Error('Calculator runtime could not be loaded.'))};
  document.head.append(script);
 }).catch(error=>{loading=null;throw error});
}
function elem(tag,text,parent){
 const e=document.createElement(tag);
 if(text!==undefined)e.textContent=text;
 parent?.append(e);
 return e;
}
function control(label,content,parent,callback){
 const b=elem('button',content,parent);b.type='button';b.setAttribute('aria-label',label);b.onclick=callback;return b;
}
export function calculator({get,put}){
 let state=get('practice:calculator',{}),math,mathPromise,removed=false,ans=0;
 if(!modes[state.mode])state={...state,mode:'scientific',op:'evaluate'};
 const pane=elem('section',undefined,document.body);pane.className='practice-calculator';pane.hidden=true;pane.setAttribute('aria-label','Scientific calculator');
 const limit=()=>{
  if(!pane.classList.contains('minimized')){
   if(state.width)pane.style.width=Math.min(innerWidth-8,state.width)+'px';
   if(state.height)pane.style.height=Math.min(innerHeight*.71,state.height)+'px';
  }else{pane.style.width='';pane.style.height=''}
  pane.style.left=Math.max(0,Math.min(innerWidth-pane.offsetWidth,Number(state.x??innerWidth-350)))+'px';
  pane.style.top=Math.max(0,Math.min(innerHeight-44,Number(state.y??95)))+'px';
 };
 const save=()=>put('practice:calculator',state);
 const head=elem('div',undefined,pane);head.className='practice-calc-head';
 elem('strong','Scientific calculator',head);
 const mini=control('Minimize calculator','−',head,()=>{pane.classList.add('minimized');mini.hidden=true;restore.hidden=false;close.hidden=true;limit()});
 const restore=control('Restore calculator','▦',head,()=>{pane.classList.remove('minimized');mini.hidden=false;restore.hidden=true;close.hidden=false;limit()});restore.hidden=true;
 const close=control('Close calculator','×',head,()=>{pane.hidden=true;save()});
 let drag;
 head.onpointerdown=ev=>{if(ev.target.closest('button'))return;head.setPointerCapture(ev.pointerId);drag={id:ev.pointerId,dx:ev.clientX-pane.offsetLeft,dy:ev.clientY-pane.offsetTop}};
 head.onpointermove=ev=>{if(drag?.id!==ev.pointerId)return;state.x=ev.clientX-drag.dx;state.y=ev.clientY-drag.dy;limit()};
 head.onpointerup=head.onpointercancel=()=>{if(drag){drag=null;save()}};
 const form=elem('form',undefined,pane);
 const grip=control('Resize calculator','◢',pane,()=>{});
 grip.className='practice-calc-resize';
 let resizing;
 grip.onpointerdown=ev=>{
  grip.setPointerCapture(ev.pointerId);
  resizing={id:ev.pointerId,x:ev.clientX,y:ev.clientY,w:pane.offsetWidth,h:pane.offsetHeight};
 };
 function adjustSize(w,h){
  state.width=Math.max(Math.min(230,innerWidth-8),Math.min(innerWidth-8,w));
  state.height=Math.max(150,Math.min(innerHeight*.71,h));
  limit();save();
 }
 grip.onpointermove=ev=>{if(resizing?.id===ev.pointerId)adjustSize(resizing.w+ev.clientX-resizing.x,resizing.h+ev.clientY-resizing.y)};
 grip.onpointerup=grip.onpointercancel=()=>{resizing=null};
 grip.onkeydown=ev=>{
  const delta={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[ev.key];
  if(delta){ev.preventDefault();adjustSize(pane.offsetWidth+delta[0],pane.offsetHeight+delta[1])}
 };
 const selectors=elem('div',undefined,form);selectors.className='practice-calc-selectors';
 const modeSelect=elem('select',undefined,selectors);modeSelect.setAttribute('aria-label','Calculator mode');
 const operation=elem('select',undefined,selectors);operation.setAttribute('aria-label','Calculator operation');
 for(const [mode,config] of Object.entries(modes)){const opt=elem('option',config.label,modeSelect);opt.value=mode}
 modeSelect.value=state.mode;
 const angle=control('Toggle degrees or radians',state.degrees?'DEG':'RAD',selectors,()=>{state.degrees=!state.degrees;angle.textContent=state.degrees?'DEG':'RAD';save()});
 const fieldGroup=elem('div',undefined,form);
 const result=elem('output',state.result??'',form);result.setAttribute('aria-live','polite');
 const keypad=elem('div',undefined,form);keypad.className='practice-calc-keys';
 const bottom=elem('div',undefined,form);bottom.className='practice-calc-selectors';
 const run=elem('button','Calculate',bottom);run.type='submit';
 const history=elem('details',undefined,form);elem('summary','History',history);
 const list=elem('ol',undefined,history);
 const configure=()=>{
  const ops=modes[state.mode].ops;
  if(!ops[state.op])state.op=Object.keys(ops)[0];
  operation.replaceChildren();
  for(const [key,[label]] of Object.entries(ops)){const o=elem('option',label,operation);o.value=key}
  operation.hidden=Object.keys(ops).length===1;operation.value=state.op;
  fieldGroup.replaceChildren();
  for(const [i,label] of ops[state.op].slice(1).entries()){
   const wrapper=elem('label',label,fieldGroup),input=elem('input',undefined,wrapper),key=['input','secondary','bounds'][i];
   input.value=state[key]??'';input.autocomplete='off';input.spellcheck=false;
   input.oninput=()=>{state[key]=input.value;save()};
  }
  keypad.hidden=state.mode!=='scientific';drawKeys();
 };
 function drawKeys(){
  keypad.replaceChildren();if(keypad.hidden)return;
  const input=fieldGroup.querySelector('input');
  control('Secondary functions','2nd',keypad,()=>{state.shift=!state.shift;drawKeys();save()}).setAttribute('aria-pressed',String(!!state.shift));
  control('Clear expression','C',keypad,()=>{input.value=state.input='';result.textContent='';save()});
  control('Backspace','⌫',keypad,()=>{const from=input.selectionStart,to=input.selectionEnd;if(from!==null){input.setRangeText('',from===to?Math.max(0,from-1):from,to,'end');input.oninput()}});
  for(const k of state.shift?shifted:keys)control(k,k,keypad,()=>{
   input.setRangeText(k,input.selectionStart??input.value.length,input.selectionEnd??input.value.length,'end');input.oninput();
  }).onpointerdown=ev=>ev.preventDefault();
 }
 function drawHistory(){
  list.replaceChildren();
  for(const h of [...(state.history??[])].reverse()){
   const li=elem('li',undefined,list);
   control('Recall '+h.input,h.input+' = '+h.result,li,()=>{Object.assign(state,h);modeSelect.value=state.mode;result.textContent=h.result;configure();save()});
  }
 }
 modeSelect.onchange=()=>{state.mode=modeSelect.value;state.op='';configure();save()};
 operation.onchange=()=>{state.op=operation.value;configure();save()};
 form.onsubmit=async ev=>{
  ev.preventDefault();run.disabled=true;
  try{
   math??=await (mathPromise??=mathRuntime());
   if(!ans&&state.last)ans=JSON.parse(JSON.stringify(state.last),math.reviver);
   const computed=calculate(math,{...state,ans});
   result.textContent=state.result=computed.text;result.classList.remove('invalid');
   ans=computed.value;state.last=JSON.parse(JSON.stringify(ans));
   const {mode,op,input,secondary,bounds,degrees}=state,h={mode,op,input,secondary,bounds,degrees,result:computed.text};
   state.history=[...(state.history??[]),h].slice(-40);save();drawHistory();
  }catch(error){mathPromise=null;result.textContent=error.message;result.classList.add('invalid')}
  finally{run.disabled=false}
 };
 const resize=()=>{if(!pane.hidden)limit()};window.addEventListener('resize',resize,{passive:true});
 configure();drawHistory();
 return {
  toggle(){if(removed)return;pane.hidden=!pane.hidden;if(!pane.hidden)limit();else save()},
  destroy(){removed=true;save();window.removeEventListener('resize',resize);pane.remove()}
 };
}
