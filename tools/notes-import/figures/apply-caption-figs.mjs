// Attach figure specs (tools/notes-import/figures/<COURSE>-captions.mjs) to figure-title / heading / text
// blocks that announced an illustration but had none. A "Visual N —" heading is not a topic, so it becomes a
// figure-title (no index shifts; section starts are never touched). Idempotent.
// Usage: node tools/notes-import/figures/apply-caption-figs.mjs AML2060 AML2080
import {readFileSync,writeFileSync} from 'node:fs';
const root=new URL('../../../',import.meta.url).pathname;
for(const code of process.argv.slice(2)){
 const specs=(await import(root+'tools/notes-import/figures/'+code+'-captions.mjs')).default;const by={};
 for(const[k,s]of Object.entries(specs)){const[ch,bl]=k.split(':');(by[ch]??=[]).push([+bl,s])}
 let n=0;const bad=[];
 for(const[ch,list]of Object.entries(by)){const file=root+'courses/'+code+'/notes/ch'+String(ch).padStart(2,'0')+'.mjs';const src=readFileSync(file,'utf8');const i=src.indexOf('export default ');
  const data=JSON.parse(src.slice(i+15).trim().replace(/;$/,''));const starts=new Set(data.sections.map(s=>s.start));
  for(const[bl,s]of list){const b=data.blocks[bl];if(!b||!['figure-title','heading','text'].includes(b.kind)||starts.has(bl)){bad.push(ch+':'+bl+' '+b?.kind);continue}
   if(b.kind!=='figure-title'){b.originalKind??=b.kind;b.kind='figure-title'}b.fig=s;n++}
  writeFileSync(file,src.slice(0,i)+'export default '+JSON.stringify(data)+';\n')}
 console.log(code,'caption figures applied',n,bad.length?'BAD '+bad.join(', '):'')}
