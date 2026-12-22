// Offline analytical models. Explicit units: nodal solver uses SI; plot adapters use display units.
const finite=(x,name)=>{if(typeof x!=='number'||!Number.isFinite(x))throw new RangeError(name+' must be finite');return x;};
const positive=(x,name)=>{finite(x,name);if(x<=0)throw new RangeError(name+' must be positive');return x;};
const nonnegative=(x,name)=>{finite(x,name);if(x<0)throw new RangeError(name+' must be nonnegative');return x;};
export function ohmicCurrent(v,r){return finite(v,'Voltage')/positive(r,'Resistance');} // V/kΩ = mA
export function loadedDivider(loadKohm,upperKohm,lowerKohm=2,sourceV=5){
  nonnegative(loadKohm,'Load resistance'); positive(upperKohm,'Upper resistance');positive(lowerKohm,'Lower resistance');finite(sourceV,'Source voltage');
  const lowerEffective=loadKohm===0?0:1/(1/lowerKohm+1/loadKohm);
  return sourceV*lowerEffective/(upperKohm+lowerEffective);
}
export function normalizedLoadPower(x){nonnegative(x,'Load ratio');return x<=1?4*x/(1+x)**2:4/x/(1+1/x)**2;}
export function firstOrder(t,x0,xf,tau){
  nonnegative(t,'Time');finite(x0,'Initial state');finite(xf,'Final state');positive(tau,'Time constant');
  if(t===0)return x0;
  return x0*Math.exp(-t/tau)+xf*(-Math.expm1(-t/tau));
}
export function rcResponse({t,v0,vf,R,C}){positive(R,'Resistance');positive(C,'Capacitance');const tau=positive(R*C,'Time constant');const v=firstOrder(t,v0,vf,tau);const i=(vf-v0)/R*Math.exp(-t/tau);return {v,i,tau,energy:.5*C*v*v};}
export function rlResponse({t,i0,vs,R,L}){positive(R,'Resistance');positive(L,'Inductance');const tau=positive(L/R,'Time constant'),iFinal=finite(vs,'Source voltage')/R;const i=firstOrder(t,i0,iFinal,tau);const v=R*(iFinal-i0)*Math.exp(-t/tau);return {i,v,tau,energy:.5*L*i*i};}
export function rcPlot(t,rKohm){return rcResponse({t,v0:1,vf:5,R:rKohm*1000,C:100e-6}).v;}
export function rlPlot(t,rOhm){return rlResponse({t,i0:.005,vs:2,R:rOhm,L:.5}).i*1000;}

// Grounded nodal solver: finite positive resistor branches; fixed node voltages
// (including reference); signed injected currents. V, Ω, A. No floating subgraphs,
// nonlinear elements, current-source-only isolation or ideal voltages between unknowns.
// Scale each conductance row before partial-pivot Gaussian elimination. This is an
// educational dense solver, not a general SPICE engine; reject numerically ill-conditioned systems.
export function solveResistorNetwork({resistors,known, injections={}}){
  if(!Array.isArray(resistors)||!resistors.length||!known||typeof known!=='object')throw new TypeError('Resistor list and known node potentials required');
  const fixed=new Map(Object.entries(known)),injected=new Map(Object.entries(injections));
  if(!fixed.size)throw new RangeError('At least one fixed node potential required');
  for(const [n,v] of fixed){if(!n)throw new RangeError('Empty node identifier');finite(v,'Known voltage');}
  for(const [n,i] of injected){if(!n)throw new RangeError('Empty node identifier');finite(i,'Injected current');}
  const nodes=new Set([...fixed.keys(),...injected.keys()]),adj=new Map();
  const add=(a,b)=>{if(!adj.has(a))adj.set(a,new Set());adj.get(a).add(b);};
  for(const e of resistors){
    if(typeof e.a!=='string'||typeof e.b!=='string'||!e.a||!e.b||e.a===e.b)throw new RangeError('Distinct nonempty endpoints required');
    positive(e.R,'Resistance');positive(1/e.R,'Conductance');
    nodes.add(e.a);nodes.add(e.b);add(e.a,e.b);add(e.b,e.a);
  }
  const todo=[...fixed.keys()],visited=new Set(todo);
  while(todo.length){for(const j of adj.get(todo.pop())??[]){if(!visited.has(j)){visited.add(j);todo.push(j);}}}
  if([...nodes].some(n=>!visited.has(n)))throw new RangeError('Floating node or component');
  const unknown=[...nodes].filter(n=>!fixed.has(n));if(unknown.length>64)throw new RangeError('Educational solver limited to 64 unknown nodes');
  const n=unknown.length,index=new Map(unknown.map((k,i)=>[k,i])),G=Array.from({length:n},()=>Array(n).fill(0)),b=unknown.map(k=>injected.get(k)??0);
  for(const e of resistors){const g=1/e.R; for(const [k,j] of [[e.a,e.b],[e.b,e.a]]){
    if(!index.has(k))continue;const r=index.get(k);G[r][r]+=g;if(index.has(j))G[r][index.get(j)]-=g;else b[r]+=g*fixed.get(j);
  }}
  const M=G.map((row,r)=>{const scale=positive(row[r],'Diagonal conductance');return [...row.map(z=>finite(z/scale,'Scaled conductance')),finite(b[r]/scale,'Scaled forcing')];});
  for(let k=0;k<n;k++){
    let p=k;for(let r=k+1;r<n;r++)if(Math.abs(M[r][k])>Math.abs(M[p][k]))p=r;
    if(Math.abs(M[p][k])<1e-13)throw new RangeError('Numerically ill-conditioned network');
    [M[k],M[p]]=[M[p],M[k]];
    for(let r=k+1;r<n;r++){const f=M[r][k]/M[k][k];for(let j=k;j<=n;j++)M[r][j]-=f*M[k][j];}
  }
  const v=Array(n).fill(0);for(let k=n-1;k>=0;k--){let rhs=M[k][n];for(let j=k+1;j<n;j++)rhs-=M[k][j]*v[j];v[k]=finite(rhs/M[k][k],'Computed potential');}
  const voltages=Object.fromEntries([...fixed,...unknown.map((k,j)=>[k,v[j]])]);
  const branchCurrents=resistors.map(e=>({a:e.a,b:e.b,i:(voltages[e.a]-voltages[e.b])/e.R}));
  const residuals=Object.fromEntries(unknown.map(k=>[k,-(injected.get(k)??0)]));
  for(const e of branchCurrents){if(index.has(e.a))residuals[e.a]+=e.i;if(index.has(e.b))residuals[e.b]-=e.i;}
  return {voltages,branchCurrents,residuals};
}
export const visualizations=[
 ['Ohmic I–V characteristic','Resistance (kΩ)',0.5,5,0.1,2,-3,3,-6,6,ohmicCurrent,'Voltage (V)','Current (mA)','Ideal virtual positive resistor. Change resistance: slope is 1/R; reversing voltage reverses current. No thermal or frequency effects.'],
 ['Loaded voltage divider','Upper resistor R₁ (kΩ)',0.5,5,0.1,2,0,15,0,5,loadedDivider,'Load Rᴸ (kΩ)','Output (V)','Virtual 5 V source, lower arm 2 kΩ. Increasing load resistance approaches unloaded voltage; increasing R₁ decreases output. Mathematical limiting model only.'],
 ['RC first-order response','Resistance (kΩ)',0.5,5,0.1,2,0,2,0,5,rcPlot,'Time (s)','Capacitor voltage (V)','Virtual C=100 µF, v₀=1 V, V_f=5 V. Increasing R increases τ=RC and slows response; all curves share initial and final voltage.']
];
// Additional models independent of a display renderer, ready for future notes/analysis adapter.
export const additionalModels=[
 {id:'ell1000-dc-maximum-power',title:'Normalized maximum load power',units:{x:'R_L/R_th',y:'P_L/P_max'},model:normalizedLoadPower,domain:[0,5],assumptions:'Fixed linear resistive port; positive equivalent resistance; virtual only.'},
 {id:'ell1000-transients-rl',title:'RL current response',units:{x:'s',slider:'Ω',y:'mA'},model:rlPlot,domain:[0,.05],slider:[40,200],assumptions:'L=0.5 H, Vs=2 V, i0=5 mA; ideal first-order virtual model.'},
 {id:'ell1000-dc-nodal',title:'Grounded nodal solver',units:{resistance:'Ω',potential:'V',injection:'A'},model:solveResistorNetwork,assumptions:'Positive finite resistor branches and fixed node potentials; dense solver, maximum 64 unknown nodes.'}
];

// Current shared Learning Studio places graph definitions by zero-based topic index.
// Marker mode puts the slider-controlled point on the full normalized power curve.
export const firstLabSection=[3,0,2];
export const additionalLabs=[
 [],
 [{section:5,spec:['Maximum load power','Load ratio Rᴸ/Rₜₕ',0,5,0.05,1,0,5,0,1,normalizedLoadPower,'Load ratio','Pᴸ/Pmax','Virtual fixed positive Thévenin port. Slide along the curve: the marker peaks at ratio 1, and reciprocal ratios have equal power. This is normalized output power, not physical efficiency.','marker']}],
 [{section:2,spec:['RL first-order response','Resistance (Ω)',40,200,5,100,0,.05,0,50,rlPlot,'Time (s)','Current (mA)','Ideal constant 2 V source, L=0.5 H, initial current 5 mA. Increasing resistance decreases τ=L/R and also lowers final current 2/R. Virtual model only.']}]
];

// Sinusoidal steady-state, normalized independent models.
export function sinusoidPhase(theta,phaseDegrees){return Math.cos(finite(theta,'Angle')+finite(phaseDegrees,'Phase')*Math.PI/180);}
export function displacementPF(phaseDegrees){finite(phaseDegrees,'Phase');if(Math.abs(phaseDegrees)>90)throw new RangeError('Passive displacement range is ±90°');return Math.cos(phaseDegrees*Math.PI/180);}
export function seriesResonance(r,q){nonnegative(r,'Frequency ratio');positive(q,'Quality factor');if(r===0)return 0;return 1/Math.hypot(1,q*(r-1/r));}
export function seriesRLC({omega,R,L,C,voltageRms}){
 positive(omega,'Angular frequency');positive(R,'Resistance');positive(L,'Inductance');positive(C,'Capacitance');nonnegative(voltageRms,'RMS voltage');
 const reactance=omega*L-1/(omega*C),magnitude=Math.hypot(R,reactance),phase=Math.atan2(reactance,R),current=voltageRms/magnitude;
 return {reactance,magnitude,phase,current,P:current**2*R,Q:current**2*reactance,apparent:voltageRms*current,powerFactor:Math.cos(phase),omega0:1/Math.sqrt(L*C)};
}
visualizations.push(['Sinusoidal phase shift','Phase (degrees)',-180,180,5,60,0,2*Math.PI,-1,1,sinusoidPhase,'Angle (rad)','Normalized amplitude','Virtual sinusoid x/A=cos(θ+φ). Change φ: positive phase shifts the waveform earlier; amplitude and period remain unchanged.']);
firstLabSection.push(0);
additionalLabs.push([
 {section:3,spec:['Displacement power factor','Voltage lead φ (degrees)',-90,90,1,30,-90,90,0,1,displacementPF,'Phase φ (deg)','Power factor','Pure sinusoidal passive load model. φ>0 is lagging current; φ<0 is leading. Both equal-magnitude phase angles have the same displacement power factor.','marker']},
 {section:4,spec:['Series RLC resonance','Quality factor Q',0.5,8,0.1,2,0,3,0,1,seriesResonance,'Frequency ratio ω/ω₀','Normalized current','Fixed virtual RMS source and positive R,L,C. All curves peak at resonance r=1; increasing Q narrows the peak. The value at zero is the analytical limiting value.']}
]);
additionalModels.push({id:'ell1000-ac-series-rlc',title:'Series RLC analyser',units:{omega:'rad/s',R:'Ω',L:'H',C:'F',voltageRms:'V'},model:seriesRLC,assumptions:'Ideal positive series R,L,C, single-frequency sinusoidal steady state; RMS voltage magnitude.'});
