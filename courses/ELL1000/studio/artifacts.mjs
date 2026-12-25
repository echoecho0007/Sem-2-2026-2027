// Original offline reconstructions, not recovered ChatGPT widget binaries.
// All values are virtual; no hardware operation or connection instructions.
const pi=Math.PI, rad=x=>x*pi/180, clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), sq=x=>x*x;
const p=(name,min,max,step,value,unit='')=>({name,min,max,step,value,unit});
const calc=(model,params,compute,describe)=>({model,params,compute,describe});
const graph=(model,params,xlabel,ylabel,range,series,describe,compute=()=>[])=>({model,params,xlabel,ylabel,range,series,describe,compute});
const s=(name,fn)=>({name,fn});
const v=(name,value,unit='')=>({name,value,unit});
const damping=(t,z)=>z<1-1e-8?Math.exp(-z*t)*(Math.cos(t*Math.sqrt(1-z*z))+z/Math.sqrt(1-z*z)*Math.sin(t*Math.sqrt(1-z*z))):z>1+1e-8?((z+Math.sqrt(z*z-1))*Math.exp((-z+Math.sqrt(z*z-1))*t)-(z-Math.sqrt(z*z-1))*Math.exp((-z-Math.sqrt(z*z-1))*t))/(2*Math.sqrt(z*z-1)):Math.exp(-t)*(1+t);
const configs=[
[
graph('I=V/R',[p('Resistance',1,20,1,4,'Ω')],'Voltage (V)','Current (A)',[-10,10],[s('I',(x,[r])=>x/r)],'Ideal linear resistor: increasing R flattens the slope.',([r])=>[v('Current at 10 V',10/r,'A'),v('Conductance',1/r,'S')])
],[
calc('Iout=I₁+I₂',[p('Incoming current 1',0,10,.1,5,'A'),p('Incoming current 2',0,10,.1,3,'A')],([a,b])=>[v('Outgoing current',a+b,'A'),v('KCL residual',a+b-(a+b),'A')],'Signed currents obey conservation of charge.'),
calc('Rseries=R₁+R₂; Rparallel=R₁R₂/(R₁+R₂)',[p('R₁',1,20,.5,6,'Ω'),p('R₂',1,20,.5,3,'Ω')],([a,b])=>[v('Series',a+b,'Ω'),v('Parallel',a*b/(a+b),'Ω')],'Positive parallel resistance is smaller than either branch.'),
graph('Vout=10(R₂∥RL)/(R₁+R₂∥RL)',[p('Equal divider resistances',1,30,1,10,'kΩ')],'Load resistance (kΩ)','Output (V)',[.1,100],[s('Loaded',(x,[r])=>10*x/(r+2*x)),s('Unloaded',()=>5)],'Ideal divider, fixed 10 V model source. Increasing load resistance approaches the unloaded voltage.'),
calc('I=Vth/(Rth+RL), V=IRL',[p('Load resistance',.5,20,.5,4,'Ω')],([r])=>[v('Thévenin current',12/(6+r),'A'),v('Norton current through load',2*6/(6+r),'A'),v('Load voltage',12*r/(6+r),'V')],'Equivalent virtual port: Vth=12 V, Rth=6 Ω.'),
calc('RA=RAB RCA/(RAB+RBC+RCA)',[p('RAB',1,20,1,6,'Ω'),p('RBC',1,20,1,9,'Ω'),p('RCA',1,20,1,3,'Ω')],([a,b,c])=>[v('RA',a*c/(a+b+c),'Ω'),v('RB',a*b/(a+b+c),'Ω'),v('RC',b*c/(a+b+c),'Ω')],'All resistances are positive; terminal equivalent.'),
graph('PL/Pmax=4r/(1+r)²; η=r/(1+r)',[p('Rth',1,10,.5,4,'Ω')],'Load resistance (Ω)','Normalized ratio',[0,30],[s('Power',(x,[r])=>4*x*r/sq(x+r)),s('Efficiency',(x,[r])=>x/(x+r))],'Maximum power at RL=Rth, not maximum efficiency.')
],[
calc('C=ε₀εᵣA/d',[p('Plate area',10,200,10,100,'cm²'),p('Plate separation',.2,5,.1,1,'mm'),p('Relative permittivity',1,10,.5,1)],([a,d,e])=>[v('Capacitance',8.8541878128e-12*e*a*1e-4/(d*1e-3)*1e12,'pF')],'Uniform parallel plates, neglecting edge fields.'),
graph('W=CV²/2',[p('Capacitance',10,200,10,100,'µF')],'Voltage (V)','Stored energy (mJ)',[0,10],[s('Energy',(x,[c])=>.0005*c*x*x)],'Ideal linear capacitor. Doubling voltage quadruples energy.'),
calc('Cparallel=C₁+C₂; Cseries=C₁C₂/(C₁+C₂)',[p('C₁',1,20,1,6,'µF'),p('C₂',1,20,1,3,'µF')],([a,b])=>[v('Series',a*b/(a+b),'µF'),v('Parallel',a+b,'µF')],'Ideal capacitors, no leakage.'),
graph('vC=Vs+(v₀−Vs)e^(−t/RC)',[p('Resistance',.5,10,.5,2,'kΩ'),p('Capacitance',50,1000,50,500,'µF'),p('Final voltage',1,5,.5,5,'V'),p('Initial voltage',0,5,.5,0,'V')],'Time (s)','Voltage (V)',[0,10],[s('Capacitor',(t,[r,c,vf,v0])=>vf+(v0-vf)*Math.exp(-t/(r*c*.001))),s('Resistor',(t,[r,c,vf,v0])=>(vf-v0)*Math.exp(-t/(r*c*.001)))],'First-order ideal step response.',([r,c])=>[v('Time constant',r*c*.001,'s')]),
graph('iL=Vs/R(1−e^(−Rt/L))',[p('Resistance',10,100,5,50,'Ω'),p('Inductance',.1,2,.1,.5,'H'),p('Voltage',1,5,.5,5,'V')],'Time (ms)','Normalized response',[0,100],[s('i/I_final',(t,[r,l])=>1-Math.exp(-t*.001*r/l)),s('vL/Vs',(t,[r,l])=>Math.exp(-t*.001*r/l))],'Ideal series RL, zero initial current.',([r,l,vs])=>[v('τ',1000*l/r,'ms'),v('Final current',vs/r,'A')]),
graph('x=x∞+(x₀−x∞)e^(−t/τ)',[p('Initial state',-5,10,.5,2),p('Final state',-5,10,.5,8),p('Time constant',.1,3,.1,1,'s')],'Time (s)','State',[0,10],[s('Response',(t,[a,b,k])=>b+(a-b)*Math.exp(-t/k))],'Stable linear first-order model, positive time constant.'),
graph('Euler: x[n+1]=x[n]+h(1−x[n])',[p('Euler step h/τ',.1,2.5,.1,.5)],'Time / τ','Normalized state',[0,10],[s('Exact',t=>1-Math.exp(-t)),s('Euler',(t,[h])=>1-Math.pow(1-h,Math.floor(t/h)))],'Forward Euler is stable for 0<h/τ<2; the numerical solution may diverge even for stable physics.')
],[
graph('v=Vm sin(2πft)',[p('Amplitude',1,10,.5,5,'V'),p('Frequency',10,100,5,50,'Hz')],'Time (ms)','Voltage (V)',[0,100],[s('Waveform',(t,[a,f])=>a*Math.sin(2*pi*f*t/1000))],'Sinusoid with no offset.',([a,f])=>[v('RMS',a/Math.SQRT2,'V'),v('Period',1000/f,'ms')]),
graph('v=cosθ, i=cos(θ−φ)',[p('Voltage lead',-180,180,5,60,'°')],'Electrical angle (°)','Normalized amplitude',[0,360],[s('Voltage',t=>Math.cos(rad(t))),s('Current',(t,[a])=>Math.cos(rad(t-a)))],'Positive φ means current lags voltage.'),
calc('z=a+jb, |z|=√(a²+b²)',[p('Real part',-10,10,.5,3),p('Imaginary part',-10,10,.5,4)],([a,b])=>[v('Magnitude',Math.hypot(a,b)),v('Angle',Math.atan2(b,a)*180/pi,'°')],'Cartesian to polar complex representation.'),
graph('x=cosθ, y=sinθ',[p('Phase',0,360,5,45,'°')],'Angle (°)','Projection',[0,360],[s('Real',(t,[a])=>Math.cos(rad(t+a))),s('Imaginary',(t,[a])=>Math.sin(rad(t+a)))],'Unit rotating phasor.',([a])=>[v('Real projection',Math.cos(rad(a))),v('Imaginary projection',Math.sin(rad(a)))]),
graph('XL=2πfL; XC=1/(2πfC)',[p('Inductance',10,300,10,100,'mH'),p('Capacitance',10,300,10,100,'µF')],'Frequency (Hz)','Reactance (Ω)',[10,500],[s('Inductive',(f,[l])=>2*pi*f*l*.001),s('Capacitive',(f,[l,c])=>1/(2*pi*f*c*1e-6))],'Ideal sinusoidal reactance, f>0.'),
calc('Z=R+j(ωL−1/ωC)',[p('R',1,100,1,20,'Ω'),p('L',10,200,10,100,'mH'),p('C',10,200,10,100,'µF'),p('f',10,200,5,50,'Hz')],([r,l,c,f])=>{let x=2*pi*f*l*.001-1/(2*pi*f*c*1e-6),z=Math.hypot(r,x);return [v('Reactance',x,'Ω'),v('|Z|',z,'Ω'),v('RMS current (5 V)',5/z,'A'),v('Power factor',r/z)]},'Series sinusoidal steady-state, ideal R/L/C.'),
graph('I/Imax=[1+Q²(r−1/r)²]⁻¹/²',[p('Quality factor',.5,12,.5,5)],'Frequency ratio','Normalized current',[.01,3],[s('Current',(r,[q])=>1/Math.hypot(1,q*(r-1/r)))],'Peak at r=1; larger Q narrows the peak.'),
graph('p=2VI cosθ cos(θ−φ)',[p('Phase difference',-90,90,5,45,'°')],'Angle (°)','Normalized power',[0,360],[s('Instantaneous',(t,[a])=>2*Math.cos(rad(t))*Math.cos(rad(t-a))),s('Average',(t,[a])=>Math.cos(rad(a)))],'V and I are normalized RMS values.'),
calc('P=S cosφ; Q=S sinφ',[p('Apparent power',10,100,5,60,'VA'),p('Phase angle',-90,90,5,45,'°')],([s,a])=>[v('Active',s*Math.cos(rad(a)),'W'),v('Reactive',s*Math.sin(rad(a)),'var'),v('Apparent',s,'VA')],'Positive Q indicates lagging current.'),
calc('I/Iunity=1/PF',[p('Power factor',.2,1,.01,.7)],([f])=>[v('Relative current',1/f),v('Relative copper loss',1/f**2)],'Fixed real power and RMS voltage.'),
graph('HLP=1/(1+jωRC); HHP=jωRC/(1+jωRC)',[p('R',1,30,1,10,'kΩ'),p('C',.1,10,.1,1,'µF')],'log₁₀(f / Hz)','Gain (dB)',[-1,5],[s('Low pass',(x,[r,c])=>-10*Math.log10(1+sq(2*pi*10**x*r*c*.001))),s('High pass',(x,[r,c])=>20*Math.log10(2*pi*10**x*r*c*.001/Math.hypot(1,2*pi*10**x*r*c*.001)))],'Ideal first-order RC frequency response.',([r,c])=>[v('Cutoff',1/(2*pi*r*c*.001),'Hz')]),
graph('x″+2ζx′+x=0, x(0)=1, x′(0)=0',[p('Damping ratio',0,3,.05,.2)],'Normalized time','Response',[0,15],[s('Natural response',(t,[z])=>damping(t,z))],'Underdamped, critical and overdamped regimes.')
],[
calc('Φ=BA cosθ',[p('Flux density',.1,2,.05,.5,'T'),p('Area',1,100,1,20,'cm²'),p('Angle to normal',0,180,5,30,'°')],([b,a,t])=>[v('Flux',b*a*.1*Math.cos(rad(t)),'mWb')],'Uniform field through plane surface.'),
calc('Φ=MMF/ℛ; Φ₁/Φ₂=ℛ₂/ℛ₁',[p('Common reluctance',.1,5,.1,1,'MAt/Wb'),p('Branch 1',.1,5,.1,2,'MAt/Wb'),p('Branch 2',.1,5,.1,3,'MAt/Wb')],([r,a,b])=>{let f=100/(r+a*b/(a+b));return [v('Total flux',f,'µWb'),v('Branch 1',f*b/(a+b),'µWb'),v('Branch 2',f*a/(a+b),'µWb')]},'Linear core, fixed 100 At; negligible leakage.'),
graph('B=μ₀NI/(g+ℓ/μr)',[p('Relative permeability',100,2000,100,1000),p('MMF',10,500,10,100,'At')],'Gap (mm)','Flux density (T)',[.01,5],[s('B',(g,[m,f])=>4*pi*1e-7*f/(g*.001+.5/m))],'Linear equal-area core and air gap, no fringing; saturation omitted.'),
graph('B=Bs tanh(H/H₀)',[p('Model saturation density',.5,2,.1,1.5,'T'),p('Characteristic field',100,1000,50,400,'A/m')],'Field H (A/m)','Flux density (T)',[-2000,2000],[s('B',(h,[b,a])=>b*Math.tanh(h/a))],'Illustrative anhysteretic approximation, not measured material data.'),
graph('Φ=cosθ, e∝sinθ',[p('Relative frequency',.5,3,.1,1)],'Normalized time','Normalized value',[0,2*pi],[s('Flux',(t,[f])=>Math.cos(f*t)),s('Induced EMF',(t,[f])=>f*Math.sin(f*t))],'Faraday law, ideal sinusoidal flux.')
],[
graph('vₖ=cos(θ−2πk/3)',[p('Electrical phase offset',0,360,5,60,'°')],'Angle (°)','Normalized voltage',[0,360],[s('R',(t,[a])=>Math.cos(rad(t+a))),s('Y',(t,[a])=>Math.cos(rad(t+a-120))),s('B',(t,[a])=>Math.cos(rad(t+a+120)))],'Balanced sinusoidal positive sequence; sum is zero.'),
calc('PY=VL²/R; PΔ=3VL²/R',[p('Line voltage (virtual)',1,12,.5,12,'V RMS'),p('Phase resistance',2,20,1,6,'Ω')],([u,r])=>[v('Star line current',u/(Math.sqrt(3)*r),'A'),v('Delta line current',Math.sqrt(3)*u/r,'A'),v('Star power',u*u/r,'W'),v('Delta power',3*u*u/r,'W')],'Equal positive resistances, ideal balanced model.'),
graph('Σ2 cosθₖ cos(θₖ−φ)=3 cosφ',[p('Load angle',-90,90,5,30,'°')],'Angle (°)','Normalized power',[0,360],[...['R','Y','B'].map((name,k)=>s(name,(t,[a])=>2*Math.cos(rad(t-120*k))*Math.cos(rad(t-120*k-a)))),s('Total',(t,[a])=>3*Math.cos(rad(a)))],'Balanced loads with identical angle. Total has no twice-frequency ripple.'),
calc('IN=|IR+IY+IB|',[p('R phase',2,30,1,10,'Ω'),p('Y phase',2,30,1,10,'Ω'),p('B phase',2,30,1,10,'Ω')],([a,b,c])=>[v('Neutral current',Math.hypot(12/a-6/b-6/c,6*Math.sqrt(3)*(1/c-1/b)),'A')],'Virtual 12 V phase source and resistive loads; ideal neutral.'),
graph('W₁/(VLIL)=cos(30°−φ); W₂/(VLIL)=cos(30°+φ)',[p('Load angle',-90,90,5,45,'°')],'Load angle φ (°)','Normalized wattmeter reading',[-90,90],[s('W₁',(x)=>Math.cos(rad(30-x))),s('W₂',(x)=>Math.cos(rad(30+x)))],'Balanced sinusoidal load. W₁=cos(30°−φ), W₂=cos(30°+φ); selected angle marked by cursor. W₁+W₂=√3 cos φ.',([a])=>[v('W₁ at selected angle',Math.cos(rad(30-a))),v('W₂ at selected angle',Math.cos(rad(30+a))),v('Total √3·cos φ',Math.sqrt(3)*Math.cos(rad(a)))])
],[
calc('V₂/V₁=N₂/N₁; I₁=I₂N₂/N₁',[p('Secondary turns',20,400,10,200),p('Secondary load',2,50,1,10,'Ω')],([n,r])=>{let u=12*n/200;return [v('Secondary voltage',u,'V'),v('Secondary current',u/r,'A'),v('Primary current',u/r*n/200,'A')]},'Virtual 12 V RMS, 200 primary turns, lossless model.'),
calc('Zref=a²Z',[p('Turns ratio',.5,5,.1,3),p('Load R',1,20,.5,4,'Ω'),p('Load X',-10,10,.5,3,'Ω')],([a,r,x])=>[v('Referred R',a*a*r,'Ω'),v('Referred X',a*a*x,'Ω'),v('Referred |Z|',a*a*Math.hypot(r,x),'Ω')],'Ideal impedance reflection.'),
calc('E=V+I(R+jX)',[p('Load angle',-90,90,5,30,'°'),p('Resistive drop',0,.2,.01,.03,'pu'),p('Reactive drop',0,.3,.01,.1,'pu')],([a,r,x])=>[v('Internal real component',1+r*Math.cos(rad(a))+x*Math.sin(rad(a)),'pu'),v('Internal imaginary component',x*Math.cos(rad(a))-r*Math.sin(rad(a)),'pu'),v('Internal magnitude',Math.hypot(1+r*Math.cos(rad(a))+x*Math.sin(rad(a)),x*Math.cos(rad(a))-r*Math.sin(rad(a))),'pu')],'Referred steady-state phasors; terminal reference 1 pu.'),
graph('VR≈R% cosφ+X% sinφ',[p('Resistive drop',0,10,.5,3,'%'),p('Reactive drop',0,15,.5,8,'%')],'Load angle (°)','Approximate regulation (%)',[-90,90],[s('Regulation',(a,[r,x])=>r*Math.cos(rad(a))+x*Math.sin(rad(a)))],'Small-drop approximation, equal reference side.'),
graph('η=xS PF/(xS PF+Pc+x²Pcu)',[p('Core loss',50,500,10,150,'W'),p('Full-load copper loss',50,1000,10,300,'W'),p('Power factor',.2,1,.05,.8)],'Load fraction','Efficiency (%)',[0,1.5],[s('Efficiency',(x,[c,u,f])=>100*x*10000*f/(x*10000*f+c+x*x*u))],'Virtual 10 kVA, fixed core loss and quadratic copper loss.',([c,u])=>[v('Optimal load fraction',Math.sqrt(c/u))]),
calc('Z=V/I, R=P/I², X=√(Z²−R²)',[p('Recorded voltage',1,12,.5,10,'V'),p('Recorded current',.1,5,.1,2,'A'),p('Power ratio P/(VI)',0,1,.05,.6)],([u,i,f])=>[v('Power',u*i*f,'W'),v('Impedance',u/i,'Ω'),v('Resistance',u*f/i,'Ω'),v('Reactance',u/i*Math.sqrt(1-f*f),'Ω')],'Virtual measurement data only; ratio ensures physically consistent input.')
],[
graph('T=NBIA sinθ',[p('Model current',0,5,.1,2,'A'),p('Flux density',.1,1,.1,.5,'T')],'Coil angle (°)','Torque (N m)',[0,180],[s('Torque',(a,[i,b])=>10*b*i*.02*Math.sin(rad(a)))],'10 turns, area 0.02 m²; uniform field.'),
graph('Flux∝cosθ; EMF∝sinθ',[p('Relative angular speed',.5,4,.1,1)],'Angle (°)','Normalized value',[0,360],[s('Flux',a=>Math.cos(rad(a))),s('EMF',(a,[w])=>w*Math.sin(rad(a)))],'Ideal rotating coil in uniform field.'),
graph('Eb=kω, Ia=(V−Eb)/Ra',[p('Virtual voltage',2,12,.5,12,'V')],'Speed (rpm)','Voltage (V)',[0,1200],[s('Back EMF',n=>.01*n),s('Armature drop',(n,[u])=>u-.01*n)],'Constant-flux steady state, Ra=2 Ω. Negative drop denotes generator regime.'),
graph('Bα=cosθ, Bβ=sinθ',[p('Phase sequence sign',-1,1,2,1)],'Electrical angle (°)','Field component',[0,360],[s('α',(a,[f])=>Math.cos(rad(f*a))),s('β',(a,[f])=>Math.sin(rad(f*a)))],'Normalized resultant field; sequence reversal changes direction.'),
calc('ns=120f/P',[p('Frequency',10,100,5,50,'Hz'),p('Poles',2,12,2,4)],([f,p])=>[v('Synchronous speed',120*f/p,'rpm')],'Even pole count, synchronous speed independent of load.'),
calc('s=(ns−n)/ns; fr=sf',[p('Slip',0,100,1,4,'%'),p('Supply frequency',10,100,5,50,'Hz'),p('Poles',2,12,2,4)],([s,f,p])=>[v('Synchronous speed',120*f/p,'rpm'),v('Rotor speed',120*f/p*(1-s/100),'rpm'),v('Rotor frequency',f*s/100,'Hz')],'Motor regime, 0≤s≤1.'),
calc('Pcu=sPag, Pconv=(1−s)Pag',[p('Air-gap power',1,15,.5,10,'kW'),p('Slip',0,100,1,5,'%')],([g,s])=>[v('Rotor copper loss',g*s/100,'kW'),v('Converted power',g*(1-s/100),'kW')],'Ideal rotor power accounting, mechanical losses omitted.'),
graph('T∝sR₂/(R₂²+(sX₂)²)',[p('Rotor R₂',.05,1,.05,.2,'Ω'),p('Standstill X₂',.2,3,.1,1,'Ω')],'Slip','Normalized torque',[0,1],[s('Torque',(t,[r,x])=>2*x*t*r/(r*r+sq(t*x)))],'Simplified standstill equivalent, neglecting stator drop.'),
graph('ω(t)=ω∞(1−exp(−t/τ))',[p('Virtual input voltage',1,12,.5,6,'V'),p('Inertia',.01,.2,.01,.05,'kg m²')],'Time (s)','Speed (rad/s)',[0,10],[s('Speed',(t,[u,j])=>u/.3*(1-Math.exp(-t*.015/j)))],'Reduced constant-flux motor model with lumped damping, no armature inductance.')
],[
graph('vo=clip(AOL vd, ±5 V)',[p('Open-loop gain',1000,100000,1000,100000)],'Differential input (µV)','Output (V)',[-100,100],[s('Output',(x,[a])=>clamp(a*x*1e-6,-5,5))],'Ideal symmetric saturation, static model.'),
calc('Af=A/(1+Aβ)',[p('Open-loop gain',10,10000,10,1000),p('Feedback factor',.01,.9,.01,.1)],([a,b])=>[v('Finite gain',a/(1+a*b)),v('Ideal gain',1/b)],'Negative feedback with valid linear output.'),
graph('vo=−Rf/Rin vi',[p('Input resistance',1,30,1,10,'kΩ'),p('Feedback resistance',1,50,1,20,'kΩ')],'Input (V)','Output (V)',[-2,2],[s('Clipped output',(x,[r,f])=>clamp(-f/r*x,-5,5))],'Ideal virtual ±5 V limiting output.'),
graph('vo=(1+Rf/Rg)vi',[p('Ground resistance',1,30,1,10,'kΩ'),p('Feedback resistance',1,50,1,30,'kΩ')],'Input (V)','Output (V)',[-2,2],[s('Clipped output',(x,[r,f])=>clamp((1+f/r)*x,-5,5))],'Linear ideal feedback until saturation.'),
calc('Vload=Vs RL/(Rs+RL)',[p('Source resistance',1,30,1,10,'kΩ'),p('Load resistance',1,30,1,10,'kΩ')],([a,b])=>[v('Without buffer',5*b/(a+b),'V'),v('Ideal buffer',5,'V')],'Ideal unity buffer, limits and output current omitted.'),
calc('vo=−(2v₁+v₂+0.5v₃)',[p('v₁',-2,2,.1,1,'V'),p('v₂',-2,2,.1,-1,'V'),p('v₃',-2,2,.1,2,'V')],([a,b,c])=>[v('Ideal sum',-(2*a+b+.5*c),'V')],'Mathematical weighted summation, no clipping.'),
calc('vo=Ad vd+Ac vc; Ac=Ad/10^(CMRR/20)',[p('Common mode',0,5,.1,2,'V'),p('CMRR',20,120,5,80,'dB')],([u,d])=>[v('Differential output',1,'V'),v('Common-mode error',100*u/10**(d/20),'V')],'Ad=100, vd=10 mV, finite CMRR.'),
graph('vo=−∫vi dt/(RC)',[p('RC',.1,2,.1,.5,'s'),p('Input amplitude',.1,2,.1,1,'V')],'Time (s)','Voltage (V)',[0,2],[s('Input',(t,[r,a])=>a*Math.sin(2*pi*t)),s('Output',(t,[r,a])=>a*(Math.cos(2*pi*t)-1)/(2*pi*r))],'Ideal integrator, zero initial voltage and sinusoidal input.'),
graph('vo=−RC dvi/dt',[p('RC',.01,.5,.01,.2,'s'),p('Frequency',.5,5,.5,1,'Hz')],'Time (s)','Voltage (V)',[0,2],[s('Input',(t,[r,f])=>Math.sin(2*pi*f*t)),s('Output',(t,[r,f])=>-r*2*pi*f*Math.cos(2*pi*f*t))],'Ideal sinusoidal differentiator; bandwidth and noise limitations omitted.'),
graph('Acl(f)=Acl₀/√(1+(f/fBW)²)',[p('Gain-bandwidth',.1,5,.1,1,'MHz'),p('Low-frequency gain',1,100,1,10)],'log₁₀ frequency (Hz)','Magnitude (dB)',[1,7],[s('Closed loop',(x,[g,a])=>20*Math.log10(a/Math.hypot(1,10**x*a/(g*1e6))))],'Single pole approximation.',([g,a])=>[v('Bandwidth',g*1e6/a,'Hz')]),
graph('Sine derivative limited by SR',[p('Slew rate',.05,2,.05,.5,'V/µs'),p('Frequency',10,200,10,100,'kHz')],'Time (µs)','Voltage (V)',[0,40],[s('Desired',(t,[r,f])=>Math.sin(2*pi*f*t/1000)),s('Rate-limited bound',(t,[r,f])=>{let w=2*pi*f/1000;return Math.min(1,r/w)*Math.sin(w*t)})],'Approximate amplitude bound for a slew-limited sinusoid, not exact nonlinear distortion.',([r,f])=>[v('Maximum undistorted peak',r/(2*pi*f/1000),'V')])
],[
calc('vo=VOH if vi>vref; else VOL',[p('Input voltage',-5,5,.1,3,'V'),p('Reference voltage',-5,5,.1,1,'V'),p('Polarity',-1,1,2,1)],([a,b,d])=>[v('Output',a===b?'Indeterminate':d*(a-b)>0?5:-5,'V')],'Ideal comparator, polarity +1 non-inverting and −1 inverting.'),
graph('sine comparison',[p('Input peak',.5,5,.1,3,'V'),p('Reference',-5,5,.1,1,'V')],'Angle (°)','Voltage (V)',[0,360],[s('Input',(t,[a])=>a*Math.sin(rad(t))),s('Output',(t,[a,b])=>a*Math.sin(rad(t))>b?5:-5)],'Ideal threshold and duty cycle.',([a,b])=>[v('High duty cycle',100*(.5-Math.asin(clamp(b/a,-1,1))/pi),'%')]),
{...calc('Inverting Schmitt trigger: thresholds ±βVsat',[p('Input voltage',-5,5,.1,0,'V'),p('Feedback resistance',10,100,5,40,'kΩ'),p('Ground resistance',5,30,5,10,'kΩ')],()=>[],'Move input slowly; inside the hysteresis band the previous output is preserved.'),stateful:'schmitt'},
calc('Window: low<vi<high',[p('Input',0,5,.1,2.5,'V'),p('Lower threshold',0,2.5,.1,1,'V'),p('Upper threshold',2.5,5,.1,4,'V')],([x,a,b])=>[v('Inside window',x>a&&x<b?'Yes':'No')],'Ideal two-threshold comparator; equality treated as outside.'),
calc('k=clip(floor(2ᴺvi/Vspan),0,2ᴺ−1)',[p('Resolution',2,12,1,4,'bits'),p('Input span',1,5,.5,5,'V'),p('Input',0,5,.01,2.7,'V')],([n,u,x])=>{let q=u/2**n,k=clamp(Math.floor(x/q),0,2**n-1);return [v('Code',k),v('Step',q,'V'),v('Midpoint reconstruction',(k+.5)*q,'V')]},'Ideal unipolar ADC; clipped out-of-range values.'),
{...calc('Four-bit SAR binary search',[p('Analogue input',0,5,.01,2.7,'V')],()=>[],'Each trial bit is retained when the ideal DAC trial is no greater than input.'),stateful:'sar'},
calc('VDAC=5k/16',[p('b3',0,1,1,1),p('b2',0,1,1,0),p('b1',0,1,1,1),p('b0',0,1,1,1)],([a,b,c,d])=>[v('Code',8*a+4*b+2*c+d),v('DAC output',5*(8*a+4*b+2*c+d)/16,'V')],'Ideal four-bit binary DAC.'),
graph('fa=|f−round(f/fs)fs|',[p('Signal frequency',1,20,1,5,'Hz'),p('Sampling frequency',2,30,1,8,'Hz')],'Time (s)','Amplitude',[0,1],[s('Original',(t,[f])=>Math.sin(2*pi*f*t)),s('Samples, zero-order hold',(t,[f,fs])=>Math.sin(2*pi*f*Math.floor(t*fs)/fs))],'Illustrates aliasing of ideal uniform samples.',([f,fs])=>[v('Baseband alias',Math.abs(f-Math.round(f/fs)*fs),'Hz')]),
calc('z=x₁+x₂+b; y=1 if z≥0',[p('x₁',0,1,1,0),p('x₂',0,1,1,1),p('Bias',-2,1,.5,-1.5)],([a,b,c])=>[v('Weighted sum',a+b+c),v('Activation',a+b+c>=0?1:0)],'Ideal threshold neuron, single decision boundary.')
],[
calc('e=xm−xt',[p('Reference',.5,10,.1,5,'V'),p('Measured',0,10,.05,4.85,'V')],([a,b])=>[v('Signed error',b-a,'V'),v('Relative absolute error',100*Math.abs(b-a)/a,'%')],'Known nonzero reference.'),
graph('Vm=Vth RV/(Rth+RV)',[p('Source resistance',10,500,10,100,'kΩ')],'Meter resistance (kΩ)','Reading (V)',[1,3000],[s('Reading',(r,[a])=>5*r/(a+r))],'Virtual Thévenin 5 V; increasing input resistance reduces loading.'),
graph('Normalized step = 1−natural response',[p('Damping ratio',0,3,.05,.3)],'Normalized time','Pointer response',[0,15],[s('Pointer',(t,[z])=>1-damping(t,z))],'Second-order instrument; no friction or mechanical stops.'),
graph('v=A sin(2πft)',[p('Amplitude',.1,5,.1,2,'V'),p('Frequency',10,200,5,100,'Hz'),p('Time scale',.5,10,.5,2,'ms/div')],'Horizontal divisions','Voltage (V)',[0,10],[s('CH1',(t,[a,f,d])=>a*Math.sin(2*pi*f*t*d*.001))],'Virtual signal display; scale changes view, not actual signal.',([a,f])=>[v('Vpp',2*a,'V'),v('Period',1000/f,'ms'),v('RMS',a/Math.SQRT2,'V')]),
graph('Δt=φ/(360 f)',[p('Phase lag',-180,180,5,60,'°'),p('Frequency',10,200,5,100,'Hz')],'Time (ms)','Amplitude',[0,30],[s('Reference',(t,[a,f])=>Math.cos(2*pi*f*t/1000)),s('Delayed',(t,[a,f])=>Math.cos(2*pi*f*t/1000-rad(a)))],'Equal-frequency sinusoidal waves.',([a,f])=>[v('Time delay',1000*a/(360*f),'ms')]),
{...graph('x=sin(mθ), y=sin(θ+φ)',[p('Phase',0,180,5,45,'°'),p('Horizontal frequency ratio',1,3,1,1)],'X','Y',[0,2*pi],[s('Y',(t,[a])=>Math.sin(t+rad(a)))],'Parametric XY display; equal frequencies form an ellipse.'),xy:(t,[a,m])=>Math.sin(m*t)},
calc('Vbridge=Vs[R₂/(R₁+R₂)−Rx/(R₃+Rx)]',[p('R₁',50,200,5,100,'Ω'),p('R₂',50,200,5,100,'Ω'),p('R₃',50,200,5,100,'Ω'),p('Rx',50,200,5,100,'Ω')],([a,b,c,d])=>[v('Detector voltage (5 V virtual)',5*(b/(a+b)-d/(c+d)),'V')],'Ideal high-impedance detector; no physical setup.'),
calc('ΔR/R=GF ε',[p('Axial strain',-1000,1000,25,500,'µε'),p('Gauge factor',1,5,.1,2)],([e,g])=>[v('Fractional resistance change',g*e*1e-6),v('Quarter-bridge first-order output',5*g*e*1e-6/4*1000,'mV')],'Small-strain linear gauge, 5 V mathematical reference.'),
graph('y=gx+b',[p('Gain coefficient',.8,1.2,.01,1.08),p('Offset',-.5,.5,.01,.1,'V')],'True input (V)','Instrument output (V)',[0,5],[s('Ideal',x=>x),s('Instrument',(x,[g,b])=>g*x+b)],'Linear calibration demonstration, not actual readings.')
]
];
export const artifactConfigs=configs;
export function computeArtifact(c,values,state={}){
 if(c.stateful==='schmitt'){const [x,r,g]=values,h=5*g/(r+g);state.output??=5;if(x>h)state.output=-5;if(x< -h)state.output=5;return [v('Upper threshold',h,'V'),v('Lower threshold',-h,'V'),v('Output',state.output,'V')]}
 if(c.stateful==='sar'){let code=0;const rows=[];for(let bit=3;bit>=0;bit--){let trial=code+2**bit,volts=5*trial/16;let accept=volts<=values[0];if(accept)code=trial;rows.push(v('Bit '+bit+' trial '+trial+' ('+volts.toFixed(4)+' V)',accept?'Keep':'Reject'))}return [...rows.slice(0,state.steps??4),v('Register after comparisons',state.steps===undefined||state.steps===4?code:rows.slice(0,state.steps).reduce((n,r,i)=>n+(r.value==='Keep'?2**(3-i):0),0))]}
 return c.compute(values);
}
const ns='http://www.w3.org/2000/svg';
const create=(p,tag,t)=>{const e=document.createElement(tag);if(t!==undefined)e.textContent=t;p.append(e);return e};
const svg=(p,tag,attrs={})=>{let el=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);p.append(el);return el};
function fmt(x){return typeof x==='number'?(Math.abs(x)>0&&Math.abs(x)<.0001?x.toExponential(3):Number(x.toPrecision(5)).toString()):String(x)}
export function renderArtifact(config,title,parent){
 const box=create(parent,'section');box.className='visualization';create(box,'h3',title);create(box,'p',config.model);create(box,'p',config.describe+' Virtual mathematical exploration.');
 const state={};let values=config.params.map(x=>x.value),controls=[];
 const result=create(box,'div');const opts=create(box,'div');let chart;
 if(config.series)chart=svg(box,'svg',{viewBox:'0 0 340 230',role:'img','aria-label':title,style:'width:100%;max-width:600px'});
 function draw(){
  result.replaceChildren();for(const m of computeArtifact(config,values,state))create(result,'p',m.name+': '+fmt(m.value)+(m.unit?' '+m.unit:''));
  if(!chart)return;
  chart.replaceChildren();const [a,b]=config.range;const curves=config.series.map(z=>({name:z.name,pts:Array.from({length:241},(_,i)=>{let t=a+(b-a)*i/240;return [config.xy?config.xy(t,values):t,z.fn(t,values)]})}));
  // R2-002: Filter nonfinite values for bounds and polyline rendering
  const all=curves.flatMap(c=>c.pts.filter(([x,y])=>Number.isFinite(x)&&Number.isFinite(y)));
  let x0=config.xy?-1:a,x1=config.xy?1:b,y0=all.length?Math.min(0,...all.map(z=>z[1])):0,y1=all.length?Math.max(0,...all.map(z=>z[1])):1;
  if(!Number.isFinite(y0)||!Number.isFinite(y1)||y0===y1){y0=Number.isFinite(y0)?y0:-1;y1=Number.isFinite(y1)?y1:1;if(y0===y1){y0-=1;y1+=1}}
  const X=x=>45+(x-x0)/(x1-x0)*275,Y=y=>185-(y-y0)/(y1-y0)*150;
  const label=(x,y,t,fill='currentColor')=>svg(chart,'text',{x,y,fill,'font-size':10}).textContent=t;
  for(let i=0;i<=4;i++){let x=x0+(x1-x0)*i/4,y=y0+(y1-y0)*i/4;svg(chart,'path',{d:'M'+X(x)+' 35V185 M45 '+Y(y)+'H320',stroke:'currentColor',opacity:.2,fill:'none'});label(X(x)-10,200,fmt(x));label(2,Y(y)+4,fmt(y))}
  label(105,221,config.xlabel);label(5,14,config.ylabel);const colors=['#22d3ee','#f59e0b','#a3e635','#f472b6'];
  // Break polyline at nonfinite points to avoid spurious path connections
  curves.forEach((c,i)=>{let d='',started=false;for(const [px,py] of c.pts){if(!Number.isFinite(px)||!Number.isFinite(py)){started=false;continue}const sx=X(px).toFixed(1),sy=Y(py).toFixed(1);d+=started?` L${sx},${sy}`:`M${sx},${sy}`;started=true}if(d)svg(chart,'path',{d,stroke:colors[i%4],'stroke-width':2,fill:'none'});label(48+i*70,28,c.name,colors[i%4])});
 }
 config.params.forEach((q,i)=>{let wrap=create(opts,'label',q.name+' '),input=create(wrap,'input'),out=create(wrap,'output');input.type='range';input.min=q.min;input.max=q.max;input.step=q.step;input.value=q.value;input.setAttribute('aria-label',q.name);const show=()=>out.textContent=fmt(values[i])+' '+q.unit;input.oninput=()=>{values[i]=Number(input.value);if(config.stateful==='sar')state.steps=0;show();draw()};controls.push({input,show});show()});
 if(config.stateful==='sar'){state.steps=0;create(box,'button','Next comparison').onclick=()=>{state.steps=Math.min(4,state.steps+1);draw()}}
 create(box,'button','Reset').onclick=()=>{values=config.params.map(q=>q.value);state.output=5;state.steps=0;controls.forEach(({input,show},i)=>{input.value=values[i];show()});draw()};
 draw();
}
