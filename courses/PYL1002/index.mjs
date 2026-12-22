import ch01 from './content/ch01.mjs';
import ch02 from './content/ch02.mjs';
import ch03 from './content/ch03.mjs';
import ch04 from './content/ch04.mjs';
import ch05 from './content/ch05.mjs';
import ch06 from './content/ch06.mjs';
import ch07 from './content/ch07.mjs';
import ch08 from './content/ch08.mjs';
import ch09 from './content/ch09.mjs';
import ch10 from './content/ch10.mjs';
import {fallbackSpecs} from './labs.mjs';
import {installStudio} from './studio.mjs';
export const lessons=[ch01,ch02,ch03,ch04,ch05,ch06,ch07,ch08,ch09,ch10];
const course={
 code:'PYL1002',title:'Waves',theme:{accent:'#c45f9d'},
 contentStatus:'Corrected transcript and reconstructed supplementary material; see course README',
 chapters:lessons.map(d=>d.chapter),sections:lessons.map(d=>d.sections),
 exercises:lessons.map(d=>d.practice),shortNotes:lessons.map(d=>d.chapter.shortNotes),
 modules:[{title:'Oscillations and coupled systems',start:0,end:3},{title:'Fourier analysis and mechanical waves',start:3,end:7},{title:'Electromagnetic, optical and dispersive waves',start:7,end:10}],
 visualizations:fallbackSpecs
};
installStudio(lessons);
export default course;
