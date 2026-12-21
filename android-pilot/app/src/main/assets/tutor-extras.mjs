import {explorers} from './courses/AML2050/tutoring/ode-explorers.mjs';
import {probabilityExplorers} from './courses/AML2050/tutoring/probability-explorers.mjs';
import {pdeExplorers} from './courses/AML2050/tutoring/pde-explorers.mjs';
import {transformExplorers} from './courses/AML2050/tutoring/transform-explorers.mjs';
import {staticFigure} from './book-figure-renderer.mjs';
export function renderTutorExtras(lesson,parent,{e,button,equation}){
 if(lesson.explorer){
  const spec=explorers[lesson.explorer]??probabilityExplorers[lesson.explorer]??pdeExplorers[lesson.explorer]??transformExplorers[lesson.explorer];if(!spec)throw Error('Unknown tutorial explorer '+lesson.explorer);
  const box=e('section',undefined,parent);box.className='tutor-explorer';e('h4',spec.title,box);e('p',spec.purpose,box);
  const values={},controls={};
  const params=e('div',undefined,box);
  for(const [key,label,min,max,step,initial] of spec.params){
   values[key]=initial;const l=e('label',label+' ',params);l.style.display='flex';l.style.flexWrap='wrap';l.style.alignItems='center';l.style.gap='0.35rem';const input=e('input',undefined,l);input.type='range';input.min=min;input.max=max;input.step=step;input.value=initial;input.setAttribute('aria-label',label);input.style.flex='1 1 100px';input.style.minWidth='0';input.style.maxWidth='100%';const out=e('output',String(initial),l);controls[key]={input,out,initial};input.oninput=()=>{values[key]=Number(input.value);out.textContent=input.value;draw()};
  }
  button('Reset exploration',()=>{for(const [key,c] of Object.entries(controls)){values[key]=c.initial;c.input.value=c.initial;c.out.textContent=String(c.initial)}draw()},box);
  const math=e('div',undefined,box),graph=e('div',undefined,box),read=e('p','',box);read.setAttribute('aria-live','polite');e('p',spec.observe,box);
  function draw(){const f=spec.model(values);math.replaceChildren();equation(f.tex,math);graph.replaceChildren();for(const [i,s] of [f,...(f.secondary?[f.secondary]:[])].entries()){const figure=staticFigure(s,graph,'T-'+lesson.id+'-'+i);figure.classList.remove('book-figure');figure.classList.add('tutor-plot');figure.style.margin='0.75rem 0';figure.style.minWidth='0';figure.querySelector('.figure-title').textContent=s.title;figure.querySelector('svg').style.display='block';figure.querySelector('svg').style.width='100%';figure.querySelector('svg').style.maxWidth='620px';}read.textContent=f.readout}
  draw();
 }
 for(const q of lesson.checkpoints??[]){
  const panel=e('section',undefined,parent);panel.className='tutor-checkpoint';e('h4','Concept checkpoint',panel);e('p',q.question,panel);const feedback=e('p','Choose an answer to check your reasoning.',panel);feedback.setAttribute('aria-live','polite');const choices=[];
  for(const [i,c] of q.choices.entries()){const b=button(c,()=>{for(const x of choices)x.setAttribute('aria-pressed','false');b.setAttribute('aria-pressed','true');feedback.textContent=(i===q.correct?'Correct. ':'Try again. ')+q.feedback[i]},panel);b.setAttribute('aria-pressed','false');choices.push(b)}
 }
}
