import assert from 'node:assert/strict';
import {launch} from './qa-helpers.mjs';

const qa=await launch(),{page,ctx}=qa;
try{
 page.setDefaultTimeout(12000);
 const solutionRequests=[];
 page.on('request',request=>{if(request.url().endsWith('-solutions.pdf'))solutionRequests.push(request.url())});
 await qa.open('AML2050');await qa.nav('Practice sheets');
 await page.locator('main .ci-row').first().click();
 const viewport=page.locator('.practice-document-viewport'),paper=viewport.locator('.practice-paper');
 const toolbar=page.getByRole('toolbar',{name:'Practice tools'});
 const scroll=top=>viewport.evaluate((el,y)=>{el.scrollTop=y},top);
 const scrollTop=()=>viewport.evaluate(el=>el.scrollTop);
 await paper.locator('canvas').first().waitFor();
 assert.equal(solutionRequests.length,0,'Opening questions does not load official solutions');
 await page.waitForTimeout(250);
 const [left,right]=await paper.evaluate(el=>[getComputedStyle(el).paddingLeft,getComputedStyle(el).paddingRight]);
 assert(left===right&&parseFloat(left)>=12&&parseFloat(left)<=16);
 await scroll(580);
 await page.locator('main.practice-headers-hidden').waitFor();
 await page.waitForFunction(()=>document.querySelector('.practice-controls').getBoundingClientRect().top<1);
 assert.equal(await scrollTop(),580);
 await scroll(573);
 assert.equal(await page.locator('main.practice-headers-hidden').count(),1);
 await scroll(525);
 await page.waitForFunction(()=>document.querySelector('.practice-controls').getBoundingClientRect().top>70);
 assert.equal(await scrollTop(),525);
 assert.equal(await page.locator('body > header').evaluate(el=>el.inert),false);

 await scroll(0);
 await page.waitForTimeout(240);
 const pen=toolbar.getByRole('button',{name:'Pen',exact:true});
 await pen.click();
 const settings=page.getByRole('group',{name:'Pen settings'});
 await settings.getByRole('button',{name:'Pencil'}).click();
 await settings.getByRole('button',{name:'Pen colour #355b9c',exact:true}).first().click();
 await settings.getByRole('button',{name:'Spectrum',exact:true}).click();
 const field=settings.getByRole('group',{name:/Saturation and brightness/});
 await field.click({position:{x:Math.round((await field.boundingBox()).width*.75),y:22}});
 await settings.getByRole('slider',{name:'Hue',exact:true}).press('ArrowRight');
 const custom=settings.getByRole('textbox',{name:'Hex'});
 const sampled=await custom.inputValue();
 assert.match(sampled,/^#[0-9a-f]{6}$/);
 assert.notEqual(sampled,'#355b9c');
 await custom.fill('#355b9c');await custom.press('Enter');
 assert.equal(await settings.locator('.practice-pen-colour-sample').textContent(),'#355B9C');
 await settings.getByRole('button',{name:'Swatches',exact:true}).click();
 assert.equal(await settings.locator('.practice-pen-palette [data-colour][aria-pressed=true]').getAttribute('data-colour'),'#355b9c');
 await settings.getByRole('slider',{name:/Thickness/}).press('ArrowRight');
 assert.equal(await settings.locator('.practice-pen-width output').textContent(),'4.5');
 assert.equal(await settings.getByRole('button',{name:'Pencil'}).getAttribute('aria-pressed'),'true');
 await page.keyboard.press('Escape');

 const q=page.locator('[data-question="1"]');
 await q.getByRole('button',{name:'Solution for question 1'}).click();
 const ink=q.locator('.practice-ink'),strokes=ink.locator('g').first().locator('path');
 await ink.scrollIntoViewIfNeeded();await page.waitForTimeout(250);
 const cdp=await ctx.newCDPSession(page);
 const box=await ink.boundingBox(),x=box.x+box.width*.38,y=box.y+box.height*.33;
 const send=(type,x,y,buttons=1,button='left')=>cdp.send('Input.dispatchMouseEvent',{
  type,x,y,button,buttons:type==='mouseReleased'?0:buttons,pointerType:'pen',force:.7,clickCount:1
 });
 const draw=async(x,y)=>{
  await send('mousePressed',x,y);await send('mouseMoved',x+24,y+2);await send('mouseReleased',x+24,y+2);
 };
 const bridge=eraser=>page.evaluate(value=>window.dispatchEvent(new CustomEvent('academic:stylus',{detail:{eraser:value}})),eraser);
 await draw(x,y);
 assert.equal(await strokes.count(),1);
 const original=await strokes.first().getAttribute('d');
 assert.equal(await strokes.first().getAttribute('fill-opacity'),'.62');
 assert.equal(await strokes.first().getAttribute('fill'),'#355b9c');

 // Simulate Android's bridge while the pointer is in contact. Sweep across the
 // existing line in one move so a missed/coalesced sample cannot leave it behind.
 await bridge(true);
 await send('mousePressed',x+12,y-18);
 await send('mouseMoved',x+12,y+20);
 assert.equal(await strokes.count(),0);
 await bridge(false);
 await send('mouseMoved',x+18,y+27);
 await send('mouseMoved',x+28,y+30);
 await send('mouseReleased',x+28,y+30);
 assert.equal(await strokes.count(),1);
 assert.equal(await strokes.first().getAttribute('fill'),'#355b9c');
 assert.equal(await pen.getAttribute('aria-pressed'),'true');
 const replacement=await strokes.first().getAttribute('d');
 assert.notEqual(replacement,original);
 await toolbar.getByRole('button',{name:'Undo handwriting'}).click();
 assert.equal(await strokes.first().getAttribute('d'),original);
 await toolbar.getByRole('button',{name:'Redo handwriting'}).click();
 assert.equal(await strokes.first().getAttribute('d'),replacement);

 // Also use an actual Chromium stylus PointerEvent barrel-button bit without the bridge.
 await send('mousePressed',x+23,y+30,2,'right');
 await send('mouseReleased',x+23,y+30,0,'right');
 assert.equal(await strokes.count(),0);
 await toolbar.getByRole('button',{name:'Undo handwriting'}).click();
 assert.equal(await strokes.first().getAttribute('d'),replacement);

 await toolbar.getByRole('button',{name:'Show official answers'}).click();
 await q.locator('.practice-official-answer').scrollIntoViewIfNeeded();
 await q.locator('.practice-official-answer canvas').first().waitFor();
 assert.equal(solutionRequests.length,1,'Official solutions load only when shown');
 await toolbar.getByRole('button',{name:'Show official answers'}).click();
 const rect=await viewport.boundingBox(),px=rect.x+rect.width/2,py=rect.y+56;
 const touch=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
 const pair=distance=>[{x:px-distance,y:py,id:0},{x:px+distance,y:py,id:1}];
 await touch('touchStart',pair(45));await touch('touchMove',pair(68));await touch('touchEnd',[]);
 const before={top:await scrollTop(),width:await paper.evaluate(el=>el.offsetWidth)};
 assert(before.width>500);
 const calcTool=toolbar.getByRole('button',{name:'Scientific calculator'});
 await calcTool.click();
 const calc=page.locator('.practice-calculator');
 await calc.getByRole('textbox',{name:'Expression',exact:true}).fill('sin(30)+2^3');
 await calc.getByRole('button',{name:'Toggle degrees or radians'}).click();
 await calc.getByRole('button',{name:'Calculate',exact:true}).click();
 await page.waitForFunction(()=>document.querySelector('.practice-calculator output').textContent==='8.5');
 const beforeBounds=await calc.boundingBox();
 const grip=await calc.getByRole('button',{name:'Resize calculator'}).boundingBox();
 await page.mouse.move(grip.x+grip.width/2,grip.y+grip.height/2);
 await page.mouse.down();await page.mouse.move(grip.x-30,grip.y-30,{steps:6});await page.mouse.up();
 const after=await calc.boundingBox();
 assert(after.width<beforeBounds.width&&after.height<beforeBounds.height);
 const title=await calc.locator('.practice-calc-head strong').boundingBox();
 await page.mouse.move(title.x+25,title.y+5);await page.mouse.down();
 await page.mouse.move(title.x+37,title.y+21,{steps:4});await page.mouse.up();
 const moved=await calc.boundingBox();
 assert(moved.y>after.y&&moved.x>=after.x);
 await calc.getByRole('button',{name:'Minimize calculator'}).click();
 assert.equal((await calc.boundingBox()).width,48);
 await calc.getByRole('button',{name:'Restore calculator'}).click();
 assert.deepEqual(await calc.boundingBox(),moved);
 assert.equal(await calc.locator('output').textContent(),'8.5');
 assert.deepEqual({top:await scrollTop(),width:await paper.evaluate(el=>el.offsetWidth)},before);
 assert.equal(await strokes.first().getAttribute('d'),replacement);

 await page.setViewportSize({width:852,height:393});
 await page.waitForFunction(()=>{
  const window=document.querySelector('.practice-calculator').getBoundingClientRect();
  return window.left>=0&&window.top>=0&&window.right<=852&&window.bottom<=393;
 });
 await page.emulateMedia({colorScheme:'light'});
 await page.waitForFunction(()=>document.documentElement.dataset.theme==='light');
 assert.equal(await paper.evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(255, 255, 255)');
 await calc.getByRole('button',{name:'Advanced functions'}).click();
 await calc.getByRole('combobox',{name:'Calculator mode'}).selectOption('matrix');
 await calc.getByRole('combobox',{name:'Calculator operation'}).selectOption('determinant');
 await calc.getByRole('textbox',{name:'Matrix',exact:true}).fill('[[1,2],[3,4]]');
 await calc.getByRole('button',{name:'Calculate',exact:true}).click();
 await page.waitForFunction(()=>document.querySelector('.practice-calculator output').textContent==='-2');
 await calc.getByRole('button',{name:'Close calculator'}).click();
 await calcTool.click();
 assert.equal(await calc.locator('output').textContent(),'-2');
 assert.equal(await toolbar.getByRole('button').count(),8);

 await page.evaluate(()=>window.academicBack());
 await page.locator('main .ci-row').first().waitFor();
 assert.equal(await page.locator('body > header').evaluate(el=>el.inert),false);
 assert.deepEqual(qa.errors,[]);
 console.log('Practice refinements passed: scroll, margins, pen settings, stylus eraser with undo/redo, pinch zoom, calculator resize and rotation.');
}finally{await qa.close()}
