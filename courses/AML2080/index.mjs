import {metadata,syllabus} from './syllabus.mjs';
import {foundation,practiceMeta} from './learning/foundations.mjs';
import {visualizations,artifactSpecs} from './visualizations.mjs';
const chapters=[foundation];
export default {
 ...metadata,syllabus,chapters,
 sections:chapters.map(c=>c.sections),
 modules:[{title:'Heat-transfer foundations',start:0,end:chapters.length}],
 practiceQuestions:chapters.flatMap(c=>c.practice),
 practiceMeta:[practiceMeta],
 revisionGuides:chapters.map(c=>c.revisionGuide),
 visualizations,academicArtifactSpecs:artifactSpecs,
 contentStatus:'Chapter 1 authored draft; chapters 2–19 planned; independent review and platform QA pending.'
};
