from pathlib import Path
import json, math
R=Path(__file__).resolve().parents[2]
def load(c,ch,folder):
 p=R/'courses'/c/f'{folder}/ch{ch:02}.mjs';head,raw=p.read_text().split('export default ',1);d=json.loads(raw.strip().rstrip(';'));return p,head,d,d.get('chapter',d)['blocks']
def save(p,head,d):p.write_text(head+'export default '+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';\n')
def find(bs,line):return next(b for b in bs if b.get('sourceLine')==line)
def m(s):return r'\('+s+r'\)'
tbls={
1:{785:[['Spring-mass system','LC circuit'],['Displacement','Charge'],['Velocity','Current'],['Mass','Inductance'],['Spring constant','Inverse capacitance'],['Kinetic energy','Magnetic energy'],['Potential energy','Electric energy'],[m(r'\omega=\sqrt{k/m}'),m(r'\omega=1/\sqrt{LC}')]]},
4:{8585:[['Quantity','Formula'],[m('a_0'),m(r'\frac1L\int_{-L}^L f(x)dx')],[m('a_n'),m(r'\frac1L\int_{-L}^L f(x)\cos(n\pi x/L)dx')],[m('b_n'),m(r'\frac1L\int_{-L}^L f(x)\sin(n\pi x/L)dx')],['Complex coefficient',m(r'c_n=\frac1{2L}\int_{-L}^L f(x)e^{-in\pi x/L}dx')],[m('k_n'),m(r'n\pi/L')],['Real-function symmetry',m(r'c_{-n}=c_n^*')],['Parseval',m(r'\frac1{2L}\int_{-L}^L |f(x)|^2dx=\sum_{n=-\infty}^\infty |c_n|^2')]],
8606:[['Function','Transform C(k)'],[m('1'),m(r'\delta(k)')],[m(r'e^{ik_0x}'),m(r'\delta(k-k_0)')],['Rectangular pulse, height A, width 2a',m(r'\frac{Aa}{\pi}\operatorname{sinc}(ka)')],[m(r'\delta(x-x_0)'),m(r'\frac{e^{-ikx_0}}{2\pi}')],[m(r'e^{-a|x|},\ a>0'),m(r'\frac{a}{\pi(a^2+k^2)}')],[m(r'e^{-x^2/(2s^2)},\ s>0'),m(r'\frac{s}{\sqrt{2\pi}}e^{-s^2k^2/2}')],[m(r'\cos k_0x'),m(r'\frac12[\delta(k-k_0)+\delta(k+k_0)]')]],
8618:[['Operation','Result'],[m(r'af+bg'),m(r'aC_f+bC_g')],[m(r'f(x-x_0)'),m(r'e^{-ikx_0}C_f(k)')],[m(r'e^{ik_0x}f(x)'),m(r'C_f(k-k_0)')],[m(r'f(ax),\ a\ne0'),m(r'\frac1{|a|}C_f(k/a)')],[m(r'f^{\prime}(x)'),m(r'ikC_f(k)')],[m(r'xf(x)'),m(r'iC_f^{\prime}(k)')],[m(r'(f*g)(x)'),m(r'2\pi C_f(k)C_g(k)')],[m(r'f(x)g(x)'),m(r'\int C_f(q)C_g(k-q)dq')]]},
7:{16437:[['Angle','Observed frequency'],[m(r'\theta=0'),m(r'f_s c/(c-v_s)')],[m(r'\theta=\pi/2'),m(r'f_s')],[m(r'\theta=\pi'),m(r'f_s c/(c+v_s)')]]},
9:{21255:[['Relative reflection phase','Bright reflection','Dark reflection'],['Same reflection phase',m(r'2nt\cos\theta_t=m\lambda_0'),m(r'2nt\cos\theta_t=(m+1/2)\lambda_0')],['Opposite reflection phase',m(r'2nt\cos\theta_t=(m+1/2)\lambda_0'),m(r'2nt\cos\theta_t=m\lambda_0')]],21594:[['Maximum',m(r'\beta'),'Relative intensity'],['Central','0','100%'],['First secondary','4.4934','4.72%'],['Second secondary','7.7253','1.65%'],['Third secondary','10.9041','0.83%'],['Fourth secondary','14.0662','0.50%']]},
10:{23299:[['Condition','Result'],[m(r'dv_p/d\lambda=0'),m(r'v_g=v_p')],[m(r'dv_p/d\lambda>0'),m(r'v_g<v_p')],[m(r'dv_p/d\lambda<0'),m(r'v_g>v_p')]],23485:[['Phase velocity','Group velocity'],['Track fixed phase','Track constructive interference across wave numbers'],[m('v_p=\omega/k'),m('v_g=d\omega/dk')],['Carrier phase motion','Narrowband envelope motion']]}}
for ch,items in tbls.items():
 p,h,d,bs=load('PYL1002',ch,'content')
 for line,rows in items.items():b=find(bs,line);b.update(cells=rows,reconstructed=True)
 if ch==4:
  for line,value in {5963:r'Multiply the original Fourier expansion by \(\cos mx\) and integrate:',5995:r'Similarly, multiply by \(\sin mx\) and integrate.',8576:r'For period \(2L\),','5772':r'For real functions defined on \((a,b)\), define the inner product'}.items():find(bs,int(line))['value']=value
 save(p,h,d)
# Theme-aware original engineering schematics using the existing offline figure DSL.
def rect(x,y,w,h,fill='m',edge='m',label=''):return ['r',x,y,w,h,fill,edge,label]
def arrow(x,y,x2,y2,c='o'):return ['ar',x,y,x2,y2,c]
def label(x,y,v,c='f',size=10):return ['t',x,y,v,c,size]
def ln(x,y,x2,y2,c='m',w=2):return ['l',x,y,x2,y2,c,0,w]
def shell():
 el=[rect(52,55,296,115,'b','m'),rect(30,78,22,70,'r','m'),rect(348,78,22,70,'r','m'),label(200,18,'Shell-side fluid enters / exits'),arrow(80,28,80,55,'b'),arrow(320,55,320,28,'b'),arrow(10,112,48,112,'r'),arrow(350,112,390,112,'r'),label(49,188,'Tube-side inlet','r'),label(348,188,'Tube-side outlet','r')]
 for y in (87,113,139):el.extend([ln(52,y,348,y,'r',5),arrow(80,y,135,y,'r'),arrow(200,y,200,y+12,'o')])
 for x,y,y2 in [(135,55,138),(220,91,170),(285,55,138)]:el.append(ln(x,y,x,y2,'m',5))
 el += [label(200,202,'Tube bundle · alternating baffles · indirect heat transfer')]
 return dict(h=216,el=el)
def electronics():
 el=[rect(112,164,176,24,'r','m','Heat-generating chip'),rect(95,152,210,12,'o','m','TIM'),rect(76,130,248,22,'m','m','Heat sink base')]
 for x in range(82,325,38):el.append(rect(x,37,12,93,'m','m'))
 for x in [135,200,265]:el.append(arrow(x,152,x,104,'r'))
 el += [arrow(25,60,65,60,'b'),arrow(325,60,375,60,'b'),label(200,20,'Cooling airflow through fins','b'),label(200,211,'Chip → interface → fins → ambient')]
 return dict(h=225,el=el)
def wall():
 el=[rect(75,45,65,100,'r','m','Brick'),rect(140,45,80,100,'o','m','Insulation'),rect(220,45,55,100,'b','m','Cladding'),label(37,28,'Indoor'),label(333,28,'Outdoor'),arrow(25,104,365,104,'r'),label(200,167,'Heat flows from warm side to cold side'),['pl',[75,57,140,65,220,124,275,138],'f',0,2]]
 return dict(h=185,el=el)
def double():
 return dict(h=205,el=[rect(45,40,310,128,'b','m'),rect(12,88,376,35,'r','m','Hot fluid · inner pipe'),arrow(18,105,75,105,'r'),arrow(325,105,382,105,'r'),arrow(345,63,75,63,'b'),arrow(345,145,75,145,'b'),label(200,17,'Cold fluid · annular passage, opposite direction','b'),arrow(200,93,200,70,'o'),arrow(235,120,235,144,'o'),label(200,187,'Counterflow; heat crosses the inner tube wall')])
def compact():
 el=[label(200,18,'Stacked narrow passages and conducting fins')]
 for j in range(5):
  y=36+j*31;c='r' if j%2==0 else 'b';el.append(rect(55,y,290,26,c,'m'));el.append(arrow(65 if j%2==0 else 335,y+13,335 if j%2==0 else 65,y+13,c))
  for x in range(90,315,33):el.append(ln(x,y+1,x+8,y+25,'m',1))
 el.append(label(200,210,'Alternating hot and cold passages · large wetted area'))
 return dict(h=225,el=el)
def radiator():
 el=[rect(68,45,264,120,'r','m'),label(200,20,'Radiator core: coolant inside tubes'),arrow(20,60,68,60,'r'),arrow(332,148,380,148,'r')]
 for y in range(58,155,18):el.append(ln(70,y,330,y,'m',3))
 for x in range(86,315,26):el.append(ln(x,45,x,165,'m',1))
 for x in [110,200,290]:el.append(arrow(x,177,x,195,'b'))
 el.append(label(200,211,'Air passes across the fins, carrying heat away','b'))
 return dict(h=225,el=el)
def spectrum():
 # Boundaries illustrative, logarithmic wavelength axis (m).
 vals=[(-12,'γ'),(-10,'X'),(-8,'UV'),(math.log10(400e-9),'visible'),(math.log10(700e-9),'IR'),(-3,'microwave'),(0,'radio'),(3,'')]
 x=lambda a:25+(a+12)*350/15
 el=[label(200,22,'Electromagnetic radiation: λ increases →')]
 for (a,t),(b,_) in zip(vals,vals[1:]):
  el.append(rect(x(a),65,x(b)-x(a),28,'m','m'))
  if t=='visible':el.extend([ln(x(a),65,180,45,'o'),label(180,40,'visible 400–700 nm','o',9)])
  else:el.append(label((x(a)+x(b))/2,79,t,'f',9))
 for a,t in [(-12,'1 pm'),(-9,'1 nm'),(-6,'1 µm'),(-3,'1 mm'),(0,'1 m'),(3,'1 km')]:el.extend([ln(x(a),95,x(a),107),label(x(a),119,t,'f',9)])
 el += [label(200,145,'Frequency decreases as wavelength increases (c = fλ)'),label(200,168,'Thermal emission spans wavelengths; IR often dominates')]
 return dict(h=180,el=el)
def planck():
 # Planck spectral emissive power per µm, converted to kW/(m² µm).
 c1=2*math.pi*6.62607015e-34*299792458**2;c2=6.62607015e-34*299792458/1.380649e-23
 el=[]
 for T,c in [(800,'b'),(1100,'o'),(1500,'r')]:
  ps=[]
  for i in range(240):
   u=.25+i*(14.75/239);lam=u*1e-6;ps.extend([u,c1/(lam**5*math.expm1(c2/(lam*T)))*1e-9])
  el.append(['pl',ps,c,0,2])
  u=2897.771955/T;y=c1/((u*1e-6)**5*math.expm1(c2/((u*1e-6)*T)))*1e-9;el.append(['t',u+1,y*.97,f'{T} K',c,10])
 return dict(h=250,ax=[0,15,0,120,'Wavelength (µm)','Eλ (kW/m²·µm)'],ticks={'x':[0,3,6,9,12,15],'y':[0,30,60,90,120]},el=el)
visuals={1:{626:('Automobile radiator: crossflow over coolant tubes',radiator()),632:('Shell-and-tube heat exchanger',shell()),638:('Heat transfer in an electronic package',electronics()),644:('Multilayer building wall',wall())},11:{8906:('Concentric double-pipe heat exchanger',double()),8914:('Shell-and-tube exchanger with baffles',shell()),8922:('Compact plate-fin exchanger',compact())},13:{10065:('Electromagnetic spectrum',spectrum()),10221:('Blackbody spectral emissive power (Planck law)',planck())}}
for ch,items in visuals.items():
 p,h,d,bs=load('AML2080',ch,'notes')
 for line,(title,fig) in items.items():
  b=find(bs,line);b.update(kind='figure-title',value=title,fig=fig,originalKind='image-ref');b.pop('artifact',None)
 save(p,h,d)
print('Reconstructed 9 PYL tables and 9 AML2080 schematics; 2 AML2080 references have existing neighboring figures.')
