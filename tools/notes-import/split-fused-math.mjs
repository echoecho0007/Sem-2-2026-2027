// Splits display equations that the importer fused together (e.g. "V_0=\omega X_0A_0=\omega^2X_0",
// "t_r=2.303\times15\boxed{t_r=34.5}") into a multi-line gathered display. Conservative: only splits at
// brace depth 0, only when the preceding segment already contains "=", and only after a closing token
// (digit, "}" or ")") or before a dotted variable / \boxed. Strings already using \\ or & are left alone.
// Keeps originalValue. Idempotent. Usage: node tools/notes-import/split-fused-math.mjs [COURSE ...] [--check] [--show]
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
const courses=new URL('../../courses/',import.meta.url);const args=process.argv.slice(2);
const list=args.filter(a=>!a.startsWith('--')).length?args.filter(a=>!a.startsWith('--')):['AML2050','AML2060','AML2070','AML2080'];
const LHS=/^(\\(?:dd?ot|hat|bar|tilde|vec)\s*\{?[A-Za-z]\}?(?:_\{[^{}]*\}|_[A-Za-z0-9])?|\\(?:omega|alpha|beta|gamma|delta|Delta|theta|lambda|mu|sigma|tau|phi|psi|zeta|eta|rho|varepsilon|epsilon|nu|kappa)(?:_\{[^{}]*\}|_[A-Za-z0-9])?(?:\^\{[^{}]*\}|\^[A-Za-z0-9])?|[A-Za-z](?:_\{[^{}]*\}|_[A-Za-z0-9])?(?:\^\{[^{}]*\}|\^[A-Za-z0-9])?(?:\([a-z]\))?|(?:Bi|Fo|Re|Pr|Nu|Gr|Ra|St|Ma|LC)(?:_\{[^{}]*\}|_[A-Za-z0-9])?)\s*(=|\\approx)/;
export function split(s){if(/\\\\|&|\\begin|\\text\{[^}]*=/.test(s))return null;const parts=[];let depth=0,last=0;const e0=s.indexOf('='),lhs0=e0>0?s.slice(0,e0).trim():'';const bal=t=>(t.split('{').length===t.split('}').length)&&(t.split('(').length===t.split(')').length);const rep=lhs0.length>0&&lhs0.length<=24&&bal(lhs0)&&!/[=+\-,]|\\(sum|int|frac|\{)/.test(lhs0);
 for(let i=1;i<s.length;i++){const ch=s[i];if(ch==='{'){depth++;continue}if(ch==='}'){depth--;continue}if(depth!==0)continue;
  const prev=s[i-1],seg=s.slice(last,i);if(!/=|\\approx/.test(seg))continue;
  if(/\\(quad|qquad|Longrightarrow|Rightarrow|implies|,|;)\s*$/.test(seg))continue;
  if(/\\[a-zA-Z]+\s*$/.test(seg))continue;
  if(rep&&i>e0&&s.startsWith(lhs0,i)&&/^\s*=/.test(s.slice(i+lhs0.length))&&!/[_^\\]$/.test(prev)&&!(lhs0.length===1&&/[A-Za-z]/.test(prev))){parts.push(seg);last=i;continue}
  const closeOk=()=>{if(/[0-9]/.test(prev)){let j=i-1;while(j>0&&/[0-9.]/.test(s[j-1]))j--;return /[_=]/.test(s[j-1]||'')}
   if(prev==='}'){let d=0,j=i-1;for(;j>=0;j--){if(s[j]==='}')d++;else if(s[j]==='{'){d--;if(!d)break}}return !/[\^_]/.test(s[j-1]||'')}return false};
  if(s.startsWith('\\boxed{',i)&&/[\w})]/.test(prev)){parts.push(seg);last=i;continue}
  const m=LHS.exec(s.slice(i));if(!m)continue;const accent=/^\\(dd?ot|hat|bar|tilde|vec)/.test(m[0]);
  if(!(closeOk()||accent&&/[\w}]/.test(prev)))continue;
  if(/\\(left|right|frac|sqrt|int|sum|log|ln|sin|cos|tan|exp|mathrm|text)$/.test(seg))continue;
  if(/^\\(?:omega|alpha|beta|gamma|delta|theta|lambda|mu|sigma|tau|phi|psi|zeta|eta|rho|nu|kappa)/.test(m[0])&&/[0-9]$/.test(seg)&&/\\(times|cdot)\s*[0-9.]*$/.test(seg))continue;
  parts.push(seg);last=i}
 if(!parts.length)return null;parts.push(s.slice(last));return '\\begin{gathered}'+parts.map(p=>p.trim()).join('\\\\ ')+'\\end{gathered}'}
if(import.meta.url==='file://'+process.argv[1]){let total=0;
 for(const code of list){const dir=new URL(code+'/notes/',courses);
  for(const f of readdirSync(dir).filter(f=>/^ch\d+\.mjs$/.test(f)).sort()){const file=new URL(f,dir);const src=readFileSync(file,'utf8');const i=src.indexOf('export default ');const d=JSON.parse(src.slice(i+15).trim().replace(/;$/,''));let n=0;
   d.blocks.forEach((b,bi)=>{if(b.kind!=='math'||b.artifact)return;const r=split(b.value);if(!r)return;if(args.includes('--show'))console.log(code,f,bi,'\n  - '+b.value+'\n  + '+r);b.originalValue??=b.value;b.value=r;b.fusedSplit=true;n++});
   if(n){total+=n;if(!args.includes('--check'))writeFileSync(file,src.slice(0,i)+'export default '+JSON.stringify(d)+';\n')}}}
 console.log('fused equations split:',total)}
