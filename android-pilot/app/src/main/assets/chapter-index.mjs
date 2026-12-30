export function lockIcon(parent) {
 const ns='http://www.w3.org/2000/svg';
 const svg=document.createElementNS(ns,'svg');
 svg.classList.add('academic-lock');
 svg.setAttribute('width','16');
 svg.setAttribute('height','16');
 svg.setAttribute('viewBox','0 0 24 24');
 svg.setAttribute('aria-hidden','true');
 const outline=document.createElementNS(ns,'path');
 outline.setAttribute('d','M7 11V8a5 5 0 0 1 10 0v3M6 11h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM12 15v2');
 outline.setAttribute('fill','none');
 outline.setAttribute('stroke','currentColor');
 outline.setAttribute('stroke-width','1.7');
 outline.setAttribute('stroke-linecap','round');
 svg.append(outline);
 parent.append(svg);
 return svg;
}

export function chapterIndex(root,ctx){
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
   for(const {c,idx} of list){const li=e('li',undefined,ol);const row=button(undefined,()=>openChapter(idx,0),li);row.className='ci-row';const locked=ctx.locked?.(c)===true;
    row.setAttribute('aria-label',(c.number??idx+1)+'. '+c.title+(locked?' (locked)':''));
    e('span',String(c.number??idx+1).padStart(2,'0'),row).className='ci-num';const body=e('span',undefined,row);body.className='ci-body';e('span',c.title,body).className='ci-title';const meta=ctx.meta?.(c,idx);if(meta&&(meta.description||meta.concepts?.length)){const d=e('span',undefined,body);d.className='ci-desc';if(meta.description)e('span',meta.description+' ',d);if(meta.concepts?.length)e('span',meta.concepts.join(' · '),d).className='ci-concepts'}const state=e('span',done.includes(c.id)?'✓':'›',row);state.className='ci-state';state.setAttribute('aria-hidden','true');if(locked){state.textContent='';lockIcon(state);}
    if(done.includes(c.id))row.dataset.done='true';
    if(ctx.afterChapter?.(li,c,idx)){
     const description=body.querySelector('.ci-desc');
     if(description){description.classList.add('ci-after-chapter-description');li.append(description)}
    }
    if(q){const ss=sections(c,idx);for(const [j,s] of ss.entries())if(s.title.toLowerCase().includes(q)){let b=button((idx+1)+'.'+(j+1)+' '+s.title,()=>openChapter(idx,j),li);b.className='ci-topic'}}}}
  if(!results.children.length)e('p','No matching chapters or topics.',results).className='ci-empty';}
 search.oninput=draw;draw();
 if(ctx.documentIndex || ctx.preview)return;
 const more=e('details',undefined,root);more.className='ci-more';e('summary','Bookmarks & reference index',more);
 let count=0;for(const [i,c] of course.chapters.entries())for(const [j,s] of sections(c,i).entries())if(marks.includes(s.id)){button(c.title+' · '+s.title,()=>openChapter(i,j),more);count++}if(!count)e('p','Bookmarked topics will appear here.',more);
 if(ctx.legacyNotes?.length){const old=e('details',undefined,more);e('summary','Notes written in the previous edition ('+ctx.legacyNotes.length+')',old);for(const n of ctx.legacyNotes){const p=e('p',undefined,old);e('small',n.id+' · ',p);p.append(document.createTextNode(n.text))}}
 if(ctx.referenceIndex===false)return;
 const indexes=e('details',undefined,more);e('summary','Theorems, definitions and figures',indexes);for(const [i,c] of course.chapters.entries()){let chapter=e('details',undefined,indexes);e('summary',(i+1)+'. '+c.title,chapter);for(const [j,s] of sections(c,i).entries()){for(const b of s.items.filter(b=>b.type==='Theorem'||b.type==='Definition'||b.type==='Proof'))button(b.title||b.type+' · '+s.title,()=>openChapter(i,j,b.id),chapter)}for(const [j,f] of (ctx.chapterFigures?.(i)??course.figures?.[i]??[]).entries())button('Figure '+(i+1)+'.'+(j+1)+' · '+f.title,()=>openChapter(i,f.section,'figure-'+(i+1)+'-'+(j+1)),chapter)}
}
