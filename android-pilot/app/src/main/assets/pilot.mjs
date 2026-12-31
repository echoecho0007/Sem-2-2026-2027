import {courseTitles,renderCourseCards} from './course-cards.mjs';
import {accessPanel} from './access-view.mjs';
import {installControls,refreshControls,closeHubDialog,hubConfirm as confirm,hubAlert as alert,hubPrompt as prompt} from './hub-controls.mjs';
import {courses} from './courses/registry.mjs';
import {revisions} from './courses/short-notes-registry.mjs';
let course=courses.find(c=>c.code===localStorage.getItem('academic:activeCourse'))||courses[0];
import {library as studioLibrary,reader as studioReader} from './learning-studio.mjs';
import {chatReader,notesIndexAdapter,migrateReading} from './notes-studio.mjs';
import {applyNotesTheme} from './notes-theme.mjs';
import {courseHome} from './course-home.mjs';import {installFluid,pageTransition,rememberScroll,restoreScroll,animatedClose,haptic} from './fluid.mjs';import {installSearch} from './search.mjs';
import {pdfLibrary} from './pdf-library.mjs';
import {practiceSheets,practiceComplete} from './practice-sheets-registry.mjs';
import {collectionFor,openPracticeIndex,mountPracticePdf} from './practice-sheets.mjs';
import {mountPracticeStudio} from './practice-studio.mjs';
import {installSystemTheme} from './theme.mjs';
import {equation,prose} from './math.mjs';
import {chapterSections as buildSections,componentType} from './notes-structure.mjs';
import {modules as amlModules,sections as sectionMetadata} from './courses/AML2050/structure.mjs';
import {specs} from './courses/AML2050/visualizations.mjs';
import {textbookLessons,textbookExercises} from './courses/AML2050/book-content.mjs';
import {enrichment} from './courses/AML2050/enrichment.mjs';
const chapterSections=(c,i)=>buildSections(c,course.code==='AML2050'?sectionMetadata[i]:(course.sections?.[i]??[[0,'Chapter content']]),course.code==='AML2050'?[...enrichment[i],...textbookLessons[i]]:(course.lessons?.[i]??[]));
const formulaNames=[["Separation of variables"],["Linear first-order solution","Exactness condition","Linear integrating factor","Bernoulli substitution"],["Variation of parameters","Characteristic polynomial","Abel identity","Parameter derivatives"],["Inclusion–exclusion","Combinations","Complement rule","Union bound"],["Bayes theorem","Conditional probability","Bayes theorem (partition form)","Independence"],["Variance identity","Discrete expectation","Variance via moments","Binomial mass","Poisson mass"],["Probability from density","Interval probability","Uniform moments","Exponential moments","Normal standardization"],["Local conservation law","Conservation balance","Fick’s diffusion law","Well-mixed tank concentration","Thermal diffusivity"],["Heat and wave equations","PDE discriminant","String wave speed","d’Alembert solution","Heat energy identity"],["Laplace equation","Harmonicity","Green’s first identity","Neumann compatibility"],["Dirichlet heat series","Dirichlet eigenvalues","Sine projection","Modal decay","Wave angular frequency"],["Sine coefficient","Cosine coefficient","Sine projection formula","Parseval identity","Complex coefficient"],["Fourier transform and derivative","Fourier transform definition","Derivative transform","Convolution theorem","Gaussian transform","Heat kernel"],["Laplace transform and derivative","Laplace transform definition","Derivative transform","Power transform","Second shifting theorem","Convolution theorem","Half-line heat transform"]];
const revisionGuides=[["Test equilibrium solutions before dividing by a function of the dependent variable.","Separate only on an admissible branch; check initial data and the maximal interval.","Do not infer uniqueness from continuity alone."],["Check exactness or identify an integrating factor.","For linear equations use the integrating factor; for Bernoulli equations transform the dependent variable.","A local exactness test needs suitable domain assumptions."],["Construct homogeneous modes from characteristic roots, with multiplicities.","For forcing, choose an undetermined-coefficient trial when applicable or variation of parameters.","Multiply resonant trials by the appropriate power; apply all initial conditions."],["Identify the sample space and whether outcomes are equiprobable.","Use combinations for unordered selections and permutations for order-sensitive selections.","Use complements or inclusion–exclusion instead of double-counting overlaps."],["Identify the conditioning event and verify positive probability.","Use total probability over a partition before applying Bayes’ theorem.","Disjointness does not imply independence; test mutual independence separately."],["Check that masses are nonnegative and sum to one.","Compute expectations and second moments before variance.","Identify independence and the count model before applying binomial or Poisson formulas."],["Normalize the density and identify its support.","Integrate the density for interval probabilities; standardize normal variables.","For transformations, sum all inverse branches or use the CDF."],["Choose a control volume, conserved quantity, outward flux convention and source.","Derive the integral balance before localizing and choosing a constitutive law.","Do not move variable coefficients outside spatial derivatives."],["Identify the principal part and classify the PDE.","For whole-line waves use traveling profiles; heat modes decay with squared wavenumber.","Check boundary or initial data and the sign of the diffusion coefficient."],["Identify Dirichlet, Neumann or Robin data.","Use a difference solution and an energy identity to prove uniqueness.","Pure Neumann data require compatibility and determine a solution only up to a constant."],["Homogenize boundary conditions before separating variables.","Solve the spatial eigenvalue problem, project the initial data, then evolve each mode.","Include the zero Neumann mode where applicable."],["Fix the period and normalization before computing coefficients.","Use parity and orthogonality; select a sine or cosine extension for half-range data.","At jumps, under the usual convergence hypotheses, use the average of the one-sided limits."],["Fix the transform convention and verify existence.","Apply translation, scaling, differentiation or convolution as appropriate.","Check the inverse normalization and the sign of the transformed diffusion exponent."],["Write the transform with its convergence region and initial-value terms.","Use partial fractions or convolution; distinguish shifting the argument from time delay.","Verify the inverse against the initial conditions and original equation."]];
const courseModules=()=>course.code==='AML2050'?amlModules:(course.modules??[{title:course.code,start:0,end:course.chapters.length}]);
import {practice} from './practice.mjs';
import {practiceMeta} from './courses/AML2050/practice-meta.mjs';
import {previewDocument} from './document-preview.mjs';
import {attendance} from './attendance-center.mjs';
import {simpleAttendance} from './attendance-simple.mjs';
let attendanceAdvanced=false;
import {schedule,statistics,localDate} from './attendance-core.mjs';
import {visualization} from './visualizations.mjs';
const main=document.querySelector('#main'),nav=document.querySelector('#nav');let key=course.code.toLowerCase()+':';
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(key+k))??d}catch{return d}},put=(k,v)=>localStorage.setItem(key+k,JSON.stringify(v));
const e=(tag,t,p=main)=>{let x=document.createElement(tag);if(t!==undefined)x.textContent=t;p.append(x);return x},button=(t,f,p=main)=>{let x=e('button',t,p);x.onclick=f;return x},card=()=>e('article'),image=(src,p)=>{let x=e('img',undefined,p);x.src=src;x.alt='Mathematical illustration';};
let done=get('done',[]),page='Home',selected=get('reading:chapter',null),section=get('reading:section',0);
let marks=get('reading:bookmarks',[]),sectionDone=get('reading:done',[]);
// Imported Notes (chat-v2) keep their own progress keys; legacy keys are never deleted.
let revOpen=null,revSection=0,practiceOpen=null,practicePersonal=false;
let n2open=null,n2section=0,n2done=[],n2marks=[],n2sectionDone=[],returnTo='Home',cleanupNotes=()=>{};
function loadNotesState(){if(!course.notes)return;migrateReading(course,get,put);n2section=get('notes2:section',0);n2done=get('notes2:done',[]);n2marks=get('notes2:bookmarks',[]);n2sectionDone=get('notes2:sectionsDone',[])}
loadNotesState();
function chooseCourse(code,destination='Home'){let next=courses.find(c=>c.code===code);if(!next)return;const changed=course!==next;course=next;key=course.code.toLowerCase()+':';localStorage.setItem('academic:activeCourse',course.code);done=get('done',[]);selected=get('reading:chapter',null);section=get('reading:section',0);marks=get('reading:bookmarks',[]);sectionDone=get('reading:done',[]);n2open=null;revOpen=null;practiceOpen=null;practicePersonal=false;loadNotesState();navigate(destination,{courseChanged:changed})}
const courseRoutes=new Set(['Course','Notes','Tutorials','Practice','PracticeProblems','Formulas','Revision','Materials','Visuals','Analysis']);
// Fluid navigation: direction from hierarchy depth, View Transition, per-destination scroll memory.
let navDepth=0,navKey='Home',mountedKey='Home',pendingShared=null,navSerial=0,mountedCourse=course.code;
const scrollKeyNow=()=>page==='Home'?'Home':course.code+':'+page+(page==='Attendance'?(attendanceAdvanced?':a':':s'):page==='Notes'?':'+((course.notes?n2open:selected)??'index'):page==='Revision'&&revisions[course.code]?':'+(revOpen??'index'):page==='Practice'&&practiceSheets[course.code]?':'+(practicePersonal?'personal':practiceOpen??'index'):'');
const depthNow=()=>page==='Home'?0:page==='Notes'?((course.notes?n2open:selected)!==null?3:2):page==='Revision'&&revisions[course.code]?(revOpen!==null?3:2):page==='Practice'&&practiceSheets[course.code]?(practiceOpen!==null||practicePersonal?3:2):['Course','Attendance','Settings','Access'].includes(page)?1:2;
// Only small, inert screens are retained. Chapters, PDF viewers and simulations
// always dispose their live observers/timers. A raw storage-key signature prevents
// stale attendance/reading data; no course content is copied or preloaded.
const screenCache=new Map(),CACHE_LIMIT=4;let mountedCache=null,renderEpoch=0;
const attendanceKeys=['slots','records','extras','overrides','policy','target'].map(k=>'attendance:'+k);
function cacheSpec(){
 const id=page==='Home'?'Home':page==='Course'?course.code+':Course':page==='Notes'&&(course.notes?n2open:selected)===null?course.code+':Notes-index':null;
 if(!id)return null;
 const codes=page==='Home'?courses.map(c=>c.code):[course.code],keys=page==='Home'?[...attendanceKeys,'courseInfo']:page==='Course'?[...attendanceKeys,'done','reading:chapter','reading:section','reading:bookmarks','notes2:chapter','notes2:section','notes2:done','notes2:bookmarks']:['done','reading:chapter','reading:bookmarks','notes2:chapter','notes2:done','notes2:bookmarks'];
 const values=codes.flatMap(c=>keys.map(k=>localStorage.getItem(c.toLowerCase()+':'+k)));
 if(page==='Home'||page==='Course')values.push(localDate());
 if(page==='Course')values.push(new Date().toTimeString().slice(0,5));
 return {id,values};
}
const sameSpec=(a,b)=>a&&b&&a.id===b.id&&a.values.length===b.values.length&&a.values.every((v,i)=>v===b.values[i]);
function cacheOutgoing(){if(!mountedCache||!main.childNodes.length)return;const spec=mountedCache;screenCache.delete(spec.id);screenCache.set(spec.id,{...spec,nodes:[...main.childNodes],className:main.className});while(screenCache.size>CACHE_LIMIT)screenCache.delete(screenCache.keys().next().value)}
function syncCourseHeader(){if(mountedCourse===course.code)return;mountedCourse=course.code;document.querySelector('header small').textContent='IIT Delhi · '+course.code;document.documentElement.style.fontSize=get('fontSize',16)+'px'}
function navigate(p,opts={}){
 closeDrawer();flushReading();if(mountedKey)rememberScroll(mountedKey);
 if(p==='Attendance'&&page!=='Attendance')returnTo=courseRoutes.has(page)||page==='Course'?'Course':'Home';
 if(p==='Notes'&&opts.index){selected=null;n2open=null}
 if(p==='Revision'&&page!=='Revision'&&!opts.revisionChapter)revOpen=null;
 if(p==='Practice'&&!opts.practiceSubpage){practiceOpen=null;practicePersonal=false}
 const prev=main.dataset.page,oldCode=main.dataset.course??mountedCourse;
 page=p;attendanceAdvanced=!!opts.advanced;const d=depthNow(),dir=opts.dir??(d>navDepth?'forward':d<navDepth?'back':'lateral');navDepth=d;const reading=d===3;navKey=scrollKeyNow();const shared=pendingShared?{source:pendingShared,target:'.ch-head'}:(p==='Home'&&prev==='Course'?{source:main.querySelector('.ch-head'),target:'.home-course-card[data-code="'+oldCode+'"] .home-course-art'}:null);pendingShared=null;const destKey=navKey,token=++navSerial;
 pageTransition(dir,async()=>{if(token!==navSerial)return;syncCourseHeader();mountedKey=destKey;
  const r=render({navigation:true}).catch(err=>{if(token===navSerial)e('p',String(err))});
  if(!reading){if(dir==='back'){await r;if(token!==navSerial)return;restoreScroll(destKey)}else window.scrollTo(0,0)}
  else window.scrollTo(0,0);
  if(token===navSerial)markNav();
 },{shared}).then(()=>{if(token===navSerial)document.dispatchEvent(new Event('academic:navigated'))});
}
let readingAnchor=null;
function openChapter(i,j=0,anchor=null){readingAnchor=anchor;const prevCh=course.notes?n2open:selected;const chDir=prevCh!==null&&prevCh!==undefined&&prevCh!==i&&page==='Notes'?(i>prevCh?'forward':'back'):undefined;if(course.notes){n2open=i;n2section=j;put('notes2:chapter',i);put('notes2:section',j);navigate('Notes',{dir:chDir});return}selected=i;section=j;put('reading:chapter',i);put('reading:section',j);navigate('Notes',{dir:chDir})}
function chapterIndex(){if(course.notes){const ad=notesIndexAdapter(course);const n=ad.chapters.length;return studioLibrary(main,{course:{code:course.code,title:course.title,chapters:ad.chapters},title:courseTitles[course.code]??course.title,modules:[{title:course.code,start:0,end:n}],sections:ad.sections,get:(k,d)=>get(k.replace('reading:chapter','notes2:chapter').replace('reading:section','notes2:section'),d),e,button,openChapter,done:n2done,marks:n2marks,referenceIndex:false,meta:(c)=>({description:c.description,concepts:c.concepts}),legacyNotes:legacyAnnotations()})}if(course.chapters.length)return studioLibrary(main,{course,title:courseTitles[course.code]??course.title,modules:courseModules(),sections:chapterSections,get,e,button,openChapter,done,marks,meta:(c,i)=>legacyMeta(c,i)});e('h1','Learning Studio');e('p','Academic content for this course has not been developed. Attendance and local materials remain available.')}
function legacyMeta(c,i){const ss=chapterSections(c,i);const first=c.blocks.find(b=>b.kind==='text'&&(b.value??'').length>60&&!/^(Section|Learning objectives)$/.test(b.type??''))?.value??(Array.isArray(c.shortNotes)?c.shortNotes[0]:c.shortNotes)??'';const sent=String(first).replace(/\\\(|\\\)/g,'').split(/([.!?])\s+/).slice(0,4).reduce((text,part,j)=>text+(j===2?' ':'')+part,'');return {description:sent.length>210?sent.slice(0,207).replace(/\s\S*$/,'')+'…':sent,concepts:ss.map(x=>x.title.replace(/^\d+(\.\d+)*\.?\s*/,'')).filter(t=>!/^(Chapter introduction|Introduction)$/i.test(t)&&!/conceptual mastery|revision sheet/i.test(t)).slice(0,6)}}
function legacyAnnotations(){const out=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(key+'reading:annotation:')&&!k.includes('-notes-ch')){const v=get(k.slice(key.length),'');if(v)out.push({id:k.slice((key+'reading:annotation:').length),text:v})}}return out}
function notes2Page(){if(n2open===null||!course.notes.manifest.chapters[n2open])return chapterIndex();const m=course.notes.manifest.chapters[n2open];n2section=Math.min(Math.max(0,n2section),m.sections.length-1);const anchor=readingAnchor;readingAnchor=null;
 chatReader(main,{course,e,button,equation,prose,get,put,index:n2open,section:n2section,marks:n2marks,sectionDone:n2sectionDone,done:n2done,anchor,registerCleanup:fn=>{cleanupNotes=fn},openChapter,goIndex:()=>{n2open=null;navigate('Notes')},onSection:j=>{n2section=j;put('notes2:section',j)},
  onMark:id=>{n2marks=n2marks.includes(id)?n2marks.filter(x=>x!==id):[...n2marks,id];put('notes2:bookmarks',n2marks);return n2marks.includes(id)},onComplete:id=>{n2sectionDone=n2sectionDone.includes(id)?n2sectionDone.filter(x=>x!==id):[...n2sectionDone,id];put('notes2:sectionsDone',n2sectionDone);return n2sectionDone.includes(id)},onChapterComplete:()=>{n2done=n2done.includes(m.id)?n2done.filter(x=>x!==m.id):[...n2done,m.id];put('notes2:done',n2done);return n2done.includes(m.id)}})}
// Short Notes share the Notes index, lazy chat reader and course theme; never
// share Notes reading keys or mutate the main Notes course object.
const revisionGet=(k,d)=>get(k.replace(/^(?:notes2:|reading:)/,'revision2:'),d);
const revisionPut=(k,v)=>put(k.replace(/^(?:notes2:|reading:)/,'revision2:'),v);
function openRevision(i,j=0){const prev=revOpen;revOpen=i;revSection=j;revisionPut('notes2:chapter',i);revisionPut('notes2:section',j);navigate('Revision',{revisionChapter:true,dir:page==='Revision'&&prev!==null&&i!==prev?(i>prev?'forward':'back'):undefined})}
function revisionPage(){
 const rc={...course,notes:revisions[course.code]},ad=notesIndexAdapter(rc),m=rc.notes.manifest.chapters[revOpen];
 const rdone=revisionGet('notes2:done',[]),rmarks=revisionGet('notes2:bookmarks',[]),rsdone=revisionGet('notes2:sectionsDone',[]);
 const goIndex=()=>{revOpen=null;navigate('Revision')};
 if(revOpen===null||!m){
  studioLibrary(main,{course:{code:course.code,title:course.title,chapters:ad.chapters},title:courseTitles[course.code]??course.title,
   modules:course.notes?[{title:course.code,start:0,end:ad.chapters.length}]:courseModules(),sections:ad.sections,get:revisionGet,e,button,openChapter:openRevision,done:rdone,marks:rmarks,referenceIndex:false,meta:c=>({description:c.description,concepts:c.concepts})});
  main.querySelector('.ci-head small').textContent=course.code+' / SHORT NOTES';return;
 }
 if(m.missing){main.classList.add('studio-workspace','chat-reader','notes-v2');const h=e('div',undefined,main);h.className='chat-bar studio-toolbar';const b=button('‹',goIndex,h);b.className='chat-back';b.setAttribute('aria-label','Back to chapters');e('h2',m.title,h);e('p','Revision material for this chapter was not supplied. The complete chapter remains available in Notes.',main);const th=applyNotesTheme(main,course.code);cleanupNotes=()=>th?.destroy();return}
 revSection=Math.min(Math.max(0,revSection),m.sections.length-1);
 const toggle=(k,id)=>{const old=revisionGet(k,[]),on=!old.includes(id);revisionPut(k,on?[...old,id]:old.filter(x=>x!==id));return on};
 chatReader(main,{course:rc,e,button,equation,prose,get:revisionGet,put:revisionPut,index:revOpen,section:revSection,marks:rmarks,sectionDone:rsdone,done:rdone,revision:true,registerCleanup:fn=>{cleanupNotes=fn},openChapter:openRevision,goIndex,
 onSection:j=>{revSection=j;revisionPut('notes2:section',j)},onMark:id=>toggle('notes2:bookmarks',id),onComplete:id=>toggle('notes2:sectionsDone',id),onChapterComplete:()=>toggle('notes2:done',m.id)});
}
function notePage(){if(course.notes)return notes2Page();if(selected===null||!course.chapters[selected])return chapterIndex();let c=course.chapters[selected],ss=chapterSections(c,selected);section=Math.min(Math.max(0,section),ss.length-1);let anchor=readingAnchor;readingAnchor=null;const clearTopics=studioReader(main,{course,modules:courseModules(),sections:chapterSections,get,put,e,button,prose,equation,componentType,openChapter,goIndex:()=>{selected=null;navigate('Notes')},selected,section,sectionDone,done,marks,anchor,render,onSection:j=>{section=j;put('reading:section',j)},onMark:id=>{marks=marks.includes(id)?marks.filter(x=>x!==id):[...marks,id];put('reading:bookmarks',marks);return marks.includes(id);},onComplete:id=>{sectionDone=sectionDone.includes(id)?sectionDone.filter(x=>x!==id):[...sectionDone,id];put('reading:done',sectionDone);return sectionDone.includes(id);},onChapterComplete:()=>{done=done.includes(c.id)?done.filter(x=>x!==c.id):[...done,c.id];put('done',done);return done.includes(c.id)}});const th=applyNotesTheme(main,course.code);cleanupNotes=()=>{clearTopics?.();th?.destroy()}}

const db=new Promise((ok,no)=>{let r=indexedDB.open('academic-hub',1);r.onupgradeneeded=()=>r.result.createObjectStore('docs',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function tx(mode,fn){let d=await db;return new Promise((ok,no)=>{let t=d.transaction('docs',mode),r=fn(t.objectStore('docs'));t.oncomplete=()=>ok(r.result);t.onerror=()=>no(t.error)})}
async function fileBase64(blob){if(blob.size>64*1024*1024)throw Error('Export exceeds 64 MB');return await new Promise((ok,no)=>{let r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=()=>no(r.error);r.readAsDataURL(blob)})}
async function exportFile(name,blob){if(globalThis.AcademicFiles){AcademicFiles.save(name,blob.type||'application/octet-stream',await fileBase64(blob));return}let url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
async function backup(){const values={};for(let i=0;i<localStorage.length;i++){let k=localStorage.key(i);if(k.startsWith(key))values[k]=localStorage.getItem(k)}let docs=[];for(const d of (await tx('readonly',s=>s.getAll())).filter(d=>(d.course||'AML2050')===course.code))docs.push({...d,blob:undefined,data:await fileBase64(d.blob),mime:d.blob.type});await exportFile('AcademicHub-'+course.code+'-backup.json',new Blob([JSON.stringify({schema:1,course:course.code,values,docs})],{type:'application/json'}))}
async function restore(file){if(file.size>64*1024*1024)throw Error('Backup exceeds 64 MB');let b=JSON.parse(await file.text());if(b.schema!==1||b.course!==course.code||!b.values||!Array.isArray(b.docs))throw Error('Invalid backup');let values=Object.entries(b.values);if(!values.every(([k,v])=>k.startsWith(key)&&typeof v==='string'))throw Error('Invalid backup keys');let docs=b.docs.map(d=>{if(typeof d.id!=='string'||typeof d.title!=='string'||typeof d.category!=='string'||typeof d.data!=='string')throw Error('Invalid document');let bytes=Uint8Array.from(atob(d.data),c=>c.charCodeAt(0));return {id:d.id,course:course.code,title:d.title,category:d.category,tutorialNumber:d.tutorialNumber,blob:new Blob([bytes],{type:d.mime||''})}});if(!await confirm('Merge backup into current data? Matching records will be replaced.'))return;await tx('readwrite',store=>{for(const d of docs)store.put(d);return store.count()});for(const [k,v] of values)localStorage.setItem(k,v);location.reload()}
const safe=fn=>async()=>{try{await fn()}catch(err){alert(err.message||String(err))}};
function quiz(b,p){let q=JSON.parse(b.value);prose(q.displayQuestion||q.question,p);let a=e('textarea',undefined,p);a.value=get('answer:'+q.question,'');button('Save answer',()=>put('answer:'+q.question,a.value),p);let d=e('details',undefined,p);e('summary','Reveal solution',d);prose(q.answer,d)}
let cleanupPractice=()=>{};
// Seed only absent timetable keys; never overwrite user edits or attendance.
const suggestedSlots={AML2050:[2,4,5].map(d=>[d,'11:00','11:50']),AML2060:[1,4].map(d=>[d,'09:30','10:45']),AML2070:[2,3,5].map(d=>[d,'09:00','09:50'])};
for(const [code,entries] of Object.entries(suggestedSlots)){const k=code.toLowerCase()+':attendance:slots';if(localStorage.getItem(k)===null)localStorage.setItem(k,JSON.stringify(entries.map(([day,time,end])=>({id:'provisional-'+code+'-'+day,day,time,end,component:'Lecture',location:'',note:'Provisional: general IIT Delhi 2025–26 slot pattern; confirm 2026–27'}))))}
function refreshAttendance(){
 if(page!=='Attendance')return;
 const y=window.scrollY,anchor=[...main.querySelectorAll('[data-att-id],[data-att-date]')].find(n=>{const r=n.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight});
 const top=anchor?.getBoundingClientRect().top,id=anchor?.dataset.attId,date=anchor?.dataset.attDate;
 const open=[...main.querySelectorAll('[data-att-id] details[open]')].map(d=>d.closest('[data-att-id]').dataset.attId);
 const filterNames=['Status','Component','From','To','Search'];
 const filters=attendanceAdvanced&&get('attendance:tab','Overview')==='History'?filterNames.map(name=>[name,main.querySelector('[aria-label="'+name+'"]')?.value]):[];
 render(); // Attendance's rendering has no asynchronous boundary.
 for(const [name,value] of filters){if(value!==undefined){const n=main.querySelector('[aria-label="'+name+'"]');if(n)n.value=value}}
 if(filters.length)main.querySelector('[aria-label="Search"]')?.dispatchEvent(new Event('input',{bubbles:true}));
 for(const node of main.querySelectorAll('[data-att-id]'))if(open.includes(node.dataset.attId)){const d=node.querySelector('details');if(d)d.open=true}
 const next=[...main.querySelectorAll('[data-att-id],[data-att-date]')].find(n=>id?n.dataset.attId===id:date&&n.dataset.attDate===date);
 window.scrollTo(0,next&&top!==undefined?window.scrollY+next.getBoundingClientRect().top-top:y);
}
async function render({navigation=false}={}){const epoch=++renderEpoch,renderPage=page,renderCourse=course;if(navigation)cacheOutgoing();mountedCache=null;cleanupPractice();cleanupPractice=()=>{};cleanupNotes();cleanupNotes=()=>{};main.className='';main.removeAttribute('style');delete main.dataset.notesTheme;delete main.dataset.notesKind;main.dataset.page=page;main.dataset.course=course.code;document.documentElement.dataset.course=course.code;delete main.dataset.paper;delete main.dataset.lens;main.replaceChildren();const spec=cacheSpec(),cached=spec&&screenCache.get(spec.id);if(navigation&&sameSpec(spec,cached)){screenCache.delete(spec.id);main.className=cached.className;main.replaceChildren(...cached.nodes);mountedCache=spec;return}if(spec)screenCache.delete(spec.id);mountedCache=spec;const oldIndex=cached&&spec?.id.endsWith(':Notes-index')?{query:cached.nodes.find(n=>n.classList?.contains('ci-search'))?.value,open:cached.nodes.find(n=>n.classList?.contains('ci-more'))?.open}:null;
 if(!['Home','Attendance','Notes','Course'].includes(page)&&!(page==='Revision'&&revisions[course.code])&&!(page==='Practice'&&practiceSheets[course.code]&&!practicePersonal)){let context=e('div',undefined,main);context.className='workspace-context';e('small',course.code+' / '+({Revision:'SHORT NOTES',Formulas:'FORMULA SHEET',Practice:'PRACTICE SHEETS',PracticeProblems:'PRACTICE PROBLEMS',Tutorials:'TUTORIALS',Visuals:'SIMULATION LAB',Analysis:'DATA LAB',Materials:'DIGITAL LIBRARY',Settings:'PREFERENCES'}[page]??page.toUpperCase()),context)}if(page==='Home'){
 const dash=e('div');dash.className='hub-dashboard home-v4';
 const courseSection=e('section',undefined,dash);courseSection.className='home-courses';e('h1','Your courses',courseSection);const cards=e('div',undefined,courseSection);cards.className='home-course-grid';
 const visible=courses;const titles=courseTitles;
 const readFor=(code,k,d)=>{try{return JSON.parse(localStorage.getItem(code.toLowerCase()+':'+k))??d}catch{return d}};
 renderCourseCards(cards,visible,{e,button,title:c=>titles[c.code]??c.title,cover:c=>readFor(c.code,'courseInfo',{}).cover,
   open:(c,art)=>{pendingShared=art;haptic('tick');chooseCourse(c.code,'Course')}});
 const attSection=e('section',undefined,dash);attSection.className='home-attendance';const titleRow=e('div',undefined,attSection);titleRow.className='home-section-head';e('h2','Attendance',titleRow);button('Manage attendance',()=>navigate('Attendance'),titleRow);
 const attendanceCard=e('article',undefined,attSection);attendanceCard.className='home-att-card';e('small','F, B, D and E lecture timings are provisional; lab and X groups need confirmation. Existing schedules are retained.',attendanceCard);
 for(const c of courses){const slots=readFor(c.code,'attendance:slots',[]),records=readFor(c.code,'attendance:records',{}),extras=readFor(c.code,'attendance:extras',[]),overrides=readFor(c.code,'attendance:overrides',{}),target=readFor(c.code,'attendance:target',null),policy=readFor(c.code,'attendance:policy','exclude');if(!visible.includes(c)&&!slots.length&&!extras.length&&!Object.keys(records).length)continue;let stat=statistics(schedule(slots,records,extras,{...c.calendarDefaults,...overrides}),localDate(),target,policy);let row=button(undefined,()=>chooseCourse(c.code,'Attendance'),attendanceCard);row.className='home-att-row';row.setAttribute('aria-label','Attendance '+c.code);let left=e('div',undefined,row);e('strong',c.code,left);e('small',stat.percent===null?'No marked classes':stat.p+'/'+stat.n+' counted classes attended',left);let right=e('div',undefined,row);right.className='home-att-value';e('strong',stat.percent===null?'—':stat.percent.toFixed(1)+'%',right);if(stat.percent!==null&&target!==null)right.dataset.state=stat.percent>=target?'good':'warn';}
}
if(page==='Course'){const last=course.notes?get('notes2:chapter',null):get('reading:chapter',null);const list=course.notes?course.notes.manifest.chapters:course.chapters;courseHome(main,{course,title:courseTitles[course.code]??course.title,e,button,navigate,readCourse:(code,k,d)=>{try{return JSON.parse(localStorage.getItem(code.toLowerCase()+':'+k))??d}catch{return d}},calendarDefaults:code=>courses.find(c=>c.code===code)?.calendarDefaults,progress:{done:new Set(course.notes?n2done:done).size,total:list.length,bookmarks:(course.notes?n2marks:marks).length},continueReading:last!==null&&list[last]?{label:(course.notes?'Chapter '+list[last].number:'Chapter '+(last+1))+' · '+list[last].title,open:()=>openChapter(last,course.notes?get('notes2:section',0):get('reading:section',0))}:null})}
if(page==='Practice'&&practiceSheets[course.code]&&!practicePersonal){
 const collection=collectionFor(course);
 const goIndex=()=>navigate('Practice');
 if(practiceOpen===null){openPracticeIndex(main,{course,title:courseTitles[course.code]??course.title,modules:course.notes?[{title:course.code,start:0,end:collection.length}]:course.code==='PYL1002'&&collection.some(c=>c.useSourceTitle)?[{title:'Oscillations',start:0,end:2},{title:'Fourier analysis & mechanical waves',start:2,end:6},{title:'Electromagnetic, optical & advanced waves',start:6,end:10}]:courseModules(),e,button,get,collection,
  openChapter:i=>{practiceOpen=i;practicePersonal=false;put('practice-sheets:last',i);navigate('Practice',{practiceSubpage:true})},
  openSolutions:i=>{practiceOpen='solutions:'+i;practicePersonal=false;navigate('Practice',{practiceSubpage:true})},
  openComplete:practiceComplete[course.code]?()=>{practiceOpen='complete';practicePersonal=false;navigate('Practice',{practiceSubpage:true})}:null,openPersonal:()=>{practicePersonal=true;practiceOpen=null;navigate('Practice',{practiceSubpage:true})},openProblems:()=>navigate('PracticeProblems')});}
 else {
  const k=key,solutions=String(practiceOpen).startsWith('solutions:');
  const entry=practiceOpen==='complete'?practiceComplete[course.code]:collection[solutions?Number(practiceOpen.slice(10)):practiceOpen];
  const ctx={entry,e,button,solutions,goIndex,registerCleanup:fn=>{cleanupNotes=fn},
   get:(n,d)=>{try{return JSON.parse(localStorage.getItem(k+n))??d}catch{return d}},
   put:(n,v)=>localStorage.setItem(k+n,JSON.stringify(v))};
  if(entry.studio)mountPracticeStudio(main,ctx);else mountPracticePdf(main,ctx);
 }
 return;
}
if(page==='Practice'&&practicePersonal){const b=button('‹ Chapter practice sheets',()=>navigate('Practice'));b.className='ci-resume';}
if(['Tutorials','Formulas','Practice'].includes(page)){await pdfLibrary(main,{course,lib:page,tx,e,button,confirm,prompt,alert,previewDocument,render:()=>{if(epoch===renderEpoch&&page===renderPage&&course===renderCourse)render()},isCurrent:()=>epoch===renderEpoch&&page===renderPage&&course===renderCourse,extra:page==='Practice'?(r=>{const b=button('Interactive practice problems ›',()=>navigate('PracticeProblems'),r);b.className='lib-secondary'}):null});if(epoch!==renderEpoch||page!==renderPage||course!==renderCourse)return}
if(page==='Notes'){notePage();if(oldIndex){const input=main.querySelector('.ci-search'),more=main.querySelector('.ci-more');if(input&&oldIndex.query){input.value=oldIndex.query;input.dispatchEvent(new Event('input'))}if(more&&oldIndex.open)more.open=true}}
const attendanceCtx={e,button,render:refreshAttendance,courseCode:course.code,courseCodes:courses.map(c=>c.code),calendarDefaults:code=>courses.find(c=>c.code===code)?.calendarDefaults,readCourse:(code,k,d)=>{try{return JSON.parse(localStorage.getItem(code.toLowerCase()+':'+k))??d}catch{return d}},writeCourse:(code,k,v)=>localStorage.setItem(code.toLowerCase()+':'+k,JSON.stringify(v))};
if(page==='Attendance'&&!attendanceAdvanced)simpleAttendance(main,{...attendanceCtx,chooseCourse:code=>chooseCourse(code,'Attendance'),openAdvanced:()=>{attendanceAdvanced=true;mountedKey=navKey=scrollKeyNow();render().then(()=>window.scrollTo(0,0))}});
if(page==='Attendance'&&attendanceAdvanced){const back=button('‹ Simple view',()=>{attendanceAdvanced=false;mountedKey=navKey=scrollKeyNow();render()});back.className='as-back';}
if(page==='Attendance'&&attendanceAdvanced)attendance(main,{get,put,e,button,render:refreshAttendance,courseCode:course.code,courseCodes:courses.map(c=>c.code),calendarDefaults:code=>courses.find(c=>c.code===code)?.calendarDefaults,readCourse:(code,k,d)=>{try{return JSON.parse(localStorage.getItem(code.toLowerCase()+':'+k))??d}catch{return d}},writeCourse:(code,k,v)=>localStorage.setItem(code.toLowerCase()+':'+k,JSON.stringify(v))});
if(page==='PracticeProblems')cleanupPractice=practice(main,{course,meta:course.code==='AML2050'?practiceMeta:(course.practiceMeta??[]),extraQuestions:course.code==='AML2050'?textbookExercises:(course.exercises??[]),get,put,e,button,prose,render});
if(page==='Revision'&&revisions[course.code]){revisionPage();return}
if(page==='Revision'){e('h1','Revision collections');for(let i=0;i<course.chapters.length;i+=3){let p=card();e('h2','Revision '+(i/3+1)+' · Chapters '+(i+1)+'–'+Math.min(i+3,course.chapters.length),p);for(const [j,c] of course.chapters.slice(i,i+3).entries()){const ci=i+j;const d=e('details',undefined,p);e('summary',c.title,d);prose(Array.isArray(c.shortNotes)?c.shortNotes.join('\n\n'):c.shortNotes,d);const guide=course.code==='AML2050'?revisionGuides[ci]:course.revisionGuides?.[ci];if(guide?.length){e('h3','Method and checks',d);let ol=e('ol',undefined,d);for(const x of guide)e('li',x,ol)}e('h3','Key formulas',d);for(const [k,f] of c.formulas.entries()){e('small',course.code==='AML2050'?formulaNames[ci][k]:(f.name??'Formula '+(k+1)),d);equation(f.tex,d);prose('Conditions: '+f.conditions,d)}button('Read chapter',()=>openChapter(ci),d)}}}
// Legacy generated formula reference (no longer linked: Formula Sheets is now a personal PDF library).
if(page==='FormulaReference'){e('h1','Formula reference');let filters=e('div');filters.className='formula-filters';let q=e('input',undefined,filters);q.setAttribute('aria-label','Search formulas');q.placeholder='Search formulas';let ch=e('select',undefined,filters);ch.setAttribute('aria-label','Filter formulas by chapter');for(const [v,t] of [['all','All chapters'],...course.chapters.map((c,i)=>[String(i),c.title])]){let o=e('option',t,ch);o.value=v}let only=e('select',undefined,filters);only.setAttribute('aria-label','Filter bookmarked formulas');for(const [v,t] of [['all','All formulas'],['saved','Bookmarked formulas']]){let o=e('option',t,only);o.value=v}let count=e('p','');count.className='result-count';let results=e('div');results.className='formula-grid';function draw(){results.replaceChildren();let saved=get('formula:bookmarks',[]);for(const [i,c] of course.chapters.entries())for(const [j,f] of c.formulas.entries()){const name=course.code==='AML2050'?formulaNames[i][j]:(f.name??'Formula '+(j+1));if((ch.value!=='all'&&Number(ch.value)!==i)||(only.value==='saved'&&!saved.includes(f.id))||!JSON.stringify([name,c.title,f]).toLowerCase().includes(q.value.toLowerCase()))continue;let p=e('article',undefined,results);e('small',c.title,p);e('h3',name,p);equation(f.tex,p);let detail=e('div',undefined,p);detail.className='formula-details';for(let k of ['variables','units','conditions','example']){let item=e('div',undefined,detail);e('small',k,item);prose(String(f[k]??'Not specified'),item)}button('Read chapter',()=>openChapter(i),p);button(saved.includes(f.id)?'Remove bookmark':'Bookmark formula',()=>{put('formula:bookmarks',saved.includes(f.id)?saved.filter(x=>x!==f.id):[...saved,f.id]);draw()},p)}count.textContent=results.children.length+' formulas found';if(!results.children.length)e('p','No formulas match these filters.',results)}q.oninput=ch.onchange=only.onchange=draw;draw()}
if(page==='Materials'){
 const active=course.code,categoryList=['Textbook','Lecture','Personal notes','Syllabus','Course plan','Policy','Assignment','Tutorial','Tutorial solution','Practice','Examination',...(course.components?.includes('LAB')?['Laboratory manual','Experimental instructions','Instrument documentation','Experimental dataset']:[])];e('h1','Academic materials');
 let p=card();p.className='material-upload';e('h2','Add to your library',p);e('small','Stored on this device for offline access',p);let cat=e('select',undefined,p);cat.setAttribute('aria-label','Document category');for(let v of categoryList)e('option',v,cat);let number=e('input',undefined,p);number.type='number';number.min=1;number.placeholder='Tutorial number (optional)';let f=e('input',undefined,p);f.type='file';
 button('Upload',safe(async()=>{if(!f.files[0])return;let b=f.files[0];let old=(await tx('readonly',s=>s.getAll())).find(d=>(d.course||'AML2050')===active&&d.category==='Policy'&&cat.value==='Policy');if(old&&!await confirm('Replace the current course policy?'))return;await tx('readwrite',s=>s.put({id:old?.id||crypto.randomUUID(),title:b.name,course:active,category:cat.value,tutorialNumber:number.value?Number(number.value):undefined,blob:b}));if(course.code===active&&page==='Materials')render()}),p);
 let records=(await tx('readonly',s=>s.getAll())).filter(d=>(d.course||'AML2050')===active);if(epoch!==renderEpoch||course.code!==active||page!=='Materials')return;
 records.sort((a,b)=>a.category.localeCompare(b.category)||(a.tutorialNumber||0)-(b.tutorialNumber||0)||a.title.localeCompare(b.title));
 for(let d of records){let p=card();p.className='material-record';e('h3',d.title,p);e('small',d.category+(d.tutorialNumber?' · Tutorial '+d.tutorialNumber:'')+' · '+Math.ceil(d.blob.size/1024)+' KB',p);
 button('Download',safe(()=>exportFile(d.title,d.blob)),p);
 button('Rename',safe(async()=>{let n=await prompt('Name',d.title);if(n){d.title=n;await tx('readwrite',s=>s.put(d));render()}}),p);
 let category=e('select',undefined,p);for(const v of categoryList)e('option',v,category);category.value=d.category;let tn=e('input',undefined,p);tn.type='number';tn.min=1;tn.placeholder='Tutorial number';tn.value=d.tutorialNumber??'';
 button('Save category',safe(async()=>{if(category.value==='Policy'&&records.some(x=>x.id!==d.id&&x.category==='Policy'))return alert('A course policy already exists. Replace that record instead.');d.category=category.value;d.tutorialNumber=tn.value?Number(tn.value):undefined;await tx('readwrite',s=>s.put(d));render()}),p);
 let replace=e('input',undefined,p);replace.type='file';replace.setAttribute('aria-label','Replacement file');button('Replace',safe(async()=>{if(!replace.files[0])return;d.blob=replace.files[0];await tx('readwrite',s=>s.put(d));render()}),p);
 button('Delete',safe(async()=>{if(await confirm('Delete this material?')){await tx('readwrite',s=>s.delete(d.id));render()}}),p);
 let preview=e('div',undefined,p);preview.className='material-preview';button('Preview',safe(()=>previewDocument(d,preview)),p);
 }
 if(!records.length){let empty=e('div');empty.className='hub-empty';e('p','No materials uploaded for this course.',empty);e('small','Add textbooks, tutorials, notes or other files above.',empty)}
}
if(page==='Visuals'){e('h1',course.code==='AML2050'?'Interactive mathematics':'Interactive learning');const plots=course.code==='AML2050'?specs:(course.visualizations??[]);if(!plots.some(Boolean)){e('p','No interactive visualizations have been authored for this course.');return}let sel=e('select');for(const [i,s] of plots.entries()){if(!s)continue;let o=e('option',course.chapters[i]?.title??s[0],sel);o.value=i}let holder=e('article');const draw=()=>{holder.replaceChildren();visualization(plots[Number(sel.value)],holder)};sel.onchange=draw;draw()}
if(page==='Analysis'&&course.analysisWorkspace){course.analysisWorkspace(main,{e,button,get,put,exportFile,equation});}
else if(page==='Analysis'){if(course.code!=='AML2060'||!course.chapters.length)return navigate('Home');const {analysisWorkspace}=await import('./analysis-workspace.mjs');if(epoch===renderEpoch&&page==='Analysis'&&course.code==='AML2060')analysisWorkspace(main,{e,button,get,put,exportFile,equation});}
if(page==='Access' && globalThis.AcademicAccess?.edition?.()==='master'){
 e('h1','Access Management');
 accessPanel(main,{master:true});
}
if(page==='Settings'){e('h1','Reading preferences');
if(globalThis.AcademicAccess?.configured?.()){
 const master=globalThis.AcademicAccess.edition?.()==='master';
 if(master)button('Access Management',()=>navigate('Access'));
 else{
  const access=e('details',undefined,main);
  e('summary','Full access',access);
  access.addEventListener('toggle',()=>{if(access.open&&!access.querySelector('.access-panel'))accessPanel(access,{name:localStorage.getItem('academic:display-name')??''})});
 }
}
let p=card();p.className='settings-panel';e('h2','Appearance',p);const layout=e('fieldset',undefined,p);layout.className='orientation-preference';
e('legend','Display orientation',layout);
const preference=globalThis.AcademicSystem?.orientation?.()??localStorage.getItem('academic:orientation')??'portrait';
for(const [value,label] of [['portrait','Portrait'],['landscape','Landscape']]){
 const option=e('label',undefined,layout),radio=e('input',undefined,option);
 radio.type='radio';radio.name='display-orientation';radio.value=value;radio.checked=value===preference;
 e('span',label,option);
 radio.onchange=()=>{if(!radio.checked)return;localStorage.setItem('academic:orientation',value);globalThis.AcademicSystem?.setOrientation?.(value)};
}
let size=e('input',undefined,p);size.type='range';size.min=14;size.max=24;size.value=get('fontSize',16);e('p','Reading font size',p);size.oninput=()=>{put('fontSize',Number(size.value));document.documentElement.style.fontSize=size.value+'px'};e('small','Light and dark appearance follow your device setting automatically.',p);let settings=card();settings.className='settings-panel';e('h2','Course information',settings);let info=get('courseInfo',{});let professor=e('input',undefined,settings);professor.placeholder='Instructor name (optional)';professor.value=info.professor||'';let timing=e('input',undefined,settings);timing.placeholder='Timetable description (optional)';timing.value=info.timing||'';button('Save course information',()=>put('courseInfo',{...info,professor:professor.value,timing:timing.value}),settings);let cover=e('input',undefined,settings);cover.type='file';cover.accept='image/*';button('Set cover',safe(async()=>{if(!cover.files[0])return;let f=cover.files[0];if(!f.type.startsWith('image/')||f.size>1024*1024)throw Error('Choose an image under 1 MB');let data='data:'+f.type+';base64,'+await fileBase64(f);put('courseInfo',{...get('courseInfo',{}),cover:data});}),settings);let data=card();data.className='settings-panel';e('h2','Local data backup',data);e('p','Export attendance, progress, annotations, saved answers and documents. Restore merges records with matching identifiers.',data);button('Export backup',safe(backup),data);let f=e('input',undefined,data);f.type='file';f.accept='.json,application/json';button('Restore backup',safe(async()=>{if(f.files[0])await restore(f.files[0])}),data);}
}
window.academicBack=()=>{if(window.__academicCloseViewer?.())return true;if(window.__academicCloseSearch?.())return true;if(closeHubDialog())return true;if(drawer.open){closeDrawer(true);return true}if(page==='Attendance'&&attendanceAdvanced&&returnTo!=='Schedule'){attendanceAdvanced=false;mountedKey=navKey=scrollKeyNow();render();return true}if(page==='Practice'&&practiceSheets[course.code]&&(practiceOpen!==null||practicePersonal)){navigate('Practice');return true}if(page==='Revision'&&revOpen!==null&&revisions[course.code]){revOpen=null;navigate('Revision');return true}if(page==='Notes'&&(course.notes?n2open!==null:selected!==null)){selected=null;n2open=null;navigate('Notes');return true}if(page==='Notes'||['Tutorials','Practice','PracticeProblems','Formulas','Revision','Materials','Visuals','Analysis'].includes(page)){navigate('Course');return true}if(page==='Access'){navigate('Settings');return true}if(page==='Attendance'){navigate(returnTo==='Course'?'Course':'Home');return true}if(page!=='Home'){navigate('Home');return true}return false};let scrollFrame=0,saveReadingTimer=0,pendingReading=null;
function flushReading(){clearTimeout(saveReadingTimer);if(pendingReading){const {storageKey,y}=pendingReading;localStorage.setItem(storageKey,JSON.stringify(y));pendingReading=null}}
window.addEventListener('pagehide',flushReading);
window.addEventListener('scroll',()=>{if(scrollFrame)return;scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;const revision=page==='Revision'&&!!revisions[course.code];if((page!=='Notes'&&!revision)||main.dataset.page!==page||mountedKey!==navKey)return;
 const imported=!!course.notes;if((revision?revOpen:imported?n2open:selected)===null)return;
 const topics=main.querySelectorAll('.studio-topic');if(!topics.length)return;
 let lo=0,hi=topics.length-1;while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(topics[mid].getBoundingClientRect().top<=innerHeight*.3)lo=mid;else hi=mid-1}
 const i=lo,prefix=revision?'revision2:':imported?'notes2:':'reading:',old=revision?revSection:imported?n2section:section;
 if(i!==old){if(revision)revSection=i;else if(imported)n2section=i;else section=i;put(prefix+'section',i);const sel=main.querySelector('[aria-label="Current section"]');if(sel){sel.value=String(i);refreshControls(sel.parentElement)}}
 pendingReading={storageKey:key+prefix+'scroll:'+topics[i].id,y:window.scrollY};clearTimeout(saveReadingTimer);saveReadingTimer=setTimeout(flushReading,120);
})},{passive:true});document.querySelector('header small').textContent='IIT Delhi · '+course.code;installSystemTheme();document.documentElement.style.fontSize=get('fontSize',16)+'px';const drawer=document.querySelector('#hub-drawer'),menuToggle=document.querySelector('#menu-toggle'),menuClose=document.querySelector('#menu-close');
function closeDrawer(animated=false){if(drawer.open){if(animated)animatedClose(drawer);else drawer.close()}menuToggle.setAttribute('aria-expanded','false')}
function openDrawer(){if(drawerCourse!==course.code)buildNav();cs.value=course.code;refreshControls(drawer);if(!drawer.open)drawer.showModal();menuToggle.setAttribute('aria-expanded','true')}
menuToggle.onclick=openDrawer;menuClose.onclick=()=>closeDrawer(true);drawer.addEventListener('close',()=>menuToggle.setAttribute('aria-expanded','false'));drawer.addEventListener('click',ev=>{if(ev.target===drawer){const r=drawer.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)closeDrawer(true)}});
// Sidebar: application-wide destinations, then the active course's sections.
const appRoutes=[['Home','Home','⌂'],['Attendance','Attendance','▦'],['Schedule','Class schedule','◷'],['Settings','Settings','⚙']];
if(globalThis.AcademicAccess?.edition?.()==='master')appRoutes.push(['Access','Access Management','◇']);
const courseRouteList=[['Course','Course home','◫'],['Notes','Notes','▤'],['Tutorials','Tutorials','✎'],['Practice','Practice sheets','✓'],['Formulas','Formula sheets','∑'],['Revision','Short notes','≡']];
function openSchedule(){put('attendance:tab','Timetable');navigate('Attendance',{advanced:true});returnTo='Schedule';markNav()}
function navItem(parent,route,label,glyph,fn){const b=button(undefined,fn,parent);b.dataset.route=route;b.setAttribute('aria-label',label);const ic=e('span',glyph,b);ic.className='drawer-icon';ic.setAttribute('aria-hidden','true');e('span',label,b);return b}
function markNav(){for(const b of nav.querySelectorAll('button[data-route]')){const r=b.dataset.route;const on=r==='Schedule'?(page==='Attendance'&&returnTo==='Schedule'):r==='Attendance'?(page==='Attendance'&&returnTo!=='Schedule'):r===page;b.setAttribute('aria-current',on?'page':'false')}}
let drawerCourse=null;
function buildNav(){drawerCourse=course.code;nav.replaceChildren();
 const g1=e('div',undefined,nav);g1.className='drawer-group';e('small','Academic Hub',g1).className='drawer-group-title';
 for(const [r,l,ic] of appRoutes)navItem(g1,r,l,ic,()=>r==='Schedule'?openSchedule():navigate(r));
 const g2=e('div',undefined,nav);g2.className='drawer-group drawer-course-group';const t=e('small',course.code+' · '+(courseTitles[course.code]??course.title??''),g2);t.className='drawer-group-title';
 for(const [r,l,ic] of courseRouteList)navItem(g2,r,l,ic,()=>navigate(r));
 markNav()}
const picker=document.querySelector('#drawer-course');let l=e('label','Current course',picker);let cs=e('select',undefined,l);cs.setAttribute('aria-label','Select course');for(const c of courses){let o=e('option',c.code+' · '+(courseTitles[c.code]??''),cs);o.value=c.code}cs.value=course.code;cs.onchange=()=>chooseCourse(cs.value,'Course');
installControls();installFluid();installSearch({courses,courseTitles,open:(code,fn)=>{if(course.code!==code)chooseCourse(code,'Course');fn()},openChapter:(i,j)=>openChapter(i,j),navigate:(r,o)=>navigate(r,o),current:()=>course});navDepth=depthNow();mountedKey=navKey=scrollKeyNow();document.dispatchEvent(new Event('academic:navigated'));render();