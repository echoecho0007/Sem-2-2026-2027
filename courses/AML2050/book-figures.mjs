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


// Further fixed figures; original first four figure IDs remain unchanged.
const comb=(n,k)=>k<0||k>n?0:fact(n)/(fact(k)*fact(n-k));
const erfc=z=>{const t=1/(1+.3275911*Math.abs(z));const erf=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*E(-z*z);return z<0?1+erf:1-erf};
const extraFigures=[
[
fig(0,'Nonautonomous slope field y′=x','Every point in one vertical column has the same slope; the resulting curves are translated parabolas.',-3,3,-3,3,'x','y',[line('Slope x',(x,y)=>x)],'field'),
fig(1,'Logistic equilibria and attraction','The phase-line velocity y(1−y) changes sign at 0 and 1. Below and above the positive equilibrium, trajectories approach it from opposite sides.',-.5,1.5,-.8,.35,'Population y','Growth rate',[line('y(1−y)',x=>x*(1-x)),line('Zero rate',()=>0)]),
fig(1,'Logistic trajectories below and above capacity','For carrying capacity one and growth constant one, initial values 0.2 and 2 approach the stable equilibrium without crossing.',0,7,0,2.1,'t','Population',[line('y₀=0.2',t=>1/(1+4*E(-t))),line('y₀=2',t=>1/(1-.5*E(-t))),line('Equilibrium',()=>1)]),
fig(2,'Waiting-time nonuniqueness','For y′=2√|y| and y(0)=0, solutions may remain zero until a chosen waiting time and then follow (t−a)².',0,3,0,9,'t','y',[line('a=0',t=>t*t),line('a=1',t=>Math.max(0,t-1)**2),line('a=2',t=>Math.max(0,t-2)**2)]),
fig(0,'Local approximation by the tangent','The exact solution eˣ from y(0)=1 and its tangent 1+x agree to first order near zero but diverge away from it.',-.8,1.3,0,4,'x','y',[line('Exact',x=>E(x)),line('Tangent',x=>1+x)]),
fig(3,'Cooling time in dimensionless coordinates','After scaling time by k and temperature excess by its initial value, every constant-ambient Newton cooling curve has the same decay e⁻ᵘ.',0,5,0,1.05,'Scaled time kt','Normalized excess',[line('e⁻ᵘ',x=>E(-x)),line('Half-excess',()=>.5)])
],
[
fig(1,'Potential gradient is normal to level curves','For Φ=x²+y², gradient arrows radiate away from the origin; they are perpendicular to circular contours.',-2,2,-2,2,'x','y',[line('∇Φ',(x,y)=>[2*x,2*y])],'vector'),
fig(1,'A closed form on a punctured plane','The field (−y/r²,x/r²) has zero curl away from the origin but circulates around it; its closed-circle integral is nonzero.',-2,2,-2,2,'x','y',[line('Angular field',(x,y)=>{let r=x*x+y*y;return r>1e-8?[-y/r,x/r]:[0,0]})],'vector'),
fig(3,'Why multiplying a linear ODE creates a derivative','For P=2, μ=e²ˣ; a homogeneous solution y=e⁻²ˣ makes the product μy identically one.',0,2,0,7,'x','Value',[line('μ',x=>E(2*x)),line('y',x=>E(-2*x)),line('μy',()=>1)]),
fig(4,'Growth under a negative linear coefficient','For y′−y=0, trajectories diverge exponentially rather than approaching each other; stability depends on the coefficient sign.',0,2,-1,8,'t','y',[line('y₀=1',t=>E(t)),line('y₀=0.5',t=>.5*E(t)),line('Zero solution',()=>0)]),
fig(5,'Bernoulli reciprocal transformation','For y′=y−y², y(0)=2, the nonlinear y evolves to 1 while the transformed v=1/y obeys the linear ODE v′+v=1.',0,5,0,2.1,'t','Value',[line('y',t=>1/(1-.5*E(-t))),line('v=1/y',t=>1-.5*E(-t))]),
fig(4,'RC charging: voltage and rate','A unit time-constant RC circuit driven by a unit step has normalized voltage 1−e⁻ᵗ and current proportional to e⁻ᵗ.',0,5,0,1.05,'t/RC','Normalized value',[line('Voltage',t=>1-E(-t)),line('Current',t=>E(-t))])
],
[
fig(0,'Two initial data, different trajectories','Solutions of y″+y=0 with the same displacement 1 but different initial velocities are not identical.',0,2*pi,-2,2,'t','y',[line('v₀=0',C),line('v₀=1',t=>C(t)+S(t)),line('v₀=−1',t=>C(t)-S(t))]),
fig(1,'Phase portrait of an undamped oscillator','The vector field (v,−x) produces closed orbits; speed direction is tangent to constant-energy circles.',-2,2,-2,2,'Displacement x','Velocity v',[line('State derivative',(x,v)=>[v,-x])],'vector'),
fig(4,'Damped oscillator phase field','The vector field (v,−x−0.6v) has inward spiraling trajectories; energy decreases whenever velocity is nonzero.',-2,2,-2,2,'Displacement x','Velocity v',[line('Damped state derivative',(x,v)=>[v,-x-.6*v])],'vector'),
fig(2,'Forced steady amplitude versus frequency','A unit natural-frequency oscillator with damping coefficient 0.2 or 0.8 has gain 1/√((1−ω²)²+(cω)²). Damping limits the resonance peak.',0,3,0,5.5,'Driving frequency ω','Gain',[line('c=0.2',w=>1/Math.sqrt((1-w*w)**2+(.2*w)**2)),line('c=0.8',w=>1/Math.sqrt((1-w*w)**2+(.8*w)**2))]),
fig(2,'Phase lag across a resonance','For positive damping 0.4 the steady harmonic response lags the drive by atan2(0.4ω,1−ω²), passing π/2 at ω=1.',0,3,0,3.3,'Driving frequency ω','Lag (radians)',[line('Phase lag',w=>Math.atan2(.4*w,1-w*w)),line('π/2',()=>pi/2)]),
fig(4,'Energy exchange in ideal oscillation','For unit displacement released from rest, x=cos t; kinetic and potential energies exchange while total energy is constant.',0,2*pi,0,.55,'t','Energy',[line('Kinetic',t=>.5*S(t)**2),line('Potential',t=>.5*C(t)**2),line('Total',()=>.5)])
],
[
fig(0,'Sample space of two coin tosses','Four mutually exclusive outcomes form the elementary sample space. Heads count groups them into three event classes.',0,2,0,.6,'Number of heads','Probability',[line('Count mass',k=>bin(2,k,.5))],'bars'),
fig(1,'Combinatorial growth of the power set','Every n-element set has 2ⁿ subsets: each element is independently selected or not selected.',0,10,0,1050,'n','Subsets',[line('2ⁿ',n=>2**n)],'bars'),
fig(1,'Factorial counts with identical labels','For six objects, permutation count 6!/(r!(6−r)!) counts distinct arrangements with r identical A labels and the remainder B.',0,6,0,22,'Number of A labels','Arrangements',[line('C(6,r)',r=>comb(6,r))],'bars'),
fig(1,'Distributing identical objects into bins','For three identical objects and m labeled bins, stars and bars gives C(m+2,3) allocations.',1,8,0,125,'Number of bins','Allocations',[line('C(m+2,3)',m=>comb(m+2,3))],'bars'),
fig(2,'Union and intersection bounds','For P(A)=0.6 and P(B)=0.5, overlap q must lie from 0.1 to 0.5. The union 1.1−q stays between 0.6 and 1.',.1,.5,0,1.05,'Overlap q','Probability',[line('Union',q=>1.1-q),line('Intersection',q=>q)]),
fig(3,'Complement avoids long case sums','In three independent fair tosses, at least one head has probability 1−(1/2)³. The zero-head event and its complement exhaust the sample space.',0,1,0,1,'Event (0 none, 1 at least one)','Probability',[line('Complement partition',i=>i?7/8:1/8)],'bars')
],
[
fig(1,'Conditional probabilities on a branch','For two draws without replacement from 3 red and 2 blue, the second-draw red probability is 1/2 after red and 3/4 after blue.',0,1,0,1,'First draw (0 red, 1 blue)','P(second red | first)',[line('Without replacement',i=>i?.75:.5),line('Original marginal',()=>.6)],'bars'),
fig(1,'Total probability as a mixture','For two sources with conditional event rates 0.1 and 0.8, varying the first-source share p changes the marginal linearly to 0.8−0.7p.',0,1,0,1,'Prior p of source 1','P(event)',[line('Mixture',p=>.8-.7*p),line('Source 1',()=>.1),line('Source 2',()=>.8)]),
fig(2,'Bayesian base-rate effect','A positive test with sensitivity 0.9 and false-positive rate 0.1 has posterior 0.9p/(0.9p+0.1(1−p)); a rare condition can still have a low posterior.',0,1,0,1,'Prior probability p','Posterior after positive',[line('Posterior',p=>.9*p/(.9*p+.1*(1-p))),line('Prior',p=>p)]),
fig(2,'Sequential evidence multiplies odds','Starting with odds 1:9, each independent observation conditional on the hypothesis having likelihood ratio 3 multiplies the odds by 3.',0,5,0,1,'Evidence count','Posterior',[line('Posterior',n=>3**n/(9+3**n))],'bars'),
fig(3,'Independence imposes a product constraint','With P(A)=0.6, possible P(A∩B) is bounded by max(0,p−0.4) and min(0.6,p), and independence selects 0.6p.',0,1,0,.65,'P(B)=p','Joint probability',[line('Lower bound',p=>Math.max(0,p-.4)),line('Upper bound',p=>Math.min(.6,p)),line('Independent',p=>.6*p)]),
fig(3,'Pairwise does not imply mutual independence','Let X,Y be independent fair bits and Z=X XOR Y. Four allowed triples have mass 1/4 while the other four have zero mass; mutual independence would give 1/8 each.',0,7,0,.3,'Binary triple index','Mass',[line('XOR model',i=>[0,3,5,6].includes(i)?.25:0),line('Mutually independent',()=>.125)],'bars')
],
[
fig(0,'Normalize relative mass weights','Weights 1,2,3 on values 1,2,3 become probabilities 1/6,2/6,3/6. The masses, not the weights, sum to one.',1,3,0,.55,'Value','Probability',[line('Normalized mass',k=>k/6)],'bars'),
fig(1,'CDF of a fair die','The CDF is a staircase; each integer threshold includes all masses at or below it.',0,7,0,1.05,'Threshold x','F(x)',[line('CDF',x=>Math.max(0,Math.min(1,Math.floor(x)/6)))]),
fig(2,'Variance from a two-point distribution','A Bernoulli variable with parameter p has variance p(1−p), highest at p=1/2 and zero at deterministic endpoints.',0,1,0,.27,'Success probability p','Variance',[line('p(1−p)',p=>p*(1-p))]),
fig(3,'Geometric waiting time','With success probability 0.3, the first-success trial count has decreasing mass 0.3(0.7)⁽ᵏ⁻¹⁾ on k≥1.',1,15,0,.33,'Trial k','Probability',[line('Geometric mass',k=>.3*.7**(k-1))],'bars'),
fig(4,'Sampling without replacement versus binomial','For population 10 with 4 successes, draw 5. Hypergeometric dependence concentrates the count more than independent Binomial(5,0.4).',0,5,0,.55,'Success count','Probability',[line('Hypergeometric',k=>comb(4,k)*comb(6,5-k)/comb(10,5)),line('Binomial',k=>bin(5,k,.4))],'bars'),
fig(2,'Independent sum uses convolution of masses','The sum of two independent fair Bernoulli variables has masses 1/4,1/2,1/4. This differs from the original 0/1 mass.',0,2,0,.55,'Sum k','Probability',[line('Sum of two',k=>bin(2,k,.5)),line('One variable',k=>k<=1?.5:0)],'bars')
],
[
fig(0,'A density is not a probability at a point','A uniform density on [0,0.25] has height four, yet its total probability is area one. Heights can exceed one.',-.1,.6,0,4.3,'x','Density',[line('Uniform density',x=>x>=0&&x<=.25?4:0)]),
fig(1,'Interval probability from a CDF difference','For F(x)=x² on [0,1], the probability 0.25<X≤0.75 is F(0.75)−F(0.25)=0.5.',0,1,0,1.05,'x','Cumulative probability',[line('F(x)=x²',x=>x*x),line('Lower CDF',()=>.0625),line('Upper CDF',()=>.5625)]),
fig(1,'A triangular density weights larger values','The density 2x on [0,1] increases with x, so its mean 2/3 is above the midpoint 1/2.',0,1,0,2.1,'x','Density',[line('2x',x=>2*x),line('Uniform reference',()=>1)]),
fig(2,'Memorylessness through survival ratios','For exponential rate 1, S(t+2)/S(2)=e⁻ᵗ equals the original survival curve; elapsed time does not change residual survival.',0,5,0,1.05,'Additional time t','Conditional survival',[line('S(t)',t=>E(-t)),line('S(t+2)/S(2)',t=>E(-(t+2))/E(-2))]),
fig(3,'Normal standardization and shift','Normal densities with common spread one and means −2 and 2 differ only by location. Subtracting the mean standardizes both to the same centered density.',-6,6,0,.43,'x','Density',[line('Mean −2',x=>norm(x+2)),line('Mean 2',x=>norm(x-2)),line('Standard normal',x=>norm(x))]),
fig(4,'Density after squaring a uniform variable','For X uniform on [−1,1], Y=X² has density 1/(2√y). It is unbounded near zero but its integral remains finite and equal to one.',.015,1,0,4.4,'y','Density',[line('fY(y)',y=>1/(2*Math.sqrt(y)))])
],
[
fig(0,'Inventory response to a constant net rate','A control volume with inflow 5, outflow 2 and source 1 gains four amount units per time; the inventory increases linearly.',0,5,0,25,'t','Inventory',[line('Q=3+4t',t=>3+4*t)]),
fig(1,'Nonzero flow with zero divergence','A uniform vector field transports through the control volume without local accumulation. Equal opposite boundary fluxes cancel.',-2,2,-2,2,'x','y',[line('Uniform flux',(x,y)=>[1,.3])],'vector'),
fig(2,'Net flux from a linear outward field','For J=2x on [−a,a], outward flux from both ends totals 4a. Larger control volumes accumulate a larger divergence integral.',0,3,0,12.5,'Half-length a','Total outward rate',[line('J(a)−J(−a)',a=>4*a)]),
fig(3,'Advection translates without smoothing','The profile exp(−(x−t)²) at t=0,1,2 moves right at unit speed with unchanged width and height.',-3,5,0,1.05,'x','Density',[line('t=0',x=>E(-x*x)),line('t=1',x=>E(-((x-1)**2))),line('t=2',x=>E(-((x-2)**2)))]),
fig(3,'Material coefficient inside the divergence','For D=1+x and u=x², the correct diffusion rate is 2+4x; treating D as constant misses the Dₓuₓ contribution.',0,2,0,11,'x','Instantaneous rate',[line('Correct (Duₓ)ₓ',x=>2+4*x),line('Incorrect Duₓₓ',x=>2+2*x)]),
fig(4,'Variable-volume dilution distinguishes mass and concentration','For M₀=10,V₀=50, inflow 3 and outflow 1, normalized mass decays as (50/(50+2t))¹/², concentration as the same ratio to power 3/2.',0,50,0,1.05,'Time (min)','Fraction of initial value',[line('Mass',t=>(50/(50+2*t))**.5),line('Concentration',t=>(50/(50+2*t))**1.5)])
],
[
fig(1,'Principal-part classification by discriminant','For A=C=1, B²−1 separates elliptic (negative), parabolic (zero) and hyperbolic (positive) coefficient choices.',-2,2,-1.2,3.2,'Mixed coefficient B','Discriminant',[line('B²−AC',b=>b*b-1),line('Zero threshold',()=>0)]),
fig(2,'Characteristic cone and finite speed','For a source at the origin, the ideal wave cone has sides x=±ct. The displayed graph uses t≥0 and c=1.',0,3,-3.2,3.2,'t','x',[line('Right boundary',t=>t),line('Left boundary',t=>-t)]),
fig(3,'Initial velocity creates a standing oscillation','For f=0 and g=cos x with c=1, u=cos x sin t. At a quarter period the displacement is cos x, despite initially zero displacement.',-pi,pi,-1.1,1.1,'x','Displacement',[line('t=0',()=>0),line('t=π/4',x=>C(x)/Math.sqrt(2)),line('t=π/2',C)]),
fig(3,'Heat diffusion increases Gaussian variance','With initial variance one and diffusivity one half, variance becomes 1+t. Profiles retain mass while spreading.',-5,5,0,.43,'x','Density',[line('t=0',x=>norm(x)),line('t=1',x=>norm(x,Math.sqrt(2))),line('t=3',x=>norm(x,2))]),
fig(4,'Heat mode squared energy decreases twice as fast as amplitude','For a unit-wavenumber heat mode at diffusivity one, amplitude e⁻ᵗ and normalized energy e⁻²ᵗ have different time scales.',0,4,0,1.05,'t','Normalized value',[line('Amplitude',t=>E(-t)),line('Squared energy',t=>E(-2*t))]),
fig(4,'Backward diffusion amplifies measurement noise','Over unit time, Fourier mode k is amplified by exp(k²) when attempting to reverse heat evolution. The log gain equals k².',0,6,0,37,'Wavenumber k','Natural log gain',[line('log amplification',k=>k*k)])
],
[
fig(1,'Fixed-temperature steady gradient','A rod with endpoint values 10 and 50 on length two has linear profile 10+20x, so curvature is zero and flux is constant.',0,2,0,55,'x','Temperature',[line('Steady profile',x=>10+20*x)]),
fig(2,'Poisson source can create an interior maximum','A uniformly generating unit-conductivity rod with zero endpoint values has profile 3x(2−x), whose interior peak is permitted because Δu≠0.',0,2,0,3.3,'x','Temperature',[line('Poisson solution',x=>3*x*(2-x))]),
fig(1,'Convective boundary is not ambient temperature','For left value 100, ambient 20 and unit length, the right endpoint depends on h/κ. The finite-coefficient surface temperature exceeds ambient.',0,10,0,105,'h/κ','Right surface temperature',[line('T(1)',r=>(100+20*r)/(1+r)),line('Ambient',()=>20)]),
fig(2,'Harmonic boundary oscillation on nested circles','For u=r²cos(2θ), every circular mean equals zero while oscillation amplitude decreases quadratically toward the center.',0,2*pi,-1.1,1.1,'θ','u',[line('r=1',t=>C(2*t)),line('r=1/2',t=>.25*C(2*t)),line('Mean',()=>0)]),
fig(3,'Boundary compatibility for pure Neumann data','For u″=2 on length three, the sum of outward derivatives must equal six. Allowed pairs lie on a line, not in the entire plane.',-2,8,-2,8,'Left outward derivative','Right outward derivative',[line('Compatible pairs',a=>6-a)]),
fig(4,'High harmonics penetrate less deeply','In a rectangle of width π and height one, normalized vertical factors sinh(ny)/sinh(n) for n=1 and 4 differ strongly inside.',0,1,0,1.05,'Height y','Normalized factor',[line('n=1',y=>Math.sinh(y)/Math.sinh(1)),line('n=4',y=>Math.sinh(4*y)/Math.sinh(4))])
],
[
fig(0,'A single product cannot fit arbitrary time evolution','For initial sin x+sin2x, heat evolution attenuates the second coefficient faster; the profile changes shape, not merely scale.',0,pi,-1.5,2,'x','u',[line('t=0',x=>S(x)+S(2*x)),line('t=0.5',x=>E(-.5)*S(x)+E(-2)*S(2*x))]),
fig(1,'Boundary spectra grow quadratically','Fixed-fixed eigenvalues on length π are n²; mixed fixed-free values are (n−1/2)² for n≥1.',1,8,0,66,'Mode number n','Eigenvalue',[line('Fixed-fixed',n=>n*n),line('Fixed-free',n=>(n-.5)**2)],'bars'),
fig(2,'Projection onto sine modes for a constant','For f=1 on (0,π), bₙ=2(1−(−1)ⁿ)/(nπ), so only odd harmonics contribute.',1,12,0,1.4,'Mode n','Coefficient',[line('bₙ',n=>2*(1-(-1)**n)/(n*pi))],'bars'),
fig(3,'Boundary lift and the decaying remainder','A rod with endpoint values 20 and 40 approaches S=20+20x; the initial sine-shaped excess decays without changing endpoints.',0,1,15,45,'x/L','Temperature',[line('Initial',x=>20+20*x+5*S(pi*x)),line('Later',x=>20+20*x+S(pi*x)),line('Steady',x=>20+20*x)]),
fig(4,'Insulated mean is preserved','The initial field 4+2cos(3x) on (0,π) approaches four as positive cosine modes decay, but the mean is unchanged.',0,pi,1.8,6.2,'x','Temperature',[line('t=0',x=>4+2*C(3*x)),line('t=0.2',x=>4+2*E(-1.8)*C(3*x)),line('Mean',()=>4)]),
fig(5,'Wave mode responds to initial displacement and velocity differently','For ω=2, unit initial displacement gives cos(2t), whereas unit initial velocity gives sin(2t)/2. The latter has initial derivative one.',0,2*pi,-1.1,1.1,'t','Modal amplitude',[line('Displacement data',t=>C(2*t)),line('Velocity data',t=>S(2*t)/2)])
],
[
fig(0,'Harmonic amplitude and phase','A cosine and its shifted copy have identical frequency and magnitude but distinct phase. Their sum has a different amplitude.',-pi,pi,-2,2,'x','Amplitude',[line('cos x',C),line('cos(x−π/3)',x=>C(x-pi/3)),line('Sum',x=>C(x)+C(x-pi/3))]),
fig(1,'The constant mode is the mean','For f=2+cos x−0.5sin2x, nonconstant harmonic contributions integrate to zero on a full period, leaving mean two.',-pi,pi,0,4,'x','Value',[line('f',x=>2+C(x)-.5*S(2*x)),line('Mean',()=>2)]),
fig(2,'Orthogonal projection energy budget','The normalized mean-square contributions of odd square-wave harmonics are 8/(π²n²); their sum is one.',1,13,0,.85,'n','Energy contribution',[line('Odd-mode energy',n=>n%2?8/(pi*pi*n*n):0)],'bars'),
fig(3,'Sawtooth versus triangular coefficient decay','For period 2π, ramp sine coefficient magnitudes are 2/n; the |x| cosine coefficients have magnitude 4/(πn²) at odd n and zero at even n.',1,15,0,2.1,'Harmonic n','Magnitude',[line('Ramp',n=>2/n),line('Triangle',n=>n%2?4/(pi*n*n):0)],'bars'),
fig(4,'Gibbs oscillations near a discontinuity','Square-wave sums with 5 and 25 odd harmonics have narrowing oscillations near zero; the relative overshoot is not removed just by adding terms.',-.75,.75,-1.4,1.4,'x','Partial sum',[line('5 odd harmonics',x=>Array.from({length:5},(_,i)=>S((2*i+1)*x)/(2*i+1)).reduce((a,b)=>a+b,0)*4/pi),line('25 odd harmonics',x=>Array.from({length:25},(_,i)=>S((2*i+1)*x)/(2*i+1)).reduce((a,b)=>a+b,0)*4/pi),line('Square wave',x=>Math.sign(x))]),
fig(5,'Periodic pulse frequency zeros','For a pulse of width 2π/3 in period 2π, cosine coefficients are 2sin(nπ/3)/(nπ), vanishing at multiples of three.',1,15,-.25,.65,'Harmonic n','Cosine coefficient',[line('aₙ',n=>2*S(n*pi/3)/(n*pi))],'bars')
],
[
fig(0,'Discretization of frequency by a finite period','The permitted wavenumbers have spacing π/L. Longer period L creates a denser frequency grid.',1,10,0,3.3,'Half-period L','Frequency spacing',[line('π/L',L=>pi/L)]),
fig(1,'Real odd profile and imaginary odd spectrum','For x exp(−x²), the transform is −i√π k exp(−k²/4)/2; the real part is zero.',-6,6,-.8,.8,'k','Transform component',[line('Imaginary part',k=>-Math.sqrt(pi)*k*E(-k*k/4)/2),line('Real part',()=>0)]),
fig(2,'Spatial derivatives emphasize high frequencies','For a Gaussian F(k)=√πexp(−k²/4), the first derivative magnitude is |kF|; the second is |k²F|, both suppressing the zero mode.',-7,7,0,3,'k','Normalized magnitude',[line('|F|/√π',k=>E(-k*k/4)),line('|kF|/√π',k=>Math.abs(k)*E(-k*k/4)),line('|k²F|/√π',k=>k*k*E(-k*k/4))]),
fig(3,'Exponential profile transforms to a rational spectrum','The even function exp(−2|x|) has transform 4/(4+k²), with no real zeros and slower tails than a Gaussian.',-10,10,0,1.05,'k','Transform',[line('Exponential profile spectrum',k=>4/(4+k*k)),line('Gaussian comparison',k=>E(-k*k/4))]),
fig(4,'Convolving rectangles produces a triangle','Two unit rectangles supported on [−1,1] have convolution equal to the overlap length max(0,2−|x|); its integral is four.',-3,3,0,2.1,'x','Height',[line('One rectangle',x=>Math.abs(x)<=1?1:0),line('Convolution',x=>Math.max(0,2-Math.abs(x)))]),
fig(5,'Heat multiplier acts as a frequency-dependent low-pass filter','At diffusivity one, the spectral multiplier exp(−k²t) increasingly suppresses large wavenumbers as time increases; k=0 is unchanged.',-5,5,0,1.05,'k','Multiplier',[line('t=0.1',k=>E(-.1*k*k)),line('t=0.5',k=>E(-.5*k*k)),line('t=1',k=>E(-k*k))])
],
[
fig(0,'Exponential weighting determines convergence','For f(t)=eᵗ, the integrand e⁻ˢᵗf(t) decays if s>1, stays constant at s=1, and grows if s<1.',0,5,0,13,'t','Weighted integrand',[line('s=2',t=>E(-t)),line('s=1',()=>1),line('s=0.5',t=>E(.5*t))]),
fig(1,'Time powers correspond to repeated inverse powers of s','For positive real s, the transforms of 1,t,t² are 1/s,1/s²,2/s³. Their large-s decay rates reflect their initial-time behavior.',.5,5,0,17,'s','Transform',[line('1/s',s=>1/s),line('1/s²',s=>1/(s*s)),line('2/s³',s=>2/s**3)]),
fig(2,'Sine and cosine transform numerators','At angular frequency 2, the one-sided transforms on positive real s are 2/(s²+4) and s/(s²+4). The numerator distinguishes the initial phases.',0,8,0,.55,'s','Transform',[line('Sine',s=>2/(s*s+4)),line('Cosine',s=>s/(s*s+4))]),
fig(3,'Damped oscillation from a complex pole pair','The inverse of (s+1)/((s+1)²+9) is e⁻ᵗcos3t. Its oscillations remain inside the exponential envelope.',0,7,-1.1,1.1,'t','Response',[line('Response',t=>E(-t)*C(3*t)),line('Upper envelope',t=>E(-t)),line('Lower envelope',t=>-E(-t))]),
fig(4,'Finite pulse response retains a decaying tail','For y′+y=H(t−1)−H(t−3), y(0)=0, the input stops at three but the state then decays continuously.',0,7,0,1.05,'t','Input / output',[line('Pulse',t=>t>=1&&t<3?1:0),line('State',t=>(t>=1?1-E(-(t-1)):0)-(t>=3?1-E(-(t-3)):0))]),
fig(5,'Half-line step heating profiles','For diffusivity one, erfc(x/(2√t)) is one at the driven boundary and tends to zero at infinity. The heated region spreads with √t.',0,7,0,1.05,'x','Normalized temperature',[line('t=0.25',x=>erfc(x)),line('t=1',x=>erfc(x/2)),line('t=4',x=>erfc(x/4))])
]
];
for(let i=0;i<figures.length;i++)figures[i].push(...extraFigures[i]);
