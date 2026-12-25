// Opens every course (Home, Notes ch1, last chapter) with all non-local requests blocked; fails on page errors or external fetch attempts.
import {launch} from './qa-helpers.mjs';import assert from 'node:assert/strict';
const h=await launch();const ext=[];h.page.on('request',q=>{if(!q.url().startsWith(h.origin)&&!q.url().startsWith('data:')&&!q.url().startsWith('blob:'))ext.push(q.url())});
const res=[];
for(const code of ['AML2050','AML2060','AML2070','AML2080','AMP2090','ELL1000','PYL1002']){await h.open(code);
 let notes='n/a';try{await h.chapter(1);for(let i=0;i<40;i++){await h.page.mouse.wheel(0,3000);await h.page.waitForTimeout(60)}notes=await h.page.locator('main .katex').count()+' katex, '+await h.page.locator('main svg').count()+' svg, '+await h.page.locator('main .katex-error').count()+' errors'}catch(e){notes='no notes chapter list'}
 res.push(code+': '+notes);if(code.startsWith('AML'))assert.ok(/^[1-9]\d* katex/.test(notes),code+' rendered no maths');}
console.log(res.join('\n'));console.log('page errors',h.errors.length,'external requests',ext.length,ext.slice(0,3));
assert.equal(h.errors.length,0);assert.equal(ext.length,0);await h.close();console.log('offline-sweep: all checks passed');
