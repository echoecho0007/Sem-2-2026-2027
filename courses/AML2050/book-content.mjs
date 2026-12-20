import * as ch1 from './book/ch01.mjs';
import * as ch2 from './book/ch02.mjs';
import * as ch3 from './book/ch03.mjs';
const chapters=[ch1,ch2,ch3];
export const textbookLessons=Array.from({length:14},(_,i)=>chapters[i]?.lessons??[]);
export const textbookExercises=Array.from({length:14},(_,i)=>chapters[i]?.exercises??[]);
