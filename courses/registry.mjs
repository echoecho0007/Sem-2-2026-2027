import c0 from './AML2050/index.mjs';
import c1 from './AML2060/index.mjs';
import c2 from './AML2070/index.mjs';
import c3 from './AML2080/index.mjs';
import c4 from './AMP2090/index.mjs';
import c5 from './ELL1000/index.mjs';
import c6,{lessons as pylLessons} from './PYL1002/index.mjs';
// Imported chapter-wise Notes (source_txt transcripts) replace the Notes of these courses only.
// Formula sheets, short notes, practice and tutorials remain on the existing course data.
import n0 from './AML2050/notes/manifest.mjs';
import n1 from './AML2060/notes/manifest.mjs';
import n2 from './AML2070/notes/manifest.mjs';
import n3 from './AML2080/notes/manifest.mjs';
import {purifyChat,purifyManifest,purifyLegacy} from './purify.mjs';
// Every Notes chapter passes through the purification layer (courses/purify.mjs): standalone practice sets,
// answer keys and self-assessment are removed from Notes, AI-conversation / generation artefacts are hidden. Source files stay untouched.
const attach=(course,manifest,load)=>{const pm=purifyManifest(manifest,course.code);course.notes={manifest:{...pm,chapters:[...pm.chapters]},load:f=>load(f).then(m=>({default:purifyChat(m.default,course.code)}))};return course};
attach(c0,n0,f=>import('./AML2050/notes/'+f));
attach(c1,n1,f=>import('./AML2060/notes/'+f));
attach(c2,n2,f=>import('./AML2070/notes/'+f));
attach(c3,n3,f=>import('./AML2080/notes/'+f));
// The AML2080 transcript contains no Chapter 4 (fins) text, only a preview; retain the existing
// Notes chapter for that module so the course keeps its complete coverage.
{const legacy=c3.chapters.findIndex(c=>c.id==='aml2080-generation');
 if(legacy>=0&&!c3.notes.manifest.chapters.some(c=>c.number===4)){const lc=c3.chapters[legacy];const secs=(c3.sections?.[legacy]??[]).map(([,t],j)=>({id:'aml2080-notes-ch04-s'+String(j+1).padStart(2,'0'),title:t}));
  const at=c3.notes.manifest.chapters.findIndex(c=>c.number>4);
  c3.notes.manifest.chapters.splice(at<0?c3.notes.manifest.chapters.length:at,0,{id:'aml2080-notes-ch04',number:4,legacyIndex:legacy,title:lc.title+' (retained from previous Notes)',description:(Array.isArray(lc.shortNotes)?lc.shortNotes.join(' '):String(lc.shortNotes??'')).split(/(\.)\s/).slice(0,4).reduce((text,part,j)=>text+(j===2?' ':'')+part,'').slice(0,210),concepts:secs.map(s=>s.title).slice(0,6),sections:secs,stats:{retained:true}});}}
for(const c of [c5,c6])c.chapters.forEach((ch,i)=>{const b=c.sections?.[i]??[[0,ch.title]];const out=purifyLegacy(ch,b,c.code,i+1);
 // Mutate in place so course studios holding the same chapter object (e.g. PYL1002 enhanceReader) see purified blocks.
 const map=out.chapter.purified?.map;Object.assign(ch,out.chapter);if(c.sections)c.sections[i]=out.bounds;
 const lesson=c===c6?pylLessons[i]:null;if(lesson&&map){lesson.sections=out.bounds;lesson.images=lesson.images.filter(x=>map[x.block]!==undefined).map(x=>({...x,block:map[x.block]}))}});
export const courses = [c0,c1,c2,c3,c4,c5,c6];
