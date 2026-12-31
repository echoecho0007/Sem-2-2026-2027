import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const rootDir=resolve(process.argv[2]??'.');
const require=createRequire(import.meta.url),katex=require(resolve(rootDir,'katex/katex.min.js'));
const load=path=>import(pathToFileURL(resolve(rootDir,path)).href);
const {default:course}=await load('courses/ELL1000/index.mjs');
const {reader}=await load('learning-studio.mjs');
const {chapterSections,componentType}=await load('notes-structure.mjs');
let mathCount=0,mathFailures=[],rendered=0;
class Node{constructor(tag){this.tagName=tag.toUpperCase();this.children=[];this.attrs={};this.style={};this.dataset={};this.classList={add(){},toggle(){},contains(){return false}};this.textContent=''}append(...es){for(const e of es){this.children.push(e);if(e&&typeof e==='object')e.parentElement=this}}setAttribute(k,v){this.attrs[k]=String(v)}replaceChildren(){this.children=[]}get childNodes(){return this.children}scrollIntoView(){}}
globalThis.document={createElement:t=>new Node(t),createElementNS:(ns,t)=>new Node(t),getElementById:()=>null};
globalThis.innerWidth=390;globalThis.requestAnimationFrame=f=>f();globalThis.window={scrollTo(){},addEventListener(){},removeEventListener(){}};
const walk=(root,tag)=>[...(root.tagName===tag.toUpperCase()?[root]:[]),...root.children.flatMap(x=>walk(x,tag))];
const e=(tag,text,parent)=>{let x=new Node(tag);if(text!==undefined)x.textContent=text;parent?.append(x);return x};
const equation=(tex,parent,display=true)=>{try{katex.renderToString(tex,{displayMode:display,throwOnError:true,trust:false,strict:'ignore'});mathCount++}catch(err){mathFailures.push([tex,err.message])}return e('div','math',parent)};
const prose=(s,p)=>{for(const m of s.matchAll(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g))equation(m[1]??m[2],p,false);return e('p',s,p)};
for(let i=0;i<11;i++){
 const root=new Node('div');reader(root,{course,modules:course.modules,sections:(c,i)=>chapterSections(c,course.sections[i]),get:(k,d)=>d,put(){},e,button:(text,fn,p)=>{let b=e('button',text,p);b.onclick=fn;return b},prose,equation,componentType,openChapter(){},goIndex(){},selected:i,section:0,done:[],sectionDone:[],marks:[],onMark(){},onComplete(){},onChapterComplete(){},render(){}});
 const inputs=walk(root,'input').filter(x=>x.type==='range');for(const input of inputs){const old=input.value;input.value=input.min;input.oninput();input.value=input.max;input.oninput();input.value=old;input.oninput();rendered++;}
 const imgs=walk(root,'img');for(const im of imgs)assert.ok(im.src.startsWith('courses/ELL1000/assets/'));
 console.log('PASS chapter '+(i+1),'sliders',inputs.length,'images',imgs.length);
}
for(const c of course.chapters){for(const f of c.formulas)equation(f.tex,new Node('div'),true);for(const n of c.shortNotes)prose(n,new Node('div'))}
console.log({mathCount,mathFailures:mathFailures.slice(0,20),slidersTested:rendered});assert.equal(mathFailures.length,0);
