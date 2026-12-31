import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {launch} from './qa-helpers.mjs';
import {isReplacedSvgSource} from '../android-pilot/app/src/main/assets/notes-figure-source.mjs';
import {labelRuns} from '../android-pilot/app/src/main/assets/scientific-labels.mjs';
import {plotTicks,specs} from '../android-pilot/app/src/main/assets/notes-tools.mjs';
import {formatJoinedMath} from '../android-pilot/app/src/main/assets/math.mjs';
import chapter from '../courses/AML2070/notes/ch05.mjs';

assert.deepEqual(labelRuns('M = F_m · d'),[{text:'M = F'},{text:'m',script:'sub'},{text:' · d'}]);
assert.deepEqual(labelRuns('ω_n²'),[{text:'ω'},{text:'n',script:'sub'},{text:'²'}]);
assert.deepEqual(labelRuns('e^(−(x²+y²)/2)'),[{text:'e'},{text:'−(x²+y²)/2',script:'sup'}]);
assert.deepEqual(labelRuns('PDF / DOCX'),[{text:'PDF / DOCX'}]);
assert.equal(formatJoinedMath(String.raw`r\gg1Z_0\approx X_0Relative movement is approximately equal to input displacement.`),
 String.raw`\(r\gg 1\), \(Z_0\approx X_0\). Relative movement is approximately equal to input displacement.`);
const paired=chapter.blocks.flatMap((b,i)=>isReplacedSvgSource(chapter.id,b,chapter.blocks[i+1])?[i]:[]);
assert.deepEqual(paired,[41,167,264,382]);
for(const i of paired)assert.equal(chapter.blocks[i].artifact,'replaced-svg-source');
assert(!isReplacedSvgSource(chapter.id,chapter.blocks[41],chapter.blocks[43]),'unpaired source needs review');
assert(!isReplacedSvgSource('another-chapter',chapter.blocks[41],chapter.blocks[42]),'another chapter is not an approved pair');
assert.deepEqual(plotTicks(0,1.12e-16),[0,5e-17,1e-16]);
assert.deepEqual(plotTicks(-1,1),[-1,-.5,0,.5,1]);
assert.equal(specs.projectile.out({v:3,g:9.81,a:90}).find(([label])=>label==='Range')[1],'0 m');
assert(specs.projectile.plot({v:3,g:9.81,a:90}).series[0].points.every(([x])=>x===0));

const qa=await launch(),{page,ctx}=qa;
const screenshots=process.env.AH_VISUAL_SCREENSHOTS;
if(screenshots)await mkdir(screenshots,{recursive:true});
try{
 // Simulate an already installed Shareable archive by supplying the chapter
 // without the new import annotations. The app must still render one figure.
 await ctx.route('**/AML2070/notes/ch05.mjs',route=>{
  const archived=structuredClone(chapter);
  for(const i of paired)delete archived.blocks[i].artifact;
  return route.fulfill({contentType:'text/javascript',body:'export default '+JSON.stringify(archived)});
 });
 await qa.open('AML2070');
 await qa.chapter(5);
 await page.waitForFunction(()=>typeof document.querySelector('main').notesJump==='function');
 await page.evaluate(()=>{const main=document.querySelector('main');main.notesJump(main.querySelectorAll('.studio-topic').length-1);});
 await page.waitForFunction(()=>[...document.querySelectorAll('main .studio-topic')].every(s=>s.querySelector('h2')));
 assert(!/<svg\b|&lt;svg\b/.test(await page.locator('main').textContent()),'escaped SVG source must not reach the reading view');
 const relation=page.locator('main .studio-topic').filter({has:page.getByRole('heading',{name:/^5\.7 Muscle force/})});
 assert.equal(await relation.locator('.notes-figure-svg svg').count(),1);
 const elbow=page.locator('.notes-visual').filter({hasText:'generates rotation about the joint'}).first();
 const flow=page.locator('.notes-visual').filter({has:page.locator('.figure-flow-label').getByText('force',{exact:true})}).first();
 for(const theme of ['dark','light']){
  await page.emulateMedia({colorScheme:theme});
  await page.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
  for(const size of [{width:393,height:852},{width:1440,height:900}]){
   await page.setViewportSize(size);
   assert(await elbow.locator('svg text').evaluateAll(labels=>labels.some(label=>
    /M = F/.test(label.textContent)&&label.querySelector('tspan[baseline-shift=sub]')?.textContent==='m')));
   const ratio=relation.locator('.figure-fraction').first();
   assert.equal(await ratio.locator('line').count(),1,'the force axis uses a real fraction bar');
   assert.equal(await ratio.locator('tspan[baseline-shift=sub]').textContent(),'max');
   assert(await flow.locator('svg').evaluate(svg=>{
    const nodes=[...svg.querySelectorAll('.figure-flow-node')].map(node=>node.getBBox());
    const labels=[...svg.querySelectorAll('.figure-flow-label')].map(node=>node.getBBox());
    return nodes.length>=4&&labels.length>nodes.length&&labels.every(label=>nodes.some(box=>
     label.x>=box.x+1&&label.x+label.width<=box.x+box.width-1&&
     label.y>=box.y+1&&label.y+label.height<=box.y+box.height-1));
   }),theme+' flowchart labels must stay within their nodes');
   if(screenshots)for(const [name,figure] of [['force-length',relation.locator('.notes-visual').first()],['elbow',elbow],['coupling',flow]]){
    await figure.screenshot({path:join(screenshots,name+'-'+theme+'-'+size.width+'.png')});
   }
  }
 }
 await elbow.getByRole('button',{name:'Expand figure'}).click();
 const viewer=page.getByRole('dialog',{name:'Expanded diagram'});
 await viewer.waitFor();
 assert(await viewer.locator('tspan[baseline-shift=sub]').count()>0);
 await page.keyboard.press('Escape');
 await viewer.waitFor({state:'detached'});
 assert.deepEqual(qa.errors,[]);
 console.log('Four retained SVG source pairs, cached archive, mathematical figure labels and wrapped flowchart verified in both themes.');
}finally{
 await qa.close();
}
