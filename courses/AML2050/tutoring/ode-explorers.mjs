// Pure mathematical models; no DOM, dependencies, or external requests.
export function eulerModel(k,y0,n){
 n=Math.max(1,Math.round(n));const h=1/n,points=[{x:0,y:y0}];
 for(let j=1;j<=n;j++)points.push({x:j*h,y:points.at(-1).y*(1+k*h)});
 const exact=y0*Math.exp(k);return {points,exact,approx:points.at(-1).y,error:Math.abs(exact-points.at(-1).y)};
}
export function escapeModel(k,y0){
 const pole=k*y0===0?null:1/(k*y0);
 const left=pole!==null&&pole<0?pole:-Infinity,right=pole!==null&&pole>0?pole:Infinity;
 return {pole,left,right,value:t=>t>left&&t<right?y0/(1-k*y0*t):NaN};
}
export const explorers={
 euler:{title:'Exact solution versus Euler steps',purpose:'Understand how a local tangent prediction differs from a continuously changing rate.',params:[['k','Rate k',-2,2,.1,1],['y0','Initial state',-2,2,.1,1],['n','Step count',1,40,1,4]],observe:'Predict the sign and shape first. Increase the step count; compare the endpoint error. A sufficiently coarse step can cross zero even when the exact solution cannot.',model:p=>{const r=eulerModel(p.k,p.y0,p.n);return {title:'Local prediction and exact trajectory',caption:'The markers are Euler iterates connected by straight segments; the smooth curve solves the IVP exactly.',x0:0,x1:1,y0:Math.min(-1,...r.points.map(v=>v.y),r.exact)*1.1,y1:Math.max(1,...r.points.map(v=>v.y),r.exact)*1.1,xlabel:'x',ylabel:'y',mode:'line',series:[{label:'Exact',fn:x=>p.y0*Math.exp(p.k*x)},{label:'Euler approximation',fn:x=>{const i=Math.min(p.n-1,Math.floor(x*p.n)),a=r.points[i],b=r.points[i+1];return a.y+(b.y-a.y)*(x-a.x)*p.n}}],readout:'Exact y(1) = '+r.exact.toFixed(5)+' | Euler y(1) = '+r.approx.toFixed(5)+' | absolute error = '+r.error.toFixed(5),tex:'y(x)='+p.y0+'e^{'+p.k+'x}'};}},
 escape:{title:'Maximal solution interval explorer',purpose:'Distinguish finite-time escape from global existence and retain equilibrium solutions.',params:[['k','Rate k',-2,2,.1,1],['y0','Initial state',-2,2,.1,1]],observe:'Change the signs of k and y₀. The pole changes direction, while zero initial state always stays zero. Only the branch containing t=0 is plotted.',model:p=>{const r=escapeModel(p.k,p.y0),v=t=>{const y=r.value(t);return Number.isFinite(y)&&Math.abs(y)<=16?y:NaN};return {title:'The branch containing the initial point',caption:'Values beyond the maximal interval are excluded; near-pole values outside the vertical viewing range are not drawn.',x0:-3,x1:3,y0:-8,y1:8,xlabel:'t',ylabel:'y',mode:'line',series:[{label:'IVP solution',fn:v},{label:'Zero reference',fn:()=>0}],readout:r.pole===null?'Constant solution; interval is the real line.':'Pole t = '+r.pole.toFixed(4)+'; maximal interval '+(r.pole<0?'('+r.pole.toFixed(4)+', ∞)':'(−∞, '+r.pole.toFixed(4)+')'),tex:'y(t)=\\frac{'+p.y0+'}{1-('+p.k+')('+p.y0+')t}'};}}
};
