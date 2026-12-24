import {hubConfirm as confirm} from './hub-controls.mjs';
import {schedule,statistics,localDate,dayNames} from './attendance-core.mjs';
// Minimal attendance: the user picks the weekdays a course meets, then marks each
// class P (present), A (absent) or E (excused: not held / not taken / not counted).
// Storage keys and record shapes are shared with the advanced attendance centre.
const order=[1,2,3,4,5,6,0],short=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const monthNames=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const choices=[['present','P','Present'],['absent','A','Absent'],['excused','E','Excused']];
const pretty=d=>{const x=new Date(d+'T00:00:00Z');return short[x.getUTCDay()]+', '+x.getUTCDate()+' '+monthNames[x.getUTCMonth()]};
let view=null,limit=30;
export function simpleAttendance(root,{e,button,render,courseCode,courseCodes,calendarDefaults,readCourse,writeCourse,chooseCourse,openAdvanced}){
 const code=courseCode,today=localDate();
 const read=(k,d)=>readCourse(code,'attendance:'+k,d),write=(k,v)=>writeCourse(code,'attendance:'+k,v);
 const slots=read('slots',[]),records=read('records',{}),extras=read('extras',[]),overrides=read('overrides',{}),policy=read('policy','exclude'),target=read('target',null);
 const rows=schedule(slots,records,extras,{...calendarDefaults?.(code),...overrides});
 const st=statistics(rows,today,target,policy);
 root.classList.add('att-simple');
 const head=e('div',undefined,root);head.className='as-head';e('h1','Attendance',head);
 const chips=e('div',undefined,root);chips.className='as-courses';chips.setAttribute('role','group');chips.setAttribute('aria-label','Course');
 for(const c of courseCodes){const b=button(c,()=>{if(c!==code){view=null;limit=30;chooseCourse(c)}},chips);b.setAttribute('aria-pressed',String(c===code));if(c===code)requestAnimationFrame(()=>b.scrollIntoView?.({block:'nearest',inline:'center'}))}
 const summary=e('section',undefined,root);summary.className='as-summary';
 const big=e('div',undefined,summary);big.className='as-percent';e('strong',st.percent===null?'—':st.percent.toFixed(1)+'%',big);e('small',st.n?st.p+' of '+st.n+' counted classes':'No classes marked yet',big);
 const counts=e('div',undefined,summary);counts.className='as-counts';
 for(const [k,l] of [['present','P'],['absent','A'],['excused','E']]){const x=e('div',undefined,counts);x.dataset.status=k;e('strong',String(k==='excused'?st.excused+st.cancelled:st[k]),x);e('small',l,x)}
 if(st.n){const bar=e('div',undefined,summary);bar.className='as-bar';const fill=e('i',undefined,bar);fill.style.width=st.percent+'%';if(target!==null){const t=e('b',undefined,bar);t.style.left=target+'%';t.title='Target '+target+'%'}}
 if(target!==null&&st.required!==null)e('p',st.possible?(st.safe+' more absences allowed to stay at '+target+'%'):'Target of '+target+'% can no longer be reached',summary).className='as-hint';
 const days=e('section',undefined,root);days.className='as-days';const dh=e('div',undefined,days);dh.className='as-section-head';e('h2','Class days',dh);e('small','Tap the days this course meets',dh);
 const pills=e('div',undefined,days);pills.className='as-day-pills';
 for(const d of order){const on=slots.some(s=>s.day===d);const b=button(short[d],async()=>{
   if(on){if(!await confirm('Stop scheduling '+code+' on '+dayNames[d]+'s? Classes you have already marked are kept.'))return;write('slots',slots.filter(s=>s.day!==d))}
   else write('slots',[...slots,{id:'day-'+d+'-'+crypto.randomUUID(),day:d,time:'',end:'',component:'Class',location:''}]);
   render()},pills);b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',dayNames[d])}
 const past=rows.filter(r=>r.date<=today).reverse(),upcoming=rows.filter(r=>r.date>today);
 if(view===null)view=past.length?'past':'upcoming';
 const list=e('section',undefined,root);list.className='as-classes';
 const tabs=e('div',undefined,list);tabs.className='as-tabs';tabs.setAttribute('role','tablist');
 for(const [v,l,n] of [['past','Past',past.length],['upcoming','Upcoming',upcoming.length]]){const b=button(l+' · '+n,()=>{view=v;limit=30;render()},tabs);b.setAttribute('role','tab');b.setAttribute('aria-selected',String(view===v))}
 const shown=view==='past'?past:upcoming;
 if(!slots.length&&!rows.length)e('p','Choose class days above to build your class list.',list).className='as-empty';
 else if(!shown.length)e('p',view==='past'?'No past classes yet.':'No upcoming classes this semester.',list).className='as-empty';
 function mark(r,status){const all=read('records',{}),previous=all[r.id]??null;write('undo',{id:r.id,previous});const next={...all};
  if(status==='unmarked'&&!previous?.changes)delete next[r.id];
  else next[r.id]={...previous,status,snapshot:{date:r.date,time:r.time,end:r.end,component:r.component,location:r.location,instructor:r.instructor}};
  write('records',next);render()}
 for(const r of shown.slice(0,limit)){const row=e('div',undefined,list);row.className='as-row';row.dataset.status=r.status;if(r.date===today)row.dataset.today='true';
  const info=e('div',undefined,row);info.className='as-row-info';e('strong',r.date===today?'Today':pretty(r.date),info);
  const sub=[r.time?(r.time+(r.end?'–'+r.end:'')):'',r.component&&r.component!=='Class'?r.component:'',r.archived?'removed day':''].filter(Boolean).join(' · ');if(sub)e('small',sub,info);
  const group=e('div',undefined,row);group.className='as-pae';group.setAttribute('role','group');group.setAttribute('aria-label','Attendance on '+r.date);
  const current=r.status==='cancelled'?'excused':r.status;
  for(const [s,l,name] of choices){const b=button(l,()=>mark(r,current===s?'unmarked':s),group);b.dataset.status=s;b.setAttribute('aria-label',name);b.setAttribute('aria-pressed',String(current===s));b.title=name}}
 if(shown.length>limit)button('Show more',()=>{limit+=30;render()},list).className='as-more';
 const foot=e('div',undefined,root);foot.className='as-foot';
 e('p','P present · A absent · E excused — class not held, attendance not taken or otherwise not counted'+(policy==='exclude'?'. E is left out of your percentage.':policy==='present'?'. E currently counts as present.':'. E currently counts as absent.'),foot);
 button('Advanced tools',openAdvanced,foot).className='as-advanced';
}
