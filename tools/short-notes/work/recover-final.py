import json,pathlib,collections
root=pathlib.Path('shortnotes/src')
a=json.loads((root/'tools/short-notes/audit.json').read_text())
docs={}
for p in (root/'courses').glob('*/short-notes/*.mjs'):
 docs[(p.parts[-3],int(p.stem[2:]))]=(p,json.loads(p.read_text()[15:-2]))
def block(c,line,kind=None):
 for (co,n),(p,d) in docs.items():
  if co==c:
   for b in d['blocks']:
    if b['sourceLine']==line and (not kind or b['kind']==kind):return d,b
 raise KeyError((c,line))
def fix(c,l,v):
 d,b=block(c,l);a['restoredInline'].append([c,d['number'],l,b['value'],v]);b['value']=v
fix('AML2050',1556,r'A factory has two production machines, \(M_1\) and \(M_2\), with different production shares and defect rates.')
fix('AML2050',2396,r'Convention warning: Some textbooks define the geometric variable as the number of failures before the first success. Under that convention, the support begins at zero and the mean is \((1-p)/p\).')
fix('ELL1000',1851,r'For individual winding turns ratio \(N_2/N_1\):')
fix('ELL1000',2830,r'For a non-inverting comparator with sinusoidal input \(V_i=V_m\sin\omega t\) and \(|V_{\text{ref}}|<V_m\):')
fix('PYL1002',648,r'Suppose the first mass is initially displaced by \(A\), while the second is stationary at equilibrium, and both initial velocities are zero.')
d,b=block('AML2050',2187);i=d['blocks'].index(b);d['blocks'].pop(i)
for s in d['sections']:
 if s['start']>i:s['start']-=1
# One irrecoverable orphan phrase is recorded and excluded from visible prose.
a['mathFragments']=[x for x in a['mathFragments'] if x[0]=='AML2050' and x[2]==2187]
a['mathFragments'][0].append('Omitted incomplete orphan phrase; no reliable mathematical statement remains.')
a['tableCorrections']=[]
def math(v):return {'kind':'math','value':v}
def txt(v):return {'kind':'text','value':v}
def setcell(c,l,i,j,v,kind='math'):
 d,b=block(c,l,'table');old=b['rows'][i][j];b['rows'][i][j]={'kind':kind,'value':v}
 a['tableCorrections'].append([c,d['number'],l,i,j,old['value'],v])
def col(c,l,values,j=1):
 for i,v in enumerate(values,1):setcell(c,l,i,j,v)
setcell('AML2050',413,4,0,r'M\,dx+N\,dy=0,\ M_y=N_x')
setcell('AML2050',413,5,0,r'y\prime=F(y/x)');setcell('AML2050',413,5,1,'Substitute y=vx','text')
d,b=block('AML2050',514,'table')
b['rows']=[[txt('Forcing function'),txt('Trial particular solution')],[txt('Constant'),math('A')],[txt('Polynomial of degree n'),txt('Polynomial of degree n')],[math('e^{ax}'),math('Ae^{ax}')],[math(r'\sin bx\ \text{or}\ \cos bx'),math(r'A\cos bx+B\sin bx')],[math(r'e^{ax}P_n(x)'),math(r'e^{ax}Q_n(x)')]]
a['tableCorrections'].append(['AML2050',d['number'],514,'Restored standard trial families; exported fully empty rows had been lost.'])
setcell('AML2050',821,5,1,r'\varnothing');setcell('AML2050',821,6,1,r'\Omega')
setcell('AML2050',1740,0,1,'X')
col('AML2050',3858,[r'u_{xx}+u_{yy}=0',r'u_t-u_{xx}=u^2',r'u_t+uu_x=0',r'u_{xx}u_{yy}-u_{xy}^2=1'])
setcell('AML2050',7748,1,1,r'e^{-i\omega t}');setcell('AML2050',7748,1,2,r'e^{-st}')
for i,v in [(1,r'V_o=V_s x/L'),(4,r'C=\varepsilon A/d'),(5,r'Q=dF'),(6,r'\Delta R/R=GF\,\varepsilon')]:setcell('AML2060',574,i,1,v)
setcell('AML2080',1193,2,0,r'2300\lesssim Re_D\lesssim4000');setcell('AML2080',1193,3,0,r'Re_D\gtrsim4000')
for i,v in [(5,r'h=Nu_L k_f/L'),(6,r'Re_D=\rho u_mD/\mu'),(7,r'Nu_D=3.66'),(8,r'Nu_D=4.36'),(9,r'Nu_D=0.023Re_D^{0.8}Pr^n'),(10,r'Gr_L=g\beta|T_s-T_\infty|L^3/\nu^2'),(11,r'Ra_L=Gr_LPr'),(12,r'Nu_L=f(Ra_L,Pr)')]:setcell('AML2080',1481,i,1,v)
for i,j,v in [(3,1,r'CV^2/2'),(3,2,r'LI^2/2'),(4,1,r'i=C\,dv/dt'),(4,2,r'v=L\,di/dt')]:setcell('ELL1000',470,i,j,v)
col('ELL1000',3139,[r'P=T\omega',r'E=K\Phi\omega',r'E_b=K\Phi\omega',r'T_e=K\Phi I_a',r'V=E_b+I_aR_a',r'N_s=120f/P',r's=(N_s-N_r)/N_s',r'f_r=sf',r'P_{rcu}=sP_g',r'P_{conv}=(1-s)P_g',r'T_e=\frac{3E_{20}^2sR_2}{\omega_s(R_2^2+s^2X_{20}^2)}',r's_{max}=R_2/X_{20}',r'V_o=A(V_+-V_-)',r'A_{CL}=A/(1+A\beta)',r'-R_f/R_1',r'1+R_f/R_1',r'V_o=-R_f\sum_i V_i/R_i',r'V_o=(R_2/R_1)(V_2-V_1)',r'V_o=-\frac1{RC}\int V_i\,dt',r'V_o=-RC\,dV_i/dt',r'CMRR=A_d/A_{cm}',r'SR\geq2\pi fV_m',r'D=\frac12-\frac1\pi\sin^{-1}(V_{ref}/V_m)',r'V_{UT}=\beta V_{OH}',r'V_{LT}=\beta V_{OL}',r'V_H=V_{UT}-V_{LT}',r'\Delta=V_{span}/2^N',r'2^N-1',r'V_o=V_{ref}k/2^N',r'f_s>2f_{max}'])
# Restore the exact gamma convention used in the supplied PYL chapter (gamma=b/m).
col('PYL1002',493,[r'\gamma=b/m',r'\zeta=\gamma/(2\omega_0)',r'b_c=2\sqrt{km}',r'\omega_d=\sqrt{\omega_0^2-\gamma^2/4}',r'\omega_r=\sqrt{\omega_0^2-\gamma^2/2}',r'\omega=\omega_0',r'Q=\omega_0/\gamma',r'\Delta\omega=\gamma'])
setcell('PYL1002',1001,1,0,'Rectangular pulse, width 2a, height 1','text')
setcell('PYL1002',1001,2,0,r'e^{-x^2/(2\sigma^2)}')
setcell('PYL1002',1001,3,0,r'e^{-a|x|},\ a>0')
setcell('PYL1002',1001,4,0,r'\delta(x)')
col('PYL1002',1001,[r'\sin(ka)/(\pi k)',r'\frac{\sigma}{\sqrt{2\pi}}e^{-\sigma^2k^2/2}',r'\frac{a}{\pi(a^2+k^2)}',r'1/(2\pi)'])
col('PYL1002',1089,[r'\omega_0=2\pi/T',r'f(t)=\sum_{n=-\infty}^{\infty}c_ne^{in\omega_0t}',r'1/n',r'1/n^2',r'C(k)=\frac1{2\pi}\int f(x)e^{-ikx}dx',r'f(x)=\int C(k)e^{ikx}dk',r'k=\pi/a',r'\Delta x\Delta k\geq1/2'])
setcell('PYL1002',2022,1,1,r'\delta=0\ \text{or}\ \pi,\ \text{or one component vanishes}')
setcell('PYL1002',2022,2,1,r'A=B,\ \delta=\pm\pi/2')
for i,v in enumerate([r'\omega_0',r'v_g(k-k_0)',r'\frac12\omega_0\prime\prime(k-k_0)^2'],1):setcell('PYL1002',2601,i,0,v)
# refresh gap list after explicit table repairs
a['missingCells']=[]
for (c,n),(p,d) in docs.items():
 for b in d['blocks']:
  if b['kind']=='table':
   for i,row in enumerate(b['rows']):
    for j,v in enumerate(row):
     if v['value']=='—':a['missingCells'].append([c,n,b['sourceLine'],i,j])
 p.write_text('export default '+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';\n')
for c,s in a['courses'].items():
 s['missingCells']=sum(x[0]==c for x in a['missingCells'])
 s['restoredInline']=sum(x[0]==c for x in a['restoredInline'])
(root/'tools/short-notes/audit.json').write_text(json.dumps(a,ensure_ascii=False,separators=(',',':'))+'\n')
print('Remaining missing cells',a['missingCells'],'remaining orphan',a['mathFragments'])
