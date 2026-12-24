#!/usr/bin/env node
// Reusable mathematics audit for every course in the Academic Hub.
// Walks all course data (legacy chapters, formula sheets, short notes, practice,
// lessons, tutorials) plus the chat-v2 Notes chapters, renders every expression
// with KaTeX (throwOnError) and reports course / location / expression / error.
// Usage: node tools/math-audit/validate-math.mjs [--json report.json] [--strict] [COURSE...]
import katex from 'katex';
import {writeFileSync} from 'node:fs';
import {courses} from '../../courses/registry.mjs';
globalThis.katex=katex;const {isBareTex,splitTexCaption,delimitInline}=await import('../../android-pilot/app/src/main/assets/math.mjs');
const args=process.argv.slice(2);const jsonAt=args.indexOf('--json');const jsonPath=jsonAt>=0?args[jsonAt+1]:null;
const only=args.filter((a,i)=>!a.startsWith('--')&&i!==jsonAt+1);
const SKIP_KEYS=new Set(['sourceRaw','originalValue','raw','source','sourceLines']);
const report={generated:new Date().toISOString(),courses:{}};
function render(tex,display){try{katex.renderToString(tex,{displayMode:display,throwOnError:true,strict:'ignore',trust:false});return null}catch(e){return String(e.message).replace(/\s+/g,' ').slice(0,200)}}
function delimited(s){const out=[];const re=/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g;let m;while((m=re.exec(s)))out.push({tex:m[1]??m[2],display:m[2]!==undefined});return out}
function unbalanced(s){const o=(s.match(/\\\(/g)||[]).length,c=(s.match(/\\\)/g)||[]).length,O=(s.match(/\\\[/g)||[]).length,C=(s.match(/\\\]/g)||[]).length;return o!==c||O!==C}
const looksTex=s=>/\\(frac|sqrt|partial|int|sum|alpha|beta|gamma|delta|theta|omega|lambda|mu|sigma|pi|rho|phi|psi|nabla|cdot|times|left|right|mathbf|mathrm|vec|hat|dot|ddot|infty|le|ge|approx|text|operatorname|begin)\b/.test(s);
function audit(code,label,node,path,stats,issues,depth=0){
 if(depth>14||node==null)return;
 if(typeof node==='string'){
  const key=path[path.length-1];
  const where=label+' › '+path.join('.');
  const parentMath=path.__math;
  if(key==='tex'||parentMath){stats.expressions++;if(/\\frac\{\s*\}|\\frac\{[^{}]*\}\{\s*\}|\\sqrt\{\s*\}/.test(node))issues.push({course:code,location:where,tex:node.slice(0,240),error:'Empty \\frac or \\sqrt argument (likely lost content)'});const err=render(node,true);if(err)issues.push({course:code,location:where,tex:node.slice(0,240),error:err});return}
  if(unbalanced(node))issues.push({course:code,location:where,tex:node.slice(0,240),error:'Unbalanced \\( \\) or \\[ \\] delimiters'});
  const parts=delimited(node);
  if(parts.length){for(const p of parts){stats.expressions++;const err=render(p.tex,p.display);if(err)issues.push({course:code,location:where,tex:p.tex.slice(0,240),error:err})}return}
  if(/[_^\\]\{|\\\{|\\frac\{\s*\}|\\sqrt\{\s*\}/.test(node)&&/\\frac\{\s*\}|\\frac\{[^{}]*\}\{\s*\}|\\sqrt\{\s*\}/.test(node))issues.push({course:code,location:where,tex:node.slice(0,240),error:'Empty \\frac or \\sqrt argument (likely lost content)'});
  if(looksTex(node)&&!/sourceRaw|controls/.test(where)&&!isBareTex(node)&&!splitTexCaption(node)&&!/\\\(/.test(delimitInline(node)))stats.raw.push({course:code,location:where,text:node.slice(0,240),renders:!render(node.replace(/\\\\(?=[a-zA-Z])/g,'\\'),false)});
  return}
 if(typeof node!=='object')return;
 if(node.kind==='table'&&typeof node.value==='string'&&isBareTex(node.value)){stats.expressions++;return}
 const isMath=node.kind==='math'||node.type==='math'||node.type==='equation';
 for(const [k,v] of Object.entries(node)){if(SKIP_KEYS.has(k)||typeof v==='function')continue;const p=[...path,k];if(isMath&&(k==='value'||k==='tex'||k==='latex'))p.__math=true;audit(code,label,v,p,stats,issues,depth+1)}
}
let failed=0;
for(const course of courses){
 if(only.length&&!only.includes(course.code))continue;
 const stats={expressions:0,raw:[]},issues=[];
 const {notes,...rest}=course;
 audit(course.code,'course data',rest,[],stats,issues);
 if(notes){for(const ch of notes.manifest.chapters){if(ch.legacyIndex!=null||!ch.file)continue;const mod=await notes.load(ch.file);const data=mod.default??mod;audit(course.code,'Notes chapter '+ch.number+' ('+ch.title+')',data.blocks??data,['blocks'],stats,issues)}}
 report.courses[course.code]={expressions:stats.expressions,issues:issues.length,details:issues,rawTexInText:stats.raw.length,rawTexDetails:stats.raw};failed+=issues.length;
 console.log(course.code+': '+stats.expressions+' expressions checked, '+issues.length+' issue(s); '+stats.raw.length+' undelimited TeX string(s) still displayed as text after recovery');
 for(const i of issues.slice(0,25))console.log('  - '+i.location+'\n    '+i.tex+'\n    → '+i.error);
}
if(jsonPath)writeFileSync(jsonPath,JSON.stringify(report,null,1));
if(args.includes('--strict')&&failed)process.exit(1);
