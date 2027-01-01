// Notes purification layer (non-destructive). Classifies every rendered block of a chapter as
// academic / worked example / practice / AI-conversation / generation metadata / widget residue,
// and returns a cleaned view plus an audit log. Source chapter files are never modified.
// Applied at load time by courses/registry.mjs, so future imports pass through the same rules.
// Explicit per-chapter decisions live in courses/purify-overrides.mjs (reviewed by hand).
import overrides from './purify-overrides.mjs';

// ---- Section-title classes ----
export const PRACTICE_TITLE=/(^|\b)(practice problems?|practice answers?|answers? for self|answer key|\d+ practice problems|IIT-level .*problems|examination (assessment|questions)|questions for examinations|chapter assessment|final assessment|test your understanding|(interactive|conceptual|derivation)? ?(chapter |mastery )?(assessment|mastery test)|mastery assessment|MCQ quiz|MCQ assessment|numerical practice|examination practice|concept checks?|self-assessment|review questions|exercises?|quiz|quick check|check your understanding)\b/i;
const PRACTICE_CONT=/^(level \d|answers?\b|solutions?\b|problem set|set [a-z]\b)/i;
export const META_TITLE=/(complete chapter index|complete course synthesis|completion (checklist|tracker)|mastery (tracker|checklist)|learning (completion )?checklist|^learning checklist$|final (mastery|chapter \d+) checklist|final chapter completion|course progress(ion)?|overall course|^chapter \d+ \/ \d+$|mission accomplished|\bcompleted?$|chapter coverage|what comes next|next chapter|up next|chapter preview|let's finish)/i;
const KEEP_TITLE=/worked|example|numerical problems?$|formula|revision sheet|summary|key concepts|synthesis|cumulative revision/i;

// ---- Block-level patterns ----
const BADGE=/^(Module \d+ ·|Chapter \d+ of \d+\b|[A-Z]{3}\d{4} [–-] \w+$|Institution ?IIT Delhi|Course credits ?\d|MODULE [IVX]+\b|Module \d+ of \d+|Module [IVX]+ ·|AML\d{4} ?(·|Module)|IIT Delhi( ·|$)|.*· IIT Delhi$|Biomechanics · IIT Delhi|Course progression$|Course roadmap$|Chapter \d+ ?\/ ?\d+$|\d+ ?\/ ?\d+ chapters?$|Module \d+ of \d+ \| IIT Delhi)/i;
const NEXT=/^(next chapter\b|up next\b|coming up next|what comes next|next chapter preview|next is chapter|chapter \d+ preview\b)/i;
const COMPLETE=/(course completed\W*$|^\d+% content coverage$|— COMPLETE!?$|sequence completed|\bcompleted\b.*(chapters?|modules?|course|objectives)|\b(module|course) [IVX\d]* ?complete[!.]?$|(chapters?|modules?) (prepared|covered|completed)|chapter coverage|content complete|notes are (now )?complete|is now complete|are (now )?complete[d!.]|\bfinished\.?$|mission accomplished|of the planned .* course covered|overall (course|AML\d{4})|course completion|chapters remaining|chapter remains|^\d+ of \d+ (chapters|learning objectives|objectives)|learning objectives (completed|mastered))/i;
const FOOTER_COMPLETE=/(— COMPLETE!?$|sequence completed|(chapters?|modules?) (prepared|covered|completed)$|chapter coverage|notes are (now )?complete|mission accomplished|of the planned .* course covered|^overall (course|AML\d{4})|course completion|\bAML\d{4} (completed|finished)|all (\w+) (planned )?(chapters|modules)( of \w+)?( \w+)? (are |have been )?(covered|complete|completed|prepared)|chapters remaining|chapter remains|\bmodule [IVX]+ complete)/i;
const WIDGET=/^(reveal all|hide all|show answer|hide answer|reset progress|reset|check answer|submit|next question|previous question|show solution|hide solution|mark complete|try again|next|---|course progress|learning progress|course learning progress|chapter completion|progress|covered|reset \w+)$/i;
const SELF_CHECK=/^(I (can|understand|am able|know)\b|☐|□|✓ )/;
const STAT_LABEL=/^(sections?|learning sections|conceptual sections|concept simulators|interactive (concept )?(simulators|laboratories|labs|concept tools)|worked (numerical )?examples|practice problems|assessment questions|mastery objectives|learning objectives|distributions covered|chapters (covered|completed|prepared)|modules prepared|course credits|final chapter .*|chapter \d+ concept simulators|interactive concept tools)$/i;
const NUM=/^[\d.,%\/ ]{1,8}$/;
const COURSE_LIST=/^(Covered|\d{1,2}\\?\. [A-Z][\w ,&–-]{2,48}|\d{1,2}\. [A-Z][\w ,&–-]{2,48}|○ [\w ]+|Next)$/;
const PRACTICE_PANEL=/expandable (answer|practice)|answer panels?|reveal-all/i;
// Sentences that address the reader as an AI chat or describe how the notes were produced.
const CONVO=[/practice problems will (remain|be reserved)/i,/^\*?\s*Independent practice problems only/i,/^We will continue with (mathematical|our established)/i,/^I included\b/i,/has not been independently verified/i,/additional practice problems are supplementary/i,/practice problems are original/i,/follows (the|our) [A-Z]{3}\d{4} study plan/i,/^The chapter organi[sz]ation follows our/i,/^we['’]ll (study|build|now)\b/i,/chapter by chapter/i,/were checked against/i,/original (supplementary|educational|instructional)/i,/is not required for this module/i,/^for a rigorous written examination, I/i,/^understood\.?$/i,/\bI would\b/,/^(sure|certainly|great|absolutely|of course)[,.!]/i,/\bI(['’]ll| will| have| verified| am)\b/,/\b(we['’]ll|we will) (follow|proceed|maintain)\b/i,/\blet['’]s (build|finish|continue|begin|start|now)\b/i,/\bcourse plan\b/i,/independently (developed|designed)/i,/not (been )?(directly )?(available|verified|accessible)/i,/exact (textbook )?(subsection|inclusion|section)/i,/\bonly (one|two|three|four) chapters? remain/i,/what a journey/i,/^and with that/i,/next is chapter/i,/we(['’]re| are) (now )?(moving|entering|finally)/i,/\bwe have finally reached\b/i,/chapter remains/i,/(now|are|is) complete[.!]/i,/proceed one chapter at a time/i,/planned syllabus level/i,/\b(chatgpt|as an ai|this response|next response|my next)\b/i,/^(continuing|based on) (the|your) .*(plan|sequence|uploaded)/i,/textbook-mapped/i,/original instructional expansions?/i,/\bmapping (follows|has not)/i,/^you (have )?(now )?(have )?covered\b/i,/^you now have the foundations/i,/^that is where the more/i];
// In-place phrase rewrites (keep the academic sentence, drop the chat framing).
const REWRITE=[[/^\|[^\n]*\b(practice problems?|assessment|quiz|mastery checklist)\b[^\n]*\|[ \t]*\n?/gim,''],[/\bTheir parameters are illustrative, and their simplified models/,'The parameters of the interactive models in this chapter are illustrative, and these simplified models'],[/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]\uFE0F?/gu,''],[/\bFor our Chapter\b/g,'For Chapter'],[/\byour (textbooks?|course coverage|course)\b/gi,'the $1'],[/,? ?alongside the Module \d+ course-plan scope/gi,''],[/\s*\(the primary course-plan reference\)/gi,' (primary reference)'],[/\?utm_source=chatgpt\.com/g,''],[/\s*\((?:the )?uploaded (?:PDF|edition|textbook)\)/gi,''],[/\b(in )?your uploaded ([A-Z][\w&. ]*?)(?= textbook| \d|,|\.| —|$)/g,(m,a,b)=>(a||'')+b],[/\byour uploaded textbooks?\b/gi,'the textbooks'],[/\buploaded (\d+(st|nd|rd|th) edition)/gi,'$1'],[/\bthe uploaded ([A-Z])/g,'$1'],[/\bthe uploaded editions\b/gi,'the prescribed editions'],[/\buploaded /gi,''],[/\bin your assigned\b/gi,'in the assigned'],[/\byour (official )?course plan\b/gi,'the syllabus'],[/\bour AML\d{4} plan\b/gi,'the syllabus']];

const norm=b=>({kind:b.kind==='subheading'?'heading':b.kind,text:typeof b.value==='string'?b.value:typeof b.title==='string'?b.title:'',type:b.type,artifact:!!b.artifact});

export function cleanText(t){let out=t;for(const [r,s] of REWRITE)out=out.replace(r,s);
 // Split only at sentence ends followed by whitespace (decimals such as 63.2 or 1.5 never split).
 const pieces=out.split(/([.!?])(?=\s+[A-Z(\\])/);
 const parts=[];
 for(let i=0;i<pieces.length;i+=2)parts.push(pieces[i]+(pieces[i+1]??''));
 const keep=parts.filter(p=>!CONVO.some(r=>r.test(p.trim())));
 if(keep.length===parts.length)return out===t?t:out.trim();let res=keep.join('').trim();
 if(keep.length&&keep[0]!==parts[0])res=res.replace(/^(However|Therefore|Accordingly|Consequently),\s+(\w)/,(m,a,c)=>c.toUpperCase());return res}

// Core: works on a normalized list + sections [{start,title}].
export function classify(blocks,sections,{code,number}={}){
 const N=blocks.length,act=new Array(N).fill(null),why=new Array(N).fill(null),rew=new Map(),secClass=[];
 const ov={...(overrides[code+':'+number]??{}),title:arguments[2]?.title};
 const mark=(i,a,r)=>{if(i>=0&&i<N&&!act[i]){act[i]=a;why[i]=r}};
 const nb=blocks.map(norm);
 // A. sections
 let prevPractice=false;
 sections.forEach((s,k)=>{const t=s.title||'';const end=k+1<sections.length?sections[k+1].start:N;let c='keep';
  if(ov.keepSections?.includes(k))c='keep';else if(ov.practiceSections?.includes(k))c='practice';else if(ov.removeSections?.includes(k))c='meta';
  else if(META_TITLE.test(t))c='meta';else if(PRACTICE_TITLE.test(t)&&!/worked|example/i.test(t))c='practice';else if(prevPractice&&PRACTICE_CONT.test(t))c='practice';
  else if(prevPractice&&/problems?$/i.test(t)&&!KEEP_TITLE.test(t))c='practice';
  secClass.push(c);prevPractice=c==='practice';
  if(c!=='keep')for(let i=s.start;i<end;i++)mark(i,c==='practice'?'practice':'remove',c==='practice'?'practice section: '+t:'progress/meta section: '+t)});
 // B. inline practice / meta regions started by a heading inside kept sections
 for(let i=0;i<N;i++){const b=nb[i];if(act[i]||b.kind!=='heading')continue;
  const cls=META_TITLE.test(b.text)?'remove':PRACTICE_TITLE.test(b.text)&&!/worked|example/i.test(b.text)?'practice':null;if(!cls)continue;
  let j=i;do{mark(j,cls,(cls==='practice'?'practice region: ':'meta region: ')+b.text);j++}while(j<N&&!(nb[j].kind==='heading'&&!PRACTICE_CONT.test(nb[j].text)&&!PRACTICE_TITLE.test(nb[j].text)&&!META_TITLE.test(nb[j].text))&&!sections.some(s=>s.start===j))}
 // C. footer: first footer marker in the closing part of the chapter → everything after it.
 const tailFrom=Math.max(0,N-Math.max(45,Math.round(N*0.08)));
 for(let i=tailFrom;i<N;i++){const b=nb[i];if(b.artifact||!b.text)continue;
  const isStat=NUM.test(b.text.trim())&&nb[i+1]&&STAT_LABEL.test(nb[i+1].text.trim());
  if(NEXT.test(b.text)||BADGE.test(b.text)&&i>N-15||FOOTER_COMPLETE.test(b.text)&&b.text.length<160||isStat||(STAT_LABEL.test(b.text)&&NUM.test(nb[i+1]?.text??''))){
   if(ov.footerFrom!==undefined&&ov.footerFrom>i)continue;
   for(let j=i;j<N;j++)if(!nb[j].artifact)mark(j,'remove','chapter footer from “'+b.text.slice(0,50)+'”');break}}
 if(ov.footerFrom!==undefined)for(let j=ov.footerFrom;j<N;j++)mark(j,'remove','chapter footer (override)');
 // D. head: badges and the previous chapter's preview carried across the conversation boundary.
 let lastBadge=-1;for(let i=0;i<Math.min(N,8);i++)if(BADGE.test(nb[i].text)||COMPLETE.test(nb[i].text)&&nb[i].text.length<60)lastBadge=i;
 if(lastBadge>=0)for(let i=0;i<=lastBadge;i++)if(BADGE.test(nb[i].text)||i<lastBadge&&nb[i].kind!=='visual'&&nb[i].kind!=='math'&&!nb[i].artifact&&(/^(we will (study|explore)|this chapter will also)/i.test(nb[i].text)||COMPLETE.test(nb[i].text)||/^\d+ ?\/ ?\d+/.test(nb[i].text)))mark(i,'remove','chapter header badge / carried-over preview');
 for(const i of ov.removeBlocks??[])mark(i,'remove','reviewed: non-academic ('+(ov.note??'manual')+')');
 // E0. bare repeats of the chapter title (stat-card captions) after the opening
 const ttl=(blocks.title||'').toLowerCase();
 // E. block rules
 for(let i=0;i<N;i++){if(act[i])continue;const b=nb[i],t=b.text.trim();if(b.artifact||b.kind==='math'||b.kind==='tool')continue;
  if(/\]\\?\(https?:\/\/images\.openai\.com/.test(t)){mark(i,'remove','image-search residue');continue}
  if(i>3&&b.kind==='text'&&ov.title&&(t.toLowerCase()===ov.title.toLowerCase()||t.toLowerCase().replace(/^[a-z]{3}\d{4} — /,'')===ov.title.toLowerCase())){mark(i,'remove','chapter title repeated in a statistics card');continue}
  if(b.kind==='image-ref'){mark(i,'remove','web image title placeholder (image not bundled)');continue}
  if(!t&&(b.kind==='text'||b.kind==='heading')){mark(i,'remove','empty block');continue}
  if(BADGE.test(t)&&t.length<120){mark(i,'remove','module/course badge');continue}
  if(WIDGET.test(t)){mark(i,'remove','widget control label');continue}
  if(COMPLETE.test(t)&&t.length<200&&!/heat|energy|reaction|equation|fluid|flow/i.test(t)){mark(i,'remove','generation/completion status');continue}
  if(PRACTICE_PANEL.test(t)){mark(i,'remove','practice widget description');continue}
  {const RV=(x,K)=>NUM.test(x)&&/[.%]/.test(x)||/^%$/.test(x)||/^-?\d[\d.,]*\s?(%|°|[A-Za-zμΩ]{1,4}(\/[A-Za-z]{1,3})?)?$/.test(x)&&!/^0\d$/.test(x)&&(/[^\d]/.test(x)||K==='heading');let j=i,pairs=0,sub=0;while(j+1<N&&nb[j].kind!=='math'&&!/(explorer|simulator|visuali[sz]ation|calculator|laborator(y|ies)|\blab)$/i.test(nb[j].text.trim())&&nb[j].text.trim().length<48&&!/[.:]$/.test(nb[j].text.trim())&&!NUM.test(nb[j].text.trim())&&RV(nb[j+1].text.trim(),nb[j+1].kind)){pairs++;if(nb[j+1].kind==='heading')sub++;j+=2;if(nb[j]?.text?.trim()==='%')j++}
   if(pairs>=2||(pairs===1&&sub===1&&nb[i].kind==='text')){for(let k=i;k<j;k++)mark(k,'remove','interactive-tool read-out snapshot (label/value)');i=j-1;continue}}
  if(t==='%'||t==='.'){mark(i,'remove','orphaned symbol');continue}
  if(/^-?\d[\d.,]*\s?(%|°|[A-Za-zμΩ]{1,4}(\/[A-Za-z]{1,3})?)$/.test(t)&&i>0&&/(explorer|simulator|visuali[sz]ation|calculator|laborator(y|ies)|\blab)$/i.test(nb[i-1].text.trim())){mark(i,'remove','interactive-tool read-out value');continue}
  if(NUM.test(t)&&(STAT_LABEL.test(nb[i+1]?.text?.trim()??'')||STAT_LABEL.test(nb[i-1]?.text?.trim()??''))){mark(i,'remove','statistics card value');mark(i+1,'remove','statistics card label');mark(i-1,'remove','statistics card label');continue}
  if(STAT_LABEL.test(t)&&(NUM.test(nb[i+1]?.text?.trim()??'')||NUM.test(nb[i-1]?.text?.trim()??''))){mark(i,'remove','statistics card label');continue}
  if(SELF_CHECK.test(t)){let j=i;while(j<N&&(SELF_CHECK.test(nb[j].text.trim())||nb[j].artifact))j++;if(j-i>=3){for(let k=i;k<j;k++)mark(k,'remove','self-check progress list');i=j-1;continue}}
  if(COURSE_LIST.test(t)){let j=i;while(j<N&&COURSE_LIST.test(nb[j].text.trim()))j++;if(j-i>=3&&nb.slice(i,j).some(x=>/^(Next|○)/.test(x.text.trim())||/^\d{1,2}\\?\. /.test(x.text.trim()))&&nb.slice(i,j).filter(x=>/^\d{1,2}\\?\. /.test(x.text.trim())).length>=3&&nb.slice(i,j).every(x=>x.text.length<50)){for(let k=i;k<j;k++)mark(k,'remove','course progress list');i=j-1;continue}}
  if(NUM.test(t)&&b.kind==='text'){const p=nb[i-1],n=nb[i+1];const ctx=(p&&(p.kind==='math'||/[:=]$/.test(p.text.trim())))||(n&&n.kind==='math');if(!ctx){mark(i,'remove','orphaned numerical value');continue}}
  if(b.kind==='text'||b.kind==='heading'||b.kind==='bullet'||b.kind==='quote'||b.kind==='visual'){const c=cleanText(b.text);if(c!==t){if(!c||c.length<2){mark(i,'remove','conversational / production note');continue}rew.set(i,c)}}}
 for(const [i,v] of Object.entries(ov.rewrite??{})){act[i]=null;rew.set(+i,v)}
 // F. headings whose content was removed (next surviving block is a heading or the end)
 for(let i=N-1;i>=0;i--){if(act[i]||nb[i].kind!=='heading')continue;let j=i+1,removed=false;while(j<N&&(act[j]||nb[j].artifact)){if(act[j])removed=true;j++}
  if(removed&&(j>=N||nb[j].kind==='heading'))mark(i,'remove','heading left without content')}
 // Educational illustrations are never discarded with a practice/meta section (only completion graphics are).
 for(let i=0;i<N;i++)if(act[i]&&blocks[i].kind==='visual'&&!COMPLETE.test(nb[i].text)&&!FOOTER_COMPLETE.test(nb[i].text)&&!BADGE.test(nb[i].text)&&!/^chapter footer/.test(why[i]))act[i]=null;
 return {act,why,rew,secClass};
}

// ---- chat-v2 chapters (AML2050/2060/2070/2080 Notes) ----
export function purifyChat(ch,code){
 if(!ch||ch.purified)return ch;
 const {act,why,rew,secClass}=classify(ch.blocks,ch.sections,{code,number:ch.number,title:ch.title});
 const blocks=[],map=new Array(ch.blocks.length),log=[],practice=[];
 ch.blocks.forEach((b,i)=>{if(act[i]){log.push({i,action:act[i],reason:why[i],kind:b.kind,text:String(b.value??'').slice(0,160)});if(act[i]==='practice')practice.push(b);return}
  map[i]=blocks.length;if(rew.has(i)){log.push({i,action:'rewrite',reason:'conversational phrasing removed',kind:b.kind,text:String(b.value).slice(0,160),to:rew.get(i).slice(0,160)});blocks.push({...b,value:rew.get(i)})}else blocks.push(b)});
 const sections=[];ch.sections.forEach((s,k)=>{const end=k+1<ch.sections.length?ch.sections[k+1].start:ch.blocks.length;let st=-1;for(let i=s.start;i<end;i++)if(map[i]!==undefined&&!ch.blocks[i].artifact){st=map[i];break}
  if(st<0){log.push({section:k,action:'remove-section',reason:'no academic content left',text:s.title});return}
  if(secClass[k]!=='keep'){log.push({section:k,action:'remove-section',reason:'retained illustration merged into previous section',text:s.title});return}
  // a section whose only remaining content is its own heading is dropped too
  let real=0;for(let i=s.start;i<end;i++)if(map[i]!==undefined&&!ch.blocks[i].artifact&&ch.blocks[i].kind!=='heading')real++;
  if(!real){for(let i=s.start;i<end;i++)if(map[i]!==undefined)blocks[map[i]]={...blocks[map[i]],artifact:'purified-empty'};log.push({section:k,action:'remove-section',reason:'heading only',text:s.title});return}
  sections.push({...s,start:st})});
 if(sections.length)sections[0]={...sections[0],start:0};
 return {...ch,blocks,sections,purified:{log,practice}};
}

// ---- legacy structured chapters (ELL1000, PYL1002, retained AML2080 ch.4) ----
const flat=b=>b.kind==='component'?{kind:'text',value:[b.type,b.title,...(b.blocks??[]).map(x=>x.value)].filter(Boolean).join(' ')}:b;
export function purifyLegacy(chapter,bounds,code,number){
 if(!chapter||chapter.purified)return {chapter,bounds};
 const sections=bounds.map(([start,title])=>({start,title}));
 const {act,why,rew}=classify(chapter.blocks.map(flat),sections,{code,number,title:chapter.title});
 const blocks=[],map=new Array(chapter.blocks.length),log=[],practice=[];
 chapter.blocks.forEach((b,i)=>{if(b.artifact==='reviewed-interface-residue'||act[i]&&b.kind!=='quiz'){log.push({i,action:act[i],reason:why[i],kind:b.kind,text:String(b.value??b.title??'').slice(0,160)});if(act[i]==='practice')practice.push(b);return}
  map[i]=blocks.length;if(rew.has(i)&&typeof b.value==='string'){log.push({i,action:'rewrite',reason:'conversational phrasing removed',kind:b.kind,text:b.value.slice(0,160),to:rew.get(i).slice(0,160)});blocks.push({...b,value:rew.get(i)})}else blocks.push(b)});
 const nbounds=[];bounds.forEach(([start,title,...rest],k)=>{const end=k+1<bounds.length?bounds[k+1][0]:chapter.blocks.length;let st=-1,real=0;for(let i=start;i<end;i++)if(map[i]!==undefined){if(st<0)st=map[i];if(chapter.blocks[i].type!=='Section'&&chapter.blocks[i].kind!=='subheading')real++}
  if(st<0||!real){log.push({section:k,action:'remove-section',reason:'no academic content left',text:title});return}
  if(k>0&&/^-?\d+\.\d{2,}\s?[A-Za-zμΩ°%]{0,3}$/.test(String(title).trim())){log.push({section:k,action:'remove-section',reason:'interactive read-out value used as a section title (content merged into previous section)',text:title});return}
  nbounds.push([st,title,...rest])});
 // drop the now-unreferenced Section marker blocks are kept only when their section survives
 return {chapter:{...chapter,blocks,purified:{log,practice,map}},bounds:nbounds};
}

// Title-only section classification (used for manifests before a chapter is loaded).
export function sectionClasses(titles,code,number){const ov=overrides[code+':'+number]??{};let prev=false;
 return titles.map((t,k)=>{let c='keep';if(ov.keepSections?.includes(k))c='keep';else if(ov.practiceSections?.includes(k))c='practice';else if(ov.removeSections?.includes(k))c='meta';
  else if(META_TITLE.test(t))c='meta';else if(PRACTICE_TITLE.test(t)&&!/worked|example/i.test(t))c='practice';else if(prev&&(PRACTICE_CONT.test(t)||/problems?$/i.test(t)&&!KEEP_TITLE.test(t)))c='practice';prev=c==='practice';return c})}
export function purifyManifest(manifest,code){return {...manifest,chapters:manifest.chapters.map(ch=>{if(!ch.sections)return ch;const cls=sectionClasses(ch.sections.map(s=>s.title),code,ch.number);return {...ch,sections:ch.sections.filter((s,k)=>cls[k]==='keep')}})}}
