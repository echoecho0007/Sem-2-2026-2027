import {wallFilms} from './models.mjs';
const requireValid=ok=>{if(!ok)throw new RangeError('Check the specified ranges, SI units and geometry.')};
const positive=a=>a.every(x=>Number.isFinite(x)&&x>0);
export function effectiveness(N,r,parallel=false){
 requireValid(Number.isFinite(N)&&N>=0&&r>=0&&r<=1&&Number.isFinite(r));
 if(parallel)return -Math.expm1(-N*(1+r))/(1+r);
 if(r===1)return N/(1+N);
 const d=-Math.expm1(-N*(1-r));
 return d/(1-r+r*d);
}
export function network(T,e,A){
 requireValid([T,e,A].every(a=>a.length===3&&positive(a))&&e.every(v=>v<=1));
 const F=A.map((a,i)=>A.map((b,j)=>i===j?0:(a+b-A[3-i-j])/(2*a)));
 requireValid(F.flat().every(x=>x>=0&&x<=1));
 const M=F.map((row,i)=>[...row.map((f,j)=>Number(i===j)-(1-e[i])*f),e[i]*5.670374419e-8*T[i]**4]);
 for(let i=0;i<3;i++){
  requireValid(Math.abs(M[i][i])>1e-14);
  const pivot=M[i][i];
  M[i]=M[i].map(v=>v/pivot);
  for(let j=0;j<3;j++)if(i!==j)M[j]=M[j].map((v,k)=>v-M[j][i]*M[i][k]);
 }
 const J=M.map(r=>r[3]),Q=F.map((r,i)=>A[i]*r.reduce((s,f,j)=>s+f*(J[i]-J[j]),0));
 return {F,J,Q};
}
export const analyses=[
 ['Wall and films','Area m²,Thickness m,k W/(m K),Hot h W/(m² K),Cold h W/(m² K),Hot K,Cold K',[1,.1,.5,10,20,350,290],'Steady source-free wall. Sum both film resistances and L/kA. Positive power flows from side 1 to 2.',(...v)=>{
 const {R,Q,T1,T2}=wallFilms(...v);return {'R (K/W)':R,'Power (W)':Q,'Face 1 (K)':T1,'Face 2 (K)':T2}}],
 ['Lumped validity','Volume m³,Area m²,k W/(m K),h W/(m² K),Heat capacity J/K,Initial K,Ambient K,Time s',[.001,.06,10,20,4000,360,300,1000],'Constant properties, convection only. Temperature withheld when Bi ≥ 0.1.',(V,A,k,h,C,Ti,Ta,t)=>{
 requireValid(positive([V,A,k,h,C,Ti,Ta])&&t>=0);
 const Bi=h*V/(A*k),tau=C/(h*A);
 return Bi>=.1?{Bi,decision:'Use spatial model'}:{Bi,'τ (s)':tau,'T (K)':Ta+(Ti-Ta)*Math.exp(-t/tau)}}],
 ['Isothermal plate','Speed m/s,Length m,ν m²/s,Pr,k W/(m K)',[4,.4,.000016,.7,.028],'Smooth plate, film properties. Transition assumed at Re=500000. Outside the selected range no prediction is reported.',(u,L,nu,Pr,k)=>{
 requireValid(positive([u,L,nu,Pr,k]));const Re=u*L/nu;
 if(Re>1e7||Pr<.6||Pr>60)return {Re,decision:'Outside range'};
 const Nu=(Re<5e5?.664*Math.sqrt(Re):.037*Re**.8-871)*Pr**(1/3);
 return {Re,Nu,'Mean h (W/m² K)':Nu*k/L}}],
 ['Exchanger rating','UA W/K,Hot capacity W/K,Cold capacity W/K,Hot inlet K,Cold inlet K',[2000,1000,2000,373,293],'Single pass. Compare both arrangements using ε times maximum duty. Constant capacities and no losses.',(UA,H,C,h,c)=>{
 requireValid(positive([H,C,h,c])&&h>=c&&UA>=0);
 const m=Math.min(H,C),N=UA/m,r=m/Math.max(H,C),eps=effectiveness(N,r),Q=eps*m*(h-c);
 return {NTU:N,Cr:r,'Counterflow ε':eps,'Counterflow W':Q,'Hot out K':h-Q/H,'Cold out K':c+Q/C,'Parallel W':effectiveness(N,r,true)*m*(h-c)}}],
 ['Three grey faces','T1 K,T2 K,T3 K,ε1,ε2,ε3,A1 m²,A2 m²,A3 m²',[600,400,300,.8,.7,.6,1,1,1],'Closed, planar diffuse faces. Areas must satisfy triangle inequalities. Solve radiosities by elimination. Check sum of outward rates.',(...x)=>{
 const {J,Q}=network(x.slice(0,3),x.slice(3,6),x.slice(6));
 return {'J1 W/m²':J[0],'J2 W/m²':J[1],'J3 W/m²':J[2],'Q1 W':Q[0],'Q2 W':Q[1],'Q3 W':Q[2],'Residual W':Q.reduce((a,b)=>a+b)}}]
];
export function calculate(i,row){
 const a=analyses[i];requireValid(row.length===a[2].length&&row.every(v=>String(v).trim()&&Number.isFinite(Number(v))));
 const result=a[4](...row.map(Number));requireValid(Object.values(result).every(x=>typeof x==='string'||Number.isFinite(x)));return result;
}
export function analysisWorkspace(main,{e,button}){
 e('h1','Heat transfer analysis',main);
 e('p','Edit the demonstration inputs or import a numeric CSV without a header. Use the field order shown, one case per row. Calculations stay on this device.',main);
 analyses.forEach(([name,fields,defaults,note],i)=>{
 const box=e('article',undefined,main);e('h2',name,box);e('p',note,box);
 const inputs=fields.split(',').map((f,j)=>{const input=e('input',undefined,e('label',f,box));input.type='number';input.step='any';input.value=defaults[j];return input});
 const run=rows=>{out.replaceChildren();rows.forEach((r,n)=>{try{
 const values=calculate(i,r);e('h3','Case '+(n+1),out);
 for(const [k,v] of Object.entries(values))e('p',k+' = '+(typeof v==='string'?v:Number(v.toPrecision(7))),out)
 }catch(err){e('p','Case '+(n+1)+' · '+err.message,out)}})};
 button('Calculate',()=>run([inputs.map(x=>x.value)]),box);
 const file=e('input',undefined,e('label','Import CSV · up to 100 rows',box));file.type='file';file.accept='.csv,text/csv';
 const out=e('section',undefined,box);out.setAttribute('aria-live','polite');
 file.onchange=async()=>{try{const f=file.files[0];if(!f)return;requireValid(f.size<=64000);
 const rows=(await f.text()).trim().split(/\r?\n/).map(l=>l.split(','));requireValid(rows.length<=100);run(rows)}catch{out.textContent='Use an accessible CSV of up to 100 rows and 64 kB.'}};
 });
}
