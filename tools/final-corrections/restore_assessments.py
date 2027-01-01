"""Recover original offline MCQs with individually reviewed answer keys.
The original source blocks remain as hidden provenance, not student-facing widget copies."""
from pathlib import Path
import json,re
R=Path(__file__).resolve().parents[2]
# Each pair is 1-based correct choice and a substantive explanation, in source question order.
def keys(s):
 return [(int(x[0])-1,x[2:]) for x in s.strip().split('|')]
bio={
1:keys('2:Axial stiffness EA/L is inversely proportional to length.|3:Young’s modulus is the material stress/strain slope in linear uniaxial elasticity.|2:Creep is time-dependent deformation under sustained stress.|3:The magnitude rF sin θ is largest at 90°.|3:Angular velocity describes motion without requiring a force.|2:Anisotropy describes direction-dependent material properties.|2:Mechanotransduction converts mechanical cues into cellular signaling.|2:Differentiating σ with respect to ε gives a + 3bε².'),
2:keys('2:Microtubules have a hollow tubulin cylinder structure.|3:Euler buckling load varies as the inverse square of effective length.|2:Laplace pressure is 2T/R for a spherical membrane.|4:Hertz contact force is proportional to indentation to the power 3/2.|3:Optical tweezers measure displacement from a laser-trap center.|2:A Maxwell series spring and dashpot has an instantaneous strain and linear creep.|2:The Kelvin–Voigt creep fraction is 1 − exp(−t/τ), or 0.632 at τ.|3:The equilibrium spring in a standard linear solid retains stress.|1:The loss modulus quantifies dissipative response under oscillatory loading.|2:For bending-dominated foam modulus scales with relative density squared.|3:At fixed flow per width, wall stress varies as height to the power −2.|1:Mechanical signals are transformed into biochemical cellular responses.'),
3:keys('2:Adherens junctions connect actin networks through cadherin complexes.|3:Two-dimensional tension is force per length.|2:Identical springs in series have reciprocal stiffnesses adding.|2:Plane stress neglects the out-of-plane normal and shear stresses.|2:Differentiate stress with respect to strain.|2:Conservative forces are minus the gradient of energy.|3:Perimeter and square root of area both have length units.|2:A T1 rearrangement exchanges neighboring cells.|2:Parallel Maxwell branches contribute distinct relaxation times.|2:Gradient flow has dE/dt ≤ 0 when mobility is positive.|3:Bending rigidity is proportional to thickness cubed.|1:There is no differential strain when both sides strain equally.'),
4:keys('1:Initially crimped collagen is progressively recruited during stretch.|3:Volume conservation gives A/A₀=1/λ.|2:Tangent modulus is the local stress–strain derivative.|2:Stress relaxation measures stress decay at fixed strain.|3:For incompressible isotropic small-strain elasticity E=3μ.|3:Loss modulus measures dissipative rather than stored response.|2:Myocardium generates active contractile stress.|3:Poroelastic diffusion time scales with drainage length squared.'),
6:keys('1:Kinematics describes motion; kinetics relates forces and moments to motion.|2:A stride in alternating gait consists of two steps.|3:Stance is the period of foot contact.|3:Momentum returns to the same value over a periodic stride.|1:Walking is commonly approximated by an inverted pendulum over the stance leg.|1:An upright inverted pendulum has a local maximum of potential energy.|2:The pendular exchange is approximately out of phase.|2:The spring-loaded inverted pendulum describes compliant running stance.|3:Natural frequency is proportional to the square root of stiffness over mass.|3:Froude number is the dimensionless ratio v²/(gL).|2:With alternating symmetric gait, a duty factor below one-half permits flight.|3:Gravity still accelerates an airborne body downward at its apex.|1:Negative joint power indicates net mechanical absorption.|2:Inverse dynamics obtains net joint moments and forces from motion and external loads.|1:Multiple muscles can generate the same net moment.'),
7:keys('2:Serial circulation conserves blood volume over the cycle.|2:Both valves are closed during isovolumetric contraction.|3:The pressure-volume integral is stroke work.|2:Elastance is the inverse of compliance.|4:Poiseuille resistance scales inversely with radius to the fourth power.|1:Thin-wall hoop stress is pressure times radius divided by thickness.|2:Collagen recruitment increases incremental stiffness.|3:RC has units of time and determines pressure decay.|2:A larger RC time constant slows exponential decay.|2:Compliance attenuates high-frequency flow variations.|4:Wave speed scales as the square root of wall stiffness under fixed geometry.|1:Matched characteristic impedances produce no reflected wave.|2:Plasma oncotic pressure draws water toward the plasma.|2:The lymphatic circulation returns interstitial liquid.|1:Velocity equals total flow divided by total cross-sectional area.|3:Murray’s law relates the cubes of parent and daughter radii.'),
8:keys('2:Red cells dominate formed-element volume and strongly influence viscosity.|3:For shear thinning, viscosity falls as shear rate increases with exponent n−1.|1:Incompressibility implies zero velocity divergence.|4:Poiseuille flow at fixed pressure gradient scales as R⁴.|2:The parabolic profile has maximum speed twice its area mean.|3:Reynolds number compares inertial to viscous effects.|1:Womersley number compares oscillatory inertia with viscous effects.|4:Viscous diffusion dominates as Womersley number tends to zero.|3:At fixed Q, wall shear is 4μQ/(πR³).|1:At fixed pressure gradient, wall shear is proportional to R.|2:Below yield stress, the ideal Casson fluid has no local shear.|4:The Fåhræus effect distinguishes tube and discharge hematocrit.|3:The Fåhræus–Lindqvist effect describes apparent viscosity versus diameter.|1:Confinement in very narrow vessels increases flow resistance.|2:A plasma-rich near-wall layer reduces effective viscous resistance.|4:OSI is one-half when the net cycle-integrated shear is zero and integrated magnitude is nonzero.|3:Parallel conductances add.|1:Murray’s ideal law equates the cube of the parent radius with the sum of cubes.|2:Fluid and structural motion are coupled in FSI.|4:Mesh convergence assesses discretization sensitivity.'),
9:keys('2:Inverse kinematics infers coordinates from observed positions.|3:An orthogonal rotation matrix satisfies R inverse = R transpose.|1:Multiple joint configurations may map to the same endpoint.|4:Second differentiation amplifies frequency components quadratically.|2:Nyquist frequency is half the sampling rate.|3:Centre of pressure is computed from contact forces and moments.|2:Inverse dynamics yields net, not individual muscle, moments.|1:The parallel-axis theorem adds mass times distance squared.|3:The system of muscle forces is often underdetermined.|4:Opposing equal changes in moment cancel.|1:Forward dynamics integrates equations of motion given forces and initial state.|2:Verification concerns correct numerical solution of the specified equations.|3:Positive and negative errors can cancel without reducing error magnitude.|2:First PCA direction maximizes projected variance.|4:Physics-informed learning includes physical laws or constraints.')
}
heat={
1:keys('2:Heat is energy in transit due to temperature difference.|3:Electromagnetic radiation travels through a vacuum.|2:Fourier’s law relates conductive flux to temperature gradient.|2:Plane-wall resistance L/(kA) increases with thickness.|3:Radiation depends on absolute thermodynamic temperature.|3:Steady conditions have no accumulation.'),
2:keys('2:Thermal conductivity measures conduction capacity per temperature gradient.|3:Diffusivity k/(ρcp) has SI units m²/s.|3:Heat flows down the temperature gradient.|1:Steady one-dimensional source-free constant-k conduction gives T″=0.|2:Volumetric generation is power per volume.|3:An initial condition specifies the field at the starting time.|2:Cylindrical symmetry is natural for radial pipe conduction.|2:Insulation means zero normal conductive flux.'),
3:keys('1:A steady source-free plane wall with constant k has a linear temperature profile.|2:Conduction rate is inversely proportional to thickness for fixed temperature difference.|3:With no storage, generation or lateral loss, the same rate crosses each series layer.|2:Cylindrical resistance is ln(r₂/r₁)/(2πkL).|3:Spherical area is 4πr².|4:Parallel conductances add.|2:Microscopic gaps and limited true contact area create resistance.|2:Newton cooling gives convective resistance 1/(hA).|2:At equal heat rate the drop is heat rate times resistance.|2:The cylindrical area is circumference times length.'),
4:keys('4:Volumetric generation is watts per cubic metre.|2:Symmetry and positive generation yield a maximum at the center for equal cooled surfaces.|3:Positive generation gives T″=−q‴/k.|2:Radial integration in a cylinder gives T(0)=Ts+q‴R²/(4k).|2:Fins extend the available convective surface.|2:m=√(hP/kAc) has dimensions of inverse length.|2:An insulated tip has no normal heat flux, hence zero temperature gradient.|2:Efficiency compares actual heat to the ideal isothermal fin heat rate.|1:Effectiveness compares heat to that from the unfinned base footprint.|1:Higher conductivity lowers conduction resistance along the fin.'),
5:keys('2:Transient temperature fields change with time.|3:Bi compares internal conduction and external convection resistance.|2:A first-order temperature difference decays as exp(−t/τ).|2:Lc is volume divided by exposed surface area.|2:Fo=αt/L² represents diffusion relative to the characteristic length.|2:The far field remains initially undisturbed in the approximation.|3:Diffusive penetration scales with square root of time.|2:A Neumann boundary condition specifies heat flux.'),
6:keys('2:A spatial solution is needed when the temperature varies appreciably across the solid.|2:Symmetry imposes a zero normal gradient.|1:Convective symmetric plane wall eigenvalues satisfy ζ tan ζ=Bi.|2:Higher eigenmodes decay more rapidly with time.|2:The cylindrical radial equation gives Bessel functions.|2:The far side has not been significantly affected by thermal diffusion.|3:Similarity solutions use the error function or its complement.|2:Thermal penetration is proportional to √t.'),
7:keys('2:No slip matches the velocity of a stationary wall, which is zero.|3:The temperature field varies across the thermal boundary layer.|1:Re compares convective inertia with viscous effects.|2:Pr is momentum diffusivity divided by thermal diffusivity.|2:Nu=hL/kf compares convection with conduction across length L.|3:Pe=uL/α=Re Pr.|2:Momentum conservation is the fluid equation of motion.|2:Nu uses the fluid conductivity.|3:Re is proportional to speed at fixed properties and length.|2:Scaling compares the orders of magnitude of competing terms.'),
8:keys('2:Flat-plate boundary layers develop from the leading edge over x or total L.|2:Cylinder cross-flow uses diameter D.|3:Nu compares convective transfer to conduction through the fluid reference length.|1:Churchill–Bernstein is a cross-flow cylinder correlation.|2:The average plate correlation uses the full plate length L.|2:Film temperature is commonly approximated by the mean surface and free-stream temperatures.'),
9:keys('2:Internal Reynolds number is based on the bulk mean velocity.|2:Hydrodynamic development ends when the transverse profile stops varying axially.|1:Velocity and thermal entrance lengths can differ.|2:For laminar fully developed constant-wall-temperature flow in a circular tube Nu=3.66.|2:Constant wall flux under the same assumptions gives Nu=4.36.|2:The usual heating exponent is 0.4 within the Dittus–Boelter validity range.|3:Steady fluid sensible heating is mass flow times specific heat times bulk temperature rise.'),
10:keys('3:Buoyancy arises due to density variations in a gravitational field.|2:At roughly constant pressure heating expands the gas.|1:Gr compares buoyancy with viscous effects.|1:Ra=Gr Pr.|2:Vertical plate correlations use its height.|2:The hot face upward encourages buoyant instability and stronger convection.|1:Ra characterizes the buoyancy–diffusion balance.'),
11:keys('2:Parallel flows enter at the same end.|2:For comparable inlet/outlet temperatures of each stream, counterflow has the larger or equal LMTD.|3:U has units of heat rate per area per temperature difference.|2:A plane separating wall has resistance L/(kA).|3:LMTD is the logarithmic mean of the two terminal differences.|1:Energy conservation equates the hot and cold stream heat rates in an adiabatic exchanger.|2:Q=UAΔTlm for ideal parallel or counterflow with constant U.'),
12:keys('2:Capacity rate equals mass flow times specific heat.|2:The smaller capacity rate limits possible temperature exchange.|1:Effectiveness is actual divided by maximum possible heat transfer.|1:NTU=UA/Cmin is dimensionless.|2:Counterflow has greater or equal effectiveness than parallel flow.|2:Increasing conductance relative to capacity rate raises effectiveness.|2:Effectiveness–NTU allows calculation without knowing both outlets.'),
13:keys('3:Radiation propagates even through vacuum.|3:A blackbody has unit emissivity.|2:Blackbody total emissive power is σT⁴.|2:Wien’s law gives λmaxT=b.|1:Opaque surfaces have zero transmittance so absorption plus reflection is unity.|1:Grey emissive power is εσT⁴.|2:The net exchange with a large isothermal enclosure follows the difference of fourth powers.|3:At equilibrium spectral directional emissivity equals absorptivity for the corresponding conditions.'),
14:keys('2:F₁₂ measures the fraction leaving surface 1 incident on surface 2.|2:Reciprocity relates the two area-weighted view factors.|3:A convex surface cannot directly see itself.|3:Radiosity is total outgoing radiation including emission and reflection.|1:Surface resistance represents imperfect emissivity.|2:Space resistance is inverse area-weighted view factor.|3:One radiosity per surface gives three unknowns before any are prescribed.|2:CO₂ and water vapor are important infrared participating gases.|3:The Stefan–Boltzmann relation needs absolute temperature in kelvin.|3:An enclosure exchanging only internally has zero algebraic sum of net surface heat rates.')
}
# Missing source questions: original independent replacements based on the actual Chapter 5 topics.
extra=[
('What is the principal direction of active tension in a skeletal muscle fibre?', ['Along the fibre','Across the fibre','Isotropic in every direction','Only normal to the skin'],0,'Contractile filaments develop active force primarily along their axis.'),
('At the same muscle activation, what does the active force–length curve represent?', ['Bone density','Dependence of active tension on fibre length','Electrical frequency only','Tendon blood flow'],1,'Actin–myosin overlap affects active force generation as fibre length changes.'),
('What is the role of tendon in a muscle–tendon unit?', ['Transmit force and store elastic energy','Generate action potentials','Replace contractile fibres','Prevent all movement'],0,'Tendon transmits tensile loads and may store and return elastic energy.'),
('In a simple Hill-type model, what represents passive muscle elasticity?', ['The inertia of the skeleton','A passive elastic element','The active contractile element only','A rigid constraint'],1,'Passive elastic elements model tension generated by stretching noncontractile tissues.'),
('What is an isometric muscle contraction?', ['Zero whole-muscle force','Constant overall muscle length','Constant external mechanical work rate','Constant fibre velocity greater than zero'],1,'Isometric conditions maintain overall muscle length while force may change.'),
('What produces a muscle moment about a joint?', ['Force times perpendicular moment arm','Force divided by moment arm','Mass times angle','Velocity times angle'],0,'The moment is the cross product of position and force.'),
('For a homogeneous beam under bending, where is normal bending stress zero?', ['At the outermost fibres','At the neutral axis','At maximum moment everywhere','At every point'],1,'Linear elastic beam bending gives axial stress proportional to distance from the neutral axis.'),
('What characterizes bone anisotropy?', ['Mechanical response depends on direction','Bone has no density','Bone cannot sustain compression','All elastic constants are identical'],0,'Bone microstructure gives directional stiffness and strength.'),
('What type of bone response does remodeling describe?', ['Instantaneous rigid rotation','Time-dependent adaptation of bone structure','Only viscous flow','Complete elimination of mineral'],1,'Bone remodeling adapts tissue structure over time in response to biological and mechanical influences.'),
('What do ligaments primarily connect?', ['Muscle to skin','Bone to bone','Nerve to muscle','Cartilage to blood'],1,'Ligaments stabilize joints by connecting bones.'),
('What are the two phases of a simple biphasic cartilage model?', ['Solid matrix and interstitial fluid','Two independent bones','Two dry elastic springs','Air and blood'],0,'Biphasic mechanics includes porous solid matrix and fluid pressure/flow.'),
('What is the qualitative effect of distributing the same joint load over a larger contact area?', ['Increased mean pressure','Decreased mean pressure','Zero area','No change in mean pressure'],1,'Mean pressure is total normal force divided by the loaded area.')
]
starts={'AML2070':{1:1231,2:3537,3:5508,4:7336,5:9676,6:11635,7:14092,8:16955,9:19775},
'AML2080':{1:680,2:1766,3:2842,5:4816,6:5705,7:6860,8:7460,9:8063,10:8688,11:9288,12:9888,13:10484,14:11294}}
report=[]
for course,items in starts.items():
 manifest=R/'courses'/course/'notes/manifest.mjs'
 mh,mraw=manifest.read_text().split('export default ',1);m=json.loads(mraw.strip().rstrip(';'))
 for ch,line in items.items():
  p=R/'courses'/course/'notes'/f'ch{ch:02}.mjs'
  head,raw=p.read_text().split('export default ',1);d=json.loads(raw.strip().rstrip(';'));bs=d['blocks']
  begin=next(i for i,b in enumerate(bs) if b.get('sourceLine')==line)
  # Heat source anchors are counters. Biomechanics anchors may be inner headings.
  for i in range(begin,max(-1,begin-8),-1):
   if bs[i]['kind']=='heading' and re.search('assessment|test your understanding|mastery test|quiz',bs[i].get('value',''),re.I):begin=i;break
  matches=[]
  for j in range(begin,min(len(bs),begin+145)):
   b=bs[j]
   if b['kind']=='heading' and j>begin+4 and not re.search('assessment|quiz',b.get('value',''),re.I):break
   if re.match(r'^(?:Q\s*)?\d+\.\s+\D',b.get('value','')) and b['kind']=='text':
    matches.append(j)
  keys_=bio.get(ch) if course=='AML2070' else heat[ch]
  questions=[];end=begin+1
  if course=='AML2070' and ch==5:
   questions=[dict(type='single',prompt=q,options=o,correct=[k],explanation=e) for q,o,k,e in extra];end=next(i for i,b in enumerate(bs) if b.get('sourceLine')==9691)
  else:
   if len(matches)!=len(keys_):
    print('SKIP',course,ch,begin,len(matches),len(keys_));continue
   for j,(k,e) in zip(matches,keys_):
    prompt=re.sub(r'^(?:Q\s*)?\d+\.\s*','',bs[j]['value'])
    opts=[b.get('value','') for b in bs[j+1:j+5]]
    if course=='AML2070' and ch==2 and j==matches[6]:
     opts=['26.4%','63.2%','100%','36.8%'];end=max(end,j+1)
    else:end=max(end,j+5)
    questions.append(dict(type='single',prompt=prompt,options=opts,correct=[k],explanation=e))
  assert questions and all(len(q['options'])==4 for q in questions)
  # Preserve section offsets, replace heading in place and retain exact original text in provenance.
  heading=bs[begin];title='Knowledge checkpoint'
  original=heading.get('value','')
  heading.update(value=title);heading.pop('artifact',None)
  # If an existing section begins before this heading and names the old assessment, retain it.
  for sec in d['sections']:
   if sec['start']<=begin and begin-sec['start']<5 and re.search('assessment|test your understanding|mastery test|quiz',sec['title'],re.I):
    sec['title']=title
    for mc in m['chapters']:
     if mc['number']==ch:
      for ms in mc.get('sections',[]):
       if ms.get('id')==sec['id']:ms['title']=title
  for j in range(begin+1,end):
   bs[j]['artifact']='reviewed-interface-residue'
  at=begin+1
  old=bs[at].copy();bs[at]={'kind':'assessment','title':title,'sourceLine':old.get('sourceLine',line),'questions':questions,'originalBlock':old}
  # Preserve the diagnostic question metadata while removing redundant snapshots immediately after questions.
  for b in bs[end:min(end+6,len(bs))]:
   if b['kind']=='heading':break
   if re.search(r'^\s*(?:submit|reset|current score|\d*\s*/\s*\d+|this assessment|select one answer)',b.get('value',''),re.I):b['artifact']='reviewed-interface-residue'
  p.write_text(head+'export default '+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';\n')
  report.append(dict(course=course,chapter=ch,line=line,questions=len(questions),status='restored',originalHeading=original))
 manifest.write_text(mh+'export default '+json.dumps(m,ensure_ascii=False,separators=(',',':'))+';\n')
(R/'tools/final-corrections/assessment-changes.json').write_text(json.dumps(report,indent=2))
print(report)
