// Reports visible AI/tool-generation filler in notes (instructions, citation tokens, conversational phrases).
import fs from 'node:fs';
const pats=[/file?cite|turn\d+file\d+|\uE200|\uE201/i,/uploaded (course plan|file|document)|\byour course plan\b/i,/\b(would you like|let me know|I can (also|help)|I'll|I will)\b/i,/^(Interactive tool description|Description of the interactive tool|Visual description|Description of the (?:images?|diagrams?|figures?)|Image description)\s*:/i,/reference-image search|illustration should show|should be drawn|image (?:search|prompt)/i,/^(Here is|Below is|Sure|Certainly)\b/i];
let tot=0;const out=[];
for(const c of ['AML2050','AML2060','AML2070','AML2080','ELL1000','PYL1002']){const dir='courses/'+c+'/notes/';if(!fs.existsSync(dir))continue;for(const f of fs.readdirSync(dir).filter(f=>/^ch\d+\.mjs$/.test(f)).sort()){
const src=fs.readFileSync(dir+f,'utf8');const d=JSON.parse(src.slice(src.indexOf('export default ')+15).trim().replace(/;$/,''));
const chk=(s,i,w)=>{if(typeof s!=='string')return;for(const p of pats)if(p.test(s)){tot++;out.push([c,f,i,w,s.slice(0,110)].join(' | '));break}};
d.blocks.forEach((b,i)=>{if(b.artifact)return;chk(b.value,i,b.kind);(b.description||[]).forEach(x=>chk(x,i,'tool-desc'));(b.intro||[]).forEach(x=>chk(x,i,'tool-intro'))})}}
console.log(out.join('\n'));console.log('total',tot);if(process.argv.includes('--strict')&&tot)process.exit(1);