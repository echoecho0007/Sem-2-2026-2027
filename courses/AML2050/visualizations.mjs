const choose=(n,k)=>{let v=1;for(let j=1;j<=k;j++)v*= (n-j+1)/j;return v};
export const specs=[
['Separable solution family','Initial value',.2,2,.1,1,0,2,0,16,(x,a)=>a*Math.exp(x),'x','y','Solutions y = a exp(x) of y′ = y. Larger initial values scale the whole curve.'],
['Exact differential level set','Potential level',.5,4,.1,2,-2.2,2.2,-2.2,2.2,(x,a)=>Math.sqrt(Math.max(0,a-x*x)),'x','y','Upper and lower semicircles represent x²+y² = C; gradient is normal to each level curve.','circle'],
['Damped oscillator','Damping ratio',0,.95,.05,.2,0,12,-1.1,1.1,(x,a)=>Math.exp(-a*x)*(Math.cos(Math.sqrt(1-a*a)*x)+a/Math.sqrt(1-a*a)*Math.sin(Math.sqrt(1-a*a)*x)),'ω₀t','x/x₀','Underdamped free motion with initial displacement one and zero initial velocity.'],
['Binomial counting','Success probability',.05,.95,.05,.5,0,8,0,1,(x,a)=>choose(8,x)*a**x*(1-a)**(8-x),'k','P(X=k)','Eight independent trials. Each bar counts outcomes with k successes weighted by their probability.','bars'],
['Conditional probability','Prior P(A)',.05,.95,.05,.5,0,1,0,1,(x,a)=>.8*x/(.8*x+.2*(1-x)),'Prior P(A)','Posterior P(A|B)','Likelihoods P(B|A)=0.8 and P(B|not A)=0.2. The marker shows the posterior at the selected prior.','marker'],
['Binomial probability mass','Success probability',.05,.95,.05,.3,0,12,0,1,(x,a)=>choose(12,x)*a**x*(1-a)**(12-x),'k','P(X=k)','Twelve trials: the mass moves as p changes, with mean 12p.','bars'],
['Normal probability density','Standard deviation',.5,2,.1,1,-5,5,0,1,(x,a)=>Math.exp(-x*x/(2*a*a))/(a*Math.sqrt(2*Math.PI)),'x','Density','Mean zero. Larger standard deviation spreads the same unit area over a wider range.'],
['Well-mixed control volume','Q/V (per time)',.1,2,.1,.5,0,10,0,2,(x,a)=>2*(1-Math.exp(-a*x)),'Time','Concentration','Inflow concentration 2, initially pure solvent. Equal volume inflow and outflow give c′=(Q/V)(2−c).'],
['Traveling wave pair','Time',0,3,.05,0,-6,6,0,1.1,(x,a)=>(Math.exp(-((x-a)**2))+Math.exp(-((x+a)**2)))/2,'Position','Displacement','Initial Gaussian with zero initial velocity splits into two oppositely traveling waves (speed one).'],
['Steady rod boundary values','Right endpoint temperature',0,100,5,80,0,1,0,100,(x,a)=>20+(a-20)*x,'x/L','Temperature','The left endpoint is held at 20. A source-free steady rod has constant gradient.'],
['Heat equation eigenmode','Time',0,.3,.005,0,0,1,-1.1,1.1,(x,a)=>Math.sin(3*Math.PI*x)*Math.exp(-9*Math.PI*Math.PI*a),'x/L','u','Third Dirichlet mode, dimensionless diffusivity one. Endpoints remain zero.'],
['Fourier square-wave approximation','Odd harmonics',1,30,1,5,-Math.PI,Math.PI,-1.4,1.4,(x,a)=>{let s=0;for(let j=0;j<a;j++){let n=2*j+1;s+=Math.sin(n*x)/n}return 4*s/Math.PI},'x','Sₙ(x)','The square-wave Fourier sum develops narrower oscillations near discontinuities as more terms are added.'],
['Rectangular pulse spectrum','Half-width a',.25,2,.05,1,-12,12,-1,4.1,(x,a)=>Math.abs(x)<1e-10?2*a:2*Math.sin(a*x)/x,'Wavenumber k','F(k)','Transform 2 sin(ak)/k, with limit 2a at zero. Narrower spatial pulse gives wider spectrum.'],
['Delayed first-order response','Delay a',0,6,.1,3,0,10,0,.6,(x,a)=>x<a?0:(1-Math.exp(-2*(x-a)))/2,'Time','Response','Solution of y′+2y=H(t−a), y(0)=0. The forcing begins at the selected time.']
];
