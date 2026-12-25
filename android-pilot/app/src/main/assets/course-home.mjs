// Course Home: Academic Hub Home → Course Home → section.
// Exactly six primary sections; attendance uses the saved records and timetable.
import {schedule,statistics,localDate,dayNames} from './attendance-core.mjs';import {animateNumber,animateWidth} from './fluid.mjs';

const ICONS={
 Notes:'M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM8 20a3 3 0 0 1 0-6h10M9 8h6M9 11h4',
 Tutorials:'M4 6l8-3 8 3-8 3zM7 8v5c0 1.7 2.2 3 5 3s5-1.3 5-3V8M20 6v6',
 Practice:'M9 11l2 2 4-4M5 4h14v16H5zM8 17h8',
 Formulas:'M17 5H8l5 7-5 7h9',
 Revision:'M6 5h12M6 9h12M6 13h8M6 17h5',
 Materials:'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
 Visuals:'M3 17c3-8 5-8 7-2s4 6 7-2 3-4 4-3',
 Analysis:'M4 20V10M10 20V4M16 20v-7M22 20H2',
};
const svgIcon=(name,parent)=>{const NS='http://www.w3.org/2000/svg',s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.setAttribute('class','ch-icon');const p=document.createElementNS(NS,'path');p.setAttribute('d',ICONS[name]);p.setAttribute('fill','none');p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width','1.6');p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');s.append(p);parent.append(s);return s};

export function attendanceSummary(code,readCourse,calendarDefaults){
 const read=(k,d)=>readCourse(code,'attendance:'+k,d);
 const slots=read('slots',[]),records=read('records',{}),extras=read('extras',[]),overrides=read('overrides',{}),target=read('target',null),policy=read('policy','exclude');
 const rows=schedule(slots,records,extras,{...calendarDefaults?.(code),...overrides}),today=localDate();
 const st=statistics(rows,today,target,policy);
 const kinds={};for(const r of rows){const k=r.component&&r.component!=='Class'?r.component:'Lecture';(kinds[k]??=[]).push(r)}
 const breakdown=Object.entries(kinds).map(([k,list])=>{const s=statistics(list,today,null,policy);return {kind:k,p:s.p,n:s.n}}).filter(b=>b.n||Object.keys(kinds).length>1);
 const now=new Date(),hhmm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
 const next=rows.find(r=>!r.archived&&r.status==='unmarked'&&(r.date>today||(r.date===today&&(!r.time||r.time>=hhmm))));
 return {st,target,breakdown,next,hasSchedule:slots.length>0||extras.length>0};
}

export function courseHome(root,ctx){
 const {course,title,e,button,navigate,readCourse,calendarDefaults,continueReading}=ctx;
 root.classList.add('course-home');
 const head=e('div',undefined,root);head.className='ch-head';e('small',course.code,head);e('h1',title,head);
 // Attendance — first and most prominent, ~15 % of the usable height.
 const a=attendanceSummary(course.code,readCourse,calendarDefaults);
 const att=button(undefined,()=>navigate('Attendance'),root);att.className='ch-attendance';att.setAttribute('aria-label','Attendance '+(a.st.percent===null?'no classes marked':a.st.percent.toFixed(1)+' percent')+'. Open attendance');
 const left=e('div',undefined,att);left.className='ch-att-main';
 e('small','Attendance',left);const pct=e('strong',a.st.percent===null?'—':a.st.percent.toFixed(1)+'%',left);if(a.st.percent!==null)animateNumber(pct,a.st.percent,{decimals:1,suffix:'%',key:'att:'+course.code});if(a.target!==null&&a.st.percent!==null)pct.dataset.state=a.st.percent>=a.target?'good':'warn';
 e('span',a.st.n?a.st.p+' / '+a.st.n+' classes attended':(a.hasSchedule?'No classes marked yet':'Set class days in attendance'),left);
 const right=e('div',undefined,att);right.className='ch-att-side';
 const bar=e('div',undefined,right);bar.className='ch-att-bar';const fill=e('i',undefined,bar);animateWidth(fill,a.st.percent??0,'att:'+course.code);if(a.target!==null){const t=e('b',undefined,bar);t.style.left=a.target+'%'}
 if(a.breakdown.length>1||(a.breakdown.length===1&&a.breakdown[0].kind!=='Lecture')){const bd=e('div',undefined,right);bd.className='ch-att-breakdown';for(const b of a.breakdown)e('span',b.kind+' '+(b.n?b.p+'/'+b.n:'—'),bd)}
 if(a.next){const d=new Date(a.next.date+'T00:00:00Z');e('span','Next: '+dayNames[d.getUTCDay()].slice(0,3)+' '+d.getUTCDate()+(a.next.time?' · '+a.next.time:'')+(a.next.component&&a.next.component!=='Class'?' · '+a.next.component:''),right).className='ch-att-next'}
 e('span','›',att).className='ch-att-go';
 // Notes — prominent card with Continue reading.
 const notes=e('div',undefined,root);notes.className='ch-notes';
 const nb=button(undefined,()=>navigate('Notes',{index:true}),notes);nb.className='ch-notes-open';svgIcon('Notes',nb);const nc=e('div',undefined,nb);e('strong','Notes',nc);
 const count=course.notes?course.notes.manifest.chapters.length:course.chapters.length;const pr=ctx.progress;e('small',count?(pr&&pr.done?pr.done+' of '+count+' chapters complete':count+' chapters')+(pr&&pr.bookmarks?' · '+pr.bookmarks+' bookmark'+(pr.bookmarks>1?'s':''):''):'Content planned',nc);if(count&&pr){const bar=e('div',undefined,nc);bar.className='ch-progress';bar.setAttribute('role','progressbar');bar.setAttribute('aria-valuenow',String(Math.round(100*pr.done/count)));bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');bar.setAttribute('aria-label','Chapters complete');animateWidth(e('i',undefined,bar),100*Math.min(pr.done,count)/count,'notes:'+course.code)};e('span','›',nb).className='ch-go';
 if(continueReading){const cr=button(undefined,continueReading.open,notes);cr.className='ch-continue';e('small','Continue reading',cr);e('span',continueReading.label,cr)}
 // Every other available section: Editorial Command index (compact, numbered, hairline rows).
 const list=e('div',undefined,root);list.className='ch-sections';list.setAttribute('role','navigation');list.setAttribute('aria-label','Course sections');
 e('h2','Sections',list);
 const iconFor={Tutorials:'Tutorials',Practice:'Practice',PracticeProblems:'Practice',Formulas:'Formulas',Revision:'Revision',Materials:'Materials',Visuals:'Visuals',Analysis:'Analysis'};
 const labelFor={Practice:'Practice Sheets',Formulas:'Formula Sheets',Revision:'Short Notes',PracticeProblems:'Practice Problems & Mock Exams',Materials:'Study Materials'};
 for(const [n,[route,label]] of (ctx.sections??[['Tutorials'],['Practice'],['Formulas'],['Revision']]).entries()){
  const b=button(undefined,()=>navigate(route),list);b.className='ed-row';b.dataset.route=route;
  e('span',String(n+1).padStart(2,'0'),b).className='ed-num';svgIcon(iconFor[route]??'Revision',b);
  e('span',labelFor[route]??label??route,b).className='ed-label';e('span','›',b).className='ed-meta'}
}

// Tutorials: existing course tutorial problems plus tutorial documents stored on the device.
export async function tutorialsPage(root,ctx){
 const {course,e,button,prose,listDocs,openMaterials,previewDocument}=ctx;
 root.classList.add('tutorials-page');e('h1','Tutorials');
 const items=(course.exercises??[]).flat().filter(q=>q&&/tutorial/i.test(q.type??''));
 const docs=(await listDocs()).filter(d=>/^Tutorial/.test(d.category)).sort((a,b)=>(a.tutorialNumber||0)-(b.tutorialNumber||0)||a.title.localeCompare(b.title));
 if(docs.length){const sec=e('section',undefined,root);e('h2','Tutorial sheets on this device',sec);for(const d of docs){const art=e('article',undefined,sec);art.className='material-record';e('h3',d.title,art);e('small',d.category+(d.tutorialNumber?' · Tutorial '+d.tutorialNumber:''),art);const pv=e('div',undefined,art);pv.className='material-preview';button('Preview',()=>previewDocument(d,pv),art)}}
 if(items.length){const sec=e('section',undefined,root);e('h2','Tutorial problems',sec);for(const [i,q] of items.entries()){const d=e('details',undefined,sec);d.className='tutorial-item';e('summary','Tutorial '+(i+1),d);prose(q.question,d);if(q.hint){const h=e('details',undefined,d);e('summary','Hint',h);prose(q.hint,h)}if(q.answer){const s=e('details',undefined,d);e('summary','Worked solution',s);prose(q.answer,s)}}}
 if(!docs.length&&!items.length){const empty=e('div',undefined,root);empty.className='hub-empty';e('p','No tutorials have been added for this course yet.',empty);e('small','Upload tutorial sheets (category “Tutorial”) in your course materials to keep them here offline.',empty)}
 button('Manage tutorial files',openMaterials,root).className='ch-secondary';
}
