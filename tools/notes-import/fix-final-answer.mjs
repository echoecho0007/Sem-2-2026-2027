// Removes the prose label "Final answer(s)" fused into display equations, replacing it with a line break.
import fs from 'node:fs';let n=0;
for(const c of ['AML2050','AML2060','AML2070','AML2080']){const dir='courses/'+c+'/notes/';for(const f of fs.readdirSync(dir).filter(f=>/^ch\d+\.mjs$/.test(f))){
const src=fs.readFileSync(dir+f,'utf8');const i=src.indexOf('export default ');const data=JSON.parse(src.slice(i+15).trim().replace(/;$/,''));let ch=0;
for(const b of data.blocks)if(b.kind==='math'&&/Final answers?/.test(b.value)){b.originalValue??=b.value;let v=b.value.replace(/(\\\\\s*)?Final answers?(\\\\\s*)?/g,'\\\\ ');if(!/\\begin\{(gathered|aligned)/.test(v))v='\\begin{gathered}'+v+'\\end{gathered}';b.value=v;ch++}
if(ch){fs.writeFileSync(dir+f,src.slice(0,i)+'export default '+JSON.stringify(data)+';\n');n+=ch}}}console.log('fixed',n);