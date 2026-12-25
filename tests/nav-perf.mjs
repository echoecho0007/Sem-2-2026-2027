// Navigation performance probe (browser-only, Chromium with 4x CPU throttling, View Transitions forced on).
// Measures per navigation: wall time from tap to the next painted frame after the transition settles,
// longest task, total long-task time and dropped frames (>34 ms rAF gaps) during the transition window.
import {launch} from './qa-helpers.mjs';import {writeFileSync} from 'node:fs';
process.env.FORCE_VT=process.env.FORCE_VT??'1';
const h=await launch({root:process.env.STAGE||'browser-stage'});const p=h.page;const cdp=await h.ctx.newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:+(process.env.THROTTLE||4)});
await p.evaluate(()=>{window.__lt=[];new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lt.push([e.startTime,e.duration])}).observe({type:'longtask',buffered:false});
 window.__frames=[];const f=t=>{window.__frames.push(t);requestAnimationFrame(f)};requestAnimationFrame(f)});
async function measure(name,act){await p.waitForTimeout(600);const t0=await p.evaluate(()=>performance.now());await act();
 await p.evaluate(async()=>{for(let i=0;i<60;i++){if(!document.documentElement.matches('.vt-running')&&!document.querySelector('::view-transition'))break;await new Promise(r=>setTimeout(r,16))}await (window.__lastVT?.finished?.catch?.(()=>{})??0);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
 const r=await p.evaluate(t0=>{const t1=performance.now();const lt=window.__lt.filter(([s])=>s>=t0);const fr=window.__frames.filter(t=>t>=t0&&t<=t1);let drop=0,maxGap=0;for(let i=1;i<fr.length;i++){const g=fr[i]-fr[i-1];maxGap=Math.max(maxGap,g);if(g>34)drop++}
  return {ms:Math.round(t1-t0),longest:Math.round(Math.max(0,...lt.map(x=>x[1]))),longTotal:Math.round(lt.reduce((s,x)=>s+x[1],0)),dropped:drop,maxGap:Math.round(maxGap)}},t0);
 console.log(name.padEnd(28),JSON.stringify(r));return [name,r]}
// All interaction is done with plain DOM calls inside the page: Playwright role locators walk the whole
// accessibility tree (~47k nodes on heavy chapters) and would dominate the measurement.
const click=(sel,text)=>p.evaluate(([sel,text])=>{const b=[...document.querySelectorAll(sel)].find(b=>!text||new RegExp(text).test((b.getAttribute('aria-label')||'')+' '+b.textContent.trim()));if(!b)throw new Error('no '+sel+' '+text);b.click()},[sel,text]);
const nav=async n=>{await click('#menu-toggle');await p.waitForFunction(()=>document.querySelector('#hub-drawer').open);await click('#nav button','^\\s*'+n+'$|^'+n+' ');await p.waitForFunction(()=>!document.querySelector('#hub-drawer').open)};
const openC=async c=>{await nav('Home');await click('main button','^Open '+c+'\\b')};
const chap=async n=>{await click('main button','^ ?'+n+'\\. ');await p.waitForFunction(()=>document.querySelector('.notes-themed'))};
const toIndex=async()=>{await nav('Notes');await p.waitForFunction(()=>document.querySelector('.chapter-index,.notes-themed'));if(await p.evaluate(()=>!document.querySelector('.chapter-index'))){await p.evaluate(()=>window.academicBack());await p.waitForFunction(()=>document.querySelector('.chapter-index'))}};
const out=[];const notesBtn=()=>p.locator('main').getByRole('button',{name:/^Notes/}).first();
for(let rep=0;rep<2;rep++){
 out.push(await measure('Home→Course AML2080',()=>openC('AML2080')));
 out.push(await measure('Course→Notes index',toIndex));
 out.push(await measure('Index→Chapter 2',async()=>{await p.locator('main').getByRole('button',{name:/^2\. /}).first().click();await p.locator('.notes-themed').first().waitFor()}));
 out.push(await measure('Chapter 2→Chapter 3',async()=>{await p.evaluate(()=>window.academicBack());await p.waitForFunction(()=>document.querySelector('.chapter-index'));await chap(3)}));
 out.push(await measure('Notes→Course (back)',async()=>{await p.evaluate(()=>{window.academicBack();window.academicBack()});await p.waitForTimeout(50)}));
 out.push(await measure('Course→Home',()=>nav('Home')));
 out.push(await measure('Home→Course PYL1002',()=>openC('PYL1002')));
 out.push(await measure('PYL1002 heavy chapter 5',async()=>{await toIndex();await chap(5)}));
 out.push(await measure('Back to Home',()=>nav('Home')));}
if(process.env.OUT)writeFileSync(process.env.OUT,JSON.stringify(out,null,1));console.log('errors',h.errors);await h.close();
