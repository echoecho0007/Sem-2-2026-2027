export const courseTitles={AML2050:'Applied Mathematics for Engineers',AML2060:'Experimental Methods',AML2070:'Biomechanics',AML2080:'Heat Transfer',AMP2090:'Experiments in Solid and Fluid Mechanics',ELL1000:'Introduction to Electrical Engineering',PYL1002:'Waves and Oscillations'};

const approvedArt = new Set(['AML2070','AML2080','AMP2090','ELL1000','PYL1002']);

export function renderCourseCards(parent,courses,{e,button,title,cover=()=>undefined,open}) {
 for (const course of courses) {
  const card=e('article',undefined,parent);
  card.className='home-course-card';
  card.dataset.code=course.code;
  const select=button(undefined,()=>open(course,art),card);
  select.className='home-course-open';
  select.setAttribute('aria-label','Open '+course.code);
  const art=e('div',undefined,select);
  art.className='home-course-art';
  art.setAttribute('aria-hidden','true');
  const local=cover(course);
  const approved=!local && approvedArt.has(course.code);
  const source=local || (approved && 'artwork/'+course.code+'.svg') || course.theme?.cover;
  if (source) {
   if (approved) {
    art.classList.add('approved-art');
    art.dataset.art=course.code;
   }
   const image=e('img',undefined,art);
   image.src=source;
   image.alt='';
   image.decoding='async';
   if(parent.children.length>2)image.loading='lazy';
  }
  const label=e('div',undefined,select);
  label.className='home-course-copy';
  e('h2',course.code,label);
  e('p',title(course),label);
  if (!course.chapters.length) e('small','Content planned',label);
  e('span','↗',select).className='home-course-arrow';
 }
}
