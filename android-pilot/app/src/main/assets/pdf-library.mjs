// Personal PDF libraries (Tutorials, Formula Sheets, Practice Sheets).
// One library per course per category; records live in the shared IndexedDB 'docs' store
// tagged {course, library}. Nothing is ever pre-populated. Legacy user uploads whose category
// was "Tutorial"/"Tutorial solution" or "Practice" are shown in the matching library (read in place,
// never moved or deleted).
export const LIBRARIES={
 Tutorials:{title:'Tutorials',upload:'Upload Tutorial PDF',noun:'tutorial',legacy:/^Tutorial/},
 Formulas:{title:'Formula Sheets',upload:'Upload Formula Sheet',noun:'formula sheet',legacy:null},
 Practice:{title:'Practice Sheets',upload:'Upload Practice Sheet',noun:'practice sheet',legacy:/^Practice$/},
};
export const inLibrary=(d,course,lib)=>(d.course||'AML2050')===course&&(d.library?d.library===lib:!!LIBRARIES[lib].legacy?.test(d.category??''));
export const isPdf=f=>f&&(f.type==='application/pdf'||/\.pdf$/i.test(f.name||''));
export const fmtSize=n=>n<1024?n+' B':n<1048576?(n/1024).toFixed(0)+' KB':(n/1048576).toFixed(1)+' MB';
const fmtDate=t=>{if(!t)return 'Date unknown';const d=new Date(t);const m=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];return d.getDate()+' '+m[d.getMonth()]+' '+d.getFullYear()};
export function sortRecords(rs){return [...rs].sort((a,b)=>(a.order??1e12)-(b.order??1e12)||(a.uploaded??0)-(b.uploaded??0)||a.title.localeCompare(b.title))}

export async function pdfLibrary(root,{course,lib,tx,e,button,confirm,prompt,alert,previewDocument,render,extra,isCurrent=()=>true}){
 const L=LIBRARIES[lib];root.classList.add('pdf-library');root.dataset.library=lib;
 const head=e('header',undefined,root);head.className='lib-head';e('h1',L.title,head);e('small',course.code+' · stored on this device · works offline',head);
 const pick=e('input',undefined,root);pick.type='file';pick.accept='application/pdf,.pdf';pick.multiple=true;pick.hidden=true;pick.setAttribute('aria-label',L.upload);
 const up=button(L.upload,()=>pick.click(),root);up.className='lib-upload';
 const status=e('p','',root);status.className='lib-status';status.setAttribute('role','status');
 const all=()=>tx('readonly',s=>s.getAll());
 pick.onchange=async()=>{const files=[...pick.files];pick.value='';const ok=files.filter(isPdf),bad=files.length-ok.length;if(!ok.length){if(bad)alert('Only PDF files can be added to '+L.title+'.');return}
  const existing=(await all()).filter(d=>inLibrary(d,course.code,lib));let order=existing.reduce((m,d)=>Math.max(m,d.order??0),0);const now=Date.now();
  await tx('readwrite',s=>{for(const [i,f] of ok.entries())s.put({id:crypto.randomUUID(),title:f.name,course:course.code,library:lib,category:L.title,uploaded:now+i,order:++order,size:f.size,blob:f});return s.count()});
  status.textContent=ok.length+' PDF'+(ok.length>1?'s':'')+' added'+(bad?' · '+bad+' non-PDF file'+(bad>1?'s':'')+' skipped':'');render()};
 const records=sortRecords((await all()).filter(d=>inLibrary(d,course.code,lib)));if(!isCurrent())return;
 const list=e('ol',undefined,root);list.className='lib-list';
 if(!records.length){list.remove();const empty=e('div',undefined,root);empty.className='lib-empty';e('p','No '+L.noun+'s yet',empty);e('small','PDFs you upload stay private to '+course.code+' '+L.title+' and are available offline.',empty)}
 const save=async(rs)=>{await tx('readwrite',s=>{rs.forEach((d,i)=>{d.order=i+1;s.put(d)});return s.count()})};
 for(const [i,d] of records.entries()){const li=e('li',undefined,list);li.className='lib-item';li.dataset.id=d.id;
  const info=e('div',undefined,li);info.className='lib-info';e('h3',d.title,info);e('small',fmtSize(d.blob?.size??d.size??0)+' · '+fmtDate(d.uploaded),info);
  const row=e('div',undefined,li);row.className='lib-actions';const viewer=e('div',undefined,li);viewer.className='lib-viewer';
  button('View',async()=>{if(viewer.childElementCount){viewer.replaceChildren();return}try{await previewDocument(d,viewer)}catch(err){alert(err.message||String(err))}},row).dataset.act='view';
  button('Rename',async()=>{const n=(await prompt('File name',d.title))?.trim();if(n){d.title=/\.pdf$/i.test(n)?n:n+'.pdf';await tx('readwrite',s=>s.put(d));render()}},row).dataset.act='rename';
  const rep=e('input',undefined,row);rep.type='file';rep.accept='application/pdf,.pdf';rep.hidden=true;rep.setAttribute('aria-label','Replacement PDF for '+d.title);
  rep.onchange=async()=>{const f=rep.files[0];rep.value='';if(!isPdf(f))return alert('Choose a PDF file.');if(!await confirm('Replace “'+d.title+'” with “'+f.name+'”?'))return;d.blob=f;d.size=f.size;d.title=f.name;d.uploaded=Date.now();await tx('readwrite',s=>s.put(d));render()};
  button('Replace',()=>rep.click(),row).dataset.act='replace';
  const upb=button('↑',async()=>{const r=[...records];[r[i-1],r[i]]=[r[i],r[i-1]];await save(r);render()},row);upb.disabled=i===0;upb.setAttribute('aria-label','Move '+d.title+' up');
  const dn=button('↓',async()=>{const r=[...records];[r[i+1],r[i]]=[r[i],r[i+1]];await save(r);render()},row);dn.disabled=i===records.length-1;dn.setAttribute('aria-label','Move '+d.title+' down');
  const del=button('Delete',async()=>{if(await confirm('Delete “'+d.title+'” from '+L.title+'? This cannot be undone.')){await tx('readwrite',s=>s.delete(d.id));render()}},row);del.dataset.act='delete';del.className='lib-danger'}
 extra?.(root);
}
