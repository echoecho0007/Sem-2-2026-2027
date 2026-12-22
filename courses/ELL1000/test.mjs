import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import course from './index.mjs';
import {ohmicCurrent,loadedDivider,normalizedLoadPower,firstOrder,rcResponse,rlResponse,solveResistorNetwork,rcPlot,rlPlot,sinusoidPhase,displacementPF,seriesResonance,seriesRLC} from './models.mjs';
let count=0;
const check=(name,fn)=>{fn();count++;console.log('PASS '+name);};
const near=(a,b,tol=1e-10)=>assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(a),Math.abs(b)),`${a} != ${b}`);
check('course identity and registration contract',()=>{
 assert.equal(course.code,'ELL1000');assert.deepEqual(course.ltp,[2,1,2]);assert.equal(course.syllabus.length,11);assert.equal(course.chapters.length,11);
 assert.equal(course.syllabus.filter(s=>s.status.includes('transcript-integrated')).length,course.chapters.length);
 assert.equal(course.sections.length,course.chapters.length);assert.equal(course.exercises.length,course.chapters.length);
 assert.equal(course.visualizations.length,4);assert.equal(course.firstLabSection.length,course.visualizations.length);assert.equal(course.additionalLabs.length,course.visualizations.length);for(let i=0;i<course.visualizations.length;i++){assert.ok(course.firstLabSection[i]>=0&&course.firstLabSection[i]<course.sections[i].length);for(const lab of course.additionalLabs[i])assert.ok(lab.section>=0&&lab.section<course.sections[i].length);}
});
check('ordered topics, text/math/diagram contract and stable globally unique IDs',()=>{
 const allIds=[],allQuestions=[],allFormulaIds=[];
 for(const [i,c] of course.chapters.entries()){
  const s=course.syllabus[i];assert.equal(c.id,s.id);allIds.push(c.id);
  assert.ok(c.sections.length>=s.topics.length);assert.equal(new Set(c.sections.map(x=>x[2])).size,c.sections.length);
  assert.ok(c.sections.every(([j],k)=>c.blocks[j]?.type==='Section'&&(k===0||j>c.sections[k-1][0])));
  if(c.topics){assert.deepEqual(c.topics.map(t=>t.id),s.topics.map(t=>t.id));allIds.push(...c.topics.map(t=>t.id));}
  for(const b of c.blocks){
   assert.ok(['text','math','diagram','subheading','table','artifact','component'].includes(b.kind));assert.ok(b.kind==='component'?b.blocks.length:b.value.trim());
   if(b.kind==='diagram'){
    assert.ok(b.value.startsWith('courses/ELL1000/assets/'));const filepath=new URL(b.value.replace('courses/ELL1000/','./'),import.meta.url);
    assert.ok(existsSync(filepath));const content=readFileSync(filepath,'utf8');assert.ok(content.includes('<svg'));assert.ok(!/<script|<image|https?:\/\/(?!www\.w3\.org\/2000\/svg)/i.test(content));
   }
  }
  for(const f of c.formulas){assert.equal(f.chapterId,c.id);for(const k of ['id','name','tex','variables','units','conditions','example'])assert.ok(f[k]);allFormulaIds.push(f.id);}
  for(const q of c.practice){assert.equal(q.chapterId,c.id);assert.ok(q.marks>0);assert.ok(q.question&&q.answer&&q.hint&&q.type&&q.difficulty);allQuestions.push(q.id);}
  for(const id of c.tutorials??[])assert.ok(c.practice.some(q=>q.id===id));
  assert.ok(c.shortNotes);assert.strictEqual(course.exercises[i],c.practice);
 }
 for(const ids of [allIds,allQuestions,allFormulaIds])assert.equal(ids.length,new Set(ids).size);
 assert.deepEqual(course.practiceQuestions.map(q=>q.id),allQuestions);assert.equal(course.revisionGuides.length,11);assert.equal(course.revisionGroups.length,4);assert.deepEqual(course.revisionGroups.flatMap(r=>r.chapterIds),course.chapters.map(c=>c.id));assert.ok(course.revisionGroups[0].notes.length>=3);
});
check('ohmic graph numeric checks',()=>{for(const [v,r,out] of [[3,2,1.5],[-3,2,-1.5],[0,5,0],[3,.5,6],[3,5,.6]])near(ohmicCurrent(v,r),out);assert.throws(()=>ohmicCurrent(3,0),RangeError);});
check('loaded divider exact values and limiting behavior',()=>{
 near(loadedDivider(0,2),0);near(loadedDivider(2,2),5/3);near(loadedDivider(4,1,4,5),10/3);
 near(loadedDivider(1e9,2),2.5,1e-8);assert.ok(loadedDivider(3,1)>loadedDivider(3,2));assert.ok(loadedDivider(8,2)>loadedDivider(3,2));assert.throws(()=>loadedDivider(-1,2),RangeError);
});
check('maximum power ratio equality and reciprocal symmetry',()=>{near(normalizedLoadPower(0),0);near(normalizedLoadPower(1),1);near(normalizedLoadPower(3),.75);near(normalizedLoadPower(1/3),.75);for(let x=.1;x<=10;x+=.1){assert.ok(normalizedLoadPower(x)<=1+1e-12);near(normalizedLoadPower(x),normalizedLoadPower(1/x));}});
check('nodal two-node textbook-type worked example and exact power balance',()=>{
 const sol=solveResistorNetwork({resistors:[{a:'a',b:'g',R:2000},{a:'b',b:'g',R:4000},{a:'a',b:'b',R:2000}],known:{g:0},injections:{a:.003,b:-.001}});
 near(sol.voltages.a,3.5);near(sol.voltages.b,1);near(sol.branchCurrents[0].i,.00175);near(sol.branchCurrents[1].i,.00025);near(sol.branchCurrents[2].i,.00125);near(sol.residuals.a,0);near(sol.residuals.b,0);
 const watts=sol.branchCurrents.reduce((p,e)=>p+(sol.voltages[e.a]-sol.voltages[e.b])*e.i,0);near(watts,.0095);
});
check('nodal fixed source and injection example, loading cross-check',()=>{
 const sol=solveResistorNetwork({resistors:[{a:'src',b:'x',R:2000},{a:'x',b:'g',R:3000}],known:{g:0,src:6},injections:{x:.001}});near(sol.voltages.x,4.8);near(sol.residuals.x,0);
 const div=solveResistorNetwork({resistors:[{a:'src',b:'o',R:2000},{a:'o',b:'g',R:2000},{a:'o',b:'g',R:3000}],known:{g:0,src:5}});near(div.voltages.o,loadedDivider(3,2));
});
check('nodal rejection of floating component, invalid resistor, empty reference and isolated injection',()=>{
 assert.throws(()=>solveResistorNetwork({resistors:[{a:'a',b:'b',R:1000}],known:{g:0}}),RangeError);
 assert.throws(()=>solveResistorNetwork({resistors:[{a:'a',b:'g',R:0}],known:{g:0}}),RangeError);
 assert.throws(()=>solveResistorNetwork({resistors:[{a:'a',b:'g',R:1000}],known:{}}),RangeError);
 assert.throws(()=>solveResistorNetwork({resistors:[{a:'a',b:'g',R:1000}],known:{g:0},injections:{b:1}}),RangeError);
});
check('first-order initial value, final limit, monotonicity and invalid parameters',()=>{
 near(firstOrder(0,2,-4,.2),2);near(firstOrder(.2,2,-4,.2),-4+6/Math.E);near(firstOrder(10,2,-4,.2),-4);
 near(firstOrder(1,3,3,2),3);assert.throws(()=>firstOrder(-1,0,1,1),RangeError);assert.throws(()=>firstOrder(1,0,1,0),RangeError);
});
check('RC worked example and KVL, including nonzero initial voltage',()=>{
 const a={v0:1,vf:5,R:2000,C:100e-6};const initial=rcResponse({...a,t:0});near(initial.v,1);near(initial.i,.002);near(initial.tau,.2);
 const one=rcResponse({...a,t:.2});near(one.v,5-4/Math.E);near(one.i,.002/Math.E);near(one.v+a.R*one.i,5);near(one.energy,.5*a.C*one.v**2);
 near(rcResponse({...a,t:.2*Math.log(4)}).v,4);near(rcPlot(.2,2),one.v);
});
check('RL worked example and KVL, including signed initial current',()=>{
 const a={i0:.005,vs:2,R:100,L:.5};let z=rlResponse({...a,t:0});near(z.i,.005);near(z.v,1.5);near(z.tau,.005);
 z=rlResponse({...a,t:.005});near(z.i,.02-.015/Math.E);near(z.v,1.5/Math.E);near(z.v+a.R*z.i,2);near(rlPlot(.005,100),z.i*1000);
 const signed=rlResponse({t:0,i0:-.01,vs:1.2,R:40,L:.2});near(signed.i,-.01);near(signed.v,1.6);
});
check('source-free RC and RL energy conservation via numerical integration',()=>{
 for(const item of [{dt:.2/500,stop:2,energy:.5*100e-6*4**2,p:t=>2000*rcResponse({t,v0:4,vf:0,R:2000,C:100e-6}).i**2},{dt:.005/500,stop:.05,energy:.5*.5*.02**2,p:t=>100*rlResponse({t,i0:.02,vs:0,R:100,L:.5}).i**2}]){
  let integral=0;for(let t=item.dt/2;t<item.stop;t+=item.dt)integral+=item.p(t)*item.dt;
  assert.ok(Math.abs(integral/item.energy-1)<2e-6);
 }
});
check('nonzero-voltage RC energy balance and mutual-inductance exercise',()=>{
 const C=100e-6,v0=4,vf=1;const source=C*vf*(vf-v0),stored=.5*C*(vf**2-v0**2),loss=.5*C*(vf-v0)**2;near(source,stored+loss);near(loss,.00045);
 const L1=.2,L2=.8,M=.5*Math.sqrt(L1*L2),i1=.1,i2=.05;near(M,.2);near(.5*L1*i1*i1+M*i1*i2+.5*L2*i2*i2,.003);near(L1+L2+2*M,1.4);
});
check('every interactive graph finite and within bounds at endpoints and slider extremes',()=>{
 for(const spec of [...course.visualizations,...course.additionalLabs.flatMap(labs=>labs.map(l=>l.spec))]){const [title,param,pmin,pmax,step,initial,xmin,xmax,ymin,ymax,fn]=spec;
 assert.ok(title&&param&&step>0&&initial>=pmin&&initial<=pmax&&xmin<xmax&&ymin<ymax);
 for(const p of [pmin,initial,pmax])for(let k=0;k<=100;k++){const x=xmin+(xmax-xmin)*k/100;const y=fn(x,p);assert.ok(Number.isFinite(y)&&y>=ymin-1e-10&&y<=ymax+1e-10);}
 }
});
check('AC phase, sinusoidal RMS, PF and limiting cases',()=>{
 near(sinusoidPhase(0,60),.5);near(sinusoidPhase(Math.PI/3,-60),1);near(displacementPF(45),Math.SQRT1_2);near(displacementPF(-45),Math.SQRT1_2);near(displacementPF(90),0);assert.throws(()=>displacementPF(91),RangeError);
 let ms=0;for(let n=0;n<1000;n++)ms+=sinusoidPhase(2*Math.PI*n/1000,37)**2/1000;near(ms,.5);
});
check('series RLC exact worked example and complex power',()=>{
 const z=seriesRLC({omega:1000,R:100,L:.2,C:10e-6,voltageRms:2});
 near(z.reactance,100);near(z.magnitude,100*Math.SQRT2);near(z.phase,Math.PI/4);near(z.current,.01*Math.SQRT2);near(z.P,.02);near(z.Q,.02);near(z.apparent,Math.sqrt(.0008));near(z.powerFactor,Math.SQRT1_2);near(z.P**2+z.Q**2,z.apparent**2);
 const v=seriesRLC({omega:1000,R:100,L:.1,C:10e-6,voltageRms:2});near(v.reactance,0);near(v.current,.02);near(v.powerFactor,1);near(v.omega0,1000);
});
check('resonance curve and exact half-power roots',()=>{
 for(const q of [.5,1,2,8]){near(seriesResonance(0,q),0);near(seriesResonance(1,q),1);near(seriesResonance(.5,q),seriesResonance(2,q));const d=Math.sqrt(1+4*q*q),lo=(d-1)/(2*q),hi=(d+1)/(2*q);near(lo*hi,1);near(hi-lo,1/q);near(seriesResonance(lo,q),Math.SQRT1_2);near(seriesResonance(hi,q),Math.SQRT1_2);}
 assert.ok(seriesResonance(.8,5)<seriesResonance(.8,1));assert.throws(()=>seriesResonance(-1,2),RangeError);
});
console.log(`${count} ELL1000 named test groups passed`);

import {createHash} from 'node:crypto';
import {transcripts,artifactRegistry} from './studio/course.mjs';
import {artifactConfigs,computeArtifact} from './studio/artifacts.mjs';
check('complete source transcript integrity and all extracted chapter blocks in order',()=>{
 const hashes=transcripts.map((raw,i)=>createHash('sha256').update(readFileSync(new URL('./transcript/ch'+String(i+1).padStart(2,'0')+'.txt',import.meta.url))).digest('hex'));
 assert.deepEqual(hashes,transcripts.map(c=>c.sourceSha256));assert.equal(hashes.length,11);
 for(const [i,raw] of transcripts.entries()){let last=0;for(const b of raw.blocks){if(b.sourceLine){assert.ok(b.sourceLine>=last);last=b.sourceLine;}}assert.ok(course.chapters[i].blocks.length>=raw.blocks.length);}
});
check('all interactive reconstructions registered, parameter extremes finite',()=>{
 assert.equal(artifactRegistry.size,80);let values=0;
 for(const c of artifactConfigs.flat()){const sets=[c.params.map(p=>p.value),c.params.map(p=>p.min),c.params.map(p=>p.max)];for(let i=0;i<c.params.length;i++){sets.push(c.params.map((p,j)=>i===j?p.min:p.value));sets.push(c.params.map((p,j)=>i===j?p.max:p.value));}
 for(const set of sets){for(const val of computeArtifact(c,set,{})){assert.ok(typeof val.value==='string'||Number.isFinite(val.value));values++;}for(const curve of c.series??[]){for(let j=0;j<=100;j++){const x=c.range[0]+(c.range[1]-c.range[0])*j/100;assert.ok(Number.isFinite(curve.fn(x,set)));values++;}}}
 }assert.ok(values>10000);
 const schmitt=artifactConfigs[9][2],state={};assert.equal(computeArtifact(schmitt,[0,40,10],state).at(-1).value,5);assert.equal(computeArtifact(schmitt,[2,40,10],state).at(-1).value,-5);assert.equal(computeArtifact(schmitt,[0,40,10],state).at(-1).value,-5);assert.equal(computeArtifact(schmitt,[-2,40,10],state).at(-1).value,5);
 const adc=artifactConfigs[9][4];assert.equal(computeArtifact(adc,[4,5,2.7],{}).find(x=>x.name==='Code').value,8);
});
check('preserve old progress and source draft question/formula IDs',()=>{
 for(const [i,ids] of [[0,[0,10,16,24,35,42]],[1,[0,13,22,39,44,52]],[2,[0,14,24,40,50]],[3,[0,11,21,28,37,46]]])for(const id of ids)assert.ok(course.sections[i].some(s=>s[2]===course.chapters[i].id+'-s'+id));
 assert.equal(course.practiceQuestions.length,324);
 assert.ok(course.chapters.every(c=>c.formulas.length&&c.practice.length));
});
console.log(count+' total named test groups passed');
