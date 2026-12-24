// Inventory of every imported tool and visual description, for the reconstruction audit.
// Writes tools/notes-import/reports/visuals-tools-audit.json and prints a summary.
import {writeFileSync} from 'node:fs';
import {courses} from '../../courses/registry.mjs';
import {matchTool,specs} from '../../android-pilot/app/src/main/assets/notes-tools.mjs';
import {diagrams} from '../../android-pilot/app/src/main/assets/notes-diagrams.mjs';
const out={tools:[],visuals:[],summary:{}};
for(const c of courses){if(!c.notes)continue;const s={tools:0,toolsExplicit:0,toolsKeyword:0,toolsUnmatched:0,visualDescriptions:0,diagramsReconstructed:0,illustrationsNotBundled:0};
 for(const ch of c.notes.manifest.chapters){if(!ch.file)continue;const d=(await c.notes.load(ch.file)).default;
  for(const [i,b] of d.blocks.entries()){
   if(b.kind==='tool'){s.tools++;const id=b.toolId&&specs[b.toolId]?b.toolId:matchTool(b.title,(b.description||[]).join(' '));const how=b.toolId?'explicit (faithful spec)':id?'keyword match (closest equivalent, needs review)':'unmatched';if(b.toolId)s.toolsExplicit++;else if(id)s.toolsKeyword++;else s.toolsUnmatched++;out.tools.push({course:c.code,chapter:ch.number,block:i,line:b.sourceLine,title:b.title,spec:id,specTitle:id?specs[id].title:null,status:how})}
   if(b.kind==='visual'){s.visualDescriptions++;out.visuals.push({course:c.code,chapter:ch.number,block:i,line:b.sourceLine,status:'description only — not reconstructed',text:String(b.value).slice(0,200)})}
   if(b.kind==='diagram'&&diagrams[b.diagram]){s.diagramsReconstructed++;out.visuals.push({course:c.code,chapter:ch.number,block:i,line:b.sourceLine,status:'reconstructed SVG ('+b.diagram+')',text:b.value})}
   if(b.kind==='image-ref'){s.illustrationsNotBundled++}
  }}
 out.summary[c.code]=s}
writeFileSync(new URL('./reports/visuals-tools-audit.json',import.meta.url),JSON.stringify(out,null,1));
console.log(JSON.stringify(out.summary,null,1));
