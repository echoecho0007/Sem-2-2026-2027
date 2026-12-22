import {linkTopics} from './topics.mjs';
import {metadata,syllabus} from './syllabus.mjs';
import {foundation} from './learning/foundations.mjs';
import conduction from './learning/conduction.mjs';
import convection from './learning/convection.mjs';
import exchange from './learning/exchange.mjs';
import {extra} from './reference.mjs';
import {plots} from './plots.mjs';
import {tutorials} from './tutorials.mjs';
import investigations from './learning/investigations.mjs';
import {studio} from './learning/studio.mjs';
import {analysisWorkspace} from './thermal.mjs';
const lessons=[...conduction,...convection,...exchange];
const byUnit=new Map(syllabus.flatMap(c=>c.units).slice(1).map((u,i)=>[u,lessons[i]]));
const visualizations=[],additionalLabs=[],firstLabSection=[],academicArtifactSpecs=[];
function addLab(unit,c,i,j,section){
 const spec=plots[unit.slice(8)];
 if(!j){visualizations[i]=spec;firstLabSection[i]=section}
 else additionalLabs[i].push({section,spec});
 academicArtifactSpecs.push({id:unit==='aml2080-foundations'?unit+'-wall-explorer':unit+'-explorer',chapterId:c.id,section,title:spec[0],parameter:spec[1],axes:spec.slice(11,13),model:spec[13]});
}
const exercises=[];
const chapters=syllabus.map((c,i)=>{
 const {id,title,topics}=c;
 const chapter=i?{blocks:[],sections:[],practice:[],formulas:[],revisionGuide:[],shortNotes:''}:{...foundation,formulas:foundation.formulas.map(f=>({...f}))};
 const {blocks,sections,practice,formulas,revisionGuide}=chapter;
 const section=h=>sections.push([blocks.length,h]);
 const put=(value,type='Concept',kind='text')=>blocks.push({kind,type,value});
 additionalLabs[i]=[];
 const [prereq,extension,warning,mc,solution]=studio[i];
 if(i){
 section('What to predict');
 put(c.check,'Learning objectives');put(prereq,'Prerequisites');
 }else addLab(id,c,0,0,1);
 for(const [j,unit] of c.units.entries()){
 if(!i)break;
 const key=unit.slice(8);
 const [label,why,derive,f1,f2,limits,worked,...questions]=byUnit.get(unit);
 section(label+' · physical picture');
 put(why);put('courses/AML2080/assets/'+key+'.svg','Illustration','diagram');
 section(label+' · derivation');
 addLab(unit,c,i,j,sections.length-1);
 put(derive,'Derivation');
 const rows=[f1.split('|'),f2.split('|'),...extra.filter(r=>r[0]===key).map(r=>r.slice(1))];
 rows.forEach(([name,tex,variables,units,conditions,example],k)=>{
 const formula={id:unit+'-f-'+(k+1),name,tex,variables,units,conditions,example,chapterId:id,topicIds:topics.filter(t=>t.id.startsWith(unit+'-')).map(t=>t.id),significance:why};
 formulas.push(formula);put(name,'Definition');put(tex,'Equation','math');put(variables+'. Output in '+units+'. '+conditions+'.');put(example,'Worked example');
 });
 section(label+' · applications and limits');put(limits,'Assumptions');put(worked,'Worked example');
 revisionGuide.push(limits);
 chapter.shortNotes+=why+' '+derive+' ';
 questions.forEach((line,k)=>{
 const [question,answer,hint]=line.split('|');
 const q={id:unit+'-check-'+k,question,answer,hint,type:['Conceptual','Numerical','Derivation'][k],difficulty:['Foundation','Intermediate','Advanced'][k],marks:[3,5,8][k],tags:[id,...topics.filter(t=>t.id.startsWith(unit+'-')).map(t=>t.id)]};
 practice.push(q);put(JSON.stringify({question,answer,tags:q.tags}),'Practice','quiz');
 });
 }
 section('Engineering reasoning');put(extension,'Engineering application');put(warning,'Exam tip');
 const [caseTitle,...caseRows]=investigations[i];
 section(caseTitle);
 for(const line of caseRows){
  if(line.startsWith('?'))continue;
  if(line.startsWith('='))put(line.slice(1),'Equation','math');
  else put(line);
 }
 section('Tutorial '+(i+1)+' · guided solution');
 const [question,hint,answer]=tutorials[i];put(question,'Problem');put(hint,'Hint');put(answer,'Worked example');
 const tags=[id,...topics.map(t=>t.id)];
 exercises.push([{id:id+'-tutorial',type:'Tutorial',difficulty:'Advanced',marks:10,question,hint,answer,tags},
 {id:id+'-choice',type:'Multiple choice',difficulty:'Intermediate',marks:3,question:mc,hint:warning,answer:solution,tags}]);
 const more=caseRows.filter(x=>x.startsWith('?')).map((line,k)=>{
  const [question,hint,answer]=line.slice(1).split('|');
  return {id:id+'-case-'+k,question,hint,answer,tags,type:k?'Integrated':'Interpretation',difficulty:k?'Advanced':'Intermediate',marks:k?9:5};
 });
 exercises[i].push(...more);
 chapter.id=id;
 linkTopics(i,chapter,topics,exercises[i]);
 section('Recall and review');put(chapter.shortNotes.trim());put(c.check);put('Reading · '+c.reading+' (Incropera 7e, Holman 10e).');
 revisionGuide.push(warning,c.check);
 for(const f of formulas){f.chapterId=id;f.topicIds??=tags.slice(1);f.significance??=f.example}
 return {...chapter,id,title,topics,status:c.status,source:'IIT Delhi AML2080 · '+c.reading};
});
const modules=[['Principles and steady conduction',0,4],['Transient conduction',4,6],['Convection',6,10],['Heat exchangers',10,12],['Radiation',12,14]].map(([title,start,end])=>({title,start,end}));
const revisionSets=[3,6,9,12,14].map((end,i)=>({start:i*3,end,ids:chapters.slice(i*3,end).map(c=>c.id)}));
export default {...metadata,
 calendarDefaults:Object.fromEntries(Array.from({length:7},(_,i)=>['2027-02-'+(22+i),(i+1)%7])),
 syllabus,chapters,modules,revisionSets,visualizations,additionalLabs,firstLabSection,academicArtifactSpecs,analysisWorkspace,
 sections:chapters.map(c=>c.sections),practiceQuestions:chapters.flatMap((c,i)=>[...c.practice,...exercises[i]]),exercises,
 practiceMeta:chapters.map(c=>c.practice.map(q=>[q.type,q.difficulty,q.marks,q.hint])),
 revisionGuides:chapters.map(c=>c.revisionGuide),
 mockSets:[...revisionSets.map(r=>['Revision '+(r.start+1)+'–'+r.end,r.start,r.end]),['Minor practice · 1–7',0,7],['Major practice · 8–14',7,14],['Full course · 1–14',0,14]]};
