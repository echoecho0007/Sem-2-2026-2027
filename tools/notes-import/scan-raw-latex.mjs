// Finds raw (undelimited) LaTeX in visible prose: backslash commands or sub/superscripts outside \\( \\) / \\[ \\] / $ delimiters.
import fs from 'node:fs';let tot=0;
const strip=s=>s.replace(/\\\((.*?)\\\)/gs,'').replace(/\\\[(.*?)\\\]/gs,'').replace(/\$\$(.*?)\$\$/gs,'').replace(/\$(.*?)\$/g,'');
const bad=/\\(frac|sqrt|mathrm|text|alpha|beta|gamma|delta|sigma|omega|theta|lambda|mu|varepsilon|partial|int|sum|boxed|left|right|cdot|times|dot|ddot|mathbf|boldsymbol|nabla|infty|operatorname|pi|tau|rho|phi|Delta)(?![a-z])|[A-Za-z]_\{|[A-Za-z]\^\{|\b[A-Za-z]_[A-Za-z0-9]\b(?=[^a-z]|$)/;
for(const c of process.argv.slice(2).filter(a=>!a.startsWith('-')).length?process.argv.slice(2).filter(a=>!a.startsWith('-')):['AML2050','AML2060','AML2070','AML2080']){const dir='courses/'+c+'/notes/';for(const f of fs.readdirSync(dir).filter(f=>/^ch\d+\.mjs$/.test(f)).sort()){
const src=fs.readFileSync(dir+f,'utf8');const d=JSON.parse(src.slice(src.indexOf('export default ')+15).trim().replace(/;$/,''));
const chk=(s,i,w)=>{if(typeof s!=='string')return;const t=strip(s);if(bad.test(t)&&!/https?:|snake_case|[a-z]+_[a-z]+\.(mjs|js|py)/.test(t)){tot++;console.log(c,f,i,w,'|',s.slice(0,150))}};
d.blocks.forEach((b,i)=>{if(b.artifact)return;if(['text','bullet','heading','visual','figure-title','numbered'].includes(b.kind))chk(b.value,i,b.kind);(b.description||[]).forEach(x=>chk(x,i,'tool'));if(b.kind==='table')b.rows.forEach((r,ri)=>r.forEach((cl,ci)=>cl.kind!=='math'&&chk(cl.value,i,'cell'+ri+','+ci)))})}}
console.log('total',tot);if(process.argv.includes('--strict')&&tot)process.exit(1);