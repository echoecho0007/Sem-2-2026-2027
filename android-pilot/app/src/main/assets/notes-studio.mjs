import {chapterTopics} from './chapter-topics.mjs';
// Learning Studio reader for imported ChatGPT-style chapters (format "chat-v2").
// Chapters are loaded lazily per chapter and sections are rendered lazily as they
// approach the viewport, so long chapters with thousands of equations stay smooth.
import {mountTool} from './notes-tools.mjs';
import {mountAssessment} from './notes-assessment.mjs';
import {mountDiagram} from './notes-diagrams.mjs';
import {mountFigure} from './notes-figures.mjs';
import {isReplacedSvgSource} from './notes-figure-source.mjs';
import {isBareTex,splitTexCaption,delimitInline,normTex,formatJoinedMath} from './math.mjs';
import {applyNotesTheme} from './notes-theme.mjs';
import {refreshControls} from './hub-controls.mjs';

const cache=new Map();
const isSearchResidue=b=>b.kind==='text'&&/\]\\?\(https?:\/\/images\.openai\.com|was not directly consulted in this installment/.test(b.value??'');
// Markdown links are shown as their title and plain address, without tracking parameters.
const plainLinks=b=>b.kind==='text'&&/\]\\?\(https?:/.test(b.value??'')?{...b,value:b.value.replace(/\[([^\]]+)\]\\?\((https?:[^)\s]+?)\\?\)/g,(_,title,url)=>title+' — '+url.replace(/\?utm_source=chatgpt\.com/,''))}:b;
export async function loadChapter(course,i){
 const m=course.notes.manifest.chapters[i];const key=course.code+':'+m.id;
 if(cache.has(key))return cache.get(key);
 let ch=m.legacyIndex!==undefined?(await import('./courses/purify.mjs')).purifyChat(legacyToChat(course,m),course.code):(await course.notes.load(m.file)).default;
 // Older entitled archives contain the original text blocks. Project them
 // exactly as the repaired import does, without changing section offsets.
 if(ch.blocks.some((b,j)=>!b.artifact&&isReplacedSvgSource(ch.id,b,ch.blocks[j+1]))){
  ch={...ch,blocks:ch.blocks.map((b,j)=>isReplacedSvgSource(ch.id,b,ch.blocks[j+1])?{...b,artifact:'replaced-svg-source'}:b)};
 }
 // Image-search residue copied with a transcript points at remote pictures the offline app never had.
 ch={...ch,blocks:ch.blocks.map(b=>isSearchResidue(b)?{...b,artifact:'image-search-residue'}:plainLinks(b))};
 // The purified chapter defines the real section list (navigation, progress, search).
 m.sections=ch.sections.map(s=>({id:s.id,title:s.title}));
 cache.set(key,ch);if(cache.size>4)cache.delete(cache.keys().next().value);return ch;
}
// Convert a retained legacy chapter (structured blocks) into chat-v2 blocks.
function legacyToChat(course,m){
 const c=course.chapters[m.legacyIndex],secs=course.sections?.[m.legacyIndex]??[[0,c.title]];const blocks=[],sections=[];
 const push=b=>blocks.push(b);
 for(const [j,[start,title]] of secs.entries()){const end=secs[j+1]?.[0]??c.blocks.length;sections.push({start:blocks.length,title,id:m.id+'-s'+String(j+1).padStart(2,'0')});push({kind:'heading',value:title});
  for(const b of c.blocks.slice(start,end)){if(b.type==='Section')continue;if(b.kind==='math')push({kind:'math',value:b.value});else if(b.kind==='table')push({kind:'table',rows:b.rows});else if(b.kind==='subheading')push({kind:'heading',value:b.value});else if(b.kind==='component'){push({kind:'text',value:(b.type?b.type+(b.title?' · '+b.title:'')+':':''),label:b.type});for(const x of b.blocks??[])if(x.kind==='math')push({kind:'math',value:x.value});else if(x.value)push({kind:'text',value:x.value})}else if(b.kind==='text'&&b.value)push({kind:'text',value:b.value,label:b.type&&b.type!=='Concept'?b.type:undefined});}}
 // Section starts were pushed as headings; the reader uses sections[].start to split.
 return {id:m.id,number:m.number,title:m.title,format:'chat-v2',retained:true,sections,blocks};
}

function inlineMath(text,parent,equation){
 const parts=text.split(/(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/g);
 for(const [i,part] of parts.entries()){
  if(i%2)equation(part.slice(2,-2),parent,false);
  else if(part)parent.append(document.createTextNode(part));
 }
}

export function chatReader(root,ctx){
 const {course,e,button,equation,prose,get,put,index,section,marks,sectionDone,done,onMark,onComplete,onChapterComplete,openChapter,goIndex,onSection,anchor}=ctx;
 const m=course.notes.manifest.chapters[index];const savedMarks=new Set(marks),savedDone=new Set(sectionDone);let disposed=false,dispose=()=>{};ctx.registerCleanup?.(()=>{disposed=true;dispose()});
 root.classList.add('studio-workspace','chat-reader','notes-v2');
 if(ctx.revision)root.classList.add('revision-reader');
 const toolbar=e('div',undefined,root);toolbar.className='studio-toolbar chat-bar';
 const back=button('‹',goIndex,toolbar);back.className='chat-back';back.setAttribute('aria-label','Back to chapters');
 const titleBox=e('div',undefined,toolbar);titleBox.className='chat-bar-title';e('small','Chapter '+m.number+' · '+(index+1)+' of '+course.notes.manifest.chapters.length,titleBox);e('strong',m.title,titleBox);
 const navigation=e('div',undefined,toolbar);navigation.className='studio-navigation';const nav=e('select',undefined,navigation);nav.setAttribute('aria-label','Current section');
 for(const [i,x] of m.sections.entries()){const o=e('option',x.title,nav);o.value=String(i)}nav.value=String(section);
 const progress=ctx.revision?null:e('progress',undefined,root);
 if(progress){progress.className='chat-progress';progress.max=m.sections.length;progress.value=m.sections.filter(x=>savedDone.has(x.id)).length;progress.setAttribute('aria-label',progress.value+' of '+m.sections.length+' topics completed')}
 const page=e('div',undefined,root);page.className='studio-stream chat-thread';
 const loading=e('p','Loading chapter…',page);loading.className='notes-loading';
 loadChapter(course,index).then(ch=>{if(disposed||!toolbar.isConnected)return;loading.remove();render(ch)}).catch(err=>{if(disposed)return;loading.textContent='This chapter could not be loaded: '+err.message});

 function render(ch){
  const theme=applyNotesTheme(root,course.code);
  {const cur=nav.value;nav.replaceChildren();for(const [i,x] of m.sections.entries()){const o=e('option',x.title,nav);o.value=String(i)}nav.value=m.sections[+cur]?cur:'0';if(progress){progress.max=m.sections.length;progress.value=m.sections.filter(x=>savedDone.has(x.id)).length}}
  const ask=e('div',undefined,page);ask.className='chat-user';e('p','Chapter '+m.number+' · '+m.title,ask);
  const reply=e('div',undefined,page);reply.className='chat-reply';
  const who=e('div',undefined,reply);who.className='chat-author';e('span','✦',who).setAttribute('aria-hidden','true');e('span',course.code,who);
  const lead=e('div',undefined,reply);lead.className='studio-heading';e('h1',m.title,lead);
  if(ch.retained)e('p','This chapter was not present in the supplied transcript; the previous Notes chapter is retained so that no topic is lost.',lead).className='studio-source';
  const secs=ch.sections.map((s,j)=>({...s,end:ch.sections[j+1]?.start??ch.blocks.length}));
  const shells=secs.map((s,j)=>{const part=e('section',undefined,reply);part.className='studio-topic';part.id=s.id;part.dataset.index=j;const est=Math.min(40000,(s.end-s.start)*46);part.style.minHeight=est+'px';return part});
  const filled=new Set();
  const fill=j=>{if(filled.has(j))return;filled.add(j);const s=secs[j],part=shells[j];part.style.minHeight='';
   let first=ch.blocks[s.start];let k=s.start;
   if(first&&first.kind==='heading'){inlineMath(first.value,e('h2',undefined,part),equation);k++}else inlineMath(s.title,e('h2',undefined,part),equation);
   let list=null;
   for(;k<s.end;k++){const b=ch.blocks[k];if(b.kind!=='bullet')list=null;block(b,part,()=>{if(!list){list=e('ul',undefined,part);list.className='chat-list'}return list})}
   if(!ctx.revision)actions(s,j,part);theme?.refresh();};
  // Materialize intervening sections when a fast scroll skips placeholders.
  // Otherwise a long chapter can appear to reach its end before earlier
  // sections (and their figures) have been constructed.
  const io=new IntersectionObserver(entries=>{if(disposed)return;let furthest=-1;for(const en of entries)if(en.isIntersecting)furthest=Math.max(furthest,Number(en.target.dataset.index));for(let j=0;j<=furthest;j++)fill(j)},{rootMargin:'1800px 0px 1800px 0px'});
  shells.forEach(s=>io.observe(s));

  const tools=e('details',undefined,page);tools.className='chat-tools';e('summary','Find in chapter',tools);
  const search=e('input',undefined,tools);search.type='search';search.placeholder='Find in chapter';search.setAttribute('aria-label','Find in chapter');const found=e('div',undefined,tools);
  let searchSections;
  search.oninput=()=>{
   found.replaceChildren();const q=search.value.toLowerCase().trim();if(q.length<2)return;
   searchSections??=secs.map(s=>ch.blocks.slice(s.start,s.end)
    .filter(b=>!b.artifact&&b.kind!=='image-ref')
    .map(b=>[b.value,b.title,b.intro,b.description,b.rows?.flat().map(c=>c.value)]
     .flat().filter(value=>typeof value==='string').join(' ')).join(' ').toLowerCase());
   let n=0;
   for(const [j,s] of secs.entries()){
    if(searchSections[j].includes(q)){button(s.title,()=>jump(j),found);if(++n>40)break}
   }
   if(!n)e('p','No matches in this chapter.',found);
  };
  const end=e('div',undefined,page);end.className='studio-end chat-end';
  if(index>0)button('‹ Previous',()=>openChapter(index-1,0),end).className='chat-nav';
  if(!ctx.revision){const complete=button(done.includes(m.id)?'Mark chapter incomplete':'Mark chapter complete',()=>{complete.textContent=onChapterComplete()?'Mark chapter incomplete':'Mark chapter complete'},end);complete.className='chat-complete'}
  if(index<course.notes.manifest.chapters.length-1)button('Next ›',()=>openChapter(index+1,0),end).className='chat-nav';
  const clearTopics=chapterTopics({page,toolbar,topics:secs,initial:section,jump:j=>jump(j,undefined,true)});
  dispose=()=>{io.disconnect();theme?.destroy();clearTopics();if(root.notesJump===jump)delete root.notesJump};
  function jump(j,id,smooth=false){for(let x=0;x<=j;x++)fill(x);nav.value=String(j);refreshControls(nav.parentElement);onSection?.(j);requestAnimationFrame(()=>{if(disposed||!toolbar.isConnected)return;const t=document.getElementById(id??secs[j].id);if(t)t.scrollIntoView({block:'start',behavior:smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'auto'})})}
  nav.onchange=()=>jump(Number(nav.value));
  root.notesJump=jump;
  requestAnimationFrame(()=>{if(disposed||!toolbar.isConnected)return;const saved=get('notes2:scroll:'+m.sections[section]?.id,null);if(anchor)jump(section,anchor);else if(section>0){for(let x=0;x<=section;x++)fill(x);if(saved!==null)window.scrollTo(0,saved);else document.getElementById(secs[section].id)?.scrollIntoView({block:'start'})}else{fill(0);window.scrollTo(0,ctx.revision&&saved!==null?saved:0)}});
 }
 function actions(s,j,part){
  const row=e('div',undefined,part);row.className='studio-topic-actions';
  const d=button(savedDone.has(s.id)?'Mark topic incomplete':'Mark topic complete',()=>{onSection?.(j);const on=onComplete(s.id);if(on)savedDone.add(s.id);else savedDone.delete(s.id);d.textContent=on?'Mark topic incomplete':'Mark topic complete';d.setAttribute('aria-pressed',String(on));progress.value=m.sections.filter(x=>savedDone.has(x.id)).length;progress.setAttribute('aria-label',progress.value+' of '+progress.max+' topics completed')},row);d.dataset.icon='done';if(savedDone.has(s.id))d.setAttribute('aria-pressed','true');
  const b=button(savedMarks.has(s.id)?'Remove bookmark':'Bookmark topic',()=>{onSection?.(j);const on=onMark(s.id);if(on)savedMarks.add(s.id);else savedMarks.delete(s.id);b.textContent=on?'Remove bookmark':'Bookmark topic';b.setAttribute('aria-pressed',String(on))},row);b.dataset.icon='mark';if(savedMarks.has(s.id))b.setAttribute('aria-pressed','true');
  // "My notes" annotation UI removed by request; previously saved 'reading:annotation:*' data is left untouched in storage.
 }
 function para(text,p,cls){text=formatJoinedMath(String(text??''));if(!cls&&isBareTex(text)){const w=e('div',undefined,p);w.className='notes-math recovered-math';equation(normTex(text).trim(),w,true);return w}const sp=!cls&&splitTexCaption(text);if(sp){const w=e('div',undefined,p);w.className='notes-math recovered-math';equation(sp[0],w,true);text=sp[1]}text=delimitInline(text);const el=e('p',undefined,p);if(cls)el.className=cls;const lm=/^([A-Z][A-Za-z ]{1,40}?(?:\s[\d.]+)?\s*[:.—])\s/.exec(text);if(lm&&lm[1].length<44){const strong=e('strong',lm[1],el);strong.className='notes-label';inlineMath(text.slice(lm[1].length),el,equation)}else inlineMath(text,el,equation);return el}
 function block(b,p,listFor){
  if(b.artifact)return; // import artefact (widget snapshot / figure labels / chat meta), see tools/notes-import/restore/format.mjs
  switch(b.kind){
   case 'heading':{inlineMath(b.value,e('h3',undefined,p),equation);return}
   case 'text':{const el=para(b.value,p,b.label?'notes-callout':undefined);if(b.label)el.dataset.label=b.label;return}
   case 'bullet':{const li=e('li',undefined,listFor());inlineMath(b.value,li,equation);return}
   case 'quote':{const q=e('blockquote',undefined,p);inlineMath(b.value,q,equation);return}
   case 'math':{const w=e('div',undefined,p);w.className='notes-math';equation(b.value,w,true);return}
   case 'table':{const holder=e('div',undefined,p);holder.className='notes-table';const t=e('table',undefined,holder);for(const [i,row] of b.rows.entries()){const tr=e('tr',undefined,t);for(const cell of row){const td=e(i?'td':'th',undefined,tr);if(cell.kind==='math')equation(cell.value,td,false);else inlineMath(delimitInline(cell.value),td,equation)}}return}
   case 'diagram':{mountDiagram(b.diagram,p,e,b.value);return}
   case 'figure-title':{if(b.fig){const f=e('figure',undefined,p);f.className='notes-visual has-figure titled-figure';const cap=e('figcaption',undefined,f);cap.className='notes-figure-title';inlineMath(delimitInline(b.value),cap,equation);const sv=e('div',undefined,f);sv.className='notes-figure-svg';mountFigure(b.fig,sv);return}const title=e('p',undefined,p);title.className='notes-figure-title';inlineMath(delimitInline(b.value),title,equation);return}
   case 'visual':{const f=e('figure',undefined,p);f.className='notes-visual';if(b.fig){f.classList.add('has-figure');const sv=e('div',undefined,f);sv.className='notes-figure-svg';mountFigure(b.fig,sv)}const cap=e('figcaption',undefined,f);inlineMath(delimitInline(b.value),cap,equation);return}
   // 'image-ref' blocks are titles of web image-search results the chat showed (e.g. "CellMech Package | Bruker");
   // the images were never part of the transcript, so the bare titles are import artefacts and are not rendered.
   case 'image-ref':return;
   case 'revision-tool':{
    if(ctx.mountRevisionTool) ctx.mountRevisionTool(b,p,e,(t,parent)=>para(t,parent));
    else import('./revision-render.mjs').then(({mountRevisionTool})=>{
     if(p.isConnected)mountRevisionTool(b,p,e,(t,parent)=>para(t,parent));
    }).catch(()=>{if(p.isConnected)e('p','This tool could not be loaded.',p);});
    return;
   }
   case 'assessment':{mountAssessment(b,p,e,(t,parent)=>para(t,parent));return}
   case 'tool':{mountTool(b,p,e,(t,parent)=>para(t,parent));return}
  }
 }
}

// Chapter index metadata for the shared chapter list.
export function notesIndexAdapter(course){
 const chapters=course.notes.manifest.chapters;
 return {chapters:chapters.map(c=>({id:c.id,title:c.title,number:c.number,description:c.description,concepts:c.concepts})),sections:(c,i)=>chapters[i].sections.map(s=>({...s,items:[]}))};
}

// Map a previous reading position (legacy chapter index) onto the new chapter list by title similarity.
export function migrateReading(course,get,put){
 if(get('notes2:migrated',false))return null;
 const legacyIdx=get('reading:chapter',null),legacy=legacyIdx!==null?course.chapters[legacyIdx]:null;let mapped=null;
 if(legacy){const words=s=>new Set(s.toLowerCase().match(/[a-z]{4,}/g)||[]);const a=words(legacy.title);let best=0;
  for(const [i,c] of course.notes.manifest.chapters.entries()){const b=words(c.title+' '+c.concepts.join(' '));let s=0;for(const w of a)if(b.has(w))s++;if(s>best){best=s;mapped=i}}
  if(mapped!==null&&get('notes2:chapter',null)===null)put('notes2:chapter',mapped);}
 put('notes2:migrated',{at:new Date().toISOString(),fromChapter:legacyIdx,toChapter:mapped});return mapped;
}
