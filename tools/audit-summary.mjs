import {readFileSync} from 'node:fs';const d=JSON.parse(readFileSync(process.argv[2]));
const k={},ex={};for(const c of d.components)for(const x of new Set(c.defects.map(s=>s.split(':')[0]))){const key=c.course+' '+x;k[key]=(k[key]||0)+1;(ex[x]??=[]).push(c.id+' '+c.kind+' '+c.defects.filter(s=>s.startsWith(x))[0])}
console.log('chapters',d.chapters.length,'failed',d.chapters.filter(c=>c.failed).map(c=>c.id+' '+c.failed.slice(0,100)),'components',d.components.length);
console.log(Object.entries(k).sort().map(e=>e.join('=')).join('; '));
for(const [x,l] of Object.entries(ex))console.log(x,l.length,JSON.stringify(l.filter((_,i)=>i%Math.ceil(l.length/5)==0).slice(0,5)));
const L=d.chapters.flatMap(c=>(c.leaks||[]).map(l=>({id:c.id,...l})));console.log('leaks',L.length);for(const l of L.filter((_,i)=>i%Math.ceil(L.length/25||1)==0))console.log(' ',l.id,l.kind,l.text.slice(0,110));
console.log('mathErrors',d.chapters.flatMap(c=>c.mathErrors||[]).length,'overflow',d.chapters.filter(c=>c.overflow).map(c=>c.id),'errors',d.chapters.flatMap(c=>c.errors||[]).slice(0,5));