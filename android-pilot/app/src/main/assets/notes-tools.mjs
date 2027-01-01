// Offline interactive-tool engine for imported (chat-v2) Notes chapters.
// Each tool spec defines parameters (sliders / selects), computed outputs and a
// plot.  Every control re-computes the outputs and redraws the SVG plot.
// Tools are matched to the ChatGPT tool descriptions by title + description.
import {setHtmlLabel,setSvgLabel} from './scientific-labels.mjs';
import {extraSpecs,overrideFor,pen,drawChain} from './notes-tools-extra.mjs';
import {aml2060Models} from './aml2060-models.mjs';
const C=['#22D3EE','#FBBF24','#F472B6','#4ADE80','#A78BFA','#F87171','#60A5FA','#FB923C'];
const f3=(x,d=3)=>!Number.isFinite(x)?'—':Math.abs(x)>=1e5||(Math.abs(x)<1e-3&&x!==0)?x.toExponential(2):(+x.toFixed(d)).toString();
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const gauss=r=>{let u=0,v=0;while(!u)u=r();while(!v)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const fact=n=>{let r=1;for(let i=2;i<=n;i++)r*=i;return r};
const lgamma=z=>{const g=7,c=[0.99999999999980993,676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];if(z<0.5)return Math.log(Math.PI/Math.sin(Math.PI*z))-lgamma(1-z);z-=1;let x=c[0];for(let i=1;i<g+2;i++)x+=c[i]/(z+i);const t=z+g+0.5;return 0.5*Math.log(2*Math.PI)+(z+0.5)*Math.log(t)-t+Math.log(x)};
const choose=(n,k)=>k<0||k>n?0:Math.exp(lgamma(n+1)-lgamma(k+1)-lgamma(n-k+1));
const erf=x=>{const s=Math.sign(x);x=Math.abs(x);const t=1/(1+0.3275911*x);return s*(1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x))};
const Phi=z=>0.5*(1+erf(z/Math.SQRT2));
const besselJ=(n,x)=>{let s=0;for(let k=0;k<40;k++){s+=(k%2?-1:1)*Math.pow(x/2,2*k+n)/(fact(k)*fact(k+n))}return s};
const range=(a,b,n=160)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
const fn=(f,a,b,name,color,n)=>({name,color,points:range(a,b,n).map(x=>[x,f(x)])});
const P=(k,label,min,max,step,v,unit='')=>({k,label,min,max,step,v,unit});
const S=(k,label,options,v)=>({k,label,options,v:v??options[0]});
const rk4=(f,y0,t0,t1,n=200)=>{let h=(t1-t0)/n,t=t0,y=y0,pts=[[t,y]];for(let i=0;i<n;i++){const k1=f(t,y),k2=f(t+h/2,y+h*k1/2),k3=f(t+h/2,y+h*k2/2),k4=f(t+h,y+h*k3);y+=h*(k1+2*k2+2*k3+k4)/6;t+=h;if(!Number.isFinite(y)||Math.abs(y)>1e6)break;pts.push([t,y])}return pts};
const step2=(z,wn,t)=>{if(z<1){const wd=wn*Math.sqrt(1-z*z);return 1-Math.exp(-z*wn*t)*(Math.cos(wd*t)+z/Math.sqrt(1-z*z)*Math.sin(wd*t))}if(z===1)return 1-Math.exp(-wn*t)*(1+wn*t);const s1=-wn*(z-Math.sqrt(z*z-1)),s2=-wn*(z+Math.sqrt(z*z-1));return 1+(s2*Math.exp(s1*t)-s1*Math.exp(s2*t))/(s1-s2)};
const bars=(pairs,name,color)=>({name,color,bars:true,points:pairs});

export const specs={
 firstOrder:{title:'First-order response',params:[P('tau','Time constant τ',0.2,20,0.1,5,'s'),P('t','Elapsed time t',0,60,0.5,5,'s'),P('y0','Initial value',0,100,1,20),P('yf','Final value',0,200,1,100)],
  out:p=>{const r=1-Math.exp(-p.t/p.tau);return[['Response achieved',f3(100*r,1)+' %'],['Indicated value',f3(p.y0+(p.yf-p.y0)*r,2)],['90 % rise time 2.303τ',f3(2.303*p.tau,2)+' s'],['Settling (5τ)',f3(5*p.tau,1)+' s']]},
  plot:p=>({x:'t (s)',y:'output',series:[fn(t=>p.y0+(p.yf-p.y0)*(1-Math.exp(-t/p.tau)),0,Math.max(6*p.tau,p.t*1.2),'y(t)',C[0]),{name:'current',color:C[1],dots:true,points:[[p.t,p.y0+(p.yf-p.y0)*(1-Math.exp(-p.t/p.tau))]]}]})},
 secondOrder:{title:'Second-order (mass–spring–damper) step response',params:[P('z','Damping ratio ζ',0,2.5,0.01,0.3),P('wn','Natural frequency ωₙ',0.5,20,0.1,4,'rad/s')],
  out:p=>{const os=p.z<1?Math.exp(-Math.PI*p.z/Math.sqrt(1-p.z*p.z)):0;return[['Regime',p.z===0?'Undamped':p.z<1?'Underdamped':p.z===1?'Critically damped':'Overdamped'],['Damped frequency ω_d',p.z<1?f3(p.wn*Math.sqrt(1-p.z*p.z))+' rad/s':'—'],['Peak overshoot',f3(100*os,1)+' %'],['Settling time (2 %) ≈ 4/(ζωₙ)',p.z>0?f3(4/(p.z*p.wn),2)+' s':'∞'],['Log decrement δ',p.z<1&&p.z>0?f3(2*Math.PI*p.z/Math.sqrt(1-p.z*p.z)):'—']]},
  plot:p=>({x:'t (s)',y:'x(t) / x_final',series:[fn(t=>step2(p.z,p.wn,t),0,Math.min(60,12/Math.max(0.15,Math.min(p.z,1))/p.wn),'response',C[0],300),fn(()=>1,0,Math.min(60,12/Math.max(0.15,Math.min(p.z,1))/p.wn),'final value',C[1],2)]})},
 freq2:{title:'Frequency response of a second-order system',params:[P('z','Damping ratio ζ',0.02,2,0.01,0.2),P('r','Frequency ratio r = ω/ωₙ',0,4,0.01,1)],
  out:p=>{const M=1/Math.sqrt((1-p.r**2)**2+(2*p.z*p.r)**2),ph=Math.atan2(2*p.z*p.r,1-p.r**2)*180/Math.PI,Ms=Math.sqrt(1+(2*p.z*p.r)**2)*M;return[['Amplitude ratio',f3(M)],['Phase lag',f3(ph,1)+'°'],['Seismic / transmissibility ratio',f3(Ms)],['Seismic displacement ratio r²M',f3(p.r*p.r*M)],['Resonant peak r',p.z<0.707?f3(Math.sqrt(1-2*p.z*p.z)):'none']]},
  plot:p=>({x:'r = ω/ωₙ',y:'amplitude ratio',series:[fn(r=>1/Math.sqrt((1-r*r)**2+(2*p.z*r)**2),0,4,'M(r)',C[0],400),fn(r=>r*r/Math.sqrt((1-r*r)**2+(2*p.z*r)**2),0,4,'r²M (seismic)',C[2],400),{name:'selected',color:C[1],dots:true,points:[[p.r,1/Math.sqrt((1-p.r**2)**2+(2*p.z*p.r)**2)]]}],ymax:Math.min(12,1/(2*p.z)+1.5)})},
 freq1:{title:'Frequency response of a first-order instrument',params:[P('tau','Time constant τ',0.01,5,0.01,0.5,'s'),P('w','Input frequency ω',0.1,50,0.1,2,'rad/s')],
  out:p=>{const M=1/Math.sqrt(1+(p.w*p.tau)**2);return[['ωτ',f3(p.w*p.tau)],['Amplitude ratio',f3(M)],['Dynamic error',f3(100*(1-M),1)+' %'],['Phase lag',f3(Math.atan(p.w*p.tau)*180/Math.PI,1)+'°'],['Time lag',f3(Math.atan(p.w*p.tau)/p.w)+' s']]},
  plot:p=>({x:'time (s)',y:'signal',series:[fn(t=>Math.sin(p.w*t),0,4*Math.PI/p.w,'input',C[1]),fn(t=>Math.sin(p.w*t-Math.atan(p.w*p.tau))/Math.sqrt(1+(p.w*p.tau)**2),0,4*Math.PI/p.w,'steady output',C[0])]})},
 directionField:{title:'Direction field and solution curve',params:[S('eq','Equation',['dy/dx = k·y','dy/dx = x − y','dy/dx = y(1 − y)','dy/dx = x² + y² − 1','dy/dx = −x/y','dy/dx = sin x − k·y']),P('k','Parameter k',-2,2,0.05,0.5),P('y0','Initial y(0)',-2.5,2.5,0.05,0.5)],
  f:p=>({'dy/dx = k·y':(x,y)=>p.k*y,'dy/dx = x − y':(x,y)=>x-y,'dy/dx = y(1 − y)':(x,y)=>y*(1-y),'dy/dx = x² + y² − 1':(x,y)=>x*x+y*y-1,'dy/dx = −x/y':(x,y)=>Math.abs(y)<1e-6?NaN:-x/y,'dy/dx = sin x − k·y':(x,y)=>Math.sin(x)-p.k*y})[p.eq],
  out:p=>[['Slope at (0, y₀)',f3(specs.directionField.f(p)(0,p.y0))],['Equation',p.eq]],
  plot:p=>{const f=specs.directionField.f(p),seg=[];for(let x=-3;x<=3.01;x+=0.5)for(let y=-3;y<=3.01;y+=0.5){const s=f(x,y);if(!Number.isFinite(s))continue;const a=Math.atan(s),d=0.2;seg.push([[x-d*Math.cos(a),y-d*Math.sin(a)],[x+d*Math.cos(a),y+d*Math.sin(a)]])}
   const fw=rk4((x,y)=>f(x,y),p.y0,0,3),bw=rk4((x,y)=>f(x,y),p.y0,0,-3);return{x:'x',y:'y',xr:[-3,3],yr:[-3,3],segments:{color:'#64748B',list:seg},series:[{name:'solution through (0, y₀)',color:C[1],points:[...bw.reverse(),...fw].filter(q=>Math.abs(q[1])<3.2)}]}}},
 logistic:{title:'Logistic growth',params:[P('r','Growth rate r',0.05,3,0.05,1),P('K','Carrying capacity K',10,200,1,100),P('y0','Initial population',1,250,1,10)],
  out:p=>[['Inflection at K/2',f3(p.K/2)],['Time to inflection',p.y0<p.K/2?f3(Math.log((p.K-p.y0)/p.y0)/p.r,2):'—'],['Equilibria','0 (unstable), K (stable)']],
  plot:p=>({x:'t',y:'y(t)',series:[fn(t=>p.K/(1+(p.K/p.y0-1)*Math.exp(-p.r*t)),0,10/p.r,'logistic',C[0]),fn(t=>p.y0*Math.exp(p.r*t),0,Math.min(10/p.r,Math.log(1.3*Math.max(p.K,p.y0)/p.y0)/p.r),'exponential',C[2]),fn(()=>p.K,0,10/p.r,'K',C[1],2)]})},
 phasePlane:{title:'Linear system: trace–determinant classification',params:[P('a','a₁₁',-3,3,0.1,-0.5),P('b','a₁₂',-3,3,0.1,1),P('c','a₂₁',-3,3,0.1,-1),P('d','a₂₂',-3,3,0.1,-0.5)],
  out:p=>{const T=p.a+p.d,D=p.a*p.d-p.b*p.c,disc=T*T-4*D;const cls=D<0?'Saddle (unstable)':disc<0?(T<0?'Stable spiral':T>0?'Unstable spiral':'Centre'):(T<0?'Stable node':T>0?'Unstable node':'Degenerate');return[['Trace τ',f3(T)],['Determinant Δ',f3(D)],['τ² − 4Δ',f3(disc)],['Classification',cls]]},
  plot:p=>{const series=[];const starts=[[2,0],[0,2],[-2,0],[0,-2],[1.5,1.5],[-1.5,1.5],[1.5,-1.5],[-1.5,-1.5]];starts.forEach((s,i)=>{let [x,y]=s,pts=[[x,y]];const h=0.02;for(let k=0;k<600;k++){const dx=p.a*x+p.b*y,dy=p.c*x+p.d*y;x+=h*dx;y+=h*dy;if(Math.abs(x)>4||Math.abs(y)>4)break;pts.push([x,y])}series.push({name:i?'':'trajectories',color:C[i%6],points:pts})});return{x:'x₁',y:'x₂',xr:[-3,3],yr:[-3,3],series}}},
 eulerStability:{title:'Numerical stability of explicit Euler',params:[P('lam','Decay rate λ',0.1,10,0.1,2),P('h','Step size h',0.01,1.5,0.01,0.2)],
  out:p=>{const g=1-p.lam*p.h;return[['Amplification factor 1 − λh',f3(g)],['Stable?',Math.abs(g)<1?'Yes (|1−λh| < 1)':'No — oscillating/growing'],['Stability limit h < 2/λ',f3(2/p.lam)]]},
  plot:p=>{const pts=[];let y=1;for(let t=0;t<=5+1e-9;t+=p.h){pts.push([t,y]);y*=1-p.lam*p.h;if(Math.abs(y)>5)break}return{x:'t',y:'y',yr:[-2,2],series:[fn(t=>Math.exp(-p.lam*t),0,5,'exact e^{−λt}',C[0]),{name:'Euler',color:C[1],dots:true,points:pts}]}}},
 binomial:{title:'Binomial distribution',params:[P('n','Trials n',1,60,1,10),P('p','Success probability p',0,1,0.01,0.5)],
  out:p=>[['Mean np',f3(p.n*p.p)],['Variance np(1−p)',f3(p.n*p.p*(1-p.p))],['Most likely k',String(Math.floor((p.n+1)*p.p))]],
  plot:p=>({x:'k',y:'P(X = k)',series:[bars(range(0,p.n,p.n).map(k=>[k,choose(p.n,k)*p.p**k*(1-p.p)**(p.n-k)]),'pmf',C[0]),fn(x=>Math.exp(-((x-p.n*p.p)**2)/(2*Math.max(1e-9,p.n*p.p*(1-p.p))))/Math.sqrt(2*Math.PI*Math.max(1e-9,p.n*p.p*(1-p.p))),0,p.n,'normal approximation',C[1])]})},
 poisson:{title:'Poisson distribution and binomial limit',params:[P('lam','Rate λ',0.1,20,0.1,4),P('n','Binomial n (with p = λ/n)',5,200,1,30)],
  out:p=>[['Mean = variance',f3(p.lam)],['P(X = 0)',f3(Math.exp(-p.lam),4)],['Binomial p',f3(p.lam/p.n,4)]],
  plot:p=>{const K=Math.ceil(p.lam+4*Math.sqrt(p.lam)+3),pp=Math.min(1,p.lam/p.n);return{x:'k',y:'probability',series:[bars(range(0,K,K).map(k=>[k,Math.exp(-p.lam+k*Math.log(p.lam)-lgamma(k+1))]),'Poisson',C[0]),{name:'Binomial(n, λ/n)',color:C[1],dots:true,points:range(0,Math.min(K,p.n),Math.min(K,p.n)).map(k=>[k,choose(p.n,k)*pp**k*(1-pp)**(p.n-k)])}]}}},
 geometric:{title:'Geometric distribution',params:[P('p','Success probability p',0.02,1,0.01,0.25)],out:p=>[['Mean 1/p',f3(1/p.p)],['Variance (1−p)/p²',f3((1-p.p)/p.p**2)],['P(X > 5)',f3((1-p.p)**5,4)]],
  plot:p=>({x:'trial of first success k',y:'P(X = k)',series:[bars(range(1,20,19).map(k=>[k,(1-p.p)**(k-1)*p.p]),'pmf',C[0])]})},
 bernoulli:{title:'Bernoulli distribution',params:[P('p','p',0,1,0.01,0.3)],out:p=>[['Mean',f3(p.p)],['Variance p(1−p)',f3(p.p*(1-p.p))]],plot:p=>({x:'x',y:'P(X = x)',xr:[-0.5,1.5],yr:[0,1],series:[bars([[0,1-p.p],[1,p.p]],'pmf',C[0])]})},
 normal:{title:'Normal (Gaussian) distribution',params:[P('mu','Mean μ',-5,5,0.1,0),P('s','Standard deviation σ',0.2,4,0.05,1),P('a','Lower limit a',-10,10,0.1,-1),P('b','Upper limit b',-10,10,0.1,1)],
  out:p=>[['P(a < X < b)',f3(Phi((p.b-p.mu)/p.s)-Phi((p.a-p.mu)/p.s),4)],['z(a), z(b)',f3((p.a-p.mu)/p.s,2)+', '+f3((p.b-p.mu)/p.s,2)],['Peak density',f3(1/(p.s*Math.sqrt(2*Math.PI)))]],
  plot:p=>{const g=x=>Math.exp(-((x-p.mu)**2)/(2*p.s*p.s))/(p.s*Math.sqrt(2*Math.PI));return{x:'x',y:'f(x)',series:[{name:'P(a<X<b)',color:C[0]+'55',fill:true,points:range(Math.min(p.a,p.b),Math.max(p.a,p.b),80).map(x=>[x,g(x)])},fn(g,p.mu-4*p.s,p.mu+4*p.s,'density',C[0]),fn(x=>Phi((x-p.mu)/p.s)*g(p.mu),p.mu-4*p.s,p.mu+4*p.s,'CDF (scaled)',C[1])]}}},
 exponential:{title:'Exponential distribution and memorylessness',params:[P('lam','Rate λ',0.05,5,0.05,1),P('s','Elapsed time s',0,5,0.05,1),P('t','Additional time t',0,5,0.05,1)],
  out:p=>[['Mean 1/λ',f3(1/p.lam)],['P(X > s + t | X > s)',f3(Math.exp(-p.lam*p.t),4)],['P(X > t)',f3(Math.exp(-p.lam*p.t),4)],['Median ln2/λ',f3(Math.LN2/p.lam)]],
  plot:p=>({x:'x',y:'',series:[fn(x=>p.lam*Math.exp(-p.lam*x),0,6/p.lam,'pdf',C[0]),fn(x=>1-Math.exp(-p.lam*x),0,6/p.lam,'CDF',C[1]),fn(x=>Math.exp(-p.lam*x),0,6/p.lam,'survival R(x)',C[2])]})},
 uniform:{title:'Uniform distribution',params:[P('a','a',-5,5,0.1,0),P('b','b',-5,10,0.1,2)],out:p=>{const b=Math.max(p.b,p.a+0.1);return[['Density 1/(b−a)',f3(1/(b-p.a))],['Mean',f3((p.a+b)/2)],['Variance (b−a)²/12',f3((b-p.a)**2/12)]]},
  plot:p=>{const b=Math.max(p.b,p.a+0.1);return{x:'x',y:'f(x)',series:[{name:'pdf',color:C[0],points:[[p.a-1,0],[p.a,0],[p.a,1/(b-p.a)],[b,1/(b-p.a)],[b,0],[b+1,0]]}]}}},
 gamma:{title:'Gamma distribution',params:[P('k','Shape k',0.5,10,0.1,2),P('th','Scale θ',0.2,4,0.1,1)],out:p=>[['Mean kθ',f3(p.k*p.th)],['Variance kθ²',f3(p.k*p.th*p.th)],['Mode',p.k>=1?f3((p.k-1)*p.th):'0']],
  plot:p=>({x:'x',y:'f(x)',series:[fn(x=>x<=0?0:Math.exp((p.k-1)*Math.log(x)-x/p.th-lgamma(p.k)-p.k*Math.log(p.th)),0.001,p.k*p.th+5*Math.sqrt(p.k)*p.th,'pdf',C[0])]})},
 weibull:{title:'Weibull reliability',params:[P('k','Shape β',0.3,5,0.05,1.5),P('eta','Scale η',10,1000,10,200,'h'),P('t','Mission time t',0,1500,5,100,'h')],
  out:p=>[['Reliability R(t)',f3(Math.exp(-((p.t/p.eta)**p.k)),4)],['Hazard h(t)',f3(p.k/p.eta*(p.t/p.eta)**(p.k-1),5)+' /h'],['Mean life',f3(p.eta*Math.exp(lgamma(1+1/p.k)),1)+' h'],['Failure-rate trend',p.k<1?'decreasing (infant mortality)':p.k===1?'constant':'increasing (wear-out)']],
  plot:p=>({x:'t (h)',y:'R(t)',yr:[0,1],series:[fn(t=>Math.exp(-((t/p.eta)**p.k)),0,3*p.eta,'reliability',C[0]),{name:'mission',color:C[1],dots:true,points:[[p.t,Math.exp(-((p.t/p.eta)**p.k))]]}]})},
 series:{title:'Series and parallel reliability',params:[P('r','Component reliability r',0.5,0.999,0.001,0.9),P('n','Number of components n',1,10,1,3)],out:p=>[['Series rⁿ',f3(p.r**p.n,4)],['Parallel 1 − (1 − r)ⁿ',f3(1-(1-p.r)**p.n,6)]],
  plot:p=>({x:'n',y:'system reliability',yr:[0,1],series:[{name:'series',color:C[0],dots:true,points:range(1,10,9).map(n=>[n,p.r**n])},{name:'parallel',color:C[3],dots:true,points:range(1,10,9).map(n=>[n,1-(1-p.r)**n])}]})},
 clt:{title:'Central limit theorem',params:[S('dist','Population',['Uniform(0,1)','Exponential(1)','Bernoulli(0.2)']),P('n','Sample size n',1,100,1,5),P('m','Number of samples',100,5000,100,2000),P('seed','Resample seed',1,20,1,7)],
  out:p=>{const mu={'Uniform(0,1)':0.5,'Exponential(1)':1,'Bernoulli(0.2)':0.2}[p.dist],v={'Uniform(0,1)':1/12,'Exponential(1)':1,'Bernoulli(0.2)':0.16}[p.dist];const skew={'Uniform(0,1)':0,'Exponential(1)':2,'Bernoulli(0.2)':1.5}[p.dist];return[['E[X̄]',f3(mu)],['SD of X̄ = σ/√n',f3(Math.sqrt(v/p.n),4)],['Skewness of X̄',f3(skew/Math.sqrt(p.n),4)]]},
  plot:p=>{const r=rng(p.seed+p.n),draw={'Uniform(0,1)':()=>r(),'Exponential(1)':()=>-Math.log(1-r()),'Bernoulli(0.2)':()=>r()<0.2?1:0}[p.dist];const mu={'Uniform(0,1)':0.5,'Exponential(1)':1,'Bernoulli(0.2)':0.2}[p.dist],sd=Math.sqrt({'Uniform(0,1)':1/12,'Exponential(1)':1,'Bernoulli(0.2)':0.16}[p.dist]/p.n);const lo=mu-4*sd,hi=mu+4*sd,B=30,h=Array(B).fill(0);for(let i=0;i<p.m;i++){let s=0;for(let j=0;j<p.n;j++)s+=draw();const x=s/p.n,b=Math.floor((x-lo)/(hi-lo)*B);if(b>=0&&b<B)h[b]++}const w=(hi-lo)/B;return{x:'sample mean',y:'density',series:[bars(h.map((c,i)=>[lo+(i+0.5)*w,c/(p.m*w)]),'simulated',C[0]),fn(x=>Math.exp(-((x-mu)**2)/(2*sd*sd))/(sd*Math.sqrt(2*Math.PI)),lo,hi,'normal limit',C[1])]}}},
 lln:{title:'Law of large numbers',params:[P('p','Success probability p',0.05,0.95,0.01,0.5),P('n','Number of trials',10,5000,10,500),P('seed','Random seed',1,50,1,3)],
  out:p=>{const r=rng(p.seed);let s=0;for(let i=0;i<p.n;i++)s+=r()<p.p?1:0;return[['Running proportion',f3(s/p.n,4)],['True p',f3(p.p)],['Error',f3(Math.abs(s/p.n-p.p),4)]]},
  plot:p=>{const r=rng(p.seed);let s=0;const pts=[];for(let i=1;i<=p.n;i++){s+=r()<p.p?1:0;if(i%Math.max(1,Math.floor(p.n/300))===0)pts.push([i,s/i])}return{x:'trials',y:'proportion',yr:[0,1],series:[{name:'running mean',color:C[0],points:pts},fn(()=>p.p,1,p.n,'p',C[1],2)]}}},
 montecarlo:{title:'Monte Carlo estimation of π',params:[P('n','Random points',50,5000,50,500),P('seed','Seed',1,50,1,1)],
  out:p=>{const r=rng(p.seed);let k=0;for(let i=0;i<p.n;i++){const x=r(),y=r();if(x*x+y*y<=1)k++}return[['Estimate 4k/n',f3(4*k/p.n,4)],['Error',f3(Math.abs(4*k/p.n-Math.PI),4)]]},
  plot:p=>{const r=rng(p.seed),a=[],b=[];for(let i=0;i<Math.min(p.n,1500);i++){const x=r(),y=r();(x*x+y*y<=1?a:b).push([x,y])}return{x:'x',y:'y',xr:[0,1],yr:[0,1],series:[{name:'inside',color:C[3],dots:true,small:true,points:a},{name:'outside',color:C[5],dots:true,small:true,points:b},fn(x=>Math.sqrt(1-x*x),0,1,'quarter circle',C[1])]}}},
 bayes:{title:'Bayes’ theorem (diagnostic test)',params:[P('prior','Prior P(H)',0.001,0.5,0.001,0.01),P('sens','Sensitivity P(E|H)',0.5,1,0.005,0.95),P('fp','False-positive rate P(E|Hᶜ)',0,0.3,0.005,0.05)],
  out:p=>{const pe=p.sens*p.prior+p.fp*(1-p.prior);return[['P(E) (total probability)',f3(pe,4)],['Posterior P(H|E)',f3(p.sens*p.prior/pe,4)],['Posterior P(H|Eᶜ)',f3((1-p.sens)*p.prior/(1-pe),5)],['Likelihood ratio',f3(p.sens/Math.max(1e-9,p.fp),2)]]},
  plot:p=>{const pe=p.sens*p.prior+p.fp*(1-p.prior);return{x:'',y:'probability',xr:[-0.5,2.5],yr:[0,1],series:[bars([[0,p.prior]],'prior',C[4]),bars([[1,pe]],'P(E)',C[1]),bars([[2,p.sens*p.prior/pe]],'posterior',C[0])]}}},
 venn:{title:'Events, union and conditional probability',params:[P('a','P(A)',0,1,0.01,0.5),P('b','P(B)',0,1,0.01,0.4),P('ab','P(A ∩ B)',0,1,0.01,0.2)],
  out:p=>{const ab=Math.min(p.ab,p.a,p.b),u=p.a+p.b-ab;return[['P(A ∪ B)',u>1?'invalid (>1)':f3(u)],['P(A | B)',p.b?f3(ab/p.b):'—'],['P(B | A)',p.a?f3(ab/p.a):'—'],['Independent?',Math.abs(ab-p.a*p.b)<0.005?'Yes: P(A∩B) = P(A)P(B)':'No (P(A)P(B) = '+f3(p.a*p.b)+')']]},
  plot:p=>{const circ=(cx,r,col,name)=>({name,color:col,points:range(0,2*Math.PI,80).map(t=>[cx+r*Math.cos(t),r*Math.sin(t)])});const ra=Math.sqrt(p.a)*0.9+0.05,rb=Math.sqrt(p.b)*0.9+0.05,ov=Math.min(p.ab,p.a,p.b);const d=Math.max(0,(ra+rb)*(1-1.4*ov/Math.max(0.01,Math.min(p.a,p.b))));return{x:'',y:'',xr:[-1.6,1.6],yr:[-1.1,1.1],series:[circ(-d/2,ra,C[0],'A'),circ(d/2,rb,C[2],'B')]}}},
 birthday:{title:'Birthday problem',params:[P('n','Number of people n',2,80,1,23),P('d','Days in year',100,400,1,365)],
  out:p=>{let q=1;for(let i=0;i<p.n;i++)q*=(p.d-i)/p.d;return[['P(at least one shared birthday)',f3(1-q,4)]]},
  plot:p=>{const pts=[];let q=1;for(let n=1;n<=80;n++){q*=(p.d-n+1)/p.d;pts.push([n,1-q])}return{x:'n',y:'probability',yr:[0,1],series:[{name:'P(shared)',color:C[0],points:pts},{name:'selected',color:C[1],dots:true,points:[pts[p.n-1]]}]}}},
 combinatorics:{title:'Permutations, combinations and Pascal’s triangle',params:[P('n','n',0,30,1,10),P('r','r',0,30,1,3)],
  out:p=>{const r=Math.min(p.r,p.n);return[['nCr',f3(Math.round(choose(p.n,r)),0)],['nPr',f3(Math.round(choose(p.n,r)*fact(r)),0)],['2ⁿ (subsets)',f3(2**p.n,0)]]},
  plot:p=>({x:'r',y:'C(n, r)',series:[bars(range(0,p.n,Math.max(1,p.n)).map(k=>[k,choose(p.n,k)]),'row n of Pascal’s triangle',C[0])]})},
 chebyshev:{title:'Chebyshev bound versus exact normal probability',params:[P('k','k (standard deviations)',1,5,0.05,2)],
  out:p=>[['Chebyshev bound 1/k²',f3(1/p.k**2,4)],['Normal exact P(|Z| ≥ k)',f3(2*(1-Phi(p.k)),5)]],
  plot:p=>({x:'k',y:'P(|X − μ| ≥ kσ)',yr:[0,1],series:[fn(k=>Math.min(1,1/k/k),1,5,'Chebyshev bound',C[1]),fn(k=>2*(1-Phi(k)),1,5,'normal exact',C[0]),{name:'k',color:C[2],dots:true,points:[[p.k,1/p.k**2]]}]})},
 correlation:{title:'Correlation and dependence',params:[P('rho','Correlation ρ',-1,1,0.01,0.6),P('n','Points',20,800,10,200),P('seed','Seed',1,40,1,5)],
  out:p=>{const r=rng(p.seed);let sx=0,sy=0,sxx=0,syy=0,sxy=0;for(let i=0;i<p.n;i++){const x=gauss(r),y=p.rho*x+Math.sqrt(1-p.rho**2)*gauss(r);sx+=x;sy+=y;sxx+=x*x;syy+=y*y;sxy+=x*y}const n=p.n,c=(sxy-sx*sy/n)/Math.sqrt((sxx-sx*sx/n)*(syy-sy*sy/n));return[['Sample correlation',f3(c)],['Population ρ',f3(p.rho)]]},
  plot:p=>{const r=rng(p.seed),pts=[];for(let i=0;i<p.n;i++){const x=gauss(r);pts.push([x,p.rho*x+Math.sqrt(1-p.rho**2)*gauss(r)])}return{x:'X',y:'Y',xr:[-3.5,3.5],yr:[-3.5,3.5],series:[{name:'samples',color:C[0],dots:true,small:true,points:pts},fn(x=>p.rho*x,-3.5,3.5,'E[Y|X] = ρX',C[1])]}}},
 transform:{title:'Linear and nonlinear transformation of a random variable',params:[P('a','Scale a',-3,3,0.1,2),P('b','Shift b',-5,5,0.1,1)],out:p=>[['E[aX + b] for X ~ N(0,1)',f3(p.b)],['SD',f3(Math.abs(p.a))],['E[X²] (nonlinear Y = X²)','1']],
  plot:p=>{const s=Math.max(0.05,Math.abs(p.a));return{x:'y',y:'density',series:[fn(x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI),-6,6,'X ~ N(0,1)',C[0]),fn(x=>Math.exp(-((x-p.b)**2)/(2*s*s))/(s*Math.sqrt(2*Math.PI)),-6,6,'Y = aX + b',C[1]),fn(y=>y>0.01?Math.exp(-y/2)/Math.sqrt(2*Math.PI*y):NaN,0.01,6,'Y = X² (χ²₁)',C[2])],yr:[0,1]}}},
 expectation:{title:'Expectation as a balance point',params:[P('w1','Weight at x = 1',0,10,0.1,3),P('w2','Weight at x = 4',0,10,0.1,2),P('w3','Weight at x = 7',0,10,0.1,5)],
  out:p=>{const W=p.w1+p.w2+p.w3||1,m=(p.w1+4*p.w2+7*p.w3)/W,v=(p.w1+16*p.w2+49*p.w3)/W-m*m;return[['E[X] (balance point)',f3(m)],['Var(X)',f3(v)]]},
  plot:p=>{const W=p.w1+p.w2+p.w3||1,m=(p.w1+4*p.w2+7*p.w3)/W;return{x:'x',y:'P(X = x)',xr:[0,8],yr:[0,1],series:[bars([[1,p.w1/W],[4,p.w2/W],[7,p.w3/W]],'pmf',C[0]),{name:'mean (fulcrum)',color:C[1],dots:true,points:[[m,0.02]]}]}}},
 mgf:{title:'Moment-generating function',params:[S('dist','Distribution',['Normal(0,1)','Exponential(1)','Poisson(2)']),P('t','t',-0.9,0.9,0.01,0.3)],
  M:p=>({'Normal(0,1)':t=>Math.exp(t*t/2),'Exponential(1)':t=>1/(1-t),'Poisson(2)':t=>Math.exp(2*(Math.exp(t)-1))})[p.dist],
  out:p=>{const M=specs.mgf.M(p),h=1e-4;return[['M(t)',f3(M(p.t),4)],["M′(0) = E[X]",f3((M(h)-M(-h))/(2*h),3)],["M″(0) = E[X²]",f3((M(h)-2*M(0)+M(-h))/(h*h),2)]]},
  plot:p=>({x:'t',y:'M(t)',series:[fn(specs.mgf.M(p),-0.9,0.9,'M(t)',C[0]),{name:'t',color:C[1],dots:true,points:[[p.t,specs.mgf.M(p)(p.t)]]}]})},
 fourierSeries:{title:'Fourier series synthesis',params:[S('wave','Waveform',['Square','Sawtooth','Triangle','Half-wave rectified']),P('N','Number of harmonics N',1,60,1,5)],
  out:p=>[['Harmonics used',String(p.N)],['Gibbs overshoot (square)','≈ 8.95 % of the jump']],
  plot:p=>{const L=Math.PI,partial=x=>{let s=0;for(let n=1;n<=p.N;n++){if(p.wave==='Square'&&n%2)s+=4/(Math.PI*n)*Math.sin(n*x);if(p.wave==='Sawtooth')s+=2*(n%2?1:-1)/n*Math.sin(n*x);if(p.wave==='Triangle'&&n%2)s+=-4/(Math.PI*n*n)*Math.cos(n*x)}if(p.wave==='Triangle')s+=Math.PI/2;if(p.wave==='Half-wave rectified'){s=1/Math.PI+Math.sin(x)/2;for(let n=2;n<=p.N;n+=2)s-=2*Math.cos(n*x)/(Math.PI*(n*n-1))}return s};const exact=x=>{const y=((x+L)%(2*L)+2*L)%(2*L)-L;return p.wave==='Square'?Math.sign(y):p.wave==='Sawtooth'?y:p.wave==='Triangle'?Math.abs(y):Math.max(0,Math.sin(y))};return{x:'x',y:'f(x)',series:[fn(exact,-2*L,2*L,'target',C[1],400),fn(partial,-2*L,2*L,'partial sum S_N',C[0],600)]}}},
 heatRod:{title:'Heat equation on a rod (separation of variables)',params:[P('alpha','Diffusivity α',0.01,2,0.01,0.2),P('t','Time t',0,10,0.05,0.5),S('ic','Initial profile',['Uniform T₀','Triangle','sin(πx/L)']),S('bc','Boundary conditions',['Dirichlet (ends at 0)','Neumann (insulated)'])],
  coef:p=>n=>{if(p.bc.startsWith('Dirichlet')){if(p.ic==='Uniform T₀')return n%2?4/(n*Math.PI):0;if(p.ic==='Triangle')return 8/(n*n*Math.PI*Math.PI)*Math.sin(n*Math.PI/2);return n===1?1:0}if(p.ic==='Uniform T₀')return 0;if(p.ic==='Triangle')return n%2===0&&n%4===2?-8/(n*n*Math.PI*Math.PI):0;return n%2===0?-4/(Math.PI*(n*n-1)):0},
  prof:(p,t)=>x=>{const c=specs.heatRod.coef(p);let s=p.bc.startsWith('Neumann')?({'Uniform T₀':1,'Triangle':0.5,'sin(πx/L)':2/Math.PI})[p.ic]:0;for(let n=1;n<=60;n++){const a=c(n);if(a)s+=a*Math.exp(-p.alpha*(n*Math.PI)**2*t)*(p.bc.startsWith('Dirichlet')?Math.sin(n*Math.PI*x):Math.cos(n*Math.PI*x))}return s},
  out:p=>[['Slowest mode decay time 1/(απ²)',f3(1/(p.alpha*Math.PI**2),3)],['Centre value u(L/2, t)',f3(specs.heatRod.prof(p,p.t)(0.5),4)]],
  plot:p=>({x:'x / L',y:'u(x,t) / T₀',yr:[-0.1,1.2],series:[fn(specs.heatRod.prof(p,0.0005),0,1,'t ≈ 0',C[1],200),fn(specs.heatRod.prof(p,p.t),0,1,'t',C[0],200),fn(specs.heatRod.prof(p,p.t*3+0.05),0,1,'later',C[2],200)]})},
 heatKernel:{title:'Gaussian heat kernel / diffusion spreading',params:[P('D','Diffusivity D',0.01,2,0.01,0.5),P('t','Time t',0.01,5,0.01,0.5),P('c','Advection speed c',-2,2,0.05,0)],
  out:p=>[['Spread σ = √(2Dt)',f3(Math.sqrt(2*p.D*p.t))],['Peak height',f3(1/Math.sqrt(4*Math.PI*p.D*p.t))],['Centre position ct',f3(p.c*p.t)]],
  plot:p=>({x:'x',y:'u(x,t)',series:[fn(x=>Math.exp(-((x-p.c*p.t)**2)/(4*p.D*p.t))/Math.sqrt(4*Math.PI*p.D*p.t),-6,6,'u(x,t)',C[0],300),fn(x=>Math.exp(-(x*x)/(4*p.D*p.t*0.25))/Math.sqrt(4*Math.PI*p.D*p.t*0.25),-6,6,'earlier (t/4, no advection)',C[4],300)]})},
 wave:{title:'Wave equation: standing waves and d’Alembert solution',params:[S('mode','View',['Standing mode','d’Alembert pulse']),P('n','Mode number n',1,8,1,2),P('c','Wave speed c',0.2,3,0.05,1),P('t','Time t',0,10,0.02,0.3)],
  out:p=>[['Mode frequency ωₙ = nπc/L',f3(p.n*Math.PI*p.c)],['Period 2L/(nc)',f3(2/(p.n*p.c))],['Nodes',String(p.n+1)]],
  plot:p=>{if(p.mode==='Standing mode')return{x:'x / L',y:'u',yr:[-1.2,1.2],series:[fn(x=>Math.sin(p.n*Math.PI*x)*Math.cos(p.n*Math.PI*p.c*p.t),0,1,'u(x,t)',C[0],300),fn(x=>Math.sin(p.n*Math.PI*x),0,1,'envelope',C[4]+'88',300)]};const g=x=>Math.exp(-40*x*x);return{x:'x',y:'u',xr:[-4,4],yr:[-0.2,1.2],series:[fn(x=>0.5*(g(x-p.c*p.t)+g(x+p.c*p.t)),-4,4,'u = ½[f(x−ct) + f(x+ct)]',C[0],400),fn(g,-4,4,'initial',C[4]+'88',200)]}}},
 beats:{title:'Superposition and beats',params:[P('f1','Frequency f₁',1,20,0.1,10,'Hz'),P('f2','Frequency f₂',1,20,0.1,11,'Hz')],out:p=>[['Beat frequency |f₁ − f₂|',f3(Math.abs(p.f1-p.f2))+' Hz'],['Carrier (f₁ + f₂)/2',f3((p.f1+p.f2)/2)+' Hz']],
  plot:p=>({x:'t (s)',y:'x(t)',series:[fn(t=>Math.sin(2*Math.PI*p.f1*t)+Math.sin(2*Math.PI*p.f2*t),0,2,'sum',C[0],1200),fn(t=>2*Math.abs(Math.cos(Math.PI*(p.f1-p.f2)*t)),0,2,'envelope',C[1],300)]})},
 coupled:{title:'Coupled oscillators and normal modes',params:[P('k','Spring k',0.5,5,0.1,1),P('kc','Coupling k_c',0,3,0.05,0.2),P('m','Mass m',0.5,5,0.1,1)],
  out:p=>{const w1=Math.sqrt(p.k/p.m),w2=Math.sqrt((p.k+2*p.kc)/p.m);return[['In-phase mode ω₁',f3(w1)],['Out-of-phase mode ω₂',f3(w2)],['Energy-exchange period',f3(2*Math.PI/Math.max(1e-9,w2-w1),2)]]},
  plot:p=>{const w1=Math.sqrt(p.k/p.m),w2=Math.sqrt((p.k+2*p.kc)/p.m),T=Math.min(200,3*2*Math.PI/Math.max(0.05,w2-w1));return{x:'t',y:'displacement',series:[fn(t=>0.5*(Math.cos(w1*t)+Math.cos(w2*t)),0,T,'x₁',C[0],800),fn(t=>0.5*(Math.cos(w1*t)-Math.cos(w2*t)),0,T,'x₂',C[2],800)]}}},
 forced:{title:'Forced damped oscillator: transient + steady state',params:[P('z','Damping ratio ζ',0.01,1.5,0.01,0.1),P('w','Forcing frequency ω/ωₙ',0.1,3,0.01,0.9)],
  out:p=>{const M=1/Math.sqrt((1-p.w**2)**2+(2*p.z*p.w)**2);return[['Steady amplitude ratio',f3(M)],['Phase lag',f3(Math.atan2(2*p.z*p.w,1-p.w**2)*180/Math.PI,1)+'°'],['Transient decay time 1/(ζωₙ)',f3(1/p.z,1)]]},
  plot:p=>{const wn=1,z=p.z,w=p.w,M=1/Math.sqrt((1-w*w)**2+(2*z*w)**2),ph=Math.atan2(2*z*w,1-w*w);const f=(t,[x,v])=>[v,Math.cos(w*t)-2*z*wn*v-wn*wn*x];let s=[0,0],t=0,h=0.05,pts=[[0,0]];for(let i=0;i<1200;i++){const k1=f(t,s),k2=f(t+h/2,[s[0]+h*k1[0]/2,s[1]+h*k1[1]/2]),k3=f(t+h/2,[s[0]+h*k2[0]/2,s[1]+h*k2[1]/2]),k4=f(t+h,[s[0]+h*k3[0],s[1]+h*k3[1]]);s=[s[0]+h*(k1[0]+2*k2[0]+2*k3[0]+k4[0])/6,s[1]+h*(k1[1]+2*k2[1]+2*k3[1]+k4[1])/6];t+=h;pts.push([t,s[0]])}return{x:'ωₙt',y:'x',series:[{name:'total response',color:C[0],points:pts},fn(t=>M*Math.cos(w*t-ph),0,60,'steady state',C[1],600)]}}},
 rlc:{title:'Source-free / driven RLC circuit',params:[P('R','Resistance R',0,200,1,20,'Ω'),P('L','Inductance L',0.01,2,0.01,0.5,'H'),P('Cc','Capacitance C',1,1000,1,100,'µF')],
  out:p=>{const C1=p.Cc*1e-6,a=p.R/(2*p.L),w0=1/Math.sqrt(p.L*C1);return[['Neper frequency α = R/2L',f3(a)+' s⁻¹'],['Resonant ω₀ = 1/√(LC)',f3(w0)+' rad/s'],['ζ = α/ω₀',f3(a/w0)],['Regime',a<w0?'Underdamped':a===w0?'Critical':'Overdamped'],['Q factor',f3(w0/(2*a||1e-9))]]},
  plot:p=>{const C1=p.Cc*1e-6,a=p.R/(2*p.L),w0=1/Math.sqrt(p.L*C1),z=a/w0;return{x:'t (ms)',y:'capacitor voltage / V₀',series:[fn(t=>1-step2(z,w0,t/1000),0,Math.min(2000,12000/Math.max(a,0.25*w0)),'v_C(t)',C[0],400)]}}},
 bessel:{title:'Bessel functions',params:[P('n','Order n',0,4,1,0),P('xmax','x range',5,30,1,20)],out:p=>{let z=0,x0=0.01,prev=besselJ(p.n,x0);for(let x=0.05;x<p.xmax;x+=0.01){const v=besselJ(p.n,x);if(prev*v<0&&x>0.1){z=x;break}prev=v}return[['First positive zero',f3(z,3)]]},
  plot:p=>({x:'x',y:'J_n(x)',series:[0,1,2].map(k=>fn(x=>besselJ((p.n+k)%5,x),0,p.xmax,'J'+((p.n+k)%5),C[k],300))})},
 complexExp:{title:'Complex exponential e^{(σ + iω)t}',params:[P('s','σ (growth/decay)',-1,0.5,0.01,-0.2),P('w','ω (angular frequency)',0,10,0.1,3)],out:p=>[['Envelope e^{σt}','time constant '+(p.s<0?f3(-1/p.s,2):'∞')],['Period 2π/ω',p.w?f3(2*Math.PI/p.w):'∞']],
  plot:p=>({x:'t',y:'Re',series:[fn(t=>Math.exp(p.s*t)*Math.cos(p.w*t),0,10,'Re e^{st}',C[0],500),fn(t=>Math.exp(p.s*t),0,10,'envelope',C[1],100),fn(t=>-Math.exp(p.s*t),0,10,'',C[1],100)],yr:[-3,3]})},
 convolution:{title:'Convolution of two pulses',params:[P('a','Width of f',0.2,3,0.05,1),P('b','Width of g',0.2,3,0.05,1),P('t','Shift t',-2,6,0.02,1),S('g','Second function',['Rectangular pulse','Decaying exponential e^{−t}'])],
  out:p=>{const v=p.g==='Rectangular pulse'?Math.max(0,Math.min(p.t,p.a)-Math.max(p.t-p.b,0)):(p.t<=0?0:p.t<p.a?1-Math.exp(-p.t):Math.exp(-(p.t-p.a))-Math.exp(-p.t));return[['(f * g)(t)',f3(v,4)]]},
  plot:p=>{const g=x=>p.g==='Rectangular pulse'?(x>=0&&x<=p.b?1:0):(x>=0?Math.exp(-x):0);const conv=t=>{let s=0,n=200;for(let i=0;i<n;i++){const tau=p.a*(i+0.5)/n;s+=g(t-tau)}return s*p.a/n};return{x:'τ / t',y:'',xr:[-2,6],yr:[-0.1,Math.max(1.2,Math.min(p.a,p.b)+0.2)],series:[fn(x=>x>=0&&x<=p.a?1:0,-2,6,'f(τ)',C[0],400),fn(x=>g(p.t-x),-2,6,'g(t − τ)',C[2],400),fn(conv,-2,6,'(f * g)(t)',C[1],200)]}}},
 laplaceShift:{title:'Laplace transform: time shift and exponential shift',params:[P('a','Delay a',0,4,0.05,1),P('s0','Exponential shift (multiply by e^{bt}) b',-2,1,0.05,-0.5),P('w','Base frequency ω',0.5,5,0.1,2)],
  out:p=>[['L{u(t−a)f(t−a)}','e^{−as}F(s)'],['L{e^{bt}f(t)}','F(s − b), b = '+f3(p.s0,2)]],
  plot:p=>({x:'t',y:'',series:[fn(t=>Math.sin(p.w*t),0,10,'f(t) = sin ωt',C[4]+'99',400),fn(t=>t>=p.a?Math.sin(p.w*(t-p.a)):0,0,10,'u(t−a) f(t−a)',C[0],400),fn(t=>Math.exp(p.s0*t)*Math.sin(p.w*t),0,10,'e^{bt} f(t)',C[1],400)],yr:[-2,2]})},
 fourierTransform:{title:'Fourier transform of a rectangular pulse / Gaussian',params:[S('f','Signal',['Rectangular pulse','Gaussian']),P('a','Width parameter a',0.2,4,0.05,1)],
  out:p=>[['Time width × spectral width','≈ constant (uncertainty principle)'],['F(0)',p.f==='Gaussian'?f3(Math.sqrt(Math.PI/p.a)):f3(2*p.a)]],
  plot:p=>({x:'ω',y:'F(ω)',series:[fn(w=>p.f==='Gaussian'?Math.sqrt(Math.PI/p.a)*Math.exp(-w*w/(4*p.a)):(Math.abs(w)<1e-6?2*p.a:2*Math.sin(p.a*w)/w),-20,20,'F(ω)',C[0],800)]})},
 laplace2d:{title:'Laplace equation on a rectangle (steady temperature field)',params:[P('T','Top edge temperature',0,100,1,100),P('ar','Aspect ratio H/W',0.3,2,0.05,1),P('N','Series terms',1,41,2,21)],
  out:p=>{const u=(x,y)=>{let s=0;for(let n=1;n<=p.N;n+=2)s+=4*p.T/(n*Math.PI)*Math.sin(n*Math.PI*x)*Math.sinh(n*Math.PI*y*p.ar)/Math.sinh(n*Math.PI*p.ar);return s};return[['Centre temperature',f3(u(0.5,0.5),2)],['Maximum principle','extremes lie on the boundary']]},
  plot:p=>{const u=(x,y)=>{let s=0;for(let n=1;n<=p.N;n+=2){const r=Math.exp(n*Math.PI*p.ar*(y-1));s+=4*p.T/(n*Math.PI)*Math.sin(n*Math.PI*x)*r*(1-Math.exp(-2*n*Math.PI*p.ar*y))/(1-Math.exp(-2*n*Math.PI*p.ar))}return s};return{x:'x / W',y:'y / H',xr:[0,1],yr:[0,1],heat:{nx:36,ny:24,f:u,min:0,max:Math.max(1,p.T)}}}},
 // ---------- heat transfer ----------
 planeWall:{title:'Fourier’s law: conduction through a wall / cylinder',params:[S('geo','Geometry',['Plane wall','Cylindrical shell','Spherical shell']),P('k','Conductivity k',0.02,400,0.01,1,'W/m·K'),P('L','Thickness / r₂ − r₁',0.005,0.5,0.005,0.1,'m'),P('r1','Inner radius r₁',0.01,0.5,0.01,0.05,'m'),P('T1','Hot surface T₁',0,500,1,150,'°C'),P('T2','Cold surface T₂',-20,300,1,40,'°C'),P('A','Area / length',0.1,20,0.1,1,'m² or m')],
  R:p=>p.geo==='Plane wall'?p.L/(p.k*p.A):p.geo==='Cylindrical shell'?Math.log((p.r1+p.L)/p.r1)/(2*Math.PI*p.k*p.A):(1/p.r1-1/(p.r1+p.L))/(4*Math.PI*p.k),
  out:p=>{const R=specs.planeWall.R(p);return[['Thermal resistance',f3(R,5)+' K/W'],['Heat rate q',f3((p.T1-p.T2)/R,2)+' W'],['Heat flux (plane)',p.geo==='Plane wall'?f3(p.k*(p.T1-p.T2)/p.L,2)+' W/m²':'varies with r']]},
  plot:p=>{const r2=p.r1+p.L;const T=p.geo==='Plane wall'?x=>p.T1-(p.T1-p.T2)*x/p.L:p.geo==='Cylindrical shell'?x=>p.T1-(p.T1-p.T2)*Math.log((p.r1+x)/p.r1)/Math.log(r2/p.r1):x=>p.T1-(p.T1-p.T2)*(1/p.r1-1/(p.r1+x))/(1/p.r1-1/r2);return{x:'distance into wall (m)',y:'T (°C)',series:[fn(T,0,p.L,'T(x)',C[5],100)]}}},
 resistanceNetwork:{title:'Thermal resistance network (convection–conduction–convection)',params:[P('hi','Inner h₁',2,2000,1,100,'W/m²K'),P('L1','Layer 1 thickness',0.001,0.3,0.001,0.1,'m'),P('k1','Layer 1 k',0.02,200,0.01,0.8),P('L2','Layer 2 thickness',0,0.3,0.001,0.05,'m'),P('k2','Layer 2 k',0.02,200,0.01,0.05),P('ho','Outer h₂',2,2000,1,20,'W/m²K'),P('Ti','Hot fluid T',0,500,1,180,'°C'),P('To','Cold fluid T',-30,200,1,30,'°C'),P('A','Area',0.1,20,0.1,1,'m²')],
  out:p=>{const R=[1/(p.hi*p.A),p.L1/(p.k1*p.A),p.L2/(p.k2*p.A),1/(p.ho*p.A)],Rt=R.reduce((a,b)=>a+b),q=(p.Ti-p.To)/Rt,U=1/(Rt*p.A);return[['Total resistance',f3(Rt,5)+' K/W'],['Heat rate q',f3(q,2)+' W'],['U',f3(U,3)+' W/m²K'],['Inner surface T',f3(p.Ti-q*R[0],2)+' °C'],['Interface T',f3(p.Ti-q*(R[0]+R[1]),2)+' °C'],['Outer surface T',f3(p.To+q*R[3],2)+' °C'],['Largest resistance',['inner convection','layer 1','layer 2','outer convection'][R.indexOf(Math.max(...R))]]]},
  plot:p=>{const R=[1/(p.hi*p.A),p.L1/(p.k1*p.A),p.L2/(p.k2*p.A),1/(p.ho*p.A)],Rt=R.reduce((a,b)=>a+b),q=(p.Ti-p.To)/Rt,T1=p.Ti-q*R[0],T2=T1-q*R[1],T3=T2-q*R[2];return{x:'position (m)',y:'T (°C)',series:[{name:'temperature profile',color:C[5],points:[[-0.03,p.Ti],[0,T1],[p.L1,T2],[p.L1+p.L2,T3],[p.L1+p.L2+0.03,p.To]]},{name:'nodes',color:C[1],dots:true,points:[[-0.03,p.Ti],[0,T1],[p.L1,T2],[p.L1+p.L2,T3],[p.L1+p.L2+0.03,p.To]]}]}}},
 fin:{title:'Fin temperature distribution and efficiency',params:[P('h','h',2,500,1,50,'W/m²K'),P('k','Fin k',5,400,1,200,'W/m·K'),P('D','Pin diameter',0.001,0.05,0.001,0.005,'m'),P('L','Length',0.005,0.3,0.005,0.05,'m'),S('tip','Tip condition',['Adiabatic tip','Infinite fin','Convective tip']),P('Tb','Base T',30,400,1,100,'°C'),P('Tinf','Fluid T',0,100,1,25,'°C')],
  m:p=>Math.sqrt(4*p.h/(p.k*p.D)),
  out:p=>{const dT=p.Tb-p.Tinf;if(Math.abs(dT)<1e-9)return[['Base and fluid temperature equal','q = 0 W (no driving ΔT)'],['Efficiency','N/A (ΔT = 0)'],['Effectiveness','N/A (ΔT = 0)']];const m=specs.fin.m(p),M=Math.sqrt(p.h*Math.PI*p.D*p.k*Math.PI*p.D*p.D/4)*dT,mL=m*p.L,hk=p.h/(m*p.k);const q=p.tip==='Infinite fin'?M:p.tip==='Adiabatic tip'?M*Math.tanh(mL):M*(Math.sinh(mL)+hk*Math.cosh(mL))/(Math.cosh(mL)+hk*Math.sinh(mL));const qmax=p.h*Math.PI*p.D*p.L*dT;const qbase=p.h*Math.PI*p.D*p.D/4*dT;return[['m',f3(m,2)+' 1/m'],['mL',p.tip==='Infinite fin'?'∞':f3(mL,3)],['Fin heat rate',f3(q,3)+' W'],['Efficiency η = q/q_max',p.tip==='Infinite fin'?'N/A (infinite fin)':f3(q/qmax,3)],['Effectiveness ε = q/q_no-fin',f3(q/qbase,2)]]},
  plot:p=>{const m=specs.fin.m(p),L=p.L,hk=p.h/(m*p.k),th=x=>p.tip==='Infinite fin'?Math.exp(-m*x):p.tip==='Adiabatic tip'?Math.cosh(m*(L-x))/Math.cosh(m*L):(Math.cosh(m*(L-x))+hk*Math.sinh(m*(L-x)))/(Math.cosh(m*L)+hk*Math.sinh(m*L));return{x:'x (m)',y:'T (°C)',series:[fn(x=>p.Tinf+(p.Tb-p.Tinf)*th(x),0,L,'T(x)',C[5],150),fn(()=>p.Tinf,0,L,'T∞',C[0],2)]}}},
 rectFin:{title:'Straight rectangular fin with insulated tip',params:[P('k','Thermal conductivity k',10,400,1,200,'W/m·K'),P('h','Convection coefficient h',5,500,1,50,'W/m²K'),P('Lcm','Fin length L',0.5,20,0.1,5,'cm'),P('wcm','Width w',0.5,10,0.1,2,'cm'),P('tmm','Thickness t',0.5,10,0.1,2,'mm'),P('Tb','Base temperature',30,300,1,100,'°C'),P('Tinf','Fluid temperature',0,100,1,25,'°C')],
  g:p=>{const L=p.Lcm/100,w=p.wcm/100,t=p.tmm/1000,Ac=w*t,Pm=2*(w+t),m=Math.sqrt(p.h*Pm/(p.k*Ac)),M=Math.sqrt(p.h*Pm*p.k*Ac)*(p.Tb-p.Tinf);return{L,Ac,Pm,m,M}},
  out:p=>{const dT=p.Tb-p.Tinf;if(Math.abs(dT)<1e-9)return[['Base and fluid temperature equal','q = 0 W (no driving ΔT)'],['Efficiency η','defined by geometry only: '+f3(Math.tanh(specs.rectFin.g(p).m*specs.rectFin.g(p).L)/(specs.rectFin.g(p).m*specs.rectFin.g(p).L)*100,1)+' %'],['Effectiveness ε','N/A (ΔT = 0)']];const {L,Ac,Pm,m,M}=specs.rectFin.g(p),q=M*Math.tanh(m*L),eta=Math.tanh(m*L)/(m*L),eps=q/(p.h*Ac*dT);return[['Heat transfer',f3(q,2)+' W'],['Fin efficiency η = tanh(mL)/(mL)',f3(eta*100,1)+' %'],['Fin effectiveness ε',f3(eps,2)],['Fin parameter m',f3(m,2)+' m⁻¹'],['mL',f3(m*L,3)]]},
  plot:p=>{const {L,m}=specs.rectFin.g(p);return{x:'x (m)',y:'T (°C)',series:[fn(x=>p.Tinf+(p.Tb-p.Tinf)*Math.cosh(m*(L-x))/Math.cosh(m*L),0,L,'T(x), insulated tip',C[1],150),fn(()=>p.Tinf,0,L,'T∞',C[0],2)]}}},
 lumped:{title:'Lumped capacitance cooling',params:[P('h','h',2,1000,1,50,'W/m²K'),P('k','k',0.5,400,0.5,50,'W/m·K'),P('rho','ρ',500,9000,10,7800,'kg/m³'),P('c','c',100,4500,10,450,'J/kg·K'),P('Lc','L_c = V/A',0.0005,0.05,0.0005,0.005,'m'),P('Ti','Initial T',30,1000,1,300,'°C'),P('Tinf','Fluid T',0,100,1,25,'°C'),P('t','Time',0,3600,5,300,'s')],
  out:p=>{const Bi=p.h*p.Lc/p.k,tau=p.rho*p.c*p.Lc/p.h;return[['Biot number',f3(Bi,4)+(Bi<0.1?' (lumped valid)':' (lumped NOT valid)')],['Time constant ρcL_c/h',f3(tau,1)+' s'],['T(t)',f3(p.Tinf+(p.Ti-p.Tinf)*Math.exp(-p.t/tau),2)+' °C'],['Fourier number',f3(p.k/(p.rho*p.c)*p.t/p.Lc**2,3)]]},
  plot:p=>{const tau=p.rho*p.c*p.Lc/p.h;return{x:'t (s)',y:'T (°C)',series:[fn(t=>p.Tinf+(p.Ti-p.Tinf)*Math.exp(-t/tau),0,Math.max(5*tau,p.t),'T(t)',C[5]),{name:'t',color:C[1],dots:true,points:[[p.t,p.Tinf+(p.Ti-p.Tinf)*Math.exp(-p.t/tau)]]}]}}},
 semiInfinite:{title:'Semi-infinite solid with sudden surface temperature',params:[P('alpha','Diffusivity α (×10⁻⁶ m²/s)',0.1,120,0.1,1),P('t','Time',1,7200,1,600,'s'),P('Ti','Initial T',0,300,1,20,'°C'),P('Ts','Surface T',0,1000,1,100,'°C'),P('x','Depth x',0,0.3,0.001,0.02,'m')],
  out:p=>{const a=p.alpha*1e-6,eta=p.x/(2*Math.sqrt(a*p.t));return[['Similarity variable η',f3(eta,3)],['T(x,t)',f3(p.Ts+(p.Ti-p.Ts)*erf(eta),2)+' °C'],['Penetration depth ≈ 4√(αt)',f3(4*Math.sqrt(a*p.t),4)+' m']]},
  plot:p=>{const a=p.alpha*1e-6,X=Math.max(0.02,6*Math.sqrt(a*p.t));return{x:'x (m)',y:'T (°C)',series:[fn(x=>p.Ts+(p.Ti-p.Ts)*erf(x/(2*Math.sqrt(a*p.t))),0,X,'t',C[5]),fn(x=>p.Ts+(p.Ti-p.Ts)*erf(x/(2*Math.sqrt(a*p.t/4))),0,X,'t/4',C[1]),fn(x=>p.Ts+(p.Ti-p.Ts)*erf(x/(2*Math.sqrt(a*p.t*4))),0,X,'4t',C[0])]}}},
 flatPlate:{title:'Flat-plate forced convection',params:[P('U','Velocity U',0.1,60,0.1,5,'m/s'),P('L','Plate length L',0.05,5,0.01,1,'m'),P('nu','ν (×10⁻⁶ m²/s)',0.3,40,0.1,15.9),P('Pr','Prandtl number',0.6,10,0.01,0.71),P('k','Fluid k',0.01,0.7,0.001,0.0263,'W/m·K')],
  out:p=>{const Re=p.U*p.L/(p.nu*1e-6),lam=Re<5e5,Nu=lam?0.664*Math.sqrt(Re)*p.Pr**(1/3):(0.037*Re**0.8-871)*p.Pr**(1/3);return[['Re_L',f3(Re,0)],['Regime',lam?'Laminar (Re < 5×10⁵)':'Mixed laminar–turbulent'],['Average Nu',f3(Nu,1)],['Average h',f3(Nu*p.k/p.L,2)+' W/m²K'],['δ at x = L (laminar)',f3(5*p.L/Math.sqrt(Re)*1000,3)+' mm']]},
  plot:p=>{const nu=p.nu*1e-6;return{x:'x (m)',y:'local h (W/m²K)',series:[fn(x=>{const Re=p.U*x/nu;return(Re<5e5?0.332*Math.sqrt(Re)*p.Pr**(1/3):0.0296*Re**0.8*p.Pr**(1/3))*p.k/x},p.L/100,p.L,'h_x',C[0],300)]}}},
 internalFlow:{title:'Internal (pipe) forced convection',params:[P('V','Mean velocity',0.01,10,0.01,1,'m/s'),P('D','Diameter',0.002,0.3,0.001,0.025,'m'),P('nu','ν (×10⁻⁶ m²/s)',0.3,40,0.01,0.8),P('Pr','Prandtl',0.7,15,0.01,5.4),P('k','k',0.02,0.7,0.001,0.62,'W/m·K'),S('bc','Wall condition',['Uniform heat flux','Uniform wall temperature'])],
  out:p=>{const Re=p.V*p.D/(p.nu*1e-6),lam=Re<2300,Nu=lam?(p.bc==='Uniform heat flux'?4.36:3.66):0.023*Re**0.8*p.Pr**0.4;return[['Re_D',f3(Re,0)],['Regime',lam?'Laminar':Re<10000?'Transitional (Dittus–Boelter approximate)':'Turbulent'],['Nu_D',f3(Nu,2)],['h',f3(Nu*p.k/p.D,1)+' W/m²K'],['Hydrodynamic entry length',lam?f3(0.05*Re*p.D,3)+' m':'≈ 10D = '+f3(10*p.D,3)+' m']]},
  plot:p=>{const Re=p.V*p.D/(p.nu*1e-6),lam=Re<2300;return{x:'r / R',y:'u / u_mean',xr:[-1,1],series:[fn(r=>lam?2*(1-r*r):(60/49)*Math.pow(Math.max(0,1-Math.abs(r)),1/7),-1,1,'velocity profile',C[0],200)]}}},
 natural:{title:'Free (natural) convection from a vertical plate',params:[P('dT','Ts − T∞',1,300,1,40,'K'),P('L','Height L',0.05,5,0.01,0.5,'m'),P('Tf','Film temperature',250,600,1,320,'K'),P('nu','ν (×10⁻⁶ m²/s)',5,60,0.1,17.9),P('Pr','Pr',0.6,1,0.01,0.7),P('k','k',0.01,0.06,0.0005,0.028,'W/m·K')],
  out:p=>{const g=9.81,b=1/p.Tf,nu=p.nu*1e-6,a=nu/p.Pr,Gr=g*b*p.dT*p.L**3/nu**2,Ra=Gr*p.Pr,Nu=(0.825+0.387*Ra**(1/6)/(1+(0.492/p.Pr)**(9/16))**(8/27))**2;return[['Grashof number',f3(Gr,0)],['Rayleigh number',f3(Ra,0)],['Regime',Ra<1e9?'Laminar':'Turbulent'],['Nu (Churchill–Chu)',f3(Nu,1)],['h',f3(Nu*p.k/p.L,3)+' W/m²K']]},
  plot:p=>{const g=9.81,b=1/p.Tf,nu=p.nu*1e-6;return{x:'L (m)',y:'h (W/m²K)',series:[fn(L=>{const Ra=g*b*p.dT*L**3/nu**2*p.Pr;return(0.825+0.387*Ra**(1/6)/(1+(0.492/p.Pr)**(9/16))**(8/27))**2*p.k/L},0.05,5,'h vs height',C[0],200)]}}},
 dimensionless:{title:'Dimensionless numbers of convection',params:[P('rho','ρ',0.5,1500,0.5,1.2,'kg/m³'),P('V','Velocity',0.01,50,0.01,2,'m/s'),P('L','Length',0.001,5,0.001,0.1,'m'),P('mu','µ (×10⁻⁶ Pa·s)',1,5000,1,18.5),P('cp','c_p',500,5000,10,1007,'J/kg·K'),P('k','k',0.01,1,0.001,0.026,'W/m·K'),P('h','h',1,10000,1,25,'W/m²K'),P('ks','Solid k',0.1,400,0.1,15,'W/m·K')],
  out:p=>{const mu=p.mu*1e-6,Re=p.rho*p.V*p.L/mu,Pr=mu*p.cp/p.k;return[['Reynolds Re',f3(Re,1)],['Prandtl Pr',f3(Pr,3)],['Nusselt Nu = hL/k_f',f3(p.h*p.L/p.k,2)],['Biot Bi = hL/k_s',f3(p.h*p.L/p.ks,4)],['Péclet Pe = Re·Pr',f3(Re*Pr,1)],['Stanton St',f3(p.h/(p.rho*p.V*p.cp),5)]]},
  plot:p=>{const mu=p.mu*1e-6;return{x:'velocity (m/s)',y:'Re (log₁₀)',series:[fn(V=>Math.log10(p.rho*V*p.L/mu),0.01,50,'log₁₀ Re',C[0]),fn(()=>Math.log10(5e5),0.01,50,'flat-plate transition',C[1],2)]}}},
 lmtd:{title:'Heat exchanger: LMTD method',params:[S('flow','Flow arrangement',['Counterflow','Parallel flow']),P('Thi','Hot inlet',30,400,1,150,'°C'),P('Tho','Hot outlet',20,400,1,90,'°C'),P('Tci','Cold inlet',0,200,1,20,'°C'),P('Tco','Cold outlet',0,300,1,60,'°C'),P('U','U',10,3000,10,500,'W/m²K'),P('A','Area',0.1,100,0.1,5,'m²')],
  out:p=>{if(p.Thi<p.Tho)return[['Invalid input','Hot stream must cool (T_h,in > T_h,out)'],['T_h,in, T_h,out',f3(p.Thi)+'°C, '+f3(p.Tho)+'°C']];if(p.Tco<p.Tci)return[['Invalid input','Cold stream must warm (T_c,out > T_c,in)'],['T_c,in, T_c,out',f3(p.Tci)+'°C, '+f3(p.Tco)+'°C']];const d1=p.flow==='Counterflow'?p.Thi-p.Tco:p.Thi-p.Tci,d2=p.flow==='Counterflow'?p.Tho-p.Tci:p.Tho-p.Tco;if(d1<=0||d2<=0)return[['Infeasible temperature difference','ΔT₁ = '+f3(d1,1)+' K, ΔT₂ = '+f3(d2,1)+' K'],['Note','Check arrangement (counterflow may allow outlet crossing)']];const lm=Math.abs(d1-d2)<1e-9?d1:(d1-d2)/Math.log(d1/d2);return[['ΔT₁, ΔT₂',f3(d1,1)+', '+f3(d2,1)+' K'],['LMTD',f3(lm,3)+' K'],['q = UA·LMTD',f3(p.U*p.A*lm/1000,3)+' kW']]},
  plot:p=>({x:'position along exchanger',y:'T (°C)',xr:[0,1],series:[fn(x=>p.Thi+(p.Tho-p.Thi)*(1-Math.exp(-2*x))/(1-Math.exp(-2)),0,1,'hot fluid',C[5]),p.flow==='Counterflow'?fn(x=>p.Tco+(p.Tci-p.Tco)*(1-Math.exp(-2*x))/(1-Math.exp(-2)),0,1,'cold fluid (enters at right)',C[0]):fn(x=>p.Tci+(p.Tco-p.Tci)*(1-Math.exp(-2*x))/(1-Math.exp(-2)),0,1,'cold fluid',C[0])]})},
 ntu:{title:'Heat exchanger: effectiveness–NTU',params:[S('type','Arrangement',['Counterflow','Parallel flow','Cr = 0 (phase change)']),P('NTU','NTU = UA/C_min',0.05,6,0.05,1.5),P('Cr','C_r = C_min/C_max',0,1,0.01,0.5),P('Cmin','C_min',10,20000,10,2000,'W/K'),P('dT','T_h,in − T_c,in',1,300,1,100,'K')],
  eps:(p,N)=>{const Cr=p.type.startsWith('Cr')?0:p.Cr;if(Cr===0)return 1-Math.exp(-N);if(p.type==='Counterflow')return Math.abs(Cr-1)<1e-6?N/(1+N):(1-Math.exp(-N*(1-Cr)))/(1-Cr*Math.exp(-N*(1-Cr)));return(1-Math.exp(-N*(1+Cr)))/(1+Cr)},
  out:p=>{const e=specs.ntu.eps(p,p.NTU);return[['Effectiveness ε',f3(e,4)],['q = ε C_min ΔT_max',f3(e*p.Cmin*p.dT/1000,3)+' kW']]},
  plot:p=>({x:'NTU',y:'ε',yr:[0,1],series:[fn(N=>specs.ntu.eps(p,N),0,6,p.type,C[0]),fn(N=>specs.ntu.eps({...p,type:'Cr = 0'},N),0,6,'C_r = 0',C[4]+'99'),{name:'operating point',color:C[1],dots:true,points:[[p.NTU,specs.ntu.eps(p,p.NTU)]]}]})},
 blackbody:{title:'Blackbody emission (Planck, Wien, Stefan–Boltzmann)',params:[P('T','Temperature T',300,6000,10,1500,'K'),P('eps','Emissivity ε',0.02,1,0.01,1),P('Ts','Surroundings T',0,1500,1,300,'K')],
  out:p=>{const s=5.670e-8;return[['Wien peak λ_max = 2898/T',f3(2898/p.T,3)+' µm'],['Emissive power εσT⁴',f3(p.eps*s*p.T**4,0)+' W/m²'],['Net exchange εσ(T⁴ − T_sur⁴)',f3(p.eps*s*(p.T**4-p.Ts**4),0)+' W/m²']]},
  plot:p=>{const c1=3.742e8,c2=1.439e4,E=(l,T)=>c1/(l**5*(Math.exp(c2/(l*T))-1));return{x:'λ (µm)',y:'E_λ (W/m²·µm)',series:[fn(l=>p.eps*E(l,p.T),0.1,Math.min(30,12000/p.T),'T',C[5],300),fn(l=>p.eps*E(l,p.T*0.8),0.1,Math.min(30,12000/p.T),'0.8T',C[1],300)]}}},
 viewFactor:{title:'View-factor reciprocity and summation',params:[P('A1','Area A₁',0.1,10,0.1,1,'m²'),P('A2','Area A₂',0.1,10,0.1,4,'m²'),P('F12','F₁₂',0,1,0.01,1)],
  out:p=>{const F21=p.A1*p.F12/p.A2,valid=F21<=1+1e-9;return[['F₂₁ = A₁F₁₂/A₂',valid?f3(F21,4):'INVALID: '+f3(F21,4)+' > 1 (reduce F₁₂ or increase A₂)'],['F₂₂ (two-surface enclosure)',valid?f3(1-F21,4):'—'],['F₁₁ = 1 − F₁₂',f3(1-p.F12,4)],['Reciprocity A₁F₁₂ = A₂F₂₁',valid?'Valid ✓':'Invalid — geometry inconsistent']]},
  plot:p=>{const F21=p.A1*p.F12/p.A2,valid=F21<=1+1e-9;if(!valid)return null;return{x:'',y:'view factor',xr:[-0.5,2.5],yr:[0,1],series:[bars([[0,p.F12]],'F₁₂',C[0]),bars([[1,F21]],'F₂₁',C[1]),bars([[2,Math.max(0,1-F21)]],'F₂₂',C[2])]}}},
 greyGas:{title:'Two-surface grey enclosure / gas emission',params:[P('T1','T₁',300,2000,10,800,'K'),P('T2','T₂',300,2000,10,400,'K'),P('e1','ε₁',0.05,1,0.01,0.8),P('e2','ε₂',0.05,1,0.01,0.6),P('A','Area A₁ = A₂ (parallel plates)',0.1,10,0.1,1,'m²')],
  out:p=>{const s=5.670e-8,dT4=p.T1**4-p.T2**4,q=s*dT4/(1/p.e1+1/p.e2-1);return[['Net flux q = σ(T₁⁴−T₂⁴)/(1/ε₁+1/ε₂−1)',f3(q,1)+' W/m²'],['Total net exchange q × A',f3(q*p.A,1)+' W'],['T₁ = T₂ → q',Math.abs(dT4)<1?'0 W (equal temperatures ✓)':''],['Surface resistances (1−ε)/εA',f3((1-p.e1)/(p.e1*p.A),3)+', '+f3((1-p.e2)/(p.e2*p.A),3)]]},
  plot:p=>{const s=5.670e-8;return{x:'ε₂',y:'q (W/m²)',series:[fn(e=>s*(p.T1**4-p.T2**4)/(1/p.e1+1/e-1),0.05,1,'net flux vs ε₂',C[0])]}},},
 // ── AML2080 corrected tool specs ──────────────────────────────────────────
 energyBalance:{title:'Energy balance: accumulation = in − out + generation',params:[P('Ein','Energy in Ė_in',0,2000,1,500,'W'),P('Eout','Energy out Ė_out',0,2000,1,300,'W'),P('Egen','Energy generated Ė_gen',0,2000,1,100,'W')],
  out:p=>{const acc=p.Ein-p.Eout+p.Egen;return[['Ė_in',f3(p.Ein)+' W'],['Ė_out',f3(p.Eout)+' W'],['Ė_gen',f3(p.Egen)+' W'],['Accumulation Ė_st = Ė_in − Ė_out + Ė_gen',f3(acc)+' W'],['Energy state',acc>0?'Storing energy (heating up)':acc<0?'Releasing energy (cooling down)':'Steady state']]},
  plot:p=>{const acc=p.Ein-p.Eout+p.Egen,mx=Math.max(p.Ein,p.Eout,p.Egen,Math.abs(acc),1)*1.4;return{x:'',y:'power (W)',xr:[-0.5,3.5],yr:[0,mx],series:[bars([[0,p.Ein]],'Ė_in',C[3]),bars([[1,p.Eout]],'Ė_out',C[5]),bars([[2,p.Egen]],'Ė_gen',C[0]),bars([[3,Math.abs(acc)]],'|Ė_st|',acc>=0?C[1]:C[4])]}}},
 heatDiffusionEq:{title:'Heat diffusion equation selector',params:[S('regime','Regime',['Steady','Transient']),S('gen','Internal generation',['No generation','Uniform q′′′']),S('geo','Geometry',['1D Cartesian','1D Cylindrical','1D Spherical'])],
  out:p=>{const ss=p.regime==='Steady',ng=p.gen==='No generation';const rows=[['Regime',p.regime],['Generation',p.gen],['Geometry',p.geo]];const eq={ss_ng:{Cartesian:'d²T/dx² = 0',Cylindrical:'(1/r) d(r dT/dr)/dr = 0',Spherical:'(1/r²) d(r² dT/dr)/dr = 0'},ss_g:{Cartesian:'d²T/dx² + q′′′/k = 0',Cylindrical:'(1/r) d(r dT/dr)/dr + q′′′/k = 0',Spherical:'(1/r²) d(r² dT/dr)/dr + q′′′/k = 0'},tr_ng:{Cartesian:'∂T/∂t = α ∂²T/∂x²',Cylindrical:'∂T/∂t = α (1/r) ∂(r ∂T/∂r)/∂r',Spherical:'∂T/∂t = α (1/r²) ∂(r² ∂T/∂r)/∂r'},tr_g:{Cartesian:'∂T/∂t = α ∂²T/∂x² + q′′′/(ρcₚ)',Cylindrical:'∂T/∂t = α (1/r) ∂(r ∂T/∂r)/∂r + q′′′/(ρcₚ)',Spherical:'∂T/∂t = α (1/r²) ∂(r² ∂T/∂r)/∂r + q′′′/(ρcₚ)'}};const key=(ss?'ss':'tr')+(ng?'_ng':'_g');const geo=p.geo.replace('1D ','');rows.push(['Governing equation',eq[key][geo]??'—']);rows.push(['Special case',ss&&ng?'Linear T profile (Cartesian), or log/reciprocal profile':'—']);return rows},
  plot:()=>null},
 // ---------- biomechanics / fluids ----------
 poiseuille:{title:'Poiseuille flow (Newtonian and power-law fluids)',params:[P('R','Radius R',0.01,15,0.01,2,'mm'),P('L','Length L',1,500,1,100,'mm'),P('dP','Pressure drop ΔP',1,20000,1,1000,'Pa'),P('mu','Viscosity µ',0.5,10,0.1,3.5,'mPa·s'),P('n','Power-law index n',0.2,1.5,0.01,1)],
  out:p=>{const R=p.R/1000,L=p.L/1000,mu=p.mu/1000,Q=Math.PI*R**4*p.dP/(8*mu*L),tw=p.dP*R/(2*L);return[['Flow rate Q (Newtonian)',f3(Q*6e7,3)+' mL/min'],['Hydraulic resistance 8µL/πR⁴',f3(8*mu*L/(Math.PI*R**4),3)+' Pa·s/m³'],['Wall shear stress ΔP R/2L',f3(tw,3)+' Pa'],['Mean velocity',f3(Q/(Math.PI*R*R),4)+' m/s'],['Profile bluntness (n)',p.n<1?'shear-thinning (blunter)':p.n>1?'shear-thickening (sharper)':'parabolic']]},
  plot:p=>({x:'r / R',y:'u / u_max',xr:[-1,1],yr:[0,1.05],series:[fn(r=>1-r*r,-1,1,'Newtonian',C[0+0],200),fn(r=>1-Math.abs(r)**((p.n+1)/p.n),-1,1,'power law n',C[2],200)]})},
 casson:{title:'Casson / Bingham plug flow',params:[P('ty','Yield stress τ_y',0,0.05,0.001,0.01,'Pa'),P('tw','Wall shear stress τ_w',0.01,5,0.01,1,'Pa')],
  out:p=>[['Plug radius r_p / R = τ_y/τ_w',f3(Math.min(1,p.ty/p.tw),4)],['Flow?',p.ty<p.tw?'Yes':'No flow (τ_w ≤ τ_y)']],
  plot:p=>{const rp=Math.min(1,p.ty/p.tw),u=r=>{r=Math.abs(r);const x=Math.max(r,rp);return(1-x*x)-(8/3)*Math.sqrt(rp)*(1-Math.pow(x,1.5))+2*rp*(1-x)};const um=Math.max(1e-9,u(0));return{x:'r / R',y:'u / u_max',xr:[-1,1],yr:[0,1.05],series:[fn(r=>u(r)/um,-1,1,'Casson profile',C[0],300),fn(r=>1-r*r,-1,1,'Newtonian',C[4]+'99',200)]}}},
 carreau:{title:'Shear-thinning blood viscosity (Carreau–Yasuda)',params:[P('mu0','µ₀',10,200,1,56,'mPa·s'),P('muinf','µ∞',1,10,0.1,3.45,'mPa·s'),P('lam','λ',0.1,10,0.1,3.3,'s'),P('n','n',0.1,1,0.01,0.36),P('a','a',0.5,3,0.05,2)],
  out:p=>[['µ at 1 s⁻¹',f3(p.muinf+(p.mu0-p.muinf)*(1+(p.lam)**p.a)**((p.n-1)/p.a),2)+' mPa·s'],['µ at 100 s⁻¹',f3(p.muinf+(p.mu0-p.muinf)*(1+(p.lam*100)**p.a)**((p.n-1)/p.a),2)+' mPa·s']],
  plot:p=>({x:'log₁₀ shear rate (1/s)',y:'µ (mPa·s)',series:[fn(lg=>p.muinf+(p.mu0-p.muinf)*(1+(p.lam*10**lg)**p.a)**((p.n-1)/p.a),-2,3,'Carreau–Yasuda',C[5]),fn(()=>p.muinf,-2,3,'Newtonian µ∞',C[0],2)]})},
 reynolds:{title:'Reynolds number and flow regime',params:[P('rho','Density ρ',500,2000,10,1060,'kg/m³'),P('V','Velocity',0.001,5,0.001,0.3,'m/s'),P('D','Diameter',0.01,50,0.01,25,'mm'),P('mu','Viscosity',0.5,10,0.1,3.5,'mPa·s')],
  out:p=>{const Re=p.rho*p.V*p.D/1000/(p.mu/1000);return[['Re',f3(Re,1)],['Regime',Re<2000?'Laminar':Re<4000?'Transitional':'Turbulent'],['Entrance length (laminar) ≈ 0.06 Re D',f3(0.06*Re*p.D/1000,3)+' m']]},
  plot:p=>({x:'velocity (m/s)',y:'Re',series:[fn(V=>p.rho*V*p.D/1000/(p.mu/1000),0,5,'Re',C[0]),fn(()=>2000,0,5,'Re = 2000',C[1],2)]})},
 womersley:{title:'Womersley number and pulsatile flow',params:[P('R','Radius',0.5,15,0.1,12.5,'mm'),P('f','Heart rate',0.5,3,0.05,1.2,'Hz'),P('nu','Kinematic viscosity',1,6,0.1,3.3,'mm²/s')],
  out:p=>{const a=p.R*1e-3*Math.sqrt(2*Math.PI*p.f/(p.nu*1e-6));return[['Womersley α = R√(ω/ν)',f3(a,2)],['Profile character',a<1?'quasi-steady parabolic':a<3?'intermediate':'blunt, inertia-dominated']]},
  plot:p=>{const a=p.R*1e-3*Math.sqrt(2*Math.PI*p.f/(p.nu*1e-6));const prof=(r,ph)=>{const k=Math.max(1,a);return Math.cos(ph)*(1-Math.exp(-k*(1-Math.abs(r))))-Math.cos(ph-Math.min(Math.PI/2,a/4))*0*r};return{x:'r / R',y:'u (normalised)',xr:[-1,1],yr:[-1.1,1.1],series:[0,1,2,3].map(i=>fn(r=>a<1?(1-r*r)*Math.cos(i*Math.PI/4):prof(r,i*Math.PI/4),-1,1,'phase '+i*45+'°',C[i],200))}}},
 windkessel:{title:'Two-element Windkessel model',params:[P('R','Peripheral resistance R',0.5,2,0.01,1,'mmHg·s/mL'),P('Cc','Compliance C',0.5,3,0.01,1.5,'mL/mmHg'),P('HR','Heart rate',40,150,1,72,'bpm'),P('SV','Stroke volume',30,120,1,70,'mL')],
  out:p=>[['Time constant RC',f3(p.R*p.Cc,2)+' s'],['Mean pressure ≈ R·CO',f3(p.R*p.SV*p.HR/60,1)+' mmHg'],['Cardiac output',f3(p.SV*p.HR/1000,2)+' L/min']],
  plot:p=>{const T=60/p.HR,ts=0.35*T,Qm=p.SV/ts*Math.PI/2;let P0=p.R*p.SV/T,pts=[],h=0.002;for(let t=0;t<4*T;t+=h){const tm=t%T,Q=tm<ts?Qm*Math.sin(Math.PI*tm/ts):0;P0+=h*(Q-P0/p.R)/p.Cc;pts.push([t,P0])}return{x:'t (s)',y:'P (mmHg)',series:[{name:'aortic pressure',color:C[5],points:pts}]}}},
 laplaceLaw:{title:'Law of Laplace: wall stress and surface tension',params:[S('geo','Geometry',['Cylinder (vessel)','Sphere (ventricle / cell)']),P('P','Pressure',1,300,1,100,'mmHg'),P('r','Radius',0.1,50,0.1,12,'mm'),P('h','Wall thickness',0.05,15,0.05,1.5,'mm')],
  out:p=>{const Pa=p.P*133.322,s=p.geo.startsWith('Cyl')?Pa*p.r/p.h:Pa*p.r/(2*p.h);return[['Wall stress σ',f3(s/1000,2)+' kPa'],['Tension per length T',f3(Pa*p.r/1000*(p.geo.startsWith('Cyl')?1:0.5),3)+' N/m'],['Effect','larger radius or thinner wall → higher stress']]},
  plot:p=>({x:'radius (mm)',y:'σ (kPa)',series:[fn(r=>p.P*133.322*r/p.h/1000*(p.geo.startsWith('Cyl')?1:0.5),0.1,50,'σ(r)',C[5]),{name:'selected',color:C[1],dots:true,points:[[p.r,p.P*133.322*p.r/p.h/1000*(p.geo.startsWith('Cyl')?1:0.5)]]}]})},
 hyperelastic:{title:'Nonlinear tissue elasticity: model comparison (uniaxial)',params:[P('mu','Shear modulus µ',1,200,1,20,'kPa'),P('c2','Mooney–Rivlin C₂ / C₁',0,1,0.01,0.2),P('b','Fung exponent b',0.1,20,0.1,5),P('lam','Stretch λ',1,2,0.01,1.3)],
  s:p=>({lin:l=>3*p.mu*(l-1),nh:l=>p.mu*(l*l-1/l),mr:l=>p.mu/(1+p.c2)*(l*l-1/l)*(1+p.c2/l),fung:l=>p.mu*(Math.exp(p.b*(l*l-1)/2)-1)/p.b*3}),
  out:p=>{const s=specs.hyperelastic.s(p);return[['Linear (E = 3µ)',f3(s.lin(p.lam),2)+' kPa'],['Neo-Hookean',f3(s.nh(p.lam),2)+' kPa'],['Mooney–Rivlin',f3(s.mr(p.lam),2)+' kPa'],['Fung exponential',f3(s.fung(p.lam),2)+' kPa'],['Green strain E = (λ²−1)/2',f3((p.lam**2-1)/2,4)]]},
  plot:p=>{const s=specs.hyperelastic.s(p);return{x:'stretch λ',y:'Cauchy stress (kPa)',series:[fn(s.lin,1,2,'linear',C[4]),fn(s.nh,1,2,'neo-Hookean',C[0]),fn(s.mr,1,2,'Mooney–Rivlin',C[3]),fn(s.fung,1,2,'Fung',C[5])]}}},
 strainMeasures:{title:'Strain measures and finite deformation',params:[P('lam','Stretch λ',0.3,3,0.01,1.5)],out:p=>[['Engineering ε = λ − 1',f3(p.lam-1,4)],['Green–Lagrange (λ² − 1)/2',f3((p.lam**2-1)/2,4)],['Almansi (1 − λ⁻²)/2',f3((1-p.lam**-2)/2,4)],['Logarithmic ln λ',f3(Math.log(p.lam),4)],['Incompressible lateral stretch 1/√λ',f3(1/Math.sqrt(p.lam),4)]],
  plot:p=>({x:'λ',y:'strain',series:[fn(l=>l-1,0.3,3,'engineering',C[0]),fn(l=>(l*l-1)/2,0.3,3,'Green',C[1]),fn(l=>(1-1/(l*l))/2,0.3,3,'Almansi',C[2]),fn(Math.log,0.3,3,'logarithmic',C[3])]})},
 viscoelastic:{title:'Viscoelastic creep and stress relaxation',params:[S('model','Model',['Standard linear solid','Maxwell','Kelvin–Voigt']),P('E1','Spring E₁',1,100,1,10,'kPa'),P('E2','Spring E₂',1,100,1,20,'kPa'),P('eta','Dashpot η',1,500,1,50,'kPa·s'),S('test','Test',['Stress relaxation','Creep'])],
  f:p=>{const {E1,E2,eta}=p;if(p.model==='Maxwell')return p.test==='Creep'?t=>1/E1+t/eta:t=>E1*Math.exp(-E1*t/eta);if(p.model==='Kelvin–Voigt')return p.test==='Creep'?t=>(1-Math.exp(-E1*t/eta))/E1:t=>E1;return p.test==='Creep'?t=>1/E1-(E2/(E1*(E1+E2)))*Math.exp(-E1*E2*t/(eta*(E1+E2))):t=>E1+E2*Math.exp(-E2*t/eta)},
  out:p=>[['Relaxation time',p.model==='Maxwell'?f3(p.eta/p.E1,2)+' s':p.model==='Kelvin–Voigt'?f3(p.eta/p.E1,2)+' s (retardation)':f3(p.eta/p.E2,2)+' s'],['Behaviour',p.test==='Creep'?'strain under constant stress (per unit stress)':'stress under constant strain (per unit strain)']],
  plot:p=>({x:'t (s)',y:p.test==='Creep'?'J(t) (1/kPa)':'G(t) (kPa)',series:[fn(specs.viscoelastic.f(p),0,5*p.eta/Math.min(p.E1,p.E2),p.model,C[0],300)]})},
 oscRheology:{title:'Oscillatory rheology (storage and loss moduli)',params:[P('G','Elastic modulus G',1,100,1,10,'kPa'),P('eta','Viscosity η',0.1,50,0.1,5,'kPa·s'),P('w','Frequency ω',0.01,100,0.01,1,'rad/s')],
  out:p=>{const t=p.eta/p.G,x=p.w*t,Gs=p.G*x*x/(1+x*x),Gl=p.G*x/(1+x*x);return[["G′ (Maxwell)",f3(Gs,3)+' kPa'],["G″ (Maxwell)",f3(Gl,3)+' kPa'],['Loss tangent tan δ',f3(Gl/Gs,3)],['Phase lag δ',f3(Math.atan2(Gl,Gs)*180/Math.PI,1)+'°']]},
  plot:p=>{const t=p.eta/p.G;return{x:'log₁₀ ω',y:'modulus (kPa)',series:[fn(lg=>{const x=10**lg*t;return p.G*x*x/(1+x*x)},-2,2,"G′",C[0]),fn(lg=>{const x=10**lg*t;return p.G*x/(1+x*x)},-2,2,"G″",C[2])]}}},
 hill:{title:'Hill-type muscle: force–length and force–velocity',params:[P('l','Fibre length l / l₀',0.4,1.8,0.01,1),P('v','Shortening velocity v / v_max',-0.5,1,0.01,0.2),P('a','Activation',0,1,0.01,1)],
  fl:l=>Math.exp(-(((l-1)/0.45)**2)),fv:v=>v>=0?(1-v)/(1+4*v):1.8-0.8*(1+v)/(1-7.56*v),
  out:p=>{const F=p.a*specs.hill.fl(p.l)*specs.hill.fv(p.v)+(p.l>1?0.1*Math.expm1(5*(p.l-1))/Math.expm1(5):0);return[['Active F–L factor',f3(specs.hill.fl(p.l),3)],['F–V factor',f3(specs.hill.fv(p.v),3)],['Total force / F₀',f3(F,3)],['Power (normalised) F·v',f3(F*p.v,3)]]},
  plot:p=>({x:'normalised length or velocity',y:'F / F₀',xr:[-0.5,1.8],yr:[0,1.9],series:[fn(specs.hill.fl,0.4,1.8,'force–length',C[0]),fn(v=>specs.hill.fv(v),-0.5,1,'force–velocity',C[2]),fn(l=>l>1?0.1*Math.expm1(5*(l-1))/Math.expm1(5):0,0.4,1.8,'passive',C[4])]})},
 momentArm:{title:'Moments, moment arms and joint loading',params:[P('F','Muscle force F',10,3000,10,800,'N'),P('d','Moment arm d',0.005,0.1,0.001,0.04,'m'),P('theta','Joint angle',0,180,1,90,'°'),P('W','Load in hand W',0,200,1,50,'N'),P('Lw','Load distance',0.05,0.6,0.01,0.35,'m')],
  out:p=>{const M=p.F*p.d*Math.sin(p.theta*Math.PI/180),Mw=p.W*p.Lw*Math.sin(p.theta*Math.PI/180),Freq=p.W*p.Lw/p.d;return[['Muscle moment F·d·sinθ',f3(M,2)+' N·m'],['Load moment',f3(Mw,2)+' N·m'],['Muscle force needed for equilibrium',f3(Freq,1)+' N'],['Mechanical advantage d/L',f3(p.d/p.Lw,3)],['Joint reaction (approx.)',f3(Freq-p.W,1)+' N']]},
  plot:p=>({x:'joint angle (°)',y:'moment (N·m)',series:[fn(t=>p.F*p.d*Math.sin(t*Math.PI/180),0,180,'muscle',C[0]),fn(t=>p.W*p.Lw*Math.sin(t*Math.PI/180),0,180,'load',C[1])]})},
 pendulum:{title:'Pendulum models of walking (inverted pendulum, swing leg, Froude number)',params:[P('L','Leg length L',0.3,1.5,0.01,0.9,'m'),P('v','Walking speed v',0.1,6,0.05,1.3,'m/s'),P('g','Gravity g',1,25,0.01,9.81,'m/s²')],
  out:p=>{const Fr=p.v**2/(p.g*p.L);return[['Froude number v²/gL',f3(Fr,3)],['Walk–run transition (Fr ≈ 0.5) speed',f3(Math.sqrt(0.5*p.g*p.L),2)+' m/s'],['Maximum walking speed √(gL)',f3(Math.sqrt(p.g*p.L),2)+' m/s'],['Swing period 2π√(L/g) (simple)',f3(2*Math.PI*Math.sqrt(p.L/p.g),3)+' s'],['Gait prediction',Fr<0.5?'walking':Fr<1?'running preferred':'walking impossible (Fr > 1)']]},
  plot:p=>({x:'speed (m/s)',y:'Froude number',series:[fn(v=>v*v/(p.g*p.L),0,6,'Fr',C[0]),fn(()=>0.5,0,6,'walk–run ≈ 0.5',C[1],2),fn(()=>1,0,6,'Fr = 1',C[5],2)],yr:[0,3]})},
 springMass:{title:'Spring–mass model of running / hopping (ground reaction force)',params:[P('m','Body mass',20,120,1,70,'kg'),P('k','Leg stiffness',5,60,0.5,20,'kN/m'),P('v','Vertical landing speed',0.1,3,0.05,1,'m/s')],
  out:p=>{const k=p.k*1000,w=Math.sqrt(k/p.m),tc=Math.PI/w,Fp=p.m*9.81+p.m*p.v*w;return[['Contact time π√(m/k)',f3(tc*1000,1)+' ms'],['Peak GRF (≈)',f3(Fp,0)+' N = '+f3(Fp/(p.m*9.81),2)+' BW'],['Max compression',f3(p.v/w*100,2)+' cm']]},
  plot:p=>{const k=p.k*1000,w=Math.sqrt(k/p.m),tc=Math.PI/w,Fp=p.m*p.v*w;return{x:'t (ms)',y:'GRF (BW)',series:[fn(t=>(p.m*9.81+Fp*Math.sin(w*t/1000))/(p.m*9.81),0,tc*1000,'running (half-sine)',C[0]),fn(t=>1+0.2*Math.sin(Math.PI*t/(tc*1000))-0.25*Math.sin(2*Math.PI*t/(tc*1000))**2,0,tc*1000,'walking-like (double hump, schematic)',C[1])]}}},
 projectile:{title:'Airborne point-mass trajectory (jumping)',params:[P('v','Take-off speed',0.5,12,0.1,3,'m/s'),P('a','Take-off angle',5,90,1,45,'°'),P('g','g',1,25,0.01,9.81,'m/s²')],
  velocity:p=>{const r=p.a*Math.PI/180;return [p.a===90?0:p.v*Math.cos(r),p.v*Math.sin(r)]},
  out:p=>{const [vx,vy]=specs.projectile.velocity(p),T=2*vy/p.g;return[['Flight time',f3(T,3)+' s'],['Peak height v_y²/2g',f3(vy*vy/(2*p.g),3)+' m'],['Range',f3(vx*T,3)+' m']]},
  plot:p=>{const [vx,vy]=specs.projectile.velocity(p),T=2*vy/p.g;return{x:'x (m)',y:'y (m)',series:[{name:'centre of mass',color:C[0],points:range(0,T,100).map(t=>[vx*t,vy*t-0.5*p.g*t*t])}]}}},
 gait:{title:'Gait cycle parameters',params:[P('cad','Cadence',40,200,1,110,'steps/min'),P('sl','Step length',0.2,2,0.01,0.7,'m'),P('stance','Stance phase',30,70,1,60,'% of cycle')],
  out:p=>{const T=120/p.cad;return[['Walking speed',f3(p.sl*p.cad/60,3)+' m/s'],['Stride length',f3(2*p.sl,2)+' m'],['Gait cycle time',f3(T,3)+' s'],['Double support',p.stance>50?f3(2*(p.stance-50),0)+' % of cycle':'none (flight phase → running)']]},
  plot:p=>({x:'% gait cycle',y:'',xr:[0,100],yr:[0,2.5],series:[{name:'right stance',color:C[0],points:[[0,1.5],[p.stance,1.5]]},{name:'right swing',color:C[0]+'55',points:[[p.stance,1.5],[100,1.5]]},{name:'left stance',color:C[2],points:[[50,0.8],[Math.min(100,50+p.stance),0.8]]},{name:'',color:C[2],points:[[0,0.8],[Math.max(0,p.stance-50),0.8]]}]})},
 com:{title:'Multibody centre of mass',params:[P('m1','Segment 1 mass',0,50,0.5,40,'kg'),P('x1','Segment 1 position',-1,1,0.01,0),P('m2','Segment 2 mass',0,50,0.5,10,'kg'),P('x2','Segment 2 position',-1,1,0.01,0.5),P('m3','Segment 3 mass',0,50,0.5,5,'kg'),P('x3','Segment 3 position',-1,1,0.01,-0.4)],
  out:p=>{const M=p.m1+p.m2+p.m3||1;return[['Total mass',f3(M,1)+' kg'],['x_COM = Σmx/Σm',f3((p.m1*p.x1+p.m2*p.x2+p.m3*p.x3)/M,4)+' m']]},
  plot:p=>{const M=p.m1+p.m2+p.m3||1;return{x:'x (m)',y:'mass (kg)',xr:[-1.1,1.1],series:[bars([[p.x1,p.m1]],'1',C[0]),bars([[p.x2,p.m2]],'2',C[2]),bars([[p.x3,p.m3]],'3',C[3]),{name:'COM',color:C[1],dots:true,points:[[(p.m1*p.x1+p.m2*p.x2+p.m3*p.x3)/M,0]]}]}}},
 inverseDynamics:{title:'Inverse dynamics of a rotating link',params:[P('m','Segment mass',0.5,20,0.1,3,'kg'),P('L','Length',0.1,1,0.01,0.4,'m'),P('theta','Angle from horizontal',-90,90,1,30,'°'),P('alpha','Angular acceleration',-50,50,0.5,10,'rad/s²')],
  out:p=>{const d=p.L/2,I=p.m*p.L**2/3,Mg=p.m*9.81*d*Math.cos(p.theta*Math.PI/180);return[['Moment of inertia about joint mL²/3',f3(I,4)+' kg·m²'],['Inertial term Iα',f3(I*p.alpha,3)+' N·m'],['Gravity moment',f3(Mg,3)+' N·m'],['Joint moment M = Iα + mgd cosθ',f3(I*p.alpha+Mg,3)+' N·m']]},
  plot:p=>{const I=p.m*p.L**2/3;return{x:'angle (°)',y:'joint moment (N·m)',series:[fn(t=>I*p.alpha+p.m*9.81*p.L/2*Math.cos(t*Math.PI/180),-90,90,'M(θ)',C[0])]}}},
 segmentInertia:{title:'Segment inertia (radius of gyration)',params:[P('m','Segment mass',0.5,30,0.1,5,'kg'),P('L','Segment length',0.1,1,0.01,0.45,'m'),P('k','Radius of gyration k/L (about COM)',0.1,0.6,0.005,0.3)],
  out:p=>{const Ic=p.m*(p.k*p.L)**2;return[['I_COM = m(kL)²',f3(Ic,4)+' kg·m²'],['I about proximal joint (COM at 0.43L)',f3(Ic+p.m*(0.43*p.L)**2,4)+' kg·m²']]},
  plot:p=>({x:'k/L',y:'I_COM (kg·m²)',series:[fn(k=>p.m*(k*p.L)**2,0.1,0.6,'I(k)',C[0])]})},
 cop:{title:'Force plate: centre of pressure',params:[P('Fz','Vertical force F_z',50,3000,10,700,'N'),P('Mx','Moment M_x',-200,200,1,20,'N·m'),P('My','Moment M_y',-200,200,1,-35,'N·m')],
  out:p=>[['COP x = −M_y/F_z',f3(-p.My/p.Fz*100,2)+' cm'],['COP y = M_x/F_z',f3(p.Mx/p.Fz*100,2)+' cm']],
  plot:p=>({x:'x (cm)',y:'y (cm)',xr:[-25,25],yr:[-30,30],series:[{name:'plate',color:'#64748B',points:[[-20,-25],[20,-25],[20,25],[-20,25],[-20,-25]]},{name:'COP',color:C[1],dots:true,points:[[-p.My/p.Fz*100,p.Mx/p.Fz*100]]}]})},
 sampling:{title:'Sampling and aliasing',params:[P('f','Signal frequency',0.5,50,0.1,7,'Hz'),P('fs','Sampling rate',2,100,0.5,10,'Hz')],
  out:p=>{const k=Math.round(p.f/p.fs),fa=Math.abs(p.f-k*p.fs);return[['Nyquist frequency',f3(p.fs/2,2)+' Hz'],['Apparent (aliased) frequency',f3(fa,3)+' Hz'],['Aliasing?',p.f>p.fs/2?'Yes':'No']]},
  plot:p=>{const k=Math.round(p.f/p.fs),fa=p.f-k*p.fs;return{x:'t (s)',y:'',yr:[-1.3,1.3],series:[fn(t=>Math.sin(2*Math.PI*p.f*t),0,1,'true signal',C[0],800),fn(t=>Math.sin(2*Math.PI*fa*t),0,1,'alias',C[2],300),{name:'samples',color:C[1],dots:true,points:Array.from({length:Math.floor(p.fs)+1},(_,i)=>{const t=i/p.fs;return[t,Math.sin(2*Math.PI*p.f*t)]})}]}}},
 lowpass:{title:'Low-pass filter response',params:[P('fc','Cut-off frequency f_c',0.5,100,0.5,6,'Hz'),P('n','Filter order (Butterworth)',1,8,1,2),P('f','Signal frequency',0.1,200,0.1,10,'Hz'),P('R','R (for RC)',100,100000,100,10000,'Ω'),P('Cn','C (for RC)',1,10000,1,100,'nF')],
  out:p=>{const g=1/Math.sqrt(1+(p.f/p.fc)**(2*p.n));return[['Gain at f',f3(g,4)],['Attenuation',f3(20*Math.log10(g),2)+' dB'],['RC cut-off 1/(2πRC)',f3(1/(2*Math.PI*p.R*p.Cn*1e-9),2)+' Hz'],['Roll-off',20*p.n+' dB/decade']]},
  plot:p=>({x:'log₁₀ f (Hz)',y:'gain (dB)',series:[fn(lg=>20*Math.log10(1/Math.sqrt(1+(10**lg/p.fc)**(2*p.n))),-1,2.5,'|H(f)|',C[0]),fn(()=>-3,-1,2.5,'−3 dB',C[1],2)]})},
 emg:{title:'EMG processing: rectification and envelope',params:[P('w','Moving-average window',5,200,1,50,'ms'),P('a','Burst amplitude',0.2,2,0.05,1),P('seed','Seed',1,20,1,2)],
  out:p=>[['Window',p.w+' ms'],['Processing','raw → full-wave rectified → moving-average envelope']],
  plot:p=>{const r=rng(p.seed),N=1000,raw=[];for(let i=0;i<N;i++){const t=i/1000,env=0.08+p.a*Math.exp(-(((t-0.5)/0.12)**2));raw.push(env*gauss(r))}const w=Math.max(1,Math.round(p.w)),env=[];let s=0;for(let i=0;i<N;i++){s+=Math.abs(raw[i]);if(i>=w)s-=Math.abs(raw[i-w]);env.push([i/1000,s/Math.min(i+1,w)])}return{x:'t (s)',y:'mV',series:[{name:'raw',color:C[4]+'88',points:raw.map((v,i)=>[i/1000,v])},{name:'envelope',color:C[1],points:env}]}}},
 convergence:{title:'Numerical convergence of a finite-difference derivative',params:[P('x','Evaluation point x',0,3,0.05,1),S('scheme','Scheme',['Forward difference','Central difference'])],
  out:p=>[['Expected order',p.scheme==='Central difference'?'O(h²)':'O(h)'],['Exact derivative of sin x',f3(Math.cos(p.x),6)]],
  plot:p=>({x:'log₁₀ h',y:'log₁₀ |error|',series:[{name:'error',color:C[0],dots:true,points:range(-6,0,24).map(lg=>{const h=10**lg,d=p.scheme==='Central difference'?(Math.sin(p.x+h)-Math.sin(p.x-h))/(2*h):(Math.sin(p.x+h)-Math.sin(p.x))/h;return[lg,Math.log10(Math.abs(d-Math.cos(p.x))+1e-17)]})}]})},
 regression:{title:'Least-squares calibration line and residuals',params:[P('m','True slope',0.1,5,0.05,2),P('c','True offset',-5,5,0.1,1),P('noise','Noise SD',0,3,0.05,0.5),P('n','Points',4,40,1,12),P('seed','Seed',1,40,1,4)],
  out:p=>{const r=rng(p.seed);let sx=0,sy=0,sxx=0,sxy=0,syy=0;const pts=[];for(let i=0;i<p.n;i++){const x=10*i/(p.n-1),y=p.m*x+p.c+p.noise*gauss(r);pts.push([x,y]);sx+=x;sy+=y;sxx+=x*x;sxy+=x*y;syy+=y*y}const n=p.n,b=(n*sxy-sx*sy)/(n*sxx-sx*sx),a=(sy-b*sx)/n,r2=(n*sxy-sx*sy)**2/((n*sxx-sx*sx)*(n*syy-sy*sy));return[['Fitted slope (sensitivity)',f3(b,4)],['Fitted intercept',f3(a,4)],['R²',f3(r2,5)]]},
  plot:p=>{const r=rng(p.seed);let sx=0,sy=0,sxx=0,sxy=0;const pts=[];for(let i=0;i<p.n;i++){const x=10*i/(p.n-1),y=p.m*x+p.c+p.noise*gauss(r);pts.push([x,y]);sx+=x;sy+=y;sxx+=x*x;sxy+=x*y}const n=p.n,b=(n*sxy-sx*sy)/(n*sxx-sx*sx),a=(sy-b*sx)/n;return{x:'input',y:'output',series:[{name:'readings',color:C[0],dots:true,points:pts},fn(x=>a+b*x,0,10,'least-squares fit',C[1],2)]}}},
 accuracy:{title:'Accuracy (bias) versus precision (scatter)',params:[P('bias','Systematic error (bias)',0,3,0.05,1),P('sd','Random scatter (SD)',0.05,2,0.05,0.4),P('n','Readings',5,200,1,30),P('seed','Seed',1,40,1,9)],
  out:p=>p.bias<0.5&&p.sd<0.5?[['Verdict','accurate and precise']]:p.bias<0.5?[['Verdict','accurate but imprecise']]:p.sd<0.5?[['Verdict','precise but inaccurate (biased)']]:[['Verdict','neither accurate nor precise']],
  plot:p=>{const r=rng(p.seed),pts=[];for(let i=0;i<p.n;i++)pts.push([p.bias+p.sd*gauss(r),p.bias*0.6+p.sd*gauss(r)]);return{x:'',y:'',xr:[-4,4],yr:[-4,4],series:[1,2,3].map((k,i)=>({name:i?'':'target',color:'#64748B',points:range(0,2*Math.PI,60).map(t=>[k*Math.cos(t),k*Math.sin(t)])})).concat([{name:'readings',color:C[1],dots:true,points:pts}])}}},
 uncertainty:{title:'Propagation of uncertainty (root-sum-square)',params:[P('x','Measured x',0.1,100,0.1,10),P('ux','Uncertainty u_x',0,10,0.01,0.2),P('y','Measured y',0.1,100,0.1,5),P('uy','Uncertainty u_y',0,10,0.01,0.1),S('f','Result R',['R = x·y','R = x/y','R = x + y','R = x²·y'])],
  out:p=>{const v={'R = x·y':[p.x*p.y,p.y,p.x],'R = x/y':[p.x/p.y,1/p.y,-p.x/p.y**2],'R = x + y':[p.x+p.y,1,1],'R = x²·y':[p.x*p.x*p.y,2*p.x*p.y,p.x*p.x]}[p.f];const cx=v[1]*p.ux,cy=v[2]*p.uy,u=Math.hypot(cx,cy);return[['Result R',f3(v[0],4)],['Contribution from x',f3(Math.abs(cx),4)],['Contribution from y',f3(Math.abs(cy),4)],['Combined u_R',f3(u,4)+' ('+f3(100*u/Math.abs(v[0]),2)+' %)'],['Dominant source',Math.abs(cx)>Math.abs(cy)?'x':'y']]},
  plot:p=>{const v={'R = x·y':[p.y,p.x],'R = x/y':[1/p.y,-p.x/p.y**2],'R = x + y':[1,1],'R = x²·y':[2*p.x*p.y,p.x*p.x]}[p.f];return{x:'',y:'squared contribution',xr:[-0.5,2.5],series:[bars([[0,(v[0]*p.ux)**2]],'x',C[0]),bars([[1,(v[1]*p.uy)**2]],'y',C[2]),bars([[2,(v[0]*p.ux)**2+(v[1]*p.uy)**2]],'u_R²',C[1])]}}},
 divider:{title:'Potentiometer / voltage divider with loading',params:[P('V','Excitation',1,24,0.1,10,'V'),P('x','Wiper position x/L',0,1,0.01,0.5),P('Rp','Potentiometer R_p',100,100000,100,10000,'Ω'),P('Rm','Meter R_m',1000,10000000,1000,100000,'Ω')],
  out:p=>{const x=p.x,ideal=p.V*x,load=p.V*x/(1+x*(1-x)*p.Rp/p.Rm);return[['Ideal output V·x',f3(ideal,4)+' V'],['Loaded output',f3(load,4)+' V'],['Loading error',f3(load-ideal,4)+' V']]},
  plot:p=>({x:'x / L',y:'V_out (V)',series:[fn(x=>p.V*x,0,1,'ideal',C[0]),fn(x=>p.V*x/(1+x*(1-x)*p.Rp/p.Rm),0,1,'loaded',C[2])]})},
 bridge:{title:'Strain gauge in a Wheatstone bridge',params:[P('GF','Gauge factor',1,5,0.01,2.1),P('eps','Strain (µε)',-3000,3000,10,500),P('R','Gauge resistance',60,1000,1,120,'Ω'),P('V','Bridge excitation',1,15,0.1,5,'V'),S('cfg','Configuration',['Quarter bridge','Half bridge','Full bridge'])],
  out:p=>{const e=p.eps*1e-6,dR=p.GF*e*p.R,k={'Quarter bridge':0.25,'Half bridge':0.5,'Full bridge':1}[p.cfg];return[['ΔR = GF·ε·R',f3(dR,5)+' Ω'],['ΔR/R',f3(p.GF*e,6)],['Bridge output ≈ k·V·GF·ε',f3(k*p.V*p.GF*e*1000,4)+' mV']]},
  plot:p=>{const k={'Quarter bridge':0.25,'Half bridge':0.5,'Full bridge':1}[p.cfg];return{x:'strain (µε)',y:'output (mV)',series:[fn(s=>k*p.V*p.GF*s*1e-3,-3000,3000,p.cfg,C[0])]}}},
 capacitive:{title:'Capacitive displacement sensor',params:[P('er','Relative permittivity',1,10,0.1,1),P('A','Plate area',1,1000,1,100,'mm²'),P('d','Gap d',0.01,5,0.01,0.5,'mm')],
  out:p=>{const C1=8.854e-12*p.er*p.A*1e-6/(p.d*1e-3);return[['Capacitance εA/d',f3(C1*1e12,4)+' pF'],['Sensitivity dC/dd = −εA/d²',f3(-C1/(p.d*1e-3)*1e12/1000,4)+' pF/mm']]},
  plot:p=>({x:'gap d (mm)',y:'C (pF)',series:[fn(d=>8.854e-12*p.er*p.A*1e-6/(d*1e-3)*1e12,0.05,5,'C(d) — hyperbolic',C[0]),{name:'operating point',color:C[1],dots:true,points:[[p.d,8.854e-12*p.er*p.A*1e-6/(p.d*1e-3)*1e12]]}]})},
 opamp:{title:'Operational amplifier gain',params:[S('cfg','Configuration',['Inverting','Non-inverting','Differential']),P('Rf','Feedback R_f',1,1000,1,100,'kΩ'),P('Ri','Input R_i',1,1000,1,10,'kΩ'),P('Vin','Input',-5,5,0.01,0.2,'V'),P('Vs','Supply rail',3,18,0.5,15,'V')],
  out:p=>{const G=p.cfg==='Inverting'?-p.Rf/p.Ri:p.cfg==='Non-inverting'?1+p.Rf/p.Ri:p.Rf/p.Ri,Vo=G*p.Vin;return[['Closed-loop gain',f3(G,3)],['Gain (dB)',f3(20*Math.log10(Math.abs(G)),2)+' dB'],['Output',Math.abs(Vo)>p.Vs?'saturated at '+f3(Math.sign(Vo)*p.Vs,1)+' V':f3(Vo,3)+' V']]},
  plot:p=>{const G=p.cfg==='Inverting'?-p.Rf/p.Ri:p.cfg==='Non-inverting'?1+p.Rf/p.Ri:p.Rf/p.Ri;return{x:'input (V)',y:'output (V)',series:[fn(v=>Math.max(-p.Vs,Math.min(p.Vs,G*v)),-5,5,'transfer characteristic',C[0],400)]}}},
 adc:{title:'ADC / DAC resolution and quantisation',params:[P('n','Bits',1,16,1,4),P('Vr','Full-scale range',0.5,10,0.1,5,'V'),P('Vin','Input voltage',0,10,0.001,2.3,'V')],
  out:p=>{const q=p.Vr/2**p.n,code=Math.min(2**p.n-1,Math.floor(Math.min(p.Vin,p.Vr)/q));return[['Resolution (LSB) = FSR/2ⁿ',f3(q*1000,4)+' mV'],['Output code',code+' (binary '+code.toString(2).padStart(p.n,'0')+')'],['Reconstructed value',f3(code*q,4)+' V'],['Max quantisation error ±½ LSB',f3(q*500,4)+' mV'],['Dynamic range ≈ 6.02n dB',f3(6.02*p.n,1)+' dB']]},
  plot:p=>{const q=p.Vr/2**p.n,pts=[];for(let k=0;k<2**Math.min(p.n,10);k++){pts.push([k*q,k*q],[(k+1)*q,k*q])}return{x:'input (V)',y:'quantised (V)',series:[{name:'staircase',color:C[0],points:pts},fn(v=>v,0,p.Vr,'ideal',C[1],2)]}}},
 decibel:{title:'Binary and decibel conversion',params:[P('r','Ratio (power or amplitude)',0.001,1000,0.001,10),S('kind','Quantity',['Amplitude (20 log)','Power (10 log)']),P('dec','Decimal number',0,1023,1,37)],
  out:p=>[['Decibels',f3((p.kind.startsWith('Amp')?20:10)*Math.log10(p.r),3)+' dB'],['Binary',Math.round(p.dec).toString(2)],['Hexadecimal',Math.round(p.dec).toString(16).toUpperCase()]],
  plot:p=>({x:'log₁₀ ratio',y:'dB',series:[fn(lg=>20*lg,-3,3,'amplitude',C[0]),fn(lg=>10*lg,-3,3,'power',C[2])]})},
 transmitter:{title:'4–20 mA transmitter scaling',params:[P('lo','Range minimum',-100,100,1,0),P('hi','Range maximum',1,1000,1,100),P('x','Measured value',-100,1000,0.5,40)],
  out:p=>{if(p.hi<=p.lo)return[['Invalid range','Upper limit must exceed lower limit.']];const I=4+16*(p.x-p.lo)/(p.hi-p.lo);return[['Loop current',f3(I,3)+' mA'],['Status',I<3.8?'below range / fault':I>20.5?'over range':'normal'],['Live zero','4 mA distinguishes zero from a broken loop']]},
  plot:p=>p.hi<=p.lo?null:({x:'measured value',y:'current (mA)',series:[fn(x=>4+16*(x-p.lo)/(p.hi-p.lo),p.lo,p.hi,'I(x)',C[0]),{name:'reading',color:C[1],dots:true,points:[[p.x,4+16*(p.x-p.lo)/(p.hi-p.lo)]]}]})},
 manometer:{title:'Manometer and pressure conversion',params:[P('rhom','Manometer fluid density',500,14000,10,13600,'kg/m³'),P('rho','Process fluid density',0,1500,1,1000,'kg/m³'),P('h','Reading h',0,1000,1,100,'mm'),P('patm','Atmospheric pressure',80,110,0.1,101.3,'kPa')],
  out:p=>{const dp=(p.rhom-p.rho)*9.81*p.h/1000;return[['ΔP = (ρ_m − ρ)gh',f3(dp,1)+' Pa = '+f3(dp/1000,3)+' kPa'],['Gauge → absolute',f3(p.patm+dp/1000,3)+' kPa(abs)'],['In mmHg',f3(dp/133.322,2)],['In bar',f3(dp/1e5,5)]]},
  plot:p=>({x:'reading h (mm)',y:'ΔP (kPa)',series:[fn(h=>(p.rhom-p.rho)*9.81*h/1e6,0,1000,'ΔP(h)',C[0])]})},
 hydrostatic:{title:'Hydrostatic pressure in the body',params:[P('h','Height difference from heart',-60,140,1,120,'cm'),P('rho','Blood density',1000,1100,1,1060,'kg/m³'),P('Ph','Mean pressure at heart',50,150,1,100,'mmHg')],
  out:p=>{const dp=p.rho*9.81*p.h/100/133.322;return[['ρgh',f3(dp,2)+' mmHg'],['Pressure at location (below heart = +h)',f3(p.Ph+dp,1)+' mmHg']]},
  plot:p=>({x:'distance below heart (cm)',y:'pressure (mmHg)',series:[fn(h=>p.Ph+p.rho*9.81*h/100/133.322,-60,140,'P(h)',C[5])]})},
 starling:{title:'Starling fluid exchange',params:[P('Pc','Capillary pressure P_c',5,50,0.5,30,'mmHg'),P('Pi','Interstitial pressure P_i',-5,10,0.5,-3,'mmHg'),P('pc','Plasma oncotic π_c',10,35,0.5,25,'mmHg'),P('pi','Interstitial oncotic π_i',0,15,0.5,8,'mmHg'),P('s','Reflection coefficient σ',0,1,0.01,0.9)],
  out:p=>{const N=(p.Pc-p.Pi)-p.s*(p.pc-p.pi);return[['Net driving pressure',f3(N,2)+' mmHg'],['Direction',N>0?'filtration (out of capillary)':'absorption (into capillary)']]},
  plot:p=>({x:'capillary length (arterial → venous)',y:'net pressure (mmHg)',xr:[0,1],series:[fn(x=>(p.Pc*(1-0.55*x)-p.Pi)-p.s*(p.pc-p.pi),0,1,'net pressure',C[0]),fn(()=>0,0,1,'',C[4],2)]})},
 pwv:{title:'Pulse-wave velocity (Moens–Korteweg) and reflection',params:[P('E','Wall modulus E',0.1,5,0.05,0.5,'MPa'),P('h','Wall thickness',0.1,3,0.05,1,'mm'),P('R','Radius',1,20,0.5,10,'mm'),P('rho','Blood density',1000,1100,1,1060,'kg/m³'),P('Z','Load/characteristic impedance ratio',0.1,10,0.05,2)],
  out:p=>{const c=Math.sqrt(p.E*1e6*p.h/(2*p.rho*p.R));return[['Wave speed c = √(Eh/2ρR)',f3(c,2)+' m/s'],['Reflection coefficient (Z_L − Z₀)/(Z_L + Z₀)',f3((p.Z-1)/(p.Z+1),3)],['Transit time over 0.5 m',f3(0.5/c*1000,1)+' ms']]},
  plot:p=>({x:'E (MPa)',y:'c (m/s)',series:[fn(E=>Math.sqrt(E*1e6*p.h/(2*p.rho*p.R)),0.1,5,'c(E)',C[0])]})},
 murray:{title:'Optimal vascular branching (Murray’s law)',params:[P('r0','Parent radius',0.5,15,0.1,5,'mm'),P('f','Flow fraction to branch 1',0.05,0.95,0.01,0.5)],
  out:p=>{const r1=p.r0*Math.cbrt(p.f),r2=p.r0*Math.cbrt(1-p.f);return[['Branch 1 radius',f3(r1,3)+' mm'],['Branch 2 radius',f3(r2,3)+' mm'],['Check r₀³ = r₁³ + r₂³',f3(p.r0**3,3)+' = '+f3(r1**3+r2**3,3)],['Area ratio (r₁² + r₂²)/r₀²',f3((r1*r1+r2*r2)/(p.r0*p.r0),3)]]},
  plot:p=>({x:'flow fraction',y:'radius (mm)',xr:[0,1],series:[fn(f=>p.r0*Math.cbrt(f),0.01,0.99,'branch 1',C[0]),fn(f=>p.r0*Math.cbrt(1-f),0.01,0.99,'branch 2',C[2])]})},
 resistanceNet:{title:'Vascular resistance network (series and parallel)',params:[P('R1','R₁',0.01,5,0.01,1),P('R2','R₂',0.01,5,0.01,2),P('R3','R₃',0.01,5,0.01,2),P('dP','Pressure drop',1,150,1,90,'mmHg')],
  out:p=>{const Rp=1/(1/p.R2+1/p.R3),Rt=p.R1+Rp;return[['Parallel R₂‖R₃',f3(Rp,4)],['Total resistance',f3(Rt,4)],['Total flow',f3(p.dP/Rt,3)],['Flow split Q₂ : Q₃',f3(p.R3/(p.R2+p.R3),3)+' : '+f3(p.R2/(p.R2+p.R3),3)]]},
  plot:p=>({x:'R₃',y:'total resistance',series:[fn(r=>p.R1+1/(1/p.R2+1/r),0.01,5,'R_total(R₃)',C[0])]})},
 hertz:{title:'AFM indentation (Hertz contact)',params:[P('E','Young’s modulus E',0.1,100,0.1,5,'kPa'),P('nu','Poisson ratio',0,0.5,0.01,0.5),P('R','Tip radius',0.01,10,0.01,2.5,'µm'),P('d','Indentation depth',0,2,0.01,0.5,'µm')],
  out:p=>{const F=4/3*p.E*1e3/(1-p.nu**2)*Math.sqrt(p.R*1e-6)*(p.d*1e-6)**1.5;return[['Force F = (4/3)E/(1−ν²)√R δ^{3/2}',f3(F*1e9,4)+' nN'],['Contact radius √(Rδ)',f3(Math.sqrt(p.R*p.d),3)+' µm']]},
  plot:p=>({x:'δ (µm)',y:'F (nN)',series:[fn(d=>4/3*p.E*1e3/(1-p.nu**2)*Math.sqrt(p.R*1e-6)*(d*1e-6)**1.5*1e9,0,2,'Hertz',C[0]),fn(d=>4/3*p.E*1e3/(1-p.nu**2)*Math.sqrt(p.R*1e-6)*1e-6**0.5*(d*1e-6)*1e9,0,2,'linear spring (comparison)',C[4]+'99')]})},
 micropipette:{title:'Micropipette aspiration',params:[P('dP','Suction pressure ΔP',1,500,1,100,'Pa'),P('Rp','Pipette radius',0.5,5,0.1,2,'µm'),P('Rc','Cell radius',2,20,0.1,5,'µm'),P('E','Young’s modulus',0.1,10,0.1,1,'kPa')],
  out:p=>{const L=3*p.dP*p.Rp*2.1/(2*Math.PI*p.E*1e3);const Tc=p.dP/(2*(1/p.Rp-1/p.Rc))*1e-6;return[['Aspirated length (Theret, Φ≈2.1)',f3(L,3)+' µm'],['Cortical tension (liquid-drop model)',f3(Tc*1e3,4)+' mN/m']]},
  plot:p=>({x:'ΔP (Pa)',y:'L_p (µm)',series:[fn(dP=>3*dP*p.Rp*2.1/(2*Math.PI*p.E*1e3),0,500,'elastic half-space',C[0])]})},
 buckling:{title:'Euler buckling (microtubules, struts)',params:[P('EI','Flexural rigidity EI (×10⁻²⁴ N·m²)',1,100,1,26),P('L','Length L',0.5,20,0.1,5,'µm'),S('bc','End conditions',['Pinned–pinned','Fixed–free','Fixed–fixed'])],
  out:p=>{const K={'Pinned–pinned':1,'Fixed–free':2,'Fixed–fixed':0.5}[p.bc],P0=Math.PI**2*p.EI*1e-24/(K*p.L*1e-6)**2;return[['Critical load π²EI/(KL)²',f3(P0*1e12,4)+' pN'],['Persistence length EI/k_BT',f3(p.EI*1e-24/4.1e-21*1e3,1)+' mm']]},
  plot:p=>{const K={'Pinned–pinned':1,'Fixed–free':2,'Fixed–fixed':0.5}[p.bc];return{x:'L (µm)',y:'P_cr (pN)',series:[fn(L=>Math.PI**2*p.EI*1e-24/(K*L*1e-6)**2*1e12,0.5,20,'P_cr(L)',C[0])],yr:[0,Math.PI**2*p.EI*1e-24/(K*0.5*1e-6*2)**2*1e12]}}},
 tension:{title:'Surface tension, pressure and cell geometry',params:[P('g','Surface tension γ',0.01,5,0.01,1,'mN/m'),P('R','Radius R',1,100,0.5,10,'µm'),S('geo','Shape',['Sphere','Cylinder'])],
  out:p=>[['Laplace pressure',f3((p.geo==='Sphere'?2:1)*p.g*1e-3/(p.R*1e-6),2)+' Pa']],plot:p=>({x:'R (µm)',y:'ΔP (Pa)',series:[fn(R=>(p.geo==='Sphere'?2:1)*p.g*1e-3/(R*1e-6),1,100,'ΔP = '+(p.geo==='Sphere'?'2':'')+'γ/R',C[0])]})},
 spring:{title:'Spring, lever and load-cell force calculators',params:[P('k','Stiffness k',1,100000,1,2000,'N/m'),P('x','Deflection x',0,0.2,0.0005,0.01,'m'),P('p','Hydraulic pressure p',0,20,0.01,1,'MPa'),P('A','Piston area A',1,10000,1,500,'mm²'),P('a','Lever arm a',0.01,2,0.01,0.5,'m'),P('b','Lever arm b',0.01,2,0.01,0.1,'m')],
  out:p=>[['Spring force kx',f3(p.k*p.x,3)+' N'],['Hydraulic force pA',f3(p.p*p.A,2)+' N'],['Lever balance: unknown force = W·a/b with W = kx',f3(p.k*p.x*p.a/p.b,3)+' N'],['Optical trap force (k in pN/nm ×10⁻³)',f3(p.k*p.x,3)+' (same law F = kx)']],
  plot:p=>({x:'x (m)',y:'F (N)',series:[fn(x=>p.k*x,0,0.2,'F = kx',C[0]),{name:'point',color:C[1],dots:true,points:[[p.x,p.k*p.x]]}]})},
 torquePower:{title:'Torque, shaft power and dynamometers',params:[P('F','Brake force / load',0,2000,1,200,'N'),P('r','Arm radius',0.05,2,0.01,0.3,'m'),P('N','Speed N',0,10000,10,1500,'rpm'),P('G','Shear modulus G',10,100,1,80,'GPa'),P('D','Shaft diameter',5,100,1,30,'mm'),P('L','Shaft length',0.1,3,0.01,0.5,'m')],
  out:p=>{const T=p.F*p.r,w=2*Math.PI*p.N/60,J=Math.PI*(p.D/1000)**4/32,phi=T*p.L/(p.G*1e9*J);return[['Torque T = Fr',f3(T,3)+' N·m'],['Angular speed ω = 2πN/60',f3(w,3)+' rad/s'],['Power P = Tω',f3(T*w/1000,4)+' kW'],['Torsion-meter twist θ = TL/GJ',f3(phi*180/Math.PI,4)+'°']]},
  plot:p=>({x:'speed (rpm)',y:'power (kW)',series:[fn(N=>p.F*p.r*2*Math.PI*N/60/1000,0,10000,'P(N) at constant T',C[0])]})},
 encoder:{title:'Optical encoder angle and speed',params:[P('ppr','Pulses per revolution',10,5000,10,1024),P('q','Quadrature factor',1,4,1,4),P('c','Counted pulses',0,20000,1,512),P('t','Counting time',0.001,2,0.001,0.1,'s')],
  out:p=>{const res=360/(p.ppr*p.q);return[['Angular resolution',f3(res,5)+'°'],['Angle turned',f3(p.c*res,3)+'°'],['Speed',f3(p.c/(p.ppr*p.q)/p.t*60,3)+' rpm']]},
  plot:p=>({x:'pulses counted',y:'angle (°)',series:[fn(c=>c*360/(p.ppr*p.q),0,20000,'θ(count)',C[0])]})},
 diaphragm:{title:'Diaphragm / cantilever deflection',params:[S('geo','Element',['Clamped circular diaphragm','Cantilever beam (end load)']),P('p','Pressure p / load F',0.01,10,0.01,1,'MPa or N'),P('a','Radius a / length L',1,200,1,10,'mm'),P('t','Thickness t',0.05,10,0.01,0.5,'mm'),P('E','Young’s modulus E',1,400,1,200,'GPa'),P('nu','Poisson ratio',0,0.5,0.01,0.3)],
  out:p=>{const a=p.a/1000,t=p.t/1000,E=p.E*1e9;if(p.geo.startsWith('Clamped')){const y=3*p.p*1e6*a**4*(1-p.nu**2)/(16*E*t**3);return[['Centre deflection 3pa⁴(1−ν²)/(16Et³)',f3(y*1e3,5)+' mm'],['Linear if y < t/3',y<t/3?'yes':'no — large deflection']]}const I=0.01*t**3/12,y=p.p*a**3/(3*E*I);return[['Tip deflection FL³/3EI (10 mm wide)',f3(y*1e3,5)+' mm'],['Root strain 6FL/(Ebt²)',f3(6*p.p*a/(E*0.01*t*t)*1e6,2)+' µε']]},
  plot:p=>({x:'radial / axial position',y:'deflection (normalised)',xr:[0,1],series:[fn(x=>p.geo.startsWith('Clamped')?(1-x*x)**2:(x*x*(3-x))/2,0,1,'shape',C[0])]})},
 vernier:{title:'Vernier and micrometer reading',params:[P('msr','Main-scale reading',0,150,0.5,24.5,'mm'),P('vsd','Coinciding vernier division',0,49,1,17),P('lc','Least count',0.001,0.1,0.001,0.02,'mm'),P('ze','Zero error',-0.2,0.2,0.01,0,'mm')],
  out:p=>[['Reading = MSR + VSD × LC',f3(p.msr+p.vsd*p.lc,4)+' mm'],['Corrected (− zero error)',f3(p.msr+p.vsd*p.lc-p.ze,4)+' mm']],plot:p=>({x:'vernier division',y:'reading (mm)',series:[fn(v=>p.msr+v*p.lc,0,49,'reading',C[0]),{name:'selected',color:C[1],dots:true,points:[[p.vsd,p.msr+p.vsd*p.lc]]}]})},
 sineBar:{title:'Sine bar angle and slip gauges',params:[P('L','Sine-bar length',50,300,5,200,'mm'),P('h','Slip-gauge height',0,300,0.01,51.76,'mm')],out:p=>[['Angle θ = asin(h/L)',p.h<=p.L?f3(Math.asin(p.h/p.L)*180/Math.PI,4)+'°':'invalid']],plot:p=>({x:'h (mm)',y:'θ (°)',series:[fn(h=>Math.asin(Math.min(1,h/p.L))*180/Math.PI,0,p.L,'θ(h)',C[0])]})},
 interferometer:{title:'Interferometric displacement',params:[P('lam','Wavelength',400,700,1,633,'nm'),P('N','Fringes counted',0,10000,1,250)],out:p=>[['Displacement Nλ/2',f3(p.N*p.lam/2/1000,4)+' µm']],plot:p=>({x:'fringes',y:'µm',series:[fn(N=>N*p.lam/2000,0,10000,'d(N)',C[0])]})},
 roughness:{title:'Surface roughness profile (Ra, Rq)',params:[P('a','Amplitude',0.1,5,0.1,1,'µm'),P('w','Waviness wavelength',0.1,5,0.1,1,'mm'),P('n','Random component',0,2,0.05,0.4),P('seed','Seed',1,30,1,3)],
  out:p=>{const r=rng(p.seed);let s=0,s2=0;const N=400,ys=[];for(let i=0;i<N;i++){const y=p.a*Math.sin(2*Math.PI*i/N*4/p.w)+p.n*gauss(r);ys.push(y)}const m=ys.reduce((a,b)=>a+b)/N;for(const y of ys){s+=Math.abs(y-m);s2+=(y-m)**2}return[['Ra (arithmetic mean deviation)',f3(s/N,4)+' µm'],['Rq (RMS)',f3(Math.sqrt(s2/N),4)+' µm']]},
  plot:p=>{const r=rng(p.seed),N=400;return{x:'position (mm)',y:'height (µm)',series:[{name:'profile',color:C[0],points:range(0,4,N-1).map((x,i)=>[x,p.a*Math.sin(2*Math.PI*i/N*4/p.w)+p.n*gauss(r)])}]}}},
 planimeter:{title:'Planimeter / numerical area (trapezoidal rule)',params:[P('n','Number of strips',2,100,1,10),P('k','Curve shape exponent',0.5,4,0.1,2)],out:p=>{let s=0;for(let i=0;i<p.n;i++){const a=i/p.n,b=(i+1)/p.n;s+=(a**p.k+b**p.k)/2*(b-a)}return[['Trapezoidal area',f3(s,6)],['Exact ∫₀¹ xᵏ dx',f3(1/(p.k+1),6)]]},
  plot:p=>({x:'x',y:'y',xr:[0,1],yr:[0,1],series:[{name:'strips',color:C[1]+'88',fill:true,points:range(0,1,p.n).map(x=>[x,x**p.k])},fn(x=>x**p.k,0,1,'y = xᵏ',C[0])]})},
 sevenSegment:{title:'Seven-segment display decoder',params:[P('d','Digit',0,9,1,8)],
  out:p=>{const seg=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'][p.d];return[['Lit segments',seg.split('').join(', ')],['Segment count',String(seg.length)]]},
  plot:p=>{const seg=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'][p.d];const S={a:[[0,2],[1,2]],b:[[1,2],[1,1]],c:[[1,1],[1,0]],d:[[0,0],[1,0]],e:[[0,0],[0,1]],f:[[0,1],[0,2]],g:[[0,1],[1,1]]};return{x:'',y:'',xr:[-0.8,1.8],yr:[-0.3,2.3],series:Object.entries(S).map(([k,pts])=>({name:'',color:seg.includes(k)?C[5]:'#1F2937',thick:true,points:pts}))}}},
 cro:{title:'CRO / oscilloscope reading',params:[P('vd','Volts per division',0.01,10,0.01,0.5,'V/div'),P('div','Peak-to-peak divisions',0.5,8,0.1,4),P('td','Time per division',0.01,100,0.01,1,'ms/div'),P('per','Divisions per period',0.5,10,0.1,4)],
  out:p=>{const vpp=p.vd*p.div,T=p.td*p.per;return[['V_pp',f3(vpp,4)+' V'],['V_peak',f3(vpp/2,4)+' V'],['V_rms (sine)',f3(vpp/(2*Math.SQRT2),4)+' V'],['Period',f3(T,4)+' ms'],['Frequency',f3(1000/T,3)+' Hz']]},
  plot:p=>({x:'divisions',y:'divisions',xr:[0,10],yr:[-4,4],series:[fn(x=>p.div/2*Math.sin(2*Math.PI*x/p.per),0,10,'trace',C[3],500)]})},
 signalOps:{title:'Signal operations: differentiator and integrator',params:[S('wave','Input',['Sine','Square','Triangle']),P('f','Frequency',0.2,5,0.1,1,'Hz'),P('RC','RC',0.01,2,0.01,0.2,'s')],
  out:p=>[['Ideal differentiator','vₒ = −RC dvᵢ/dt'],['Ideal integrator','vₒ = −(1/RC) ∫ vᵢ dt']],
  plot:p=>{const w=2*Math.PI*p.f,inp=t=>p.wave==='Sine'?Math.sin(w*t):p.wave==='Square'?Math.sign(Math.sin(w*t)):2/Math.PI*Math.asin(Math.sin(w*t));const T=2/p.f,N=400,dt=T/N;let I=0;const integ=[],diff=[];for(let i=0;i<=N;i++){const t=i*dt;I+=inp(t)*dt;integ.push([t,-I/p.RC]);diff.push([t,-p.RC*(inp(t+1e-4)-inp(t-1e-4))/2e-4])}const mI=integ.reduce((a,b)=>a+b[1],0)/integ.length;return{x:'t (s)',y:'V',yr:[-3,3],series:[fn(inp,0,T,'input',C[0],400),{name:'integrator',color:C[1],points:integ.map(([t,v])=>[t,v-mI])},{name:'differentiator',color:C[2],points:diff.map(([t,v])=>[t,Math.max(-3,Math.min(3,v))])}]}}},
 mcleod:{title:'McLeod gauge and dead-weight tester',params:[P('h','Mercury column h',0.1,100,0.1,10,'mm'),P('a','Capillary area a',0.1,5,0.1,1,'mm²'),P('V','Bulb volume V',1,500,1,100,'cm³'),P('m','Dead weights',0.1,100,0.1,10,'kg'),P('Ap','Piston area',10,1000,1,100,'mm²')],
  out:p=>{const rg=13600*9.81,pv=rg*(p.a*1e-6)*(p.h*1e-3)**2/(p.V*1e-6);return[['McLeod pressure ρg a h²/V',f3(pv,5)+' Pa'],['Dead-weight pressure mg/A',f3(p.m*9.81/(p.Ap*1e-6)/1e6,4)+' MPa']]},
  plot:p=>({x:'h (mm)',y:'p (Pa)',series:[fn(h=>13600*9.81*(p.a*1e-6)*(h*1e-3)**2/(p.V*1e-6),0,100,'McLeod (quadratic scale)',C[0])]})},
 pressureForce:{title:'Pressure-to-force / pneumatic ratio',params:[P('p','Pressure',0,10,0.01,0.6,'MPa'),P('A','Area',1,10000,1,200,'mm²')],out:p=>[['Force pA',f3(p.p*p.A,3)+' N'],['In kgf',f3(p.p*p.A/9.81,3)]],plot:p=>({x:'p (MPa)',y:'F (N)',series:[fn(x=>x*p.A,0,10,'F = pA',C[0])]})},
 functionalElements:{title:'Functional elements of measurement instruments',params:[S('inst','Instrument',['Bourdon pressure gauge','Thermocouple with digital display','Strain-gauge load cell','Liquid-in-glass thermometer'])],
  out:p=>({'Bourdon pressure gauge':[['Primary sensing','Bourdon tube (pressure → tip displacement)'],['Variable conversion','tube tip motion'],['Manipulation','linkage, sector and pinion amplify motion (mechanical)'],['Transmission','mechanical linkage'],['Presentation','pointer on a calibrated dial']],'Thermocouple with digital display':[['Primary sensing','hot junction (temperature → emf, Seebeck effect)'],['Variable conversion','thermo-emf'],['Manipulation','amplifier, cold-junction compensation, filtering'],['Transmission','extension wires'],['Presentation','ADC and digital display']],'Strain-gauge load cell':[['Primary sensing','elastic element (force → strain)'],['Variable conversion','strain gauge (strain → ΔR)'],['Manipulation','Wheatstone bridge and amplifier'],['Transmission','cable / signal conditioning'],['Presentation','indicator or data logger']],'Liquid-in-glass thermometer':[['Primary sensing','bulb liquid (temperature → volume change)'],['Variable conversion','volume change → column length'],['Manipulation','fine capillary magnifies expansion'],['Transmission','capillary'],['Presentation','graduated stem']]})[p.inst],
  plot:()=>null},
 porousBone:{title:'Porous bone: stiffness–density power law',params:[P('rho','Apparent density ρ',0.05,1.9,0.01,0.6,'g/cm³'),P('E0','Cortical modulus E₀',5,25,0.5,18,'GPa'),P('n','Exponent n',1,3,0.05,2)],
  out:p=>[['Relative density ρ/ρ₀ (ρ₀ = 1.9)',f3(p.rho/1.9,3)],['Porosity',f3(100*(1-p.rho/1.9),1)+' %'],['Modulus E = E₀(ρ/ρ₀)ⁿ',f3(p.E0*(p.rho/1.9)**p.n,3)+' GPa']],
  plot:p=>({x:'ρ (g/cm³)',y:'E (GPa)',series:[fn(r=>p.E0*(r/1.9)**p.n,0.05,1.9,'E(ρ)',C[0]),{name:'selected',color:C[1],dots:true,points:[[p.rho,p.E0*(p.rho/1.9)**p.n]]}]})},
 classifier:{title:'Measurement classifier',textOnly:true,params:[S('item','Item',['Thermometer reading a temperature','Calculating density from mass and volume','Vernier caliper length','Power from V and I','Strain gauge strain from ΔR'])],
  out:p=>{const m={'Thermometer reading a temperature':'Direct measurement','Calculating density from mass and volume':'Indirect (derived) measurement','Vernier caliper length':'Direct measurement','Power from V and I':'Indirect measurement','Strain gauge strain from ΔR':'Indirect (via transducer)'}[p.item];return[['Measurement type',m]]},
  plot:()=>null},
 // ── AML2070 corrected tool specs ──────────────────────────────────────────
 structuralStiffness:{title:'Structural stiffness — force–displacement',params:[P('K','Stiffness K',0.001,100,0.001,1,'N/mm'),P('n','Nonlinearity exponent',0.5,3,0.1,1),P('d','Displacement d',0,10,0.01,2,'mm')],
  out:p=>{const F=p.K*Math.pow(p.d,p.n);return[['Force F = Kd^n',f3(F,4)+' N'],['Secant stiffness F/d',p.d>0?f3(F/p.d,4)+' N/mm':'—'],['Tangent stiffness nKd^(n−1)',p.d>0?f3(p.n*p.K*Math.pow(p.d,p.n-1),4)+' N/mm':'—']]},
  plot:p=>({x:'displacement (mm)',y:'force (N)',series:[fn(d=>p.K*Math.pow(Math.max(0,d),p.n),0,10,'F(d)',C[0]),{name:'current',color:C[1],dots:true,points:[[p.d,p.K*Math.pow(p.d,p.n)]]}]})},
 mechanoChannel:{title:'Mechanosensitive channel activation',params:[P('T','Membrane tension T',0,20,0.1,5,'pN/µm'),P('T0','Threshold tension T₀',0,20,0.1,8,'pN/µm'),P('kT','Thermal factor kT',0.1,5,0.1,2,'pN/µm')],
  out:p=>{const P_=1/(1+Math.exp(-(p.T-p.T0)/p.kT));return[['Open probability P_open',f3(P_,4)],['Tension − Threshold',f3(p.T-p.T0,2)+' pN/µm'],['Channel state',P_>0.5?'Most likely open':'Most likely closed']]},
  plot:p=>({x:'membrane tension (pN/µm)',y:'P_open',yr:[0,1.15],series:[fn(T=>1/(1+Math.exp(-(T-p.T0)/p.kT)),0,20,'P_open(T)',C[0]),{name:'current',color:C[1],dots:true,points:[[p.T,1/(1+Math.exp(-(p.T-p.T0)/p.kT))]]}]})},
 fluidShear:{title:'Fluid shear stimulation in a channel',params:[P('Q','Flow rate Q',0.1,20,0.1,2,'mL/min'),P('h','Channel height h',0.1,5,0.05,0.5,'mm'),P('w','Channel width w',0.5,20,0.1,5,'mm'),P('mu','Viscosity µ',0.001,0.01,0.0001,0.001,'Pa·s')],
  out:p=>{const Q=p.Q*1e-6/60,h=p.h*1e-3,w=p.w*1e-3;const tau=6*p.mu*Q/(w*h*h);return[['Wall shear stress τ = 6µQ/(wh²)',f3(tau,4)+' Pa'],['Mean velocity Q/(wh)',f3(Q/(w*h)*1000,3)+' mm/s'],['Shear rate τ/µ',f3(tau/p.mu,2)+' s⁻¹']]},
  plot:p=>{const w_=p.w*1e-3,mu_=p.mu;return{x:'Q (mL/min)',y:'τ (Pa)',series:[fn(Q=>6*mu_*(Q*1e-6/60)/(w_*(p.h*1e-3)**2),0,20,'τ(Q)',C[0])]}}},
 slidingFilament:{title:'Sliding filament: sarcomere overlap and isometric force',params:[P('SL','Sarcomere length SL',1.3,3.6,0.01,2.2,'µm')],
  out:p=>{// Thin filament ≈1.0µm, thick ≈1.6µm, bare zone ≈0.2µm, z-line negligible
   let F=0;const SL=p.SL;if(SL<=1.3)F=0;else if(SL<=1.5)F=(SL-1.3)/0.2;else if(SL<=2.0)F=1;else if(SL<=2.2)F=1;else if(SL<=3.6)F=1-(SL-2.2)/1.4;F=Math.max(0,Math.min(1,F));return[['Sarcomere length SL',f3(SL)+' µm'],['Normalised isometric force',f3(F,4)],['Region',SL<1.5?'Thin-filament overlap':SL<=2.2?'Optimal overlap':SL<=3.6?'Descending limb':'Beyond overlap']]},
  plot:p=>({x:'SL (µm)',y:'F / F_max',yr:[0,1.1],series:[{name:'force–length',color:C[0],points:[[1.3,0],[1.5,1],[2.2,1],[3.6,0]]},{name:'current',color:C[1],dots:true,points:[[p.SL,Math.max(0,Math.min(1,p.SL<1.3?0:p.SL<1.5?(p.SL-1.3)/0.2:p.SL<=2.2?1:1-(p.SL-2.2)/1.4))]]}]})},
 hillFV:{title:'Hill force–velocity relationship (concentric + eccentric)',params:[P('v','Velocity v',-0.4,1.5,0.01,0.3,'l₀/s'),P('F0','Isometric force F₀',1,100,1,20,'N'),P('a_ratio','a/F₀',0.1,0.6,0.01,0.25),P('vmax','Max shortening velocity vmax',0.5,20,0.1,5,'l₀/s')],
  out:p=>{const a=p.a_ratio*p.F0,b=a*p.vmax/p.F0;let F;if(p.v>=0){F=(p.F0+a)*b/(p.v+b)-a}else{F=p.F0*(1-p.v/p.vmax*2)}F=Math.max(0,Math.min(2*p.F0,F));return[['Force F',f3(F,3)+' N'],['Power F·v',f3(F*p.v,3)+' N·l₀/s'],['Relative force F/F₀',f3(F/p.F0,3)]]},
  plot:p=>{const a=p.a_ratio*p.F0,b=a*p.vmax/p.F0;return{x:'velocity (l₀/s)',y:'force (N)',series:[{name:'concentric',color:C[0],points:range(0,p.vmax,80).map(v=>[v,Math.max(0,(p.F0+a)*b/(v+b)-a)])},{name:'eccentric',color:C[2],points:range(-p.vmax*0.4,0,30).map(v=>[v,Math.min(2*p.F0,p.F0*(1-v/p.vmax*2))])},{name:'current',color:C[1],dots:true,points:[[p.v,Math.max(0,p.v>=0?(p.F0+a)*b/(p.v+b)-a:Math.min(2*p.F0,p.F0*(1-p.v/p.vmax*2)))]]}]}}},
 musclePower:{title:'Muscle power optimisation',params:[P('F0','Isometric force F₀',1,100,1,20,'N'),P('a_ratio','a/F₀',0.1,0.6,0.01,0.25),P('vmax','Max velocity vmax',0.5,20,0.1,5,'l₀/s')],
  out:p=>{const a=p.a_ratio*p.F0,b=a*p.vmax/p.F0,v_opt=Math.sqrt((p.F0+a)*b*b/a)-b;const P_max=((p.F0+a)*b/(v_opt+b)-a)*v_opt;return[['Optimal velocity v*',f3(v_opt,3)+' l₀/s'],['Maximum power P*',f3(P_max,3)+' N·l₀/s'],['v*/v_max',f3(v_opt/p.vmax,3)]]},
  plot:p=>{const a=p.a_ratio*p.F0,b=a*p.vmax/p.F0;return{x:'velocity (l₀/s)',y:'power (N·l₀/s)',series:[fn(v=>Math.max(0,((p.F0+a)*b/(v+b)-a)*v),0,p.vmax,'power',C[0]),fn(v=>Math.max(0,(p.F0+a)*b/(v+b)-a),0,p.vmax,'force',C[1])]}}},
 hollowBone:{title:'Hollow bone beam mechanics',params:[P('ro','Outer radius rₒ',5,30,0.5,10,'mm'),P('ri','Inner radius rᵢ',0,29,0.5,6,'mm'),P('M','Bending moment M',1,500,1,50,'N·m'),P('L','Beam length L',0.1,1,0.01,0.3,'m'),P('E','Young modulus E',1,30,0.5,20,'GPa')],
  out:p=>{const ro=p.ro/1000,ri=Math.min(p.ri,p.ro-0.5)/1000,I=Math.PI*(Math.pow(ro,4)-Math.pow(ri,4))/4;const sigma=p.M*ro/I,delta=p.M*p.L*p.L/(2*p.E*1e9*I);return[['Area moment I = π(rₒ⁴−rᵢ⁴)/4',f3(I*1e12,4)+' mm⁴'],['Max bending stress σ = Mrₒ/I',f3(sigma/1e6,3)+' MPa'],['Tip deflection ML²/(2EI)',f3(delta*1000,4)+' mm'],['Specific stiffness A×E/I concept','See cross-section ratio below'],['Hoop area ratio (rᵢ/rₒ)²',f3((ri/ro)**2,3)]]},
  plot:p=>{const ro=p.ro/1000,I_full=Math.PI*Math.pow(ro,4)/4;return{x:'inner/outer ratio rᵢ/rₒ',y:'I / I_solid',yr:[0,1.05],series:[fn(ratio=>1-ratio**4,0,0.98,'I normalised',C[0]),{name:'current',color:C[1],dots:true,points:[[(Math.min(p.ri,p.ro-0.5)/p.ro),(1-(Math.min(p.ri,p.ro-0.5)/p.ro)**4)]]}]}}},
 osi:{title:'Oscillatory shear index (OSI)',params:[P('tau_mean','Mean shear stress τ̄',0,5,0.05,1.5,'Pa'),P('tau_amp','Oscillatory amplitude τ̃',0,10,0.1,2,'Pa'),P('phi','Phase offset φ',0,360,5,90,'°')],
  out:p=>{const phi=p.phi*Math.PI/180;const pts=range(0,2*Math.PI,100);const intAbs=pts.reduce((s,t)=>s+Math.abs(p.tau_mean+p.tau_amp*Math.sin(t+phi)),0)/pts.length*2*Math.PI;const intVec=Math.abs(pts.reduce((s,t)=>s+p.tau_mean+p.tau_amp*Math.sin(t+phi),0)/pts.length*2*Math.PI);const OSI=intAbs===0?NaN:Math.max(0,Math.min(0.5,0.5*(1-intVec/intAbs)));return[['OSI = 0.5(1 − |∫τ dt|/∫|τ| dt)',f3(OSI,4)],['Oscillatory regime',!Number.isFinite(OSI)?'Undefined (zero shear)':OSI>0.1?'Disturbed (OSI > 0.1)':'Largely unidirectional'],['Mean τ / amplitude',f3(p.tau_mean/Math.max(1e-6,p.tau_amp),3)]]},
  plot:p=>({x:'ωt (rad)',y:'τ (Pa)',series:[fn(t=>p.tau_mean+p.tau_amp*Math.sin(t+p.phi*Math.PI/180),0,2*Math.PI,'wall shear stress',C[0]),fn(()=>0,0,2*Math.PI,'zero',C[5],2)]})},
 noiseDiff:{title:'Noise amplification by numerical differentiation',params:[P('f','Signal frequency f',0.1,5,0.1,1,'Hz'),P('sigma','Noise amplitude σ',0,0.5,0.001,0.05),P('h','Finite-difference step h',0.001,0.5,0.001,0.05,'s')],
  out:p=>{const A=1,w=2*Math.PI*p.f;const snr_in=A/Math.max(1e-9,p.sigma);const snr_out=(A*w)/(Math.sqrt(2)*p.sigma/p.h);return[['SNR input (signal/noise)',f3(snr_in,3)],['Derivative amplitude Aω',f3(A*w,3)],['Noise after differencing σ√2/h',f3(Math.sqrt(2)*p.sigma/p.h,3)],['SNR output (derivative)',f3(snr_out,3)],['Noise amplification factor',f3(snr_in/Math.max(1e-9,snr_out),2)+'×']]},
  plot:p=>{const r=rng(42+Math.round(p.sigma*100)),w=2*Math.PI*p.f,N=200,dt=4/p.f/N;const pts=[];for(let i=0;i<N;i++){const t=i*dt;const signal=Math.sin(w*t)+p.sigma*gauss(r);pts.push([t,signal])}const diff=pts.map(([t,s])=>[t,(s-Math.sin(w*(t-p.h))-p.sigma*gauss(r))/p.h/w]);return{x:'t (s)',y:'',series:[{name:'noisy signal',color:C[0],points:pts},{name:'numerical derivative / ω',color:C[1],points:diff}]}}},
 pca:{title:'PCA: principal component analysis',params:[P('rho','Correlation ρ',-0.99,0.99,0.01,0.7),P('n','Points n',20,500,10,200),P('seed','Seed',1,30,1,3)],
  out:p=>{const r=rng(p.seed),lambda1=1+Math.abs(p.rho),lambda2=1-Math.abs(p.rho);return[['PC1 eigenvalue',f3(lambda1,3)],['PC2 eigenvalue',f3(lambda2,3)],['% variance PC1',f3(100*lambda1/(lambda1+lambda2),1)+' %'],['% variance PC2',f3(100*lambda2/(lambda1+lambda2),1)+' %']]},
  plot:p=>{const r=rng(p.seed),pts=[];for(let i=0;i<p.n;i++){const x=gauss(r),y=p.rho*x+Math.sqrt(1-p.rho**2)*gauss(r);pts.push([x,y])}const angle=p.rho>=0?Math.PI/4:-Math.PI/4;const pc1=range(-2.5,2.5,10).map(t=>[t*Math.cos(angle),t*Math.sin(angle)]);return{x:'X₁',y:'X₂',xr:[-3.5,3.5],yr:[-3.5,3.5],series:[{name:'data',color:C[0],dots:true,small:true,points:pts},{name:'PC1',color:C[1],points:pc1}]}}},
 junctionStiffness:{title:'Junction stiffness and intercellular force',params:[P('k','Junction stiffness k',0.001,100,0.001,1,'N/m'),P('du','Relative displacement Δu',0,10,0.01,2,'µm')],
  out:p=>{const F=p.k*(p.du*1e-6);const U=0.5*p.k*(p.du*1e-6)**2;return[['Intercellular force F = k·Δu',f3(F*1e12,3)+' pN'],['Stored energy U = ½k·Δu²',f3(U*1e18,3)+' aJ'],['Stiffness k',f3(p.k,3)+' N/m']]},
  plot:p=>({x:'Δu (µm)',y:'F (pN)',series:[fn(du=>p.k*(du*1e-6)*1e12,0,10,'F = k·Δu',C[0]),{name:'current',color:C[1],dots:true,points:[[p.du,p.k*(p.du*1e-6)*1e12]]}]})},
 multicellularNet:{title:'Multicellular mechanical network',params:[P('k','Single-cell stiffness k',0.01,50,0.01,1,'N/m'),P('n','Number of cells n',1,20,1,5),S('arr','Arrangement',['Series','Parallel'])],
  out:p=>{const kt=p.arr==='Series'?p.k/p.n:p.k*p.n;return[['Network stiffness k_net',f3(kt,3)+' N/m'],['Arrangement',p.arr],['Ratio k_net/k',f3(kt/p.k,3)]]},
  plot:p=>{const kArr=n=>p.arr==='Series'?p.k/n:p.k*n;return{x:'n (number of cells)',y:'k_net (N/m)',series:[{name:'k_net(n)',color:C[0],dots:true,points:range(1,20,19).map(n=>[n,kArr(n)])},{name:'current',color:C[1],dots:true,points:[[p.n,kArr(p.n)]]}]}}},
 shapeIndex:{title:'Shape index and cell rigidity',params:[P('P_cell','Cell perimeter P',0.1,20,0.01,10,'µm'),P('A_cell','Cell area A',0.1,20,0.01,8,'µm²')],
  out:p=>{const p0=p.P_cell/Math.sqrt(p.A_cell);return[['Shape index p₀ = P/√A',f3(p0,4)],['Rigidity threshold p* ≈ 3.81',p0>3.81?'Fluid (p₀ > p*)':'Solid (p₀ < p*)'],['Excess p₀ − p*',f3(p0-3.81,4)]]},
  plot:p=>{const P_=p.P_cell,A_=p.A_cell;return{x:'area A (µm²)',y:'p₀ = P/√A',series:[fn(A=>P_/Math.sqrt(A),0.5,20,'p₀(A) at fixed P',C[0]),fn(()=>3.81,0.5,20,'rigidity threshold p* = 3.81',C[2],2),{name:'current',color:C[1],dots:true,points:[[A_,P_/Math.sqrt(A_)]]}]}}},
 overdampedSim:{title:'Overdamped Euler numerical simulation',params:[P('k','Stiffness k',0.1,20,0.1,2,'N/m'),P('gamma','Drag γ',0.01,10,0.01,0.5,'N·s/m'),P('h','Euler step h',0.001,2,0.001,0.1,'s'),P('x0','Initial displacement',0.1,5,0.1,1,'µm')],
  out:p=>{const tau_sys=p.gamma/p.k;const stable=p.h<2*tau_sys;return[['Time constant τ = γ/k',f3(tau_sys,3)+' s'],['Stability criterion h < 2τ',stable?'Stable (h = '+f3(p.h)+' < 2τ = '+f3(2*tau_sys)+')':'UNSTABLE: h too large'],['Final step amplification |1 − h/τ|',f3(Math.abs(1-p.h/tau_sys),4)]]},
  plot:p=>{const tau_sys=p.gamma/p.k,pts=[];let x=p.x0;for(let t=0;t<=5*tau_sys+1e-9;t+=p.h){pts.push([t,x]);x*=(1-p.h/tau_sys);if(!isFinite(x)||Math.abs(x)>100)break}return{x:'t (s)',y:'displacement (µm)',series:[fn(t=>p.x0*Math.exp(-t/tau_sys),0,5*tau_sys,'exact',C[1]),{name:'Euler',color:C[0],dots:true,points:pts}]}}},
 collectiveMotion:{title:'Collective motion: spatial velocity propagation',params:[P('v0','Seed velocity v₀',0.1,10,0.1,1,'µm/s'),P('lam','Correlation length λ',1,50,1,10,'µm'),P('r','Distance r from seed',0,100,0.5,20,'µm')],
  out:p=>{const v=p.v0*Math.exp(-p.r/p.lam);return[['Velocity at r',f3(v,4)+' µm/s'],['Velocity ratio v/v₀',f3(v/p.v0,4)],['Decay length λ',f3(p.lam)+' µm']]},
  plot:p=>({x:'r (µm)',y:'v (µm/s)',series:[fn(r=>p.v0*Math.exp(-r/p.lam),0,100,'v(r)',C[0]),{name:'current',color:C[1],dots:true,points:[[p.r,p.v0*Math.exp(-p.r/p.lam)]]}]})},
 cardiacTension:{title:'Passive and active cardiac tension',params:[P('act','Activation level',0,1,0.01,0.6),P('lam','Sarcomere stretch λ',0.8,1.3,0.01,1.0),P('T_max','Max active tension',1,100,1,20,'kPa'),P('T0','Passive stiffness T₀',0.1,10,0.1,1,'kPa'),P('beta','Passive exponent β',1,20,0.5,8)],
  out:p=>{const T_pass=p.T0*(Math.exp(p.beta*(p.lam-1))-1);const T_act=p.T_max*p.act*Math.max(0,1-Math.pow((p.lam-1)/0.3,2));const T_total=T_pass+T_act;return[['Passive tension',f3(T_pass,3)+' kPa'],['Active tension',f3(T_act,3)+' kPa'],['Total tension',f3(T_total,3)+' kPa'],['Active/total fraction',T_total>0?f3(T_act/T_total,3):'—']]},
  plot:p=>{const lams=range(0.8,1.3,50);return{x:'stretch λ',y:'tension (kPa)',series:[{name:'passive',color:C[2],points:lams.map(l=>[l,p.T0*(Math.exp(p.beta*(l-1))-1)])},{name:'active (selected act.)',color:C[0],points:lams.map(l=>[l,p.T_max*p.act*Math.max(0,1-Math.pow((l-1)/0.3,2))])},{name:'total',color:C[1],points:lams.map(l=>[l,p.T0*(Math.exp(p.beta*(l-1))-1)+p.T_max*p.act*Math.max(0,1-Math.pow((l-1)/0.3,2))])}]}}},
 waveReflection:{title:'Wave reflection at impedance interface',params:[P('Z1','Upstream impedance Z₁',0.01,100,0.01,1,'Pa·s/m³'),P('Z2','Downstream impedance Z₂',0.01,100,0.01,2,'Pa·s/m³'),P('A0','Incident amplitude',0.1,10,0.1,1,'mmHg')],
  out:p=>{const Gamma=(p.Z2-p.Z1)/(p.Z2+p.Z1);const T_coef=2*p.Z2/(p.Z2+p.Z1);return[['Reflection coefficient Γ = (Z₂−Z₁)/(Z₂+Z₁)',f3(Gamma,4)],['Transmission coefficient T = 2Z₂/(Z₂+Z₁)',f3(T_coef,4)],['Reflected amplitude',f3(Math.abs(Gamma)*p.A0,3)+' mmHg'],['Transmitted amplitude',f3(T_coef*p.A0,3)+' mmHg'],['Energy check Γ²+(T²Z₁/Z₂)',f3(Gamma**2+T_coef**2*p.Z1/p.Z2,4)]]},
  plot:p=>({x:'Z₂ / Z₁',y:'coefficient',series:[fn(ratio=>(ratio-1)/(ratio+1),0.01,10,'Γ (reflection)',C[1]),fn(ratio=>2*ratio/(ratio+1),0.01,10,'T (transmission)',C[0])],xr:[0,10]})},
 bloodComposition:{title:'Blood composition and hematocrit',params:[P('Hct','Hematocrit Hct',0,0.7,0.01,0.45),P('wbc','WBC volume fraction',0,0.02,0.001,0.005),P('plt','Platelet fraction',0,0.005,0.0001,0.002),P('V','Total blood volume V',0.1,6,0.1,5,'L')],
  out:p=>{const rbc=p.Hct*p.V,plasma=(1-p.Hct-p.wbc-p.plt)*p.V,wbc=p.wbc*p.V,plt=p.plt*p.V;return[['RBC volume (Hct × V)',f3(rbc*1000,0)+' mL'],['Plasma volume',f3(plasma*1000,0)+' mL'],['WBC volume',f3(wbc*1000,1)+' mL'],['Platelet fraction contribution',f3(plt*1000,2)+' mL']]},
  plot:p=>{const val=[['RBC',p.Hct],['Plasma',1-p.Hct-p.wbc-p.plt],['WBC',p.wbc],['Platelets',p.plt]];return{x:'component',y:'volume fraction',xr:[-0.5,3.5],yr:[0,1],series:[bars(val.map(([,v],i)=>[i,Math.max(0,v)]),'composition',C[0])]}}},
 continuityEq:{title:'Continuity equation: inlet–outlet cross sections',params:[P('d1','Inlet diameter d₁',1,200,1,50,'mm'),P('d2','Outlet diameter d₂',1,200,1,25,'mm'),P('v1','Inlet velocity v₁',0.01,10,0.01,1,'m/s')],
  out:p=>{const A1=Math.PI*(p.d1/1000)**2/4,A2=Math.PI*(p.d2/1000)**2/4;const v2=p.v1*A1/A2,Q=p.v1*A1;return[['Inlet area A₁ = πd₁²/4',f3(A1*1e4,3)+' cm²'],['Outlet area A₂ = πd₂²/4',f3(A2*1e4,3)+' cm²'],['Outlet velocity v₂ = v₁A₁/A₂',f3(v2,3)+' m/s'],['Volumetric flow Q = A₁v₁',f3(Q*1e6,2)+' mL/s']]},
  plot:p=>{const A1=Math.PI*(p.d1/1000)**2/4;return{x:'d₂ (mm)',y:'v₂ (m/s)',series:[fn(d2=>p.v1*A1/(Math.PI*(d2/1000)**2/4),5,200,'v₂(d₂)',C[0]),{name:'current',color:C[1],dots:true,points:[[p.d2,p.v1*A1/(Math.PI*(p.d2/1000)**2/4)]]}]}}},
 fahraeus:{title:'Fåhræus effect: discharge vs tube hematocrit',params:[P('HD','Discharge hematocrit Hd',0.01,0.65,0.01,0.45),P('R','Vessel radius R',5,500,1,50,'µm')],
  out:p=>{// Empirical Fåhræus relation: HT ≈ HD * [1 - (1-HD)*(0.1*exp(-0.019*R)+0.6*(1-exp(-0.012*R)))]
   const F=0.1*Math.exp(-0.019*p.R)+0.6*(1-Math.exp(-0.012*p.R));const HT=p.HD*(1-(1-p.HD)*F);return[['Tube hematocrit Ht',f3(HT,4)],['Ht/Hd ratio',f3(HT/p.HD,4)],['Fåhræus effect',HT<p.HD?'Tube Ht < discharge Ht (Fåhræus)':'No effect']];},
  plot:p=>{const F=0.1*Math.exp(-0.019*p.R)+0.6*(1-Math.exp(-0.012*p.R));return{x:'discharge Hct Hd',y:'tube Hct Ht',yr:[0,0.7],series:[fn(HD=>HD*(1-(1-HD)*F),0,0.65,'Ht(Hd)',C[0]),fn(HD=>HD,0,0.65,'Ht = Hd',C[2],2),{name:'current',color:C[1],dots:true,points:[[p.HD,p.HD*(1-(1-p.HD)*F)]]}]}}},
 cellRichCore:{title:'Cell-rich core and plasma-layer flow',params:[P('R','Vessel radius R',5,100,1,20,'µm'),P('rc','Core radius rₖ',1,99,1,15,'µm'),P('eta_c','Core viscosity ηₖ',0.001,0.01,0.0001,0.004,'Pa·s'),P('eta_p','Plasma viscosity ηₚ',0.001,0.005,0.0001,0.0012,'Pa·s'),P('dP','Pressure gradient dP/dL',100,100000,100,5000,'Pa/m')],
  out:p=>{const Rc=Math.min(p.rc,p.R-1)/1e6,R_=p.R/1e6;const v_max=(p.dP/(4*p.eta_c))*Rc*Rc+(p.dP/(4*p.eta_p))*(R_*R_-Rc*Rc);const Q=Math.PI*p.dP/(8*p.eta_p)*R_**4*(1-(1-p.eta_p/p.eta_c)*(Rc/R_)**4);const mu_app=Math.PI*R_**4*p.dP/(8*Q);return[['Core radius rₖ',f3(p.rc)+' µm'],['Max velocity',f3(v_max*1000,3)+' mm/s'],['Apparent viscosity',f3(mu_app*1000,4)+' mPa·s'],['Apparent vs plasma viscosity',f3(mu_app/p.eta_p,3)+'×']]},
  plot:p=>{const Rc=Math.min(p.rc,p.R-1)/1e6,R_=p.R/1e6;const pts=range(0,R_*1e6,80).map(r=>{const r_=r/1e6;const v=r_<=Rc?(p.dP/(4*p.eta_c))*(Rc*Rc-r_*r_)+(p.dP/(4*p.eta_p))*(R_*R_-Rc*Rc):(p.dP/(4*p.eta_p))*(R_*R_-r_*r_);return[r,Math.max(0,v*1000)]});return{x:'r (µm)',y:'v (mm/s)',series:[{name:'velocity profile',color:C[0],points:pts}]}}},
 spatialTransform:{title:'2D spatial coordinate transformation (rotation + translation)',params:[P('theta','Rotation θ',-180,180,1,45,'°'),P('tx','Translation tₓ',-10,10,0.1,2),P('ty','Translation tᵧ',-10,10,0.1,1),P('x','Point x',-5,5,0.1,2),P('y','Point y',-5,5,0.1,1)],
  out:p=>{const th=p.theta*Math.PI/180;const xp=p.x*Math.cos(th)-p.y*Math.sin(th)+p.tx;const yp=p.x*Math.sin(th)+p.y*Math.cos(th)+p.ty;return[["x' = x cosθ − y sinθ + tₓ",f3(xp,4)],["y' = x sinθ + y cosθ + tᵧ",f3(yp,4)],['Original point (x, y)','('+f3(p.x)+', '+f3(p.y)+')'],['Transformed (x\', y\')','('+f3(xp,4)+', '+f3(yp,4)+')']]},
  plot:p=>{const th=p.theta*Math.PI/180,cos=Math.cos(th),sin=Math.sin(th);const xp=p.x*cos-p.y*sin+p.tx,yp=p.x*sin+p.y*cos+p.ty;return{x:'x',y:'y',xr:[-8,8],yr:[-8,8],series:[{name:'original',color:C[1],dots:true,points:[[p.x,p.y]]},{name:'transformed',color:C[0],dots:true,points:[[xp,yp]]},fn(t=>[p.tx+Math.cos(t),p.ty+Math.sin(t)],0,2*Math.PI,'rotation origin',C[2],40).series?.[0]??{name:'',color:C[2],points:range(0,2*Math.PI,40).map(t=>[p.tx+Math.cos(t),p.ty+Math.sin(t)])}]}}},
 inverseKinematics:{title:'Inverse kinematics: 2-link planar arm',params:[P('l1','Link 1 length l₁',0.1,1,0.01,0.4,'m'),P('l2','Link 2 length l₂',0.1,1,0.01,0.3,'m'),P('px','Target x',-1,1,0.01,0.5,'m'),P('py','Target y',-1,1,0.01,0.3,'m')],
  out:p=>{const r=Math.sqrt(p.px**2+p.py**2);const cos2=(r**2-p.l1**2-p.l2**2)/(2*p.l1*p.l2);if(Math.abs(cos2)>1)return[['Target unreachable','Distance '+f3(r,3)+' m exceeds reach '+f3(p.l1+p.l2,3)+' m']];const th2=Math.acos(cos2),th1a=Math.atan2(p.py,p.px)-Math.atan2(p.l2*Math.sin(th2),p.l1+p.l2*Math.cos(th2));const th1b=Math.atan2(p.py,p.px)+Math.atan2(p.l2*Math.sin(th2),p.l1+p.l2*Math.cos(th2));return[['Distance to target',f3(r,3)+' m'],['θ₁ (elbow down)',f3(th1a*180/Math.PI,2)+'°'],['θ₂ (elbow down)',f3(th2*180/Math.PI,2)+'°'],['θ₁ (elbow up)',f3(th1b*180/Math.PI,2)+'°'],['θ₂ (elbow up)',f3(-th2*180/Math.PI,2)+'°']]},
  plot:p=>{const r=Math.sqrt(p.px**2+p.py**2);const cos2=(r**2-p.l1**2-p.l2**2)/(2*p.l1*p.l2);if(Math.abs(cos2)>1)return{x:'x (m)',y:'y (m)',xr:[-1,1],yr:[-1,1],series:[{name:'target',color:C[5],dots:true,points:[[p.px,p.py]]}]};const th2=Math.acos(cos2),th1=Math.atan2(p.py,p.px)-Math.atan2(p.l2*Math.sin(th2),p.l1+p.l2*Math.cos(th2));const j1=[p.l1*Math.cos(th1),p.l1*Math.sin(th1)],j2=[j1[0]+p.l2*Math.cos(th1+th2),j1[1]+p.l2*Math.sin(th1+th2)];return{x:'x (m)',y:'y (m)',xr:[-0.8,0.8],yr:[-0.8,0.8],series:[{name:'arm',color:C[0],points:[[0,0],j1,j2]},{name:'target',color:C[1],dots:true,points:[[p.px,p.py]]}]}}},
 coContraction:{title:'Co-contraction and moment non-uniqueness',params:[P('M_net','Net joint moment M_net',-50,50,1,10,'N·m'),P('d1','Agonist moment arm d₁',0.01,0.2,0.001,0.05,'m'),P('d2','Antagonist moment arm d₂',0.01,0.2,0.001,0.04,'m'),P('F1_base','Agonist baseline F₁',0,500,1,100,'N')],
  out:p=>{const F2=(p.F1_base*p.d1-p.M_net)/Math.max(1e-6,p.d2);return[['Agonist force F₁',f3(p.F1_base,1)+' N'],['Antagonist force F₂ = (F₁d₁ − M)/d₂',F2>=0?f3(F2,1)+' N':'—(negative: adjust F₁)'],['Net moment F₁d₁ − F₂d₂',f3(p.F1_base*p.d1-Math.max(0,F2)*p.d2,2)+' N·m'],['Co-contraction index (F₁+F₂)/(2 max)',F2>=0?f3((p.F1_base+F2)/(2*Math.max(p.F1_base,F2)),3):'—']]},
  plot:p=>{const pts=range(0,500,50).map(F1=>{const F2=(F1*p.d1-p.M_net)/Math.max(1e-6,p.d2);return F2>=0?[F1,F2]:null}).filter(Boolean);return{x:'F₁ (N)',y:'F₂ (N)',series:[{name:'iso-moment curve F₁d₁−F₂d₂=M',color:C[0],points:pts},{name:'current',color:C[1],dots:true,points:[[p.F1_base,Math.max(0,(p.F1_base*p.d1-p.M_net)/p.d2)]]}]}}},
 // ── AML2060 corrected tool specs ──────────────────────────────────────────
 decimalDisplay:{title:'Decimal digital display resolution',params:[S('range','Full-scale range',['1 V','10 V','100 V','1000 V','10 mV','100 mV']),P('digits','Display digits n',1,6,1,3)],
  out:p=>{const rmap={'1 V':1,'10 V':10,'100 V':100,'1000 V':1000,'10 mV':0.01,'100 mV':0.1};const R=rmap[p.range]??10;const res=R/Math.pow(10,p.digits);return[['Full-scale range',p.range],['Digits n',String(p.digits)],['Resolution R/10ⁿ',f3(res,6)+' V'],['Resolution (mV)',f3(res*1e3,4)+' mV'],['% of full scale',f3(100*res/R,4)+' %']]},
  plot:p=>{const rmap={'1 V':1,'10 V':10,'100 V':100,'1000 V':1000,'10 mV':0.01,'100 mV':0.1};const R=rmap[p.range]??10;return{x:'digits n',y:'resolution (V)',series:[{name:'resolution R/10ⁿ',color:C[0],dots:true,points:range(1,6,5).map(n=>[n,R/Math.pow(10,n)])},{name:'selected',color:C[1],dots:true,points:[[p.digits,R/Math.pow(10,p.digits)]]}]}}},
 vibrationMotion:{title:'Displacement, velocity and acceleration in vibration',params:[P('A','Amplitude A',0.001,100,0.001,2,'mm'),P('f','Frequency f',0.1,1000,0.1,10,'Hz')],
  out:p=>{const w=2*Math.PI*p.f;return[['Angular frequency ω = 2πf',f3(w,3)+' rad/s'],['Peak velocity ωA',f3(w*p.A,3)+' mm/s'],['Peak acceleration ω²A',f3(w*w*p.A,3)+' mm/s²'],['Peak acceleration',f3(w*w*p.A/9810,4)+' g']]},
  plot:p=>{const w=2*Math.PI*p.f,T=1/p.f;return{x:'t (s)',y:'normalised (1 = peak)',yr:[-1.4,1.4],series:[fn(t=>Math.sin(w*t),0,2*T,'x/A (disp.)',C[0],300),fn(t=>Math.cos(w*t),0,2*T,'v/ωA (vel.)',C[1],300),fn(t=>-Math.sin(w*t),0,2*T,'−a/ω²A (accel.)',C[2],300)]}}},
 pneumaticGauge:{title:'Pneumatic back-pressure gauge',params:[P('Ps','Supply pressure Ps',1,500,1,100,'kPa'),P('Pb','Back pressure Pb',0,500,1,60,'kPa')],
  out:p=>{if(p.Ps<=0||p.Pb>p.Ps)return[['Invalid pressure','Back pressure must not exceed positive supply pressure.']];const r=p.Pb/p.Ps;return[['Pressure ratio Pb/Ps',f3(r,4)],['Back pressure Pb',f3(p.Pb)+' kPa'],['Supply pressure Ps',f3(p.Ps)+' kPa'],['Pressure drop Ps − Pb',f3(p.Ps-p.Pb,1)+' kPa']]},
  plot:p=>{if(p.Ps<=0||p.Pb>p.Ps)return null;return{x:'Pb (kPa)',y:'Pb/Ps',yr:[0,1],series:[fn(pb=>pb/p.Ps,0,p.Ps,'Pb/Ps',C[0]),{name:'current',color:C[1],dots:true,points:[[p.Pb,p.Pb/p.Ps]]}]}}},
 torsionMeter:{title:'Torsion meter — shaft torque from angular twist',params:[P('G','Shear modulus G',10,250,1,80,'GPa'),P('L','Gauge length L',0.01,1,0.01,0.3,'m'),P('theta','Twist angle θ',0.01,15,0.01,0.5,'°'),P('ro','Outer radius rₒ',1,200,0.5,20,'mm'),P('ri','Inner radius rᵢ (0 = solid)',0,199,0.5,0,'mm')],
  out:p=>{const ro=p.ro/1000,ri=Math.min(p.ri,p.ro-0.5)/1000,G=p.G*1e9,th=p.theta*Math.PI/180;const J=Math.PI/2*(Math.pow(ro,4)-Math.pow(ri,4));const T=G*J*th/p.L;return[['Polar moment J = π(rₒ⁴ − rᵢ⁴)/2',f3(J*1e12,4)+' mm⁴'],['Torque T = GJθ/L',f3(T,3)+' N·m'],['Shear stress at rₒ: Trₒ/J',f3(T*ro/J/1e6,3)+' MPa']]},
  plot:p=>{const ro=p.ro/1000,ri=Math.min(p.ri,p.ro-0.5)/1000,G=p.G*1e9,J=Math.PI/2*(Math.pow(ro,4)-Math.pow(ri,4));return{x:'θ (°)',y:'T (N·m)',series:[fn(th=>G*J*(th*Math.PI/180)/p.L,0,15,'T(θ)',C[0]),{name:'current',color:C[1],dots:true,points:[[p.theta,G*J*(p.theta*Math.PI/180)/p.L]]}]}}},
 pressureSelect:{title:'Pressure measurement instrument selection',textOnly:true,params:[S('range','Pressure range',['< 1 Pa (high vacuum)','1 Pa – 1 kPa (low pressure)','1 kPa – 1 MPa (process)','> 1 MPa (high pressure)']),S('medium','Fluid medium',['Gas (clean)','Liquid','Corrosive or aggressive','Vacuum / special'])],
  out:p=>{const tbl={'< 1 Pa (high vacuum)':{'Gas (clean)':'Ionisation gauge','Liquid':'McLeod gauge','Corrosive or aggressive':'Ionisation gauge (metal envelope)','Vacuum / special':'McLeod gauge or Pirani (> 10⁻⁵ mmHg)'},'1 Pa – 1 kPa (low pressure)':{'Gas (clean)':'Pirani gauge','Liquid':'Capacitance manometer','Corrosive or aggressive':'Capacitance manometer','Vacuum / special':'Pirani gauge'},'1 kPa – 1 MPa (process)':{'Gas (clean)':'Bourdon tube or dead-weight tester','Liquid':'Bourdon tube or diaphragm gauge','Corrosive or aggressive':'Sealed diaphragm transducer','Vacuum / special':'Differential pressure transducer'},'> 1 MPa (high pressure)':{'Gas (clean)':'Dead-weight tester or Bourdon tube','Liquid':'Strain-gauge transducer','Corrosive or aggressive':'Strain-gauge transducer (flush)','Vacuum / special':'Not applicable'}};return[['Recommended instrument',tbl[p.range]?.[p.medium]??'—'],['Pressure range',p.range],['Medium',p.medium]]},
  plot:()=>null},
 dac:{title:'DAC (digital-to-analogue) converter',params:[P('n','Resolution bits',1,16,1,8),P('Vref','Reference voltage Vref',0.5,15,0.1,5,'V'),P('code','Digital input code',0,65535,1,128)],
  out:p=>{const max=Math.pow(2,p.n)-1;const cod=Math.min(p.code,max);const Vout=cod*p.Vref/max;const lsb=p.Vref/max;return[['Analogue output',f3(Vout,4)+' V'],['Resolution (LSB)',f3(lsb*1000,4)+' mV'],['% of full scale',f3(100*cod/max,2)+' %'],['Max code',String(max)]];},
  plot:p=>{const max=Math.pow(2,p.n)-1;return{x:'digital code',y:'V_out (V)',series:[fn(c=>c*p.Vref/max,0,max,'V_out',C[0]),{name:'selected',color:C[1],dots:true,points:[[Math.min(p.code,max),Math.min(p.code,max)*p.Vref/max]]}]}}},
 leverBalance:{title:'Lever balance — moment equilibrium',params:[P('m','Known mass m',0.001,100,0.001,5,'kg'),P('l','Known-mass arm l',0.01,2,0.01,0.4,'m'),P('L','Unknown-force arm L',0.01,2,0.01,0.2,'m'),P('g','g',9.5,10,0.001,9.81,'m/s²')],
  out:p=>[['Moment from known mass m·g·l',f3(p.m*p.g*p.l,4)+' N·m'],['Unknown force F = m·g·l / L',f3(p.m*p.g*p.l/p.L,4)+' N'],['Equivalent mass F/g',f3(p.m*p.l/p.L,4)+' kg']],
  plot:p=>({x:'L (m)',y:'F (N)',series:[fn(L=>p.m*p.g*p.l/L,0.01,2,'F(L)',C[0]),{name:'current',color:C[1],dots:true,points:[[p.L,p.m*p.g*p.l/p.L]]}]})},
 deadWeight:{title:'Dead-weight tester — pressure from mass and piston',params:[P('d','Piston diameter d',1,100,0.1,20,'mm'),P('mk','Known mass mₖ',0,50,0.1,5,'kg'),P('ma','Additional mass mₐ',0,100,0.1,2,'kg'),P('g','g',9.5,10,0.001,9.81,'m/s²')],
  out:p=>{const A=Math.PI*(p.d/1000)**2/4;const P_=(p.mk+p.ma)*p.g/A;return[['Piston area A = πd²/4',f3(A*1e6,4)+' mm²'],['Total mass',f3(p.mk+p.ma,3)+' kg'],['Pressure P = (mₖ + mₐ)g/A',f3(P_/1e6,4)+' MPa'],['Pressure (kPa)',f3(P_/1e3,2)+' kPa']]},
  plot:p=>{const A=Math.PI*(p.d/1000)**2/4;return{x:'additional mass (kg)',y:'pressure (MPa)',series:[fn(ma=>(p.mk+ma)*p.g/A/1e6,0,100,'P(mₐ)',C[0]),{name:'current',color:C[1],dots:true,points:[[p.ma,(p.mk+p.ma)*p.g/A/1e6]]}]}}},
};

// Ordered keyword rules: [regex, spec id].  First match wins.
const RULES=[
 [/seven-segment/i,'sevenSegment'],[/vernier|micrometer/i,'vernier'],[/sine bar/i,'sineBar'],[/interferomet/i,'interferometer'],[/roughness/i,'roughness'],[/planimeter|monte carlo integ/i,'planimeter'],
 // dead-weight tester must precede mcleod so the dedicated spec is used
 [/dead.weight tester/i,'deadWeight'],[/mcleod/i,'mcleod'],
 // heat diffusion equation and energy balance must precede classifier/energy-balance rules
 [/heat diffusion equation/i,'heatDiffusionEq'],
 [/energy balance simulator/i,'energyBalance'],
 // radiation calculator for view factor must precede generic radiation/blackbody rule
 [/interactive radiation calculat/i,'viewFactor'],
 [/classifier|identify the (correct|error)|measurement classif/i,'classifier'],[/4.20 ?mA|transmitter/i,'transmitter'],[/decibel|binary/i,'decibel'],
 // decimal display resolution precedes generic ADC/DAC rule
 [/display resolution|decimal.*display|digital.*display.*resolution|digital resolution calculator/i,'decimalDisplay'],
 // DAC simulator gets its own spec
 [/\bdac simulator\b|\bdac\b.*simulator/i,'dac'],
 [/\b(adc|dac)\b|digital resolution|quantis|quantiz/i,'adc'],
 [/op-amp|amplifier|op amp/i,'opamp'],[/differentiator|integrator|signal operation/i,'signalOps'],[/\bcro\b|oscilloscope/i,'cro'],[/filter|cutoff|cut-off|low-pass|spectral filter/i,'lowpass'],
 [/encoder/i,'encoder'],[/strain.gauge|wheatstone|bridge|resistance change/i,'bridge'],[/capacitive/i,'capacitive'],[/potentiometer|divider/i,'divider'],[/diaphragm|cantilever/i,'diaphragm'],
 // pneumatic gauge gets its own spec before manometer rule
 [/pneumatic/i,'pneumaticGauge'],
 [/manometer|absolute, gauge|pressure conversion|pressure calculator/i,'manometer'],[/pressure-to-force|hydraulic load|load.cell/i,'pressureForce'],
 // torsion meter gets dedicated spec before general torque rule
 [/torsion meter/i,'torsionMeter'],
 [/torque|dynamometer|rotating shaft|power calculator/i,'torquePower'],
 // lever balance gets dedicated spec before generic lever/spring rule
 [/lever balance/i,'leverBalance'],
 [/lever|hooke|spring force|optical trap/i,'spring'],[/uncertainty|error propagation|power uncertainty/i,'uncertainty'],[/accuracy|precision/i,'accuracy'],[/calibration|regression|elastic modulus|least.squares|sensitivity calculator/i,'regression'],
 // instrument selection and motion calculator get dedicated specs before sampling rule
 [/instrument selection/i,'pressureSelect'],
 [/displacement.velocity|motion calculator/i,'vibrationMotion'],
 [/aliasing|sampling and|multichannel/i,'sampling'],[/emg/i,'emg'],[/neural excitation|activation dynamics/i,'firstOrder'],[/muscle architecture|muscle.tendon equilibrium|force sharing/i,'hill'],[/static joint equilibrium/i,'momentArm'],[/porous bone|bone architecture|bone density/i,'porousBone'],
 // noise amplification gets dedicated spec before convergence rule
 [/noise amplification/i,'noiseDiff'],
 [/functional elements/i,'functionalElements'],[/convergence of|numerical convergence|finite.difference/i,'convergence'],
 // PCA gets dedicated spec before generic correlation rule
 [/pca|dimensionality reduction/i,'pca'],[/pca|dimensionality/i,'correlation'],
 // AML2070 biomechanics tool specs — place before generic hyperelastic/carreau/etc. rules
 [/structural stiffness/i,'structuralStiffness'],
 [/mechanosensitive channel/i,'mechanoChannel'],
 [/fluid shear stimulation/i,'fluidShear'],
 [/sliding filament/i,'slidingFilament'],
 [/force.velocity relationship|hill.*force.velocity/i,'hillFV'],
 [/muscle power optim/i,'musclePower'],
 [/hollow bone beam/i,'hollowBone'],
 [/oscillatory shear index/i,'osi'],
 [/junction stiffness/i,'junctionStiffness'],
 [/multicellular mechanical network/i,'multicellularNet'],
 [/shape index.*rigidity|rigidity.*shape index/i,'shapeIndex'],
 [/overdamped numerical/i,'overdampedSim'],
 [/collective motion propagation/i,'collectiveMotion'],
 [/passive and active cardiac|cardiac tension/i,'cardiacTension'],
 [/wave reflection/i,'waveReflection'],
 [/blood composition/i,'bloodComposition'],
 [/continuity equation/i,'continuityEq'],
 [/fåhræus|fahraeus|f.hr.us effect/i,'fahraeus'],
 [/cell-rich core|plasma.layer model/i,'cellRichCore'],
 [/coordinate transformation|spatial.*transform|rotation.*translation/i,'spatialTransform'],
 [/inverse kinematics/i,'inverseKinematics'],
 [/co-contraction.*non-uniqueness|co.contraction/i,'coContraction'],
 [/seismic|frequency ratio|transmissib|frequency.response laboratory|second-order system|forced-mode resonance|resonance laboratory/i,'freq2'],[/frequency response of a first|phase-lag/i,'freq1'],
 [/overshoot|damping|mass.spring|mass–spring|second-order solution|logarithmic decrement|mechanical response|oscillator phase|energy exchange and phase|experimental damping/i,'secondOrder'],
 [/rlc/i,'rlc'],[/coupled oscillator/i,'coupled'],[/beat/i,'beats'],[/transient and steady|forced/i,'forced'],
 [/first-order response|thermometer|response simulator|time-delay|thermal cooling|cooling simulator|lumped|tank conservation/i,'firstOrder'],
 [/direction field|solution curve|family of solution|initial-condition|nonunique|general solution|superposition of solutions|exact equations|potential function|level curves|small-angle|linearization/i,'directionField'],
 [/logistic/i,'logistic'],[/trace.determinant|stability (map|classification)|phase portrait/i,'phasePlane'],[/numerical stability|euler.cauchy|stability explorer/i,'eulerStability'],
 [/characteristic.root|complex-root|higher-order root|particular-solution|root solution|logarithmic coordinate/i,'complexExp'],
 [/bernoulli distribution/i,'bernoulli'],[/binomial coefficient|combinatoric|pascal|collision/i,'combinatorics'],[/birthday/i,'birthday'],
 [/binomial-to-poisson|poisson limit|poisson/i,'poisson'],[/normal approximation|binomial|repeated trials|coin-toss/i,'binomial'],[/geometric distribution/i,'geometric'],
 [/memoryless|exponential distribution|waiting-time/i,'exponential'],[/uniform/i,'uniform'],[/gamma distribution/i,'gamma'],[/weibull/i,'weibull'],[/reliability/i,'series'],
 [/gaussian distribution|probability as area|normal|conditional gaussian|gaussian laboratory/i,'normal'],[/central limit/i,'clt'],[/law of large numbers/i,'lln'],[/monte carlo/i,'montecarlo'],
 [/bayes|sequential evidence|inference/i,'bayes'],[/venn|event algebra|addition theorem|double counting|conditional probability|independence|dependence and independence|total probability|sampling probability tree|probability balance/i,'venn'],
 [/correlation|joint pmf|covariance/i,'correlation'],[/chebyshev/i,'chebyshev'],[/expectation|balance point|probability mass explorer|pmf, pdf/i,'expectation'],[/transformation/i,'transform'],[/mgf|moment-generating/i,'mgf'],
 [/fourier synthesis|half-range|periodic pulse|convergence laboratory|fourier reconstruction|eigenfunction|orthogonality|discrete-to-continuous/i,'fourierSeries'],
 [/rectangular-pulse transform|gaussian transform|fourier transform/i,'fourierTransform'],[/convolution/i,'convolution'],[/exponential shifting|translation explorer|scaling explorer|laplace transform/i,'laplaceShift'],
 [/complex exponential/i,'complexExp'],[/bessel|cylindrical thermal/i,'bessel'],[/gaussian heat kernel|heat-kernel|heat kernel|green's function|spectral diffusion|diffusion laboratory|advection|space-time characteristic|cylindrical/i,'heatKernel'],
 [/two-dimensional laplace|laplace-equation field|circular harmonic|laplace equation simulator|eigenmode/i,'laplace2d'],
 [/standing-wave|d'alembert|wave/i,'wave'],[/heat equation|modal decay|internally heated|boundary-condition comparison|semi-infinite heat|physical behaviour comparison|pde classification|generation.consumption|nonlinear conservation|divergence|flux and surface|normal flux|variable-area pipe/i,'heatRod'],
 // AML2080 specific tool rules — must precede generic heat/radiation/transient rules
 [/energy balance simulator/i,'energyBalance'],
 [/heat diffusion equation/i,'heatDiffusionEq'],
 [/transient model explorer/i,'semiInfinite'],
 [/radiation calculat.*view|view.factor recip/i,'viewFactor'],
 [/grey.gas radiation calculator/i,'greyGas'],
 [/fourier conduction|fourier's law|plane-wall|geometry-based conduction|identify the correct heat diffusion/i,'planeWall'],
 [/thermal resistance/i,'resistanceNetwork'],
 [/transient-conduction|transient model/i,'lumped'],[/semi-infinite/i,'semiInfinite'],[/flat-plate|flat plate/i,'flatPlate'],[/internal-flow|pipe convection/i,'internalFlow'],[/natural-convection|natural convection/i,'natural'],
 [/dimensionless/i,'dimensionless'],[/lmtd/i,'lmtd'],[/ntu|effectiveness/i,'ntu'],[/view-factor|reciprocity/i,'viewFactor'],[/grey-gas|grey gas/i,'greyGas'],[/stefan|radiation/i,'blackbody'],
 [/stress.strain|stress–strain/i,'hyperelastic'],
 // biomechanics
 [/casson|plug/i,'casson'],[/carreau|newtonian versus|non-newtonian|microvascular viscosity|f[aå]hr(?:ae|æ)us|cell-rich core|blood composition/i,'carreau'],[/poiseuille|radius sensitivity|radius and hydraulic|wall shear stress|oscillatory shear|velocity profile|continuity equation/i,'poiseuille'],
 [/womersley|oscillatory planar|exact oscillatory/i,'womersley'],[/reynolds/i,'reynolds'],[/windkessel|low-pass filtering|cardiovascular low-pass/i,'windkessel'],
 [/laplace wall stress|ventricular wall stress|thick vessel wall|wall stress/i,'laplaceLaw'],[/pulse-wave|wave reflection/i,'pwv'],[/branching|murray/i,'murray'],[/resistance network|parallel vascular/i,'resistanceNet'],
 [/starling/i,'starling'],[/hydrostatic/i,'hydrostatic'],[/collapsible vein|heart valve|ventricular pumping|elastance|pressure–volume|pressure-volume/i,'windkessel'],
 [/afm|indentation/i,'hertz'],[/micropipette/i,'micropipette'],[/buckling/i,'buckling'],[/surface tension|polygonal cell|shape index|junction stiffness/i,'tension'],
 [/creep|relaxation|viscoelastic|hysteresis|overdamped numerical|fluid redistribution|collective motion/i,'viscoelastic'],[/oscillatory (rheology|tissue)|cellular rheology|rheology simulator/i,'oscRheology'],
 [/hyperelastic|nonlinear tissue|nonlinear (epithelial )?elasticity|linear versus nonlinear|fibre orientation|stretching|brain tissue shear|prestress|actin network|structural stiffness|cardiac tension|active epithelial|epithelial buckling|stress and strain|multicellular|cell–matrix|two-dimensional epithelial|mechanosensitive|fluid shear stimulation/i,'hyperelastic'],
 [/strain measures|volume-preserving|coordinate transformation/i,'strainMeasures'],
 [/muscle-force|co-contraction|hill|force–length|force-length/i,'hill'],[/moment arm|force and moment|joint moment|joint reaction/i,'momentArm'],
 [/inverted pendulum|swing-leg|froude/i,'pendulum'],[/spring–mass|spring-mass|walking versus running|grf|contact and flight|energy exchange/i,'springMass'],[/airborne|trajectory/i,'projectile'],
 [/gait/i,'gait'],[/centre of mass|center of mass/i,'com'],[/segment inertia/i,'segmentInertia'],[/inverse dynamics|forward dynamics|rotating link/i,'inverseDynamics'],
 [/centre of pressure|force plate/i,'cop'],[/joint (angle|kinematics)|inverse kinematics|joint-angle/i,'inverseDynamics'],[/model validation/i,'regression'],
 [/heat/i,'heatRod'],[/probability|distribution/i,'normal'],
];
Object.assign(specs,extraSpecs,aml2060Models);
specs.functionalElements.draw=(d,p)=>drawChain(d,specs.functionalElements.out(p));
specs.functionalElements.plot=()=>null;
// Some imported descriptions carry instructions addressed to whoever builds the tool
// ("Provide sliders for ...", "The tool should ..."). Those sentences are not reader content.
const authoring=/^(Create|Provide|Plot|Display|Add|Clearly|Use an?)|tool should/;
export const readerText=text=>String(text).split(/(?<=[.!?])\s+(?=[A-Z])/).filter(part=>!authoring.test(part.trim())).join(' ');
export function matchTool(title,description=''){
 const exact=overrideFor(title);if(exact)return exact;
 const t=title.toLowerCase();for(const [re,id] of RULES)if(re.test(t))return id;
 const d=(title+' '+description).toLowerCase();for(const [re,id] of RULES)if(re.test(d))return id;return null}

export function plotTicks(min,max){
 const target=(max-min)/4;
 if(!Number.isFinite(target)||target<=0)return [];
 const magnitude=10**Math.floor(Math.log10(target));
 const step=[1,2,2.5,5,10].map(factor=>factor*magnitude).find(size=>size>=target);
 if(!Number.isFinite(step)||step<=0)return [min,max];
 // Compare dimensionless grid indices. An absolute epsilon can create
 // millions of ticks for tiny domains (such as a nominally vertical jump).
 const first=Math.ceil(min/step-1e-9),last=Math.floor(max/step+1e-9);
 const count=Math.min(8,last-first+1);
 return Array.from({length:count},(_,i)=>+((first+i)*step).toPrecision(10));
}

function drawPlot(svg,spec,width=360,height=220){
 const NS='http://www.w3.org/2000/svg',mk=(tag,attrs,p=svg)=>{const el=document.createElementNS(NS,tag);for(const k in attrs)el.setAttribute(k,attrs[k]);p.append(el);return el};
 svg.replaceChildren();if(!spec)return;svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
 // The legend gets its own band above the axes so it never covers a curve.
 const named=(spec.series??[]).filter(s=>s.name&&s.points.length).slice(0,6),keys=[];let kx=0,rows=0;
 for(const s of named){const w=26+s.name.length*5.3;if(kx&&kx+w>width-16){kx=0;rows++}keys.push({s,x:8+kx,y:10+rows*14});kx+=w}
 const m={l:44,r:18,t:named.length?20+rows*14:10,b:42},H=height-m.t-m.b+(named.length?rows*14+10:0);height=m.t+H+m.b;svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
 let xs=[],ys=[];for(const s of spec.series??[])for(const [x,y] of s.points)if(Number.isFinite(x)&&Number.isFinite(y)){xs.push(x);ys.push(y)}
 if(spec.segments)for(const [[a,b],[c,d]] of spec.segments.list){xs.push(a,c);ys.push(b,d)}
 let [x0,x1]=spec.xr??[Math.min(...xs),Math.max(...xs)],[y0,y1]=spec.yr??[Math.min(0,...ys),Math.max(...ys)];
 if(spec.ymax!==undefined)y1=Math.min(y1,spec.ymax);if(spec.series?.some(s=>s.bars)&&!spec.xr){x0-=0.6;x1+=0.6}
 if(!Number.isFinite(x0)||!Number.isFinite(x1))[x0,x1]=[-1,1];
 if(!Number.isFinite(y0)||!Number.isFinite(y1))[y0,y1]=[-1,1];
 if(!(x1>x0)){x0-=1;x1+=1}if(!(y1>y0)){y0-=1;y1+=1}const pad=(y1-y0)*0.06;if(!spec.yr){y1+=pad;if(y0<0)y0-=pad}
 const tickText=v=>Math.abs(v)>=1e4||(Math.abs(v)<1e-2&&v)?v.toExponential(1):String(+v.toPrecision(4));
 m.l=Math.max(40,24+6*Math.max(0,...plotTicks(y0,y1).map(v=>tickText(v).length)));const W=width-m.l-m.r;
 const X=x=>m.l+(x-x0)/(x1-x0)*W,Y=y=>m.t+H-(y-y0)/(y1-y0)*H;
 mk('rect',{x:m.l,y:m.t,width:W,height:H,fill:'#05070c',stroke:'#1f2937'});
 for(const v of spec.xTicks??plotTicks(x0,x1)){mk('line',{x1:X(v),x2:X(v),y1:m.t,y2:m.t+H,stroke:'#111827'});const t=mk('text',{x:X(v),y:height-22,fill:'#94a3b8','font-size':10,'text-anchor':'middle'});t.textContent=+v.toPrecision(4)}
 for(const v of spec.yTicks??plotTicks(y0,y1)){mk('line',{x1:m.l,x2:m.l+W,y1:Y(v),y2:Y(v),stroke:'#111827'});const t=mk('text',{x:m.l-4,y:Y(v)+3,fill:'#94a3b8','font-size':10,'text-anchor':'end'});t.textContent=Math.abs(v)>=1e4||(Math.abs(v)<1e-2&&v)?v.toExponential(1):+v.toPrecision(4)}
 if(x0<0&&x1>0)mk('line',{x1:X(0),x2:X(0),y1:m.t,y2:m.t+H,stroke:'#334155'});if(y0<0&&y1>0)mk('line',{x1:m.l,x2:m.l+W,y1:Y(0),y2:Y(0),stroke:'#334155'});
 const lab=(s,x,y,anchor='middle',rot)=>{if(!s)return;const t=mk('text',{x,y,fill:'#cbd5e1','font-size':10.5,'text-anchor':anchor,...(rot?{transform:`rotate(-90 ${x} ${y})`}:{})});setSvgLabel(t,s)};
 lab(spec.x,m.l+W/2,height-6);lab(spec.y,11,m.t+H/2,'middle',true);
 const plot=mk('svg',{x:m.l,y:m.t,width:W,height:H,viewBox:`${m.l} ${m.t} ${W} ${H}`,overflow:'hidden'});
 const draw=(tag,attrs)=>mk(tag,attrs,plot);
 if(spec.heat){const {nx,ny,f,min,max}=spec.heat;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const x=x0+(i+0.5)/nx*(x1-x0),y=y0+(j+0.5)/ny*(y1-y0),v=Math.max(0,Math.min(1,(f(x,y)-min)/(max-min)));const r=Math.round(255*Math.min(1,v*1.8)),g=Math.round(255*Math.max(0,Math.min(1,v*1.6-0.4))),b=Math.round(255*Math.max(0,0.6-v));draw('rect',{x:X(x0+i/nx*(x1-x0)),y:Y(y0+(j+1)/ny*(y1-y0)),width:W/nx+0.5,height:H/ny+0.5,fill:`rgb(${r},${g},${b})`})}}
 if(spec.segments)for(const [[a,b],[c,d]] of spec.segments.list)draw('line',{x1:X(a),y1:Y(b),x2:X(c),y2:Y(d),stroke:spec.segments.color,'stroke-width':1.2});
 for(const s of spec.series??[]){const pts=s.points.filter(([x,y])=>Number.isFinite(x)&&Number.isFinite(y));if(!pts.length)continue;
  if(s.bars){const bw=Math.max(2,Math.min(28,W/Math.max(1,(x1-x0))*0.7));for(const [x,y] of pts)draw('rect',{x:X(x)-bw/2,y:Math.min(Y(y),Y(0)),width:bw,height:Math.abs(Y(0)-Y(y)),fill:s.color,opacity:0.85})}
  else if(s.dots){for(const [x,y] of pts)draw('circle',{cx:X(x),cy:Y(y),r:s.small?1.6:3.4,fill:s.color})}
  else if(s.fill){draw('path',{d:`M${X(pts[0][0])},${Y(0)}`+pts.map(([x,y])=>`L${X(x)},${Y(y)}`).join('')+`L${X(pts.at(-1)[0])},${Y(0)}Z`,fill:s.color,stroke:'none'})}
  else draw('path',{d:pts.map(([x,y],i)=>(i?'L':'M')+X(x).toFixed(1)+','+Y(y).toFixed(1)).join(''),fill:'none',stroke:s.color,'stroke-width':s.thick?6:2,'stroke-linecap':'round','stroke-linejoin':'round',...(s.faint?{'stroke-width':1.1,opacity:.7}:{}),...(s.dash?{'stroke-dasharray':'5 4'}:{})});
  }
 for(const {s,x,y} of keys){mk('rect',{x,y:y-4,width:12,height:3,fill:s.color.slice(0,7)});const t=mk('text',{x:x+16,y,fill:'var(--gallery-ink,#e2e8f0)','font-size':10});setSvgLabel(t,s.name)}
}

export function resolveToolId(block){
 // Revision models are explicit. Exact titles can correct obsolete imported assignments.
 const explicit=Object.hasOwn(specs,block.toolId)?block.toolId:null;
 if(explicit?.startsWith('rev')||explicit?.startsWith('aml'))return explicit;
 return overrideFor(block.title)??explicit??matchTool(block.title,(block.description??[]).join(' '));
}

// Render one imported tool block. Returns the root element.
export function mountTool(block,parent,e,prose){
 const id=resolveToolId(block);
 const wrap=e('figure',undefined,parent);wrap.className='notes-tool';
wrap.dataset.tool=id??'unmatched';wrap.classList.add('sim');
 const head=e('figcaption',undefined,wrap);e('small','Interactive tool',head);setHtmlLabel(e('strong',undefined,head),block.title.replace(/^\d+(\.\d+)*\.?\s+/,''));
 for(const t of block.intro??[])prose(t,wrap);
 const spec=id&&specs[id];
 if(spec){const p={};const body=e('div',undefined,wrap);body.className='sim-body';const graphic=e('div',undefined,body);graphic.className='sim-graphic';
  const panel=e('div',undefined,body);panel.className='sim-panel';const controls=e('div',undefined,panel);controls.className='tool-controls';const outs=e('dl',undefined,panel);outs.className='tool-outputs';
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','tool-plot');svg.setAttribute('role','img');svg.setAttribute('aria-label',spec.title);
  let animateInput;
  const extra=[];const update=()=>{outs.replaceChildren();for(const [k,v] of spec.out(p)){setHtmlLabel(e('dt',undefined,outs),k);e('dd',v,outs)}const pl=spec.plot(p);svg.style.display=pl||spec.draw?'':'none';if(spec.draw){svg.replaceChildren();svg.setAttribute('viewBox','0 0 360 230');spec.draw(spec.ownPen?svg:pen(svg),p)}else drawPlot(svg,pl);if(spec.extraPlots){const panels=spec.extraPlots(p);for(let i=0;i<panels.length;i++){if(!extra[i]){extra[i]=svg.cloneNode(false);extra[i].setAttribute('aria-label',panels[i].y);graphic.append(extra[i])}drawPlot(extra[i],panels[i],360,panels[i].height??220)}}};
  for(const q of spec.params){const row=e('label',undefined,controls);const name=e('span',undefined,row);setHtmlLabel(name,q.label);if(q.options){const sel=e('select',undefined,row);for(const o of q.options)e('option',o,sel).value=o;sel.value=q.v;p[q.k]=q.v;sel.onchange=()=>{p[q.k]=sel.value;update()};continue}
   const val=e('output',undefined,row);const r=e('input',undefined,row);r.type='range';r.min=q.min;r.max=q.max;r.step=q.step;r.value=q.v;p[q.k]=q.v;const show=()=>{val.textContent=String(+(+p[q.k]).toPrecision(4))+(q.unit?' '+q.unit:'')};show();r.oninput=()=>{p[q.k]=+r.value;show();update()};if(q.k===spec.animate)animateInput=r;}
  if(animateInput){
   const actions=e('div',undefined,panel);actions.className='sim-actions';
   const play=e('button','Play',actions),reset=e('button','Reset time',actions);
   play.type=reset.type='button';let frame,started=0,previous=0,initial=0;
   const stop=()=>{cancelAnimationFrame(frame);frame=undefined;play.textContent='Play';play.setAttribute('aria-pressed','false');};
   const seek=time=>{animateInput.value=String(time);animateInput.dispatchEvent(new Event('input'));};
   const tick=now=>{
    if(!wrap.isConnected||document.hidden){stop();return;}
    if(!started)started=now;
    if(now-previous>=65){const duration=+animateInput.max;seek((initial+(now-started)/1000)%duration);previous=now;}
    frame=requestAnimationFrame(tick);
   };
   play.setAttribute('aria-pressed','false');
   play.onclick=()=>{if(frame!==undefined){stop();return;}initial=+animateInput.value;started=previous=0;play.textContent='Pause';play.setAttribute('aria-pressed','true');frame=requestAnimationFrame(tick);};
   reset.onclick=()=>{stop();seek(+animateInput.min);};
   animateInput.addEventListener('pointerdown',stop);
   animateInput.addEventListener('keydown',stop);
  }
  graphic.append(svg);update();
  if(spec.textOnly){wrap.dataset.graphic='text-only';graphic.remove();}
  }
 else{e('p','This interactive tool could not be reconstructed as a working simulator; its original description is preserved below.',wrap).className='tool-missing'}
 for(const d of (block.description??[]).map(readerText).filter(Boolean))prose(d,parent).classList.add('tool-description');
 return wrap;
}
