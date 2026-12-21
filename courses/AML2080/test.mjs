import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import course from './index.mjs';
import {planeWall,enclosureFlux,wallFilms} from './models.mjs';
const near=(x,y,tol=1e-8)=>assert.ok(Math.abs(x-y)<tol,`Expected ${x} near ${y}`);
assert.equal(course.code,'AML2080');assert.equal(course.credits,3);assert.deepEqual(course.ltp,[3,0,0]);assert.deepEqual(course.components,['LEC']);
assert.equal(course.syllabus.length,19);assert.equal(course.chapters.length,1);assert.equal(course.chapters[0].id,course.syllabus[0].id);
assert.equal(new Set(course.syllabus.flatMap(c=>[c.id,...c.topics.map(t=>t.id)])).size,course.syllabus.reduce((n,c)=>n+1+c.topics.length,0));
for(const c of course.chapters){assert.ok(c.sections.every(([i,h],j)=>Number.isInteger(i)&&i>=0&&i<c.blocks.length&&h&&(!j||i>c.sections[j-1][0])));assert.equal(new Set(c.formulas.map(f=>f.id)).size,c.formulas.length);assert.equal(new Set(c.practice.map(q=>q.id)).size,c.practice.length);for(const b of c.blocks.filter(b=>b.kind==='diagram')){const u=new URL('../../'+b.value,import.meta.url);assert.ok(existsSync(u));assert.match(readFileSync(u,'utf8'),/<svg/);}for(const b of c.blocks.filter(b=>b.kind==='quiz'))assert.ok(JSON.parse(b.value).answer);}
assert.equal(course.chapters[0].formulas.length,10);assert.equal(course.chapters[0].practice.length,7);
assert.equal(course.practiceMeta[0].length,7);
near(planeWall(.01,.04,.8,340,300).temperature,330);near(planeWall(0,.04,.8,340,300).flux,800);
assert.equal(planeWall(.02,.04,.8,300,300).flux,0);assert.equal(planeWall(.04,.04,.8,340,300).temperature,300);
near(enclosureFlux(350,300,.8),313.288,.03);assert.equal(enclosureFlux(300,300,1),0);assert.equal(enclosureFlux(350,300,0),0);assert.equal(enclosureFlux(300,350,1),-enclosureFlux(350,300,1));
near(wallFilms(1,.1,.5,10,20,350,290).Q,171.42857142857);near(wallFilms(1,.1,.5,10,20,350,290).T2,298.5714285714);
assert.throws(()=>planeWall(0,0,1,340,300),RangeError);assert.throws(()=>enclosureFlux(300,300,1.1),RangeError);assert.throws(()=>wallFilms(1,.1,.5,0,20,350,290),RangeError);
const spec=course.visualizations[0];near(spec[10](.04,.8),800);near(spec[10](.08,.8),400);near(spec[10](.04,1.6),1600);
console.log('AML2080 phase-one content, offline asset and model checks passed.');
