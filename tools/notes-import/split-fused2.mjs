// Splits display equations where a repeated "LHS=" chain was fused onto the previous step (e.g. "a=b+c.\\boxed{a=5}").
// Conservative: only splits when the text before the repeated LHS does not end with an explicit separator (",", "\\qquad", "\\quad", "\\Longrightarrow", "or").
import fs from 'node:fs';let n=0;const check=process.argv.includes('--check');
const lhsRe=/(\\?[A-Za-z]+(?:_\{[^{}]*\}|_[A-Za-z0-9])?(?:\([^()=]*\))?)\s*=/g;
function splitLine(line){const ms=[...line.matchAll(lhsRe)];const seen=new Map();
 for(const m of ms){const l=m[1];if(l.length>1&&seen.has(l)){let at=m.index;const pre=line.slice(0,at);const pre2=pre.replace(/\\boxed\{\s*$/,'');if(pre2!==pre)at=pre2.length;
  const head=line.slice(0,at).replace(/\s+$/,'');if(/(,|\\qquad|\\quad|\\Longrightarrow|\\text\{or\}|\\implies|\\iff|&|\\le|\\ge|<|>|\\\\)$/.test(head)||!head)return null;
  const prevCh=line.slice(0,m.index).replace(/\\boxed\{\s*$/,'').slice(-1);if(prevCh&&!/[.})\]|\s]/.test(prevCh)){seen.set(l,1);continue}
  const seg=head.split(/,|\\qquad|\\quad/).pop();if(!seg.includes('='))return null;
  if(/\\(left|frac|sqrt)\b[^}]*$/.test(head.slice(-12)))return null;
  return [head.replace(/\.$/,''),line.slice(at)]}seen.set(l,1)}return null}
for(const c of ['AML2050','AML2060','AML2070','AML2080']){const dir='courses/'+c+'/notes/';for(const f of fs.readdirSync(dir).filter(f=>/^ch\d+\.mjs$/.test(f))){
const src=fs.readFileSync(dir+f,'utf8');const i=src.indexOf('export default ');const d=JSON.parse(src.slice(i+15).trim().replace(/;$/,''));let ch=0;
for(const b of d.blocks){if(b.kind!=='math'||b.artifact||/matrix|cases|array|aligned/.test(b.value))continue;
 let v=b.value.replace(/^\\begin\{gathered\}|\\end\{gathered\}$/g,'');let lines=v.split(/\\\\/);let changed=false;
 for(let k=0;k<lines.length;k++){const s=splitLine(lines[k]);if(s){lines.splice(k,1,s[0],s[1]);changed=true}}
 if(changed){const nv='\\begin{gathered}'+lines.map(x=>x.trim()).join('\\\\ ')+'\\end{gathered}';if(check){console.log(c,f,nv.slice(0,160))}else{b.originalValue??=b.value;b.value=nv;b.fusedSplit2=true}ch++}}
if(ch&&!check)fs.writeFileSync(dir+f,src.slice(0,i)+'export default '+JSON.stringify(d)+';\n');n+=ch}}console.log('split',n);