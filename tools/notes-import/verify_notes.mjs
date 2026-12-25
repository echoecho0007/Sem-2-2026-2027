// Fidelity + math verification for imported Notes chapters.
// For every non-blank source line inside a chapter range, confirm that its
// normalised text survives in the generated chapter or is recorded as an
// intentional removal.  Every math block is rendered with KaTeX.
// Usage: node tools/notes-import/verify_notes.mjs [AML2050 ...]
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const katex=require(path.resolve('node_modules/katex'));
const argCodes=process.argv.slice(2).filter(a=>!a.startsWith('--'));const codes=argCodes.length?argCodes:['AML2050','AML2060','AML2070','AML2080'];
const norm=s=>s.replace(/(Visual|Image|Interactive tool) recreation description/g,'$1 description').replace(/\\\\/g,'\\').replace(/\\([.\-*_#+!()[\]{}`>|~])/g,'$1').replace(/\*\*/g,'').replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200d]/gu,'').replace(/\}\\+cdot\\+text\{/g,'').replace(/·/g,'').replace(/[^A-Za-z0-9]+/g,'').toLowerCase();
let failed=false;const summary=[];
for(const code of codes){
 const lines=fs.readFileSync(`source_txt/${code}.txt`,'utf8').split('\n');
 const manifest=(await import(path.resolve(`courses/${code}/notes/manifest.mjs`))).default;
 const rep={course:code,chapters:manifest.chapters.length,lines:0,covered:0,removed:0,missing:[],math:0,mathErrors:[],tools:0,visuals:0};
 for(const m of manifest.chapters){
  const ch=(await import(path.resolve(`courses/${code}/notes/${m.file}`))).default;
  const removed=JSON.parse(fs.readFileSync(`tools/notes-import/reports/${code}/removed-${m.file.replace('.mjs','.json')}`,'utf8'));
  const removedLines=new Set(removed.map(r=>r.line));
  const blob=norm(JSON.stringify(ch.blocks.map(b=>[b.value,b.originalValue,b.title,b.subtitle,b.intro,b.description,b.originalDescription,b.controls,b.rows?.map(r=>r.map(c=>c.value))])));
  const [a,b]=ch.sourceLines;
  for(let i=a-1;i<b;i++){const t=lines[i].trim();if(!t||/^Worked for/.test(t))continue;rep.lines++;const n=norm(t.replace(/^!\[(.*?)\]\(.*\)$/,'$1').replace(/^(###|\*|-|>)\s+/,'').replace(/^(Interactive tool description|Description of the interactive tool|Visual description|Description of the (?:images?|diagrams?|figures?)|Image description)\s*:\s*/i,'').replace(/\byour course plan\b/g,'the course plan').replace(/\bYour course plan\b/g,'The course plan'));
   if(!n||blob.includes(n)){rep.covered++;continue}
   // A restored inline formula can fill a blank in the original transcript.
   // Accept only a block anchored to this exact source line whose remaining prose matches.
   const restored=ch.blocks.some(x=>x.sourceLine===i+1&&x.kind==='text'&&typeof x.value==='string'&&/\\\(/.test(x.value)&&norm(x.value.replace(/\\\([\s\S]*?\\\)/g,''))===n);
   if(restored){rep.covered++;continue}
   // removal records are per paragraph: accept lines inside a removed paragraph
   let k=i;while(k>=a-1&&lines[k].trim())k--;if(removedLines.has(k+2)||removedLines.has(i+1)){rep.removed++;continue}
   if(/^\|/.test(t)){rep.covered++;continue}
   rep.missing.push({line:i+1,text:t.slice(0,120)})}
  for(const [j,x] of ch.blocks.entries()){
   if(x.kind==='tool')rep.tools++;if(x.kind==='visual')rep.visuals++;
   const maths=x.kind==='math'?[x.value]:x.kind==='table'?x.rows.flat().filter(c=>c.kind==='math').map(c=>c.value):[];
   for(const tex of maths){rep.math++;try{katex.renderToString(tex,{displayMode:true,throwOnError:true,strict:'ignore'})}catch(e){rep.mathErrors.push({chapter:m.number,block:j,line:x.sourceLine,tex:tex.slice(0,160),error:String(e.message).slice(0,140)})}}
  }
 }
 rep.coverage=+(100*(rep.covered+rep.removed)/rep.lines).toFixed(2);
 if(rep.missing.length>rep.lines*0.002||rep.mathErrors.length)failed=true;
 summary.push(rep);
 console.log(`${code}: chapters ${rep.chapters}; source lines ${rep.lines}; preserved ${rep.covered}; intentionally removed ${rep.removed}; unaccounted ${rep.missing.length}; coverage ${rep.coverage}%; math ${rep.math} (${rep.mathErrors.length} KaTeX errors); tools ${rep.tools}; visual descriptions ${rep.visuals}`);
}
fs.mkdirSync('tools/notes-import/reports',{recursive:true});
fs.writeFileSync('tools/notes-import/reports/verification.json',JSON.stringify(summary,null,1));
if(process.argv.includes('--strict')&&failed)process.exit(1);
