"""Apply sourceLine-anchored academic corrections. Preserve block and section positions.
The original transcript is the source; this is the reproducible editorial projection."""
from pathlib import Path
import json, re
ROOT=Path(__file__).resolve().parents[2]
docs={}
changes=[]
def get(course,dir,ch):
    p=ROOT/'courses'/course/dir/f'ch{ch:02}.mjs'
    if p not in docs:
        head,raw=p.read_text().split('export default ',1)
        obj=json.loads(raw.strip().rstrip(';'))
        docs[p]=[head,obj,obj.get('chapter',obj)['blocks']]
    return docs[p][2]
def edit(c,d,ch,line,id,fn):
    b=get(c,d,ch)
    matches=[x for x in b if x.get('sourceLine')==line]
    if len(matches)!=1: raise ValueError((c,d,ch,line,len(matches)))
    a=matches[0]; old=json.dumps(a,sort_keys=True,ensure_ascii=False)
    fn(a)
    if json.dumps(a,sort_keys=True,ensure_ascii=False)!=old: changes.append(dict(id=id,course=c,section=d,chapter=ch,sourceLine=line,before=json.loads(old),after=a.copy()))
def val(c,d,ch,l,id,v,kind=None):
    def f(b):
        b['value']=v
        if kind:b['kind']=kind
        b.pop('artifact',None)
    edit(c,d,ch,l,id,f)
def hide(c,d,ch,l,id):
    # Keep original source blocks, IDs and section offsets.
    edit(c,d,ch,l,id,lambda b:b.update(artifact='reviewed-interface-residue'))
def eq(c,d,ch,l,id,*parts):
    val(c,d,ch,l,id,r'\begin{gathered}'+r'\\ '.join(parts)+r'\end{gathered}','math')
def boxed(c,d,ch,l,id):
    def f(b):
        v=b['value']
        if r'\end{gathered}' in v:return
        # Each independent, balanced box stays separate via a gathered environment.
        b['value']=r'\begin{gathered}'+v.replace(r'}\boxed{',r'}\\ \boxed{')+r'\end{gathered}'
    edit(c,d,ch,l,id,f)
def e207(ch,l,n,*parts):eq('AML2070','short-notes',ch,l,f'AH2070-{n:03}',*parts)
e207(1,190,1,r'W=\int\mathbf F\cdot d\mathbf x',r'K=\frac12mv^2')
e207(2,389,2,r'\text{Spring: }\sigma=E\varepsilon',r'\text{Dashpot: }\sigma=\eta\dot\varepsilon')
e207(2,406,3,r'\sigma(t)=E\varepsilon_0e^{-t/\tau}',r'\tau=\frac{\eta}{E}')
e207(3,566,4,r'F_x=T_1-\frac{T_2+T_3}{2}',r'F_y=\frac{\sqrt3}{2}(T_2-T_3)',r'F_R=\sqrt{F_x^2+F_y^2}')
e207(3,654,5,r'A=\frac{ns^2}{4\tan(\pi/n)}',r'P=ns',r'U=\frac12(A-1)^2+\frac12(P-P_0)^2')
e207(4,1154,6,r"G'=G_\infty+\sum_iG_i\frac{(\omega\tau_i)^2}{1+(\omega\tau_i)^2}",r"G''=\sum_iG_i\frac{\omega\tau_i}{1+(\omega\tau_i)^2}")
e207(5,1484,7,r'I=\frac{\pi}{4}(R_o^4-R_i^4)',r'J_p=\frac{\pi}{2}(R_o^4-R_i^4)')
e207(5,1594,8,r'l=\sqrt{a^2+b^2-2ab\cos\theta}',r'|r|=\frac{|ab\sin\theta|}{l}',r'|M|=F_t|r|')
e207(6,1644,9,r'\mathbf v_B=\mathbf v_A+\boldsymbol\omega\times\mathbf r_{B/A}',r'\mathbf a_B=\mathbf a_A+\boldsymbol\alpha\times\mathbf r_{B/A}+\boldsymbol\omega\times(\boldsymbol\omega\times\mathbf r_{B/A})')
e207(6,1911,10,r'\sum\mathbf F=m\mathbf a_{\mathrm{COM}}',r'\sum M_{\mathrm{COM}}=I_{\mathrm{COM}}\alpha')
e207(7,2465,11,r'A\propto r^2',r'R\propto L/r^4\quad(\text{constant viscosity})',r'V\propto r^2L',r'\sigma_\theta\propto pr/h\quad(\text{thin wall})')
e207(8,2509,12,r'\tau=K\dot\gamma^n',r'\mu_{\mathrm{app}}=K\dot\gamma^{n-1}')
e207(9,3012,13,r'v_i\approx\frac{x_{i+1}-x_{i-1}}{2\Delta t}',r'a_i\approx\frac{x_{i+1}-2x_i+x_{i-1}}{\Delta t^2}')
e207(9,3069,14,r'x=L_1\cos\theta_1+L_2\cos(\theta_1+\theta_2)',r'y=L_1\sin\theta_1+L_2\sin(\theta_1+\theta_2)')
e207(9,3176,15,r'\mathbf F=(F_x,F_y,F_z)',r'\mathbf M=(M_x,M_y,M_z)')
e207(9,3180,16,r'x_{\mathrm{COP}}=-M_y/F_z',r'y_{\mathrm{COP}}=M_x/F_z\quad(F_z\ne0)')
e207(9,3218,17,r'\sum\mathbf F=m\mathbf a_{\mathrm{COM}}',r'\sum M_{\mathrm{COM}}=I_{\mathrm{COM}}\alpha')
e207(9,3317,18,r'\sum_i r_iF_i=M',r'0\leq F_i\leq F_{i,\max}')
e207(9,3365,19,r'F_1^*=\frac{Mr_1}{r_1^2+r_2^2}',r'F_2^*=\frac{Mr_2}{r_1^2+r_2^2}')
e207(9,3392,20,r'\dot{\mathbf q}_{n+1}=\dot{\mathbf q}_n+\Delta t\,\ddot{\mathbf q}_n',r'\mathbf q_{n+1}=\mathbf q_n+\Delta t\,\dot{\mathbf q}_{n+1}')
for ch,l,n,v in [(1,1333,21,'Stanford Biomechanics of Movement — https://biomech.stanford.edu/'),(9,18994,23,'OpenSim — https://opensim.stanford.edu/')]:val('AML2070','notes',ch,l,f'AH2070-{n:03}',v)
for ch,l,n in [(2,2014,22),(2,2016,22),(9,19360,24),(9,19362,24),(2,3250,34),(3,4400,35),(3,4621,36),(3,5206,37),(3,5714,38),(6,11833,39),(7,14308,40)]+[(5,l,n) for n,l in enumerate([7613,8027,8315,8910,9167,9311,9634,9674,9683,9730,9749],41)]:
    hide('AML2070','notes',ch,l,f'AH2070-{n:03}')
eq('AML2070','notes',3,5076,'AH2070-052',"w''=-q^2w","w''''=q^4w")
eq('AML2070','notes',6,11499,'AH2070-053',r'v=\frac{120(0.7)}{60}=1.4\ \mathrm{m/s}',r'L_{\mathrm{stride}}=2(0.7)=1.4\ \mathrm m',r'T_{\mathrm{stride}}=\frac{120}{120}=1\ \mathrm s')
eq('AML2070','notes',9,17961,'AH2070-054',r"x(t+h)=x(t)+hx'(t)+\frac{h^2}{2}x''(t)+\frac{h^3}{6}x'''(t)+\cdots",r"x(t-h)=x(t)-hx'(t)+\frac{h^2}{2}x''(t)-\frac{h^3}{6}x'''(t)+\cdots")
eq('AML2070','notes',9,18188,'AH2070-055',r'M_x=y_{\mathrm{COP}}F_z',r'M_y=-x_{\mathrm{COP}}F_z')
eq('AML2070','notes',9,19614,'AH2070-056',r'x_{\mathrm{COP}}=-\frac{-70}{700}=0.10\ \mathrm m',r'y_{\mathrm{COP}}=\frac{35}{700}=0.05\ \mathrm m')
for b in get('AML2070','notes',9):
    if 20029<=b.get('sourceLine',0)<=20049:b['artifact']='reviewed-interface-residue'
def fix_description(b):
    for key in ('description','intro'):
        if isinstance(b.get(key),str):b[key]=b[key].replace('Increasing makes','Increasing the nonlinearity parameter B makes')
edit('AML2070','notes',4,5877,'AH2070-058',fix_description)
for ch,l,n,v in [(1,142,1,r'Thermal conductivity \(k=0.5\ \mathrm{W/(m\cdot K)}\)'),(1,144,2,r'Area \(A=2\ \mathrm{m^2}\)'),(1,146,3,r'Thickness \(L=0.1\ \mathrm m\)'),(1,148,4,r'Temperature difference \(\Delta T=60\ \mathrm K\)'),(1,194,5,r'The value of \(h\) depends on the fluid, flow conditions, surface geometry and other factors.'),(1,620,6,r'The value of \(h\) must be known or determined using an appropriate convection analysis or correlation. It cannot be calculated from the temperatures alone.'),(1,552,61,'Do not substitute temperatures expressed in degrees Celsius directly into the Stefan–Boltzmann equation. Convert them to absolute temperatures in kelvin first.')]:
    val('AML2080','notes',ch,l,f'AML2080-{n:03}',v)
for ch,l,n,parts in [(3,200,47,[r'R_{\mathrm{total}}=R_1+R_2+R_3',r'\dot Q=\frac{T_{\mathrm{hot}}-T_{\mathrm{cold}}}{R_{\mathrm{total}}}']),(3,210,48,[r'R_{\mathrm{cyl}}=\frac{\ln(r_2/r_1)}{2\pi kL}',r'\dot Q=\frac{T_1-T_2}{R_{\mathrm{cyl}}}']),(11,1589,49,[r'C_h=\dot m_hc_{p,h}',r'C_c=\dot m_cc_{p,c}']),(11,1630,50,[r'\Delta T_1=T_{h,i}-T_{c,i}',r'\Delta T_2=T_{h,o}-T_{c,o}']),(11,1634,51,[r'\Delta T_1=T_{h,i}-T_{c,o}',r'\Delta T_2=T_{h,o}-T_{c,i}']),(12,1702,52,[r'C_{\min}=\min(C_h,C_c)',r'C_{\max}=\max(C_h,C_c)']),(12,1773,53,[r'T_{h,o}=T_{h,i}-\frac{\dot Q}{C_h}',r'T_{c,o}=T_{c,i}+\frac{\dot Q}{C_c}'])]:
    eq('AML2080','short-notes',ch,l,f'AML2080-{n:03}',*parts)
for n,ch,l in [(26,1,378),(27,5,4674),(28,6,5683),(29,8,7433),(30,9,8035),(31,10,8637),(32,12,9826),(33,14,11659),(34,3,2944),(35,7,6962),(36,9,8135),(57,14,11562),(59,14,11665),(60,14,11661),(60,14,11663)]:
    hide('AML2080','notes',ch,l,f'AML2080-{n:03}')
# Legacy renderer uses consecutive math blocks; gathered keeps offsets and source metadata intact.
for n,ch,l in [(2,2,67),(3,2,358),(4,2,582),(5,2,844),(6,2,960),(7,2,972),(8,3,1333),(9,4,68),(10,4,176),(11,4,722),(12,4,740),(13,4,752),(14,4,1087),(15,4,1214),(16,4,1256),(17,4,1527),(18,6,357),(19,6,559),(20,6,587),(21,6,978),(22,7,210),(23,7,533),(24,7,629),(25,7,709),(26,7,713),(27,7,723),(28,7,1199),(29,7,1281),(30,8,503),(31,9,303),(32,10,530),(33,10,609),(34,10,796),(35,11,1152)]:
    boxed('ELL1000','studio',ch,l,f'ELL-{n:03}')
for n,ch,l in [(61,2,139),(63,2,324),(66,4,900),(68,4,1006),(73,6,1487),(75,7,1620),(76,7,1757),(79,8,2281),(80,8,2387),(81,9,2616),(82,10,2859),(83,10,2863),(84,10,2921),(85,10,2929),(87,11,3305),(88,11,3330),(89,11,3334),(90,11,3399)]:
    boxed('ELL1000','short-notes',ch,l,f'ELL-{n:03}')
for n,ch,l,parts in [(58,1,80,[r'W=Pt',r'1\text{ kWh}=3.6\times10^6\text{ J}']),(62,2,283,[r'V_{\mathrm{Th}}=V_{\mathrm{OC}}',r'I_N=I_{\mathrm{SC}}',r'V_{\mathrm{Th}}=I_NR_{\mathrm{Th}}',r'R_N=R_{\mathrm{Th}}']),(67,4,960,[r'X_L=X_C',r'\omega_0=1/\sqrt{LC}',r'f_0=1/(2\pi\sqrt{LC})']),(69,4,1072,[r'H(j\omega)=\frac1{1+j\omega RC}',r'|H|=\frac1{\sqrt{1+(\omega RC)^2}}',r'f_c=\frac1{2\pi RC}']),(70,5,1203,[r'\mathcal R_c=\frac{l_c}{\mu_0\mu_rA}',r'\mathcal R_g=\frac g{\mu_0A}',r'\Phi=\frac{NI}{\mathcal R_c+\mathcal R_g}']),(72,5,1322,[r'L=\frac{N^2}{\mathcal R}',r'M=k\sqrt{L_1L_2}',r'W_m=\frac12 LI^2=\frac12\mathcal R\Phi^2']),(74,6,1548,[r'W_1=V_LI_L\cos(30^\circ-\phi)',r'W_2=V_LI_L\cos(30^\circ+\phi)',r'\tan\phi=\sqrt3\frac{W_1-W_2}{W_1+W_2}',r'Q=\sqrt3(W_1-W_2)']),(91,11,3447,[r'|H(f)|=\frac1{\sqrt{1+(f/f_B)^2}}',r't_r\approx\frac{0.35}{f_B}\quad(\text{single-pole response})'])]:
    eq('ELL1000','short-notes',ch,l,f'ELL-{n:03}',*parts)
def resistance(b):b['rows'][4][1]={'kind':'text','value':r'\(R=V/I\) for an ohmic resistor'}
edit('ELL1000','short-notes',1,15,'ELL-056',resistance)
for n,ch,l,v in [(57,1,38,r'where \(\rho\) is resistivity, \(l\) is conductor length and \(A\) is cross-sectional area.'),(59,1,84,r'\(P>0\): element absorbs power (passive sign convention).'),(60,1,86,r'\(P<0\): element delivers power (passive sign convention).'),(64,3,645,r'where \(k\) is the coupling coefficient.'),(65,4,817,r'where \(V_m\) is peak amplitude, \(\omega\) is angular frequency and \(\phi\) is initial phase.'),(71,5,1280,r'where \(t\) is lamination thickness, with other parameters fixed.'),(77,8,2135,r'where \(P\) is pole count, \(\Phi\) is flux per pole, \(Z\) is the number of armature conductors and \(A\) is the number of parallel armature paths.'),(78,8,2243,r'where \(P\) is the number of poles.'),(86,10,3089,r'where the integer \(k\) is chosen to place the alias in the baseband.'),(145,3,679,r'\(v=Ri\). Dissipates energy; no state memory.')]:
    val('ELL1000','short-notes',ch,l,f'ELL-{n:03}',v)
for n,ch,l,v in [(1,1,33,r'One coulomb corresponds to the magnitude of charge carried by approximately \(6.242\times10^{18}\) electrons.'),(109,1,87,'Find the charge transported between 0 and 4 seconds.'),(110,1,619,r'Since \(p=dW/dt\),'),(111,2,1079,r'Substituting \(R_L=R_{\rm th}\),'),(112,3,72,r'Since \(C=Q/V\),'),(113,3,294,r'Substituting \(Q_i=C_iV\),'),(114,3,328,r'Since \(Q=C_1V_1=C_2V_2\) for the initially uncharged series pair,'),(115,3,505,r'Since \(p_L=dW_L/dt\),'),(116,3,771,r'Since \(1-e^{-1}\approx0.6321\),'),(117,4,622,r'Since \(1/j=-j\),'),(118,5,887,r'The relationship between \(B\) and \(H\) forms a closed loop.'),(119,5,944,r'Since \(V_c=lA\),'),(120,5,1096,r'Substituting \(\omega=2\pi f\),'),(121,5,1308,r'Since \(NI=\mathcal R\Phi\),'),(122,5,1330,r'Since \(B=\mu H\) for a linear material,'),(123,6,682,r'Since \(\cos240^\circ=-1/2\),'),(124,6,863,r'Since \(V_Y+V_B=-V_R\) for the balanced source and \(Y_Y=Y_B\),'),(125,7,437,r'Since \(Z_{\rm in}=a^2Z_L\) with \(a=5\),'),(126,8,755,r'Substituting \(q=p/2\),'),(127,9,548,r'Substituting \(V_-=V_i\),'),(128,9,1037,r'Since \(V_-=0\) under ideal negative feedback,'),(129,9,1082,r'Since \(1/j=-j\),'),(130,9,1203,r'Since \(V_-=0\) under ideal negative feedback,'),(131,9,1479,r'Since \(\omega=2\pi f\),'),(132,10,176,r'Since \(\omega=2\pi f\),'),(146,3,1245,r'Determine the time constant. Use \(\tau_{RC}=R_{\rm eq}C\) or \(\tau_{RL}=L/R_{\rm eq}\), as appropriate.'),(152,11,1006,r'Suppose three bridge resistances equal \(R\), while the fourth equals \(R+\Delta R\).')]:
    val('ELL1000','studio',ch,l,f'ELL-{n:03}',v)
for n,ch,l in [(92,9,813),(133,7,1059),(134,8,383),(135,9,323),(136,9,356),(137,9,360),(138,9,475),(139,9,538),(140,9,542),(141,9,639),(142,9,643),(143,9,1027),(144,10,458)]:
    edit('ELL1000','studio',ch,l,f'ELL-{n:03}',lambda b:b.update(kind='math'))
val('ELL1000','studio',9,825,'ELL-093',r'R_2V_1-R_2V_x=R_1V_x-R_1V_o','math')
hide('ELL1000','studio',9,826,'ELL-093')
val('ELL1000','studio',9,835,'ELL-094',r'Substituting \(V_x=R_4V_2/(R_3+R_4)\),')
for n,ch,l in [(36,2,1201),(37,3,1476),(38,4,1830),(39,5,1524),(40,6,1177),(41,7,1583),(42,8,1766),(43,10,1546),(44,11,1570),(45,10,1128),(46,2,1301),(47,3,1718),(48,4,2140),(49,5,1876),(50,6,1411),(51,7,1872),(52,8,2070),(53,10,1912),(54,11,7),(55,9,1677),(148,7,772),(149,9,1094),(150,9,1235),(151,11,500)]:
    hide('ELL1000','studio',ch,l,f'ELL-{n:03}')
for n,ch,l,v in [(30,2,1123,r'Here \(b\) is the damping coefficient, measured in kg/s.'),(31,4,7001,r'Here \(\omega\) represents angular frequency rather than spatial wave number.'),(32,7,15268,r'where \(t_a\) denotes the transmission-amplitude coefficient.'),(33,8,18027,r'Here \(\theta\) is the angle between the energy-flow direction and the surface normal.'),(34,8,18847,r'Here \(\lambda_0\) is the vacuum wavelength.'),(35,9,21012,r'Here \(m\) is an integer.'),(36,9,22116,r'Here \(N\) is the number of illuminated grating periods.'),(37,7,16329,'Sound speed = 343 m/s. Source velocity is positive toward the observer; observer velocity is positive toward the source. Wavefronts are schematic.'),(27,10,23215,'First-order narrowband model.')]:
    val('PYL1002','content',ch,l,f'PYL-{n:03}',v)
for n,ch,l in [(1,1,284),(3,2,2149),(12,5,8890),(15,6,12041),(18,7,14762),(21,7,16942),(22,8,17102)]:
    hide('PYL1002','content',ch,l,f'PYL-{n:03}')
for n,ch,start,end in [(6,2,2785,2809),(9,3,5570,5594),(11,4,8741,8765),(14,5,11879,11903),(17,6,14581,14605),(20,7,16910,16934),(24,8,20133,20157),(26,9,22641,22665)]:
    for b in get('PYL1002','content',ch):
        if start<=b.get('sourceLine',0)<=end:b['artifact']='reviewed-interface-residue'
# Keep actual structured progress controls; only static remnants are marked.
for p,(head,obj,b) in docs.items():
    p.write_text(head+'export default '+json.dumps(obj,ensure_ascii=False,separators=(',',':'))+';\n')
report=ROOT/'tools/final-corrections/content-changes.json'
report.write_text(json.dumps(changes,indent=2,ensure_ascii=False)+'\n')
print('Edited',len(docs),'chapter files;',len(changes),'source-anchored changes')
