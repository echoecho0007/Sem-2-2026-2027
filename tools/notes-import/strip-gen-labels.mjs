// Strips generation labels ("Interactive tool description:", "Visual description:" ...) and citation tokens from visible notes text.
import fs from 'node:fs';
const lab=/^(Interactive tool description|Description of the interactive tool|Visual description|Description of the (?:images?|diagrams?|figures?)|Image description)\s*:\s*/i;
const cite=/\s*(?:\uE200)?file?cite(?:\uE202)?turn\d+file\d+(?:\uE201)?/gi;
const clean=s=>typeof s==='string'?s.replace(lab,'').replace(cite,''):s;let n=0;
for(const c of ['AML2050','AML2060','AML2070','AML2080']){const dir='courses/'+c+'/notes/';for(const f of fs.readdirSync(dir).filter(f=>/^ch\d+\.mjs$/.test(f))){
const src=fs.readFileSync(dir+f,'utf8');const i=src.indexOf('export default ');const d=JSON.parse(src.slice(i+15).trim().replace(/;$/,''));let ch=0;
for(const b of d.blocks){if(typeof b.value==='string'){const v=clean(b.value);if(v!==b.value){b.originalValue??=b.value;b.value=v;ch++}}
 for(const k of ['description','intro'])if(Array.isArray(b[k])){const nv=b[k].map(clean);if(JSON.stringify(nv)!==JSON.stringify(b[k])){b.originalDescription??=[...(b.description??[])];b[k]=nv;ch++}}}
if(ch){fs.writeFileSync(dir+f,src.slice(0,i)+'export default '+JSON.stringify(d)+';\n');n+=ch}}}console.log('stripped',n);