// Compact review dump of flagged gaps with surrounding context (for chapter-wise academic review).
import {scanCourse} from './scan-gaps.mjs';
const [code,chap]=process.argv.slice(2);const res=await scanCourse(code);
for(const ch of res){if(chap&&ch.chapter!==chap)continue;const m=(await import('../../courses/'+code+'/notes/'+ch.chapter)).default;const B=m.blocks;const s=x=>x==null?'':typeof x==='string'?x:x.value??JSON.stringify(x);
 const tabs=new Set();console.log('#### '+code+' '+ch.chapter+' '+m.title);
 for(const it of ch.issues){const bi=+it.path.match(/blocks\[(\d+)\]/)[1];
  if(it.flags.includes('empty-cell')||it.flags.includes('incomplete-heading')){if(tabs.has(bi))continue;tabs.add(bi);const t=B[bi];console.log('T'+bi+' prev: '+s(B[bi-1]).slice(0,160));t.rows.forEach((r,ri)=>console.log('  '+ri+': '+r.map(c=>(c.kind==='math'?'$'+c.value+'$':c.value)||'∅').join(' | ').slice(0,230)));continue}
  const pv=[bi-2,bi-1].map(j=>B[j]).filter(Boolean).map(b=>(b.kind==='math'?'$$'+b.value+'$$':s(b)).slice(-140)).join(' ⏎ ');const nx=B[bi+1]?(B[bi+1].kind==='math'?'$$'+B[bi+1].value+'$$':s(B[bi+1])).slice(0,140):'';
  console.log('B'+bi+' ['+it.flags.join(',')+']\n  < '+pv+'\n  = '+it.text+'\n  > '+nx)}}
