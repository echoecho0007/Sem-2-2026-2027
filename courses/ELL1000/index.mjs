import metadata from './metadata.mjs';
import syllabus from './syllabus.mjs';
import ch01 from './learning/ch01.mjs';
import {visualizations} from './models.mjs';
export default {...metadata,syllabus,chapters:[ch01],sections:[ch01.sections],exercises:[ch01.practice],practiceQuestions:ch01.practice,revisionGuides:[[ch01.shortNotes]],modules:[{title:'Circuit foundations',start:0,end:1}],visualizations,contentStatus:'Initial Chapter 1 draft only; remaining ten chapters planned; not release-ready'};
