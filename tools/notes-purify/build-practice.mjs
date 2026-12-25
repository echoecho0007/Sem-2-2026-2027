// Relocates practice material removed from Notes by courses/purify.mjs into the Practice section.
// Writes courses/<CODE>/notes-practice.generated.mjs: an array aligned with course.chapters, each entry a list of
// practice-bank items {id,type,difficulty,marks,question,hint,answer,source}. Deterministic; CI runs --check.
// Usage: node tools/notes-purify/build-practice.mjs [--check]
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {purifyChat,purifyLegacy} from '../../courses/purify.mjs';
const ROOT=new URL('../../courses/',import.meta.url);
const START=/^(?:(?:Problem|Question|Exercise|Q)\s*(\d+)\s*[.:)\-–]?|(\d{1,2})[.)])\s*(.*)$/s;
const ANSWER_HEAD=/^((practice |interactive )?answers?\b|answer key|(worked )?solutions?\b|hints and answers)/i;
const words=s=>new Set(String(s).toLowerCase().replace(/[^a-z ]/g,' ').split(/\s+/).filter(w=>w.length>3));
const sim=(a,b)=>{const A=words(a),B=words(b);let n=0;for(const w of A)if(B.has(w))n++;return n/Math.max(1,Math.min(A.size,B.size))};
const norm=s=>String(s).toLowerCase().replace(/\\[()\[\]]|[^a-z0-9]/g,'').slice(0,90);
function asText(b){if(b.kind==='math')return '\\['+String(b.value).trim()+'\\]';if(b.kind==='bullet')return '• '+b.value;if(b.kind==='table')return '';return String(b.value??'').trim()}
export function segment(blocks){
 const qs=[],ans=new Map();let mode='q',head='',cur=null,opts=null;
 const close=()=>{if(cur&&opts&&opts.length>=2)cur.text+='\n'+opts.map((o,k)=>'('+'abcdefgh'[k]+') '+o).join('\n');if(cur&&opts?.length)cur.mcq=opts.length>=2;cur=null;opts=null};
 for(const b of blocks){const t=asText(b);if(!t)continue;
  if(b.kind==='heading'){close();mode=ANSWER_HEAD.test(t)?'a':'q';head=t;continue}
  if(/^(Answer|Solution)s?\b[^.]{0,30}$/i.test(t)&&t.length<40){close();mode='a';continue}
  if(/^\d+\s*(\/\s*\d+\s*)?(questions?|answered)|^\d+ of \d+ answered|^Chapter \d+ (test|MCQ)/i.test(t))continue;
  const m=b.kind==='text'&&t.match(START);
  if(m&&m[3]!==undefined&&(m[1]||m[2])){close();const n=+(m[1]||m[2]);if(mode==='a'){cur={n,text:m[3],answer:true};ans.set(n,cur)}else{cur={n,text:m[3],head};qs.push(cur);opts=[]}continue}
  if(!cur)continue;
  const ma=t.match(/^(Answer|Solution|Ans)\s*[:.\-–]\s*(.*)$/is);if(ma&&!cur.answer){cur.inline=(cur.inline?cur.inline+'\n':'')+ma[2];continue}
  if(opts&&!cur.answer&&b.kind==='text'&&t.length<70&&!/[.:?]$/.test(t)&&!/^(Hint|Note)\b/i.test(t)&&(opts.length||/[?:]$/.test(cur.text.trim())||/\b(is|are|to|of)\s*:?$/.test(cur.text.trim()))){opts.push(t);continue}
  if(opts?.length){close();continue}
  cur.text+=(b.kind==='math'?' ':'\n')+t}
 close();
 return qs.filter(q=>(q.text.length>=12||/\\\[/.test(q.text))).map(q=>({...q,answerText:q.inline||ans.get(q.n)?.text||''}))}
async function chapters(code){
 const course=(await import(new URL(code+'/index.mjs',ROOT))).default;const out=[];
 if(existsSync(new URL(code+'/notes/manifest.mjs',ROOT))){const man=(await import(new URL(code+'/notes/manifest.mjs',ROOT))).default;
  for(const m of man.chapters){if(!m.file)continue;const raw=(await import(new URL(code+'/notes/'+m.file,ROOT))).default;const o=purifyChat(raw,code);
   let idx=course.chapters.findIndex(c=>c.title.toLowerCase()===m.title.toLowerCase());
   if(idx<0){if(course.chapters.length===man.chapters.filter(x=>x.file).length)idx=m.number-1;else{let best=-1,bi=0;course.chapters.forEach((c,i)=>{const s=sim(c.title,m.title+' '+o.sections.map(s=>s.title).join(' '));if(s>best){best=s;bi=i}});idx=bi}}
   out.push({number:m.number,title:m.title,idx,practice:o.purified.practice})}}
 else if(course.chapters?.length&&!course.notes){course.chapters.forEach((ch,i)=>{const {chapter}=purifyLegacy(ch,course.sections?.[i]??[[0,ch.title]],code,i+1);out.push({number:i+1,title:ch.title,idx:i,practice:chapter.purified.practice})})}
 return {course,out}}
export async function build(code){
 const {course,out}=await chapters(code);const existing=new Set((course.exercises??[]).flat().map(q=>norm(q.question)));
 for(const c of course.chapters)for(const b of c.blocks??[])if(b.kind==='quiz')try{existing.add(norm(JSON.parse(b.value).question))}catch{}
 const res=course.chapters.map(()=>[]);let total=0,dup=0;
 for(const ch of out){for(const [k,q] of segment(ch.practice).entries()){const key=norm(q.text);if(existing.has(key)){dup++;continue}existing.add(key);
  const mcq=!!q.mcq;res[ch.idx].push({id:'notes-'+ch.number+'-'+(k+1),type:mcq?'Multiple choice (from notes)':'Notes practice problem',difficulty:/level 3|advanced|challenge|iit/i.test(q.head)?'Advanced':/level 1|basic|foundation/i.test(q.head)?'Foundation':'Intermediate',marks:mcq?2:5,
   question:q.text.trim(),hint:'Revisit Notes · Chapter '+ch.number+(q.head?' — '+q.head:'')+'.',answer:q.answerText.trim()||'No worked answer accompanied this problem in the chapter notes; solve it using the method of Notes · Chapter '+ch.number+' and self-assess.',source:'Notes chapter '+ch.number});total++}}
 return {res,total,dup}}
const CODES=['AML2050','AML2060','AML2070','AML2080','ELL1000','PYL1002'];
if(import.meta.url==='file://'+process.argv[1]){let stale=[];
 for(const code of CODES){const {res,total,dup}=await build(code);const file=new URL(code+'/notes-practice.generated.mjs',ROOT);
  const src='// GENERATED by tools/notes-purify/build-practice.mjs — practice material relocated from Notes. Do not edit.\nexport default '+JSON.stringify(res,null,0).replace(/\],\[/g,'],\n[')+';\n';
  const answered=res.flat().filter(q=>!q.answer.startsWith('No worked answer')).length;
  console.log(code,'relocated',total,'with answers',answered,'duplicates skipped',dup);
  if(process.argv.includes('--check')){if(!existsSync(file)||readFileSync(file,'utf8')!==src)stale.push(code)}else writeFileSync(file,src)}
 if(stale.length){console.error('Stale generated practice files:',stale.join(', '),'— run node tools/notes-purify/build-practice.mjs');process.exit(1)}}
