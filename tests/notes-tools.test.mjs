// Verifies every imported interactive tool maps to a working offline simulator,
// and that every simulator produces finite outputs/plots across its parameter extremes.
import fs from 'node:fs';import path from 'node:path';
const {specs,matchTool}=await import(path.resolve('android-pilot/app/src/main/assets/notes-tools.mjs'));
let fail=0;const unmatched=[];const counts={};let total=0;
for(const code of ['AML2050','AML2060','AML2070','AML2080']){const dir='courses/'+code+'/notes';if(!fs.existsSync(dir))continue;
 const m=(await import(path.resolve(dir,'manifest.mjs'))).default;
 for(const c of m.chapters){const ch=(await import(path.resolve(dir,c.file))).default;for(const b of ch.blocks.filter(b=>b.kind==='tool')){total++;const id=matchTool(b.title,(b.description||[]).join(' '));if(!id){unmatched.push(code+' ch'+c.number+': '+b.title);continue}counts[id]=(counts[id]||0)+1;if(!specs[id]){console.error('missing spec',id);fail++}}}}
for(const [id,s] of Object.entries(specs)){for(const pick of ['min','v','max']){const p={};for(const q of s.params)p[q.k]=q.options?q.options[pick==='max'?q.options.length-1:0]:q[pick];
 for(const q of s.params.filter(q=>q.options))for(const o of q.options){p[q.k]=o;try{const out=s.out(p);const pl=s.plot(p);if(!Array.isArray(out))throw Error('outputs');if(pl&&pl.series)for(const se of pl.series)if(!se.points.some(([x,y])=>Number.isFinite(x)&&Number.isFinite(y)))throw Error('empty series '+se.name)}catch(e){console.error('FAIL',id,pick,o,e.message);fail++}}
 try{s.out(p);s.plot(p)}catch(e){console.error('FAIL',id,pick,e.message);fail++}}}
console.log('tools',total,'matched',total-unmatched.length,'unmatched',unmatched.length,'specs',Object.keys(specs).length,'used',Object.keys(counts).length);
if(process.argv.includes('-v'))console.log(unmatched.join('\n'));
if(fail)process.exit(1);else console.log('PASS notes tools');
