export type CourseCode = "AML2050"|"AML2060"|"AML2070"|"AML2080"|"AMP2090"|"ELL1000"|"PYL1002";
export type Component = "LEC"|"TUT"|"LAB";
export type Status = "P"|"A"|"E"|null;
export interface Chapter {id:string; title:string; source:string; blocks: {kind:"text"|"math"|"diagram"|"quiz"; value:string}[]; formulas: Formula[]; shortNotes:string;}
export interface Formula {id:string; tex:string; variables:string; units:string; conditions:string; example:string;}
export interface CourseModule {code:CourseCode; theme:{accent:string; cover?:string}; chapters:Chapter[];}
export interface DocumentRecord {id:string; course:CourseCode; category:"policy"|"tutorial"|"practice"|"lab"; title:string; tutorialNumber?:number; role?:"question"|"solution"; pairId?:string; blob:Blob; updatedAt:string;}
export interface AttendanceRow {course:CourseCode; component:Component; date:string; time:string; status:Status; compensatory:boolean;}
export interface Services {navigate(course:CourseCode,section:string):void; documents:{list(course:CourseCode):Promise<DocumentRecord[]>; put(record:DocumentRecord):Promise<void>; remove(course:CourseCode,id:string):Promise<void>; analyze(course:CourseCode,id:string):Promise<{text:string; source:string}>}; progress:{get(course:CourseCode,chapter:string):Promise<boolean>; set(course:CourseCode,chapter:string,done:boolean):Promise<void>}; practice:{saveAttempt(course:CourseCode,examId:string,answers:Record<string,string>):Promise<void>}; math:{render(tex:string):HTMLElement}; backup:{export():Promise<Blob>; restore(file:Blob):Promise<void>};}
