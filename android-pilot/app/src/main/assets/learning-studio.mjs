import {isBareTex,normTex,splitTexCaption,delimitInline} from './math.mjs';
import {staticFigure} from './book-figure-renderer.mjs';
import {visualization} from './visualizations.mjs';
import {figures,additionalLabs} from './courses/AML2050/book-figures.mjs';
import {specs} from './courses/AML2050/visualizations.mjs';
const firstLabSection=[1,1,4,1,2,3,3,4,3,2,2,2,3,4];
const wordCount=items=>items.reduce((a,b)=>a+(b.kind==='text'?b.value.split(/\s+/).length:b.kind==='component'?wordCount(b.blocks):0),0);
export function library(root,ctx){
 const {course,modules,sections,get,e,button,openChapter,done,marks}=ctx;root.classList.add('studio-library','chapter-index');
 const head=e('div',undefined,root);head.className='ci-head';
 e('small',course.code,head);e('h1',ctx.title??course.title??course.code,head);
 const total=course.chapters.length;e('p',ctx.documentIndex?total+' chapter PDFs · available offline':done.length+' of '+total+' chapters completed',head).className='ci-meta';
 if(!ctx.documentIndex){let bar=e('progress',undefined,head);bar.max=total;bar.value=done.length;bar.className='ci-progress';bar.setAttribute('aria-label','Course progress')}
 const last=get('reading:chapter',null);
 if(last!==null&&course.chapters[last]){let r=button(undefined,()=>openChapter(last,get('reading:section',0)),root);r.className='ci-resume';r.setAttribute('aria-label','Continue reading chapter '+(course.chapters[last].number??last+1));e('small','Continue reading',r);e('span',(course.chapters[last].number??last+1)+'. '+course.chapters[last].title,r)}
 let search=e('input',undefined,root);search.type='search';search.className='ci-search';search.placeholder='Search chapters and topics';search.setAttribute('aria-label','Search learning content');
 const results=e('div',undefined,root);results.className='ci-results';
 function draw(){results.replaceChildren();const q=search.value.toLowerCase().trim();
  for(const m of modules){const list=course.chapters.slice(m.start,m.end).map((c,j)=>({c,idx:m.start+j})).filter(({c,idx})=>!q||JSON.stringify([c.title,sections(c,idx).map(s=>s.title),ctx.meta?.(c,idx)]).toLowerCase().includes(q));if(!list.length)continue;
   const group=e('section',undefined,results);group.className='ci-group';if(modules.length>1)e('h2',m.title,group);
   const ol=e('ol',undefined,group);ol.className='ci-list';
   for(const {c,idx} of list){const li=e('li',undefined,ol);const row=button(undefined,()=>openChapter(idx,0),li);row.className='ci-row';row.setAttribute('aria-label',(c.number??idx+1)+'. '+c.title);
    e('span',String(c.number??idx+1).padStart(2,'0'),row).className='ci-num';const body=e('span',undefined,row);body.className='ci-body';e('span',c.title,body).className='ci-title';const meta=ctx.meta?.(c,idx);if(meta&&(meta.description||meta.concepts?.length)){const d=e('span',undefined,body);d.className='ci-desc';if(meta.description)e('span',meta.description+' ',d);if(meta.concepts?.length)e('span',meta.concepts.join(' · '),d).className='ci-concepts'}const state=e('span',done.includes(c.id)?'✓':'›',row);state.className='ci-state';state.setAttribute('aria-hidden','true');if(done.includes(c.id))row.dataset.done='true';
    if(ctx.afterChapter?.(li,c,idx)){
     const description=body.querySelector('.ci-desc');
     if(description){description.classList.add('ci-after-chapter-description');li.append(description)}
    }
    if(q){const ss=sections(c,idx);for(const [j,s] of ss.entries())if(s.title.toLowerCase().includes(q)){let b=button((idx+1)+'.'+(j+1)+' '+s.title,()=>openChapter(idx,j),li);b.className='ci-topic'}}}}
  if(!results.children.length)e('p','No matching chapters or topics.',results).className='ci-empty';}
 search.oninput=draw;draw();
 if(ctx.documentIndex)return;
 const more=e('details',undefined,root);more.className='ci-more';e('summary','Bookmarks & reference index',more);
 let count=0;for(const [i,c] of course.chapters.entries())for(const [j,s] of sections(c,i).entries())if(marks.includes(s.id)){button(c.title+' · '+s.title,()=>openChapter(i,j),more);count++}if(!count)e('p','Bookmarked topics will appear here.',more);
 if(ctx.legacyNotes?.length){const old=e('details',undefined,more);e('summary','Notes written in the previous edition ('+ctx.legacyNotes.length+')',old);for(const n of ctx.legacyNotes){const p=e('p',undefined,old);e('small',n.id+' · ',p);p.append(document.createTextNode(n.text))}}
 if(ctx.referenceIndex===false)return;
 const indexes=e('details',undefined,more);e('summary','Theorems, definitions and figures',indexes);for(const [i,c] of course.chapters.entries()){let chapter=e('details',undefined,indexes);e('summary',(i+1)+'. '+c.title,chapter);for(const [j,s] of sections(c,i).entries()){for(const b of s.items.filter(b=>b.type==='Theorem'||b.type==='Definition'||b.type==='Proof'))button(b.title||b.type+' · '+s.title,()=>openChapter(i,j,b.id),chapter)}for(const [j,f] of (course.code==='AML2050'?figures[i]:(course.figures?.[i]??[])).entries())button('Figure '+(i+1)+'.'+(j+1)+' · '+f.title,()=>openChapter(i,f.section,'figure-'+(i+1)+'-'+(j+1)),chapter)}
}
// Chapter reader styled as a single-column conversation: the chapter title is the
// prompt bubble and the content flows as one uninterrupted reply.
export function reader(root,ctx){
 const {course,sections,get,put,e,button,prose,equation,componentType,openChapter,goIndex,selected,section,sectionDone,done,marks,onMark,onComplete,onChapterComplete,anchor}=ctx;
 const c=course.chapters[selected],ss=sections(c,selected),s=ss[section];if(!s)return goIndex();
 root.classList.add('studio-workspace','chat-reader');
 const toolbar=e('div',undefined,root);toolbar.className='studio-toolbar chat-bar';
 const back=button('‹',goIndex,toolbar);back.className='chat-back';back.setAttribute('aria-label','Back to chapters');
 const titleBox=e('div',undefined,toolbar);titleBox.className='chat-bar-title';e('small','Chapter '+(selected+1)+' of '+course.chapters.length,titleBox);e('strong',c.title,titleBox);
 const navigation=e('div',undefined,toolbar);navigation.className='studio-navigation';
 const nav=e('select',undefined,navigation);nav.setAttribute('aria-label','Current section');
 for(const [i,x] of ss.entries()){let o=e('option',x.title,nav);o.value=String(i)}
 nav.value=String(section);
 const progress=e('progress',undefined,root);progress.className='chat-progress';progress.max=ss.length;progress.value=ss.filter(x=>sectionDone.includes(x.id)).length;progress.setAttribute('aria-label',progress.value+' of '+ss.length+' topics completed');
 function jump(i,id=ss[i].id){nav.value=String(i);ctx.onSection?.(i);const target=document.getElementById(id);if(target){for(let el=target;el&&el!==root;el=el.parentElement)if(el.tagName==='DETAILS')el.open=true;target.scrollIntoView({block:'start'})}}
 nav.onchange=()=>jump(Number(nav.value));
 const page=e('div',undefined,root);page.className='studio-stream chat-thread';
 const ask=e('div',undefined,page);ask.className='chat-user';e('p','Chapter '+(selected+1)+' · '+c.title,ask);
 const reply=e('div',undefined,page);reply.className='chat-reply';
 const who=e('div',undefined,reply);who.className='chat-author';e('span','✦',who).setAttribute('aria-hidden','true');e('span',course.code,who);
 const lead=e('div',undefined,reply);lead.className='studio-heading';e('h1',c.title,lead);
 if(c.source)e('p',c.source,lead).className='studio-source';
 let nums={equation:0,definition:0,theorem:0,proof:0,example:0,other:0};
 function numberFor(kind){return ++nums[kind]}
 function typeKey(type){return type==='Definition'?'definition':type==='Theorem'||type==='Lemma'?'theorem':type==='Proof'?'proof':type==='Worked example'?'example':'other'}
 function math(tex,p,id){let wrap=e('div',undefined,p);wrap.className='numbered-equation';wrap.id=id;equation(tex,wrap);e('small','('+ (selected+1)+'.'+numberFor('equation')+')',wrap)}
 function block(b,p){
 // Optional typed blocks used by transcript-based course modules. Legacy course blocks are unchanged.
 if(c.transcript&&b.type==='Section')return;
 if(b.kind==='subheading'){let h=e('h3',b.value,p);h.id=b.id;return}
 if(b.kind==='artifact'&&course.mountArtifact){let holder=e('div',undefined,p);holder.id=b.id;course.mountArtifact(b.value,holder);return}
 if(b.kind==='table'&&b.rows.length<=1&&typeof b.value==='string'&&/^\|/.test(b.value.trim())&&!/\n\s*\|/.test(b.value.trim())&&isBareTex(b.value)){let w=e('div',undefined,p);w.className='recovered-math';w.id=b.id;equation(normTex(b.value).trim(),w);return}
 if(b.kind==='table'){let holder=e('div',undefined,p);holder.id=b.id;holder.style.overflowX='auto';let table=e('table',undefined,holder);for(const [i,row] of b.rows.entries()){let tr=e('tr',undefined,table);for(const cell of row){let td=e(i?'td':'th',undefined,tr);if(cell.kind==='math')equation(cell.value,td,false);else prose(cell.value,td)}}return}
 if(b.kind==='math'){math(b.value,p,b.id);return}if(b.kind==='diagram'){let f=e('figure',undefined,p),im=e('img',undefined,f);im.src=b.value;im.alt='Course illustration';e('figcaption',b.caption||'Original course illustration',f);return}
 let type=b.type||componentType(b.value??''),kind=typeKey(type);
 if(b.kind==='text'&&type==='Concept'){let p2;if(isBareTex(b.value)){p2=e('div',undefined,p);p2.className='recovered-math';equation(normTex(b.value).trim(),p2)}else{const sp=splitTexCaption(b.value);if(sp){p2=e('div',undefined,p);p2.className='recovered-math';equation(sp[0],p2);prose(delimitInline(sp[1]),p2)}else p2=prose(delimitInline(b.value),p)}if(p2)p2.id=b.id;return}
 const collapsible=['Proof','Derivation','Worked example','Checkpoint','Solution'].includes(type);
 let wrap=e(collapsible?'details':'section',undefined,p);wrap.className='studio-component';wrap.dataset.type=type;wrap.id=b.id;
 numberFor(kind);let label=b.title?(type+' · '+b.title):type;
 if(collapsible){wrap.open=b.collapsed!==true;e('summary',label,wrap)}else e('h3',label,wrap);if(b.scope)e('small',b.scope,wrap);
 if(b.kind==='component')for(const [i,x] of b.blocks.entries()){if(x.kind==='math')math(x.value,wrap,b.id+'-eq-'+i);else if(x.kind==='text')prose(x.value,wrap);else if(x.kind==='subheading')e('h4',x.value,wrap);else if(x.kind==='diagram')block(x,wrap)}
 else prose(b.value,wrap);
 }

 const bulletless=(b,p)=>{const m=/^\s*[*•-]\s+/.exec(b.value);if(b.kind!=='text'||!m||(b.type&&b.type!=='Concept'))return false;const el=prose(b.value.slice(m[0].length),p);if(el){el.id=b.id;el.classList.add('chat-bullet')}return true};
 function drawSection(x,j){const part=e('section',undefined,reply);part.className='studio-topic';part.id=x.id;e('h2',x.title,part);
  const bookFigures=(course.code==='AML2050'?figures[selected]:(course.figures?.[selected]??[])).map((f,i)=>({...f,number:(selected+1)+'.'+(i+1)})).filter(f=>f.section===j);
  const primary=course.code==='AML2050'?specs[selected]:course.visualizations?.[selected];const first=course.code==='AML2050'?firstLabSection[selected]:course.firstLabSection?.[selected];const extras=course.code==='AML2050'?additionalLabs[selected]:(course.additionalLabs?.[selected]??[]);const labs=[...(primary?[{section:first,spec:primary}]:[]),...extras].filter(l=>l.section===j);
  // Interleave figures after explanatory blocks, as in a written reply.
  let visible=0,placed=0;for(const b of x.items){if(!bulletless(b,part))block(b,part);if(b.kind==='text'||b.kind==='component')visible++;if(visible>=2+placed*3&&placed<bookFigures.length){const f=bookFigures[placed++];staticFigure(f,part,f.number)}}while(placed<bookFigures.length){const f=bookFigures[placed++];staticFigure(f,part,f.number)}
  for(const lab of labs){let f=e('div',undefined,part);f.className='book-lab';e('small','Interactive exploration',f);visualization(lab.spec,f)}
  const actions=e('div',undefined,part);actions.className='studio-topic-actions';
  const doneBtn=button(sectionDone.includes(x.id)?'Mark topic incomplete':'Mark topic complete',()=>{ctx.onSection?.(j);const on=onComplete(x.id);doneBtn.textContent=on?'Mark topic incomplete':'Mark topic complete';doneBtn.setAttribute('aria-pressed',String(on));progress.value+=on?1:-1;progress.setAttribute('aria-label',progress.value+' of '+ss.length+' topics completed')},actions);doneBtn.dataset.icon='done';if(sectionDone.includes(x.id))doneBtn.setAttribute('aria-pressed','true');
  const markBtn=button(marks.includes(x.id)?'Remove bookmark':'Bookmark topic',()=>{ctx.onSection?.(j);const on=onMark(x.id);markBtn.textContent=on?'Remove bookmark':'Bookmark topic';markBtn.setAttribute('aria-pressed',String(on))},actions);markBtn.dataset.icon='mark';if(marks.includes(x.id))markBtn.setAttribute('aria-pressed','true');
  // "My notes" annotation UI removed by request; stored annotations are preserved.
 }
 ss.forEach(drawSection);
 const tools=e('details',undefined,page);tools.className='chat-tools';e('summary','Find in chapter · formulas',tools);
 let search=e('input',undefined,tools);search.type='search';search.placeholder='Find in chapter';search.setAttribute('aria-label','Find in chapter');let found=e('div',undefined,tools);search.oninput=()=>{found.replaceChildren();if(!search.value.trim())return;for(const [j,x] of ss.entries())if(JSON.stringify(x).toLowerCase().includes(search.value.toLowerCase()))button(x.title,()=>jump(j),found)};
 if(c.formulas?.length){let formula=e('details',undefined,tools);e('summary','Chapter formulas ('+c.formulas.length+')',formula);for(const f of c.formulas){equation(f.tex,formula);prose(f.conditions??'',formula)}}
 const end=e('div',undefined,page);end.className='studio-end chat-end';
 if(selected>0)button('‹ Previous',()=>openChapter(selected-1,0),end).className='chat-nav';
 const complete=button(done.includes(c.id)?'Mark chapter incomplete':'Mark chapter complete',()=>{complete.textContent=onChapterComplete()?'Mark chapter incomplete':'Mark chapter complete'},end);complete.className='chat-complete';
 if(selected<course.chapters.length-1)button('Next ›',()=>openChapter(selected+1,0),end).className='chat-nav';
 requestAnimationFrame(()=>{if(!toolbar.isConnected)return;if(anchor)jump(section,anchor);else if(section>0)jump(section);else window.scrollTo(0,0)});
}
