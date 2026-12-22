import {staticFigure} from './book-figure-renderer.mjs';
import {visualization} from './visualizations.mjs';
import {figures,additionalLabs} from './courses/AML2050/book-figures.mjs';
import {specs} from './courses/AML2050/visualizations.mjs';
const firstLabSection=[1,1,4,1,2,3,3,4,3,2,2,2,3,4];
const wordCount=items=>items.reduce((a,b)=>a+(b.kind==='text'?b.value.split(/\s+/).length:b.kind==='component'?wordCount(b.blocks):0),0);
export function library(root,ctx){
 const {course,modules,sections,get,e,button,openChapter,done,marks}=ctx;root.classList.add('studio-library');
 const hero=e('div',undefined,root);hero.className='studio-hero';
 e('small',course.code+' · '+(course.title??course.code),hero);
 e('h1','Learning Studio',hero);
 const progressRow=e('div',undefined,hero);progressRow.className='studio-progress';
 e('span',done.length+' / '+course.chapters.length+' chapters completed',progressRow);
 let pr=e('progress',undefined,progressRow);pr.max=course.chapters.length;pr.value=done.length;
 const last=get('reading:chapter',null);button(last===null?'Start learning':'Resume learning',()=>openChapter(last??0,get('reading:section',0)),hero).className='studio-primary';
 let search=e('input',undefined,root);search.placeholder='Search chapters, concepts and sections';search.setAttribute('aria-label','Search learning content');const results=e('div',undefined,root);const label=e('h2','Chapters',root);root.insertBefore(label,results);
 function draw(){results.replaceChildren();let q=search.value.toLowerCase().trim();for(const [i,m] of modules.entries()){let list=course.chapters.slice(m.start,m.end).map((c,j)=>({c,idx:m.start+j})).filter(({c,idx})=>!q||JSON.stringify([c.title,sections(c,idx)]).toLowerCase().includes(q));if(!list.length)continue;let part=e('section',undefined,results);part.className='studio-group';e('h2',m.title,part);for(const {c,idx} of list){let entry=e('div',undefined,part);entry.className='studio-chapter';let row=e('div',undefined,entry);row.className='studio-open-row';button((idx+1)+'. '+c.title,()=>openChapter(idx,0),row);const ss=sections(c,idx);e('small',done.includes(c.id)?'Completed':Math.max(1,Math.ceil(wordCount(ss.flatMap(s=>s.items))/140))+' min',row);let d=e('details',undefined,entry);d.open=!!q;e('summary',ss.length+' topics · View outline',d);for(const [j,s] of ss.entries())if(!q||c.title.toLowerCase().includes(q)||JSON.stringify(s).toLowerCase().includes(q))button((idx+1)+'.'+(j+1)+' '+s.title,()=>openChapter(idx,j),d);}}if(!results.children.length)e('p','No matching chapters or sections.',results);}search.oninput=draw;draw();
 const saved=e('section',undefined,root);saved.className='studio-group';e('h2','Saved topics & references',saved);let count=0;for(const [i,c] of course.chapters.entries())for(const [j,s] of sections(c,i).entries())if(marks.includes(s.id)){button(c.title+' · '+s.title,()=>openChapter(i,j),saved);count++}if(!count)e('p','Bookmarked sections will appear here.',saved);
 const indexes=e('details',undefined,saved);e('summary','Theorem, definition and figure index',indexes);for(const [i,c] of course.chapters.entries()){let chapter=e('details',undefined,indexes);e('summary',(i+1)+'. '+c.title,chapter);for(const [j,s] of sections(c,i).entries()){for(const b of s.items.filter(b=>b.type==='Theorem'||b.type==='Definition'||b.type==='Proof'))button(b.title||b.type+' · '+s.title,()=>openChapter(i,j,b.id),chapter)}for(const [j,f] of (course.code==='AML2050'?figures[i]:(course.figures?.[i]??[])).entries())button('Figure '+(i+1)+'.'+(j+1)+' · '+f.title,()=>openChapter(i,f.section,'figure-'+(i+1)+'-'+(j+1)),chapter)}
}
export function reader(root,ctx){
 const {course,modules,sections,get,put,e,button,prose,equation,componentType,openChapter,goIndex,selected,section,sectionDone,done,marks,onMark,onComplete,onChapterComplete,render,anchor}=ctx;
 const c=course.chapters[selected],ss=sections(c,selected),m=modules.find(x=>selected>=x.start&&selected<x.end),s=ss[section];if(!s)return goIndex();
 root.classList.add('studio-workspace');
 let toolbar=e('div',undefined,root);toolbar.className='studio-toolbar';
 button('← Chapter index',goIndex,toolbar);
 let focus=button('Focus mode',()=>{root.classList.toggle('studio-focus');focus.textContent=root.classList.contains('studio-focus')?'Exit focus':'Focus mode'},toolbar);
 let grid=e('div',undefined,root);grid.className='studio-grid';
 let left=e('aside',undefined,grid);left.className='studio-left';
 let toc=e('details',undefined,left);toc.open=innerWidth>=1100;e('summary','Course chapters',toc);
 for(const mod of modules){let d=e('details',undefined,toc);d.open=mod===m;e('summary',mod.title,d);for(let j=mod.start;j<mod.end;j++){let b=button((j+1)+'. '+course.chapters[j].title,()=>openChapter(j,0),d);if(j===selected)b.setAttribute('aria-current','page')}}
 let page=e('div',undefined,grid);page.className='studio-stream';let head=e('div',undefined,page);head.className='studio-heading';
 e('small',course.code+' / Chapter '+(selected+1)+' of '+course.chapters.length,head);e('h1',c.title,head);
 if(c.source)e('p',c.source,head).className='studio-source';
 let progress=e('progress',undefined,head);progress.max=ss.length;progress.value=ss.filter(x=>sectionDone.includes(x.id)).length;
 e('small',progress.value+' / '+ss.length+' topics completed',head);
 const navigation=e('div',undefined,page);navigation.className='studio-navigation';
 let label=e('label','Jump to topic',navigation),nav=e('select',undefined,label);nav.setAttribute('aria-label','Current section');
 for(const [i,x] of ss.entries()){let o=e('option',x.title,nav);o.value=String(i)}
 nav.value=String(section);
 function jump(i,id=ss[i].id){nav.value=String(i);ctx.onSection?.(i);const target=document.getElementById(id);if(target){for(let el=target;el&&el!==root;el=el.parentElement)if(el.tagName==='DETAILS')el.open=true;target.scrollIntoView({block:'start'})}}
 nav.onchange=()=>jump(Number(nav.value));
 let nums={equation:0,definition:0,theorem:0,proof:0,example:0,other:0};
 function numberFor(kind){return ++nums[kind]}
 function typeKey(type){return type==='Definition'?'definition':type==='Theorem'||type==='Lemma'?'theorem':type==='Proof'?'proof':type==='Worked example'?'example':'other'}
 function math(tex,p,id){let wrap=e('div',undefined,p);wrap.className='numbered-equation';wrap.id=id;equation(tex,wrap);e('small','('+ (selected+1)+'.'+numberFor('equation')+')',wrap)}
 function block(b,p){
 // Optional typed blocks used by transcript-based course modules. Legacy course blocks are unchanged.
 if(c.transcript&&b.type==='Section')return;
 if(b.kind==='subheading'){let h=e('h3',b.value,p);h.id=b.id;return}
 if(b.kind==='artifact'&&course.mountArtifact){let holder=e('div',undefined,p);holder.id=b.id;course.mountArtifact(b.value,holder);return}
 if(b.kind==='table'){let holder=e('div',undefined,p);holder.id=b.id;holder.style.overflowX='auto';let table=e('table',undefined,holder);for(const [i,row] of b.rows.entries()){let tr=e('tr',undefined,table);for(const cell of row){let td=e(i?'td':'th',undefined,tr);if(cell.kind==='math')equation(cell.value,td,false);else prose(cell.value,td)}}return}
 if(b.kind==='math'){math(b.value,p,b.id);return}if(b.kind==='diagram'){let f=e('figure',undefined,p),im=e('img',undefined,f);im.src=b.value;im.alt='Course illustration';e('figcaption',b.caption||'Original course illustration',f);return}
 let type=b.type||componentType(b.value??''),kind=typeKey(type);
 if(b.kind==='text'&&type==='Concept'){let p2=prose(b.value,p);if(p2)p2.id=b.id;return}
 const collapsible=['Proof','Derivation','Worked example','Checkpoint','Solution'].includes(type);
 let wrap=e(collapsible?'details':'section',undefined,p);wrap.className='studio-component';wrap.dataset.type=type;wrap.id=b.id;
 numberFor(kind);let label=b.title?(type+' · '+b.title):type;
 if(collapsible){wrap.open=b.collapsed!==true;e('summary',label,wrap)}else e('h3',label,wrap);if(b.scope)e('small',b.scope,wrap);
 if(b.kind==='component')for(const [i,x] of b.blocks.entries()){if(x.kind==='math')math(x.value,wrap,b.id+'-eq-'+i);else if(x.kind==='text')prose(x.value,wrap);else if(x.kind==='subheading')e('h4',x.value,wrap);else if(x.kind==='diagram')block(x,wrap)}
 else prose(b.value,wrap);
 }
 function drawSection(x,j){const part=e('section',undefined,page);part.className='studio-topic';part.id=x.id;e('h2',x.title,part);
 const bookFigures=(course.code==='AML2050'?figures[selected]:(course.figures?.[selected]??[])).map((f,i)=>({...f,number:(selected+1)+'.'+(i+1)})).filter(f=>f.section===j);
 const primary=course.code==='AML2050'?specs[selected]:course.visualizations?.[selected];const first=course.code==='AML2050'?firstLabSection[selected]:course.firstLabSection?.[selected];const extras=course.code==='AML2050'?additionalLabs[selected]:(course.additionalLabs?.[selected]??[]);const labs=[...(primary?[{section:first,spec:primary}]:[]),...extras].filter(l=>l.section===j);
 // Interleave figures after the first and subsequent explanatory blocks, rather than a separate gallery.
 let visible=0,placed=0;for(const b of x.items){block(b,part);if(b.kind==='text'||b.kind==='component')visible++;if(visible>=2+placed*3&&placed<bookFigures.length){const f=bookFigures[placed++];staticFigure(f,part,f.number)}}while(placed<bookFigures.length){const f=bookFigures[placed++];staticFigure(f,part,f.number)}
 for(const [i,lab] of labs.entries()){let f=e('div',undefined,part);f.className='book-lab';e('small','Interactive exploration',f);visualization(lab.spec,f)}
 const actions=e('div',undefined,part);actions.className='studio-topic-actions';
 button(sectionDone.includes(x.id)?'Mark topic incomplete':'Mark topic complete',()=>{ctx.onSection?.(j);onComplete(x.id)},actions);
 button(marks.includes(x.id)?'Remove bookmark':'Bookmark topic',()=>{ctx.onSection?.(j);onMark(x.id)},actions);
 let note=e('details',undefined,part);note.className='studio-note';e('summary','My notes',note);let area=e('textarea',undefined,note);area.placeholder='Notes on this topic';area.value=get('reading:annotation:'+x.id,'');area.setAttribute('aria-label','Notes on '+x.title);let save=button('Save annotation',()=>{put('reading:annotation:'+x.id,area.value);save.textContent='Saved'},note);area.oninput=()=>save.textContent='Save annotation';
 }
 ss.forEach(drawSection);
 let actions=e('div',undefined,page);actions.className='studio-end';button(done.includes(c.id)?'Mark chapter incomplete':'Mark chapter complete',onChapterComplete,actions);
 if(selected>0)button('← Previous chapter',()=>openChapter(selected-1,0),actions);
 if(selected<course.chapters.length-1)button('Next chapter →',()=>openChapter(selected+1,0),actions);
 let right=e('aside',undefined,grid);right.className='studio-right';let outline=e('details',undefined,right);outline.open=innerWidth>=1100;e('summary','Chapter outline',outline);
 for(const [j,x] of ss.entries())button(x.title+(sectionDone.includes(x.id)?' ✓':''),()=>jump(j),outline);
 let search=e('input',undefined,right);search.placeholder='Find in chapter';search.setAttribute('aria-label','Find in chapter');let found=e('div',undefined,right);search.oninput=()=>{found.replaceChildren();if(!search.value.trim())return;for(const [j,x] of ss.entries())if(JSON.stringify(x).toLowerCase().includes(search.value.toLowerCase()))button(x.title,()=>jump(j),found)};
 let formula=e('details',undefined,right);e('summary','Chapter formulas',formula);for(const f of c.formulas){equation(f.tex,formula);prose(f.conditions,formula)}
 requestAnimationFrame(()=>{if(anchor)jump(section,anchor);else if(section>0)jump(section);else window.scrollTo(0,0)});
}
