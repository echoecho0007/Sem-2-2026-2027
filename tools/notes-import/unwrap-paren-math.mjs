// Strips stray outer parentheses left from lost \( \) delimiters in table math cells.
import fs from 'node:fs';
const bal=s=>{let d=0;for(let i=0;i<s.length;i++){if(s[i]==='(')d++;else if(s[i]===')'){d--;if(d===0&&i<s.length-1)return false}}return d===0};
let n=0;
for(const c of ['AML2050','AML2060','AML2070','AML2080']){const dir='courses/'+c+'/notes/';for(const f of fs.readdirSync(dir).filter(f=>/^ch\d+\.mjs$/.test(f))){
 const src=fs.readFileSync(dir+f,'utf8');const i=src.indexOf('export default ');const data=JSON.parse(src.slice(i+15).trim().replace(/;$/,''));let ch=0;
 for(const b of data.blocks)if(b.kind==='table')for(const r of b.rows)for(const cell of r)if(cell.kind==='math'&&/^\(.*\)$/s.test(cell.value)&&bal(cell.value)&&/[\\=_^]/.test(cell.value)){cell.originalValue??=cell.value;cell.value=cell.value.slice(1,-1);ch++}
 if(ch){fs.writeFileSync(dir+f,src.slice(0,i)+'export default '+JSON.stringify(data)+';\n');n+=ch;console.log(c,f,ch)}}}
console.log('unwrapped',n);
