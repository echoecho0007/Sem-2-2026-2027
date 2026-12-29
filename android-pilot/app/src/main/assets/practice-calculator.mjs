import {calculate,engineeringDisplay} from './practice-calculation.mjs';
import {haptic} from './fluid.mjs';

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
const functions=[
 ['sin','sin('],['cos','cos('],['tan','tan('],['√','sqrt('],['xʸ','^'],
 ['log','log10('],['ln','ln('],['eˣ','exp('],['π','π'],['x!','!'],
];
const shifted=[
 ['sin⁻¹','asin('],['cos⁻¹','acos('],['tan⁻¹','atan('],['∛','cbrt('],['x²','^2'],
 ['sinh','sinh('],['cosh','cosh('],['tanh','tanh('],['|x|','abs('],['1/x','recip('],
];
const numeric=[
 '7','8','9','÷','(', '4','5','6','×',')', '1','2','3','−','ANS', '0','.','EE','+','=',
];
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
const px=value=>Math.round(value)+'px';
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
 const b=elem('button',content,parent);b.type='button';b.setAttribute('aria-label',label);b.onclick=()=>{haptic('tick');callback()};return b;
}
export function calculator({get,put,onInteraction=()=>{}}){
 const state={...get('practice:calculator',{})};
 if(!modes[state.mode]){state.mode='scientific';state.op='evaluate'}
 let math,mathPromise,removed=false,gesture,repaint=0;
 const pane=elem('section',undefined,document.body);
 pane.className='practice-calculator';pane.dataset.nativeControls='';pane.hidden=true;pane.setAttribute('aria-label','Scientific calculator');
 const save=()=>put('practice:calculator',state);
 const view=()=>{
  const v=window.visualViewport;
  return {left:(v?.offsetLeft??0)+6,top:(v?.offsetTop??0)+6,width:(v?.width??innerWidth)-12,height:(v?.height??innerHeight)-12};
 };
 function apply(preferred=state){
  if(pane.hidden)return;
  const v=view(),mini=pane.classList.contains('minimized');
  const maxWidth=Math.min(620,v.width),maxHeight=Math.min(780,v.height);
  const w=mini?48:clamp(preferred.width??(v.width>v.height?510:346),Math.min(286,maxWidth),maxWidth);
  const h=mini?48:clamp(preferred.height??538,Math.min(258,maxHeight),maxHeight);
  pane.style.setProperty('--calculator-width',px(w));
  pane.style.setProperty('--calculator-height',px(h));
  pane.style.setProperty('--calculator-x',px(clamp(preferred.x??v.left+v.width-w-4,v.left,v.left+v.width-w)));
  pane.style.setProperty('--calculator-y',px(clamp(preferred.y??v.top+42,v.top,v.top+v.height-h)));
 }
 const head=elem('div',undefined,pane);head.className='practice-calc-head';
 elem('strong','Scientific calculator',head);
 const mini=control('Minimize calculator','−',head,()=>setMinimized(true));
 const restore=control('Restore calculator','▦',head,()=>setMinimized(false));
 const close=control('Close calculator','×',head,()=>{pane.hidden=true;save()});
 function setMinimized(value){
  pane.classList.toggle('minimized',value);state.minimized=value;
  mini.hidden=close.hidden=value;restore.hidden=!value;apply();save();
 }
 const form=elem('form',undefined,pane);form.className='practice-calc-body';
 const foot=elem('div',undefined,pane);foot.className='practice-calc-foot';
 const grip=control('Resize calculator','',foot,()=>{});
 grip.className='practice-calc-resize';
 const rememberBounds=()=>{
  const r=pane.getBoundingClientRect();
  Object.assign(state,{x:r.left,y:r.top,width:r.width,height:r.height});
 };
 function attachGesture(target,resize){
  target.addEventListener('pointerdown',ev=>{
   if(gesture||ev.button!==0||(!resize&&ev.target.closest('button')))return;
   ev.preventDefault();target.setPointerCapture(ev.pointerId);
   const r=pane.getBoundingClientRect();
   gesture={id:ev.pointerId,clientX:ev.clientX,clientY:ev.clientY,x:r.left,y:r.top,width:r.width,height:r.height};
   onInteraction(true);
  });
  target.addEventListener('pointermove',ev=>{
   if(gesture?.id!==ev.pointerId)return;
   const g=gesture,dx=ev.clientX-g.clientX,dy=ev.clientY-g.clientY;
   const v=view();
   g.next=resize?
    {...g,width:Math.min(g.width+dx,v.left+v.width-g.x),height:Math.min(g.height+dy,v.top+v.height-g.y)}:
    {...g,x:g.x+dx,y:g.y+dy};
   if(!repaint)repaint=requestAnimationFrame(()=>{repaint=0;if(gesture?.next)apply(gesture.next)});
  });
  function finish(ev){
   if(gesture?.id!==ev.pointerId)return;
   cancelAnimationFrame(repaint);repaint=0;
   if(gesture.next){apply(gesture.next);rememberBounds();save()}
   gesture=null;onInteraction(false);
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture'])target.addEventListener(name,finish);
 }
 attachGesture(head,false);attachGesture(grip,true);
 grip.onkeydown=ev=>{
  const delta={ArrowLeft:[-24,0],ArrowRight:[24,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[ev.key];
  if(!delta)return;
  ev.preventDefault();
  const r=pane.getBoundingClientRect();
  apply({x:r.left,y:r.top,width:r.width+delta[0],height:r.height+delta[1]});
  rememberBounds();save();
 };
 const options=elem('div',undefined,form);options.className='practice-calc-options';
 const angle=control('Toggle degrees or radians',state.degrees?'DEG':'RAD',options,()=>{
  state.degrees=!state.degrees;angle.textContent=state.degrees?'DEG':'RAD';save();
 });
 const advanced=control('Advanced functions','Advanced',options,()=>{
  if(!selectors.hidden&&state.mode!=='scientific'){state.mode='scientific';state.op='evaluate';configure();save()}
  selectors.hidden=!selectors.hidden;advanced.setAttribute('aria-expanded',String(!selectors.hidden));
 });
 const historyToggle=control('Calculation history','History',options,()=>{
  history.hidden=!history.hidden;historyToggle.setAttribute('aria-expanded',String(!history.hidden));
 });
 const selectors=elem('div',undefined,form);selectors.className='practice-calc-selectors';
 selectors.hidden=state.mode==='scientific';advanced.setAttribute('aria-expanded',String(!selectors.hidden));
 const modeSelect=elem('select',undefined,selectors);modeSelect.setAttribute('aria-label','Calculator mode');
 const operation=elem('select',undefined,selectors);operation.setAttribute('aria-label','Calculator operation');
 for(const [mode,config] of Object.entries(modes)){const opt=elem('option',config.label,modeSelect);opt.value=mode}
 const display=elem('div',undefined,form);display.className='practice-calc-display';
 const fieldGroup=elem('div',undefined,display);
 const result=elem('output',engineeringDisplay(state.result??''),display);result.setAttribute('aria-live','polite');result.setAttribute('aria-label','Calculation result');
 const history=elem('div',undefined,form);history.hidden=true;history.className='practice-calc-history';
 historyToggle.setAttribute('aria-expanded','false');
 const list=elem('ol',undefined,history);
 const keypad=elem('div',undefined,form);keypad.className='practice-calc-keypad';
 const actions=elem('div',undefined,keypad);actions.className='practice-calc-actions';
 const shift=control('Secondary functions','2nd',actions,()=>{state.shift=!state.shift;drawFunctions();save()});
 const clear=control('Clear expression','AC',actions,()=>{
  const input=fieldGroup.querySelector('input');input.value=state.input='';result.textContent=state.result='';result.classList.remove('invalid');save();
 });
 const backspace=control('Backspace','⌫',actions,()=>{
  const input=fieldGroup.querySelector('input'),from=input.selectionStart,to=input.selectionEnd;
  input.setRangeText('',from===to?Math.max(0,from-1):from,to,'end');input.oninput();
 });
 for(const button of [clear,backspace,shift])button.onpointerdown=ev=>ev.preventDefault();
 const grid=elem('div',undefined,keypad);grid.className='practice-calc-keys';
 const symbolGrid=elem('div',undefined,grid);symbolGrid.className='practice-calc-symbols';
 const numberGrid=elem('div',undefined,grid);numberGrid.className='practice-calc-numbers';
 const evaluate=elem('button','Calculate',form);evaluate.type='submit';evaluate.className='practice-calc-run';
 function insert(token){
  const field=fieldGroup.querySelector('input');
  field.setRangeText(token,field.selectionStart,field.selectionEnd,'end');field.oninput();
 }
 function key(parent,label,token,kind){
  const b=control(label,label,parent,()=>insert(token));
  b.className='practice-key-'+kind;
  b.onpointerdown=ev=>ev.preventDefault();
  return b;
 }
 for(const label of numeric){
  if(label==='='){
   const b=elem('button','=',numberGrid);b.type='submit';b.className='practice-key-equals';b.setAttribute('aria-label','Calculate');
  }else key(numberGrid,label,({EE:'e',ANS:'ans'})[label]??label,/^\d$|^\.$/.test(label)?'number':'operator');
 }
 function drawFunctions(){
  shift.setAttribute('aria-pressed',String(!!state.shift));
  symbolGrid.replaceChildren();
  for(const [label,token] of state.shift?shifted:functions)key(symbolGrid,label,token,'function');
 }
 function configure(){
  const ops=modes[state.mode].ops;
  if(!ops[state.op])state.op=Object.keys(ops)[0];
  modeSelect.value=state.mode;operation.replaceChildren();
  for(const [key,[label]] of Object.entries(ops)){const o=elem('option',label,operation);o.value=key}
  operation.hidden=Object.keys(ops).length===1;operation.value=state.op;
  fieldGroup.replaceChildren();
  for(const [i,label] of ops[state.op].slice(1).entries()){
   const wrapper=elem('label',undefined,fieldGroup),input=elem('input',undefined,wrapper),key=['input','secondary','bounds'][i];
   input.setAttribute('aria-label',label);input.placeholder=label;
   input.value=state[key]??'';input.autocomplete='off';input.spellcheck=false;
   input.oninput=()=>{state[key]=input.value;save()};
  }
  keypad.hidden=state.mode!=='scientific';evaluate.hidden=!keypad.hidden;
 }
 function drawHistory(){
  list.replaceChildren();
  if(!state.history?.length)elem('li','No calculations yet',list);
  for(const h of [...(state.history??[])].reverse()){
   const li=elem('li',undefined,list);
   control('Recall '+h.input,h.input+' = '+engineeringDisplay(h.result),li,()=>{
    Object.assign(state,h);selectors.hidden=h.mode==='scientific';
    advanced.setAttribute('aria-expanded',String(!selectors.hidden));
    result.textContent=engineeringDisplay(h.result);result.classList.remove('invalid');configure();save();
   });
  }
 }
 modeSelect.onchange=()=>{state.mode=modeSelect.value;state.op='';configure();save()};
 operation.onchange=()=>{state.op=operation.value;configure();save()};
 let calculating=false;
 form.onsubmit=async ev=>{
  ev.preventDefault();if(calculating)return;haptic('tick');calculating=true;
  try{
   math??=await (mathPromise??=mathRuntime());
   const ans=state.last==null?0:JSON.parse(JSON.stringify(state.last),math.reviver);
   const computed=calculate(math,{...state,ans});
   result.textContent=state.result=computed.text;result.classList.remove('invalid');
   state.last=JSON.parse(JSON.stringify(computed.value));
   const {mode,op,input,secondary,bounds,degrees}=state,h={mode,op,input,secondary,bounds,degrees,result:computed.text};
   state.history=[...(state.history??[]),h].slice(-40);save();drawHistory();
  }catch(error){mathPromise=null;result.textContent=error.message;result.classList.add('invalid')}
  finally{calculating=false}
 };
 const resize=()=>apply();
 window.addEventListener('resize',resize,{passive:true});
 window.visualViewport?.addEventListener('resize',resize,{passive:true});
 window.visualViewport?.addEventListener('scroll',resize,{passive:true});
 setMinimized(!!state.minimized);configure();drawFunctions();drawHistory();
 return {
  toggle(){
   if(removed)return;
   if(!pane.hidden&&state.minimized){setMinimized(false);return}
   pane.hidden=!pane.hidden;if(!pane.hidden)apply();else save();
  },
  destroy(){
   removed=true;save();cancelAnimationFrame(repaint);
   window.removeEventListener('resize',resize);
   window.visualViewport?.removeEventListener('resize',resize);
   window.visualViewport?.removeEventListener('scroll',resize);
   pane.remove();
  }
 };
}
