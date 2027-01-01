// Offline, deterministic synthetic models. Plot contracts match the shared Academic Hub renderer.
const gaussian=(x,mu,sigma)=>Math.exp(-((x-mu)**2)/(2*sigma*sigma))/(sigma*Math.sqrt(2*Math.PI));
const calibration=(x,k)=>.1+.11*x+k*x*(x-20);
const load=(r,s)=>100*s/(s+r);
const residuals=[.02,.01,.01,.04,-.01];
const observed=[.12,.51,.91,1.34,1.69];
const fig=(section,title,x0,x1,y0,y1,xlabel,ylabel,caption,series,mode)=>({section,title,x0,x1,y0,y1,xlabel,ylabel,caption,series,mode});
export const figures=[
 fig(0,'Two readings constrain two unknowns',0,4,-2,6,'Unknown input x','Interfering quantity z','Synthetic equations y₁=2x+z=7 and y₂=x−z=2 intersect at (3,1). Parallel/coincident constraints would not identify both unknowns.',[{label:'z = 7−2x',fn:x=>7-2*x},{label:'z = x−2',fn:x=>x-2}]),
 fig(1,'Linear versus nonlinear sensitivity',0,10,0,10,'Input (mm)','Output (V)','The tangent slope changes for a quadratic sensor; the linear sensor has constant slope.',[{label:'Linear 0.5x',fn:x=>.5*x},{label:'Quadratic 0.1x²',fn:x=>.1*x*x}]),
 fig(1,'Hysteresis under opposite input histories',0,10,0,2.3,'Reference input (mm)','Indication (V)','Synthetic ascending and descending branches coincide at endpoints and differ in the interior. The separation is history-dependent, not random scatter.',[{label:'Ascending',fn:x=>.2*x-.1*Math.sin(Math.PI*x/10)},{label:'Descending',fn:x=>.2*x+.1*Math.sin(Math.PI*x/10)}]),
 fig(1,'Accuracy and precision are distinct',-4,6,0,.9,'Indication error (mm)','Probability density (1/mm)','Illustrative normalized error distributions; shifted narrow readings may be precise but biased, while centered broad readings are unbiased in mean but less precise.',[{label:'Centered, narrow σ=.5',fn:x=>gaussian(x,0,.5)},{label:'Biased, narrow σ=.5',fn:x=>gaussian(x,2,.5)},{label:'Centered, broad σ=1.5',fn:x=>gaussian(x,0,1.5)}]),
 fig(2,'Loading error versus meter resistance',0,100,0,100,'Meter/source resistance ratio','Magnitude of loading error (%)','For a fixed source resistance the error falls as 100/(1+r). A ratio of 99 limits ideal loading to 1%.',[{label:'Electrical divider',fn:r=>100/(1+r)}]),
 fig(3,'Same endpoint readings, different curvature',0,20,0,2.5,'Reference displacement (mm)','Indication (V)','All curves pass through (0,.1) and (20,2.3). Endpoint agreement cannot establish linearity in the interior.',[{label:'Affine',fn:x=>calibration(x,0)},{label:'Positive curvature',fn:x=>calibration(x,.004)},{label:'Negative curvature',fn:x=>calibration(x,-.004)}]),
 fig(4,'Residuals from an independent comparison line',0,4,-.05,.05,'Reading index (x=2i mm)','Residual (V)','Synthetic residuals against y=.1+.2x, not fitted residuals. The largest observed magnitude is .04 V at x=6 mm.',[{label:'Observed minus predicted',fn:i=>residuals[i]}],'bars')
];
export const labs=[
 {section:0,spec:['Identifiability: alternate possible input values','Measured channel y₁',2,10,.5,7,0,5,-8,10,(x,y)=>y-2*x,'Candidate x','Candidate z','Synthetic model y₁=2x+z. Every point on the line gives the same selected indication. A second independent relation is needed. Observe that varying y₁ translates the entire constraint.']},
 {section:1,spec:['Nonlinear sensor sensitivity','Quadratic coefficient (V/mm²)',.025,.2,.025,.1,0,10,0,20,(x,k)=>k*x*x,'Input (mm)','Output (V)','Synthetic response y=kx². Increasing k raises output and tangent slope 2kx. Compare slope at low and high input; one constant sensitivity is not valid.']},
 {section:1,spec:['Bias versus spread','Systematic offset (mm)',-2,2,.1,0,-6,6,0,.85,(x,b)=>gaussian(x,b,.5),'Indication error (mm)','Probability density (1/mm)','Synthetic Gaussian error with fixed σ=.5 mm. Moving the mean changes bias, not precision. Observe unchanged width and height.']},
 {section:2,spec:['Electrical loading','Source resistance (kΩ)',.5,5,.5,1,0,100,0,100,(r,s)=>load(r,s),'Meter resistance (kΩ)','Loading error (%)','Ideal low-signal equivalent model, not a physical experiment. Change source resistance; higher source resistance causes greater error at a fixed meter resistance.']},
 {section:3,spec:['Endpoint calibration and curvature','Curvature coefficient (V/mm²)',-.004,.004,.0005,.001,0,20,0,2.5,(x,k)=>calibration(x,k),'Displacement (mm)','Indication (V)','The perturbation kx(x−20) vanishes at both reference endpoints. Change k; inspect the midpoint deviation from 1.2 V.']},
 {section:4,spec:['Gain error in output-space residuals','Comparison slope (V/mm)',.17,.23,.005,.2,0,4,-.3,.3,(i,b)=>observed[i]-(.1+b*2*i),'Reading index (x=2i mm)','Residual (V)','Fixed synthetic readings; change the candidate slope while keeping intercept .1 V. Observe how a wrong slope introduces a trend in residuals.','bars']}
];
