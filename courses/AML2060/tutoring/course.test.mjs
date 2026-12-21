import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import course from '../index.mjs';
const root=new URL('../../../',import.meta.url);
const katex=process.argv.includes('--math')?(await import('katex')).default:null;
const expected=[[11,3,13,17,7,8],[7,1,10,10,5,5],[7,1,8,14,4,4],[6,1,9,10,4,4],[6,1,11,11,5,5],[8,1,13,18,8,8],[7,3,12,12,7,7],[7,2,11,12,6,6],[9,3,13,18,8,8],[7,1,8,11,5,5],[8,2,13,19,7,7]];
const ids=new Set();let display=0,inline=0,plotChecks=0,images=0;
const math=tex=>{assert(typeof tex==='string'&&tex.trim().length>0);if(katex)katex.renderToString(tex,{throwOnError:true,strict:'ignore',displayMode:true});display++};
function prose(s){for(const match of String(s??'').matchAll(/\\\(([\s\S]*?)\\\)/g)){if(katex)katex.renderToString(match[1],{throwOnError:true,strict:'ignore'});inline++}}
function image(path){const u=new URL(path,root);assert(existsSync(u),path);assert(readFileSync(u,'utf8').includes('<svg'),path);images++}
function unique(id){assert(!ids.has(id),'Duplicate qualified ID: '+id);ids.add(id)}
function checkBlock(b){if(b.kind==='math')math(b.value);if(b.kind==='text'||b.kind==='subheading')prose(b.value);if(b.kind==='diagram')image(b.value);if(b.kind==='component')b.blocks.forEach(checkBlock)}
function checkPlot(s){const [title,param,min,max,step,initial,x0,x1,y0,y1,fn,xlabel,ylabel,caption,mode]=s;
 assert(title&&param&&xlabel&&ylabel&&caption&&min<max&&step>0&&initial>=min&&initial<=max&&x0<x1&&y0<y1,title);
 const values=[...Array.from({length:Math.floor((max-min)/step+1e-8)+1},(_,j)=>Math.min(max,min+j*step)),initial,max];
 for(const a of values)for(let j=0;j<=240;j++){const x=mode==='bars'?Math.round(x0+(x1-x0)*j/240):x0+(x1-x0)*j/240;const y=fn(x,a);assert(Number.isFinite(y)&&y>=y0-1e-7&&y<=y1+1e-7,title+' x='+x+' a='+a+' y='+y);plotChecks++}
}
assert.equal(course.code,'AML2060');assert.equal(course.chapters.length,11);assert.deepEqual(course.chapters.map(c=>c.id),course.syllabus.map(s=>s.id));
assert.deepEqual(course.cumulativeRevision.map(g=>g.end),[3,6,9,11]);
assert.equal(course.cumulativeRevision.reduce((s,g)=>s+g.questionIds.length,0),20);
for(const [i,c] of course.chapters.entries()){
 const ls=course.lessons[i],q=course.exercises[i],baseQ=c.blocks.filter(b=>b.kind==='quiz');
 assert.deepEqual([ls.filter(l=>l.kind==='component').length,ls.filter(l=>l.kind==='diagram').length+c.blocks.filter(b=>b.kind==='diagram').length,c.formulas.length,q.length+baseQ.length,course.additionalLabs[i].length+1,course.figures[i].length],expected[i],c.title);
 for(const [j,b] of c.blocks.entries()){unique(c.id+'-b'+j);checkBlock(b);if(b.kind==='quiz'){const v=JSON.parse(b.value);assert(v.question&&v.answer);prose(v.question);prose(v.answer)}}
 for(const l of ls){unique(c.id+'-'+l.id);assert(course.sections[i].some(s=>s[0]===l.section),l.id);checkBlock(l)}
 for(const f of c.formulas){unique('formula:'+f.id);assert(f.name&&f.variables&&f.units&&f.conditions&&f.example);math(f.tex);prose(f.example)}
 for(const v of q){unique(c.id+'-book-'+v.id);assert(v.marks>0&&v.question&&v.hint&&v.answer);prose(v.question);prose(v.hint);prose(v.answer)}
 for(const {section,spec} of [{section:course.firstLabSection[i],spec:course.visualizations[i]},...course.additionalLabs[i]]){assert(section>=0&&section<course.sections[i].length);checkPlot(spec)}
 for(const f of course.figures[i]){assert(f.section>=0&&f.section<course.sections[i].length&&f.series.length>0);for(const a of f.series)for(let j=0;j<=420;j++){const x=f.mode==='bars'?Math.round(f.x0+(f.x1-f.x0)*j/420):f.x0+(f.x1-f.x0)*j/420;assert(Number.isFinite(a.fn(x)),f.title);plotChecks++}}
 for(const g of course.revisionGuides[i])prose(g);
}
assert.equal(images,19);
const close=(a,b,t=1e-10)=>assert(Math.abs(a-b)<t,a+' != '+b);
// Independent invariants: all-regime step response, alias equality, exact regression loss.
const step=course.additionalLabs[5].find(l=>l.spec[0].includes('All damping regimes')).spec[10];
for(const z of [.2,1,1.4]){close(step(0,z),0);close(step(200,z),1)}
close(step(1,1),1-2/Math.E);
const alias=course.additionalLabs[10].find(l=>l.spec[0].includes('Discrete sinusoid')).spec[10];for(let n=0;n<20;n++)close(alias(n,.1),alias(n,.9));
const sse=course.additionalLabs[3][0].spec[10];close(sse(.97,0),.123);close(sse(.97,.2),.323);
console.log('PASS: 11 expanded chapters, 83 tutoring/revision blocks, 121 formulas, 152 practice questions, 66 labs, 67 plots, 19 SVGs; '+plotChecks+' finite plot samples; '+display+' display/formula expressions and '+inline+' inline expressions '+(katex?'rendered with KaTeX':'structurally checked')+'.');
