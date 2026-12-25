// Hides exposed AI build instructions ("Interactive tool recreation description: Create ... Provide a slider ...")
// that follow an already-rebuilt interactive tool. Instructions without a nearby tool (practice-card build notes) are hidden too and listed. Bare UI
// labels from widget snapshots ("Reveal answer", "Reset progress") are hidden as well.
// Usage: node tools/notes-import/hide-instructions.mjs [COURSE ...] [--check]
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
const courses=new URL('../../courses/',import.meta.url);const args=process.argv.slice(2);
const list=args.filter(a=>!a.startsWith('--')).length?args.filter(a=>!a.startsWith('--')):['AML2050','AML2060','AML2070','AML2080'];
export const INSTR=/^\s*(Interactive tool recreation description|Tool recreation description|Recreation description|Implementation note|Developer note)\s*:/i;
export const UI=/^(Reveal (answer|solution|all( answers)?)|Hide (all|answer|solution)|Show (answer|solution)|Reset( progress)?|Restart( heating)?|Restore textbook example|Check answers?|Submit)$/i;
let hidden=0,orphan=[];
for(const code of list){const dir=new URL(code+'/notes/',courses);
 for(const f of readdirSync(dir).filter(f=>/^ch\d+\.mjs$/.test(f)).sort()){const file=new URL(f,dir);const src=readFileSync(file,'utf8');const i=src.indexOf('export default ');const d=JSON.parse(src.slice(i+15).trim().replace(/;$/,''));let n=0;
  d.blocks.forEach((b,bi)=>{if(b.artifact||b.kind!=='text'||!INSTR.test(b.value||''))return;
   const near=d.blocks.slice(Math.max(0,bi-25),bi).some(x=>x.kind==='tool');
   b.artifact='tool-build-instruction';n++;if(!near)orphan.push(code+' '+f+':'+bi)});
  d.blocks.forEach(b=>{if(!b.artifact&&b.kind==='text'&&UI.test((b.value||'').trim())){b.artifact='ui-label';n++}});
  if(n){hidden+=n;if(!args.includes('--check'))writeFileSync(file,src.slice(0,i)+'export default '+JSON.stringify(d)+';\n')}}}
console.log('instructions hidden:',hidden,'orphans:',orphan.length,orphan.join(' '));
