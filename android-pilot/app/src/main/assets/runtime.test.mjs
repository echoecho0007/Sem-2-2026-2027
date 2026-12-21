import assert from 'node:assert/strict';
import course from '../../../../../courses/AML2050/index.mjs';
import {schedule,statistics,teachingDay,simulate,conflicts} from './attendance-core.mjs';
import {chapterSections as buildSections} from './notes-structure.mjs';
import {modules,sections as sectionMetadata} from '../../../../../courses/AML2050/structure.mjs';
import {textbookLessons,textbookExercises} from '../../../../../courses/AML2050/book-content.mjs';
import {enrichment} from '../../../../../courses/AML2050/enrichment.mjs';
const chapterSections=(c,i)=>buildSections(c,sectionMetadata[i],[...enrichment[i],...textbookLessons[i]]);
import katex from 'katex';
assert.equal(teachingDay('2027-01-09'),2);assert.equal(teachingDay('2027-04-13'),4);assert.equal(teachingDay('2027-04-29'),5);
for(const d of ['2027-01-14','2027-01-29','2027-02-22','2027-03-12','2027-03-23','2027-04-19','2027-04-30'])assert.equal(teachingDay(d),null,d);
const slots=[{id:'a',day:2,time:'09:00',component:'Lecture'}];
const rows=schedule(slots);assert(rows.some(r=>r.date==='2027-01-09'));assert(!rows.some(r=>r.date==='2027-04-13'));
const sample=[{status:'present'},{status:'present'},{status:'absent'},{status:'excused'},{status:'cancelled'},{status:'unmarked',date:'2027-04-29'},{status:'unmarked',date:'2027-04-29'}];let s=statistics(sample,'2027-04-01',80);assert.equal(s.n,3);assert.equal(s.required,2);assert.equal(s.safe,0);assert.equal(s.possible,true);assert.equal(statistics(sample,'2027-04-01',100).possible,false);assert.equal(statistics([],'2027-04-01',80).percent,null);
const old=schedule([],{'old':{status:'present',snapshot:{date:'2027-01-04',time:'09:00',component:'Lecture'}}});assert.equal(old[0].archived,true);
let n=0;for(const [i,c] of course.chapters.entries()){const sections=chapterSections(c,i);assert(sections.length>=4);assert.equal(sections.flatMap(s=>s.items).filter(b=>b.kind!=='component').length,c.blocks.filter(b=>b.kind!=='quiz').length);for(const tex of [...c.blocks.filter(b=>b.kind==='math').map(b=>b.value),...c.formulas.map(f=>f.tex)]){katex.renderToString(tex,{throwOnError:true,strict:'ignore',displayMode:true});n++}}
let inline=0,extra=0;
for(const [i,c] of course.chapters.entries()){
 for(const b of [...c.blocks,...enrichment[i].flatMap(x=>x.blocks)]){
  if(b.kind==='math'&&!c.blocks.includes(b)){katex.renderToString(b.value,{throwOnError:true,strict:'ignore'});extra++}
  if(b.kind==='text')for(const match of b.value.matchAll(/\\\(([\s\S]*?)\\\)/g)){katex.renderToString(match[1],{throwOnError:true,strict:'ignore'});inline++}
 }
 const sectionIds=new Set(chapterSections(c,i).flatMap(s=>s.items).map(b=>b.id));assert.equal(sectionIds.size,chapterSections(c,i).flatMap(s=>s.items).length)
}
assert.equal(enrichment.flat().length,28);console.log('PASS: '+inline+' authored inline and '+extra+' additional display expressions; 28 structured components');
assert.equal(modules.at(-1).end,14);console.log('PASS: calendar exceptions, attendance edge cases, section coverage, '+n+' KaTeX expressions');

import {figures,additionalLabs} from '../../../../../courses/AML2050/book-figures.mjs';
assert.equal(figures.flat().length,140);assert.equal(additionalLabs.flat().length,28);
for(let i=0;i<14;i++){const count=sectionMetadata[i].length;for(const f of figures[i]){assert(f.section>=0&&f.section<count);assert(f.series.length&&f.title&&f.caption)}for(const l of additionalLabs[i])assert(l.section<count)}
const sim=simulate(s,1,1,2,1,60);assert.equal(sim.left,1);assert.equal(sim.yes,1);assert.equal(sim.no,1);assert.equal(sim.possible,true);assert.equal(sim.safe,0);
assert.equal(statistics([{status:'excused'}],'2027-01-01',75,'present').percent,100);
assert.equal(statistics([{status:'excused'}],'2027-01-01',75,'absent').percent,0);
assert.equal(statistics([{status:'excused'}],'2027-01-01',75,'exclude').percent,null);
assert.equal(conflicts([{id:'a',day:1,time:'09:00',end:'10:00'}],{id:'b',day:1,time:'09:30',end:'10:30'}).length,1);
assert.equal(conflicts([{id:'a',day:1,time:'09:00',end:'10:00'}],{id:'b',day:1,time:'10:00',end:'11:00'}).length,0);
assert(!schedule([{id:'a',day:2,time:'09:00',from:'2027-02-01'}]).some(r=>r.date==='2027-01-09'));
assert(!schedule(slots,{},[],{'2027-01-09':null}).some(r=>r.date==='2027-01-09'));
console.log('PASS: figure/lab section mappings, attendance policy, simulator and schedule overrides');

import {readFileSync} from 'node:fs';
const baseline=JSON.parse(readFileSync(new URL('../../../../../courses/AML2050/excellence-baseline.json',import.meta.url),'utf8'));
const proseWords=bs=>bs.filter(b=>b.kind==='text').map(b=>b.value.replace(/\\\([\s\S]*?\\\)/g,' ').replace(/\\\[[\s\S]*?\\\]/g,' ')).join(' ').match(/[\p{L}][\p{L}\p{M}'’-]*/gu)?.length??0;
let newMath=0,newInline=0;
for(const [i,c] of course.chapters.entries()){
 const additions=textbookLessons[i],qs=textbookExercises[i];
 const ids=new Set(additions.map(x=>x.id));assert.equal(ids.size,additions.length);
 assert.equal(new Set(qs.map(x=>x.id)).size,qs.length);
 for(const lesson of additions){assert(sectionMetadata[i].some(([start])=>start===lesson.section),lesson.id);for(const b of lesson.blocks){if(b.kind==='math'){katex.renderToString(b.value,{throwOnError:true,strict:'ignore'});newMath++}if(b.kind==='text')for(const m of b.value.matchAll(/\\\(([\s\S]*?)\\\)/g)){katex.renderToString(m[1],{throwOnError:true,strict:'ignore'});newInline++}}}
 for(const q of qs)for(const txt of [q.question,q.hint,q.answer])for(const m of txt.matchAll(/\\\(([\s\S]*?)\\\)/g)){katex.renderToString(m[1],{throwOnError:true,strict:'ignore'});newInline++}
 const after=proseWords([...c.blocks,...enrichment[i].flatMap(x=>x.blocks),...additions.flatMap(x=>x.blocks)]);
 console.log('BOOK AUDIT',JSON.stringify({chapter:i+1,baseline:baseline.chapters[i].words,after,ratio:after/baseline.chapters[i].words,examples:additions.filter(x=>x.type==='Worked example').length,exercises:qs.length,figures:figures[i].length,labs:additionalLabs[i].length+1}));
}
console.log('PASS: new textbook expressions '+newMath+' display and '+newInline+' inline; all authored chapter links resolve');

import {eulerModel,escapeModel,explorers} from '../../../../../courses/AML2050/tutoring/ode-explorers.mjs';
import {sessions} from '../../../../../courses/AML2050/tutoring/ch01.mjs';
assert.equal(sessions.length,4);
assert.equal(sessions.flatMap(s=>s.checkpoints).length,6);
assert.equal(eulerModel(1,1,1).approx,2);
assert(eulerModel(1,1,40).error<eulerModel(1,1,4).error);
assert.equal(eulerModel(-1,0,10).exact,0);
assert.equal(escapeModel(1,1).pole,1);
assert.equal(escapeModel(1,-1).left,-1);
assert(Number.isNaN(escapeModel(1,1).value(2)));
assert.equal(escapeModel(0,2).value(10),2);
for(const [id,spec] of Object.entries(explorers)){const p=Object.fromEntries(spec.params.map(([key,l,a,b,c,v])=>[key,v]));const fig=spec.model(p);katex.renderToString(fig.tex,{throwOnError:true,strict:'ignore'});assert(fig.x1>fig.x0&&fig.y1>fig.y0,id);assert(fig.series.every(s=>typeof s.fn==='function'))}
console.log('PASS: guided ODE sessions, multi-parameter explorer mathematics and checkpoint schema');

import {pathModel,linearModel} from '../../../../../courses/AML2050/tutoring/ode-explorers.mjs';
import {sessions as ch2Sessions} from '../../../../../courses/AML2050/tutoring/ch02.mjs';
assert.equal(ch2Sessions.length,4);
assert.equal(ch2Sessions.flatMap(s=>s.checkpoints).length,6);
for(const a of [-2,0,1.5])for(const b of [-1,0,2])for(const d of [-1,0,1]){const r=pathModel(a,b,d);assert(Math.abs(r.xy-r.yx-r.difference)<1e-10);assert(Math.abs(r.first(2)-r.xy)<1e-10);assert(Math.abs(r.second(2)-r.yx)<1e-10)}
assert.equal(linearModel(0,2,1,4).total,9);
assert(Math.abs(linearModel(1,2,0,4).total-2*(1-Math.exp(-4)))<1e-12);
assert(Math.abs(linearModel(1e-9,2,1,4).total-9)<1e-6);
console.log('PASS: line-integral circulation and linear response models, including zero-feedback limit');

import {oscillatorModel,gainModel} from '../../../../../courses/AML2050/tutoring/ode-explorers.mjs';
import {sessions as ch3Sessions} from '../../../../../courses/AML2050/tutoring/ch03.mjs';
import {tutoringRevision} from '../../../../../courses/AML2050/tutoring/revision.mjs';
assert.equal(ch3Sessions.length,5);assert.equal(ch3Sessions.flatMap(s=>s.checkpoints).length,6);
for(const z of [0,.5,1,1.5,2]){const initial=oscillatorModel(1.2,z,1,-.5,0);assert(Math.abs(initial.x-1)<1e-12);assert(Math.abs(initial.v+.5)<1e-12);let prev=initial.energy;for(let i=1;i<=100;i++){const v=oscillatorModel(1.2,z,1,-.5,i/10);assert(v.energy<=prev+1e-10);if(z===0)assert(Math.abs(v.energy-initial.energy)<1e-10);prev=v.energy}}
assert(Math.abs(gainModel(.2,1).gain-2.5)<1e-12);assert.equal(gainModel(1,1).peak,0);
for(const v of [...tutoringRevision[0].sections.map(s=>s.text),...Object.values(tutoringRevision[0].challenge)])for(const m of v.matchAll(/\\\(([\s\S]*?)\\\)/g))katex.renderToString(m[1],{throwOnError:true,strict:'ignore'});
console.log('PASS: all damping regimes, energy nonincrease, frequency response and cumulative ODE revision');

import {outcomeModel,regionModel,bayesModel,probabilityExplorers} from '../../../../../courses/AML2050/tutoring/probability-explorers.mjs';
for(const p of [0,.2,.5,1])for(const q of [0,.3,1]){const r=outcomeModel(p,q);assert(Math.abs(r.ordered.reduce((s,x)=>s+x,0)-1)<1e-12);assert(Math.abs(r.count.reduce((s,x)=>s+x,0)-1)<1e-12);for(const t of [0,.5,1]){const m=regionModel(p,q,t);assert(m.regions.every(x=>x>=-1e-12));assert(Math.abs(m.regions.reduce((s,x)=>s+x,0)-1)<1e-12);assert(m.c>=m.lo-1e-12&&m.c<=m.hi+1e-12)}}
assert.equal(bayesModel(.3,0,0).posterior,null);assert(Math.abs(bayesModel(.1,.4,.02).posterior-20/29)<1e-12);assert(Math.abs(bayesModel(.3,.5,.5).posterior-.3)<1e-12);
for(const s of Object.values(probabilityExplorers)){const p=Object.fromEntries(s.params.map(([key,l,a,b,c,v])=>[key,v]));katex.renderToString(s.model(p).tex,{throwOnError:true,strict:'ignore'})}
console.log('PASS: elementary masses, feasible intersections, zero-evidence conditioning and Bayes updates');

import {lossModel,binomialMass,hyperMass,poissonMass,uniformModel,lifetimeModel,normalCDF} from '../../../../../courses/AML2050/tutoring/probability-explorers.mjs';
const near=(a,b,e=1e-10)=>assert(Math.abs(a-b)<e, a+' != '+b);
for(const a of [0,.2,1])for(const b of [0,.5,1]){const r=lossModel(a,b,3);near(r.weights.reduce((s,x)=>s+x,0),1);near(r.loss,r.variance+(3-r.mean)**2)}
for(const n of [1,10,20])for(const K of [0,8,20]){near(Array.from({length:21},(_,k)=>hyperMass(20,K,n,k)).reduce((s,x)=>s+x,0),1);near(Array.from({length:21},(_,k)=>binomialMass(n,K/20,k)).reduce((s,x)=>s+x,0),1)}
near(hyperMass(20,8,20,8),1);
near(Array.from({length:80},(_,k)=>poissonMass(5,k)).reduce((s,x)=>s+x,0),1);
near(uniformModel(0,.2,0).pdf,5);near(uniformModel(0,.2,0).cdf,.5);
near(lifetimeModel(2,1,3,2).survival,lifetimeModel(2,1,3,2).residual);
assert(lifetimeModel(2,2,3,2).residual<lifetimeModel(2,2,3,2).survival);
near(normalCDF(0),.5);near(normalCDF(1),.841344746,1e-6);near(normalCDF(-2)+normalCDF(2),1);
for(const s of Object.values(probabilityExplorers)){const p=Object.fromEntries(s.params.map(([key,l,a,b,c,v])=>[key,v]));const f=s.model(p);katex.renderToString(f.tex,{throwOnError:true,strict:'ignore'});assert(f.x1>f.x0&&f.y1>f.y0)}
for(const v of [...tutoringRevision[1].sections.map(s=>s.text),...Object.values(tutoringRevision[1].challenge)])for(const m of v.matchAll(/\\\(([\s\S]*?)\\\)/g))katex.renderToString(m[1],{throwOnError:true,strict:'ignore'});
console.log('PASS: discrete mass normalization, finite population limit, density units, survival memorylessness and normal CDF checks');

import {tankModel,fluxModel,compactPulse,waveModel,heatModeModel,pdeExplorers} from '../../../../../courses/AML2050/tutoring/pde-explorers.mjs';
near(tankModel(60,3,2,.5,0).mass,30);near(tankModel(60,3,2,.5,0).rate,4.5);near(tankModel(60,0,2,.5,100).c,.5);
for(const a of [-2,0,1])for(const b of [-1,0,2]){const m=fluxModel(a,b,1.5,.75);near(m.total,m.verticalFaces+m.horizontalFaces);near(m.total,4*1.5*.75*m.divergence)}
for(const x of [-2,-.5,0,.5,2])near(waveModel(1,0,1,x),compactPulse(x,1));
near(waveModel(1,2,1,2),.5);near(waveModel(1,2,1,0),0);near(waveModel(1,2,1,4),0);
for(const k of [2,4,6]){const m0=heatModeModel(.5,0,k,0),m1=heatModeModel(.5,1,k,0);assert(m1.energy<m0.energy);near(m1.high/m1.low,.5*Math.exp(-.5*(k*k-1)))}
for(const s of Object.values(pdeExplorers)){const p=Object.fromEntries(s.params.map(([key,l,a,b,c,v])=>[key,v]));const f=s.model(p);katex.renderToString(f.tex,{throwOnError:true,strict:'ignore'});assert(f.x1>f.x0&&f.y1>f.y0)}
console.log('PASS: inventory balance, flux divergence, compact wave propagation and heat-mode decay');

import {robinModel,harmonicModel} from '../../../../../courses/AML2050/tutoring/pde-explorers.mjs';
for(const h of [0,2,20]){const m=robinModel(2,4,h,80,20);near(m.value(0),80);near(m.flux,m.convective);near(m.value(2),m.end)}
near(robinModel(2,4,2,80,20).end,50);near(robinModel(2,4,0,80,20).end,80);
for(const n of [1,4,8]){const m=harmonicModel(Math.PI,1,n,2);near(m.value(0,.5),0);near(m.value(Math.PI,.5),0);near(m.value(.7,0),0);near(m.value(.7,1),2*Math.sin(n*.7))}
assert(harmonicModel(Math.PI,1,4,1).attenuation(.5)<harmonicModel(Math.PI,1,1,1).attenuation(.5));
for(const s of Object.values(pdeExplorers)){const p=Object.fromEntries(s.params.map(([key,l,a,b,c,v])=>[key,v]));const f=s.model(p);katex.renderToString(f.tex,{throwOnError:true,strict:'ignore'});assert(f.x1>f.x0&&f.y1>f.y0);if(f.secondary)assert(f.secondary.x1>f.secondary.x0&&f.secondary.y1>f.secondary.y0)}
for(const v of [...tutoringRevision[2].sections.map(s=>s.text),...Object.values(tutoringRevision[2].challenge)])for(const m of v.matchAll(/\\\(([\s\S]*?)\\\)/g))katex.renderToString(m[1],{throwOnError:true,strict:'ignore'});
console.log('PASS: Robin flux equality, harmonic plate boundaries and spatial attenuation, cumulative revision III');

import {spectrumModel,parabolaCoefficient,parabolaModel,squarePartial,gibbsModel,rampPartial,transformExplorers} from '../../../../../courses/AML2050/tutoring/transform-explorers.mjs';
for(const L of [1,3,5])for(const n of [0,1,5]){const a=spectrumModel(0,L,n),b=spectrumModel(1,L,n),c=spectrumModel(2,L,n);near(a.value(0),0);near(a.value(L),0);near(b.k*Math.sin(b.k*L),0);near(c.value(0),0);near(c.k*Math.cos(c.k*L),0)}
near(spectrumModel(1,3,0).lambda,0);near(parabolaCoefficient(2),0);
assert(parabolaModel(10,.5,0).error<parabolaModel(1,.5,0).error);
near(squarePartial(10,0),0);near(gibbsModel(50).overshoot,.08949,1e-4);assert(gibbsModel(50).error<gibbsModel(1).error);
near(rampPartial(0,20,Math.PI),0);assert(Math.abs(rampPartial(1,40,Math.PI)-Math.PI)<.02);
for(const s of Object.values(transformExplorers)){const p=Object.fromEntries(s.params.map(([key,l,a,b,c,v])=>[key,v]));const f=s.model(p);katex.renderToString(f.tex,{throwOnError:true,strict:'ignore'});assert(f.x1>f.x0&&f.y1>f.y0)}
for(const v of [...tutoringRevision[3].sections.map(s=>s.text),...Object.values(tutoringRevision[3].challenge)])for(const m of v.matchAll(/\\\(([\s\S]*?)\\\)/g))katex.renderToString(m[1],{throwOnError:true,strict:'ignore'});
console.log('PASS: boundary spectra, modal projection residual, Gibbs limit and half-range expansions');

import {pulseTransform,overlapLength,gaussianEvolution,weightModel,pulseResponseModel,erfcApprox,delayedHeatModel} from '../../../../../courses/AML2050/tutoring/transform-explorers.mjs';
near(pulseTransform(1,2,0).real,1);near(pulseTransform(2,3,Math.PI/2).magnitude,0);near(pulseTransform(1,0,1).magnitude,pulseTransform(1,2,1).magnitude);
near(overlapLength(1,1,0),2);near(overlapLength(1,2,0),2);near(overlapLength(1,1,3),0);near(overlapLength(1,2,2),1);
near(gaussianEvolution(1,.5,2).variance,3);near(gaussianEvolution(1,.5,2).spectrum(0),1);
near(weightModel(1,1,4).integral,4);assert(!weightModel(1,1,4).converges);near(weightModel(1,2,4).limit,1);
near(pulseResponseModel(0,2,1,3,5),6);near(pulseResponseModel(1,2,1,3,1),0);near(pulseResponseModel(1,2,1,3,4),2*(1-Math.exp(-3)));near(pulseResponseModel(1,2,1,3,5),2*(1-Math.exp(-3))*Math.exp(-1));
near(erfcApprox(0),1);near(erfcApprox(1),.157299207,1e-6);near(delayedHeatModel(.5,2,1,0,0),0);near(delayedHeatModel(.5,2,1,2,0),2);
for(const s of Object.values(transformExplorers)){const p=Object.fromEntries(s.params.map(([key,l,a,b,c,v])=>[key,v]));const f=s.model(p);katex.renderToString(f.tex,{throwOnError:true,strict:'ignore'});assert(f.x1>f.x0&&f.y1>f.y0);if(f.secondary)assert(f.secondary.x1>f.secondary.x0&&f.secondary.y1>f.secondary.y0)}
assert.equal(tutoringRevision.length,5);
for(const v of [...tutoringRevision[4].sections.map(s=>s.text),...Object.values(tutoringRevision[4].challenge)])for(const m of v.matchAll(/\\\(([\s\S]*?)\\\)/g))katex.renderToString(m[1],{throwOnError:true,strict:'ignore'});
console.log('PASS: Fourier shift and pulse zeros, convolution overlap, Gaussian diffusion, Laplace convergence, causal switching and half-line heat');
