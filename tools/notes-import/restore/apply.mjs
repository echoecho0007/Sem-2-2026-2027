// Generic, auditable content restorations for imported chat-v2 Notes.
// Data: tools/notes-import/restore/<COURSE>/chNN.json
//   text:  { "<exact imported string>": "<restored string, inline math as \\( ... \\)>" }
//          applied to every string field of every block (text, list items, tool descriptions...)
//   cells: { "<blockIndex>": { "sig": "<header cells joined by |>", "set": { "row,col": "<TeX>" | {"text":"..."} } } }
//   tableRows:{ "<blockIndex>": [[cell,...],...] }  body rows for a table whose rows were lost (string = TeX, {text} = prose); header kept
//   mathAt:{ "<blockIndex>": "<TeX>" }  replaces a display equation by index (fused/garbled equations)
//   math:  { "<exact imported TeX>": "<corrected TeX>" }   for fused / erroneous display equations
//   hide:  [ blockIndex, ... ]  import artefacts (e.g. widget snapshot text) not caught by format.mjs
//   at:    { "<blockIndex>": "<restored text>" }   for strings that occur several times with different meanings
//   insert:{ "<blockIndex>": [ {kind:'math'|'text', value} ] }   inserted AFTER that block (indices refer to the imported file)
// Every changed block keeps originalValue and restored:true. Idempotent: re-running is a no-op.
// Usage: node tools/notes-import/restore/apply.mjs [COURSE ...]
import {readFileSync,writeFileSync,readdirSync,existsSync} from 'node:fs';
const stripLab=v=>typeof v==='string'?v.replace(/^(Interactive tool description|Description of the interactive tool|Visual description|Description of the images?|Image description)\s*:\s*/i,''):v;
const here=new URL('./',import.meta.url),courses=new URL('../../../courses/',import.meta.url);
const list=process.argv.slice(2).length?process.argv.slice(2):readdirSync(here,{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name);
let total=0;const problems=[];
for(const code of list){const dir=new URL(code+'/',here);if(!existsSync(dir))continue;
 for(const f of readdirSync(dir).filter(f=>/^ch\d+\.json$/.test(f)).sort()){
  const fix=JSON.parse(readFileSync(new URL(f,dir),'utf8'));const file=new URL(code+'/notes/'+f.replace('.json','.mjs'),courses);
  const src=readFileSync(file,'utf8');const at=src.indexOf('export default ');const header=src.slice(0,at);const data=JSON.parse(src.slice(at+15).trim().replace(/;$/,''));
  let n=0;const used=new Set();
  const fixStr=v=>{if(typeof v==='string'&&fix.text&&Object.hasOwn(fix.text,v.trim())&&fix.text[v.trim()]!==null){used.add(v.trim());return stripLab(fix.text[v.trim()])}if(typeof v!=='string')return v;const t=v.trim();if(fix.text&&Object.hasOwn(fix.text,t)&&fix.text[t]!==null){used.add(t);return fix.text[t]}return v};
  const deep=v=>Array.isArray(v)?v.map(deep):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,['kind','originalValue','sourceLine','id'].includes(k)?x:deep(x)])):fixStr(v);
  for(const [bi,val0] of Object.entries(fix.at??{})){const val=stripLab(val0);const b=data.blocks[bi];if(b&&b.kind!=='math'&&b.kind!=='tool'&&b.value!==val&&!b.restored){b.originalValue=b.value;b.value=val;b.restored=true;n++}}
  for(const [bi,rows] of Object.entries(fix.tableRows??{})){const b=data.blocks[bi];if(b&&b.kind==='table'&&!b.restoredRows){b.originalRows=b.rows;b.rows=[...b.rows.slice(0,1),...rows.map(r=>r.map(c=>typeof c==='string'?{kind:'math',value:c}:{kind:'text',value:c.text}))];b.restoredRows=true;n++}}
  for(const [bi,val] of Object.entries(fix.mathAt??{})){const b=data.blocks[bi];if(b&&b.kind==='math'&&b.value!==val){b.originalValue??=b.value;b.value=val;b.restored=true;n++}}
  for(const b of data.blocks)if(b.kind==='math'&&fix.math&&Object.hasOwn(fix.math,b.value)){b.originalValue=b.value;b.value=fix.math[b.value];b.restored=true;n++}
  data.blocks.forEach((b,i)=>{if(b.kind==='math')return;const before=JSON.stringify(b);const nb=deep(b);if(JSON.stringify(nb)!==before){if(nb.originalValue===undefined&&typeof b.value==='string')nb.originalValue=b.value;nb.restored=true;data.blocks[i]=nb;n++}});
  for(const [bi,val0] of Object.entries(fix.at??{})){const val=stripLab(val0);const b=data.blocks[bi];if(!b||b.kind==='math'){problems.push(code+'/'+f+' at '+bi+' not a text block');continue}
   if(b.kind==='tool'){const d=b.description??=[];if(d.includes(val))continue;const j=d.findIndex(x=>/^(Description of the interactive tool|Interactive tool description)/.test(x));b.originalDescription??=[...d];if(j>=0)d[j]=val;else d.push(val);b.restored=true;n++;continue}if(b.restored&&b.value===val)continue;if(b.originalValue===undefined)b.originalValue=b.value;b.value=val;b.restored=true;n++}
  for(const bi of fix.hide??[]){const b=data.blocks[bi];if(b&&!b.artifact){b.artifact='widget-snapshot';n++}}
  for(const s of data.sections??[]){const t=fixStr(s.title);if(t!==s.title){s.originalTitle=s.title;s.title=t;n++}}
  for(const [bi,spec] of Object.entries(fix.cells??{})){const t=data.blocks[bi];const sig=t?.rows?.[0]?.map(c=>c.originalValue??c.value).join('|');if(!t||t.kind!=='table'||(spec.sig&&sig!==spec.sig)){problems.push(code+'/'+f+' table '+bi+' signature mismatch: '+sig);continue}
   for(const [rc,val] of Object.entries(spec.set)){const [r,c]=rc.split(',').map(Number);const cell=t.rows[r]?.[c];if(!cell){problems.push(code+'/'+f+' cell '+bi+' '+rc+' missing');continue}
    if(cell.restored)continue;const nc=typeof val==='string'?{kind:'math',value:val}:{kind:'text',value:val.text};t.rows[r][c]={...nc,originalValue:cell.value,restored:true};n++}
   if(spec.append&&!t.appended){for(const row of spec.append)t.rows.push(row.map(v=>typeof v==='string'?{kind:'math',value:v,restored:true}:{kind:'text',value:v.text,restored:true}));t.appended=true;n++}t.restored=true}
  const ins=Object.entries(fix.insert??{}).map(([k,v])=>[Number(k),v]).sort((a,b)=>b[0]-a[0]);
  for(const [bi,blocks] of ins){if(data.blocks[bi+1]?.inserted)continue;data.blocks.splice(bi+1,0,...blocks.map(x=>({...x,inserted:true,restored:true,sourceLine:data.blocks[bi].sourceLine})));for(const s of data.sections??[])if(s.start>bi)s.start+=blocks.length;n+=blocks.length}
  for(const k of Object.keys(fix.text??{}))if(fix.text[k]!==null&&!used.has(k)&&!JSON.stringify(data).includes(JSON.stringify(fix.text[k]).slice(1,-1)))problems.push(code+'/'+f+' unused text key: '+k.slice(0,80));
  if(n)writeFileSync(file,header+'export default '+JSON.stringify(data)+';\n');total+=n}}
console.log('restorations applied',total);if(problems.length){console.log(problems.join('\n'));process.exitCode=1}
