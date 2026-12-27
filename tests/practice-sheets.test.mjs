// Test-only fixture: never written to courses/ or packaged into the APK.
// Verifies the actual production routes and original PDF pixel rendering.
import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {launch} from './qa-helpers.mjs';
import {courses} from '../courses/registry.mjs';
const code='AML2050',stage='browser-stage',catalogPath=stage+'/practice-sheets-registry.mjs',old=await readFile(catalogPath);
const course=courses.find(c=>c.code===code);
const chapters=course.notes?.manifest.chapters??course.chapters;
// A proper multi-page vector PDF, with a black corner rectangle and text,
// so white page background and unchanged canvas pixels can be asserted.
function fixture(){
 const objs=['<< /Type /Catalog /Pages 2 0 R >>','', '<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman >>'],kids=[];
 for(let i=0;i<6;i++){
  const pnum=objs.length+1,snum=pnum+1;const stream='0 0 0 rg 20 740 80 20 re f\nBT /F1 20 Tf 25 680 Td (Original test PDF - Page '+(i+1)+') Tj ET\n';
  kids.push(pnum+' 0 R');objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 540 780] /Resources << /Font << /F1 3 0 R >> >> /Contents '+snum+' 0 R >>','<< /Length '+Buffer.byteLength(stream)+' >>\nstream\n'+stream+'endstream')
 }
 objs[1]='<< /Type /Pages /Kids [ '+kids.join(' ')+' ] /Count '+kids.length+' >>';
 let s='%PDF-1.4\n',offsets=[0];for(let i=0;i<objs.length;i++){offsets.push(Buffer.byteLength(s));s+=(i+1)+' 0 obj\n'+objs[i]+'\nendobj\n'}const xref=Buffer.byteLength(s);s+='xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(x=>String(x).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Root 1 0 R /Size '+offsets.length+' >>\nstartxref\n'+xref+'\n%%EOF\n';return Buffer.from(s)
}
const b=fixture(),sha256=createHash('sha256').update(b).digest('hex');
const testFiles=[],actualDir=stage+'/courses/'+code+'/practice-sheets';
let q;
try{
 await mkdir(actualDir,{recursive:true});await mkdir('qa-screenshots/practice-sheets',{recursive:true});
 const catalog={AML2050:chapters.map((c,i)=>({number:c.number??i+1,file:'courses/'+code+'/practice-sheets/__qa-'+(i+1)+'.pdf',pages:6,questions:12,marks:50,sha256}))};
 for(const m of catalog.AML2050){const path=stage+'/'+m.file;await writeFile(path,b,{flag:'wx'});testFiles.push(path)}
 await writeFile(catalogPath,'export const practiceSheets = '+JSON.stringify(catalog)+';\n');
 q=await launch({colorScheme:'dark'});const {page}=q;
 await q.open(code);await q.nav('Notes');
 const titles=await page.locator('main .ci-title').allTextContents();
 await q.nav('Practice sheets');await page.locator('main .ci-row').first().waitFor();
 assert.deepEqual(await page.locator('main .ci-title').allTextContents(),titles);
 assert.equal(await page.locator('main .ci-row').count(),chapters.length);
 assert.match(await page.locator('main .ci-desc').first().innerText(),/12 questions · 50 marks · 6 PDF pages/);
 await page.locator('main .ci-row').first().click();
 const waitCanvas=()=>page.waitForFunction(()=>{const c=document.querySelector('.practice-original-page');return c?.width>100&&c.getContext('2d').getImageData(Math.round(c.width*40/540),Math.round(c.height*30/780),1,1).data[0]===0});
 await waitCanvas();await page.waitForFunction(()=>document.querySelector('.practice-pdf-toolbar [role=status]').textContent.includes('Page 1 / 6'));
 assert.equal(await page.locator('main .practice-page-slot').count(),6);
 // Sampling actual PDF bytes rendered to canvas rather than merely checking CSS.
 const pixels=()=>page.evaluate(()=>{const c=document.querySelector('.practice-original-page'),ctx=c.getContext('2d');const a=[...ctx.getImageData(c.width-12,c.height-12,1,1).data];const z=[...ctx.getImageData(Math.round(c.width*40/540),Math.round(c.height*30/780),1,1).data];return {white:a,black:z,filter:getComputedStyle(c).filter,background:getComputedStyle(c).backgroundColor}});
 const dark=await pixels();assert.deepEqual(dark.white,[255,255,255,255]);assert.deepEqual(dark.black,[0,0,0,255]);assert.equal(dark.filter,'none');assert.equal(dark.background,'rgb(255, 255, 255)');
 await page.screenshot({path:'qa-screenshots/practice-sheets/original-dark.png'});
 await page.emulateMedia({colorScheme:'light'});await page.waitForFunction(()=>document.documentElement.dataset.theme==='light');assert.deepEqual(await pixels(),dark);
 await page.screenshot({path:'qa-screenshots/practice-sheets/original-light.png'});
 await page.evaluate(()=>{const target=document.querySelector('.practice-pdf-viewport');
  const touch=(id,x)=>new Touch({identifier:id,target,clientX:x,clientY:300});
  const send=(type,touches)=>target.dispatchEvent(new TouchEvent(type,{touches,cancelable:true,bubbles:true}));
  send('touchstart',[touch(1,100),touch(2,200)]);send('touchmove',[touch(1,90),touch(2,210)]);send('touchend',[]);
 });
 await page.waitForFunction(()=>document.querySelector('.practice-pdf-toolbar [role=status]').textContent.includes('120%'));
 await page.getByRole('button',{name:'Fit width'}).click();await page.getByRole('button',{name:'Zoom in'}).click();await page.waitForFunction(()=>document.querySelector('.practice-pdf-toolbar [role=status]').textContent.includes('125%'));
 await page.evaluate(()=>{const v=document.querySelector('.practice-pdf-viewport');v.scrollTop=v.querySelector('[data-page="4"]').offsetTop+30;v.dispatchEvent(new Event('scroll'))});
 await page.waitForFunction(()=>document.querySelector('.practice-pdf-toolbar [role=status]').textContent.includes('Page 4 / 6'));
 await page.waitForFunction(()=>document.querySelector('[data-page="4"] canvas')?.width>100);
 assert((await page.locator('.practice-original-page').count())<=4);
 const y=await page.locator('.practice-pdf-viewport').evaluate(el=>el.scrollTop);
 await page.evaluate(()=>window.academicBack());await page.locator('main .ci-row').first().waitFor();
 await page.locator('main .ci-row').first().click();await page.waitForFunction(()=>document.querySelector('.practice-pdf-toolbar [role=status]')?.textContent.includes('Page 4 / 6'));
 assert(Math.abs(await page.locator('.practice-pdf-viewport').evaluate(el=>el.scrollTop)-y)<4);
 await page.getByRole('button',{name:'Back to chapters'}).click();await page.locator('main .ci-row').first().waitFor();
 await page.getByRole('button',{name:'Personal Practice Sheets library ›',exact:true}).click();
 await page.locator('main .lib-empty').waitFor();await page.locator('main input[type=file]').first().setInputFiles({name:'My original.pdf',mimeType:'application/pdf',buffer:b});await page.locator('main .lib-item h3').first().waitFor();
 assert.equal(await page.locator('main .lib-item h3').first().innerText(),'My original.pdf');
 await page.evaluate(()=>window.academicBack());await page.locator('main .ci-row').first().waitFor();
 await q.open('AMP2090');await q.nav('Practice sheets');await page.locator('main .lib-empty').waitFor();
 assert.equal(await page.locator('main .ci-row').count(),0);
 assert.deepEqual(q.errors,[]);console.log('PASS: Practice Sheets canonical index, original pixels in both themes, lazy rendering, zoom, back/reading position, personal upload, AMP2090 unchanged');
}finally{
 await q?.close();await writeFile(catalogPath,old);for(const p of testFiles)await rm(p,{force:true});
}
