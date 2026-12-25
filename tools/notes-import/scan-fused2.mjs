// Detects display equations where a second "LHS=" chain was fused onto the previous line (lost line break).
import fs from 'node:fs';let tot=0;
const lhsRe=/(\\?[A-Za-z]+(?:_\{[^{}]*\}|_[A-Za-z0-9])?(?:\^\{?[^{}=]*\}?)?(?:\([^()=]*\))?)\s*=/g;
for(const c of ['AML2050','AML2060','AML2070','AML2080']){const dir='courses/'+c+'/notes/';for(const f of fs.readdirSync(dir).filter(f=>/^ch\d+\.mjs$/.test(f)).sort()){
const src=fs.readFileSync(dir+f,'utf8');const d=JSON.parse(src.slice(src.indexOf('export default ')+15).trim().replace(/;$/,''));
d.blocks.forEach((b,i)=>{if(b.kind!=='math'||b.artifact)return;for(const line of b.value.split(/\\\\/)){if(/\\begin\{(p|b|v)?matrix|cases|array/.test(line))continue;
 const lhs=[...line.matchAll(lhsRe)].map(m=>m[1]);const seen=new Set();let dup=null;for(const l of lhs){if(l.length>1&&seen.has(l)){dup=l;break}seen.add(l)}
 const unitFuse=/\\(?:,|\s)\s*(?:m|kW|W|K|Pa|s|N|J|kg|mm)(?:\^\{?-?\d\}?)?(?:\/[A-Za-z^{}0-9]+)?(?=[A-Z\\][A-Za-z_]*\s*=)/.test(line);
 if(dup||unitFuse){tot++;console.log(c,f,i,(dup?'dup:'+dup:'unit'),'|',line.slice(0,150));break}}})}}console.log('total',tot)