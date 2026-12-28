// Reconstructed academic visuals: every spec'd visual block renders an SVG figure (with its image, if any) in its chapter.
import {launch} from './qa-helpers.mjs';
import {mkdirSync,existsSync} from 'node:fs';
import {purifyChat} from '../courses/purify.mjs';
// Visual specs whose source block is removed by Notes purification (e.g. course-completion graphics) are not expected.
async function purgedVisuals(code){const out=new Set();const man=(await import('../courses/'+code+'/notes/manifest.mjs')).default;
 for(const m of man.chapters){if(!m.file)continue;const o=purifyChat((await import('../courses/'+code+'/notes/'+m.file)).default,code);for(const x of o.purified.log)if(x.kind==='visual'&&x.action!=='rewrite')out.add(m.number+':'+x.i)}return out}
const shots=process.env.FIG_SHOTS;if(shots)mkdirSync(shots,{recursive:true});
let fail=0;const ok=(c,m)=>{if(!c){fail++;console.error('FAIL',m)}};
for(const scheme of ['dark','light']){
 const q=await launch({colorScheme:scheme});const {page}=q;
 try{for(const code of ['AML2050','AML2060','AML2070','AML2080']){
  const per={};
  for(const name of [code+'.mjs',code+'-captions.mjs']){const p=new URL('../tools/notes-import/figures/'+name,import.meta.url);if(!existsSync(p))continue;
   const specs=(await import(p)).default;const purged=await purgedVisuals(code);for(const k of Object.keys(specs)){if(purged.has(k))continue;const ch=+k.split(':')[0];per[ch]=(per[ch]||0)+1}}
  await q.open(code);
  for(const [ch,n] of Object.entries(per)){
   if(scheme==='light'&&!['1','5','13'].includes(ch))continue;
   console.log('FIGURES CHECK',scheme,code,ch,n);await q.chapter(+ch);await page.waitForTimeout(150);
   // The lazy chapter can grow after a scroll; only stop once every topic has materialized and the document's actual bottom is reached.
   for(let i=0;i<400;i++){await page.evaluate(()=>scrollBy(0,1400));await page.waitForTimeout(25);const done=await page.evaluate(()=>innerHeight+scrollY>=document.documentElement.scrollHeight-2&&[...document.querySelectorAll('.studio-topic')].every(t=>t.querySelector('h2')));if(done&&i>2)break}
   const r=await page.evaluate(async()=>{const figs=[...document.querySelectorAll('.notes-visual.has-figure')];let imgs=0,bad=0;
    for(const im of document.querySelectorAll('.notes-figure-svg image')){imgs++;try{const res=await fetch(im.getAttribute('href'),{signal:AbortSignal.timeout(10000)});if(!res.ok)bad++}catch{bad++}}
    const empty=figs.filter(f=>!f.querySelector('svg')||f.querySelector('svg').childElementCount<2).length;
    return {unfilled:[...document.querySelectorAll('.studio-topic')].filter(t=>!t.querySelector('h2')).length,n:figs.length,imgs,bad,empty,ovf:document.documentElement.scrollWidth>innerWidth+1,cap:figs.filter(f=>/^(Visual description|Create |Draw )/.test(f.querySelector('figcaption')?.textContent||'')).length}});
   ok(!r.unfilled,code+' ch'+ch+' unmaterialized topics '+r.unfilled);ok(r.n===n,code+' ch'+ch+' '+scheme+': expected '+n+' figures, got '+r.n);ok(!r.bad,code+' ch'+ch+' missing images '+r.bad);ok(!r.empty,code+' ch'+ch+' empty figures '+r.empty);ok(!r.ovf,code+' ch'+ch+' horizontal overflow');
   console.log('FIGURES RESULT',scheme,code,ch,JSON.stringify(r));
   if(shots&&['1','5','13'].includes(ch)){const f=page.locator('.notes-visual.has-figure').first();await f.scrollIntoViewIfNeeded();await page.screenshot({path:shots+'/'+scheme+'-'+code+'-ch'+ch+'.png'})}
  }
 }
 ok(!q.errors.length,'page errors '+q.errors.join('|'));}finally{await q.close()}
}
console.log(fail?'figures: '+fail+' failures':'figures: all checks passed');process.exit(fail?1:0);

