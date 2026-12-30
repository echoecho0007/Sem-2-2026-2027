// Relocate a mounted Solution surface without cloning it or changing its storage key.
export function practiceLandscape({viewport,header,signal,get,put,onLayout,onResize}){
 const media=matchMedia('(min-width: 720px) and (orientation: landscape)');
 const shell=document.createElement('div');
 shell.className='practice-split';
 viewport.before(shell);shell.append(viewport);
 const divider=document.createElement('div');
 divider.className='practice-divider';divider.hidden=true;
 divider.setAttribute('role','separator');divider.setAttribute('aria-label','Resize question and Solution panels');
 divider.setAttribute('aria-orientation','vertical');divider.setAttribute('aria-valuemin','28');divider.setAttribute('aria-valuemax','72');divider.tabIndex=0;
 const pane=document.createElement('aside');pane.className='practice-writing-pane';pane.hidden=true;
 pane.setAttribute('aria-label','Solution workspace');
 const label=document.createElement('div');label.className='practice-writing-label';
 const question=document.createElement('strong');question.textContent='Solution';
 const expand=document.createElement('button');expand.type='button';expand.textContent='Full width';
 label.append(question,expand);pane.append(label);
 const scroll=document.createElement('div');scroll.className='practice-writing-scroll';pane.append(scroll);
 const empty=document.createElement('p');empty.textContent='Select Solution below a question to write here.';scroll.append(empty);
 shell.append(divider,pane);
 const toggle=document.createElement('button');
 const questions=document.createElement('button');
 questions.type='button';questions.hidden=true;questions.className='practice-questions-full';
 header.append(questions);
 toggle.type='button';toggle.className='practice-split-toggle';toggle.hidden=true;header.append(toggle);
 let inline=get('practice:landscape-inline',false),width=Number(get('practice:split-width',50))||50;
 let current=null,placeholder=null,drag=null,frame=0;
 function setWidth(value){
  width=Math.round(Math.max(28,Math.min(72,value)));
  shell.style.setProperty('--question-width',width+'%');divider.setAttribute('aria-valuenow',String(width));
 }
 setWidth(width);
 function relocate(next){
  if(current===next)return;
  if(placeholder){placeholder.replaceWith(current.host);placeholder=null;}
  current=next;
  if(current){placeholder=document.createComment('Inline Solution');current.host.before(placeholder);scroll.append(current.host);}
  empty.hidden=!!current;expand.hidden=!current;
  question.textContent=current?'Solution · Q'+current.data.number:'Solution';
 }
 function full(value){
  shell.classList.toggle('practice-write-full',value);expand.textContent=value?'Split view':'Full width';
  expand.setAttribute('aria-pressed',String(value));
 }
 function questionFull(value){
  shell.classList.toggle('practice-question-full',value);
  questions.textContent=value?'Show Solution':'Full questions';
  questions.setAttribute('aria-pressed',String(value));
 }
 questionFull(false);
 questions.onclick=()=>onLayout(()=>{
  full(false);questionFull(!shell.classList.contains('practice-question-full'));
 });
 expand.onclick=()=>onLayout(()=>{
  questionFull(false);full(!shell.classList.contains('practice-write-full'));
 });
 function sync(active){
  const split=media.matches&&!inline;
  toggle.hidden=!media.matches;toggle.textContent=inline?'Split view':'Inline solutions';
  questions.hidden=!split;
  if(!split)questionFull(false);
  pane.hidden=divider.hidden=!split;shell.classList.toggle('practice-split-active',split);
  if(!split||!active)full(false);
  relocate(split&&active&&!active.host.hidden?active:null);
 }
 toggle.onclick=()=>onLayout(()=>{
  inline=!inline;put('practice:landscape-inline',inline);sync(onResize());
 });
 media.addEventListener('change',()=>onLayout(()=>sync(onResize())),{signal});
 divider.onpointerdown=ev=>{
  if(ev.button!==0||drag!==null)return;
  ev.preventDefault();drag=ev.pointerId;divider.setPointerCapture(drag);
 };
 divider.onpointermove=ev=>{
  if(drag!==ev.pointerId)return;
  const bounds=shell.getBoundingClientRect(),value=100*(ev.clientX-bounds.left)/bounds.width;
  cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>onLayout(()=>setWidth(value)));
 };
 divider.onpointerup=divider.onpointercancel=divider.onlostpointercapture=ev=>{
  if(drag!==ev.pointerId)return;
  drag=null;put('practice:split-width',width);
 };
 divider.onkeydown=ev=>{
  if(!['ArrowLeft','ArrowRight'].includes(ev.key))return;
  ev.preventDefault();onLayout(()=>setWidth(width+(ev.key==='ArrowRight'?3:-3)));put('practice:split-width',width);
 };
 signal.addEventListener('abort',()=>{cancelAnimationFrame(frame);relocate(null)},{once:true});
 sync(null);
 return {sync,get split(){return media.matches&&!inline}};
}
