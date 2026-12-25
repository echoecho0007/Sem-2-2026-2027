// Repairs content hierarchy in imported chat-v2 Notes: numeric answers / widget read-outs
// (e.g. "5 rad/s", "±0.20 A", "1000 W") imported as headings become ordinary inline values,
// and sections whose title is such a value are merged into the preceding section.
// Section ids of the surviving sections are preserved, so saved progress/bookmarks remain valid.
// Idempotent. Usage: node tools/notes-import/fix-hierarchy.mjs [COURSE ...] [--check]
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
const courses=new URL('../../courses/',import.meta.url);
const args=process.argv.slice(2),check=args.includes('--check');
const list=args.filter(a=>!a.startsWith('--')).length?args.filter(a=>!a.startsWith('--')):['AML2050','AML2060','AML2070','AML2080'];
export const isValueHeading=v=>{const s=String(v??'').replace(/\\[()]/g,'').trim();if(!s)return true;
 if(s.length<=2&&!/^[IVX]+$/.test(s)||s==='I')return true; // dimension symbols such as 'Θ', 'L', 'I' imported as headings
 if(/^\d+(\.\d+)*\.?\s+[A-Z][A-Za-z]{2,}/.test(s)&&!/^[\d.]+\s+(Hz|Pa|kPa|MPa|Ns|Nm)$/.test(s))return false; // numbered heading: 5.6 Hysteresis
 if(/^[±+\-−–~≈]?\s*\(?[\d.,]+\)?\s*(×\s*10\S*)?\s*(%|°\s*[CF]?|[A-Za-zΩμ°/·²³⁻¹^\-()]{1,10}(\s*[A-Za-zΩμ°/·²³⁻¹^\-]{1,5})?)?$/.test(s))return true; // 5 rad/s, ±0.20 A, 12.57 s
 if(/^\d+\s*\/\s*\d+(\s+\w+)?$/.test(s))return true; // 0 / 4 correct
 if(/^[A-Za-z]\s*[=≈]\s*[-−]?[\d.]+/.test(s)&&s.length<24)return true; // x = 0.82 m
 return false};
const parse=f=>{const src=readFileSync(f,'utf8');const at=src.indexOf('export default ');return [src.slice(0,at),JSON.parse(src.slice(at+15).trim().replace(/;$/,''))]};
let total=0;
for(const code of list){const dir=new URL(code+'/notes/',courses);const mf=new URL('manifest.mjs',dir);const [mh,man]=parse(mf);let mchg=false;
 for(const f of readdirSync(dir).filter(f=>/^ch\d+\.mjs$/.test(f))){const file=new URL(f,dir);const [h,d]=parse(file);let n=0;
  for(const b of d.blocks)if(b.kind==='heading'&&isValueHeading(b.value)){if(args.includes('--list'))console.log('  '+b.value);b.kind='text';b.demotedHeading=true;n++}
  const before=d.sections.length;d.sections=d.sections.filter((s,i)=>i===0||!isValueHeading(s.title));n+=before-d.sections.length;
  if(n){total+=n;console.log(code,f,n);if(!check)writeFileSync(file,h+'export default '+JSON.stringify(d)+';\n')}
  const mc=man.chapters.find(c=>c.id===d.id);if(mc&&Array.isArray(mc.sections)){const ids=new Set(d.sections.map(s=>s.id));const l=mc.sections.length;mc.sections=mc.sections.filter(s=>!s.id||ids.has(s.id));if(mc.sections.length!==l)mchg=true}}
 if(mchg&&!check)writeFileSync(mf,mh+'export default '+JSON.stringify(man,null,1)+';\n')}
console.log('hierarchy fixes:',total);if(check&&total)process.exit(1);
