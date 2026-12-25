// Dumps every Notes chapter section with block counts and leading text, for auditing.
import {courses} from '../../courses/registry.mjs';
for(const c of courses){if(!c.notes)continue;
 for(const ch of c.notes.manifest.chapters){if(!ch.file)continue;const d=(await c.notes.load(ch.file)).default;
  const secs=d.sections;for(let i=0;i<secs.length;i++){const s=secs[i],e=i+1<secs.length?secs[i+1].start:d.blocks.length;const bl=d.blocks.slice(s.start,e);
   const kinds={};bl.forEach(b=>kinds[b.kind]=(kinds[b.kind]||0)+1);
   console.log([c.code,ch.number,i,JSON.stringify(s.title),e-s.start,Object.entries(kinds).map(([k,v])=>k[0]+v).join(''),bl.filter(b=>b.kind==='text'||b.kind==='heading').slice(0,2).map(b=>String(b.value).slice(0,70)).join(' || ')].join('\t'))}}}
