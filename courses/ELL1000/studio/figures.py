"""Original explanatory vector diagrams for unavailable copied images."""
from pathlib import Path
import json,re,html,math
root=Path(__file__).resolve().parents[1];studio=root/'studio';assets=root/'assets'
C='#65dbe8';A='#f4c76d';W='#edf5fc';M='#b5c6d7';B='#112637'
def esc(s):return html.escape(s)
def tx(x,y,t,size=15,col=W):return f'<text x="{x}" y="{y}" fill="{col}" font-size="{size}" font-family="system-ui,sans-serif" text-anchor="middle">{esc(t)}</text>'
def line(x,y,X,Y,c=C,w=2):return f'<path d="M{x} {y}L{X} {Y}" stroke="{c}" stroke-width="{w}" fill="none"/>'
def rect(x,y,w,h,c=C,fill=B,rx=4):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{c}" stroke-width="2"/>'
def circ(x,y,r,c=C,fill='none'):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{c}" stroke-width="2"/>'
def arrow(x,y,X,Y,c=C):
 a=math.atan2(Y-y,X-x);return line(x,y,X,Y,c)+line(X,Y,X-9*math.cos(a-.45),Y-9*math.sin(a-.45),c)+line(X,Y,X-9*math.cos(a+.45),Y-9*math.sin(a+.45),c)
def wave(x,y,w,h,phase=0,c=C):
 pts=' '.join(f'{x+w*i/100:.2f},{y-h*math.sin(i/100*4*math.pi+phase):.2f}' for i in range(101));return f'<polyline points="{pts}" stroke="{c}" fill="none" stroke-width="2"/>'
def chip(title):
 out=rect(110,90,190,120,C,B,12)+tx(205,142,title,19)+tx(205,165,'functional model',13,M)
 for i in range(4):out+=line(80,105+i*28,110,105+i*28)+line(300,105+i*28,330,105+i*28)
 return out+tx(67,84,'Inputs',13)+tx(349,84,'Output',13)+arrow(335,150,385,150)
def motor(mode):
 out=circ(210,140,91)+circ(210,140,64,A)+circ(210,140,27,C,B)+tx(210,144,'rotor',13)
 for i in range(6):
  a=i*math.pi/3;x=210+78*math.cos(a);y=140+78*math.sin(a);out+=circ(x,y,9,A,B)+tx(x,y+4,'+' if i%2==0 else '−',12)
 out+=arrow(210,140,260,95,A)+tx(322,65,'Stator',15)+line(306,70,274,78)+tx(210,253,mode,15)
 return out
def transformer(title):
 out=rect(112,58,192,168,A,'none',10)+rect(147,91,122,102,A,'none',4)
 for x in [127,288]:
  for i in range(7):out+=f'<ellipse cx="{x}" cy="{86+i*16}" rx="25" ry="8" fill="none" stroke="{C}" stroke-width="2"/>'
 out+=arrow(180,64,240,64,A)+tx(210,52,'Common flux Φ',13)+tx(64,145,'N₁',18)+tx(357,145,'N₂',18)+tx(210,250,title,15)
 return out
def instrument(kind):
 out=rect(70,65,280,165,C,B,12)
 if kind=='Analogue meter':
  out+=f'<path d="M110 175 A100 100 0 0 1 310 175" fill="none" stroke="{M}" stroke-width="2"/>'+arrow(210,175,267,102,A)+circ(210,175,5,A)
  for i in range(11):
   a=math.pi*i/10;out+=line(210+90*math.cos(a),175-90*math.sin(a),210+100*math.cos(a),175-100*math.sin(a),M)
 elif kind=='Digital meter':out+=rect(110,95,200,64,M,'#071721')+tx(210,137,'4.545 V',27,C)+circ(210,190,18,A)
 else:
  out+=rect(90,85,240,112,M,'#071721')
  for i in range(1,8):out+=line(90+i*30,85,90+i*30,197,M,.4)
  for i in range(1,4):out+=line(90,85+i*28,330,85+i*28,M,.4)
  out+=wave(90,141,240,37)+tx(210,216,'Time →',13)
 return out+tx(210,256,kind)
def bridge():
 out=''
 for x,y,X,Y,n in [(210,50,100,140,'R₁'),(210,50,320,140,'R₃'),(100,140,210,230,'R₂'),(320,140,210,230,'Rₓ')]:
  out+=line(x,y,X,Y);mx=(x+X)/2;my=(y+Y)/2;out+=rect(mx-24,my-11,48,22,A,B)+tx(mx,my+5,n,13)
 out+=line(100,140,320,140)+circ(210,140,23,C,B)+tx(210,145,'Vd',13)+tx(210,267,'Null when midpoint voltages match',14)
 return out
def strain():
 out=rect(55,110,310,45,A,B)+rect(50,70,14,145,M,M)+arrow(355,70,355,105,A)+tx(352,60,'Load',13)+rect(98,118,80,28,C,'none')
 for i in range(9):out+=line(102+i*8,121,102+i*8,143,C)
 return out+tx(138,101,'Strain gauge',13)+tx(210,195,'ΔR/R = GF ε',20)
def breadboard():
 out=rect(65,55,290,180,C,B)
 for x in range(10):
  for y in range(10):out+=circ(83+x*28,71+y*16+(12 if y>=5 else 0),3,M,M)
 out+=rect(70,140,280,10,A,'none')+tx(210,254,'Schematic terminal groups; centre gap',14)
 return out
def field():
 out=rect(165,110,90,60,A,B)+tx(184,145,'N',19)+tx(235,145,'S',19)
 for i in range(3):
  h=45+i*24;out+=f'<path d="M180 110 C40 {110-h} 380 {110-h} 240 110 M240 170 C380 {170+h} 40 {170+h} 180 170" fill="none" stroke="{C}" stroke-width="2"/>'
 return out+arrow(190,140,229,140,A)+tx(210,272,'Closed magnetic flux paths',14)
def potential():
 return line(55,230,365,230,M)+line(95,190,95,65,A)+line(95,65,325,65,A)+circ(125,51,12,C,C)+circ(310,216,12,C,C)+arrow(125,75,125,215)+tx(210,56,'Higher potential',15)+tx(210,250,'Lower potential',15)+tx(210,145,'ΔU = q ΔV',20)
def sensor(kind):
 return rect(40,95,92,70,A,B)+tx(86,124,kind,13)+tx(86,145,'quantity',12)+arrow(132,130,170,130)+rect(170,95,85,70,C,B)+tx(212,125,'Sensor',14)+tx(212,145,'signal',12)+arrow(255,130,285,130)+rect(285,95,100,70,C,B)+tx(335,125,'ADC',15)+tx(335,145,'code',13)+tx(210,215,'Physical quantity → electrical signal → data',14)
def opamp():
 return f'<path d="M130 75 L130 210 L300 142 Z" fill="{B}" stroke="{C}" stroke-width="2"/>'+line(65,105,130,105)+line(65,180,130,180)+line(300,142,365,142)+tx(151,110,'+',18)+tx(151,185,'−',18)+tx(210,145,'A',20)+tx(62,90,'v+',14)+tx(62,168,'v−',14)+tx(359,125,'vo',14)+tx(210,255,'Differential input / limited output',14)
def choose(alt,chapter):
 a=alt.lower()
 if 'potential' in a:return 'Electric potential analogy',potential()
 if 'magnetic field' in a:return 'Magnetic flux',field()
 if 'transformer' in a or 'autotransformer' in a or 'ct accuracy' in a or 'inductance calculations' in a:return 'Transformer magnetic model',transformer('Shared magnetic path (conceptual)')
 if any(k in a for k in ['motor','rotor','stator','asenkron','generator','генератор','generatoare','stepper','cage'] ) and not any(k in a for k in ['function','waveform','siglent','arbitrary','frequency generator']):
  kind='Synchronous machine' if 'synchronous' in a and 'asynchronous' not in a else 'Induction machine' if any(k in a for k in ['induction','asenkron','cage','stator','rotor']) else 'Rotating electrical machine'
  return kind,motor(kind)
 if 'opamp' in a or 'amplificador' in a or 'comparator' in a or 'saturación' in a:return 'Amplifier / comparator model',opamp()
 if any(k in a for k in ['oscilloscope','oscilloscopes','cathode ray']):return 'Oscilloscope signal display',instrument('Oscilloscope')
 if any(k in a for k in ['function generator','waveform function','siglent']):return 'Signal generator',instrument('Function generator')
 if 'analogue' in a or 'analog' in a:return 'Analogue meter',instrument('Analogue meter')
 if any(k in a for k in ['multimeter','voltm','robot or human']):return 'Digital meter',instrument('Digital meter')
 if any(k in a for k in ['breadboard','perfboard']):return 'Breadboard topology',breadboard()
 if any(k in a for k in ['strain','cantilever','gauge','ゲージ']):return 'Strain and gauge',strain()
 if any(k in a for k in ['ntc','temperature']):return 'Temperature sensing',sensor('Temperature')
 if any(k in a for k in ['light','ldr']):return 'Light sensing',sensor('Light')
 if 'mems' in a:return 'MEMS sensing',sensor('Motion')
 if 'microcontroller' in a or 'microcontroller' in a or 'микроконтроллер' in a or 'embedded' in a:return 'Microcontroller data path',chip('Controller')
 return 'Sensing and measurement',sensor('Input')
def save(file,title,body):
 (assets/file).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 294" role="img" aria-label="{esc(title)}"><title>{esc(title)}</title><rect width="420" height="294" rx="16" fill="#081923"/>{tx(210,28,title,18)}{body}</svg>\n')
for file in studio.glob('ch*.mjs'):
 d=json.loads(file.read_text().split('export default ')[1][:-2])
 for fig in d['images']:
  title,body=choose(fig['alt'],d['number']);save(fig['file'],title,body)
for name,title,body in [
 ('studio-field.svg','Magnetic circuit field',field()),('studio-transformer.svg','Mutual flux and windings',transformer('Ideal coupled windings')),
 ('studio-motor.svg','Machine stator and rotor',motor('Rotating field model')),('studio-opamp.svg','Operational amplifier',opamp()),
 ('studio-bridge.svg','Wheatstone bridge',bridge()),('studio-strain.svg','Strain-gauge model',strain()),
 ('studio-virtual-scope.svg','Oscilloscope display',instrument('Oscilloscope')),('studio-sensor.svg','Signal acquisition',sensor('Physical input')),
 ('studio-breadboard.svg','Breadboard topology',breadboard())]:save(name,title,body)
# Reconstruct mathematical diagrams whose in-chat SVGs were omitted from text.
def star_delta():
 out=tx(108,54,'Star (Y)',17)+tx(313,54,'Delta (Δ)',17)
 for x,y,t in [(108,78,'R'),(45,210,'Y'),(171,210,'B')]:
  out+=line(108,153,x,y)+circ(x,y,4,A)+tx(x,y-10,t,13)
 out+=circ(108,153,5,C)+tx(120,146,'N',13)+tx(108,252,'Common neutral',12)
 pts=[(313,80,'R'),(247,210,'Y'),(379,210,'B')]
 for j in range(3):
  x,y,t=pts[j];X,Y,_=pts[(j+1)%3];out+=line(x,y,X,Y)+circ(x,y,4,A)+tx(x,y-10,t,13);mx=(x+X)/2;my=(y+Y)/2;out+=rect(mx-12,my-7,24,14,A,B)
 return out+tx(313,252,'Closed three-branch loop',12)
def phasors():
 out=line(35,146,385,146,M)+line(210,40,210,252,M)
 for a,t,col in [(0,'R',C),(-120,'Y',A),(120,'B','#f472b6')]:
  x=210+100*math.cos(math.radians(a));y=146-100*math.sin(math.radians(a));out+=arrow(210,146,x,y,col)+tx(x+(10 if x>210 else -10),y-8,t,16,col)
 return out+tx(210,276,'Balanced vectors sum to zero',14)
def magnetics():
 out=rect(65,55,300,178,A,'none',18)+rect(105,95,220,98,A,'none',8)+rect(180,53,12,44,'#081923','#081923',0)
 out+=tx(186,46,'Air gap g',12)+arrow(130,77,177,77,C)+arrow(194,77,250,77,C)+arrow(340,110,340,168,C)+arrow(285,214,220,214,C)
 for i in range(6):out+=f'<ellipse cx="85" cy="{100+i*19}" rx="31" ry="8" fill="none" stroke="{C}" stroke-width="2"/>'
 return out+tx(210,138,'NI = Φ(ℛcore + ℛgap)',17)+tx(210,262,'Equal flux in series path; fringing neglected',13)
def powerflow():
 return rect(25,95,112,70,C,B)+tx(81,122,'Air-gap',15)+tx(81,144,'P_g',16)+arrow(137,130,172,130)+rect(172,95,106,70,A,B)+tx(225,122,'Converted',13)+tx(225,143,'(1−s) P_g',15)+arrow(278,130,312,130)+rect(312,95,84,70,C,B)+tx(354,122,'Shaft',13)+tx(354,143,'P_out',15)+arrow(150,130,150,205,A)+tx(150,225,'s P_g',15)+tx(150,244,'Rotor copper loss',12)+arrow(290,130,290,205,A)+tx(290,225,'Mechanical losses',12)
def hysteresis():
 out=line(50,232,390,232,M)+line(210,48,210,252,M)+tx(386,250,'vi',14)+tx(220,48,'vo',14)
 out+=line(60,92,285,92,C,3)+arrow(285,92,285,185,C)+line(285,185,365,185,C,3)+line(365,185,135,185,A,3)+arrow(135,185,135,92,A)+line(135,92,60,92,A,3)
 out+=line(135,78,135,232,M,.8)+line(285,78,285,232,M,.8)+tx(135,249,'VLT',13)+tx(285,249,'VUT',13)+tx(210,275,'Inverting threshold depends on previous state',13)
 return out
def adc():
 out=line(50,235,385,235,M)+line(50,54,50,235,M)+tx(380,254,'vin',13)+tx(68,54,'code',13)
 for k in range(8):
  x=50+k*39;y=227-k*22;out+=line(x,y,x+39,y,C,3)
  if k<7:out+=line(x+39,y,x+39,y-22,C,2)
  out+=tx(x+18,y-6,str(k),11,A)
 return out+tx(216,275,'Three-bit example: eight equal-width codes',13)
def feedback():
 out=rect(136,92,128,58,C,B)+tx(200,126,'A',20)+arrow(40,120,89,120)+circ(108,120,19,A,B)+tx(108,125,'Σ',15)+arrow(127,120,136,120)+arrow(264,120,380,120)+tx(60,96,'vi',14)+tx(350,96,'vo',14)+line(315,120,315,195)+line(315,195,250,195)+rect(164,174,86,42,A,B)+tx(207,201,'β',18)+line(164,195,108,195)+arrow(108,195,108,139,A)+tx(124,160,'−',14,A)+tx(210,257,'Af = A / (1 + Aβ)',17)
 return out
for name,title,body in [('studio-star-delta.svg','Star and delta topology',star_delta()),('studio-three-phase.svg','Three-phase phasors',phasors()),('studio-air-gap.svg','Core and air-gap reluctance',magnetics()),('studio-power-flow.svg','Induction motor power flow',powerflow()),('studio-hysteresis.svg','Schmitt trigger hysteresis',hysteresis()),('studio-adc.svg','Ideal ADC transfer characteristic',adc()),('studio-feedback.svg','Negative-feedback block model',feedback())]:save(name,title,body)
