export const courseTitles={AML2050:'Applied Mathematics for Engineers',AML2060:'Experimental Methods',AML2070:'Biomechanics',AML2080:'Heat Transfer',AMP2090:'Experiments in Solid and Fluid Mechanics',ELL1000:'Introduction to Electrical Engineering',PYL1002:'Waves and Oscillations'};

export const courseCardConcepts={
 AML2050:'Probability Cosmos', AML2060:'Absolute Precision', AML2070:'Biological Architecture',
 AML2080:'Solar Dominion', AMP2090:'Turbine Dominion', ELL1000:'Circuit Metropolis', PYL1002:'Beyond the Wave'
};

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
  if(courseCardConcepts[course.code]){
   art.dataset.concept=courseCardConcepts[course.code];
   const image=e('img',undefined,art);
   image.src=cover(course)||'monoliths/'+course.code+'.svg';
   image.alt='';
   image.decoding='async';
   if(parent.children.length>3)image.loading='lazy';
  }
  const label=e('div',undefined,select);
  label.className='home-course-copy';
  e('h2',course.code,label);
  e('p',title(course),label);
  if (!course.chapters.length) e('small','Content planned',label);
  const arrow=e('span',undefined,select);arrow.className='home-course-arrow';arrow.setAttribute('aria-hidden','true');
 }
}
