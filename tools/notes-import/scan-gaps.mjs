// Semantic gap scanner: flags text that very likely lost inline mathematics or is incomplete.
// Usage: node tools/notes-import/scan-gaps.mjs [--json out.json]
import {readdirSync,writeFileSync,existsSync,readFileSync} from 'node:fs';
const root=new URL('../../courses/',import.meta.url);
export const PATTERNS=[
 [/^\s*[=≈]\s*\S/,'leading-equals'],
 [/[\w')\]]\s+[,.;:](?=\s|$)/,'space-before-punctuation'],
 [/\b(the|a|an|of|at|for|to|by|with|from|than|in|on|and|equals|where|is|are|between|into|over|per|denoted|called)\s*[.;)]\s*$/i,'ends-with-dangling-word'],
 [/\b(the|a|an|of|at|point|function|equation|is|are|where|and|with|by|for|to|from|than|equals|gives|becomes|let|if|parameter|coefficient|term|in|on)\s+[,.;:]/i,'word-then-punctuation'],
 [/\(\s*\)|\[\s*\]/,'empty-brackets'],
 [/\b(As|When|If|Since|Because|Let|Suppose|where|whether|until|unless|while)\s+(increases|decreases|approaches|tends|becomes|grows|changes|varies|equals|exceeds|satisfies|denotes|represents)\b/,'missing-subject-verb'],
 [/((^|[^X])[,;:]\s*|\b(Here|where|Thus|so|then|Since|If|and|whether|that)\s+)(is|are)\s/,'missing-subject'],
 [/\s{2,}\S/,'double-space'],
 [/(^|\s)(an?|the)\s+-th\b/i,'missing-index'],
 [/\b(between|from)\s+and\b/i,'missing-range'],
 [/=\s*[.,;]|=\s*$/,'missing-rhs'],
 [/\b(Hello|Sure[,!]|Certainly|Great question|I hope this helps|Let me know|In the next (response|message|reply)|continue in the next|Would you like|as I mentioned|previous (response|message|answer))\b/i,'chat-meta'],
 [/(^|\s)(\*\*|##+|__)\S|\S(\*\*)(\s|$)/,'raw-markdown'],
];
const ok=s=>/\\\(|\$/.test(s);
export function scanText(s){if(typeof s!=='string'||!s.trim())return[];const stripped=s.replace(/\\\(.*?\\\)|\$[^$]*\$/g,'X');return PATTERNS.filter(([re])=>re.test(stripped)).map(([,n])=>n)}
function walk(v,path,out){if(typeof v==='string'){const f=scanText(v);if(f.length)out.push({path,text:v,flags:f});return}
 if(Array.isArray(v))v.forEach((x,i)=>walk(x,path+'['+i+']',out));else if(v&&typeof v==='object')for(const[k,x]of Object.entries(v)){if(['id','kind','sourceLine','sourceLines','format','start','originalValue','src','href','controls','fig','originalKind'].includes(k))continue;walk(x,path+'.'+k,out)}}
export async function scanCourse(code){const dir=new URL(code+'/notes/',root);if(!existsSync(dir))return null;const res=[];
 for(const f of readdirSync(dir).filter(f=>/^ch\d+\.mjs$/.test(f)).sort()){const m=(await import(new URL(f,dir))).default;const out=[];
  // strings reviewed by hand and confirmed complete (false positives) live in restore/<COURSE>/chNN.json "ok"
  const rf=new URL('../tools/notes-import/restore/'+code+'/'+f.replace('.mjs','.json'),root);const okSet=new Set(existsSync(rf)?JSON.parse(readFileSync(rf,'utf8')).ok??[]:[]);
  (m.blocks||[]).forEach((b,i)=>{if(b.kind==='math'||b.artifact)return;const before=out.length;walk(b,'blocks['+i+']',out);
   if(b.kind==='bullet'&&/^(is|are|has|have|denotes|represents)\b/.test(b.value??''))out.push({path:'blocks['+i+'].value',text:b.value,flags:['bullet-missing-subject']});
   // a trailing ':' / ',' that introduces a following display equation is legitimate
   const nx=m.blocks[i+1];for(const x of out.slice(before))x.next=nx?.kind==='math'?'math':nx?.kind;
   if(b.kind==='table'&&b.rows)b.rows.forEach((r,ri)=>r.forEach((c,ci)=>{if(!String(c.value??'').trim())out.push({path:'blocks['+i+'].rows['+ri+']['+ci+']',text:'',flags:['empty-cell']})}));
   if(b.kind==='table'&&b.rows?.[0])b.rows[0].forEach((c,ci)=>{if(/\b(of|for|in|at)$/i.test(String(c.value).trim()))out.push({path:'blocks['+i+'].rows[0]['+ci+']',text:c.value,flags:['incomplete-heading']})})});
  res.push({chapter:f,issues:out.filter(x=>!okSet.has(String(x.text).trim()))})}return res}
if(import.meta.url===`file://${process.argv[1]}`){const all={};let total=0;for(const c of readdirSync(root)){const r=await scanCourse(c);if(!r)continue;all[c]=r;const n=r.reduce((a,x)=>a+x.issues.length,0);total+=n;console.log(c,n,r.map(x=>x.issues.length).join(' '))}
 const j=process.argv.indexOf('--json');if(j>0)writeFileSync(process.argv[j+1],JSON.stringify(all,null,1));console.log('total',total);process.exitCode=process.argv.includes('--strict')&&total?1:0}
