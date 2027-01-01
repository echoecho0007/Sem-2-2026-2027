// Revision-only models, used by the existing Notes plot renderer.
import {pen} from './svg-pen.mjs';
// All calculations are local and all ranges exclude singular inputs.
const P=(k,label,min,max,step,v,unit='')=>({k,label,min,max,step,v,unit});
const O=(k,label,options,v=options[0])=>({k,label,options,v});
const C=['#22d3ee','#f59e0b','#34d399','#f43f5e','#a78bfa'];
const pts=(f,a,b,n=160)=>Array.from({length:n+1},(_,i)=>{let x=a+(b-a)*i/n;return [x,f(x)]});
const line=(name,f,a,b,i=0)=>({name,points:pts(f,a,b),color:C[i%5]});
const plot=(x,y,...series)=>({x,y,series});
const f=x=>Number.isFinite(x)?+x.toPrecision(5):'Undefined';
const out=(...entries)=>entries.map(([k,v])=>[k,typeof v==='number'?String(f(v)):String(v)]);
const def=(title,params,output,graph)=>({title,params,out:output,plot:graph??(()=>null),textOnly:!graph});
const pi=Math.PI;
const sinc=x=>Math.abs(x)<1e-9?1:Math.sin(x)/x;
const err=x=>{let t=1/(1+.3275911*Math.abs(x));return Math.sign(x)*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x))};
const transportWidth=p=>Math.sqrt(p.sigma0**2+2*p.D*p.t);
const normalDensity=(x,center,width)=>Math.exp(-0.5*((x-center)/width)**2)/(width*Math.sqrt(2*pi));
const threePoint=[[0,.25],[.5,.5],[1,.25]];
export const revisionModels={
 revGaussianTransport:def('Advection and diffusion of a Gaussian pulse',[
  P('c','Advection velocity c',-2,2,0.05,0.7),
  P('D','Diffusivity D',0,2,0.02,0.4),
  P('t','Elapsed time t',0,5,0.05,1),
  P('sigma0','Initial width σ₀',0.3,1.5,0.05,0.6)
 ],p=>out(['Profile center ct',p.c*p.t],['Profile width σ',transportWidth(p)],['Integral over the real line',1]),p=>{
  const center=p.c*p.t,width=transportWidth(p);
  const lo=Math.min(-4*p.sigma0,center-4*width),hi=Math.max(4*p.sigma0,center+4*width);
  const initial={...line('Initial profile',x=>normalDensity(x,0,p.sigma0),lo,hi,3),dash:true};
  return plot('x','u(x,t)',initial,line('Current profile',x=>normalDensity(x,center,width),lo,hi));
 }),
 revPdf:def('PMF, PDF and cumulative probability',[
  O('distribution','Distribution',['Continuous triangular','Discrete three-point']),
  P('a','Interval endpoint a',0,1,.01,.2),P('b','Interval endpoint b',0,1,.01,.8)
 ],p=>{
  const lower=Math.min(p.a,p.b),upper=Math.max(p.a,p.b);
  if(p.distribution==='Discrete three-point'){
   const probability=threePoint.reduce((sum,[x,mass])=>sum+(lower<=x&&x<=upper?mass:0),0);
   return out(['P(lower ≤ X ≤ upper)',probability],['Mean',.5],['Variance',.125]);
  }
  return out(['P(lower ≤ X ≤ upper)',upper**2-lower**2],['Mean',2/3],['Variance',1/18]);
 },p=>{
  if(p.distribution==='Discrete three-point')return {
   x:'x',y:'Probability',xr:[-.2,1.2],yr:[0,1.1],series:[
    {name:'PMF',points:threePoint,bars:true,color:C[0]},
    {name:'CDF',points:[[-.2,0],[0,0],[0,.25],[.5,.25],[.5,.75],[1,.75],[1,1],[1.2,1]],color:C[1]}
   ]
  };
  const lower=Math.min(p.a,p.b),upper=Math.max(p.a,p.b);
  return plot('x','Density / probability',line('PDF: 2x',x=>2*x,0,1),line('CDF: x²',x=>x*x,0,1,1),
   {name:'Probability interval',points:pts(x=>2*x,lower,upper),fill:true,color:'#22d3ee55'});
 }),
 revDivergence:def('Divergence of a planar radial field',[P('a','Field coefficient a',-2,2,.1,1)],p=>out(['∇·J',2*p.a],['Local accumulation (source = 0)',-2*p.a]),p=>{let list=[];for(let x=-2;x<=2;x+=.5)for(let y=-2;y<=2;y+=.5){let h=.16*p.a;list.push([[x,y],[x+h*x,y+h*y]])}return {x:'x',y:'y',xr:[-2.5,2.5],yr:[-2.5,2.5],segments:{list,color:C[0]},series:[]}}),
 revPartial:def('Partial derivatives of a quadratic surface',[P('x','Position x',-2,2,.05,1),P('y','Position y',-2,2,.05,.5)],p=>out(['uₓ',.8*p.x+.3*p.y],['uᵧ',.3*p.x+.5*p.y],['uₓₓ',.8],['uᵧᵧ',.5],['uₓᵧ',.3]),p=>plot('coordinate','u',line('x section',x=>.4*x*x+.3*x*p.y+.25*p.y*p.y,-2,2),line('y section',y=>.4*p.x*p.x+.3*p.x*y+.25*y*y,-2,2,1))),
 revCharacteristic:def('Advection characteristics',[P('c','Wave speed c',-2,2,.1,1),P('x0','Initial position',-3,3,.1,-1),P('t','Time',0,5,.1,2)],p=>out(['Position',p.x0+p.c*p.t],['Invariant x − ct',p.x0]),p=>plot('time','position',...[-2,-1,0,1,2].map((v,i)=>line(i===2?'selected characteristic':'',t=>p.x0+v+p.c*t,0,5,i)),{name:'Current point',points:[[p.t,p.x0+p.c*p.t]],dots:true,color:C[1]})),
 revPDE:def('Second-order PDE classification',[P('a','A',-3,3,.1,1),P('b','B',-3,3,.1,0),P('c','C',-3,3,.1,1)],p=>{let d=p.b*p.b-p.a*p.c,r=Math.hypot(p.a-p.c,2*p.b);return out(['B² − AC',d],['Classification',p.a===0&&p.b===0&&p.c===0?'No second-order part':d>1e-9?'Hyperbolic':d<-1e-9?'Elliptic':'Parabolic'],['Principal eigenvalues',(p.a+p.c+r)/2+' ; '+(p.a+p.c-r)/2])}),
 revWavePulses:def('Travelling-wave superposition',[P('t','Time',0,5,.05,1),P('c','Wave speed',.1,2,.1,1),O('phase','Superposition',['Constructive','Destructive'])],p=>{let a=-2+p.c*p.t,b=2-p.c*p.t;return out(['Right pulse centre',a],['Left pulse centre',b])},p=>{let a=x=>Math.exp(-((x+2-p.c*p.t)**2)),b=x=>(p.phase==='Constructive'?1:-1)*Math.exp(-((x-2+p.c*p.t)**2));return plot('x','displacement',line('Right',a,-6,6),line('Left',b,-6,6,1),line('Sum',x=>a(x)+b(x),-6,6,2))}),
 revDomain:def('Domain of dependence',[P('x','Position x',-4,4,.1,0),P('t','Time',0,4,.1,2),P('c','Wave speed c',.1,3,.1,1)],p=>out(['Left endpoint',p.x-p.c*p.t],['Right endpoint',p.x+p.c*p.t]),p=>plot('x','time',{name:'Characteristic cone',color:C[0],points:[[p.x-p.c*p.t,0],[p.x,p.t],[p.x+p.c*p.t,0]]})),
 revHarmonic:def('Harmonic mean-value property',[P('x','Centre x',-1,1,.05,.5),P('y','Centre y',-1,1,.05,.2),P('r','Radius',.1,2,.05,.7)],p=>{let u=(x,y)=>x*x-y*y;let avg=Array.from({length:360},(_,i)=>u(p.x+p.r*Math.cos(i*pi/180),p.y+p.r*Math.sin(i*pi/180))).reduce((a,b)=>a+b,0)/360;return out(['Centre value',u(p.x,p.y)],['Circumference average',avg],['Numerical discrepancy',Math.abs(avg-u(p.x,p.y))])},p=>plot('angle (rad)','u',line('On circle',t=>(p.x+p.r*Math.cos(t))**2-(p.y+p.r*Math.sin(t))**2,0,2*pi),line('Average',()=>p.x*p.x-p.y*p.y,0,2*pi,1))),
 revLaplaceConvergence:def('Laplace convergence',[P('a','Growth rate a',-2,2,.1,1),P('s','Real Laplace parameter s',-2,4,.1,2)],p=>out(['s − a',p.s-p.a],['Integral',p.s>p.a?1/(p.s-p.a):'Diverges']),p=>plot('t','weighted signal',line('e^(at)',t=>Math.exp(p.a*t),0,5),line('e^(-st)',t=>Math.exp(-p.s*t),0,5,1),line('Product',t=>Math.exp((p.a-p.s)*t),0,5,2))),
 revPeriodic:def('Periodic unit pulse',[P('T','Period T',.5,6,.1,2),P('s','Real transform parameter s',.1,3,.1,1)],p=>out(['F(s)',(1-Math.exp(-p.s*p.T/2))/(p.s*(1-Math.exp(-p.s*p.T)))]),p=>plot('t','pulse',line('50% duty cycle',t=>t%p.T<p.T/2?1:0,0,12))),
 revSensitivity:def('Instrument sensitivity',[P('x','Input change',.1,20,.1,2),P('y','Output change',-20,20,.1,5)],p=>out(['Sensitivity Δy/Δx',p.y/p.x]),p=>plot('input','output',line('Linear response',x=>x*p.y/p.x,0,20))),
 revInput:def('First-order response to transient signals',[O('shape','Input',['Step','Ramp','Impulse']),P('tau','Time constant',.1,3,.1,1)],p=>out(['Time constant',p.tau],['Step response at τ',1-Math.exp(-1)]),p=>{let s=p.shape;return plot('time','signal',line('Input',t=>s==='Step'?1:s==='Ramp'?t:t<.1?10:0,0,8),line('Output',t=>s==='Step'?1-Math.exp(-t/p.tau):s==='Ramp'?t-p.tau*(1-Math.exp(-t/p.tau)):Math.exp(-t/p.tau)/p.tau,0,8,1))}),
 revLVDT:def('Linear variable differential transformer',[P('x','Core displacement (normalized)',-1,1,.05,0)],p=>out(['Normalized differential output',p.x],['Phase',p.x<0?'180°':p.x>0?'0°':'Null']),p=>plot('core displacement','differential voltage',line('Ideal linear response',x=>x,-1,1),{points:[[p.x,p.x]],dots:true,color:C[1]})),
 revTransducers:def('Transducer comparison',[O('type','Type',['Potentiometric','Inductive','Capacitive','Piezoelectric','Strain gauge'])],p=>{let a={Potentiometric:['Displacement','Resistance ratio','Contact wear'],Inductive:['Displacement','Inductance / AC voltage','AC excitation'],Capacitive:['Displacement','Capacitance','Stray capacitance'],Piezoelectric:['Dynamic force','Charge','Unsuitable for static measurement'], 'Strain gauge':['Strain','Resistance change','Temperature compensation']}[p.type];return out(['Input',a[0]],['Output',a[1]],['Limitation',a[2]])}),
 revDisplay:def('Display technology comparison',[O('type','Technology',['CRT','LED','LCD','Nixie','Seven-segment','Fourteen-segment'])],p=>out(['Principle',({CRT:'Electron beam and phosphor',LED:'Light-emitting diode',LCD:'Liquid-crystal light modulation',Nixie:'Gas discharge', 'Seven-segment':'Seven independently driven segments','Fourteen-segment':'Fourteen alphanumeric segments'})[p.type]])),
 revAccel:def('Sinusoidal accelerometer input',[P('a','Displacement amplitude (mm)',.1,10,.1,2),P('f','Frequency (Hz)',.5,30,.5,5)],p=>out(['Peak acceleration (m/s²)',p.a/1000*(2*pi*p.f)**2]),p=>plot('time (s)','acceleration (m/s²)',line('Acceleration',t=>-p.a/1000*(2*pi*p.f)**2*Math.sin(2*pi*p.f*t),0,1))),
 revMetrology:def('Dimensional measurement selection',[O('type','Instrument',['Vernier caliper','Micrometer','Dial indicator','Height gauge','Bore gauge'])],p=>out(['Typical purpose',({ 'Vernier caliper':'External, internal and depth dimensions',Micrometer:'Precise thickness / diameter','Dial indicator':'Displacement / runout','Height gauge':'Vertical dimension from reference plane','Bore gauge':'Internal diameter'})[p.type]])),
 revForceComponents:def('Resolution of applied force',[P('F','Force (N)',0,1000,10,200),P('theta','Angle (°)',0,90,1,30)],p=>out(['Horizontal (N)',p.F*Math.cos(p.theta*pi/180)],['Vertical (N)',p.F*Math.sin(p.theta*pi/180)]),p=>plot('Fₓ','Fᵧ',{name:'Force vector',color:C[0],points:[[0,0],[p.F*Math.cos(p.theta*pi/180),p.F*Math.sin(p.theta*pi/180)]]})),
 revBelt:def('Belt transmission dynamometer',[P('t1','Tight side tension (N)',0,1000,10,300),P('t2','Slack side tension (N)',0,1000,10,100),P('r','Pulley radius (m)',.05,1,.01,.2),P('n','Speed (rpm)',0,3000,10,600)],p=>out(['Torque (N m)',(p.t1-p.t2)*p.r],['Power (W)',(p.t1-p.t2)*p.r*p.n*2*pi/60])),
 revStress:def('Stress, strain and stiffness',[P('F','Force (N)',0,100,1,20),P('A','Area (mm²)',1,50,1,10),P('L','Length (mm)',1,100,1,20),P('d','Extension (mm)',.1,10,.1,1)],p=>out(['Stress (MPa)',p.F/p.A],['Strain',p.d/p.L],['Stiffness (N/mm)',p.F/p.d],['Secant modulus (MPa)',p.F*p.L/(p.A*p.d)])),
 revPennation:def('Pennate muscle force',[P('F','Fibre force (N)',0,1500,10,500),P('theta','Pennation angle (°)',0,75,1,30)],p=>out(['Tendon force (N)',p.F*Math.cos(p.theta*pi/180)]),p=>plot('pennation (°)','tendon force (N)',line('F cos θ',x=>p.F*Math.cos(x*pi/180),0,75))),
 revCardiac:def('Cardiac pumping mechanics',[P('edv','End-diastolic volume (mL)',60,200,1,120),P('esv','End-systolic volume (mL)',10,59,1,50),P('hr','Heart rate (bpm)',40,180,1,75)],p=>out(['Stroke volume (mL)',p.edv-p.esv],['Ejection fraction (%)',100*(p.edv-p.esv)/p.edv],['Cardiac output (L/min)',(p.edv-p.esv)*p.hr/1000])),
 revRadius:def('Poiseuille radius sensitivity',[P('r','Radius / reference radius',.25,2,.01,1.2)],p=>out(['Flow ratio',p.r**4],['Resistance ratio',p.r**-4]),p=>plot('radius ratio','flow ratio',line('r⁴',x=>x**4,.25,2),{points:[[p.r,p.r**4]],dots:true,color:C[1]})),
 revMuscleOpt:def('Two-muscle moment equilibrium',[P('M','Required moment (N·m)',1,60,1,25),P('d1','Moment arm 1 (cm)',2,6,.1,4),P('d2','Moment arm 2 (cm)',2,6,.1,3)],p=>{let d1=p.d1/100,d2=p.d2/100;return out(['F₁ (N)',p.M*d1/(d1*d1+d2*d2)],['F₂ (N)',p.M*d2/(d1*d1+d2*d2)],['Objective','Minimum F₁² + F₂² with nonnegative forces'])},p=>{let d1=p.d1/100,d2=p.d2/100,k=d1*d1+d2*d2;return plot('required moment (N·m)','muscle force (N)',line('F₁',m=>m*d1/k,0,60),line('F₂',m=>m*d2/k,0,60,1),{name:'selected',color:C[2],dots:true,points:[[p.M,p.M*d1/k],[p.M,p.M*d2/k]]})}),
 revHeatModes:def('Heat-transfer mechanisms',[O('type','Mode',['Conduction','Convection','Radiation']),P('dT','Temperature difference (K)',0,150,1,40)],p=>out(['Mechanism',p.type],['Illustrative rate (W)',p.type==='Conduction'?20*p.dT:p.type==='Convection'?10*p.dT:5.670374419e-8*((300+p.dT)**4-300**4)],['Assumption','Unit area; example conductance 20 W/K or h = 10 W/(m² K); black surface at 300 K surroundings'])),
 revFourier:def('Fourier law: heat-transfer magnitude',[P('k','Conductivity (W/m·K)',.1,400,.1,50),P('g','Gradient magnitude (K/m)',0,5000,10,100),P('A','Area (m²)',.001,1,.001,.02)],p=>out(['Heat transfer (W)',p.k*p.g*p.A]),p=>plot('position (m)','temperature difference (K)',line('Gradient',x=>-p.g*x,0,.1))),
 revComposite:def('Three-layer planar wall',[P('k1','k₁ (W/m·K)',.1,100,.1,2),P('l1','L₁ (m)',.01,.5,.01,.1),P('k2','k₂ (W/m·K)',.1,100,.1,1.4),P('l2','L₂ (m)',.01,.5,.01,.1),P('k3','k₃ (W/m·K)',.01,5,.01,.05),P('l3','L₃ (m)',.01,.5,.01,.05),P('A','Area (m²)',.1,5,.1,1),P('Th','Hot boundary (°C)',50,150,1,100),P('Tc','Cold boundary (°C)',0,49,1,20)],p=>{let r=[p.l1/(p.k1*p.A),p.l2/(p.k2*p.A),p.l3/(p.k3*p.A)],R=r.reduce((a,b)=>a+b,0);return out(['R₁ (K/W)',r[0]],['R₂ (K/W)',r[1]],['R₃ (K/W)',r[2]],['Total resistance (K/W)',R],['Heat rate (W)',(p.Th-p.Tc)/R])},p=>{let r=[p.l1/p.k1,p.l2/p.k2,p.l3/p.k3],q=(p.Th-p.Tc)/r.reduce((a,b)=>a+b,0);return plot('thickness (m)','temperature (°C)',{name:'Temperature profile',color:C[0],points:[[0,p.Th],[p.l1,p.Th-q*r[0]],[p.l1+p.l2,p.Th-q*(r[0]+r[1])],[p.l1+p.l2+p.l3,p.Tc]]})}),
 revBiFo:def('Biot and Fourier number explorer',[P('bi','Biot number',.01,2,.01,.05),P('fo','Fourier number',0,5,.05,1)],p=>out(['Lumped criterion',p.bi<.1?'Bi < 0.1: appropriate':'Bi ≥ 0.1: spatial gradients important'],['Lumped temperature ratio (only for small Bi)',Math.exp(-p.bi*p.fo)]),p=>plot('Fo','temperature ratio',line('Lumped approximation',t=>Math.exp(-p.bi*t),0,5))),
 revExternal:def('External forced convection correlations',[O('geom','Geometry',['Flat plate','Cylinder','Sphere']),P('U','Speed (m/s)',.1,25,.1,2),P('L','Length / diameter (m)',.01,2,.01,.1),P('nu','Kinematic viscosity (10⁻⁶ m²/s)',1,100,.1,15),P('k','Fluid k (W/m·K)',.01,.7,.01,.026),P('Pr','Prandtl number',.7,100,.1,.7)],p=>{let Re=p.U*p.L/(p.nu*1e-6),Pr=p.Pr,Nu,cor;if(p.geom==='Flat plate'){Nu=Re<=5e5?.664*Math.sqrt(Re)*Pr**(1/3):(.037*Re**.8-871)*Pr**(1/3);cor='Isothermal plate, average laminar/turbulent correlation; 0.6 ≤ Pr ≤ 60 for turbulent model'}else if(p.geom==='Cylinder'){Nu=.3+.62*Math.sqrt(Re)*Pr**(1/3)/(1+(.4/Pr)**(2/3))**.25*(1+(Re/282000)**(5/8))**.8;cor='Churchill–Bernstein; Re·Pr ≥ 0.2'}else{Nu=2+(.4*Math.sqrt(Re)+.06*Re**(2/3))*Pr**.4;cor='Whitaker; viscosity ratio assumed 1; 3.5 ≤ Re ≤ 76000, 0.71 ≤ Pr ≤ 380'}return out(['Re',Re],['Nu',Nu],['h (W/m²·K)',Nu*p.k/p.L],['Correlation assumptions',cor])},p=>{const h=U=>{const Re=U*p.L/(p.nu*1e-6),Pr=p.Pr;const Nu=p.geom==='Flat plate'?(Re<=5e5?.664*Math.sqrt(Re)*Pr**(1/3):(.037*Re**.8-871)*Pr**(1/3)):p.geom==='Cylinder'?.3+.62*Math.sqrt(Re)*Pr**(1/3)/(1+(.4/Pr)**(2/3))**.25*(1+(Re/282000)**(5/8))**.8:2+(.4*Math.sqrt(Re)+.06*Re**(2/3))*Pr**.4;return Nu*p.k/p.L};return plot('speed (m/s)','h (W/m²·K)',line('h(U)',h,.1,25),{name:'selected',color:C[1],dots:true,points:[[p.U,h(p.U)]]})}),
 revRadiation:def('Grey surface to large surroundings',[P('e','Emissivity',0,1,.01,.85),P('A','Area (m²)',.01,5,.01,1),P('Ts','Surface (K)',200,1200,5,500),P('Ta','Surroundings (K)',200,700,5,300)],p=>out(['Net heat rate (W)',p.e*5.670374419e-8*p.A*(p.Ts**4-p.Ta**4)],['Direction',p.Ts>=p.Ta?'Outward':'Inward']),p=>plot('surface temperature (K)','net flux (W/m²)',line('Stefan–Boltzmann',x=>p.e*5.670374419e-8*(x**4-p.Ta**4),200,1200))),
 revRadNet:def('Three-surface diffuse-grey enclosure (equal areas)',[...Array.from({length:3},(_,i)=>P('T'+i,'Surface '+(i+1)+' temperature (K)',200,1200,5,800-i*200)),...Array.from({length:3},(_,i)=>P('e'+i,'Surface '+(i+1)+' emissivity',.05,1,.05,.8)),P('A','Equal surface area (m²)',.1,10,.1,1)],p=>{const F=[[0,.5,.5],[.5,0,.5],[.5,.5,0]],M=F.map((r,i)=>r.map((v,j)=>(i===j?1:0)-(1-p['e'+i])*v).concat(p['e'+i]*5.670374419e-8*p['T'+i]**4));for(let i=0;i<3;i++){let d=M[i][i];for(let j=i;j<4;j++)M[i][j]/=d;for(let k=0;k<3;k++)if(k!==i){d=M[k][i];for(let j=i;j<4;j++)M[k][j]-=d*M[i][j]}}let J=M.map(r=>r[3]),Q=J.map((v,i)=>p.A*(v-F[i].reduce((a,b,j)=>a+b*J[j],0)));return out(...J.map((v,i)=>['Radiosity '+(i+1)+' (W/m²)',v]),...Q.map((v,i)=>['Net heat '+(i+1)+' (W)',v]),['Energy balance (W)',Q.reduce((a,b)=>a+b,0)],['Geometry assumption','Equal areas, Fᵢⱼ = 0.5 for i ≠ j, Fᵢᵢ = 0'])}),
 revOhm:def("Ohm's law",[P('v','Voltage (V)',0,12,.1,6),P('r','Resistance (Ω)',1,12,.1,4)],p=>out(['Current (A)',p.v/p.r],['Power (W)',p.v*p.v/p.r]),p=>plot('voltage (V)','current (A)',line('I = V/R',v=>v/p.r,0,12),{name:'Operating point',points:[[p.v,p.v/p.r]],dots:true,color:C[1]})),
 revKCL:def('Signed Kirchhoff current balance',[P('a','Incoming I₁ (A)',0,10,.1,5),P('b','Incoming I₂ (A)',0,10,.1,3),P('c','Outgoing I₃ (A)',0,15,.1,2)],p=>out(['Signed outgoing I₄ (A)',p.a+p.b-p.c],['Direction',p.a+p.b>=p.c?'Outward':'Inward'])),
 revSeries:def('Series / parallel resistors',[O('mode','Connection',['Series','Parallel']),P('a','R₁ (Ω)',1,20,.1,4),P('b','R₂ (Ω)',1,20,.1,8)],p=>{let r=p.mode==='Series'?p.a+p.b:p.a*p.b/(p.a+p.b);return out(['Equivalent resistance (Ω)',r],['Total current (A), 12 V',12/r])}),
 revImpedance:def('Impedance triangle',[P('R','Resistance (Ω)',.1,20,.1,4),P('X','Net reactance (Ω)',-20,20,.1,3)],p=>out(['Magnitude (Ω)',Math.hypot(p.R,p.X)],['Phase (°)',Math.atan2(p.X,p.R)*180/pi]),p=>plot('real impedance','imaginary impedance',{name:'Impedance triangle',color:C[0],points:[[0,0],[p.R,0],[p.R,p.X],[0,0]]})),
 revDCMotor:def('Ideal DC motor speed–torque',[P('v','Voltage (V)',0,100,1,24),P('R','Armature resistance (Ω)',.1,10,.1,2),P('k','Motor constant (SI)',.1,3,.1,1)],p=>out(['No-load speed (rad/s)',p.v/p.k],['Stall torque (N·m)',p.k*p.v/p.R]),p=>plot('torque (N·m)','speed (rad/s)',line('Linear characteristic',t=>p.v/p.k-p.R*t/(p.k*p.k),0,Math.max(.01,p.k*p.v/p.R)))),
 revSchmitt:def('Noise rejection with hysteresis',[P('noise','Noise amplitude (V)',0,1,.05,.2),P('h','Threshold magnitude (V)',.05,1,.05,.3)],p=>out(['Upper threshold',p.h],['Lower threshold',-p.h]),p=>{const xs=pts(t=>Math.sin(2*pi*t)+p.noise*Math.sin(48*pi*t),0,2,400);let state=0;return plot('time (s)','signal', {name:'Noisy input',color:C[0],points:xs},{name:'Comparator',color:C[1],points:xs.map(([t,x])=>[t,x>=0?1:-1])},{name:'Schmitt trigger',color:C[2],points:xs.map(([t,x])=>{if(x>p.h)state=1;else if(x< -p.h)state=-1;return[t,state]})})}),
 revEMStanding:def('Standing electromagnetic fields',[P('t','Time phase (°)',0,360,1,30)],p=>out(['Phase',p.t]),p=>plot('x / λ','normalized field',line('Electric field',x=>2*Math.sin(2*pi*x)*Math.sin(p.t*pi/180),0,2),line('Magnetic field',x=>2*Math.cos(2*pi*x)*Math.cos(p.t*pi/180),0,2,1))),
 revSeismic:def('Illustrative seismic arrival-time calculation',[P('d','Distance (km)',1,500,1,100),P('vp','P-wave speed (km/s)',4,9,.1,6),P('vs','S-wave speed (km/s)',2,3.9,.1,3.5)],p=>out(['P arrival (s)',p.d/p.vp],['S arrival (s)',p.d/p.vs],['S−P time (s)',p.d/p.vs-p.d/p.vp]),p=>{let p0=p.d/p.vp,s0=p.d/p.vs;let sig=(x,t)=>x<t?0:Math.exp(-(x-t)/3)*Math.sin(5*(x-t));return plot('time (s)','normalized amplitude',line('P',x=>sig(x,p0),0,s0+15),line('S',x=>sig(x,s0),0,s0+15,1))})
};

// User-supplied AML2050 chapter 11–13 supplement.
const fixed=(p,xr,yr)=>({...p,xr,yr});
const withExtra=(model,extraPlots)=>Object.assign(model,{extraPlots,textOnly:false});
const dashed=s=>({...s,dash:true});
const colorLine=(name,fn,a,b,color)=>({...line(name,fn,a,b),color});
const marker=(name,points,color=C[1])=>({name,points,color,dots:true});
const modeData=p=>{const n=p.n,bc=p.bc;const k=pi*(bc==='Neumann'?n-1:bc==='Mixed (D–N)'||bc==='Mixed (N–D)'?n-.5:n);return {k,fn:x=>bc==='Neumann'||bc==='Mixed (N–D)'?Math.cos(k*x):Math.sin(k*x)}};
const heatAmps=p=>[3*Math.exp(-p.a*pi*pi*p.t),2*Math.exp(-9*p.a*pi*pi*p.t)];
const heatValue=(p,x)=>{const [a,b]=heatAmps(p);return a*Math.sin(pi*x)+b*Math.sin(3*pi*x)};
const coef=(type,n)=>type==='Square'?(n%2?4/(pi*n):0):type==='Sawtooth'?2*(-1)**(n+1)/(pi*n):(n%2?-8/(pi*pi*n*n):0);
const target=(type,x)=>type==='Square'?Math.sign(x):type==='Sawtooth'?x/pi:2*Math.abs(x)/pi-1;
const partial=(type,N,x)=>{let v=0;for(let n=1;n<=N;n++)v+=coef(type,n)*(type==='Triangle'?Math.cos(n*x):Math.sin(n*x));return v};
const gibbs=(N,x)=>partial('Square',2*N-1,x);
const energy=N=>{let v=0;for(let k=0;k<N;k++)v+=1/(2*k+1)**2;return 8/pi**2*v};
Object.assign(revisionModels,{
 rev11Eigen:def('Eigenfunction explorer',[O('bc','Boundary conditions',['Dirichlet','Neumann','Mixed (D–N)','Mixed (N–D)']),P('n','Mode number (Neumann 1 = zero mode)',1,6,1,1)],p=>out(['λL²',modeData(p).k**2],['Actual mode index',p.bc==='Neumann'?p.n-1:p.n]),p=>{let {fn}=modeData(p);return {...fixed(plot('x / L','X(x)',line('Eigenfunction',fn,0,1),marker('Endpoints',[[0,fn(0)],[1,fn(1)]])),[0,1],[-1.25,1.25]),segments:{color:C[1],list:[[[0,-1],[0,1]],[[1,-1],[1,1]]]}}}),
 rev11Orth:withExtra(def('Orthogonality',[P('m','Mode m',1,6,1,1),P('n','Mode n',1,6,1,2)],p=>out(['Normalized integral',p.m===p.n?.5:0]),p=>fixed(plot('x / L','Eigenfunctions',line('Xₘ',x=>Math.sin(p.m*pi*x),0,1),line('Xₙ',x=>Math.sin(p.n*pi*x),0,1,1)),[0,1],[-1.2,1.2])),p=>{let fn=x=>Math.sin(p.m*pi*x)*Math.sin(p.n*pi*x);return [fixed(plot('x / L','Product',{points:pts(x=>Math.max(0,fn(x)),0,1),color:'#34d39966',fill:true},{points:pts(x=>Math.min(0,fn(x)),0,1),color:'#f59e0b66',fill:true},line('XₘXₙ',fn,0,1)),[0,1],[-1.2,1.2])]}),
 rev11Heat:withExtra(def('Multimode heat equation',[P('t','Time t',0,1,.01,.1),P('a','Diffusivity α',.01,1,.01,.2)],p=>out(['First mode amplitude',heatAmps(p)[0]],['Third mode amplitude',heatAmps(p)[1]]),p=>fixed(plot('x / L','Temperature',dashed(colorLine('Initial',x=>heatValue({...p,t:0},x),0,1,'#94a3b8')),line('Evolving',x=>heatValue(p,x),0,1)),[0,1],[-1,5])),p=>[{x:'x / L',xr:[0,1],yr:[0,1],xTicks:[0,.5,1],yTicks:[],series:[],heat:{nx:100,ny:1,min:0,max:5,f:x=>heatValue(p,x)},height:108}]),
 rev11Wave:def('Standing-wave laboratory',[P('n','Mode n',1,6,1,2),P('t','Time t',0,2,.01,.2),P('c','Wave speed c',.2,3,.1,1),P('v','Initial modal velocity',-2,2,.1,.5)],p=>out(['Angular frequency (rad/s)',p.c*p.n*pi]),p=>{let w=p.c*p.n*pi;return fixed(plot('x / L','Displacement',line('String',x=>Math.sin(p.n*pi*x)*(Math.cos(w*p.t)+p.v/w*Math.sin(w*p.t)),0,1),marker('Permanent nodes',Array.from({length:p.n+1},(_,i)=>[i/p.n,0]))),[0,1],[-2,2])}),
 rev11Lift:Object.assign(def('Boundary lifting for a heated rod',[
  P('left','Left endpoint temperature',-4,4,.1,2),
  P('right','Right endpoint temperature',-4,4,.1,0),
  P('length','Rod length L',.5,3,.1,1),
  P('alpha','Diffusivity α',.01,1,.01,.2),
  P('amplitude','Initial sine amplitude',-4,4,.1,2),
  P('time','Elapsed time t',0,4,.01,.25)
 ],p=>{
  const rate=p.alpha*(pi/p.length)**2;
  return out(['u(0,t)',p.left],['u(L,t)',p.right],['First-mode decay rate',rate],['Transient amplitude',p.amplitude*Math.exp(-rate*p.time)]);
 },p=>{
  const w=x=>p.left+(p.right-p.left)*x/p.length;
  const amplitude=p.amplitude*Math.exp(-p.alpha*(pi/p.length)**2*p.time);
  const v=x=>amplitude*Math.sin(pi*x/p.length);
  return fixed(plot('Position x','Temperature',
   dashed(line('Lifting w',w,0,p.length,1)),
   line('Homogeneous transient v',v,0,p.length,2),
   line('Total u = v + w',x=>v(x)+w(x),0,p.length),
   marker('Prescribed endpoints',[[0,p.left],[p.length,p.right]])
  ),[0,p.length],[-8.5,8.5]);
 }),{animate:'time'}),
 rev12Synth:withExtra(def('Fourier synthesis laboratory',[O('kind','Waveform',['Square','Sawtooth','Triangle']),P('N','Maximum harmonic N',1,50,1,5)],p=>out(['Harmonics included',p.N]),p=>fixed(plot('x','Amplitude',dashed(colorLine('Target',x=>target(p.kind,x),-pi,pi,'#94a3b8')),line('Partial sum',x=>partial(p.kind,p.N,x),-pi,pi)),[-pi,pi],[-1.5,1.5])),p=>[fixed(plot('Harmonic n','Amplitude',{name:'Included',points:Array.from({length:15},(_,i)=>[i+1,i+1<=p.N?Math.abs(coef(p.kind,i+1)):0]),bars:true,color:C[0]},{name:'Excluded',points:Array.from({length:15},(_,i)=>[i+1,i+1>p.N?Math.abs(coef(p.kind,i+1)):0]),bars:true,color:'#64748b'}),[.4,15.6],[0,1.4])]),
 rev12Gibbs:def('Gibbs phenomenon',[P('N','Number of odd harmonics',2,100,1,10)],p=>{let v=gibbs(p.N,pi/(2*p.N));return out(['First peak height',v],['Relative overshoot (%)',50*(v-1)])},p=>{let x=pi/(2*p.N),range=Math.max(.12,4*x);return fixed(plot('x','Amplitude',dashed(colorLine('Ideal',Math.sign,-range,range,'#94a3b8')),line('Partial sum',x=>gibbs(p.N,x),-range,range),colorLine('Limiting peak',()=>1.178979744,-range,range,C[1]),marker('First peak',[[x,gibbs(p.N,x)]])),[-range,range],[-1.3,1.3])}),
 rev12Half:def('Half-range extension of f(x)=x/L',[O('kind','Extension',['Odd','Even']),P('n','Coefficient index n',1,10,1,1)],p=>out(['a₀',p.kind==='Even'?1:0],['aₙ',p.kind==='Even'?2*((-1)**p.n-1)/(pi*p.n)**2:0],['bₙ',p.kind==='Odd'?2*(-1)**(p.n+1)/(pi*p.n):0]),p=>fixed(plot('x / L','f(x)',{points:[[0,1],[1,1]],fill:true,color:'#22d3ee15'},line('Original x/L',x=>x,0,1),line('Extension',x=>p.kind==='Odd'?x:-x,-1,0,1)),[-1,1],[-1.2,1.2])),
 rev12Parseval:def('Parseval energy explorer',[P('N','Number of odd harmonics',1,30,1,3)],p=>out(['Captured energy (%)',100*energy(p.N)],['Remaining mean-square error',1-energy(p.N)]),p=>fixed(plot('Odd harmonics','Captured energy fraction',{name:'Energy',points:Array.from({length:30},(_,i)=>[i+1,energy(i+1)]),color:C[0]},colorLine('100%',()=>1,1,30,C[1]),marker('Selected',[[p.N,energy(p.N)]],C[2])),[1,30],[0,1.05])),
 rev13Pulse:withExtra(def('Rectangular pulse transform',[P('a','Pulse half-width a',.2,3,.1,1),P('A','Pulse amplitude A',.1,3,.1,1)],p=>out(['F(0)',2*p.A*p.a],['First positive zero',pi/p.a]),p=>fixed(plot('x','Pulse',{name:'Rectangular pulse',points:[[-4,0],[-p.a,0],[-p.a,p.A],[p.a,p.A],[p.a,0],[4,0]],color:C[0]}),[-4,4],[0,3.3])),p=>{let w=Math.max(12,pi/p.a*2);return [fixed(plot('ω','F(ω)/F(0)',line('Normalized sinc',x=>sinc(p.a*x),-w,w,1),marker('First zeros',[[-pi/p.a,0],[pi/p.a,0]],C[2])),[-w,w],[-.3,1.1])]}),
 rev13Gaussian:withExtra(def('Gaussian width–bandwidth explorer',[P('a','Gaussian parameter a',.1,4,.05,1)],p=>out(['Spatial energy width σₓ',1/(2*Math.sqrt(p.a))],['Spectral energy width σω',Math.sqrt(p.a)],['Product',.5]),p=>fixed(plot('x','Gaussian',line('Spatial profile',x=>Math.exp(-p.a*x*x),-6,6)),[-6,6],[0,1.05])),p=>[fixed(plot('ω','Normalized spectrum',line('Spectral magnitude',x=>Math.exp(-x*x/(4*p.a)),-6,6,1)),[-6,6],[0,1.05])]),
 rev13Shift:withExtra(def('Translation and phase explorer',[P('x','Translation x₀',-3,3,.1,1)],p=>out(['Magnitude change',0],['Phase slope',-p.x]),p=>fixed(plot('x','Gaussian',dashed(colorLine('Original',x=>Math.exp(-x*x),-6,6,'#94a3b8')),line('Shifted',x=>Math.exp(-((x-p.x)**2)),-6,6)),[-6,6],[0,1.1])),p=>[fixed(plot('ω','Magnitude',line('Unchanged |F|',x=>Math.sqrt(pi)*Math.exp(-x*x/4),-6,6,1)),[-6,6],[0,2]),fixed(plot('ω','Unwrapped phase (rad)',line('−ωx₀',x=>-x*p.x,-6,6,2)),[-6,6],[-18,18])])
});

// Schematics for revision explorers that describe a physical arrangement or a characteristic picture.
const K={c:'var(--fig-c,#22d3ee)',a:'var(--fig-a,#f59e0b)',g:'var(--fig-g,#4ade80)',p:'var(--fig-p,#f472b6)',f:'currentColor'};
const n=(x,d=1)=>String(+x.toFixed(d));
const schematics={
 revKCL(d,p){const o=p.a+p.b-p.c;d.dot(180,115);d.arrow(30,115,172,115,K.c,1+p.a*.4);d.arrow(100,30,174,108,K.c,1+p.b*.4);d.arrow(186,115,330,115,K.a,1+p.c*.3);
  if(o>=0)d.arrow(185,121,265,200,K.g,1+o*.3);else d.arrow(265,200,185,121,K.g,1-o*.3);d.text(60,135,'I₁ = '+n(p.a)+' A',K.c);d.text(90,22,'I₂ = '+n(p.b)+' A',K.c);d.text(290,100,'I₃ = '+n(p.c)+' A',K.a);d.text(268,218,'I₄ = '+n(o)+' A',K.g)},
 revSeries(d,p){d.source(40,115,'v');d.line(40,101,40,50);d.line(40,129,40,180);d.text(62,119,'12 V',K.f,'start');
  if(p.mode==='Series'){d.resistor(40,50,180,50,K.c);d.resistor(180,50,320,50,K.a);d.line(320,50,320,180);d.line(320,180,40,180);d.text(110,32,'R₁ = '+n(p.a)+' Ω',K.c);d.text(250,32,'R₂ = '+n(p.b)+' Ω',K.a)}
  else{d.line(40,50,300,50);d.line(40,180,300,180);d.resistor(170,50,170,180,K.c);d.resistor(300,50,300,180,K.a);d.text(156,119,'R₁ = '+n(p.a),K.c,'end');d.text(286,119,'R₂ = '+n(p.b),K.a,'end')}
  d.text(180,215,p.mode+': Req = '+n(p.mode==='Series'?p.a+p.b:p.a*p.b/(p.a+p.b),2)+' Ω',K.g)},
 revBelt(d,p){const cx=190,cy=115,R=30+p.r*55;d.circle(cx,cy,R);d.dot(cx,cy);d.line(20,cy-R,cx,cy-R,K.c,3);d.line(20,cy+R,cx,cy+R,K.a,3);d.path('M'+cx+' '+(cy-R)+'A'+R+' '+R+' 0 0 1 '+cx+' '+(cy+R),K.f,3);
  d.arrow(80,cy-R,80-10-p.t1*.05,cy-R,K.c,3);d.arrow(80,cy+R,80-10-p.t2*.05,cy+R,K.a,3);d.text(95,cy-R-8,'tight side T₁ = '+n(p.t1,0)+' N',K.c);d.text(95,cy+R+18,'slack side T₂ = '+n(p.t2,0)+' N',K.a);d.line(cx,cy,cx+R,cy,K.g,1.5);d.text(cx+R/2,cy-6,'r',K.g);d.text(300,30,n(p.n,0)+' rpm');d.text(230,218,'Torque = (T₁ − T₂) r = '+n((p.t1-p.t2)*p.r,1)+' N m',K.g)},
 revStress(d,p){const ext=Math.min(70,p.d*7),L=150;d.line(35,60,35,150,K.f,6);d.rect(38,88,L,34,'#64748b');d.rect(38,88,L+ext,34,K.c,K.c,.2);d.arrow(38+L+ext,105,38+L+ext+22+p.F*.5,105,K.a,3);d.text(38+L+ext+30,88,'F = '+n(p.F,0)+' N',K.a);
  d.line(38+L,132,38+L+ext,132,K.g,2);d.text(38+L+ext/2,148,'δ',K.g);d.line(38,162,38+L,162,K.f,1);d.text(38+L/2,176,'L = '+n(p.L,0)+' mm');d.text(100,75,'area A = '+n(p.A,0)+' mm²',K.c);d.text(180,212,'σ = F/A = '+n(p.F/p.A,2)+' MPa,  ε = δ/L = '+n(p.d/p.L,3),K.g)},
 revCardiac(d,p){const r=v=>11*Math.cbrt(v);d.circle(95,105,r(p.edv),K.c);d.circle(265,105,r(p.esv),K.a);d.arrow(165,105,205,105,K.g,3);d.text(95,190,'EDV '+n(p.edv,0)+' mL',K.c);d.text(265,190,'ESV '+n(p.esv,0)+' mL',K.a);d.text(180,218,'Stroke volume '+n(p.edv-p.esv,0)+' mL at '+n(p.hr,0)+' bpm',K.g)},
 revHeatModes(d,p){const t=p.type;d.rect(25,45,60,130,K.a,K.a,.45);d.rect(275,45,60,130,K.c,K.c,.3);d.text(55,35,'hot',K.a);d.text(305,35,'cold',K.c);
  if(t==='Conduction'){d.rect(85,80,190,60);for(const y of [95,110,125])d.arrow(100,y,260,y,K.g);d.text(180,70,'through a stationary solid')}
  else if(t==='Convection'){for(const x of [130,220])d.path('M'+(x-30)+' 150C'+(x-50)+' 60 '+(x+40)+' 60 '+(x+30)+' 130',K.g,2);d.arrow(160,125,160,142,K.g);d.arrow(250,125,250,142,K.g);d.text(180,55,'carried by moving fluid')}
  else{for(const y of [75,110,145]){let s='M95 '+y;for(let i=0;i<10;i++)s+='q8 '+(i%2?10:-10)+' 16 0';d.path(s,K.g,2);d.arrow(255,y,270,y,K.g)}d.text(180,55,'electromagnetic waves; no medium needed')}
  d.text(180,208,'Temperature difference '+n(p.dT,0)+' K')},
 revRadNet(d,p){const v=[[180,30],[60,190],[300,190]];for(let i=0;i<3;i++){const a=v[i],b=v[(i+1)%3];d.line(...a,...b,[K.c,K.a,K.p][i],4)}
  for(let i=0;i<3;i++){const x=[180,60,300][i],y=[128,150,150][i];d.circle(x+(i===1?52:i===2?-52:0),y-(i?0:42),3,[K.c,K.a,K.p][i])}
  d.text(70,96,'1: '+n(p.T0,0)+' K, ε '+n(p.e0,2),K.c,'middle');d.text(180,212,'2: '+n(p.T1,0)+' K, ε '+n(p.e1,2),K.a);d.text(296,96,'3: '+n(p.T2,0)+' K, ε '+n(p.e2,2),K.p,'middle');d.arrow(150,100,210,100,K.g);d.arrow(195,140,150,170,K.g);d.arrow(235,165,215,125,K.g);d.text(180,128,'view factors 0.5')},
 revPDE(d,p){const D=p.b*p.b-p.a*p.c,O=[180,112];d.arrow(60,112,300,112);d.arrow(180,212,180,14);d.text(310,116,'x');d.text(192,20,'y');
  const slopes=D<-1e-9||!p.a?[]:D<=1e-9?[p.b/p.a]:[(p.b+Math.sqrt(D))/p.a,(p.b-Math.sqrt(D))/p.a];
  slopes.forEach((m,i)=>{const k=90/Math.hypot(1,m);d.line(180-k,112+m*k,180+k,112-m*k,[K.c,K.a][i],2.6)});
  d.text(8,20,D>1e-9?'Hyperbolic: two characteristics':D<-1e-9?'Elliptic: no real characteristics':'Parabolic: one repeated family',K.g,'start')}
};
for(const [id,draw] of Object.entries(schematics)){revisionModels[id].draw=(svg,p)=>draw(pen(svg),p);revisionModels[id].ownPen=true;revisionModels[id].textOnly=false;revisionModels[id].plot=()=>null}
