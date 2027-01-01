// Simulators that reproduce the widget each imported description actually specifies.
// Earlier keyword matching attached unrelated generic plots to these titles.
import {pen} from './svg-pen.mjs';
import {revisionModels} from './revision-models.mjs';
const C=['#22D3EE','#FBBF24','#F472B6','#4ADE80','#A78BFA','#F87171'];
const K={c:'var(--fig-c,#22d3ee)',a:'var(--fig-a,#f59e0b)',g:'var(--fig-g,#4ade80)',p:'var(--fig-p,#f472b6)',f:'currentColor'};
const P=(k,label,min,max,step,v,unit='')=>({k,label,min,max,step,v,unit});
const S=(k,label,options,v)=>({k,label,options,v:v??options[0]});
const f=(x,d=3)=>!Number.isFinite(x)?'—':Math.abs(x)<1e-12?'0':(Math.abs(x)<1e-3&&x!==0)?x.toExponential(2):String(+x.toFixed(d));
const range=(a,b,n=200)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
const line=(name,fn,a,b,i=0,extra={})=>({name,color:C[i],points:range(a,b).map(x=>[x,fn(x)]),...extra});
const curve=(name,points,i=0,extra={})=>({name,color:C[i],points,...extra});
const dots=(name,points,i=1)=>({name,color:C[i],dots:true,points});
const sinc=x=>Math.abs(x)<1e-9?1:Math.sin(x)/x;
const seeded=n=>{let s=n>>>0;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}};
const spec=(title,params,out,view,{draw,...extra}={})=>({title,params,out,...(draw?{draw:view,plot:()=>null}:{plot:view}),...extra});
const schematic=(title,params,out,draw)=>spec(title,params,out,draw,{draw:true});
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const joint=p=>clamp(p.pab,Math.max(0,p.pa+p.pb-1),Math.min(p.pa,p.pb));
const spring=(d,x1,x2,y,c)=>{const n=12,w=(x2-x1-16)/n;let s='M'+x1+' '+y+'h8';for(let i=0;i<n;i++)s+='l'+(w/2)+' '+(i%2?9:-9)+'l'+(w/2)+' '+(i%2?-9:9);d.path(s+'H'+x2,c)};
const bars=(d,rows,x,y,w,max)=>rows.forEach(([name,v,c],i)=>{const yy=y+i*34;d.text(x,yy,name,K.f,'start');d.rect(x,yy+5,Math.max(1,w*v/max),11,c,c,.75)});

const muscle=p=>{const q=[p.r1*p.m1**2,p.r2*p.m2**2],den=p.r1**2*p.m1**2+p.r2**2*p.m2**2,M=p.M*100;let F=[M*q[0]/den,M*q[1]/den];
 if(M>p.r1*p.m1+p.r2*p.m2)return{feasible:false,F:[p.m1,p.m2]};
 if(F[0]>p.m1)F=[p.m1,(M-p.r1*p.m1)/p.r2];else if(F[1]>p.m2)F=[(M-p.r2*p.m2)/p.r1,p.m2];return{feasible:true,F}};
const unit=p=>{const F0=100,L0=10,Ls=15,act=L=>p.a/100*F0*Math.exp(-(((L-L0)/(.45*L0))**2))+(L>L0?F0*.05*(Math.exp(5*(L/L0-1))-1)/(Math.E-1):0),ten=L=>p.k*Math.max(0,p.L-L-Ls);
 let lo=4,hi=p.L-Ls;if(hi<=lo)return{Lm:hi,F:0,dl:0};for(let i=0;i<60;i++){const m=(lo+hi)/2;if(act(m)>ten(m))hi=m;else lo=m}const Lm=(lo+hi)/2;return{Lm,F:ten(Lm),dl:Math.max(0,p.L-Lm-Ls)}};
const elast=p=>{const t=p.t/100,a=t<.4?Math.sin(Math.PI*t/.8)**2:t<.6?Math.cos(Math.PI*(t-.4)/.4)**2:0;return .06+(p.E-.06)*a};
const integrate=p=>{const w=p.w,h=p.h,n=Math.ceil(10/h);let q=1,v=0;const out=[[0,q]];for(let i=1;i<=n;i++){
 if(p.method==='Explicit Euler'){const nq=q+h*v;v-=h*w*w*q;q=nq}else if(p.method==='Semi-implicit Euler'){v-=h*w*w*q;q+=h*v}
 else{const F=(q,v)=>[v,-w*w*q],a=F(q,v),b=F(q+h/2*a[0],v+h/2*a[1]),c=F(q+h/2*b[0],v+h/2*b[1]),d=F(q+h*c[0],v+h*c[1]);q+=h/6*(a[0]+2*b[0]+2*c[0]+d[0]);v+=h/6*(a[1]+2*b[1]+2*c[1]+d[1])}
 out.push([i*h,q]);if(Math.abs(q)>6)break}return out};

const ERRORS=[
 ['A thermometer always reads 2°C below the reference because of a calibration offset.','Systematic error','A constant offset repeats in every reading and can be removed by calibration.'],
 ['Repeated voltage readings fluctuate slightly because of electrical noise.','Random error','The readings scatter unpredictably; averaging reduces the effect.'],
 ['A student records 250 mm as 25 mm due to a decimal-point mistake.','Gross error','A human blunder; identify and correct or discard the reading.'],
 ['A voltmeter draws current and changes the circuit voltage being measured.','Loading error','The instrument disturbs the measured system, a systematic effect set by the input resistance.']
];
const ODES=[['y′ + 3y = x',1,1,'Linear','y and y′ appear only to the first power'],['y″ + y = sin x',2,1,'Linear','y and y″ appear linearly; sin x is forcing'],['y′ = y²',1,1,'Nonlinear','y is squared'],['(y″)² + y = 0',2,2,'Nonlinear','the highest derivative is squared'],['y y′ = x',1,1,'Nonlinear','y multiplies y′'],['x²y″ + xy′ + y = 0',2,1,'Linear','variable coefficients depend only on x']];
const trialCases={
 Polynomial:{equation:'y″ − y = x²',trial:'Ax² + Bx + C',solution:'−x² − 2',forcing:x=>x*x,particular:x=>-x*x-2},
 Exponential:{equation:'y″ − y = e²ˣ',trial:'Ae²ˣ',solution:'e²ˣ / 3',forcing:x=>Math.exp(2*x),particular:x=>Math.exp(2*x)/3},
 Sine:{equation:'y″ − y = sin x',trial:'A sin x + B cos x',solution:'−sin x / 2',forcing:Math.sin,particular:x=>-Math.sin(x)/2},
 'Simple resonance':{equation:'y″ − y = eˣ',trial:'Axeˣ',solution:'xeˣ / 2',forcing:Math.exp,particular:x=>x*Math.exp(x)/2},
 'Double resonance':{equation:'y″ − 2y′ + y = eˣ',trial:'Ax²eˣ',solution:'x²eˣ / 2',forcing:Math.exp,particular:x=>x*x*Math.exp(x)/2}
};
export const extraSpecs={
 errorType:{title:'Identify the error',textOnly:true,params:[S('case','Situation',ERRORS.map(q=>q[0]))],out:p=>{const q=ERRORS.find(q=>q[0]===p.case);return[['Error type',q[1]],['Reason',q[2]]]},plot:()=>null},
 odeClassifier:{title:'Differential equation classifier',textOnly:true,params:[S('eq','Equation',ODES.map(q=>q[0]))],out:p=>{const q=ODES.find(q=>q[0]===p.eq);return[['Order',String(q[1])],['Degree',String(q[2])],['Linearity',q[3]],['Reason',q[4]]]},plot:()=>null},
 solutionFamily:spec('Family of solution curves y = x² + C',[P('C','Integration constant C',-3,3,.1,1)],p=>[['y(0)',f(p.C,1)],['Slope at x = 1','2 (independent of C)']],
  p=>({x:'x',y:'y',xr:[-3,3],yr:[-3,12],series:[...[-3,-2,-1,0,1,2,3].map(c=>({...line('',x=>x*x+c,-3,3),color:'#64748b',faint:true})),line('selected solution',x=>x*x+p.C,-3,3,0),dots('y(0) = C',[[0,p.C]])]})),
 levelCurves:schematic('Exact equations and level curves',[P('C','Potential value C',.5,9,.1,4),P('a','Position angle',0,360,5,40,'°')],
  p=>{const r=Math.sqrt(p.C),t=p.a*Math.PI/180;return[['Point',"("+f(r*Math.cos(t),2)+', '+f(r*Math.sin(t),2)+')'],['Gradient · tangent','0 (perpendicular)']]},
  (d,p)=>{const O=[180,115],k=30,r=Math.sqrt(p.C),t=p.a*Math.PI/180;d.arrow(60,O[1],305,O[1]);d.arrow(O[0],225,O[0],8);d.text(313,119,'x');d.text(192,14,'y');
   for(const c of [1,4,9])d.circle(...O,Math.sqrt(c)*k,'#64748b');d.circle(...O,r*k,K.c);const x=O[0]+r*k*Math.cos(t),y=O[1]-r*k*Math.sin(t);d.arrow(x,y,x+34*Math.cos(t),y-34*Math.sin(t),K.p);d.arrow(x,y,x-34*Math.sin(t),y-34*Math.cos(t),K.g);d.dot(x,y,K.a);
   d.text(8,18,'Φ = x² + y² = '+f(p.C,1),K.c,'start');d.text(8,206,'gradient',K.p,'start');d.text(8,222,'tangent',K.g,'start')}),
 nonunique:spec("Non-unique solutions of y′ = 3y^(2/3), y(0) = 0",[P('c','Departure point c',0,2,.05,.5)],p=>[['Solution 1','y = 0 for all x'],['Solution 2','y = 0 up to x = c, then (x − c)³'],['Why','∂f/∂y is unbounded at y = 0']],
  p=>({x:'x',y:'y',xr:[0,3],yr:[-.5,8],series:[line('y = 0',()=>0,0,3,1),line('departs at x = c',x=>x>p.c?(x-p.c)**3:0,0,3,0,{dash:true}),dots('common initial point',[[0,0]],2)]})),
 cubicFamily:spec("Solutions of y″ = 6x",[P('a','Initial slope C₁',-3,3,.1,1),P('b','Initial position C₂',-3,3,.1,0)],p=>[['y(0)',f(p.b,1)],['y′(0)',f(p.a,1)]],
  p=>({x:'x',y:'y',xr:[-2,2],yr:[-10,10],series:[line('y = x³ + C₁x + C₂',x=>x**3+p.a*x+p.b,-2,2),line('tangent at x = 0',x=>p.a*x+p.b,-2,2,3,{dash:true}),dots('initial point',[[0,p.b]])]})),
 superposition:spec('Superposition of solutions of y″ + y = 0',[P('a','C₁',-2,2,.1,1),P('b','C₂',-2,2,.1,1)],p=>[['Resultant amplitude',f(Math.hypot(p.a,p.b))]],
  p=>({x:'x (rad)',y:'y',xr:[0,2*Math.PI],yr:[-3,3],series:[line('C₁ cos x',x=>p.a*Math.cos(x),0,2*Math.PI,3),line('C₂ sin x',x=>p.b*Math.sin(x),0,2*Math.PI,1),line('sum',x=>p.a*Math.cos(x)+p.b*Math.sin(x),0,2*Math.PI,0)]})),
 energyPhase:schematic('Energy exchange and phase space (m = k = 1)',[P('t','Oscillation phase',0,6.28,.02,.8,'rad')],p=>[['Potential energy',f(Math.cos(p.t)**2/2)+' J'],['Kinetic energy',f(Math.sin(p.t)**2/2)+' J'],['Total energy','0.5 J']],
  (d,p)=>{const O=[95,115],r=70,x=Math.cos(p.t),v=-Math.sin(p.t);d.arrow(12,O[1],182,O[1]);d.arrow(O[0],205,O[0],22);d.text(176,130,'x');d.text(108,26,'v');d.circle(...O,r,K.c);d.dot(O[0]+r*x,O[1]-r*v,K.a);d.arrow(...O,O[0]+r*x,O[1]-r*v,K.a,1.6);
   d.text(95,222,'x = cos t,  v = −sin t');bars(d,[['Potential ½x²',x*x/2,K.g],['Kinetic ½v²',v*v/2,K.p],['Total',.5,K.c]],205,62,120,.5)}),
 dampingEstimate:spec('Damping estimation from successive peaks',[P('A','First peak amplitude',1,20,.5,10,'mm'),P('r','Successive peak ratio A₂/A₁',.05,.95,.01,.6)],
  p=>{const del=-Math.log(p.r);return[['Second amplitude',f(p.A*p.r)+' mm'],['Logarithmic decrement',f(del)],['Damping ratio ζ',f(del/Math.hypot(2*Math.PI,del),4)]]},
  p=>({x:'time / damped period',y:'x (mm)',xr:[0,4],yr:[-p.A,p.A*1.1],series:[line('response',t=>p.A*p.r**t*Math.cos(2*Math.PI*t),0,4),line('envelope',t=>p.A*p.r**t,0,4,3,{dash:true}),dots('successive peaks',[0,1,2,3,4].map(n=>[n,p.A*p.r**n]))]})),
 eulerCauchy:spec('Logarithmic coordinate transformation',[P('b','Frequency parameter β',.5,6,.1,2)],p=>[['Solution','y = cos(β ln x)'],['Period in t = ln x',f(2*Math.PI/p.b)]],
  p=>({x:'x (original coordinate)',y:'y',xr:[0,10],yr:[-1.2,1.2],series:[{name:'y against x',color:C[0],points:range(-4,Math.log(10),500).map(t=>[Math.exp(t),Math.cos(p.b*t)])}]}),
  {extraPlots:p=>[{x:'t = ln x',y:'y',xr:[-4,Math.log(10)],yr:[-1.2,1.2],series:[line('y against t: uniform period',t=>Math.cos(p.b*t),-4,Math.log(10),3)]}]}),
 trialSelector:spec('Particular-solution trial selector',[
  S('g','Trial problem',['Polynomial','Exponential','Sine','Simple resonance','Double resonance'])
 ],p=>{
  const {equation,trial,solution}=trialCases[p.g];
  return [['Equation',equation],['Corrected trial',trial],['Particular solution',solution]];
 },p=>{
  const {forcing,particular}=trialCases[p.g];
  return {x:'x',y:'value',xr:[-2,1.5],series:[
   line('Forcing g(x)',forcing,-2,1.5,1),line('Particular solution',particular,-2,1.5,0)
  ]};
 }),
 linearization:spec('Linearisation sin θ ≈ θ',[P('a','Angle θ',0,90,1,30,'°')],p=>{const t=p.a*Math.PI/180;return[['Exact sin θ',f(Math.sin(t),4)],['Linear approximation θ',f(t,4)],['Relative error',p.a?f(100*(t-Math.sin(t))/Math.sin(t),2)+' %':'0 %']]},
  p=>{const t=p.a*Math.PI/180;return{x:'θ (rad)',y:'value',xr:[0,1.6],yr:[0,1.7],segments:{color:'#F87171',list:[[[t,Math.sin(t)],[t,t]]]},series:[line('sin θ',Math.sin,0,1.6),line('θ (linear)',x=>x,0,1.6,1,{dash:true}),dots('',[[t,Math.sin(t)],[t,t]],2)]}}),
 powerBalance:spec('Power balance in steady forced oscillation',[P('r','Frequency ratio ω/ωₙ',.2,3,.05,1),P('z','Damping ratio ζ',.05,1,.05,.2)],
  p=>{const A=1/Math.hypot(1-p.r*p.r,2*p.z*p.r),m=p.z*(A*p.r)**2;return[['Average input power',f(m)],['Average dissipated power',f(m)]]},
  p=>{const A=1/Math.hypot(1-p.r*p.r,2*p.z*p.r),ph=Math.atan2(2*p.z*p.r,1-p.r*p.r),T=4*Math.PI/p.r,v=t=>-A*p.r*Math.sin(p.r*t-ph);return{x:'normalised time ωₙt',y:'power',xr:[0,T],series:[line('input F v',t=>Math.cos(p.r*t)*v(t),0,T,3),line('dissipated 2ζv²',t=>2*p.z*v(t)**2,0,T,1),line('common average',()=>p.z*(A*p.r)**2,0,T,0,{dash:true})]}}),
 phasePortrait:spec('Damped oscillator phase trajectory',[P('z','Damping ratio ζ',0,2,.05,.15),P('x0','Initial displacement',-2,2,.1,1),P('v0','Initial velocity',-2,2,.1,.5)],
  p=>[['Equilibrium type',p.z===0?'Centre':p.z<1?'Stable spiral':p.z===1?'Degenerate stable node':'Stable node']],
  p=>{let x=p.x0,v=p.v0;const h=.02,pts=[[x,v]];for(let i=0;i<1000;i++){v+=h*(-x-2*p.z*v);x+=h*v;pts.push([x,v])}const m=Math.max(1,...pts.map(q=>Math.max(Math.abs(q[0]),Math.abs(q[1]))))*1.1;return{x:'displacement x',y:'velocity v',xr:[-m,m],yr:[-m,m],series:[curve('trajectory',pts),dots('start',[[p.x0,p.v0]]),dots('equilibrium',[[0,0]],3)]}}),
 twoDice:schematic('Two-dice sample space',[S('ev','Event',['Sum equals k','Doubles','At least one six']),P('k','Target sum k',2,12,1,7)],
  p=>{let n=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(p.ev==='Doubles'?a===b:p.ev==='At least one six'?a===6||b===6:a+b===+p.k)n++;return[['Total outcomes','36'],['Favourable',String(n)],['Probability',n+'/36 = '+f(n/36,4)]]},
  (d,p)=>{for(let a=1;a<=6;a++){d.text(84,32+a*30,a,K.a,'end');d.text(77+a*30,28,a,K.c);for(let b=1;b<=6;b++){const on=p.ev==='Doubles'?a===b:p.ev==='At least one six'?a===6||b===6:a+b===+p.k,x=63+b*30,y=13+a*30;d.rect(x,y,28,28,on?K.c:'#64748b',on?K.c:'none',.35);d.text(x+14,y+18,a+','+b,K.f,'middle',9)}}
   d.text(182,13,'Second die',K.c);d.text(8,125,'First die',K.a,'start')}),
 pascal:schematic("Pascal's triangle",[P('n','Row n',0,9,1,7),P('r','Position r',0,9,1,3)],
  p=>{const r=Math.min(p.r,p.n);let c=1;for(let i=1;i<=r;i++)c=c*(p.n-r+i)/i;return[['Selected coefficient','C('+p.n+', '+r+') = '+Math.round(c)],['Row sum',String(2**p.n)]]},
  (d,p)=>{const R=Math.min(p.r,p.n);let row=[1];for(let n=0;n<=9;n++){row.forEach((v,i)=>{const x=180+(i-n/2)*34,y=18+n*22,sel=n===+p.n&&i===R,par=n===p.n-1&&(i===R||i===R-1);if(sel||par)d.rect(x-15,y-12,30,17,sel?K.c:K.a,sel?K.c:K.a,.35);d.text(x,y,v,sel?K.c:par?K.a:K.f,'middle',10)});row=[1,...row.slice(1).map((v,i)=>v+row[i]),1]}}),
 additionTheorem:schematic('Addition theorem and double counting',[P('pa','P(A)',0,1,.05,.55),P('pb','P(B)',0,1,.05,.45),P('pab','P(A ∩ B), limited to feasible values',0,1,.05,.2)],
  p=>{const i=joint(p);return[['P(A ∩ B) used',f(i)],['P(A ∪ B)',f(p.pa+p.pb-i)],['Without subtracting the overlap',f(p.pa+p.pb)+' (counts it twice)']]},
  (d,p)=>{const i=joint(p);bars(d,[['A only',p.pa-i,K.c],['A and B',i,K.g],['B only',p.pb-i,K.p],['Neither',1-p.pa-p.pb+i,'#94a3b8']],30,30,280,1);[p.pa-i,i,p.pb-i,1-p.pa-p.pb+i].forEach((v,k)=>d.text(330,44+k*34,f(v,2),K.f,'end'));
   let x=30;for(const [v,c] of [[p.pa-i,K.c],[i,K.g],[p.pb-i,K.p],[1-p.pa-p.pb+i,'#94a3b8']]){d.rect(x,180,300*v,18,c,c,.6);x+=300*v}d.text(180,218,'Disjoint regions fill the sample space (total 1)')}),
 conditionalCells:schematic('Conditional probability on 24 equally likely integers',[P('a','A: divisible by',2,8,1,4),P('b','B: divisible by',2,8,1,6)],
  p=>{let A=0,B=0,AB=0;for(let n=1;n<=24;n++){const x=n%p.a===0,y=n%p.b===0;A+=x;B+=y;AB+=x&&y}return[['Unconditional P(A)',A+'/24 = '+f(A/24)],['Conditional P(A | B)',AB+'/'+B+' = '+f(AB/B)]]},
  (d,p)=>{for(let n=1;n<=24;n++){const x=30+((n-1)%6)*50,y=22+Math.floor((n-1)/6)*40,inB=n%p.b===0,both=inB&&n%p.a===0,c=both?K.c:inB?K.g:'#64748b';d.rect(x,y,44,32,c,inB?c:'none',.4);d.text(x+22,y+20,n,inB?K.f:'#94a3b8')}
   d.text(60,205,'A and B',K.c);d.text(160,205,'B only',K.g);d.text(268,205,'excluded once B is known','#94a3b8')}),
 samplingTree:schematic('Two-stage sampling tree',[P('g','Acceptable components',1,12,1,5),P('b','Defective components',2,8,1,3),S('rep','Sampling',['Without replacement','With replacement'])],
  p=>{const N=+p.g+ +p.b,w=p.rep==='With replacement',bb=p.b/N*(w?p.b/N:(p.b-1)/(N-1)),gg=p.g/N*(w?p.g/N:(p.g-1)/(N-1));return[['Both defective',f(bb,4)],['At least one defective',f(1-gg,4)]]},
  (d,p)=>{const g=+p.g,b=+p.b,N=g+b,w=p.rep==='With replacement',p1=g/N,q=[w?g/N:(g-1)/(N-1),w?g/N:g/(N-1)],A=[25,115],M=[[118,60],[118,170]],E=[[222,30],[222,90],[222,140],[222,200]];
   const br=(u,v,c,t)=>{d.line(...u,...v,c,2);d.dot(...v,c);d.text((u[0]+v[0])/2,(u[1]+v[1])/2+(v[1]<u[1]?-13:18),t,c)};br(A,M[0],K.g,f(p1,2));br(A,M[1],K.a,f(1-p1,2));d.dot(...A);
   br(M[0],E[0],K.g,f(q[0],2));br(M[0],E[1],K.a,f(1-q[0],2));br(M[1],E[2],K.g,f(q[1],2));br(M[1],E[3],K.a,f(1-q[1],2));
   [['good, good',p1*q[0]],['good, defective',p1*(1-q[0])],['defective, good',(1-p1)*q[1]],['defective, defective',(1-p1)*(1-q[1])]].forEach(([n,v],i)=>d.text(232,E[i][1]+4,n+' '+f(v,3),K.f,'start',9.5))}),
 independence:schematic('Independence laboratory',[P('pa','P(A)',.05,.95,.05,.5),P('pb','P(B)',0,1,.05,.5),P('pab','P(A ∩ B), limited to feasible values',0,1,.01,.25)],
  p=>{const i=joint(p);return[['P(B | A)',f(i/p.pa)],['P(B | not A)',f((p.pb-i)/(1-p.pa))],['Independent events',Math.abs(i-p.pa*p.pb)<.005?'Yes: P(A ∩ B) = P(A)P(B)':'No']]},
  (d,p)=>{const i=joint(p),W=260,H=160,x=50,y=20,wa=W*p.pa,h1=H*i/p.pa,h2=H*(p.pb-i)/(1-p.pa);d.rect(x,y,W,H);d.line(x+wa,y,x+wa,y+H);d.rect(x,y,wa,h1,K.c,K.c,.45);d.rect(x+wa,y,W-wa,h2,K.g,K.g,.45);
   d.line(x,y+H*p.pb,x+W,y+H*p.pb,K.a,2,{'stroke-dasharray':'6 4'});d.text(x+wa/2,y+H+16,'A');d.text(x+wa+(W-wa)/2,y+H+16,'not A');d.text(x-6,y+14,'B',K.c,'end');d.text(180,218,'Dashed line: unconditional P(B) = '+f(p.pb,2),K.a)}),
 totalProbability:schematic('Law of total probability: three production lines',[P('a','Production share A',0,70,5,50,'%'),P('b','Production share B (C is the remainder)',0,30,5,30,'%'),P('da','Defect rate, line A',0,10,.5,2,'%'),P('db','Defect rate, line B',0,10,.5,4,'%'),P('dc','Defect rate, line C',0,10,.5,5,'%')],
  p=>{const c=100-p.a-p.b,t=[p.a*p.da,p.b*p.db,c*p.dc].map(v=>v/1e4);return[['Contribution of A, B, C',t.map(v=>f(v,4)).join(', ')],['P(defective)',f(t[0]+t[1]+t[2],4)]]},
  (d,p)=>{const c=100-p.a-p.b,rows=[['A',p.a,p.da,K.c],['B',p.b,p.db,K.a],['C',c,p.dc,K.p]];d.dot(24,110);rows.forEach(([n,s,r,col],i)=>{const y=40+i*70;d.line(24,110,110,y,col,1+s/14);d.text(68,(110+y)/2+(i===2?16:-10),s+'%',col);d.circle(122,y,11,col);d.text(122,y+4,n,col);d.line(134,y,245,y,col,1.5);d.text(190,y-6,'defective '+r+'%',col);d.text(254,y+4,f(s*r/1e4,4),col,'start')});d.text(280,16,'joint probability')}),
 reliabilityBlocks:schematic('Series and parallel reliability',[S('mode','Configuration',['Series','Parallel']),P('n','Number of components',1,6,1,3),P('R','Individual reliability',0,100,1,90,'%')],
  p=>[['Series reliability',f((p.R/100)**p.n,4)],['Parallel reliability',f(1-(1-p.R/100)**p.n,4)]],
  (d,p)=>{const n=+p.n;if(p.mode==='Series'){d.line(20,65,340,65);const w=300/n;for(let i=0;i<n;i++)d.rect(30+i*w,50,w-14,30,K.c,'var(--gallery-paper,#111)');for(let i=0;i<n;i++)d.text(30+i*w+(w-14)/2,69,f(p.R,0)+'%',K.c,'middle',10)}
   else{const h=Math.min(24,108/n);d.line(60,15+h/2,60,15+h*(n-.5));d.line(300,15+h/2,300,15+h*(n-.5));d.line(20,65,60,65);d.line(300,65,340,65);for(let i=0;i<n;i++){const y=15+i*h;d.line(60,y+h/2,300,y+h/2);d.rect(150,y+2,60,h-4,K.c,'var(--gallery-paper,#111)');d.text(180,y+h/2+3,f(p.R,0)+'%',K.c,'middle',9)}}
   bars(d,[['Series system',(p.R/100)**n,K.a],['Parallel system',1-(1-p.R/100)**n,K.g]],30,150,300,1)}),
 monteCarlo:schematic('Monte Carlo estimate of the area of a quarter circle',[P('N','Random points N',50,2000,50,500),P('seed','Random sequence',1,9,1,1)],
  p=>{const r=seeded(p.seed*977);let h=0;for(let i=0;i<p.N;i++){const x=r(),y=r();h+=x*x+y*y<=1}const e=4*h/p.N;return[['Estimate of π',f(e,4)],['Absolute error',f(Math.abs(e-Math.PI),4)],['Expected error scale','proportional to 1/√N']]},
  (d,p)=>{const r=seeded(p.seed*977),x0=80,y0=208,L=195;d.rect(x0,y0-L,L,L);d.path('M'+x0+' '+(y0-L)+'A'+L+' '+L+' 0 0 1 '+(x0+L)+' '+y0,K.a);let inP='',outP='';for(let i=0;i<p.N;i++){const x=r(),y=r(),s='M'+(x0+x*L).toFixed(1)+' '+(y0-y*L).toFixed(1)+'h.1';if(x*x+y*y<=1)inP+=s;else outP+=s}
   d.path(inP,K.c,2.4,{'stroke-linecap':'round'});d.path(outP,K.p,2.4,{'stroke-linecap':'round'});d.text(x0+L+8,30,'inside',K.c,'start');d.text(x0+L+8,48,'outside',K.p,'start')}),
 pmfCdf:spec('PMF / PDF and CDF relationship',[S('mode','Variable type',['Continuous','Discrete']),P('x','Evaluation point x',0,3,.05,.6)],
  p=>{const m=[1,3,3,1];if(p.mode==='Discrete'){const F=m.reduce((s,v,i)=>s+(i<=p.x?v/8:0),0);return[['F(x) = P(X ≤ x)',f(F)],['Rule','sum of masses up to x']]}const x=Math.min(p.x,1);return[['Density f(x) = 2x',p.x<=1?f(2*p.x):'0'],['F(x) = x²',f(x*x)],['Rule','area under the density up to x']]},
  p=>p.mode==='Discrete'?{x:'x',y:'probability mass',xr:[-.5,3.5],yr:[0,.45],series:[{name:'PMF',color:C[0],bars:true,points:[[0,.125],[1,.375],[2,.375],[3,.125]]}]}:{x:'x',y:'density f(x)',xr:[0,1.2],yr:[0,2.2],series:[line('area = F(x)',x=>2*x,0,Math.min(p.x,1),3,{fill:true}),line('f(x) = 2x',x=>2*x,0,1,0)]},
  {extraPlots:p=>[p.mode==='Discrete'?{x:'x',y:'F(x)',xr:[-.5,3.5],yr:[0,1.1],series:[curve('CDF (right-continuous steps)',[[-.5,0],[0,0],[0,.125],[1,.125],[1,.5],[2,.5],[2,.875],[3,.875],[3,1],[3.5,1]],1),dots('at x',[[p.x,[1,3,3,1].reduce((s,v,i)=>s+(i<=p.x?v/8:0),0)]],2)]}:{x:'x',y:'F(x)',xr:[0,1.2],yr:[0,1.1],series:[line('CDF x²',x=>Math.min(1,x*x),0,1.2,1),dots('at x',[[Math.min(p.x,1.2),Math.min(1,p.x*p.x)]],2)]}]}),
 weibull:spec('Weibull reliability',[S('tab','Function',['Survival','Hazard rate']),P('k','Shape k',.5,5,.1,2),P('s','Scale η',.5,8,.1,3),P('t','Evaluation time',.1,10,.1,4)],
  p=>[['Survival probability',f(Math.exp(-((p.t/p.s)**p.k)),4)],['Hazard rate',f(p.k/p.s*(p.t/p.s)**(p.k-1),4)],['Trend',p.k<1?'Decreasing hazard':p.k>1?'Increasing hazard':'Constant hazard']],
  p=>{const g=p.tab==='Survival'?t=>Math.exp(-((t/p.s)**p.k)):t=>p.k/p.s*(t/p.s)**(p.k-1);const pts=range(.1,10).map(t=>[t,g(t)]),top=Math.max(...pts.map(q=>q[1]))*1.1;return{x:'time t',y:p.tab==='Survival'?'R(t)':'h(t)',xr:[0,10],yr:[0,top],segments:{color:'#FBBF24',list:[[[p.t,0],[p.t,top]]]},series:[curve(p.tab,pts),dots('evaluation time',[[p.t,g(p.t)]])]}}),
 fluxSurface:schematic('Flux through an inclined surface',[P('a','Angle to surface normal',0,180,5,30,'°'),P('v','Fluid speed',.5,5,.5,3,'m/s'),P('A','Surface area',.5,4,.5,2,'m²')],
  p=>{const c=Math.cos(p.a*Math.PI/180);return[['Normal velocity',f(p.v*c)+' m/s'],['Volumetric flux Q',f(p.v*c*p.A)+' m³/s']]},
  (d,p)=>{const t=p.a*Math.PI/180,h=25+p.A*17;for(let y=45;y<=185;y+=35)d.arrow(20,y,20+p.v*18,y,K.c);for(let y=45;y<=185;y+=35)d.arrow(250,y,250+p.v*18,y,K.c);d.line(180-h*Math.sin(t),115-h*Math.cos(t),180+h*Math.sin(t),115+h*Math.cos(t),K.a,6);d.arrow(180,115,180+65*Math.cos(t),115-65*Math.sin(t),K.g,2.5);d.text(180+78*Math.cos(t),119-78*Math.sin(t),'n',K.g);d.angle(180,115,30,0,p.a);d.text(20,28,'v',K.c,'start');d.text(180,220,'Q = v A cos θ (negative when the flow enters against n)')}),
 divergence:schematic('Divergence of the field F = (ax, by)',[P('a','a = ∂Fx/∂x',-2,2,.1,1),P('b','b = ∂Fy/∂y',-2,2,.1,.5)],
  p=>{const s=+(+p.a+ +p.b).toFixed(2);return[['Divergence a + b',f(s)],['Interpretation',s>0?'Net outflow: local source':s<0?'Net inflow: local sink':'No net flux: incompressible']]},
  (d,p)=>{for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++){if(!i&&!j)continue;const x=180+i*42,y=115-j*42;d.arrow(x,y,x+p.a*i*5.5,y-p.b*j*5.5,K.c,1.6);d.dot(x,y,'#64748b')}d.rect(159,94,42,42,K.a)}),
 advection:spec('Advection of a pulse: u(x,t) = u₀(x − ct)',[P('c','Advection speed c',-2,2,.1,1),P('t','Time t',0,3,.05,1)],p=>[['Pulse centre',f(p.c*p.t)],['Shape','unchanged (no diffusion)']],
  p=>({x:'x',y:'u',xr:[-7,7],yr:[0,1.15],series:[line('initial u₀',x=>Math.exp(-x*x),-7,7,1,{dash:true}),line('u at time t',x=>Math.exp(-((x-p.c*p.t)**2)),-7,7,0)]})),
 pipeArea:schematic('Continuity in a variable-area pipe',[P('A1','Inlet area A₁',1,8,.5,6,'cm²'),P('A2','Outlet area A₂',1,8,.5,2,'cm²'),P('u','Inlet speed u₁',.2,3,.1,1,'m/s')],
  p=>[['Outlet speed u₂',f(p.u*p.A1/p.A2)+' m/s'],['Volume flow rate',f(p.u*p.A1*1e-4*1000)+' L/s']],
  (d,p)=>{const h1=14+p.A1*8,h2=14+p.A2*8;d.path('M20 '+(110-h1)+'H110L230 '+(110-h2)+'H340M20 '+(110+h1)+'H110L230 '+(110+h2)+'H340',K.f,2.2);d.arrow(35,110,35+Math.min(75,p.u*20),110,K.c,3);d.arrow(240,110,240+Math.min(98,p.u*p.A1/p.A2*20),110,K.a,3);d.text(65,200,'A₁ u₁',K.c);d.text(285,200,'A₂ u₂',K.a);d.text(180,222,'A₁u₁ = A₂u₂ (incompressible, arrow length follows speed, capped)')}),
 generation:spec('Generation and consumption: dM/dt = G − kM',[P('G','Generation rate G',0,10,.5,4),P('k','Consumption coefficient k',.1,2,.1,.5),P('m','Initial amount M₀',0,20,1,2)],p=>[['Steady amount G/k',f(p.G/p.k)],['Time constant 1/k',f(1/p.k)]],
  p=>({x:'t',y:'M(t)',xr:[0,10],series:[line('M(t)',t=>p.G/p.k+(p.m-p.G/p.k)*Math.exp(-p.k*t),0,10),line('steady state',()=>p.G/p.k,0,10,1,{dash:true})]})),
 burgers:spec('Nonlinear conservation: u_t + u u_x = 0',[P('a','Initial amplitude a',.2,2,.1,1),P('t','Time as a fraction of breaking time',0,1,.05,.5)],p=>{const ts=Math.exp(.5)/(Math.SQRT2*p.a);return[['Breaking time t*',f(ts)],['Current time',f(p.t*ts)],['Behaviour',p.t<1?'Front steepens':'Vertical front: shock forms']]},
  p=>{const ts=Math.exp(.5)/(Math.SQRT2*p.a),t=p.t*ts;return{x:'x',y:'u',xr:[-3,5],yr:[0,2.2],series:[line('initial profile',x=>p.a*Math.exp(-x*x),-3,5,1,{dash:true}),curve('profile at time t',range(-3,5,400).map(s=>[s+p.a*Math.exp(-s*s)*t,p.a*Math.exp(-s*s)]),0)]}}),
 pdeClassify:spec('PDE classification: A u_xx + B u_xy + C u_yy = 0',[P('A','A',-3,3,.5,1),P('B','B',-4,4,.5,0),P('C','C',-3,3,.5,-1)],
  p=>{const D=p.B*p.B-4*p.A*p.C;return[['Discriminant B² − 4AC',f(D)],['Type',D>0?'Hyperbolic: two real characteristic families':D<0?'Elliptic: no real characteristics':'Parabolic: one repeated family']]},
  p=>{const D=p.B*p.B-4*p.A*p.C,m=D<0||!+p.A?[]:D===0?[p.B/(2*p.A)]:[(p.B+Math.sqrt(D))/(2*p.A),(p.B-Math.sqrt(D))/(2*p.A)];return{x:'x',y:'y',xr:[-2,2],yr:[-3,3],series:[...m.map((s,i)=>line('dy/dx = '+f(s,2),x=>s*x,-2,2,i)),dots(m.length?'':'no real characteristic direction',[[0,0]],3)]}}),
 heatVsWave:spec('Diffusion and wave propagation from the same initial pulse',[P('t','Time t',0,3,.05,.8)],p=>[['Heat equation','spreads and lowers the peak'],['Wave equation','splits into two travelling halves']],
  p=>({x:'x',y:'u',xr:[-6,6],yr:[0,1.15],series:[line('initial pulse',x=>Math.exp(-x*x),-6,6,1,{dash:true}),line('heat (α = 1)',x=>Math.exp(-x*x/(1+4*p.t))/Math.sqrt(1+4*p.t),-6,6,2),line('wave (c = 1)',x=>(Math.exp(-((x-p.t)**2))+Math.exp(-((x+p.t)**2)))/2,-6,6,0)]})),
 spaceTime:spec('Space-time characteristics and domain of dependence',[P('x0','Observation position',-2,2,.1,0),P('t0','Observation time',.2,3,.1,1.5),P('c','Propagation speed',.5,2,.1,1)],
  p=>[['Domain of dependence','['+f(p.x0-p.c*p.t0,2)+', '+f(Number(p.x0)+p.c*p.t0,2)+']']],
  p=>{const a=p.x0-p.c*p.t0,b=Number(p.x0)+p.c*p.t0;return{x:'x',y:'t',xr:[-8.5,8.5],yr:[0,3.4],series:[curve('backward characteristics',[[a,0],[+p.x0,+p.t0],[b,0]],0),curve('domain of dependence',[[a,.02],[b,.02]],3,{thick:true}),dots('observation point',[[+p.x0,+p.t0]])]}}),
 standingMode:spec('Standing-wave normal modes on a fixed string',[P('n','Mode number n',1,6,1,2),P('t','Dimensionless time ct/L',0,2,.01,.15)],p=>[['Nodes (including ends)',String(+p.n+1)],['Antinodes',String(p.n)],['Frequency ratio f_n/f_1',String(p.n)]],
  p=>({x:'x / L',y:'u / A',xr:[0,1],yr:[-1.2,1.2],series:[line('envelope',x=>Math.abs(Math.sin(p.n*Math.PI*x)),0,1,1,{dash:true}),line('',x=>-Math.abs(Math.sin(p.n*Math.PI*x)),0,1,1,{dash:true}),line('displacement',x=>Math.sin(p.n*Math.PI*x)*Math.cos(p.n*Math.PI*p.t),0,1,0),dots('nodes',Array.from({length:+p.n+1},(_,i)=>[i/p.n,0]),3)]})),
 circularHarmonic:schematic('Harmonic field in a disc: u = (r/R)ⁿ cos nθ',[P('n','Angular mode n',1,6,1,1),P('r','Radial position r/R',0,1,.05,.5),P('th','Angular position θ',0,360,5,0,'°')],
  p=>[['Local field value',f(p.r**p.n*Math.cos(p.n*p.th*Math.PI/180))],['Radial amplitude (r/R)ⁿ',f(p.r**p.n)]],
  (d,p)=>{const O=[150,115],R=100;for(let i=0;i<8;i++)for(let j=0;j<48;j++){const r0=R*i/8,r1=R*(i+1)/8,a=j*Math.PI/24,b=(j+1)*Math.PI/24+.01,v=((i+.5)/8)**p.n*Math.cos(p.n*(a+Math.PI/48)),pt=(r,t)=>(O[0]+r*Math.cos(t)).toFixed(1)+' '+(O[1]-r*Math.sin(t)).toFixed(1);d.add('path',{d:'M'+pt(r0,a)+'L'+pt(r1,a)+'A'+r1+' '+r1+' 0 0 0 '+pt(r1,b)+'L'+pt(r0,b)+'Z',fill:v>=0?'#22d3ee':'#f472b6','fill-opacity':Math.abs(v).toFixed(3),stroke:'none'})}
   d.circle(...O,R);d.circle(...O,R*p.r,K.a);const t=p.th*Math.PI/180;d.add('circle',{cx:O[0]+R*p.r*Math.cos(t),cy:O[1]-R*p.r*Math.sin(t),r:5,fill:K.a,stroke:'#000'});d.text(275,60,'u > 0',K.c,'start');d.text(275,80,'u < 0',K.p,'start')}),
 greenFunction:spec("Green's function for −G″ = δ(x − ξ), G(0) = G(1) = 0",[P('xi','Source position ξ',.05,.95,.05,.4)],p=>[['Left slope 1 − ξ',f(1-p.xi)],['Right slope −ξ',f(-p.xi)],['Peak ξ(1 − ξ)',f(p.xi*(1-p.xi))],['Derivative jump','−1']],
  p=>({x:'x',y:'G(x, ξ)',xr:[0,1],yr:[0,.3],series:[curve('G(x, ξ)',[[0,0],[+p.xi,p.xi*(1-p.xi)],[1,0]]),dots('source',[[+p.xi,p.xi*(1-p.xi)]])]})),
 boundaryCompare:spec('Effect of boundary conditions on heat decay (L = 1, α = 1)',[P('t','Time t',0,.5,.005,.05)],p=>[['Dirichlet rate','π² (both ends cold)'],['Neumann rate','π² (insulated; mean conserved)'],['Mixed rate','π²/4 (slowest)']],
  p=>({x:'x / L',y:'u',xr:[0,1],yr:[-1.1,1.15],series:[line('Dirichlet',x=>Math.sin(Math.PI*x)*Math.exp(-(Math.PI**2)*p.t),0,1),line('Neumann',x=>Math.cos(Math.PI*x)*Math.exp(-(Math.PI**2)*p.t),0,1,1),line('cold end, insulated end',x=>Math.sin(Math.PI*x/2)*Math.exp(-(Math.PI**2)*p.t/4),0,1,3)]})),
 heatedRod:spec('Steady internally heated rod, ends at T₀ = 20 °C',[P('q','Volumetric heating q',0,50,1,20,'kW/m³'),P('k','Conductivity k',1,50,1,15,'W/(m K)'),P('L','Length L',.1,1,.05,.5,'m')],
  p=>[['Maximum temperature (mid-rod)',f(20+p.q*1000*p.L**2/(8*p.k),1)+' °C'],['Heat leaving each end',f(p.q*1000*p.L/2,0)+' W/m²']],
  p=>({x:'x (m)',y:'T (°C)',xr:[0,+p.L],series:[line('T(x)',x=>20+p.q*1000/(2*p.k)*x*(p.L-x),0,+p.L)]})),
 spectrumLimit:spec('From Fourier series to Fourier transform',[P('T','Period T of a unit-width pulse',2,32,1,4)],p=>[['Line spacing 2π/T',f(2*Math.PI/p.T)],['Limit','lines fill the continuous transform']],
  p=>{const d=2*Math.PI/p.T,pts=[];for(let n=-Math.floor(20/d);n<=20/d;n++)pts.push([n*d,sinc(n*d/2)]);return{x:'angular frequency ω',y:'T cₙ',xr:[-20,20],yr:[-.3,1.1],segments:{color:'#22D3EE',list:pts.map(([x,y])=>[[x,0],[x,y]])},series:[line('transform sin(ω/2)/(ω/2)',w=>sinc(w/2),-20,20,1),dots('series lines',pts,0)]}}),
 ftShift:spec('Time shifting: f(t − a) ↔ e^(−iωa) F(ω)',[P('a','Shift a',-3,3,.1,1)],p=>[['Magnitude spectrum','unchanged'],['Added phase','−ωa (slope '+f(-p.a,1)+')']],
  p=>({x:'t',y:'f',xr:[-6,6],yr:[0,1.15],series:[line('f(t)',t=>Math.exp(-t*t),-6,6,1,{dash:true}),line('f(t − a)',t=>Math.exp(-((t-p.a)**2)),-6,6,0)]}),
  {extraPlots:p=>[{x:'ω',y:'phase (rad)',xr:[-4,4],yr:[-13,13],series:[line('phase −ωa',w=>-w*p.a,-4,4,2)]}]}),
 ftScale:spec('Time scaling: f(at) ↔ (1/|a|) F(ω/a)',[P('a','Scale factor a',.3,3,.1,2)],p=>[['Time width',f(1/p.a,2)+' × original'],['Spectral width',f(p.a,1)+' × original'],['Spectral peak',f(1/p.a,2)+' × original']],
  p=>({x:'t',y:'f',xr:[-5,5],yr:[0,1.15],series:[line('f(t)',t=>Math.exp(-t*t),-5,5,1,{dash:true}),line('f(at)',t=>Math.exp(-((p.a*t)**2)),-5,5,0)]}),
  {extraPlots:p=>[{x:'ω',y:'|F| / √π',xr:[-10,10],series:[line('original',w=>Math.exp(-w*w/4),-10,10,1,{dash:true}),line('scaled',w=>Math.exp(-((w/p.a)**2)/4)/p.a,-10,10,0)]}]}),
 timeDelay:spec('Second shifting theorem: u(t − a) f(t − a)',[P('a','Delay a',0,4,.1,1.5)],p=>[['Time signal','zero until t = a'],['Transform','F(s) = e^(−'+f(p.a,1)+'s) / (s(s + 1))']],
  p=>({x:'t',y:'response',xr:[0,8],yr:[0,1.15],series:[line('f(t) = 1 − e^(−t)',t=>1-Math.exp(-t),0,8,1,{dash:true}),line('delayed by a',t=>t<p.a?0:1-Math.exp(-(t-p.a)),0,8,0)]})),
 periodicPulse:spec('Periodic pulse train and its Laplace transform',[P('P','Period P',.5,6,.1,2,'s')],p=>[['Transform','F(s) = 1 / (s(1 + e^(−'+f(p.P/2,2)+'s)))'],['Duty cycle','50 %']],
  p=>{const pts=[[0,1]];for(let t=0;t<12;t+=+p.P){const a=Math.min(12,t+p.P/2),b=Math.min(12,t+ +p.P);pts.push([t,1],[a,1],[a,0],[b,0]);if(b<12)pts.push([b,1])}return{x:'t (s)',y:'f(t)',xr:[0,12],yr:[0,1.3],series:[curve('pulse train',pts)]}}),
 cellMatrix:schematic('Cell–matrix force transmission (springs in series)',[P('kc','Cell stiffness',1,50,1,10,'pN/µm'),P('km','Matrix stiffness',1,100,1,20,'pN/µm'),P('x','Total displacement',0,5,.1,2,'µm')],
  p=>{const k=p.kc*p.km/(+p.kc+ +p.km),F=k*p.x;return[['Effective stiffness',f(k,2)+' pN/µm'],['Transmitted force',f(F,2)+' pN'],['Cell deformation',f(F/p.kc,2)+' µm'],['Matrix deformation',f(F/p.km,2)+' µm']]},
  (d,p)=>{const F=p.x*p.kc*p.km/(+p.kc+ +p.km),dc=F/p.kc,dm=F/p.km,j=150+dc*14,e=280+p.x*14;d.line(20,55,20,115,K.f,5);spring(d,20,j,85,K.c);spring(d,j,e,85,K.g);d.dot(j,85);d.arrow(e,85,Math.min(352,e+12+F/6),85,K.a,3);d.text(85,62,'cell',K.c);d.text((j+e)/2,62,'matrix',K.g);d.text(336,112,'F',K.a);
   const t=Math.max(p.x,1e-9);d.rect(30,160,300*dc/t,18,K.c,K.c,.6);d.rect(30+300*dc/t,160,300*dm/t,18,K.g,K.g,.6);d.text(30,150,'Share of total deformation',K.f,'start');d.text(30,196,'cell '+f(100*dc/t,0)+'%',K.c,'start');d.text(330,196,'matrix '+f(100*dm/t,0)+'%',K.g,'end')}),
 epithelialBending:schematic('Active epithelial bending',[P('a','Apical strain',-20,20,1,-15,'%'),P('b','Basal strain',-20,20,1,5,'%'),P('h','Tissue thickness',5,40,1,20,'µm')],
  p=>{const k=(p.b-p.a)/100/p.h;return[['Curvature (εbasal − εapical)/h',f(k,4)+' µm⁻¹'],['Shape',k>0?'Apical side concave':k<0?'Basal side concave':'Flat']]},
  (d,p)=>{const k=(p.b-p.a)/100,L=260,ang=clamp(k*6,-2.4,2.4),th=18+p.h;if(Math.abs(ang)<.01){d.line(50,95,310,95,K.c,4);d.line(50,95+th,310,95+th,K.a,4)}else{const R=L/Math.abs(ang),s=Math.sign(ang),cy=110-s*R,pt=(r,t)=>[180+r*Math.sin(t),cy+s*r*Math.cos(t)],arc=(r,c)=>{const pts=range(-Math.abs(ang)/2,Math.abs(ang)/2,60).map(t=>pt(r,t).map(v=>v.toFixed(1)).join(' '));d.path('M'+pts.join('L'),c,4)};arc(R-th/2,s>0?K.c:K.a);arc(R+th/2,s>0?K.a:K.c)}
   d.text(16,206,'apical surface (top)',K.c,'start');d.text(344,206,'basal surface (bottom)',K.a,'end');d.text(180,224,'Curvature exaggerated for visibility')}),
 fibreStretch:schematic('Fibre orientation and stretch (incompressible uniaxial)',[P('a','Initial fibre angle',0,90,5,30,'°'),P('l','Applied longitudinal stretch λ',1,2,.05,1.3)],
  p=>{const t=p.a*Math.PI/180,I=p.l**2*Math.cos(t)**2+Math.sin(t)**2/p.l,n=Math.atan2(Math.sin(t)/Math.sqrt(p.l),p.l*Math.cos(t))*180/Math.PI;return[['Fibre invariant I₄',f(I)],['Fibre stretch √I₄',f(Math.sqrt(I))],['Deformed fibre angle',f(n,1)+'°']]},
  (d,p)=>{const t=p.a*Math.PI/180,L=80,draw=(cx,lx,ly,name,c)=>{const w=L*lx,h=L*ly;d.rect(cx-w/2,105-h/2,w,h);const u=Math.cos(t)*lx,v=Math.sin(t)*ly,n=Math.hypot(Math.cos(t),Math.sin(t)),s=Math.min(w/2/Math.max(Math.abs(u),1e-6),h/2/Math.max(Math.abs(v),1e-6))*.92;d.line(cx-u*s,105+v*s,cx+u*s,105-v*s,c,3);d.text(cx,200,name,c)};draw(70,1,1,'reference',K.a);draw(245,+p.l,1/Math.sqrt(p.l),'stretched',K.c);d.arrow(312,26,348,26,K.g);d.text(305,30,'λ',K.g,'end')}),
 drainageTime:spec('Fluid redistribution timescale τ = L²/D',[P('L','Drainage length L',.1,5,.1,2,'mm'),P('D','Effective diffusivity D',.01,1,.01,.2,'mm²/s')],p=>[['Characteristic time τ',f(p.L*p.L/p.D,2)+' s'],['Doubling L','quadruples τ']],
  p=>({x:'L (mm)',y:'τ (s)',xr:[0,5],series:[line('τ = L²/D',L=>L*L/p.D,0,5),dots('current tissue',[[+p.L,p.L*p.L/p.D]])]})),
 architecture:spec('Muscle architecture and force',[P('V','Muscle volume',50,600,10,250,'cm³'),P('L','Optimal fibre length',2,20,.5,7,'cm'),P('a','Pennation angle',0,40,1,15,'°')],
  p=>[['Physiological cross-sectional area V/L',f(p.V/p.L,1)+' cm²'],['Force along tendon (25 N/cm²)',f(25*p.V/p.L*Math.cos(p.a*Math.PI/180),0)+' N']],
  p=>({x:'fibre length (cm)',y:'tendon force (N)',xr:[2,20],series:[line('at current volume and pennation',L=>25*p.V/L*Math.cos(p.a*Math.PI/180),2,20),dots('current design',[[+p.L,25*p.V/p.L*Math.cos(p.a*Math.PI/180)]])]})),
 muscleTendon:spec('Muscle–tendon equilibrium',[P('L','Total muscle–tendon length',23,30,.25,26,'cm'),P('a','Muscle activation',0,100,5,50,'%'),P('k','Tendon stiffness',20,200,5,80,'N/cm')],
  p=>{const u=unit(p);return[['Muscle length',f(u.Lm,2)+' cm'],['Tendon length',f(p.L-u.Lm,2)+' cm'],['Equilibrium force',f(u.F,1)+' N'],['Tendon elastic energy',f(.5*p.k*u.dl**2/100,2)+' J']]},
  p=>{const u=unit(p),act=L=>p.a*Math.exp(-(((L-10)/4.5)**2))+(L>10?5*(Math.exp(5*(L/10-1))-1)/(Math.E-1):0);return{x:'muscle fibre length (cm)',y:'force (N)',xr:[6,15],yr:[0,130],series:[line('muscle (active + passive)',act,6,15),line('tendon',L=>p.k*Math.max(0,p.L-L-15),6,15,1),dots('equilibrium',[[u.Lm,u.F]],2)]}}),
 forceShare:schematic('Muscle force sharing about a joint',[P('M','Required joint moment',5,100,5,40,'N·m'),P('s','Moment contributed by muscle 1',0,100,5,60,'%'),P('r1','Muscle 1 moment arm',1,8,.5,4,'cm'),P('r2','Muscle 2 moment arm',1,8,.5,3,'cm')],
  p=>[['Muscle 1 force',f(p.M*p.s/p.r1,0)+' N'],['Muscle 2 force',f(p.M*(100-p.s)/p.r2,0)+' N'],['Total muscle force',f(p.M*p.s/p.r1+p.M*(100-p.s)/p.r2,0)+' N']],
  (d,p)=>{const F1=p.M*p.s/p.r1,F2=p.M*(100-p.s)/p.r2;d.line(40,95,330,95,K.f,5);d.circle(40,95,9);for(const [F,r,c,n] of [[F1,p.r1,K.c,'F₁'],[F2,p.r2,K.a,'F₂']]){const x=40+r*30;d.arrow(x,95,x,95-Math.min(70,8+F/40),c,3);d.text(x,95-Math.min(70,8+F/40)-7,n,c)}
   d.line(40,112,40+p.r1*30,112,K.c,2);d.line(40,124,40+p.r2*30,124,K.a,2);d.text(46+p.r1*30,116,'r₁',K.c,'start');d.text(46+p.r2*30,129,'r₂',K.a,'start');bars(d,[['Muscle 1 moment share',p.s/100,K.c],['Muscle 2 moment share',1-p.s/100,K.a]],40,160,280,1)}),
 ventricle:schematic('Ventricular pumping model',[P('edv','End-diastolic volume',80,200,5,120,'mL'),P('esv','End-systolic volume',20,75,5,50,'mL'),P('hr','Model pumping frequency',40,180,5,75,'cycles/min')],
  p=>{const sv=p.edv-p.esv;return[['Stroke volume',sv+' mL'],['Ejection fraction',f(100*sv/p.edv,1)+' %'],['Cardiac output',f(sv*p.hr/1000,2)+' L/min'],['Cycle duration',f(60/p.hr,2)+' s']]},
  (d,p)=>{const r=v=>12*Math.cbrt(v);d.circle(100,105,r(p.edv),K.c);d.circle(265,105,r(p.esv),K.a);d.arrow(180,105,205,105,K.g,3);d.text(100,200,'filled: '+p.edv+' mL',K.c);d.text(265,200,'emptied: '+p.esv+' mL',K.a);d.text(192,90,'eject',K.g);d.text(180,222,'Ideal spheres: radius proportional to the cube root of volume')}),
 elastance:spec('Time-varying ventricular elastance',[P('t','Cardiac-cycle position',0,100,1,25,'%'),P('E','Maximum elastance',.5,4,.1,2,'mmHg/mL'),P('V','Fixed chamber volume',40,180,5,100,'mL')],
  p=>[['Instantaneous elastance',f(elast(p),2)+' mmHg/mL'],['Chamber pressure E(V − V₀), V₀ = 10 mL',f(elast(p)*(p.V-10),1)+' mmHg']],
  p=>({x:'cycle position (%)',y:'E(t) (mmHg/mL)',xr:[0,100],yr:[0,4.2],series:[line('elastance',t=>elast({...p,t}),0,100),dots('current instant',[[+p.t,elast(p)]])]})),
 pvCoupling:spec('Ventricular–arterial pressure–volume coupling',[P('Ees','Ventricular elastance',.5,4,.1,2,'mmHg/mL'),P('Ea','Effective arterial elastance',.5,4,.1,1.5,'mmHg/mL'),P('edv','End-diastolic volume',80,180,5,130,'mL')],
  p=>{const esv=(p.Ees*10+p.Ea*p.edv)/(+p.Ees+ +p.Ea);return[['End-systolic volume',f(esv,1)+' mL'],['Stroke volume',f(p.edv-esv,1)+' mL'],['End-systolic pressure',f(p.Ees*(esv-10),1)+' mmHg'],['Elastance ratio Ees/Ea',f(p.Ees/p.Ea,2)]]},
  p=>{const esv=(p.Ees*10+p.Ea*p.edv)/(+p.Ees+ +p.Ea),es=p.Ees*(esv-10);return{x:'volume (mL)',y:'pressure (mmHg)',xr:[0,190],yr:[0,Math.max(150,es*1.4)],series:[line('ESPVR',v=>p.Ees*(v-10),10,Math.min(190,10+Math.max(150,es*1.4)/p.Ees),3),line('arterial load line',v=>p.Ea*(p.edv-v),Math.max(0,p.edv-Math.max(150,es*1.4)/p.Ea),+p.edv,0,{dash:true}),curve('schematic PV loop',[[+p.edv,8],[+p.edv,es*.75],[(+p.edv+esv)/2,es*1.12],[esv,es],[esv,8],[+p.edv,8]],5),dots('end systole',[[esv,es]])]}}),
 tubeLaw:spec('Collapsible vein tube law',[P('A','Relative lumen area A/A₀',.2,1.3,.01,.7),P('K','Tube-law stiffness',1,10,.5,3,'mmHg')],
  p=>{const P_=p.K*(p.A**10-p.A**-1.5);return[['Transmural pressure',f(P_,2)+' mmHg'],['Configuration',p.A<.5?'Collapsed, dumbbell-like':p.A<.95?'Partly collapsed, elliptical':'Distended, near circular']]},
  p=>({x:'A / A₀',y:'transmural pressure (mmHg)',xr:[.2,1.3],yr:[-30,30],series:[line('p = K[(A/A₀)¹⁰ − (A/A₀)^(−3/2)]',a=>p.K*(a**10-a**-1.5),.2,1.3),dots('current state',[[+p.A,p.K*(p.A**10-p.A**-1.5)]])]})),
 muscleOptim:schematic('Muscle-force optimisation (minimum sum of squared normalised forces)',[P('M','Required joint moment',5,80,1,30,'N·m'),P('r1','Muscle 1 moment arm',1,8,.5,4,'cm'),P('r2','Muscle 2 moment arm',1,8,.5,3,'cm'),P('m1','Muscle 1 force capacity',200,2000,50,1000,'N'),P('m2','Muscle 2 force capacity',200,2000,50,700,'N')],
  p=>{const q=muscle(p);return q.feasible?[['Muscle 1 force',f(q.F[0],0)+' N ('+f(100*q.F[0]/p.m1,1)+' %)'],['Muscle 2 force',f(q.F[1],0)+' N ('+f(100*q.F[1]/p.m2,1)+' %)'],['Moment produced',f((q.F[0]*p.r1+q.F[1]*p.r2)/100,1)+' N·m']]:[['Status','Infeasible: required moment exceeds both capacities together'],['Maximum moment',f((p.r1*p.m1+p.r2*p.m2)/100,1)+' N·m']]},
  (d,p)=>{const q=muscle(p),X=v=>50+v/2000*280,Y=v=>190-v/2000*170;d.arrow(50,190,345,190);d.arrow(50,190,50,12);d.text(200,218,'muscle 1 force F₁ (0 to 2000 N)');d.text(58,18,'F₂',K.f,'start');d.rect(50,Y(p.m2),X(p.m1)-50,190-Y(p.m2),'#64748b','#64748b',.15);
   const M=p.M*100,pts=[];for(const F1 of range(0,2000,200)){const F2=(M-p.r1*F1)/p.r2;if(F2>=0&&F2<=2000)pts.push(X(F1).toFixed(1)+' '+Y(F2).toFixed(1))}if(pts.length)d.path('M'+pts.join('L'),K.a,2);d.dot(X(q.F[0]),Y(q.F[1]),K.c);d.circle(X(q.F[0]),Y(q.F[1]),7,K.c);d.text(340,30,'line: r₁F₁ + r₂F₂ = M',K.a,'end');d.text(340,48,'shaded: within capacity','#94a3b8','end')}),
 forwardDynamics:spec('Forward dynamics of a rotational oscillator',[S('method','Integrator',['Explicit Euler','Semi-implicit Euler','Runge–Kutta 4']),P('w','Natural frequency √(k/I)',.5,4,.1,2,'rad/s'),P('h','Time step',.01,.4,.01,.15,'s')],
  p=>{const s=integrate(p),[t,q]=s.at(-1);return[['Exact q at end',f(Math.cos(p.w*t),3)],['Numerical q at end',f(q,3)],['Peak numerical amplitude',f(Math.max(...s.map(x=>Math.abs(x[1]))),3)]]},
  p=>({x:'time (s)',y:'q / q₀',xr:[0,10],series:[line('exact',t=>Math.cos(p.w*t),0,10,3),curve(p.method,integrate(p),1)]})),
 heatChooser:schematic('Which heat diffusion equation applies?',[S('t','Time dependence',['Steady state','Transient']),S('g','Internal heat generation',['No generation','Generation present'])],
  p=>[['Governing equation',p.t==='Steady state'?(p.g==='No generation'?'∇²T = 0 (Laplace)':'∇²T + q/k = 0 (Poisson)'):(p.g==='No generation'?'∇²T = (1/α) ∂T/∂t (Fourier)':'∇²T + q/k = (1/α) ∂T/∂t (general)')]],
  (d,p)=>{const g=p.g!=='No generation',tr=p.t==='Transient',y=x=>{const s=(x-70)/220;return 55+110*s-(g?95*s*(1-s):0)};d.rect(70,30,220,160);
   const path=(fn,c,w,e)=>d.path('M'+range(70,290,60).map(x=>x+' '+fn(x).toFixed(1)).join('L'),c,w,e);if(tr)for(const a of [.75,.4])path(x=>y(x)+(165-y(x))*a,'#94a3b8',1.2,{'stroke-dasharray':'4 4'});path(y,K.a,2.6);
   if(g)for(const x of [125,180,235]){d.circle(x,165,9,K.p);d.text(x,169,'q',K.p)}d.text(62,59,'hot',K.a,'end');d.text(298,169,'cold',K.c,'start');d.text(180,18,'Temperature profile across a wall');d.text(180,212,tr?'Dashed: earlier instants approaching the final profile':'Profile does not change with time')})
};

// The measurement chain of the selected instrument, drawn from the same five outputs the tool lists.
export function drawChain(d,rows){rows.forEach(([stage,what],i)=>{const y=6+i*45;d.rect(20,y,320,34,K.c,K.c,.1);d.text(30,y+14,stage,K.c,'start');d.text(30,y+28,what.length>58?what.slice(0,56)+'…':what,K.f,'start',10);if(i<rows.length-1)d.arrow(180,y+34,180,y+45,K.g)})}

// Exact titles (after the "Interactive tool N —" prefix) whose keyword match produced the wrong simulator.
// Notes tools whose subject matches an audited revision model reuse that model.
for(const id of ['rev11Eigen','rev11Orth','rev12Half','rev13Gaussian'])extraSpecs[id]=revisionModels[id];

// AML2070 laboratories whose imported descriptions specify a model that keyword matching missed.
const polyline=pts=>'M'+pts.map(q=>q[0]+' '+q[1]).join('L');
const D2R=Math.PI/180;
const gaitShape={Hip:s=>10+20*Math.cos(2*Math.PI*s),Knee:s=>3+17*Math.exp(-(((s-.14)/.08)**2))+58*Math.exp(-(((s-.72)/.1)**2)),Ankle:s=>-6*Math.exp(-(((s-.07)/.05)**2))+10*Math.exp(-(((s-.45)/.15)**2))-18*Math.exp(-(((s-.63)/.07)**2))};
const activation=(t,p)=>{const on=0.1,off=on+p.D,ta=p.ta/1000,td=p.td/1000;if(t<on)return 0;const rise=u=>p.u*(1-Math.exp(-(u-on)/ta));return t<=off?rise(t):rise(off)*Math.exp(-(t-off)/td)};
// Qualitative teaching curve with an upturn as the lumen approaches cell size.
const confinementViscosity=D=>1+2*(1-Math.exp(-D/95))+3.6*Math.exp(-(D-4)/3.4);
const jointAngle=p=>p.A*Math.sin(2*Math.PI*p.fr*p.t);
const turn=(x,y,length,angle)=>[x+length*Math.cos(angle*D2R),y-length*Math.sin(angle*D2R)];
const muscleLength=p=>Math.hypot(p.b*Math.cos(p.theta*D2R)-p.a,p.b*Math.sin(p.theta*D2R));
function signedArc(d,x,y,r,value,color,label){
 if(value!==0){
  const end=Math.sign(value)*125;
  d.angle(x,y,r,0,end,color);
  d.arrow(...turn(x,y,r,end-Math.sign(end)*12),...turn(x,y,r,end),color,2.5);
 }else d.circle(x,y,r,color);
 d.text(x,y+r+23,label,color);
}
const elasticGauges={
 'Bourdon tube':['Curved tube tends to straighten','Local mechanical indication'],
 'Diaphragm':['Membrane flexes under differential pressure','Low or differential pressure'],
 'Bellows':['Corrugations expand axially','Axial displacement for indication or control']
};
const vacuumGauges={
 'McLeod':['Gas is compressed to read its pressure','Permanent gases; condensable vapours can bias the result'],
 'Pirani':['Heat loss from a filament varies with pressure','Response depends on gas composition'],
 'Ionization':['Ion current tracks gas density','High vacuum; gas-specific sensitivity']
};
function comparison(p,models){
 const [principle,use]=models[p.instrument];
 return [['Principle',principle],['Application or limitation',use]];
}

const maxwellAt=p=>{const x=p.wt,Gs=p.G*x*x/(1+x*x),Gl=p.G*x/(1+x*x);return{Gs,Gl,d:Math.atan2(1,x),mag:Math.hypot(Gs,Gl)}};
Object.assign(extraSpecs,{
 cablePrestress:spec('Prestressed cable: transverse stiffness',[P('T','Cable tension T',1,100,1,20,'nN'),P('L','Cable length L',2,50,1,10,'µm'),P('x','Midpoint deflection δ',0,5,0.05,1,'µm')],
  p=>[['Restoring force 2T sin θ',f(2*p.T*p.x/Math.hypot(p.L/2,p.x))+' nN'],['Small-deflection stiffness 4T/L',f(4*p.T/p.L)+' nN/µm'],['Linear estimate kδ',f(4*p.T*p.x/p.L)+' nN']],
  p=>({x:'δ (µm)',y:'force (nN)',series:[line('constant-tension cable',x=>2*p.T*x/Math.hypot(p.L/2,x),0,5),line('linear kδ',x=>4*p.T*x/p.L,0,5,1,{dash:true}),dots('selected',[[p.x,2*p.T*p.x/Math.hypot(p.L/2,p.x)]],2)]})),
 actinScaling:spec('Cytoskeletal network: relative-density scaling',[P('Ef','Filament modulus E_f',0.5,3,0.1,2,'GPa'),P('phi','Relative density ρ*/ρ_s',0.001,0.05,0.001,0.01)],
  p=>[['Network modulus E* ≈ E_f (ρ*/ρ_s)²',f(p.Ef*1e6*p.phi**2)+' kPa'],['Doubling density multiplies E* by','4']],
  p=>({x:'relative density',y:'E* (kPa)',series:[line('E* ∝ (ρ*/ρ_s)²',x=>p.Ef*1e6*x*x,0,0.05),dots('selected',[[p.phi,p.Ef*1e6*p.phi**2]])]})),
 planeStress:schematic('Two-dimensional deformation in plane stress',[P('E','Young modulus E',1,100,1,10,'kPa'),P('nu','Poisson ratio ν',0,0.49,0.01,0.3),P('ex','Strain εx',-0.2,0.3,0.01,0.1),P('ey','Strain εy',-0.2,0.3,0.01,0),P('g','Shear strain γ',-0.3,0.3,0.01,0.1)],
  p=>{const k=p.E/(1-p.nu**2);return[['σx = E(εx + νεy)/(1−ν²)',f(k*(p.ex+p.nu*p.ey))+' kPa'],['σy = E(εy + νεx)/(1−ν²)',f(k*(p.ey+p.nu*p.ex))+' kPa'],['τxy = Eγ/(2(1+ν))',f(p.E*p.g/(2*(1+p.nu)))+' kPa']]},
  (d,p)=>{const x0=110,y0=150,s=100,map=(u,v)=>[x0+s*((1+p.ex)*u+p.g*v),y0-s*(1+p.ey)*v];d.path(polyline([[x0,y0],[x0+s,y0],[x0+s,y0-s],[x0,y0-s],[x0,y0]]),K.f,1.2,{'stroke-dasharray':'4 4'});
   for(let i=0;i<=4;i++){const q=i/4;d.path(polyline([map(q,0),map(q,1)]),K.c,1.4);d.path(polyline([map(0,q),map(1,q)]),K.c,1.4)}d.text(180,180,'dashed: undeformed · solid: deformed',K.f)}),
 engStressStrain:schematic('Engineering stress and strain',[P('F','Force F',1,100,1,20,'N'),P('A','Initial area A₀',5,100,1,25,'mm²'),P('L','Initial length L₀',10,100,1,40,'mm'),P('dL','Elongation ΔL',0,30,0.5,6,'mm')],
  p=>[['Engineering stress F/A₀',f(p.F/p.A)+' MPa'],['Engineering strain ΔL/L₀',f(p.dL/p.L)],['Stretch ratio λ',f(1+p.dL/p.L)],['Final length L₀ + ΔL',f(p.L+p.dL)+' mm']],
  (d,p)=>{const s=2,w=p.L*s,h=14+p.A*.25;d.text(30,28,'original',K.f,'start');d.rect(30,36,w,h,K.f,K.f,.18);d.text(30,112,'stretched',K.f,'start');d.rect(30,120,(p.L+p.dL)*s,h,K.c,K.c,.3);const end=30+(p.L+p.dL)*s;d.arrow(end,120+h/2,end+36,120+h/2,K.a);d.text(end+18,120+h/2-8,'F',K.a);d.dash(30+w,30,30+w,128+h,K.f)}),
 linearCubic:spec('Linear and strain-stiffening elasticity',[P('a','Linear coefficient a',5,200,1,50,'kPa'),P('b','Cubic coefficient b',0,5000,10,1000,'kPa'),P('e','Selected strain ε',0,0.5,0.01,0.2)],
  p=>[['Linear stress aε',f(p.a*p.e)+' kPa'],['Nonlinear stress aε + bε³',f(p.a*p.e+p.b*p.e**3)+' kPa'],['Tangent modulus a + 3bε²',f(p.a+3*p.b*p.e**2)+' kPa']],
  p=>({x:'strain ε',y:'stress (kPa)',series:[line('linear',e=>p.a*e,0,0.5),line('nonlinear',e=>p.a*e+p.b*e**3,0,0.5,3),dots('selected',[[p.e,p.a*p.e],[p.e,p.a*p.e+p.b*p.e**3]])]})),
 expTissue:spec('Exponential tissue law: tangent and secant moduli',[P('A','Coefficient A',1,50,1,10,'kPa'),P('B','Exponent B',1,15,0.5,6),P('e','Strain ε',0.01,0.4,0.01,0.2)],
  p=>{const s=p.A*Math.expm1(p.B*p.e);return[['Stress σ = A(e^(Bε) − 1)',f(s)+' kPa'],['Tangent modulus AB e^(Bε)',f(p.A*p.B*Math.exp(p.B*p.e))+' kPa'],['Secant modulus σ/ε',f(s/p.e)+' kPa']]},
  p=>{const s=p.A*Math.expm1(p.B*p.e),t=p.A*p.B*Math.exp(p.B*p.e);return{x:'strain ε',y:'stress (kPa)',yr:[0,p.A*Math.expm1(p.B*0.4)*1.05],series:[line('σ(ε)',e=>p.A*Math.expm1(p.B*e),0,0.4,3),line('tangent',e=>s+t*(e-p.e),Math.max(0,p.e-s/t),0.4,1,{dash:true}),line('secant',e=>s/p.e*e,0,0.4,0,{dash:true}),dots('selected',[[p.e,s]],2)]}}),
 simpleShear:schematic('Simple shear of a Neo-Hookean element',[P('mu','Shear modulus µ',0.2,20,0.1,1,'kPa'),P('g','Shear γ',0,1,0.01,0.3)],
  p=>[['Shear stress τ = µγ',f(p.mu*p.g)+' kPa'],['Strain energy W = µγ²/2',f(p.mu*p.g**2/2)+' kJ/m³'],['Shear angle atan γ',f(Math.atan(p.g)/D2R,1)+'°']],
  (d,p)=>{const x0=100,y0=150,s=100,map=(u,v)=>[x0+s*(u+p.g*v),y0-s*v];d.path(polyline([[x0,y0],[x0+s,y0],[x0+s,y0-s],[x0,y0-s],[x0,y0]]),K.f,1.2,{'stroke-dasharray':'4 4'});for(let i=0;i<=4;i++){const q=i/4;d.path(polyline([map(q,0),map(q,1)]),K.g,1.4);d.path(polyline([map(0,q),map(1,q)]),K.g,1.4)}
   d.line(x0-20,y0+4,x0+s+20,y0+4,K.f,3);d.arrow(map(0,1)[0],36,map(1,1)[0]+10,36,K.a);d.text(x0+s/2,176,'fixed lower boundary',K.f)}),
 micrometer:schematic('Micrometer reading',[P('whole','Sleeve (whole mm)',0,24,1,12,'mm'),S('half','Half-mm graduation',['Hidden','Visible'],'Visible'),P('division','Thimble graduation',0,49,1,28),P('zero','Signed zero error',-.05,.05,.01,0,'mm')],
  p=>{const sleeve=p.whole+(p.half==='Visible'?.5:0),reading=sleeve+.01*p.division;return [['Sleeve reading',sleeve.toFixed(2)+' mm'],['Thimble reading',(.01*p.division).toFixed(2)+' mm'],['Observed reading',reading.toFixed(2)+' mm'],['Corrected reading',(reading-p.zero).toFixed(2)+' mm']]},
  (d,p)=>{
   d.rect(20,78,205,72,K.f);d.rect(225,63,113,104,K.a);d.line(20,114,225,114,K.f);
   for(let i=Math.max(0,4-p.whole);i<5;i++){const x=46+i*34;d.line(x,114,x,99,K.f);d.text(x,91,String(p.whole-4+i),K.f);if(i<4||p.half==='Visible')d.line(x+14,114,x+14,126,K.f)}
   for(let i=-2;i<=2;i++){const y=114+i*15;d.line(225,y,251,y,i===0?K.c:K.f);d.text(270,y+4,String((p.division+i+50)%50),i===0?K.c:K.f);}
   d.text(123,192,'Sleeve · 0.5 mm pitch');d.text(281,192,'Thimble · 50 div.');d.text(180,214,'one division = 0.01 mm');
  }),
 elasticGaugeCompare:schematic('Elastic pressure gauges',[S('instrument','Sensing element',Object.keys(elasticGauges)),P('load','Illustrative pressure load',0,100,1,40,'%')],
  p=>[...comparison(p,elasticGauges),['Relative load',p.load+'% of illustrative range']],
  (d,p)=>{const q=p.load/100;
   if(p.instrument==='Bourdon tube'){d.path('M84 175C26 67 225 44 '+(253+48*q)+' '+(129-21*q),K.c,6);d.dot(253+48*q,129-21*q,K.a);d.line(84,175,84,188,K.a,3);}
   else if(p.instrument==='Diaphragm'){d.rect(66,75,228,106,K.f);d.path('M66 124Q180 '+(124-100*q)+' 294 124',K.c,4);d.arrow(180,175,180,145,K.a);}
   else{const h=86+34*q,y=72-34*q;let path='M102 '+y;for(let i=1;i<=10;i++)path+='L'+(i%2?123:102)+' '+(y+h*i/10);d.path(path,K.c,3);d.path('M258 '+y+path.slice(path.indexOf('L')).replace(/L(102|123) /g,(_,x)=>'L'+(360-Number(x))+' '),K.c,3);d.line(102,y,258,y,K.f);d.line(102,y+h,258,y+h,K.f);}
   d.text(180,214,p.instrument);
  }),
 vacuumGaugeCompare:schematic('Vacuum gauge principles',[S('instrument','Gauge',Object.keys(vacuumGauges))],
  p=>comparison(p,vacuumGauges),
  (d,p)=>{d.rect(61,51,237,131,K.f);
   if(p.instrument==='McLeod'){d.path('M112 75V150H229V66',K.c,5);d.line(112,139,112,151,K.a,5);d.line(229,91,229,151,K.a,5);d.text(183,122,'compressed gas');}
   else if(p.instrument==='Pirani'){d.path('M115 116l14 -16l14 32l14 -32l14 32l14 -32l14 32l14 -16',K.a,3);for(const x of [126,166,206])d.arrow(x,94,x,70,K.c);d.text(180,155,'heat loss to gas');}
   else{d.line(120,77,120,156,K.a,4);d.line(238,77,238,156,K.c,4);for(const y of [95,116,137])d.arrow(148,y,209,y,K.g);d.text(180,70,'ions to collector');}
   d.text(180,213,p.instrument);
  }),
 jointKinematics:spec('Prescribed sinusoidal joint motion',[P('A','Angular amplitude',5,90,1,40,'°'),P('fr','Frequency',0.25,2,0.05,0.5,'Hz'),P('t','Time',0,4,0.01,0,'s')],
  p=>{const w=2*Math.PI*p.fr;return[['Angle θ',f(jointAngle(p),2)+'°'],['Angular velocity',f(p.A*w*Math.cos(w*p.t),2)+' °/s'],['Angular acceleration',f(-w*w*jointAngle(p),2)+' °/s²']]},
  (d,p)=>{const angle=jointAngle(p);d.line(51,115,175,115,K.f,6);d.line(175,115,...turn(175,115,89,angle),K.c,6);d.dash(175,115,282,115);d.angle(175,115,30,0,angle,K.a);d.dot(175,115,K.a);d.text(180,216,'θ = '+f(angle,1)+'°');},
  {draw:true,animate:'t',extraPlots:p=>[{x:'time (s)',y:'angle (°)',yr:[-p.A*1.15,p.A*1.15],series:[line('θ(t)',t=>jointAngle({...p,t}),0,4),dots('current',[[p.t,jointAngle(p)]])]}]}),
 muscleGeometry:schematic('Angle-dependent musculoskeletal geometry',[P('theta','Joint angle',15,165,1,65,'°'),P('a','Attachment distance a',2,12,.1,6,'cm'),P('b','Attachment distance b',2,12,.1,9,'cm')],
  p=>{const length=muscleLength(p);return[['Muscle length ℓ',f(length,2)+' cm'],['Moment arm |dℓ/dθ|',f(p.a*p.b*Math.sin(p.theta*D2R)/length,2)+' cm']]},
  (d,p)=>{const x=162,y=157,scale=7,first=turn(x,y,scale*p.a,0),second=turn(x,y,scale*p.b,p.theta);
   d.line(x,y,...turn(x,y,111,0),K.f,6);d.line(x,y,...turn(x,y,111,p.theta),K.c,6);
   d.line(...first,...second,K.g,2.6);d.dot(...first,K.a);d.dot(...second,K.a);
   d.angle(x,y,23,0,p.theta,K.a);d.dot(x,y,K.f);d.text(180,202,'Green: line between muscle attachments');
  }),
 markerAngle:schematic('Knee angle reconstructed from markers',[P('orientation','Thigh orientation',-45,45,1,20,'°'),P('flexion','Knee flexion',0,130,1,45,'°')],
  p=>[['Thigh orientation',p.orientation+'°'],['Shank orientation',(p.orientation-p.flexion)+'°'],['Relative flexion angle',p.flexion+'°'],['Internal joint angle',(180-p.flexion)+'°']],
  (d,p)=>{const H=[193,30],a=p.orientation-90,b=a-p.flexion,N=turn(...H,79,a),A=turn(...N,70,b);
   d.line(...H,...N,K.f,6);d.line(...N,...A,K.f,6);d.dash(...N,...turn(...N,42,a));d.angle(...N,26,a,b,K.a);
   for(const [pt,name] of [[H,'hip'],[N,'knee'],[A,'ankle']]){d.circle(...pt,5,K.c,K.c);d.text(pt[0]+11,pt[1]-5,name,K.c,'start')}
   d.text(180,215,'Flexion '+p.flexion+'°',K.a);
  }),
 gaitAngles:spec('Joint-angle trajectories (illustrative shapes, not measured data)',[S('joint','Joint',['Knee','Hip','Ankle']),P('s','Gait cycle',0,100,1,30,'%')],
  p=>[['Selected joint',p.joint],['Angle at this instant',f(gaitShape[p.joint](p.s/100),1)+'°']],
  p=>({x:'gait cycle (%)',y:'angle (°)',series:['Hip','Knee','Ankle'].map((j,i)=>line(j,s=>gaitShape[j](s/100),0,100,[0,3,1][i],j===p.joint?{}:{faint:true})).concat(dots('current',[[p.s,gaitShape[p.joint](p.s/100)]],2))})),
 neuralActivation:spec('Neural excitation and muscle activation',[P('u','Excitation level',0,1,0.05,1),P('D','Pulse duration',0.05,0.6,0.01,0.3,'s'),P('ta','Activation time constant',5,50,1,15,'ms'),P('td','Deactivation time constant',20,150,1,50,'ms')],
  p=>[['Activation at end of pulse',f(activation(0.1+p.D,p))],['Time to 63 % of excitation',f(p.ta,0)+' ms'],['Time to decay to 37 %',f(p.td,0)+' ms']],
  p=>({x:'t (s)',y:'level (0–1)',yr:[0,1.1],series:[curve('excitation u(t)',[[0,0],[0.1,0],[0.1,p.u],[0.1+p.D,p.u],[0.1+p.D,0],[1.2,0]],0,{dash:true}),line('activation a(t)',t=>activation(t,p),0,1.2,3)]})),
 energyExchange:spec('Walking and running energy exchange',[S('gait','Gait',['Walking (out of phase)','Running (in phase)']),P('A','Fluctuation amplitude',5,40,1,20,'J'),P('dev','Phase deviation',0,90,1,0,'°')],
  p=>{const D=(p.gait.startsWith('Walking')?180-p.dev:p.dev)*D2R,tot=p.A*Math.hypot(1+Math.cos(D),Math.sin(D));return[['Phase difference E_k–E_p',f(D/D2R,0)+'°'],['Total mechanical energy fluctuation (±)',f(tot,1)+' J'],['Exchange',tot<p.A?'kinetic and potential energy largely offset':'little pendular exchange']]},
  p=>{const D=(p.gait.startsWith('Walking')?180-p.dev:p.dev)*D2R,k=s=>p.A*Math.cos(2*Math.PI*s),u=s=>p.A*Math.cos(2*Math.PI*s+D);return{x:'step fraction',y:'energy fluctuation (J)',yr:[-2.2*p.A,2.2*p.A],series:[line('kinetic',k,0,1),line('potential',u,0,1,1),line('total',s=>k(s)+u(s),0,1,3)]}}),
 contactFlight:spec('Contact and flight timing',[P('fs','Step frequency',1.5,4,0.05,2.8,'Hz'),P('tc','Contact time',120,700,5,240,'ms')],
  p=>{const T=1000/p.fs,fl=Math.max(0,T-p.tc);return[['Step time 1/f',f(T,0)+' ms'],['Flight time per step',f(fl,0)+' ms'],['Duty factor (contact / stride)',f(p.tc/(2*T))],['Mean vertical force in contact (BW)',p.tc<T?f(T/p.tc,2):'double support: no flight phase']]},
  p=>({x:'contact time (ms)',y:'mean contact force (BW)',yr:[0,6],series:[line('step time / contact time',t=>Math.min(6,1000/p.fs/t),120,1000/p.fs),dots('selected',[[Math.min(p.tc,1000/p.fs),Math.max(1,1000/p.fs/p.tc)]])]})),
 jointPower:schematic('Joint moment and power',[P('M','Net joint moment M',-150,150,5,40,'N·m'),P('w','Angular velocity ω',-8,8,0.1,-1.5,'rad/s')],
  p=>[['Power P = Mω',f(p.M*p.w,1)+' W'],['Mechanical power',p.M*p.w>0?'Generation':p.M*p.w<0?'Absorption':'Zero']],
  (d,p)=>{signedArc(d,91,95,44,p.M,K.g,'M = '+p.M+' N·m');signedArc(d,268,95,44,p.w,K.c,'ω = '+f(p.w,1)+' rad/s');d.text(180,193,'Counterclockwise is positive');}),
 valve:spec('Pressure-operated heart valve (ideal one-way valve)',[P('up','Upstream pressure',0,140,1,100,'mmHg'),P('dn','Downstream pressure',0,140,1,80,'mmHg'),P('R','Open-valve resistance',0.005,0.1,0.005,0.02,'mmHg·s/mL')],
  p=>[['Pressure difference',f(p.up-p.dn,0)+' mmHg'],['Valve state',p.up>p.dn?'open':'closed'],['Flow',f(Math.max(0,p.up-p.dn)/p.R,0)+' mL/s']],
  p=>({x:'ΔP = upstream − downstream (mmHg)',y:'flow (mL/s)',series:[line('ideal valve',x=>Math.max(0,x)/p.R,-140,140),dots('operating point',[[p.up-p.dn,Math.max(0,p.up-p.dn)/p.R]])]})),
 priesViscosity:spec('Microvascular viscosity trends',[P('lg','log₁₀ vessel diameter',.602,3,.001,1.5)],
  p=>[['Diameter D',f(10**p.lg,2)+' µm'],['Illustrative relative apparent viscosity',f(confinementViscosity(10**p.lg),2)],['Model','Qualitative only; excludes calibration to experimental measurements']],
  (d,p)=>{const width=25+57*(p.lg-.602)/(3-.602);
   d.line(41,100-width/2,319,100-width/2,K.c);d.line(41,100+width/2,319,100+width/2,K.c);
   for(const x of [103,181,259])d.add('ellipse',{cx:x,cy:100,rx:26,ry:Math.min(17,width*.38),stroke:K.p,fill:K.p,'fill-opacity':.28});
   d.text(180,172,'Confinement schematic · not to scale');
  },
  {draw:true,extraPlots:p=>[{x:'log₁₀ D (µm)',y:'relative viscosity',yr:[0,5.2],series:[line('illustrative',x=>confinementViscosity(10**x),.602,3),dots('selected',[[p.lg,confinementViscosity(10**p.lg)]])]}]}),
 vertexEnergy:schematic('Polygonal cell geometry and vertex-model energy',[P('n','Number of sides',3,10,1,6),P('s','Side length',0.4,1.6,0.01,1),P('A0','Preferred area A₀',0.5,6,0.1,2.6),P('P0','Preferred perimeter P₀',3,10,0.1,6),P('k','Area elasticity K',0,5,0.1,1),P('g','Perimeter elasticity Γ',0,5,0.1,0.5)],
  p=>{const A=p.n*p.s**2/(4*Math.tan(Math.PI/p.n)),Q=p.n*p.s;return[['Area',f(A)],['Perimeter',f(Q)],['Shape index P/√A',f(Q/Math.sqrt(A))],['Energy K(A−A₀)²/2 + Γ(P−P₀)²/2',f(p.k*(A-p.A0)**2/2+p.g*(Q-p.P0)**2/2)]]},
  (d,p)=>{const R=p.s/(2*Math.sin(Math.PI/p.n))*34,q=Array.from({length:p.n+1},(_,i)=>{const a=2*Math.PI*i/p.n-Math.PI/2;return[180+R*Math.cos(a),95+R*Math.sin(a)]});d.path(polyline(q),K.g,2.2);q.slice(1).forEach(v=>d.circle(...v,3.5,K.a,K.a))}),
 lameWall:spec('Stress through a thick vessel wall (Lamé)',[P('Pi','Internal pressure',10,200,1,100,'mmHg'),P('ri','Inner radius',2,20,0.5,10,'mm'),P('h','Wall thickness',0.5,10,0.1,2,'mm')],
  p=>{const P0=p.Pi*0.133322,ro=p.ri+p.h,c=P0*p.ri**2/(ro**2-p.ri**2);return[['Hoop stress at inner surface',f(c*(1+(ro/p.ri)**2),1)+' kPa'],['Hoop stress at outer surface',f(2*c,1)+' kPa'],['Thin-wall estimate P r_i / h',f(P0*p.ri/p.h,1)+' kPa']]},
  p=>{const P0=p.Pi*0.133322,ro=p.ri+p.h,c=P0*p.ri**2/(ro**2-p.ri**2);return{x:'radius (mm)',y:'stress (kPa)',series:[line('hoop σθ',r=>c*(1+(ro/r)**2),p.ri,ro),line('radial σr',r=>c*(1-(ro/r)**2),p.ri,ro,1)]}}),
 modelValidation:spec('Model validation against synthetic reference data',[P('off','Systematic offset',-2,2,0.05,0.5),P('gain','Model gain',0.5,1.5,0.01,1)],
  p=>{const e=range(0,10,100).map(x=>p.gain*(x+Math.sin(x))+p.off-(x+Math.sin(x)));return[['Mean error (bias)',f(e.reduce((a,b)=>a+b,0)/e.length)],['RMSE',f(Math.hypot(...e)/Math.sqrt(e.length))],['Maximum absolute error',f(Math.max(...e.map(Math.abs)))]]},
  p=>({x:'input',y:'output',series:[line('reference (synthetic)',x=>x+Math.sin(x),0,10,3),line('model prediction',x=>p.gain*(x+Math.sin(x))+p.off,0,10,1,{dash:true})]})),
 hysteresisLoop:spec('Maxwell oscillation: phase lag and hysteresis loop',[P('G','Modulus G',1,100,1,10,'kPa'),P('wt','ωτ (frequency × relaxation time)',0.05,20,0.05,1),P('e0','Strain amplitude',0.01,0.2,0.01,0.05)],
  p=>{const m=maxwellAt(p);return[['Storage modulus G′',f(m.Gs)+' kPa'],['Loss modulus G″',f(m.Gl)+' kPa'],['Phase angle δ',f(m.d/D2R,1)+'°'],['Energy lost per cycle πG″ε₀²',f(Math.PI*m.Gl*1000*p.e0**2,2)+' J/m³']]},
  p=>{const m=maxwellAt(p);return{x:'ωt (rad)',y:'normalised signal',yr:[-1.2,1.2],series:[line('strain',x=>Math.sin(x),0,4*Math.PI),line('stress (leads by δ)',x=>Math.sin(x+m.d),0,4*Math.PI,1)]}},
  {extraPlots:p=>{const m=maxwellAt(p);return[{x:'strain',y:'stress (kPa)',series:[curve('hysteresis loop',range(0,2*Math.PI).map(t=>[p.e0*Math.sin(t),m.mag*p.e0*Math.sin(t+m.d)]),3)]}]}})
});
export const titleOverrides=Object.fromEntries(Object.entries({
 micrometer:['Micrometer simulator'],elasticGaugeCompare:['Elastic pressure gauge comparison'],vacuumGaugeCompare:['Vacuum gauge comparison'],muscleGeometry:['Interactive laboratory 9 — Angle-dependent musculoskeletal geometry'],
 odeClassifier:['Differential equation classifier'],solutionFamily:['Family of solution curves'],levelCurves:['Exact equations and level curves'],nonunique:['Nonunique solutions'],cubicFamily:['Second-order solution family'],superposition:['Superposition of solutions'],energyPhase:['Energy exchange and phase space'],dampingEstimate:['Experimental damping estimator'],eulerCauchy:['Logarithmic coordinate transformation'],trialSelector:['Particular-solution trial selector'],linearization:['Understanding linearization'],powerBalance:['Power and energy balance'],phasePortrait:['Oscillator phase trajectories'],
 twoDice:['Two-dice sample space explorer'],pascal:["Pascal's triangle"],additionTheorem:['Addition theorem and double counting'],conditionalCells:['Conditional probability explorer'],samplingTree:['Sampling probability tree'],independence:['Independence laboratory'],totalProbability:['Total probability laboratory'],reliabilityBlocks:['Engineering reliability simulator'],monteCarlo:['Monte Carlo integration'],pmfCdf:['Interactive exploration 3 — PMF, PDF and CDF relationship','PMF, PDF and CDF relationship'],weibull:['Interactive reliability laboratory'],
 fluxSurface:['Interactive flux and surface orientation laboratory'],divergence:['Interactive divergence laboratory'],advection:['Interactive advection simulator'],pipeArea:['Interactive variable-area pipe laboratory'],generation:['Interactive generation–consumption laboratory'],burgers:['Interactive nonlinear conservation laboratory'],pdeClassify:['Interactive PDE classification laboratory'],heatVsWave:['Interactive physical behaviour comparison'],spaceTime:['Interactive space-time characteristic diagram'],standingMode:['Standing-wave normal-mode laboratory'],circularHarmonic:['Circular harmonic-field laboratory','Interactive circular harmonic field'],greenFunction:["Green's function point-source laboratory","Interactive Green's function explorer"],boundaryCompare:['Interactive boundary-condition comparison'],heatedRod:['Interactive internally heated rod'],spectrumLimit:['Interactive discrete-to-continuous spectrum'],ftShift:['Interactive translation explorer'],ftScale:['Interactive scaling explorer'],timeDelay:['Interactive time-delay simulator'],periodicPulse:['Periodic pulse explorer'],
 cellMatrix:['Interactive laboratory 3 — Cell–matrix force transmission','Cell–matrix force transmission'],epithelialBending:['Interactive laboratory 11 — Active epithelial bending','Active epithelial bending'],fibreStretch:['Interactive laboratory 5 — Fibre orientation and stretch','Fibre orientation and stretch'],drainageTime:['Interactive laboratory 12 — Fluid redistribution timescale','Fluid redistribution timescale'],architecture:['Interactive laboratory 6 — Muscle architecture calculator','Muscle architecture calculator'],muscleTendon:['Interactive laboratory 7 — Muscle–tendon equilibrium','Muscle–tendon equilibrium'],forceShare:['Interactive laboratory 11 — Muscle force sharing','Muscle force sharing'],ventricle:['Interactive laboratory 2 — Ventricular pumping model','Ventricular pumping model'],elastance:['Interactive laboratory 3 — Time-varying ventricular elastance','Time-varying ventricular elastance'],pvCoupling:['Interactive laboratory 4 — Pressure–volume coupling','Pressure–volume coupling'],tubeLaw:['Interactive laboratory 14 — Collapsible vein model','Collapsible vein model'],muscleOptim:['Interactive Lab 10 — Muscle-force optimization','Muscle-force optimization'],forwardDynamics:['Interactive Lab 13 — Forward dynamics simulation','Forward dynamics simulation'],heatChooser:['Identify the correct heat diffusion equation'],errorType:['Interactive tool — Identify the error'],rev12Half:['Half-range extension explorer'],rev11Eigen:['Interactive eigenfunction explorer'],rev11Orth:['Interactive orthogonality laboratory'],semiInfinite:['Interactive semi-infinite heat conduction simulator'],rev13Gaussian:['Interactive Gaussian transform laboratory'],cablePrestress:["Interactive laboratory 9 — Prestress-induced stiffness"],actinScaling:["Interactive laboratory 10 — Actin network stiffness"],planeStress:["Interactive laboratory 3 — Two-dimensional epithelial deformation"],engStressStrain:["Interactive laboratory 2 — Stress and strain"],linearCubic:["Interactive laboratory 4 — Linear versus nonlinear elasticity"],expTissue:["Interactive laboratory 1 — Nonlinear tissue stretching"],simpleShear:["Interactive laboratory 11 — Brain tissue shear deformation"],jointKinematics:["Interactive laboratory 6 — Joint kinematics"],markerAngle:["Interactive Lab 2 — Joint angle reconstruction"],gaitAngles:["Interactive laboratory 4 — Joint-angle trajectories"],neuralActivation:["Interactive laboratory 5 — Neural excitation and activation"],energyExchange:["Interactive laboratory 8 — Walking and running energy exchange"],contactFlight:["Interactive laboratory 10 — Contact and flight timing"],jointPower:["Interactive laboratory 13 — Joint moment and power"],valve:["Interactive laboratory 1 — Pressure-operated heart valve"],priesViscosity:["Interactive Lab 16 — Microvascular viscosity trends"],vertexEnergy:["Interactive laboratory 5 — Polygonal cell geometry and energy"],lameWall:["Interactive laboratory 8 — Stress through a thick vessel wall"],modelValidation:["Interactive Lab 16 — Model validation"],hysteresisLoop:["Interactive laboratory 8 — Oscillatory rheology", "Interactive laboratory 7 — Oscillatory tissue mechanics", "Interactive laboratory 8 — Hysteresis loop"],viscoelastic:["Interactive laboratory 7 — Complete cellular rheology simulator"],poiseuille:["Interactive laboratory 7 — Non-Newtonian velocity profiles"]
}).flatMap(([id,titles])=>titles.map(t=>[t.toLowerCase(),id])));
export const overrideFor=title=>{const t=String(title).trim().toLowerCase().replace(/^\d+(?:\.\d+)*\.?\s*/,'');return titleOverrides[t]??titleOverrides[t.replace(/^interactive (?:tool|lab|laboratory|exploration)\s*\d+\s*[—:-]\s*/,'')]??null};
export {pen};
