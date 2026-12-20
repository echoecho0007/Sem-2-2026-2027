// Original AML2050 plots: each fixed figure illustrates a distinct mathematical claim.
const pi=Math.PI,E=Math.exp,S=Math.sin,C=Math.cos;
const fact=n=>{let x=1;for(let k=2;k<=n;k++)x*=k;return x};
const bin=(n,k,p)=>fact(n)/fact(k)/fact(n-k)*p**k*(1-p)**(n-k);
const norm=(x,s=1)=>E(-x*x/(2*s*s))/(s*Math.sqrt(2*pi));
const sinc=x=>Math.abs(x)<1e-9?1:S(x)/x;
const line=(label,fn)=>({label,fn});
const fig=(section,title,caption,x0,x1,y0,y1,xlabel,ylabel,series,mode='line')=>({section,title,caption,x0,x1,y0,y1,xlabel,ylabel,series,mode});
const lab=(section,spec)=>({section,spec});
export const figures=[
[
fig(0,'Slope field for y′=y','Horizontal position does not affect slope; positive solutions grow, negative ones fall, and y=0 is an equilibrium.',-2,2,-2,2,'x','y',[line('Slope y',(x,y)=>y)],'field'),
fig(1,'Separated solution branches','The sign of the initial value is preserved by y′=y. The zero solution must be retained when dividing by y.',-2,1,-3,3,'x','y',[line('y₀=1',x=>E(x)),line('y₀=−1',x=>-E(x)),line('Equilibrium',()=>0)]),
fig(2,'Finite-time singularity','For y′=y², y(0)=1, the solution 1/(1−x) becomes unbounded at x=1. Its maximal interval containing zero is (−∞,1).',-2,.95,0,20,'x','y',[line('Initial-value solution',x=>1/(1-x))]),
fig(3,'Newton cooling toward equilibrium','The temperature difference decreases exponentially; the ambient temperature is the horizontal asymptote.',0,8,10,80,'Time','Temperature',[line('Body',t=>20+60*E(-.5*t)),line('Ambient',()=>20)])
],
[
fig(1,'Potential level sets','The equation dΦ=0 follows a level curve. For Φ=x²+y² the gradient points radially outward.',-2,2,-2,2,'x','y',[line('Radius 1',x=>Math.sqrt(1-x*x)),line('Radius 1 lower',x=>-Math.sqrt(1-x*x)),line('Radius 2',x=>Math.sqrt(4-x*x)),line('Radius 2 lower',x=>-Math.sqrt(4-x*x))]),
fig(2,'Exact equation: constant potential','For Φ=x²y+3x+2y²=13, the quadratic equation gives two possible branches where the discriminant is nonnegative.',-3,3,-5,5,'x','y',[line('Positive branch',x=>(-x*x+Math.sqrt(x**4-8*(3*x-13)))/4),line('Negative branch',x=>(-x*x-Math.sqrt(x**4-8*(3*x-13)))/4)]),
fig(3,'Integrating factor and original coefficients','For y dx+2x dy=0, μ=x⁻¹/² repairs exactness on x>0; it differs from the factor of the normalized linear equation.',.2,4,0,3,'x','μ(x)',[line('Form factor',x=>1/Math.sqrt(x)),line('Normalized linear factor',x=>Math.sqrt(x))]),
fig(4,'Transient and forced equilibrium','Solutions of y′+2y=4 approach the same equilibrium for different initial conditions.',0,4,-1,5,'x','y',[line('y₀=0',x=>2-2*E(-2*x)),line('y₀=5',x=>2+3*E(-2*x)),line('Steady value',()=>2)])
],
[
fig(1,'Characteristic roots and modes','Distinct real roots −1 and −3 produce decays on different time scales.',0,5,0,1,'t','Mode',[line('e⁻ᵗ',t=>E(-t)),line('e⁻³ᵗ',t=>E(-3*t))]),
fig(1,'Repeated-root basis','For a double root −1, e⁻ᵗ and te⁻ᵗ are independent; repeating the first mode does not create a basis.',0,6,0,1,'t','Mode',[line('e⁻ᵗ',t=>E(-t)),line('te⁻ᵗ',t=>t*E(-t))]),
fig(2,'Resonant growth','For y″+y=cos t, a particular response is (t/2)sin t. The envelope grows linearly in the undamped idealization.',0,20,-11,11,'t','y',[line('Response',t=>t*S(t)/2),line('Upper envelope',t=>t/2),line('Lower envelope',t=>-t/2)]),
fig(4,'Damping regimes compared','Unit natural frequency and initial displacement, zero initial velocity: no damping, critical damping and overdamping have different behavior.',0,10,-1.1,1.1,'ω₀t','x/x₀',[line('Undamped',C),line('Critical',t=>(1+t)*E(-t)),line('Overdamped',t=>E(-2*t)*(Math.cosh(Math.sqrt(3)*t)+2/Math.sqrt(3)*Math.sinh(Math.sqrt(3)*t)))])
],
[
fig(1,'Pascal row as subset counts','The row C(8,k) counts k-element subsets of eight distinguishable objects. The sum of the row is 2⁸.',0,8,0,75,'k','Count',[line('C(8,k)',k=>fact(8)/fact(k)/fact(8-k))],'bars'),
fig(1,'Ordered versus unordered selections','From eight objects, ordered r-selections count permutations; unordered selections divide by r!.',0,8,0,41000,'r','Count',[line('Permutations',r=>fact(8)/fact(8-r)),line('Combinations',r=>fact(8)/fact(r)/fact(8-r))],'bars'),
fig(2,'Inclusion–exclusion','Two event probabilities with overlap 0.2: the intersection must be subtracted once.',0,3,0,1,'Region','Probability',[line('A only, both, B only, neither',k=>[.2,.2,.3,.3][k])],'bars'),
fig(3,'Two dice: unequal sum counts','The 36 ordered outcomes induce a triangular distribution over the sums; the sums are not equiprobable.',2,12,0,7,'Sum','Ordered pairs',[line('Count',k=>6-Math.abs(k-7))],'bars')
],
[
fig(1,'Conditional sample-space normalization','The intersection has probability 0.15 in the full space; inside B of mass 0.3 it occupies one half.',0,2,0,1,'Region index','Probability',[line('Original masses',k=>[.15,.15,.7][k]),line('Conditional on B',k=>[.5,.5,0][k])],'bars'),
fig(2,'Bayesian likelihood comparison','With prior one half, increasing evidence likelihood ratio increases posterior monotonically.',0,10,0,1,'Likelihood ratio','Posterior',[line('Posterior',r=>r/(1+r)),line('Prior',()=>.5)]),
fig(2,'Machine fault posterior','The source with lower prior share can dominate after a defect is observed.',0,1,0,1,'Machine (0 or 1)','Probability',[line('Prior',k=>[.6,.4][k]),line('Posterior given defect',k=>[3/13,10/13][k])],'bars'),
fig(3,'Dependence under conditioning','Two fair coin flips are independent before observing equality, but are perfectly linked conditional on equality.',0,3,0,.55,'HH, HT, TH, TT','Mass',[line('Unconditional',()=>.25),line('Given equality',k=>[.5,0,0,.5][k])],'bars')
],
[
fig(1,'A discrete distribution and its CDF','PMF has isolated masses at −1,0,3; the CDF jumps by each mass at its support point.',-1,3,0,1,'x','Probability',[line('Mass',k=>k===-1||k===3?.25:k===0?.5:0),line('CDF',k=>k<0?.25:k<3?.75:1)],'bars'),
fig(2,'Expected squared error','For X of mean 1 and variance 2, E[(X−a)²]=2+(a−1)²; its unique minimum is at the mean.',-2,4,0,12,'a','Mean squared error',[line('Loss',a=>2+(a-1)**2)]),
fig(3,'Binomial mass and mean','The binomial distribution with n=10,p=0.3 concentrates around its mean np=3.',0,10,0,.35,'k','Mass',[line('Binomial',k=>bin(10,k,.3))],'bars'),
fig(4,'Poisson rare event approximation','The Poisson law with λ=2 closely approximates a binomial count with n=100,p=0.02 at small k.',0,10,0,.32,'k','Mass',[line('Binomial',k=>bin(100,k,.02)),line('Poisson',k=>E(-2)*2**k/fact(k))],'bars')
],
[
fig(1,'Density and cumulative area','For X uniform on [0,2], the CDF grows linearly over the support while the density is constant.',-1,3,0,1.1,'x','Density / cumulative probability',[line('PDF',x=>x>=0&&x<=2?.5:0),line('CDF',x=>Math.max(0,Math.min(1,x/2)))]),
fig(2,'Exponential survival and CDF','Survival and cumulative failure probability sum to one. Constant rate does not mean constant density.',0,8,0,1,'t','Probability',[line('Survival',t=>E(-.5*t)),line('CDF',t=>1-E(-.5*t))]),
fig(3,'Normal spread with equal total area','A larger standard deviation lowers the peak and widens the same unit mass.',-6,6,0,.85,'x','Density',[line('σ=0.5',x=>norm(x,.5)),line('σ=2',x=>norm(x,2))]),
fig(4,'Non-monotone variable transformation','Squaring X uniform on [−2,1] gives two inverse branches for 0<Y<1, one branch for 1<Y<4. CDF remains continuous.',0,4,0,1,'y','CDF',[line('Fᵧ',y=>y<=1?2*Math.sqrt(y)/3:(1+Math.sqrt(y))/3)])
],
[
fig(1,'Gradient vectors point uphill','For φ=x²+y², ∇φ=(2x,2y). The arrow field points away from the minimum.',-2,2,-2,2,'x','y',[line('Gradient',(x,y)=>[2*x,2*y])],'vector'),
fig(2,'Outward flux and local divergence','For J(x)=x², local divergence is 2x, the rate of growth of flux per unit length.',0,3,0,9,'x','J and derivative',[line('Flux J',x=>x*x),line('Divergence',x=>2*x)]),
fig(3,'Diffusion down a concentration gradient','For c=e⁻ˣ², Fick flux J=2x e⁻ˣ² for D=1 points out from the center.',-3,3,-1,1.2,'x','c, J',[line('Concentration',x=>E(-x*x)),line('Flux',x=>2*x*E(-x*x))]),
fig(4,'Well-mixed tank mass balance','Pure inflow dilutes a fixed-volume tank; its concentration decays exponentially.',0,30,0,3,'Time (min)','Concentration (g/L)',[line('c(t)',t=>3*E(-t/10))])
],
[
fig(1,'Hyperbolic characteristic families','For uₜₜ=c²uₓₓ with c=1, information travels along x±t=constant.',-3,3,0,3,'x','t',[line('Rightward',x=>x+1),line('Leftward',x=>1-x),line('Rightward shifted',x=>x+2),line('Leftward shifted',x=>2-x)]),
fig(2,'Traveling wave profile','A right-going Gaussian travels by translation, retaining shape and amplitude.',-5,5,0,1.1,'x','u',[line('t=0',x=>E(-x*x)),line('t=2',x=>E(-((x-2)**2)))]),
fig(3,'Splitting of initial displacement','Zero initial velocity gives equal left and right traveling contributions.',-5,5,0,1.1,'x','u',[line('Initial',x=>E(-x*x)),line('At t=2',x=>(E(-((x-2)**2))+E(-((x+2)**2)))/2)]),
fig(4,'High-frequency diffusion decays faster','Heat modes with wavenumbers 1 and 3 decay at rates 1 and 9 for diffusivity one.',0,3,0,1,'t','Amplitude',[line('k=1',t=>E(-t)),line('k=3',t=>E(-9*t))])
],
[
fig(1,'Boundary values versus boundary slopes','Two linear profiles can have identical Neumann slope but different additive constants.',0,1,-1,3,'x','u',[line('u=x',x=>x),line('u=x+1',x=>x+1),line('u=x−1',x=>x-1)]),
fig(2,'Harmonic saddle sections','For u=x²−y², the horizontal axis section is convex and the vertical axis section concave; their second derivatives cancel.',-2,2,-4,4,'Coordinate','u',[line('Along y=0',x=>x*x),line('Along x=0',x=>-x*x)]),
fig(3,'Dirichlet rectangle: modal attenuation','At fixed x=L/2, the first sine-mode amplitude rises from zero at the bottom to one at the top.',0,1,0,1,'y/H','u/T₀',[line('L=H',y=>Math.sinh(pi*y)/Math.sinh(pi)),line('Higher aspect H/L=2',y=>Math.sinh(2*pi*y)/Math.sinh(2*pi))]),
fig(4,'Mean-value property on a circle','At radius one, u=x²−y² becomes cos 2θ. Its angular mean is zero, equal to the center value.',0,2*pi,-1.1,1.1,'θ','u',[line('Boundary values',x=>C(2*x)),line('Mean',()=>0)])
],
[
fig(1,'Dirichlet eigenfunctions','Three distinct sine modes vanish at both endpoints. Their number of interior zeros distinguishes them.',0,1,-1.1,1.1,'x/L','X',[line('n=1',x=>S(pi*x)),line('n=2',x=>S(2*pi*x)),line('n=3',x=>S(3*pi*x))]),
fig(2,'Orthogonality integrand','The product sin(πx)sin(2πx) changes sign at the midpoint; its positive and negative integrals cancel.',0,1,-1.1,1.1,'x/L','X₁X₂',[line('Product',x=>S(pi*x)*S(2*pi*x)),line('Zero',()=>0)]),
fig(3,'Two-mode heat evolution','The third spatial mode decays nine times as rapidly as the first. Initial data combine both modes.',0,1,-1.5,4,'x/L','u',[line('t=0',x=>3*S(pi*x)-2*S(3*pi*x)),line('t=0.03',x=>3*S(pi*x)*E(-pi*pi*.03)-2*S(3*pi*x)*E(-9*pi*pi*.03))]),
fig(4,'Mixed and Neumann eigenfunctions','A mixed Dirichlet–Neumann mode has zero value at the left and zero slope at the right; a Neumann zero mode is constant.',0,1,-1.1,1.1,'x/L','X',[line('Mixed first mode',x=>S(pi*x/2)),line('Neumann first nonzero',x=>C(pi*x)),line('Neumann zero mode',()=>1)])
],
[
fig(1,'Orthogonal harmonics on a period','Frequency changes the number of oscillations; integer harmonics are mutually orthogonal over a complete period.',-pi,pi,-1.1,1.1,'x','Mode',[line('sin x',S),line('sin 2x',x=>S(2*x)),line('sin 3x',x=>S(3*x))]),
fig(2,'Fourier projection error','For the square wave, Parseval gives normalized mean-square error 1−(8/π²)Σ(2j+1)⁻², decreasing with retained odd harmonics.',1,20,0,.22,'Odd harmonics retained','Mean-square error',[line('Error',n=>{let v=0;for(let j=0;j<Math.floor(n);j++)v+=1/(2*j+1)**2;return 1-8/pi**2*v})]),
fig(3,'Parity and periodic extension','The even extension of f(x)=x on (0,1) is |x|; odd extension is x. They require different Fourier bases.',-1,1,-1,1,'x','f',[line('Even',Math.abs),line('Odd',x=>x)]),
fig(5,'Square-wave harmonic spectrum','Odd sine coefficients decrease as 4/(πn); even coefficients vanish.',1,15,0,1.35,'Harmonic n','bₙ',[line('Coefficient',n=>n%2?4/(pi*n):0)],'bars')
],
[
fig(1,'Pulse and transform zero crossings','A centered unit rectangle of half-width one has transform 2 sin k/k with zeros at nonzero integer multiples of π.',-12,12,-.6,2.1,'k','F(k)',[line('Transform',k=>2*sinc(k))]),
fig(2,'Translation preserves spectral magnitude','A shift by one multiplies a real even transform by exp(−ik). Real and imaginary parts oscillate while magnitude remains unchanged.',-6,6,-2.1,2.1,'k','Spectrum',[line('Magnitude',k=>Math.abs(2*sinc(k))),line('Real',k=>2*sinc(k)*C(k)),line('Imaginary',k=>-2*sinc(k)*S(k))]),
fig(3,'Gaussian transform widths','For f=e⁻ᵃˣ², increasing a narrows f and broadens the normalized transform exp(−k²/(4a)).',-8,8,0,1.1,'k','F(k)/F(0)',[line('a=0.5',k=>E(-k*k/2)),line('a=2',k=>E(-k*k/8))]),
fig(5,'Gaussian diffusion kernel','Normalized Gaussian kernels spread with time while retaining integral one.',-5,5,0,1.1,'x','Kₜ',[line('t=0.1',x=>E(-x*x/.4)/Math.sqrt(.4*pi)),line('t=1',x=>E(-x*x/4)/Math.sqrt(4*pi))])
],
[
fig(1,'Transform convergence on the real s-axis','For f(t)=e²ᵗ, its Laplace integral converges only for s>2. F(s)=1/(s−2).',2.1,8,0,10,'s','F(s)',[line('Convergent transform',s=>1/(s-2))]),
fig(2,'Time integration and differentiation','For a cosine input, its integral is sine and its derivative is negative sine. The initial value enters the derivative transform.',0,2*pi,-1.1,1.1,'t','Value',[line('f=cos t',C),line('Integral',S),line('Derivative',t=>-S(t))]),
fig(3,'Repeated-pole time response','A simple pole −1 gives e⁻ᵗ; a double pole gives te⁻ᵗ, which first rises then decays.',0,7,0,1,'t','Response',[line('Simple pole',t=>E(-t)),line('Repeated pole',t=>t*E(-t))]),
fig(4,'Step input and causal response','A first-order system with gain one half responds only after the input switches at t=2.',0,8,0,1.1,'t','Input / response',[line('Step',t=>t<2?0:1),line('Response',t=>t<2?0:(1-E(-2*(t-2)))/2)])
]
];
export const additionalLabs=[
[lab(1,['Logistic equilibrium and stability','Initial y₀',.2,4.8,.1,1,0,5,0,5.2,(t,a)=>5/(1+(5/a-1)*E(-2*t)),'t','y','Both equilibria bound trajectories starting in (0,5). The positive growth rate slows near carrying capacity.']),lab(2,['Finite-time blow-up','Initial y₀',.2,2,.1,1,0,.49,0,25,(t,a)=>a/(1-a*t),'t','y','For y′=y², the maximal forward interval ends at t=1/y₀. The plotted interval stays below all possible poles.'])],
[lab(3,['Integrating factor','Exponent a',.2,2,.1,1,.15,4,0,16,(x,a)=>x**a,'x','μ','For y′+(a/x)y=0 on x>0, the normalized linear integrating factor is x^a.']),lab(4,['Linear forcing response','Decay coefficient p',.2,3,.1,1,0,8,0,5.2,(t,a)=>(1-E(-a*t))/a,'t','y','Zero-initial-value response to unit constant forcing in y′+py=1; steady value is 1/p.'])],
[lab(2,['Forced oscillator amplitude','Damping ratio',.05,.8,.05,.15,0,2.5,0,11,(w,a)=>1/Math.sqrt((1-w*w)**2+(2*a*w)**2),'ω/ω₀','Gain','Steady harmonic response normalized by static gain; damping limits the peak.']),lab(4,['Repeated-root response','Decay rate',.2,2,.1,1,0,10,0,2,(t,a)=>t*E(-a*t),'t','y','The t factor arises from root multiplicity; the peak occurs at 1/a.'])],
[lab(1,['Combination counts','Number of objects',2,12,1,8,0,12,0,1000,(k,n)=>k>n?0:fact(n)/(fact(k)*fact(n-k)),'k','C(n,k)','The full row counts all subsets; its total is 2^n.','bars']),lab(2,['Union probability with overlap','P(A∩B)',0,.4,.025,.2,0,3,0,1,(k,a)=>[.4-a,a,.5-a,.1+a][k],'Region index','Mass','A only, both, B only, neither. The masses are nonnegative and sum to one.','bars'])],
[lab(2,['Evidence likelihood ratio','Prior probability',.05,.95,.05,.3,0,10,0,1,(r,p)=>r*p/(r*p+1-p),'Likelihood ratio','Posterior','Bayes odds are prior odds multiplied by likelihood ratio.']),lab(3,['Conditional probability under dependence','Probability of agreement',.05,.95,.05,.5,0,3,0,.5,(k,p)=>[p/2,(1-p)/2,(1-p)/2,p/2][k],'HH,HT,TH,TT','Joint mass','Fair marginals can coexist with dependence; independence occurs at agreement probability 0.5.','bars'])],
[lab(2,['Squared-error minimization','Mean μ',-2,2,.1,0,-4,4,0,38,(a,m)=>1+(a-m)**2,'Candidate a','Expected loss','The minimum moves with the expectation; the minimum value is variance one.']),lab(4,['Poisson count model','Rate λ',.2,8,.2,2,0,20,0,1,(k,a)=>E(-a)*a**k/fact(k),'k','PMF','The expectation and variance both equal λ.','bars'])],
[lab(1,['Uniform density and support','Width b',.5,4,.1,2,0,5,0,2.1,(x,b)=>x<=b?1/b:0,'x','PDF','Area stays one even when the height exceeds one.']),lab(2,['Exponential reliability','Rate λ',.1,2,.1,.5,0,10,0,1,(t,a)=>E(-a*t),'t','Survival','Mean lifetime is 1/λ; survival declines monotonically.'])],
[lab(3,['Fickian concentration flux','Diffusivity D',.1,2,.1,1,-3,3,-1.8,1.8,(x,a)=>2*a*x*E(-x*x),'x','Flux','Increasing D increases flux magnitude, but does not change direction for fixed concentration.']),lab(4,['Thermal relaxation','Time constant τ',.5,5,.25,2,0,15,20,80,(t,a)=>20+60*E(-t/a),'Time','Temperature','The time constant controls the thermal relaxation rate.'])],
[lab(1,['Characteristic speed','Wave speed c',.25,3,.25,1,-4,4,0,6,(x,c)=>Math.abs(x)/c,'x','Travel time','The two branches t=|x|/c show the cone from a point source.']),lab(4,['Diffusion of a Gaussian','Time t',.01,2,.01,.3,-5,5,0,1.1,(x,t)=>E(-x*x/(1+4*t))/Math.sqrt(1+4*t),'x','u','A Gaussian initially exp(−x²) broadens with diffusivity one, conserving its total mass.'])],
[lab(1,['Neumann nonuniqueness','Additive constant',-2,2,.1,0,0,1,-2,3,(x,a)=>x+a,'x','u','Changing the additive constant preserves normal derivatives.']),lab(3,['Harmonic rectangle attenuation','Mode n',1,5,1,1,0,1,0,1,(y,n)=>Math.sinh(n*pi*y)/Math.sinh(n*pi),'y/H','Modal amplitude','Higher sine harmonics on the top boundary are attenuated more strongly in the interior.'])],
[lab(1,['Dirichlet mode shapes','Mode n',1,8,1,1,0,1,-1.1,1.1,(x,n)=>S(n*pi*x),'x/L','X','The nth mode has n−1 internal zeros and eigenvalue (nπ/L)².']),lab(4,['Standing wave','Time',0,2,.02,0,0,1,-1.1,1.1,(x,t)=>S(2*pi*x)*C(2*pi*t),'x/L','u','Second fixed-end mode oscillates without damping for wave speed one.'])],
[lab(2,['Fourier partial-sum error','Harmonics N',1,20,1,5,-pi,pi,-1.4,1.4,(x,n)=>{let a=0;for(let j=0;j<n;j++)a+=S((2*j+1)*x)/(2*j+1);return 4*a/pi-(x>0?1:x<0?-1:0)},'x','Error','Local error near a jump persists even when mean-square error decreases.']),lab(3,['Triangular wave approximation','Odd modes',1,20,1,4,-pi,pi,0,3.4,(x,n)=>{let v=pi/2;for(let j=0;j<n;j++){let k=2*j+1;v-=4*C(k*x)/(pi*k*k)}return v},'x','Sₙ','The even periodic extension of |x| has coefficients decaying like 1/n².'])],
[lab(2,['Gaussian Fourier width','Gaussian parameter a',.25,3,.25,1,-10,10,0,1.1,(k,a)=>E(-k*k/(4*a)),'k','Normalized transform','Narrowing the physical Gaussian broadens its spectrum.']),lab(5,['Heat kernel evolution','Time t',.1,3,.1,.5,-6,6,0,1,(x,t)=>E(-x*x/(4*t))/Math.sqrt(4*pi*t),'x','Kₜ','Kernel integrates to one and its variance is 2t.'])],
[lab(2,['Exponential shift','Growth parameter b',-2,2,.1,0,2.1,8,0,10,(s,b)=>1/(s-b),'s','F(s)','F(s)=1/(s−b) in its convergence region. Increasing b shifts the pole to the right.']),lab(3,['Convolution of two exponentials','Decay rate a',.2,2,.1,1,0,10,0,2,(t,a)=>t*E(-a*t),'t','Response','Convolving e^(−at) with itself gives te^(−at), corresponding to a squared transform denominator.'])]
];
