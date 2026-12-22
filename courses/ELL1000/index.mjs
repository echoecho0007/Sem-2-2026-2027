import metadata from './metadata.mjs';
import syllabus from './syllabus.mjs';
import ch01 from './learning/ch01.mjs';
import ch02 from './learning/ch02.mjs';
import ch03 from './learning/ch03.mjs';
import ch04 from './learning/ch04.mjs';
import {visualizations,additionalModels,firstLabSection,additionalLabs} from './models.mjs';
import {foundationRevision} from './revision.mjs';
const chapters=[ch01,ch02,ch03,ch04];
// Preserve the original chapter 1 block and question identities for existing progress.
export default {...metadata,syllabus,chapters,sections:chapters.map(c=>c.sections),exercises:chapters.map(c=>c.practice),practiceQuestions:chapters.flatMap(c=>c.practice),revisionGuides:[foundationRevision.slice(0,1),foundationRevision.slice(1,3),foundationRevision.slice(3),[ch04.shortNotes]],revisionGroups:[{id:"ell1000-revision-01",chapterIds:chapters.slice(0,3).map(c=>c.id),notes:foundationRevision}],modules:[{title:'Circuit foundations',start:0,end:3},{title:'AC circuits and fields',start:3,end:4}],visualizations,additionalModels,firstLabSection,additionalLabs,contentStatus:'Chapters 1–4 authored drafts; Chapters 5–11 planned; independent academic and UI review pending; not release-ready'};
