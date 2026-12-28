import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {join} from 'node:path';

const assets='android-pilot/app/build/generated';
const courseStage=join(assets,'courseAssets/courses'),vendorStage=join(assets,'runtimeVendor');
const digest=file=>createHash('sha256').update(readFileSync(file)).digest('hex');
let exact=0;
for(const path of readdirSync('courses',{recursive:true,encoding:'utf8'})){
 if(path==='PYL1002/source/manifest.json')continue; // Transcript import metadata is kept in Git.
 if(!/\.(pdf|svg|png|webp|avif|jpe?g|json|html)$/i.test(path))continue;
 assert.equal(digest(join(courseStage,path)),digest(join('courses',path)),'Preserve production asset '+path);
 exact++;
}
assert(exact>300,'Check both PDF collections and diagrams');
for(const path of ['ELL1000/transcript','ELL1000/studio/generate.py','PYL1002/source','PYL1002/validate.mjs']){
 assert(!existsSync(join(courseStage,path)),'Development source is excluded: '+path);
}

const katex=join(vendorStage,'katex');
const fonts=readdirSync(join(katex,'fonts')).sort();
const original=readdirSync('shared-vendor/katex/fonts').filter(name=>name.endsWith('.woff2')).sort();
assert(original.length>15);
assert.deepEqual(fonts,original);
const css=readFileSync(join(katex,'katex.min.css'),'utf8');
assert.deepEqual([...css.matchAll(/url\(fonts\/([^\)]+)\)/g)].map(match=>match[1]).sort(),original);
for(const font of original)assert.equal(digest(join(katex,'fonts',font)),digest(join('shared-vendor/katex/fonts',font)));
for(const path of ['vendor/mathjs/math.js','pdfjs/pdf.mjs','pdfjs/pdf.worker.mjs','pdfjs/standard_fonts/FoxitSerif.pfb','pdfjs/cmaps/UniJIS-UCS2-H.bcmap','mammoth/mammoth.browser.min.js']){
 assert.equal(digest(join(vendorStage,path)),digest(join('shared-vendor',path)),'Retain offline dependency '+path);
}
console.log('Android staging preserved',exact,'course assets and all',fonts.length,'KaTeX WOFF2 faces.');
