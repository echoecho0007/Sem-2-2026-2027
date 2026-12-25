// Applies hand-written natural captions (restore/<COURSE>/captions.json: {"ch:block": caption}) to visual
// blocks whose caption was an image-generation instruction. Keeps originalValue. Idempotent.
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
const root=new URL('../../../',import.meta.url).pathname;
for(const code of process.argv.slice(2)){const p=root+'tools/notes-import/restore/'+code+'/captions.json';if(!existsSync(p))continue;
 const caps=JSON.parse(readFileSync(p,'utf8'));const by={};for(const[k,v]of Object.entries(caps)){const[c,b]=k.split(':');(by[c]??=[]).push([+b,v])}let n=0;const bad=[];
 for(const[c,l]of Object.entries(by)){const file=root+'courses/'+code+'/notes/ch'+c.padStart(2,'0')+'.mjs';const s=readFileSync(file,'utf8');const i=s.indexOf('export default ');const d=JSON.parse(s.slice(i+15).trim().replace(/;$/,''));
  for(const[b,v]of l){const x=d.blocks[b];if(!x||x.kind!=='visual'){bad.push(c+':'+b);continue}if(x.value!==v){x.originalValue??=x.value;x.value=v;x.captionRewritten=true;n++}}
  writeFileSync(file,s.slice(0,i)+'export default '+JSON.stringify(d)+';\n')}
 console.log(code,'captions',n,bad.length?'BAD '+bad:'')}
