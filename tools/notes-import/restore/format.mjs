// Editorial formatting pass for imported chat-v2 Notes (idempotent; nothing is deleted).
// Marks import artefacts with artifact:'<reason>' so the reader skips them while the data stays auditable:
//  * widget-snapshot: control labels / values copied from a rendered interactive tool
//    (e.g. "Mass (kg)", "2.0", "10.00 m/s") between a tool block and its "Interactive tool description:".
//  * figure-labels: axis/legend/node labels copied from a rendered figure immediately before its
//    "Visual description:" (e.g. "ζ = 0.05ζ = 0.20ζ = 0.70").
//  * chat-meta: conversational filler addressed to the chat user (greetings, continuation prompts).
// Usage: node tools/notes-import/restore/format.mjs [COURSE ...]
import {readFileSync,writeFileSync,readdirSync,existsSync} from 'node:fs';
import {isReplacedSvgSource} from '../../../android-pilot/app/src/main/assets/notes-figure-source.mjs';
const courses=new URL('../../../courses/',import.meta.url);
const list=process.argv.slice(2).length?process.argv.slice(2):['AML2050','AML2060','AML2070','AML2080'];
const short=b=>(b.kind==='text'||b.kind==='heading')&&typeof b.value==='string'&&b.value.length<=64&&!/[.?!:]\s*$/.test(b.value)||b.kind==='math'&&String(b.value).length<=90;
export const META=[/^(Sure|Certainly|Absolutely|Great|Excellent|Perfect|Of course)\b[^.]{0,60}[.!]\s*/i,/\b(Would you like (me )?to|Let me know if|I hope this helps|Shall I|If you want, I can|In the next (response|message|reply|part)|I'll continue|we'll continue in the next|Reply with)\b/i,/^(Worked for \d+s|Thought for \d+s)$/i];
let total=0;
for(const code of list){const dir=new URL(code+'/notes/',courses);if(!existsSync(dir))continue;
 for(const f of readdirSync(dir).filter(f=>/^ch\d+\.mjs$/.test(f))){const file=new URL(f,dir);const src=readFileSync(file,'utf8');const at=src.indexOf('export default ');const header=src.slice(0,at);const data=JSON.parse(src.slice(at+15).trim().replace(/;$/,''));const B=data.blocks;let n=0;
  const mark=(b,why)=>{if(!b.artifact){b.artifact=why;n++}};
  B.forEach((b,i)=>{
   if(isReplacedSvgSource(data.id,b,B[i+1]))mark(b,'replaced-svg-source');
   if(b.kind==='tool'){let j=i+1;const run=[];const snap=x=>short(x)||((x.kind==='text'||x.kind==='heading')&&String(x.value).length<=120&&!/^\d+(\.\d+)+\s/.test(x.value)&&!/^Interactive tool/.test(x.value));while(j<B.length&&j<i+40&&snap(B[j])){run.push(B[j]);j++}
    if(run.length&&B[j]?.kind==='text'&&/^Interactive tool (recreation )?description:/.test(B[j].value))run.forEach(x=>mark(x,'widget-snapshot'))}
   if(b.kind==='visual'||(b.kind==='text'&&/^Visual description:/.test(b.value??''))){let j=i-1;while(j>0&&j>i-12&&B[j].kind==='text'&&short(B[j])&&!B[j].restored){mark(B[j],'figure-labels');j--}}
   if(b.kind==='text'&&typeof b.value==='string'){if(META[2].test(b.value.trim()))mark(b,'chat-meta');else if(META[1].test(b.value)&&b.value.length<260)mark(b,'chat-meta')}});
  if(n)writeFileSync(file,header+'export default '+JSON.stringify(data)+';\n');total+=n}}
console.log('formatting artefacts marked',total);
