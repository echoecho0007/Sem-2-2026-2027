import {createRequire} from 'node:module';import fs from 'node:fs';import path from 'node:path';const require=createRequire(import.meta.url);const k=require('../stage/katex/katex.min.js');
const root=path.resolve('shortnotes/src/courses');const valid=s=>{try{k.renderToString(s,{throwOnError:true,strict:'ignore',trust:false});return true}catch{return false}};
const breaks={
 'AML2050:1774':'Discrete PMF', 'AML2050:2113':'Transformed cumulative','AML2050:3248':'A fixed control','AML2050:4497':'Heat flows',
 'ELL1000:683':'Electric energy','ELL1000:687':'Magnetic energy','PYL1002:1790':'Represent complicated','PYL1002:1798':'Pressure, compression','PYL1002:1802':'Reflection, transmission'
};
const replace={
 'AML2080:1180':['L_h\\approx0.05Re_D D','L_t\\approx0.05Re_D Pr D'],
 'ELL1000:3358':['NBIA=k\\alpha','\\boxed{\\alpha=\\frac{NBA}{k}I}'],
 'ELL1000:3364':['J\\ddot\\alpha+c\\dot\\alpha+k\\alpha=NBAI','\\omega_n=\\sqrt{\\frac{k}{J}},\\qquad \\zeta=\\frac{c}{2\\sqrt{kJ}}'],
 'PYL1002:1802':['R+T=1','f_o=f_s\\frac{c+v_o}{c-v_s}','Reflection, transmission and frequency shifts'],
 'PYL1002:3:609':['M=m\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}','K=\\begin{pmatrix}k+\\kappa&-\\kappa\\\\-\\kappa&k+\\kappa\\end{pmatrix}']
};
// These source lines are copied labels from adjacent, reconstructed widgets.
const rebuiltWidgetLabels=new Set([741,2309,2954,2956,2960,2962,2966,3566,3568,3572,3576,3580,3584]);
const restoredWidgetProse={
 2952:'Choose the exponential population with rate 1 and 4,000 simulated sample means. Compare sample sizes 1, 5, 10, 30 and 100.',
 2970:'As the sample size increases, the standardized sampling distribution becomes increasingly symmetric and approximately Gaussian.'
};
let recovered=0,unknown=[];const clean=s=>s.replace(/\\\[/g,'[').replace(/\\\]/g,']');
for(const code of fs.readdirSync(root).filter(x=>x!=='short-notes-registry.mjs')){
 const dir=path.join(root,code,'short-notes');
 for(const name of fs.readdirSync(dir)){
  const fp=path.join(dir,name);const doc=JSON.parse(fs.readFileSync(fp,'utf8').trim().slice(15,-1));
  const blocks=[],starts=new Map();
  for(const [i,b] of doc.blocks.entries()){
   starts.set(i,blocks.length);const id=code+':'+b.sourceLine;
   if(code==='AML2050'&&rebuiltWidgetLabels.has(b.sourceLine)){blocks.push({...b,artifact:'widget-snapshot'});continue}
   if(code==='AML2050'&&restoredWidgetProse[b.sourceLine]){blocks.push({...b,originalValue:b.value,value:restoredWidgetProse[b.sourceLine]});continue}
   if(b.kind==='math'){b.value=clean(b.value);blocks.push(b);continue}
   if(b.kind!=='text'&&b.kind!=='bullet'){blocks.push(b);continue}
   const s=b.value;
   if(id==='AML2050:2690'){continue} // copied reset button snapshot
   const parts=replace[id]??replace[code+':'+doc.number+':'+b.sourceLine]??(breaks[id]?(()=>{const at=s.indexOf(breaks[id]);return [s.slice(0,at),s.slice(at)]})():null);
   if(parts){for(const t of parts){const v=clean(t.trim());if(/\\[A-Za-z]/.test(v)&&valid(v)){blocks.push({...b,kind:'math',value:v});recovered++}else blocks.push({...b,kind:'text',value:t.trim()})}continue}
   if(/\\(?:begin|boxed)\{/.test(s)&&valid(clean(s))){blocks.push({...b,kind:'math',value:clean(s)});recovered++;continue}
   blocks.push(b);
  }
  doc.sections=doc.sections.map(x=>({...x,start:starts.get(x.start)??x.start}));doc.blocks=blocks;
  fs.writeFileSync(fp,'export default '+JSON.stringify(doc)+';\n')
 }
}
console.log('Recovered display blocks',recovered)
