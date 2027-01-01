// Offline assessment renderer. Question data uses zero-based option indices.
export function checkAnswer(q,answer){
 if(q.type==='numeric'){
  const value=typeof answer?.value==='string'&&answer.value.trim()===''?NaN:Number(answer?.value);
  return Number.isFinite(value)&&Math.abs(value-q.answer)<=q.tolerance&&(!q.unit||String(answer.unit??'').trim()===q.unit);
 }
 const selected=Array.isArray(answer)?[...new Set(answer)]:[];
 return selected.length===q.correct.length&&q.correct.every(i=>selected.includes(i));
}
export function mountAssessment(block,parent,e,renderText){
 const root=e('section',undefined,parent);root.className='notes-tool notes-assessment';root.setAttribute('aria-label',block.title);
 const head=e('h4',block.title,root);const status=e('p',undefined,root);status.setAttribute('aria-live','polite');
 const content=e('div',undefined,root),nav=e('div',undefined,root);nav.className='assessment-nav';
 const questions=block.questions;let current=0,answers=new Map(),graded=new Map(),selection=[];
 const makeButton=(label,fn,container)=>{const b=e('button',label,container);b.type='button';b.onclick=fn;return b};
 const draw=()=>{
  content.replaceChildren();nav.replaceChildren();const q=questions[current];if(!q)return;
  status.textContent='Question '+(current+1)+' of '+questions.length+' · '+graded.size+' checked · '+[...graded.values()].filter(Boolean).length+' correct';
  renderText(q.prompt,content);const field=e('fieldset',undefined,content);field.className='assessment-choices';const legend=e('legend',q.type==='multiple'?'Select all correct options':q.type==='numeric'?'Enter your answer':'Choose one answer',field);
  let numeric,unit;selection=Array.isArray(answers.get(current))?[...answers.get(current)]:[];
  if(q.type==='numeric'){
   numeric=e('input',undefined,field);numeric.type='number';numeric.step='any';numeric.setAttribute('aria-label','Numerical answer');numeric.value=answers.get(current)?.value??'';
   if(q.unit){unit=e('input',undefined,field);unit.setAttribute('aria-label','Answer unit');unit.placeholder='Unit';unit.value=answers.get(current)?.unit??'';}
  }else for(const [i,opt] of q.options.entries()){
   const row=e('label',undefined,field);const input=e('input',undefined,row);input.type=q.type==='multiple'?'checkbox':'radio';input.name=block.sourceLine+'-'+current;input.checked=selection.includes(i);input.disabled=graded.has(current);
   renderText(opt,row);input.onchange=()=>{selection=q.type==='multiple'?(input.checked?[...new Set([...selection,i])]:selection.filter(x=>x!==i)):[i];};
  }
  const feedback=e('div',undefined,content);feedback.className='assessment-feedback';feedback.setAttribute('aria-live','polite');
  if(graded.has(current)){
   if(numeric)numeric.disabled=true;if(unit)unit.disabled=true;
   e('strong',graded.get(current)?'Correct':'Not quite',feedback);
   if(q.type!=='numeric')renderText('Correct answer: '+q.correct.map(i=>q.options[i]).join('; '),feedback);else renderText('Correct answer: '+q.answer+(q.unit?' '+q.unit:''),feedback);
   renderText(q.explanation,feedback);
   if(q.optionFeedback)for(const i of selection)if(q.optionFeedback[i])renderText(q.optionFeedback[i],feedback);
  }else makeButton('Check answer',()=>{
   const answer=q.type==='numeric'?{value:numeric.value,unit:unit?.value}:selection;
   if(q.type==='numeric'?numeric.value.trim()===''||!Number.isFinite(Number(numeric.value)):!selection.length){feedback.textContent='Enter or select an answer first.';return;}
   answers.set(current,answer);graded.set(current,checkAnswer(q,answer));draw();
  },content);
  const prev=makeButton('Previous',()=>{current--;draw()},nav);prev.disabled=current===0;
  const next=makeButton('Next',()=>{current++;draw()},nav);next.disabled=current===questions.length-1;
  makeButton('Reset assessment',()=>{answers.clear();graded.clear();current=0;draw()},nav);
 };draw();return root;
}
