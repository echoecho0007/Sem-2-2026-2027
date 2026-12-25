// Converts prose "(X)" groups whose content is LaTeX (lost \\( \\) delimiters) into inline math; splits " - (" collapsed lists.
import fs from 'node:fs';const course=process.argv[2]??'AML2070';let n=0;
const conv=s=>s.replace(/(^|[^\\])\(((?:[^()]|\([^()]*\))*?[\\_^](?:[^()]|\([^()]*\))*?)\)/g,(m,a,x)=>/^[a-z ]+$/i.test(x)?m:a+'\\('+x+'\\)').replace(/\.\s+-\s+(?=\\\()/g,'. ');
const dir='courses/'+course+'/notes/';for(const f of fs.readdirSync(dir).filter(f=>/^ch\d+\.mjs$/.test(f))){
const src=fs.readFileSync(dir+f,'utf8');const i=src.indexOf('export default ');const d=JSON.parse(src.slice(i+15).trim().replace(/;$/,''));let ch=0;
for(const b of d.blocks){if(b.artifact||!['text','bullet'].includes(b.kind)||typeof b.value!=='string')continue;const t=b.value.replace(/\\\(.*?\\\)/g,'');if(!/\((?:[^()]|\([^()]*\))*[\\_^](?:[^()]|\([^()]*\))*\)/.test(t))continue;const v=conv(b.value);if(v!==b.value){b.originalValue??=b.value;b.value=v;ch++}}
if(ch){fs.writeFileSync(dir+f,src.slice(0,i)+'export default '+JSON.stringify(d)+';\n');n+=ch}}console.log('paren-latex fixed',n);