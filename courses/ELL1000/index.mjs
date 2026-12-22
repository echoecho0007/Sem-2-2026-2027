import metadata from './metadata.mjs';
import syllabus from './syllabus.mjs';
import ch01 from './learning/ch01.mjs';
import ch02 from './learning/ch02.mjs';
import ch03 from './learning/ch03.mjs';
import {visualizations,additionalModels} from './models.mjs';
import {foundationRevision} from './revision.mjs';
const chapters=[ch01,ch02,ch03];
// Preserve the original chapter 1 block and question identities for existing progress.
export default {...metadata,syllabus,chapters,sections:chapters.map(c=>c.sections),exercises:chapters.map(c=>c.practice),practiceQuestions:chapters.flatMap(c=>c.practice),revisionGuides:[foundationRevision],modules:[{title:'Circuit foundations',start:0,end:3}],visualizations,additionalModels,contentStatus:'Chapters 1–3 authored drafts; Chapters 4–11 planned; independent academic and UI review pending; not release-ready'};
