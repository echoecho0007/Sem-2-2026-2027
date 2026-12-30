/** Build navigation from the same section IDs used by reading progress and deep links. */
export function chapterTopics({page, toolbar, topics, initial, jump}) {
 const panel=document.createElement('details');
 panel.className='notes-wide-nav';
 panel.open=true;
 const summary=document.createElement('summary');
 summary.textContent='In this chapter';
 const links=document.createElement('nav');
 links.setAttribute('aria-label','Topics in this chapter');
 panel.append(summary,links);
 const entries=topics.map(({title},i)=>{
  if(/^step\s+\d+[:.]/i.test(title.trim()))return null;
  const entry=document.createElement('button');
  entry.type='button';
  entry.textContent=title;
  entry.onclick=()=>jump(i);
  links.append(entry);
  return entry;
 });
 const column=document.createElement('div');
 column.className='notes-reading-column';
 column.append(...page.childNodes);
 page.append(panel,column);
 page.classList.add('has-chapter-topics');
 let frame=0,current=-1;
 function highlight(i){
  if(i===current||!entries[i])return;
  entries[current]?.removeAttribute('aria-current');
  current=i;
  entries[i].setAttribute('aria-current','location');
 }
 highlight(initial);
 const targets=topics.map(({id})=>document.getElementById(id));
 const controller=new AbortController();
 function track(){
  if(frame)return;
  frame=requestAnimationFrame(()=>{
   frame=0;
   const edge=toolbar.getBoundingClientRect().bottom+36;
   let active=0;
   for(const [i,target] of targets.entries()){
    if(target&&target.getBoundingClientRect().top<=edge)active=i;
    else break;
   }
   while(active>0&&!entries[active])active--;
   highlight(active);
  });
 }
 window.addEventListener('scroll',track,{passive:true,signal:controller.signal});
 window.addEventListener('resize',track,{signal:controller.signal});
 return ()=>{controller.abort();cancelAnimationFrame(frame)};
}
