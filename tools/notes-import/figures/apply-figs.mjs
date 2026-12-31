// Apply figure specs (tools/notes-import/figures/<COURSE>.mjs: {"ch:block": spec}) to visual blocks.
import {readFileSync,writeFileSync} from 'node:fs';
const root=new URL('../../../',import.meta.url).pathname;
const args=process.argv.slice(2);
const only=args.find(a=>a.startsWith('--only='))?.slice(7).split(',');
for(const code of args.filter(a=>!a.startsWith('--only='))){
 const specs=(await import(root+'tools/notes-import/figures/'+code+'.mjs')).default;
 const by={};for(const[k,s]of Object.entries(specs)){if(only&&!only.includes(k))continue;const[ch,bl]=k.split(':');(by[ch]??=[]).push([+bl,s])}
 let n=0,bad=[];
 for(const[ch,list]of Object.entries(by)){
  const file=root+'courses/'+code+'/notes/ch'+String(ch).padStart(2,'0')+'.mjs';const src=readFileSync(file,'utf8');
  const i=src.indexOf('export default ');const header=src.slice(0,i);const data=(await import(file+'?'+Date.now())).default;
  for(const[bl,s]of list){const b=data.blocks[bl];if(!b||b.kind!=='visual'){bad.push(code+' '+ch+':'+bl+' '+(b?.kind));continue}
   b.fig=s;if(!b.originalValue)b.originalValue=b.value;b.value=b.value.replace(/^\s*(Visual description|Description of the (illustration|images?|diagram|figure)|[A-Za-z ]{0,30}description)\s*:\s*/i,'');n++}
  writeFileSync(file,header+'export default '+JSON.stringify(data)+';\n')}
 console.log(code,'figures applied',n,bad.length?'BAD '+bad.join(', '):'')}
