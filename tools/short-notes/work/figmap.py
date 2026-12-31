# Reviewed subject-matched native figures. Reused graphics are exact source
# objects; no changes to shared Notes data or theme assets.
M={
'AML2050':{575:12,1473:31,2746:50,3252:68,4752:87,5635:149,5699:150,5797:151,6100:152,6217:153,6349:154,6467:155,6497:156,6679:157,6821:158,6992:159,7142:160,7380:161,7425:162,7638:163,7709:164,7744:165,7833:166},
'AML2060':{35:1,56:3,295:21,327:22,478:26,726:56,834:58,858:65,996:77,1002:74,1016:81,1691:130},
'AML2070':{39:2,211:25,223:29,294:36,395:44,466:48,489:53,512:62,576:68,664:70,674:74,855:79,1036:80,1060:83,1127:86,1217:91,1237:93,1393:99,1441:100,1466:105,1540:109,1634:14,1683:116,1687:115,1769:120,1775:122,1839:128,1905:120,1940:126,1970:133,2135:138,2180:145,2266:155,2366:157,2417:159,2485:165,2718:169,2755:175,2793:179,2805:180,2944:186,3224:190,3398:189},
'AML2080':{19:3,29:4,39:5,158:8,244:22,250:25,380:29,414:33,617:36,769:46,834:50,914:49,1779:58,2005:61,2123:63}
}
# Additional vector figures with explicit geometry and physical labels.
def F(t,*el,ax=None,h=190):
 d={'t':t,'h':h,'el':list(el)}
 if ax:d['ax']=ax
 return d
def L(x,y,X,Y,c='m'):return ['l',x,y,X,Y,c]
def A(x,y,X,Y,c='c',label=''):return ['ar',x,y,X,Y,c,label]
def T(x,y,t,c='f',s=11):return ['t',x,y,t,c,s]
def R(x,y,w,h,c='m',lab='',fill=None):return ['r',x,y,w,h,c,fill,lab]
def C(x,y,r,c='m',fill=None,lab=''):return ['c',x,y,r,c,fill,lab]
def Q(fn,c='c',label=''):return ['fn',fn,c,label]
def FLOW(t,labels,vert=True):return F(t,['flow',labels,'v' if vert else 'h',['c','g','a','v']],h=max(160,len(labels)*50) if vert else 120)
def curves(t,x,y,funcs,x0=0,x1=6,y0=-1.5,y1=1.5):return F(t,*[Q(fn,c,label) for fn,c,label in funcs],ax=[x0,x1,y0,y1,x,y],h=220)
def circuit(t,parts):
 return F(t,*parts,h=195)
N={}
def add(c,line,fig):N[(c,line)]=fig
c='AML2050'
add(c,318,F('Level curves of Φ=x²+y²',*[C(200,95,r,'c') for r in [25,49,76]],A(200,95,274,95,'g','∇Φ'),L(90,95,310,95),L(200,8,200,180),T(310,110,'x'),T(213,10,'y')))
add(c,745,curves('Dynamic magnification versus frequency ratio','ω/ωₙ','M',[('1/sqrt((1-x*x)**2+(2*.05*x)**2)','c','ζ=.05'),('1/sqrt((1-x*x)**2+(2*.2*x)**2)','g','ζ=.2'),('1/sqrt((1-x*x)**2+x*x)','a','ζ=.5'),('1/sqrt((1-x*x)**2+4*x*x)','v','ζ=1')],0,3,0,10.5))
add(c,854,F('Set operations',*[e for i,(lab,col) in enumerate([('Union','c'),('Intersection','g'),('Difference','a'),('Complement','v')]) for e in [R(8+98*i,32,91,80),C(36+98*i,69,24,col,col if i==0 else None,'A'),C(64+98*i,69,24,'b','b' if i==0 else None,'B'),T(54+98*i,127,lab)]],h=155))
add(c,1202,F('Mutually exclusive and independent events',R(12,25,160,118),C(52,80,26,'c','c','A'),C(133,80,26,'a','a','B'),T(92,155,'Disjoint'),R(219,25,160,118),C(278,80,42,'c','c','A'),C(320,80,42,'a','a','B'),T(299,155,'Independent if P(A∩B)=P(A)P(B)')))
add(c,1370,F('Conditional probability: restricted sample space',R(30,15,340,155),C(156,93,65,'c','c','A'),C(231,93,65,'a','a','B'),T(194,120,'A∩B'),T(200,181,'P(A | B) = P(A∩B) / P(B)')))
add(c,1778,F('PMF: two fair coin tosses',['stem',[[0,.25],[1,.5],[2,.25]],'c'],ax=[-.3,2.3,0,.65,'Number of heads','Probability'],h=210))
add(c,4290,F('Tricomi equation: y uₓₓ + uᵧᵧ = 0',R(27,12,344,72,'c','Elliptic (y > 0)','c'),R(27,94,344,72,'a','Hyperbolic (y < 0)','a'),L(27,89,371,89,'g'),T(200,184,'Parabolic boundary: y=0')))
add(c,4358,F('Boundary conditions',R(10,45,112,72,'c','u = prescribed'),R(144,45,112,72,'a','∂u/∂n = prescribed'),R(278,45,112,72,'g','Convection'),A(200,20,200,43),A(334,20,334,43),T(66,139,'Dirichlet'),T(200,139,'Neumann'),T(334,139,'Robin')))
add(c,4499,F('Differential heat-conduction element',R(40,46,320,80,'m'),R(169,46,62,80,'a','dx','a'),A(35,85,164,85,'r','q(x)'),A(236,85,365,85,'r','q(x+dx)'),T(200,147,'Net inflow + generation = accumulation')))
add(c,5416,F('Three fundamental PDEs',*[e for i,(lab,eq,sub) in enumerate([('Heat','uₜ=αuₓₓ','diffusion'),('Wave','uₜₜ=c²uₓₓ','propagation'),('Laplace','∇²u=0','equilibrium')]) for e in [R(8+i*131,28,124,108,['a','c','g'][i]),T(70+i*131,50,lab),T(70+i*131,83,eq),T(70+i*131,113,sub,'m')]]))
c='AML2060'
add(c,132,F('Classification of measurement error',R(125,12,150,34,'c','Measurement error'),*[e for i,lab in enumerate(['Systematic','Random','Gross']) for e in [A(200,47,70+130*i,87,'m'),R(12+130*i,87,116,40,'a',lab),T(70+130*i,153,['Bias','Scatter','Mistakes'][i])]]))
add(c,224,F('Static characteristics',*[e for i,lab in enumerate(['Linear','Nonlinear','Hysteresis','Dead zone']) for e in [L(15+(i%2)*200,85+(i//2)*100,180+(i%2)*200,85+(i//2)*100),L(15+(i%2)*200,85+(i//2)*100,15+(i%2)*200,12+(i//2)*100),['pl',[15+(i%2)*200,85+(i//2)*100,70+(i%2)*200,70+(i//2)*100,115+(i%2)*200,46+(i//2)*100,175+(i%2)*200,18+(i//2)*100],'c'],T(100+(i%2)*200,95+(i//2)*100,lab)]],h=205))
# Exact analytical curves.
add(c,393,curves('Second-order unit-step responses','ωₙt','output',[('1-cos(x)','c','ζ=0'),('1-exp(-.3*x)*(cos(sqrt(.91)*x)+.3/sqrt(.91)*sin(sqrt(.91)*x))','a','ζ=.3'),('1-exp(-x)*(1+x)','g','ζ=1'),('1+( (-1.5-sqrt(1.25))*exp((-1.5+sqrt(1.25))*x)-(-1.5+sqrt(1.25))*exp((-1.5-sqrt(1.25))*x))/(2*sqrt(1.25))','v','ζ=1.5')],0,10,0,2.1))
add(c,450,curves('Magnitude response','ω/ωₙ','|H|',[('1/sqrt((1-x*x)**2+(.4*x)**2)','c','ζ=.2'),('1/sqrt((1-x*x)**2+2*x*x)','g','ζ=.707'),('1/sqrt((1-x*x)**2+4*x*x)','a','ζ=1')],0,3,0,3))
add(c,608,F('Transducer classification',R(135,5,130,35,'c','Transducers'),*[e for i,s in enumerate(['Active','Passive','Analog','Digital']) for e in [A(200,40,50+i*100,89,'m'),R(5+i*100,89,90,45,'g',s),T(50+i*100,158,['Piezoelectric','Strain gauge','LVDT','Encoder'][i],s=10)]]))
add(c,1340,FLOW('Force measurement methods',['Force measurement','Balance and leverage','Hydraulic / pneumatic','Elastic elements','Electromechanical']))
add(c,1354,F('Hydraulic and pneumatic load cells',*[e for i,lab in enumerate(['Liquid pressure','Air pressure']) for e in [R(20+200*i,70,150,65,'c',lab,'c'),L(20+200*i,65,170+200*i,65,'a'),A(95+200*i,14,95+200*i,62,'r','F'),A(170+200*i,102,188+200*i,102,'g'),T(95+200*i,156,'F = pA')]]))
add(c,1484,FLOW('Dynamometer classification',['Dynamometers','Transmission: torsion, belt','Driving dynamometers','Absorption: brake, hydraulic']))
add(c,1679,FLOW('Pressure-measurement classification',['Pressure measurement','Moderate: manometers, elastic','High: piston / electrical','Vacuum: McLeod, Pirani']))
add(c,1715,F('Indicative pressure instrumentation ranges',L(45,115,365,115,'m'),*[e for i,lab in enumerate(['Vacuum','Low','Moderate','High']) for e in [L(45+100*i,107,45+100*i,123),T(45+100*i,136,lab)]],R(29,26,115,20,'c','Vacuum gauges'),R(103,51,155,20,'g','Manometers'),R(201,76,176,20,'a','Elastic / high pressure')))
c='AML2070'
add(c,172,F('Cauchy stress on a material element',['pg',[100,65,220,65,220,150,100,150],'m','m'],['pg',[100,65,156,25,276,25,220,65],'m','m'],['pg',[220,65,276,25,276,110,220,150],'m','m'],A(157,107,157,170,'r','σᵧ'),A(248,77,330,77,'r','σₓ'),A(185,45,185,5,'r','σ_z'),A(117,89,198,89,'c','τ'),A(250,98,250,40,'c','τ')))
add(c,1050,curves('Loading and unloading hysteresis','strain','stress',[('x*x','g','Loading'),('x*x-.65*x*(1-x)','b','Unloading')],0,1,0,1.1))
add(c,2244,F('Series and parallel vascular resistances',A(10,55,50,55),['res',50,55,160,'c','R₁'],['res',170,55,280,'c','R₂'],A(280,55,387,55),A(10,124,90,124),L(90,99,90,149),['res',90,99,300,'g','R₁'],['res',90,149,300,'a','R₂'],L(300,99,300,149),A(300,124,387,124)))
add(c,2916,FLOW('Biomechanics data-analysis pipeline',['Question and hypothesis','Acquire experimental data','Calibration and preprocessing','Kinematics','Kinetics / modelling','Validation','Interpretation']))
add(c,3507,curves('Model verification with independent observations','input','response',[('1+.5*x+.15*x*x','g','Model'),('1+.5*x+.15*x*x+.3','m','Upper band'),('1+.5*x+.15*x*x-.3','m','Lower band')],0,4,0,6))
c='AML2080'
add(c,1102,F('External convection geometries',L(15,70,118,70,'r'),['pl',[15,69,40,58,65,47,90,40,118,35],'c'],C(200,65,25,'r','a'),C(325,65,30,'r','a'),*[A(x,24,x+34,24) for x in [15,150,280]],T(65,111,'Flat plate'),T(200,111,'Cylinder'),T(325,111,'Sphere'),T(200,149,'Free-stream velocity U →')))
add(c,1281,F('Developing internal flow',L(25,35,375,35,'r'),L(25,125,375,125,'r'),['pl',[25,35,80,47,140,65,200,80,375,80],'c'],['pl',[25,125,80,113,140,95,200,80,375,80],'c'],A(35,80,365,80,'g','Flow'),T(110,18,'Entrance region'),T(287,18,'Fully developed'),T(200,150,'Wall heating and profile development')))
add(c,1313,N[(c,1281)])
add(c,1351,F('Buoyancy-driven boundary layer',R(125,20,22,143,'r','','r'),*[A(160+i*16,150,160+i*16,30,'a') for i in range(5)],T(255,20,'Warm fluid rises'),T(100,175,'Hot wall'),T(290,175,'Cool surroundings')))
add(c,1449,F('Natural versus forced convection',R(90,25,20,120,'r','','r'),A(124,135,124,35,'a',''),A(149,135,149,35,'a',''),R(290,25,20,120,'r','','r'),A(220,55,283,55,'c'),A(220,92,283,92,'c'),A(220,127,283,127,'c'),T(100,165,'Buoyancy'),T(302,165,'External flow')))
add(c,1477,N[(c,1351)])
for l,name,rev in [(1557,'Parallel flow',False),(1565,'Counterflow',True),(1575,'Shell-and-tube',False)]:
 el=[R(35,32,330,100,'m'),R(40,65,320,29,'r','','r'),A(46,80,354,80,'r','Hot fluid'),A(355 if rev else 46,46,46 if rev else 355,46,'c','Cold fluid'),A(355 if rev else 46,117,46 if rev else 355,117,'c')]
 if l==1575:el += [L(105,32,105,58),L(185,95,185,132),L(265,32,265,58)]
 add(c,l,F(name,*el,h=155))
add(c,1941,curves('Planck spectral emissive power (normalized scale)','Wavelength (µm)','relative Eλ',[('1e5/(x**5*expm1(14388/(1000*x)))','c','1000 K'),('1e5/(x**5*expm1(14388/(1500*x)))','a','1500 K'),('1e5/(x**5*expm1(14388/(2000*x)))','r','2000 K')],.2,15,0,200))
add(c,2080,F('Radiosity network',*[e for x,y,i in [(55,35,1),(345,35,2),(200,148,3)] for e in [C(x,y,23,'a','a','J'+str(i)),T(x,y-31,'Eᵦ'+str(i)),A(x,y-25,x,y-15,'r')]],L(78,35,322,35),L(69,52,185,132),L(331,52,215,132),T(200,25,'R₁₂'),T(115,106,'R₁₃'),T(285,106,'R₂₃')))
c='ELL1000'
add(c,30,F('Electron drift versus conventional current',R(20,53,360,75,'m','','m'),*[C(x,y,6,'c','c','−') for x in range(45,365,45) for y in (74,107)],A(40,27,350,27,'a','Conventional current'),A(350,151,40,151,'c','Electron drift')))
add(c,88,F('Passive sign convention',*[e for i in range(2) for e in [R(50+200*i,48,100,88,'m','Element'),T(100+200*i,38,'+'),T(100+200*i,151,'−'),A(100+200*i,8 if i==0 else 35,100+200*i,33 if i==0 else 8,'c','I'),T(100+200*i,173,'Absorbs power' if i==0 else 'Delivers power')]]))
add(c,100,F('Ideal circuit element symbols',['res',30,38,145,'c','Resistor'],['cap',200,37,'c','C'],['ind',282,38,373,'g','L'],['src',100,116,'Voltage'],['src',293,116,'Current'],T(100,145,'Voltage source'),T(293,145,'Current source')))
add(c,110,F('Practical source equivalents',['src',53,80,'Vₛ'],L(53,66,53,35),['res',53,35,155,'c','rₛ'],L(155,35,180,35),L(53,94,53,130),L(53,130,180,130),['src',245,80,'Iₛ'],L(245,66,245,35),L(245,35,365,35),L(245,94,245,130),L(245,130,365,130),L(325,35,325,65),R(315,65,20,40,'c','rₚ'),L(325,105,325,130),T(100,166,'Series'),T(300,166,'Parallel')))
add(c,143,F('Two-mesh network',*[L(x,35,x,136) for x in [35,200,365]],L(35,136,365,136),['res',35,35,200,'c','R₁'],['res',200,35,365,'c','R₂'],['src',35,86,'V'],R(191,69,18,38,'a','R₃'),R(356,69,18,38,'a','R₄'),*[T(x,16,s) for x,s in [(35,'A'),(200,'B'),(365,'C')]],T(200,153,'D — common node'),T(110,87,'↻ I₁'),T(280,87,'↻ I₂')))
add(c,291,F('Thévenin and Norton equivalents',['src',55,83,'Vth'],L(55,69,55,35),['res',55,35,170,'c','Rth'],L(55,97,55,135),L(55,135,170,135),['src',246,83,'In'],L(246,69,246,35),L(246,35,366,35),L(246,97,246,135),L(246,135,366,135),R(325,62,18,44,'g','Rn'),L(334,35,334,62),L(334,106,334,135),T(100,164,'Thévenin'),T(300,164,'Norton')))
add(c,295,F('Star and delta networks',L(100,77,100,21,'c'),L(100,77,35,135,'c'),L(100,77,165,135,'c'),T(100,9,'A'),T(35,151,'B'),T(165,151,'C'),T(100,88,'N'),['pg',[300,22,236,136,364,136],'a'],T(300,9,'A'),T(236,151,'B'),T(364,151,'C'),T(100,175,'Y'),T(300,175,'Δ')))
add(c,444,F('Solenoid magnetic field',*[C(70+26*i,95,35,'a') for i in range(10)],A(20,95,380,95,'c','B'),T(200,27,'Current loops around the coil'),T(200,154,'Magnetic field along axis')))
add(c,607,curves('First-order response','t/τ','state',[('1-exp(-x)','c','Response'),('1','a','Final state')],0,5,0,1.1))
add(c,637,F('Ideal RC charging energy balance',R(25,52,175,60,'c','½CV² stored','c'),R(200,52,175,60,'a','½CV² dissipated','a'),T(200,28,'Source supplies CV²'),T(200,137,'Energy conserved')))
add(c,657,F('Mutual induction',['ind',23,70,175,'c','Primary'],['ind',225,70,377,'a','Secondary'],L(25,120,375,120,'m'),L(25,129,375,129,'m'),A(130,93,270,93,'g','Linked flux')))
add(c,689,F('Resistor, capacitor, inductor',['res',15,45,120,'c','R'],['cap',200,45,'a','C'],['ind',279,45,387,'g','L'],T(65,93,'v = Ri'),T(200,93,'i = C dv/dt'),T(332,93,'v = L di/dt'),T(65,126,'Dissipation'),T(200,126,'Electric energy'),T(332,126,'Magnetic energy')))
add(c,693,FLOW('Circuit theory concept map',['KCL + KVL','Resistive networks','Electric / magnetic storage','RC and RL transients']))
add(c,912,curves('Phase relationships','phase (rad)','normalized v, i',[('sin(x)','c','Voltage'),('sin(x-pi/2)','a','Lagging current'),('sin(x+pi/2)','g','Leading current')],0,2*3.14159,-1.25,1.25))
add(c,1074,curves('First-order low-pass Bode magnitude','log₁₀(ω/ωc)','dB',[('-10*log10(1+10**(2*x))','c','Exact'),('min(0,-20*x)','a','Asymptote')],-2,2,-45,5))
add(c,1110,F('Bar magnet field',R(125,70,75,45,'r','N','r'),R(200,70,75,45,'b','S','b'),*[['par','200+140*cos(t)','95+'+str(a)+'*sin(t)',0,2*3.14159,'c',''] for a in [43,63,80]],A(250,25,155,25,'c',''),T(200,174,'Field lines form closed loops')))
add(c,1162,F('Magnetic field around conductor and solenoid',*[C(85,90,r,'c') for r in (14,28,43,60)],C(85,90,6,'a','a','⊙'),*[C(230+24*i,90,30,'a') for i in range(6)],A(202,90,379,90,'c','B'),T(87,167,'Straight conductor'),T(297,167,'Solenoid')))
add(c,1266,F('Magnetic hysteresis loop',['par','2*cos(t)','1.3*tanh(3*cos(t)-.8*sin(t))',0,2*3.14159,'c',''],ax=[-2.6,2.6,-1.6,1.6,'H','B'],h=215))
add(c,1348,F('Electromagnetic torque',R(28,45,55,95,'r','N','r'),R(317,45,55,95,'b','S','b'),*[A(85,y,315,y,'c') for y in [62,90,119]],['pg',[140,45,254,70,254,146,140,121],'a'],A(140,88,140,34,'g','F'),A(254,90,254,146,'g','F'),T(200,174,'Torque on current-carrying coil')))
add(c,1429,N[(c,295)])
add(c,1590,F('Transformer construction',R(85,26,230,128,'m','','m'),R(143,55,114,70,'m'),*[L(85,45+i*13,139,45+i*13,'c') for i in range(7)],*[L(261,45+i*13,315,45+i*13,'a') for i in range(7)],T(110,167,'Primary N₁'),T(290,167,'Secondary N₂'),A(152,40,249,40,'g','Flux')))
add(c,1682,F('No-load transformer phasors',A(95,100,355,100,'c','V₁, Iw'),A(95,100,95,164,'a','Im'),A(95,100,190,164,'g','I₀'),T(235,155,'Magnetizing current lags 90°')))
add(c,1700,F('Approximate transformer equivalent circuit',['src',38,90,'V₁'],L(38,76,38,35),['res',38,35,118,'c','R₁'],['ind',118,35,206,'g','X₁'],['res',206,35,284,'a','R₂′'],['ind',284,35,365,'v','X₂′'],L(38,104,38,148),L(38,148,365,148),R(108,68,22,40,'c','Rc'),L(119,35,119,68),L(119,108,119,148),R(180,68,22,40,'a','Xm'),L(191,35,191,68),L(191,108,191,148),T(365,90,'Load')))
add(c,1847,FLOW('Transformer types',['Core type — windings on limbs','Shell type — core surrounds windings','Autotransformer — shared winding','Instrument transformer — measurement']))
add(c,1882,FLOW('AC electrical engineering',['Sinusoidal AC','Magnetic circuits','Three-phase circuits','Transformers']))
add(c,2058,F('Electromechanical conversion',R(20,46,155,76,'c','Motor'),A(5,84,19,84,'a'),A(176,84,195,84,'g'),R(225,46,155,76,'a','Generator'),A(205,84,224,84,'g'),A(381,84,397,84,'c'),T(99,145,'Electrical → mechanical'),T(302,145,'Mechanical → electrical')))
add(c,2114,F('Rotating machine anatomy',*[C(42+i*75,88,32,['m','c','a','g','v'][i]) for i in range(5)],L(7,88,387,88),*[T(42+i*75,140,s,s=10) for i,s in enumerate(['Housing','Stator','Rotor','Bearing','Shaft'])]))
add(c,2129,F('Brushed DC machine',C(200,86,76,'m'),C(200,86,46,'a'),R(95,59,50,54,'r','N','r'),R(255,59,50,54,'b','S','b'),C(200,86,16,'g'),L(200,70,200,102),R(173,78,10,15,'m'),R(217,78,10,15,'m'),T(200,177,'Rotor, split-ring commutator, brushes')))
add(c,2277,F('Squirrel-cage induction motor',C(200,89,82,'c'),C(200,89,49,'m','m'),*[A(200+49*__import__('math').cos(i*3.14159/4),89+49*__import__('math').sin(i*3.14159/4),200+70*__import__('math').cos(i*3.14159/4),89+70*__import__('math').sin(i*3.14159/4),'a') for i in range(8)],C(200,89,13,'g'),T(200,179,'Stator field, air gap and cage rotor')))
add(c,2333,F('Induction machine per-phase circuit',['src',30,95,'V'],L(30,80,30,35),['res',30,35,110,'c','R₁'],['ind',110,35,192,'g','X₁'],['res',192,35,275,'a','R₂′/s'],['ind',275,35,370,'v','X₂′'],L(370,35,370,150),L(370,150,30,150),L(30,150,30,109),R(182,67,20,45,'m','Xm'),L(192,35,192,67),L(192,112,192,150)))
def opamp(title,feedback='feedback'):
 return F(title,['pg',[145,39,145,141,259,90],'c','c'],T(158,65,'+'),T(158,114,'−'),L(42,65,145,65),L(42,114,145,114),L(259,90,365,90),T(51,53,'v₊'),T(51,102,'v₋'),T(350,77,'vₒ'),L(295,90,295,157),L(295,157,105,157),L(105,157,105,114),T(200,174,feedback))
add(c,2442,F('Ideal operational amplifier',['pg',[145,35,145,145,270,90],'c','c'],T(159,63,'+'),T(159,116,'−'),L(35,63,145,63),L(35,116,145,116),L(270,90,373,90),T(55,47,'v₊'),T(55,132,'v₋'),T(350,72,'vₒ'),T(195,20,'+Vcc'),T(195,166,'−Vcc')))
add(c,2561,opamp('Unity-gain buffer','Direct negative feedback'))
add(c,2662,opamp('Op-amp integrator and differentiator','Integrator: R input, C feedback; differentiator: C input, R feedback'))
add(c,2738,FLOW('Analog differential-equation computation',['Summing junction','Gain coefficients','First integrator','Second integrator','Feedback']))
add(c,2780,curves('Amplifier versus comparator transfer','input (V)','output (V)',[('max(-5,min(5,2*x))','c','Amplifier'),('x>=0?5:-5','a','Comparator')],-5,5,-6,6))
add(c,2851,opamp('Inverting Schmitt trigger','Positive feedback divider sets thresholds'))
add(c,3019,FLOW('Three-bit flash ADC',['Analog input + reference ladder','7 parallel comparators','Thermometer code','Priority encoder','Three-bit output']))
add(c,3115,FLOW('Signal acquisition chain',['Physical quantity','Sensor','Signal conditioning','ADC','Digital processing']))
add(c,3371,FLOW('Digital measurement chain',['Input','Signal conditioning','ADC','Digital display']))
add(c,3455,F('Lissajous figures',*[['par','15+48*cos(t)+'+str(i*96),'sin(t+'+str(p)+')*32+70',0,2*3.14159,'c',''] for i,p in enumerate([0,.7854,1.5708,3.14159])],*[T(48+i*96,127,s) for i,s in enumerate(['0°','45°','90°','180°'])],h=155))
# Use actual already reviewed measurement target and strain-gauge schematics by cross-course reference.
M['ELL1000']={3315:('AML2060',3),3510:('AML2060',109)}
add(c,3522,FLOW('Complete measurement chain',['Physical quantity','Sensor','Conditioning','ADC','Microcontroller']))
c='PYL1002'
add(c,41,curves('Potential energy around equilibrium','position','U',[('x*x','g','Stable'),('-x*x','r','Unstable'),('0','m','Neutral')],-2,2,-4.5,4.5))
add(c,149,F('SHM phase-space orbit',['par','cos(t)','sin(t)',0,2*3.14159,'c',''],ax=[-1.25,1.25,-1.25,1.25,'x/A','v/(Aω₀)'],h=215))
add(c,214,F('Spring, pendulum and LC oscillator',['wall',20,24,112],['spring',20,70,100,'a','k'],R(100,50,43,40,'c','m'),L(200,15,200,130),L(200,15,250,110,'c'),C(250,110,12,'g','g'),T(215,56,'θ'),['ind',287,35,378,'c','L'],L(287,35,287,130),L(378,35,378,77),['cap',378,86,'a','C'],L(378,95,378,130),L(287,130,378,130),T(78,155,'Spring'),T(220,155,'Pendulum'),T(335,155,'LC')))
add(c,518,F('Two coupled masses',['wall',12,35,145],['spring',12,90,100,'c','k'],R(100,64,52,52,'m','m'),['spring',152,90,248,'a','κ'],R(248,64,52,52,'m','m'),['spring',300,90,388,'c','k'],['wall',388,35,145]))
add(c,843,FLOW('From oscillators to waves',['Individual SHM','Damped and driven SHM','Coupled oscillators','Continuous waves']))
add(c,933,curves('Waveform symmetry','x','f(x)',[('cos(x)','c','Even'),('sin(x)','a','Odd'),('sin(x)*sin(2*x)','g','Product')],-3.14,3.14,-1.2,1.2))
add(c,1051,curves('Normalized Gaussian profiles','x','density',[('exp(-x*x/2)/sqrt(2*pi)','c','σ=1'),('exp(-x*x/8)/(2*sqrt(2*pi))','a','σ=2'),('exp(-2*x*x)*2/sqrt(2*pi)','g','σ=.5')],-5,5,0,.85))
add(c,1110,F('Transverse and longitudinal waves',['par','t','55+28*sin(t/26)',15,385,'c',''],A(25,12,367,12,'a','Propagation'),*[C(x+7*__import__('math').sin(x/12),130,3,'a','a') for x in range(20,380,10)],A(25,155,367,155,'a','Propagation'),T(200,92,'Transverse'),T(200,175,'Longitudinal')))
add(c,1138,F('Differential string element',['par','t','100+35*sin(t/70)',15,385,'c',''],C(175,121,3,'r'),C(222,99,3,'r'),A(175,121,118,138,'a','T'),A(222,99,275,72,'a','T'),L(175,145,222,145),T(199,160,'dx')))
add(c,1455,F('Acoustic pipe standing modes',*[e for i,n in enumerate([1,2,3]) for e in [L(30,19+i*55,370,19+i*55),L(30,51+i*55,370,51+i*55),['par','t','35+'+str(i*55)+'+13*cos('+str(n)+'*pi*(t-30)/340)',30,370,'c',''],T(20,35+i*55,'n='+str(n))]],h=185))
add(c,1559,F('Reflection and transmission at a boundary',L(200,15,200,171,'m'),A(35,60,190,60,'c','Incident'),A(190,105,35,105,'a','Reflected'),A(210,60,370,60,'g','Transmitted'),T(105,155,'Medium 1: Z₁'),T(295,155,'Medium 2: Z₂')))
add(c,1632,F('Fixed and free end reflection',L(175,15,175,160,'m'),['par','t','50-20*exp(-(((t-110)/25)**2))',10,175,'c',''],['par','t','120+20*exp(-(((t-110)/25)**2))',10,175,'a',''],L(375,15,375,160,'m'),['par','t','50-20*exp(-(((t-310)/25)**2))',210,375,'c',''],['par','t','120-20*exp(-(((t-310)/25)**2))',210,375,'a',''],T(95,174,'Fixed: inverted'),T(295,174,'Free: same sign')))
add(c,1713,F('Moving sound source',*[C(60+24*i,92,14+18*(5-i),'c') for i in range(6)],C(180,92,5,'r','r'),A(180,92,345,92,'a','Velocity'),T(200,174,'Wavefronts compress ahead of the source')))
add(c,1771,F('Echo sounding',L(10,45,390,45,'c'),['pg',[135,30,260,30,237,48,159,48],'m','m'],L(10,155,390,155,'m'),A(185,51,185,149,'a','Outgoing pulse'),A(210,149,210,51,'g','Echo'),T(302,104,'d = ct/2')))
add(c,1804,FLOW('From decomposition to boundaries',['Fourier decomposition','Transverse waves','Acoustic waves','Reflection / Doppler']))
add(c,2020,F('Polarization types',*[['par',str(65+135*i)+'+40*cos(t)',str(90)+'+'+str(v)+'*cos(t+'+str(p)+')',0,2*3.14159,'c',''] for i,(v,p) in enumerate([(40,0),(40,1.5708),(20,1.5708)])],*[T(65+i*135,152,s) for i,s in enumerate(['Linear','Circular','Elliptical'])]))
add(c,2161,F('Wavefronts',*[L(x,30,x,137,'c') for x in range(20,120,20)],*[C(200,82,r,'c') for r in (15,30,45,62)],*[['par',str(335)+'+'+str(r)+'*cos(t)','82+'+str(r)+'*.5*sin(t)',0,2*3.14159,'a',''] for r in [15,30,48]],T(65,163,'Plane'),T(200,163,'Circular'),T(335,163,'Spherical (projection)')))
add(c,2171,F('Huygens construction',L(80,15,80,170,'c'),*[['par','80+45*cos(t)',str(y)+'+45*sin(t)',-1.5708,1.5708,'a',''] for y in [25,60,95,130,165]],L(125,15,125,170,'g'),A(130,90,350,90,'g','New wavefront travels')))
add(c,2261,F('Young double-slit geometry',L(110,10,110,60),L(110,66,110,118),L(110,124,110,180),L(360,10,360,180),*[['par','110+'+str(r)+'*cos(t)',str(y)+'+'+str(r)+'*sin(t)',-1.1,1.1,'c' if y==63 else 'a',''] for y in [63,121] for r in [30,60,95,135,180]],T(110,190,'Slits'),T(360,190,'Screen'),h=200))
add(c,2457,curves('Circular aperture Airy pattern','radial coordinate','normalized intensity',[('(abs(x)<1e-8?1:(2*(x/2-x**3/16+x**5/384-x**7/18432)/x)**2)','c','Paraxial central-lobe approximation')],0,3.5,0,1.1))
add(c,2760,F('Prism dispersion',['pg',[140,30,95,145,260,145],'m','m'],A(25,90,125,90,'m','White light'),*[A(180,105,370,78+i*16,col) for i,col in enumerate(['r','a','g','c','b','v'])],T(200,166,'Wavelength-dependent refraction')))
add(c,2848,F('Supersonic wavefront envelope',*[C(320-55*i,92,26*i,'c') for i in range(1,6)],L(320,92,45,-45,'a'),L(320,92,45,229,'a'),C(320,92,4,'r','r'),A(320,92,380,92,'g','Source'),T(200,173,'Mach cone')))
add(c,2869,F('Kelvin wake',['pg',[310,86,333,80,333,100,310,94],'m','m'],L(310,90,45,0,'c'),L(310,90,45,180,'c'),*[['pl',[310-i*40,90-i*13,290-i*40,90,310-i*40,90+i*13],'a'] for i in range(1,6)],A(333,90,385,90,'g'),T(200,175,'Wake envelope')))
add(c,2913,F('Seismic waves',*[C(x+5*__import__('math').sin(x/11),36,3,'c','c') for x in range(20,380,10)],['par','t','83+17*sin(t/20)',15,385,'a',''],['par','t','130+11*cos(t/18)',15,385,'g',''],T(55,15,'P: compression'),T(55,60,'S: shear'),T(76,108,'Surface waves'),h=170))
add('AML2070',337,F('Cellular mechanics: four measurement techniques',
 T(99,12,'Atomic force microscopy'),R(25,30,110,8,'m'),C(130,51,12,'a','a'),C(130,85,23,'g','g'),A(130,15,130,38,'a','F'),A(65,48,95,34,'c','Laser'),A(95,34,115,16,'c','Detector'),
 T(300,12,'Micropipette aspiration'),C(274,70,30,'g','g'),L(295,58,381,58),L(295,81,381,81),R(298,60,36,19,'g','','g'),A(335,70,375,70,'a','ΔP'),T(325,94,'Aspiration length'),
 T(99,126,'Optical tweezers'),['pg',[45,152,145,152,95,201],'c','c'],['pg',[45,248,145,248,95,201],'c','c'],C(107,201,10,'a','a'),L(95,182,95,220,'m'),A(107,201,95,201,'g','F'),
 T(300,126,'Magnetic microrheometry'),C(302,216,34,'g','g'),C(302,181,11,'a','a'),L(302,192,280,233,'m'),L(302,192,325,233,'m'),A(268,154,353,154,'c'),T(368,154,'B','c'),['par','302+18*cos(t)','181+18*sin(t)',-2.7,1,'a','Torque',1],h=260))
# Four distinct response curves, with the hysteresis return path separated.
def graph_panel(i,lab,paths):
 x=15+(i%2)*200;y=85+(i//2)*100
 return [L(x,y,x+165,y),L(x,y,x,y-73),T(x+82,y+10,lab)]+[['pl',[v for a,b in path for v in [x+a,y-b]],'c' if j==0 else 'a'] for j,path in enumerate(paths)]
N['AML2060',224]=F('Static characteristics',*[a for i,(lab,paths) in enumerate([
 ('Linear',[[(0,0),(155,64)]]),
 ('Nonlinear',[[(0,0),(35,3),(70,12),(105,34),(155,67)]]),
 ('Hysteresis',[[(0,0),(40,10),(80,27),(120,48),(155,65)],[(155,65),(120,57),(80,40),(40,23),(0,0)]]),
 ('Dead zone',[[(0,0),(46,0),(155,65)]])
]) for a in graph_panel(i,lab,paths)],h=205)
# JS expression syntax used by the vector renderer.
for f in N.values():
 for item in f.get('el',[]):
  if item[0] in ('fn','par','shade','field','vf'):
   for i in range(1,3 if item[0] in ('par','shade','vf') else 2):
    if isinstance(item[i],str):
     import re
     item[i]=re.sub(r'\bpi\b','PI',item[i])
     item[i]=re.sub(r'-\(\(([^)]*)\)\s*\*\*2\)',r'-( (\1)**2 )',item[i])
     item[i]=re.sub(r'-\(\(([^)]*)\)/([^)]*)\)\*\*2',r'-(((\1)/\2)**2)',item[i])
