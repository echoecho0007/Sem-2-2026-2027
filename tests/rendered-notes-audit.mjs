// Rendered Notes audit: opens every Notes chapter of every course in the staged app, scrolls through it,
// and scans the visible reading text (excluding KaTeX and interactive tools) for residual non-academic
// content (practice/answer sections, AI-conversation, generation status, widget residue). Exit 1 on any hit.
import {launch} from './qa-helpers.mjs';
const BAD=[[/\b(practice problems?|answer key|answers for self|reveal all|self-assessment|test your understanding|mastery checklist|chapter assessment|MCQ (quiz|assessment))\b/i,'practice/assessment'],
 [/\b(I['’]ll|let['’]s (continue|finish)|ChatGPT|utm_source|your uploaded|next response|course plan)\b/i,'conversational'],
 [/(chapters? (prepared|completed)|mission accomplished|course completed|\d+% content coverage|of the planned chapters|UP NEXT|Next chapter —)/i,'generation status'],
 [/^\d+ of \d+ answered$|^0\/\d+ answered$/i,'widget residue']];
const h=await launch();const p=h.page;const hits=[];let chapters=0;
const codes=await p.evaluate(()=>[...document.querySelectorAll('main button')].map(b=>b.getAttribute('aria-label')||'').filter(t=>/^Open [A-Z]{3}\d{4}$/.test(t)).map(t=>t.slice(5)));
for(const code of codes){await h.open(code);await h.nav('Notes');await p.waitForTimeout(250);
 const n=await p.locator('main').getByRole('button',{name:/^\d+\. /}).count();if(!n)continue;
 for(let i=1;i<=n;i++){await h.chapter(i);chapters++;
  await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=1500){scrollTo(0,y);await new Promise(r=>requestAnimationFrame(()=>r()))}scrollTo(0,0)});
  const r=await p.evaluate(()=>{const out=[];const opts=document.querySelector('[aria-label="Current section"]');const nav=opts?[...opts.options].map(o=>o.textContent):[];
   for(const el of document.querySelectorAll('main p, main li, main h2, main h3, main h4')){if(el.closest('.katex,.notes-tool,[data-tool],figure,details.tool'))continue;const t=el.textContent.trim();if(t)out.push(t)}
   const empty=[...document.querySelectorAll('main .studio-topic')].filter(s=>!s.textContent.trim()&&!s.querySelector('svg,img,canvas')).length;return {texts:out,nav,empty}});
  for(const t of [...r.texts,...r.nav])for(const [re,k] of BAD)if(re.test(t)){hits.push(code+' ch'+i+' ['+k+'] '+t.slice(0,110));break}
  if(r.texts.length<20)hits.push(code+' ch'+i+' scanner saw only '+r.texts.length+' text nodes');
  if(r.empty)hits.push(code+' ch'+i+' '+r.empty+' empty section(s)')}}
console.log('courses',codes.join(','),'chapters audited',chapters,'hits',hits.length);for(const x of hits)console.log('  '+x);
console.log('page errors',h.errors.length);await h.close();if(hits.length||h.errors.length||!chapters)process.exit(1);
