import metadata from './metadata.mjs';
import syllabus from './syllabus.mjs';
import ch01 from './learning/ch01.mjs';
import ch02 from './learning/ch02.mjs';
import ch03 from './learning/ch03.mjs';
import ch04 from './learning/ch04.mjs';
import {visualizations,additionalModels,firstLabSection,additionalLabs} from './models.mjs';
import {foundationRevision} from './revision.mjs';
import {buildChapters,mountArtifact,revisionRecaps,transcripts} from './studio/course.mjs';
const legacy=[ch01,ch02,ch03,ch04];
const chapters=buildChapters(syllabus,legacy);
const find=(i,n)=>transcripts[i].sections.findIndex(s=>s.number===String(n));
// Keep the original numerical models, formulas and question IDs; reattach legacy explorers to the new topics.
const primaries=[find(0,5),find(1,5),find(2,9),find(3,1)];
const extras=[[],[{...additionalLabs[1][0],section:find(1,12)}],[{...additionalLabs[2][0],section:find(2,13)}],[{...additionalLabs[3][0],section:find(3,21)},{...additionalLabs[3][1],section:find(3,15)}]];
export default {...metadata,syllabus:syllabus.map(s=>({...s,status:'transcript-integrated-reconstructed-review-pending'})),chapters,sections:chapters.map(c=>c.sections),exercises:chapters.map(c=>c.practice),practiceQuestions:chapters.flatMap(c=>c.practice),revisionGuides:revisionRecaps.map((r,i)=>[r,...(i<3?foundationRevision.slice(i,i+1):[])]),revisionGroups:[0,3,6,9].map((start,i)=>({id:'ell1000-revision-0'+(i+1),chapterIds:chapters.slice(start,start+3).map(c=>c.id),notes:revisionRecaps.slice(start,start+3)})),modules:[{title:'Circuit foundations',start:0,end:3},{title:'AC circuits and electromagnetism',start:3,end:6},{title:'Transformers and machines',start:6,end:8},{title:'Electronics and measurement',start:8,end:11}],visualizations,additionalModels,firstLabSection:primaries,additionalLabs:extras,mountArtifact,contentStatus:'11 copied teaching chapters integrated into Learning Studio with original offline reconstructions; not independently academically certified.'};
