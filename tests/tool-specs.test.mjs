// Every simulator must yield finite outputs and graphics at default, minimum and maximum settings,
// and every imported tool block must resolve to the widget its description specifies.
import assert from 'node:assert/strict';
import {specs} from '../android-pilot/app/src/main/assets/notes-tools.mjs';
import {extraSpecs,titleOverrides} from '../android-pilot/app/src/main/assets/notes-tools-extra.mjs';
import {toolBlocks} from '../tools/tool-mapping.mjs';
let checks=0;const bad=[];
const stub=()=>({setAttribute(){},append(){},childNodes:[]});
globalThis.document??={createElementNS:stub,createTextNode:()=>({})};
const {pen}=await import('../android-pilot/app/src/main/assets/svg-pen.mjs');
for(const [id,spec] of Object.entries(specs)){
 for(const pick of [q=>q.v,q=>q.options?q.options[0]:q.min,q=>q.options?q.options.at(-1):q.max]){
  const p={};for(const q of spec.params)p[q.k]=pick(q);
  try{
   for(const [k,v] of spec.out(p)){checks++;if(/\b(NaN|Infinity|undefined)\b/.test(String(v)))bad.push(id+' output '+k+'='+v)}
   const plots=spec.draw||spec.textOnly?[]:[spec.plot(p),...(spec.extraPlots?.(p)??[])];
   for(const plot of plots)for(const s of plot?.series??[]){checks++;if(extraSpecs[id]&&(!s.points.length||!s.points.every(q=>q.every(Number.isFinite))))bad.push(id+' non-finite series '+s.name)}
   if(spec.draw){const svg=stub(),seen=[];svg.append=n=>seen.push(n);globalThis.document.createElementNS=()=>{const n=stub();n.setAttribute=(k,v)=>{if(/NaN|Infinity|undefined/.test(String(v)))bad.push(id+' draws '+k+'='+v)};return n};spec.draw(spec.ownPen?svg:pen(svg),p);checks++;if(seen.length<4)bad.push(id+' draws almost nothing')}
  }catch(e){bad.push(id+' threw '+e.message)}
 }
}
const {revisionModels}=await import('../android-pilot/app/src/main/assets/revision-models.mjs');
for(const [id,spec] of Object.entries(revisionModels)){const p={};for(const q of spec.params)p[q.k]=q.v;
 for(const [k,v] of spec.out(p)){checks++;if(/\\b(NaN|Infinity)\\b/.test(v))bad.push(id+' output '+k)}
 if(spec.draw){const svg=stub();let count=0;svg.append=()=>count++;globalThis.document.createElementNS=()=>stub();spec.draw(svg,p);checks++;if(count<4)bad.push(id+' draws almost nothing')}}
const blocks=await toolBlocks();
for(const [title,id] of Object.entries(titleOverrides)){assert.ok(specs[id],'override target '+id)}
for(const b of blocks){checks++;const want=titleOverrides[b.block.title.trim().toLowerCase().replace(/^\d+(?:\.\d+)*\.?\s*/,'')];if(want&&!b.block.toolId?.startsWith('rev')&&b.id!==want)bad.push('mapping '+b.title)}
for(const id of Object.keys(extraSpecs)){checks++;if(!blocks.some(b=>b.id===id))bad.push(id+' is not used by any tool block')}
assert.deepEqual([...new Set(bad)],[]);
const output=(id,overrides)=>Object.fromEntries(specs[id].out({
 ...Object.fromEntries(specs[id].params.map(p=>[p.k,p.v])),...overrides
}));
assert.equal(output('micrometer',{whole:12,half:'Visible',division:28,zero:.02})['Corrected reading'],'12.76 mm');
assert.equal(output('jointKinematics',{A:40,fr:.5,t:0})['Angular velocity'],'125.66 °/s');
assert.equal(output('jointPower',{M:40,w:-1.5})['Power P = Mω'],'-60 W');
assert.equal(output('markerAngle',{orientation:20,flexion:45})['Internal joint angle'],'135°');
assert.equal(output('muscleGeometry',{a:3,b:4,theta:90})['Muscle length ℓ'],'5 cm');
assert.equal(output('muscleGeometry',{a:3,b:4,theta:90})['Moment arm |dℓ/dθ|'],'2.4 cm');
console.log('PASS tool specs:',Object.keys(specs).length,'specs,',blocks.length,'tool blocks,',checks,'checks');
