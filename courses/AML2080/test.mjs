import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import course from './index.mjs';
import {planeWall,enclosureFlux,wallFilms} from './models.mjs';
const near=(x,y,tol=1e-8)=>assert.ok(Math.abs(x-y)<tol,`Expected ${x} near ${y}`);
assert.equal(course.code,'AML2080');assert.equal(course.credits,3);assert.deepEqual(course.ltp,[3,0,0]);assert.deepEqual(course.components,['LEC']);
assert.equal(course.syllabus.length,14);assert.equal(course.chapters.length,14);assert.equal(course.chapters[0].id,course.syllabus[0].id);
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
console.log('AML2080 foundations, offline asset and model checks passed.');
import {plots} from './plots.mjs';
import {calculate,analyses,network,effectiveness} from './thermal.mjs';
import {courses} from '../registry.mjs';
import {extra} from './reference.mjs';
assert.equal(courses.length,7);
assert.equal(courses.find(c=>c.code==='AML2080'),course);
assert.equal(course.syllabus.flatMap(c=>c.topics).length,44);
assert.deepEqual(course.revisionSets.map(x=>x.ids.length),[3,3,3,3,2]);
assert.equal(course.practiceQuestions.length,117);
assert.equal(course.academicArtifactSpecs.length,19);
assert.equal(course.chapters.flatMap(c=>c.formulas).length,70);
const ids=new Set();
for(const obj of [...course.chapters,...course.syllabus.flatMap(c=>c.topics),...course.chapters.flatMap(c=>c.formulas),...course.practiceQuestions,...course.academicArtifactSpecs]){
 assert.ok(obj.id&&!ids.has(obj.id),obj.id);ids.add(obj.id);
}
for(const [i,c] of course.chapters.entries()){
 const s=course.syllabus[i];
 assert.equal(c.id,s.id);assert.equal(c.title,s.title);assert.equal(s.order,i+1);
 assert.ok(s.dependsOn.every(id=>course.chapters.slice(0,i).some(x=>x.id===id)));
 assert.ok(c.blocks.some(b=>b.kind==='diagram')&&c.sections.length>=5);
 assert.equal(c.practice.length,course.practiceMeta[i].length);
 assert.equal(course.exercises[i][0].type,'Tutorial');
 for(const f of c.formulas)for(const k of ['name','tex','variables','units','conditions','example','significance'])assert.ok(f[k]?.trim(),f.id+' '+k);
 for(const q of [...c.practice,...course.exercises[i]])assert.ok(q.answer&&q.question&&q.marks>0&&q.hint&&q.tags.length);
}
assert.ok(extra.every(r=>r.length===7));
for(const [key,p] of Object.entries(plots)){
 for(const a of [p[2],p[3],p[5]])for(let j=0;j<=240;j++){
  const y=p[10](p[6]+(p[7]-p[6])*j/240,a);
  assert.ok(Number.isFinite(y)&&y>=p[8]-1e-6&&y<=p[9]+1e-6,key+' '+y);
 }
}
near(plots.diffusion[10](1/Math.PI**2,1),Math.exp(-1));
near(plots.steady[10](1,4),300);near(plots.generation[10](0,50),325);
near(plots.fins[10](1,1),1/Math.cosh(1));near(plots.lumped[10](30,30),20+80/Math.E);
near(plots.transient[10](0,1),.594,.001);near(plots['semi-infinite'][10](20,100),.1572992,2e-7);
near(plots.convection[10](.25,4),8);near(plots.scaling[10](1,8),7.905);
near(plots.external[10](10000,1),66.4);near(plots.internal[10](0,200),20);
near(plots.natural[10](6,1),17.213,.001);near(plots.lmtd[10](1,1),100/Math.E**2);
near(effectiveness(2,.5),.7746003,1e-6);near(effectiveness(2,1),2/3);near(effectiveness(2,1-1e-12),2/3);
near(effectiveness(1,1,true),(1-Math.exp(-2))/2);
near(plots['view-factors'][10](.5,1),.25);near(plots['gas-radiation'][10](2,.5),1/Math.E);
assert.ok(plots.radiation[10](4.83,600)>plots.radiation[10](4,600));
for(const e of [.1,.6,1]){
 const {Q}=network([600,400,300],[e,.5,1],[2,3,4]);near(Q.reduce((a,b)=>a+b),0);
 near(network([300,300,300],[e,e,e],[1,1,1]).Q[1],0);
}
near(network([600,300,300],[1,1,1],[1,1,1]).Q[0],enclosureFlux(600,300,1));
assert.throws(()=>network([1,2,3],[1,1,1],[1,1,4]));
analyses.forEach((a,i)=>{assert.ok(calculate(i,a[2]));assert.throws(()=>calculate(i,['']))});
assert.ok(calculate(1,[1,1,1,10,100,350,300,1]).decision);
assert.ok(calculate(2,[1,1,1,.1,1]).decision);
console.log('14 chapters, 44 topics, 70 formulas, 117 questions, 19 plots and 5 analyses passed');
for(const chapter of course.chapters){
 const bank=course.practiceQuestions.filter(q=>q.tags.includes(chapter.id));
 for(const topic of chapter.topics)assert.ok(bank.some(q=>q.tags.includes(topic.id)),topic.id);
 assert.ok(bank.every(q=>q.tags.slice(1).every(id=>chapter.topics.some(t=>t.id===id))));
 assert.ok(chapter.formulas.every(f=>f.topicIds.every(id=>chapter.topics.some(t=>t.id===id))));
}
