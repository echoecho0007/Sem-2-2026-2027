// Comprehensive missing-visual detector: every intended illustration must have a rendered visual.
// A visual is "rendered" if the block carries a fig spec, is a diagram/tool, or a following block within
// the same figure group (next 2 blocks) does. Recognises figure titles, visual/image descriptions,
// "Vector illustration", "Figure", "Diagram", "Schematic", "Graph", "Conceptual diagram:" captions.
// Usage: node tools/notes-import/scan-missing-visuals.mjs [COURSE ...] [--json out] [--strict]
import {readdirSync,readFileSync,writeFileSync} from 'node:fs';
const courses=new URL('../../courses/',import.meta.url);
const args=process.argv.slice(2);const list=args.filter(a=>!a.startsWith('--')&&!a.endsWith('.json'));
const codes=list.length?list:['AML2050','AML2060','AML2070','AML2080'];
const CUE=/^((vector|conceptual|schematic) (diagram|illustration|sketch|schematic)|vector illustration|illustration|figure|fig\.|diagram|schematic|graph|plot|conceptual (diagram|illustration)|visual( description| explanation)?|image( description)?|sketch)\b[^.]{0,8}[\d:—–-]/i;
const CUE3=/^(vector[\s-]|visual (convolution|comparison|summary)|schematic (comparison|based|concept|rectangular)|conceptual reference)|^[^.]{0,60}\b(diagram|graph|schematic|illustration)\s*$/i;
const CUE2=/^(conceptual diagram|visual description|image description|schematic|diagram description|description of the (illustration|image|diagram|figure))\s*:/i;
const rendered=b=>b&&(b.fig||b.kind==='diagram'||b.kind==='tool'||(b.kind==='visual'&&b.fig));
export function scan(code){const out=[];const dir=new URL(code+'/notes/',courses);
 for(const f of readdirSync(dir).filter(f=>/^ch\d+\.mjs$/.test(f)).sort()){const src=readFileSync(new URL(f,dir),'utf8');const d=JSON.parse(src.slice(src.indexOf('export default ')+15).trim().replace(/;$/,''));
  d.blocks.forEach((b,i)=>{if(b.artifact)return;const v=typeof b.value==='string'?b.value.trim():'';let intended=false;
   if(b.kind==='visual'||b.kind==='figure-title')intended=true;
   else if((b.kind==='heading'||b.kind==='text')&&(CUE.test(v)||CUE2.test(v)||CUE3.test(v))&&v.length<400)intended=true;
   if(!intended||/^detailed explanation of the diagram/i.test(v))return;
   // a caption directly after a figure title belongs to the same figure
   const prev=d.blocks[i-1];if(prev&&(prev.kind==='figure-title'||(prev.kind==='visual'))&&b.kind!=='figure-title'&&b.kind!=='visual')return;
   const ok=rendered(b)||rendered(d.blocks[i+1])||(d.blocks[i+1]?.kind!=='figure-title'&&rendered(d.blocks[i+2]));
   if(!ok)out.push({chapter:+f.slice(2,4),block:i,kind:b.kind,value:v.slice(0,160),next:String(d.blocks[i+1]?.value??'').slice(0,220)})})}
 return out}
const all={};let n=0;for(const c of codes){all[c]=scan(c);n+=all[c].length;console.log(c,'missing visuals:',all[c].length)}
const j=args.indexOf('--json');if(j>=0)writeFileSync(args[j+1],JSON.stringify(all,null,1));
if(args.includes('--strict')&&n)process.exit(1);
