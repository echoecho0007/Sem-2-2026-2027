// AML2080 Chapter 14: the source fused a result, a label and a check into one math line
// ("...\approx-17,881.4\ WEnergy balance verified34,265.7-...\approx0").  Split it into
// the result, the label "Energy balance verified" and the check, exactly as written.
import {readFileSync,writeFileSync} from 'node:fs';
const file=new URL('../../../courses/AML2080/notes/ch14.mjs',import.meta.url);
const src=readFileSync(file,'utf8');const at=src.indexOf('export default ');const header=src.slice(0,at);const data=JSON.parse(src.slice(at+15).trim().replace(/;$/,''));
let n=0;const out=[];
for(const b of data.blocks){const v=b.value??'';const m=typeof v==='string'&&v.match(/^([\s\S]*?\\ W)Energy balance verified([\s\S]*)$/);
 if(m&&(b.kind==='math'||b.kind==='text')){n++;out.push({kind:'math',value:m[1].trim(),sourceLine:b.sourceLine,originalValue:v,restored:true},{kind:'text',value:'Energy balance verified:',sourceLine:b.sourceLine,restored:true},{kind:'math',value:m[2].trim(),sourceLine:b.sourceLine,restored:true});continue}
 out.push(b)}
// keep section start indices aligned with the inserted blocks
if(n&&data.sections){const idx=data.blocks.findIndex(b=>/Energy balance verified/.test(b.value??''));for(const s of data.sections)if(s.start>idx)s.start+=2}
data.blocks=out;writeFileSync(file,header+'export default '+JSON.stringify(data)+';\n');console.log('AML2080 ch14 fused-expression splits:',n);
