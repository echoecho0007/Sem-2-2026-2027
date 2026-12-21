// Original academic tutoring content, UI-independent.
export const cardiovascularChapters=[
  {
    "id": "aml2070-circulation",
    "title": "Circulatory system and cardiovascular mechanics",
    "source": "Ethier & Simmons (2007), §§4.1–4.6, printed pp. 164–217. Original lumped parameter and wave derivations. Classical capillary filtration model is an educational approximation; see revised Starling literature when developing instructor-specific depth.",
    "status": "substantial-draft-review-pending",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "A closed-loop transport system"
      },
      {
        "kind": "text",
        "type": "Learning objectives",
        "value": "Explain the mechanical roles of cardiac chambers, valves, arteries, arterioles, capillaries and veins; derive pressure–flow network relations and Windkessel dynamics; understand pulse propagation, capillary exchange and limitations of lumped models."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Imagine a pump connected to two circuits in series. The right heart sends blood through the pulmonary circulation, which exchanges gases in the lungs, and the left heart sends blood through the systemic circulation, which supplies tissues. Arteries carry flow away from the heart, veins return it; these terms describe direction, not oxygen content. The heart's valves favor one-way flow in a pressure-driven system. Large arteries store some blood during ejection by expanding, smaller vessels provide substantial flow resistance, capillaries provide exchange area, and veins serve as compliant return pathways."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Conservation is the first organizing principle. At steady state with no net volume accumulation between circuits, the average right and left pump outputs must agree. Instantaneous flow rates may differ because compliant compartments store volume. If the circulation branches, the sum of flow rates entering a junction equals the sum leaving, provided no local storage. This is not an assumption that every vessel has identical velocity."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Flow, resistance and hydraulic power"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Define volumetric flow Q in m³/s, pressure p in Pa, and hydraulic resistance R=Δp/Q in Pa·s/m³ in a linear resistive model. For branches in series, Q is common and pressure drops add. For parallel branches, pressure drop is common and flow rates add. Hence:"
      },
      {
        "kind": "math",
        "value": "R_{\\rm series}=\\sum_i R_i,\\qquad\nR_{\\rm parallel}^{-1}=\\sum_i R_i^{-1}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Mechanical pressure power transferred at a pressure difference is Δp Q in watts: Pa multiplied by m³/s equals J/s. A passive resistance dissipates RQ²≥0. In an actual vascular network, resistance may vary with vessel diameter, flow regime and active tone; the simple electrical analogy is local and conditional."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "Two synthetic branches have R1=2×10⁸ and R2=4×10⁸ Pa·s/m³ in parallel, with common Δp=200 Pa. Q1=10⁻⁶ m³/s, Q2=.5×10⁻⁶ m³/s and total Q=1.5 mL/s. R_eq=1.333×10⁸ Pa·s/m³. Total power=200×1.5×10⁻⁶=.0003 W, the sum of branch powers. The example is a hydraulic network calculation, not a clinical estimate."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The chamber stroke volume SV is the change between end-filling and end-ejection volumes. Mean cardiac output is beat frequency f times SV, provided volumes and frequency are averaged consistently. The work per cycle is related to the pressure–volume loop described in Chapter 6. Distinguish hydraulic power from metabolic power; muscle inefficiencies and internal work are not represented by pressure times flow alone."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Why arterial pressure does not immediately disappear after ejection"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "If the pump delivered intermittent flow to a perfectly rigid, purely resistive network, pressure would follow flow instantaneously: p−p_v=RQ. Yet elastic vessels store volume, allowing pressure and outflow to persist between pump pulses. A lumped compliance C=dV/dp, units m³/Pa, represents that storage locally. For constant C, changes in stored volume equal C times pressure change."
      },
      {
        "kind": "text",
        "type": "Derivation",
        "value": "Let Q_H(t) enter a compliant arterial compartment, p(t) be its spatially uniform pressure, p_v a constant downstream pressure, and R the peripheral resistance. Mass conservation gives dV/dt=Q_H−Q_out. The constitutive storage law gives dV/dt=C dp/dt; the resistance gives Q_out=(p−p_v)/R. Therefore:"
      },
      {
        "kind": "math",
        "value": "C\\frac{dp}{dt}+\\frac{p-p_v}{R}=Q_H(t)"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "This is the two-element Windkessel equation. Its state is pressure. Compliance is not resistance: resistance dissipates energy; compliance stores energy temporarily. The same mathematics appears in charging and discharging a capacitor through a resistor, but here the quantities are hydraulic."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For a constant inflow Q0 from t=0 and initial pressure p0, set y=p−p_v. Then ẏ+y/(RC)=Q0/C. Multiply by exp(t/RC), integrate, and obtain:"
      },
      {
        "kind": "math",
        "value": "p(t)=p_v+RQ_0+(p_0-p_v-RQ_0)e^{-t/(RC)}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "When Q_H=0, pressure above downstream pressure decays exponentially with time constant RC. The outflow does not instantly vanish; it continues as stored volume decreases. Increasing R or C lengthens the decay time, but has different effects on the steady-state pressure and volume."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "R=2×10⁹ Pa·s/m³, C=10⁻⁹ m³/Pa, so RC=2 s. Suppose gauge pressure above p_v is initially 6 kPa and inflow becomes zero. After 2 s it is 6/e≈2.21 kPa, and after 4 s it is 6/e²≈.812 kPa. These are synthetic compartment parameters."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Periodic driving and phase lag"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A constant flow component gives steady pressure offset RQ̄. For a sinusoidal component Q̂ exp(iωt), substitute complex pressure amplitude p̂ into the linear equation. Then (iωC+1/R)p̂=Q̂. The impedance seen by the inflow is:"
      },
      {
        "kind": "math",
        "value": "Z(\\omega)=\\frac{\\hat p}{\\hat Q}=\\frac{R}{1+i\\omega RC}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Its magnitude is R/√[1+(ωRC)²] and its phase is −atan(ωRC). At low frequency the compliance has time to fill and empty; pressure nearly follows the resistive relation. At high frequency the pressure amplitude for a given inflow amplitude is reduced and lags the inflow. This statement concerns the specific two-element model, not the full frequency response of an arterial tree."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Integrate the governing equation over a periodic cycle of duration T. The integral of dp/dt is zero because p(T)=p(0). Therefore mean pressure above downstream equals R times mean inflow. Compliance changes the transient waveform but does not change this mean relation for a constant linear R and C."
      },
      {
        "kind": "text",
        "type": "Checkpoint",
        "value": "If compliance doubles while resistance and mean inflow remain fixed, must mean pressure double? No. The mean pressure is RQ̄ in this model. Compliance changes time constant and pulsatile amplitude. A different nonlinear network may behave differently."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Distributed waves: why a single pressure state is insufficient"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A real artery has spatially varying pressure and flow. A pressure disturbance can propagate along an elastic tube; wave speed is not the mean speed of transported blood. The simplest lossless one-dimensional model illustrates this distinction. Let A=A0+a be cross-sectional area with small perturbation a, u axial fluid velocity, and p small pressure perturbation. Assume incompressible fluid of density ρ, uniform reference area, negligible mean flow and viscous losses, and local linear tube law a=C_A p with area compliance per pressure C_A=dA/dp."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Linearized continuity and momentum are:"
      },
      {
        "kind": "math",
        "value": "C_A p_t+A_0u_x=0,\\qquad\n\\rho u_t+p_x=0"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Differentiate continuity in time and momentum in space, eliminate u_xt, and obtain:"
      },
      {
        "kind": "math",
        "value": "p_{tt}=c^2p_{xx},\\qquad c=\\sqrt{\\frac{A_0}{\\rho C_A}}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The solutions include traveling pressure waves p(x,t)=f(x−ct)+g(x+ct). For a thin elastic tube, use small circumferential strain εθ≈dr/r, hoop stress increment dσθ≈r dp/h, and a simplified linear wall relation dσθ=E dεθ. Then dr/dp=r²/(Eh) and C_A=2πr dr/dp=2πr³/(Eh). Insert A0=πr² to obtain the simplified Moens–Korteweg scaling:"
      },
      {
        "kind": "math",
        "value": "c\\approx\\sqrt{\\frac{Eh}{2\\rho r}}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The derivation omits axial constraint effects, prestress, wall inertia, viscoelasticity, branching and fluid compressibility. It therefore predicts trends rather than a complete arterial wave speed."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "E=1 MPa, h=.5 mm, r=5 mm, ρ=1000 kg/m³ give c≈√50=7.07 m/s. A mean fluid velocity of .2 m/s in the same synthetic problem is much smaller. Pressure-wave transmission and fluid particle travel are different concepts."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For a forward wave, momentum gives p=ρc u for its perturbation, and Q=A0u, so characteristic impedance is Z_c=ρc/A0. At a junction or termination where impedance differs, reflected waves can arise. This distributed behavior cannot be captured by a spatially uniform two-element Windkessel alone."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Capillary exchange and venous return"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Capillaries have large collective exchange area. Water and solutes move according to mechanical pressure differences, osmotic effects and transport properties. A classical lumped Starling expression for net outward volume flow is:"
      },
      {
        "kind": "math",
        "value": "J_v=L_p S[(p_c-p_i)-\\sigma_r(\\pi_c-\\pi_i)]"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Here L_p is hydraulic conductivity in m/(Pa·s), S exchange area in m², p_c and p_i hydrostatic pressures, π_c and π_i osmotic pressure terms, and σ_r a dimensionless reflection coefficient. A positive bracket drives outward flow with the stated sign convention. This is the classical educational relation; real endothelial barriers, glycocalyx and local protein conditions make the detailed modern interpretation more complex. It is not a diagnostic fluid-balance calculator."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "If the synthetic hydrostatic difference is 1200 Pa, the effective opposing osmotic term is 900 Pa, and L_p S=10⁻¹² m³/(Pa·s), the net outward flow is 3×10⁻¹⁰ m³/s. The sign reverses if the effective opposing term exceeds the hydrostatic term in this simplified model."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Venous compartments have appreciable compliance; pressure gradients, valves and external mechanical interactions can affect return flow. A large volume can be stored with a relatively modest pressure change in a highly compliant compartment. Flow return and cardiac filling are coupled through conservation; neither pressure nor resistance alone determines the entire circulation."
      },
      {
        "kind": "text",
        "type": "Exam insight",
        "value": "Separate spatially lumped storage, resistive pressure loss and distributed wave propagation. Verify units of R, C and RC, identify initial conditions, distinguish wave speed from fluid velocity and distinguish classical capillary models from validated physiology."
      },
      {
        "kind": "text",
        "type": "Exploration specification",
        "value": "Draw the closed-loop circulation with pulmonary and systemic circuits; provide a compliant chamber plus resistor equivalent circuit. Plot step response, no-inflow decay and sinusoidal amplitude/phase versus RC. Show a traveling pressure perturbation separate from slow particle motion. Label all examples synthetic."
      }
    ],
    "sections": [
      [
        0,
        "A closed-loop transport system"
      ],
      [
        4,
        "Flow, resistance and hydraulic power"
      ],
      [
        10,
        "Why arterial pressure does not immediately disappear after ejection"
      ],
      [
        19,
        "Periodic driving and phase lag"
      ],
      [
        25,
        "Distributed waves: why a single pressure state is insufficient"
      ],
      [
        36,
        "Capillary exchange and venous return"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-circulation-f1",
        "chapterId": "aml2070-circulation",
        "name": "Hydraulic resistance",
        "tex": "R=\\Delta p/Q",
        "variables": "Pressure drop, volumetric flow",
        "units": "Pa s/m³",
        "conditions": "Linear resistive model",
        "example": "200 Pa/10⁻⁶ m³/s=2×10⁸",
        "significance": "Pressure loss"
      },
      {
        "id": "aml2070-circulation-f2",
        "chapterId": "aml2070-circulation",
        "name": "Hydraulic power",
        "tex": "{\\cal P}=\\Delta p\\,Q",
        "variables": "Pressure difference and flow",
        "units": "W",
        "conditions": "Specified pressure-work transfer",
        "example": "200 Pa×1.5 mL/s=.0003 W",
        "significance": "Energy transfer"
      },
      {
        "id": "aml2070-circulation-f3",
        "chapterId": "aml2070-circulation",
        "name": "Compliance",
        "tex": "C=dV/dp",
        "variables": "Volume and pressure",
        "units": "m³/Pa",
        "conditions": "Local storage relation",
        "example": "C=10⁻⁹,Δp=1000:ΔV=1 mL",
        "significance": "Volume storage"
      },
      {
        "id": "aml2070-circulation-f4",
        "chapterId": "aml2070-circulation",
        "name": "Windkessel equation",
        "tex": "C\\dot p+(p-p_v)/R=Q_H",
        "variables": "p,p_v pressure,R resistance,C compliance,Q_H inflow",
        "units": "m³/s each term",
        "conditions": "Two-element constant R,C compartment",
        "example": "No inflow: exponential decay",
        "significance": "Pulsatile pressure storage"
      },
      {
        "id": "aml2070-circulation-f5",
        "chapterId": "aml2070-circulation",
        "name": "Windkessel impedance",
        "tex": "Z=R/(1+i\\omega RC)",
        "variables": "ω angular frequency, R,C",
        "units": "Pa s/m³",
        "conditions": "Small linear periodic response",
        "example": "ωRC=1: magnitude R/√2, phase −45°",
        "significance": "Frequency-dependent storage"
      },
      {
        "id": "aml2070-circulation-f6",
        "chapterId": "aml2070-circulation",
        "name": "Pulse wave speed",
        "tex": "c=\\sqrt{A_0/(\\rho C_A)}",
        "variables": "A0 reference area,ρ density,C_A area compliance",
        "units": "m/s",
        "conditions": "Linear lossless uniform elastic tube",
        "example": "C_A decreases: c increases",
        "significance": "Wave propagation"
      },
      {
        "id": "aml2070-circulation-f7",
        "chapterId": "aml2070-circulation",
        "name": "Thin-wall wave speed",
        "tex": "c\\approx\\sqrt{Eh/(2\\rho r)}",
        "variables": "E wall modulus,h thickness,r radius",
        "units": "m/s",
        "conditions": "Simplified thin-wall assumptions",
        "example": "1 MPa,.5/5 mm,1000 kg/m³:7.07 m/s",
        "significance": "Geometry/material effect"
      },
      {
        "id": "aml2070-circulation-f8",
        "chapterId": "aml2070-circulation",
        "name": "Classical filtration",
        "tex": "J_v=L_pS[(p_c-p_i)-\\sigma_r(\\pi_c-\\pi_i)]",
        "variables": "L_p conductivity,S area,σ_r reflection coefficient, pressures",
        "units": "m³/s",
        "conditions": "Classical educational barrier model",
        "example": "Effective pressure 300 Pa",
        "significance": "Hydrostatic and osmotic contributions"
      }
    ],
    "practice": [
      {
        "id": "aml2070-circulation-q1",
        "chapterId": "aml2070-circulation",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 14,
        "question": "Derive the two-element Windkessel equation and solve a constant-inflow step.",
        "hint": "Combine conservation, compliance and resistance.",
        "answer": "C ṗ=Q_H−(p−p_v)/R. For Q_H=Q0, integrating factor gives p=p_v+RQ0+(p0−p_v−RQ0)e^(−t/RC)."
      },
      {
        "id": "aml2070-circulation-q2",
        "chapterId": "aml2070-circulation",
        "type": "Numerical",
        "difficulty": "Intermediate",
        "marks": 6,
        "minutes": 10,
        "question": "R=3×10⁹ Pa s/m³,C=2×10⁻⁹ m³/Pa. With inflow zero, initial p−p_v=9 kPa, find pressure difference at 3 and 6 s.",
        "hint": "RC=6 s.",
        "answer": "At 3 s:9e^−.5=5.46 kPa; at 6 s:3.31 kPa."
      },
      {
        "id": "aml2070-circulation-q3",
        "chapterId": "aml2070-circulation",
        "type": "Proof",
        "difficulty": "Advanced",
        "marks": 7,
        "minutes": 12,
        "question": "Show mean p−p_v equals R mean Q_H for a periodic solution.",
        "hint": "Integrate the ODE over period.",
        "answer": "C[p(T)−p(0)]+(1/R)∫(p−p_v)dt=∫Q_Hdt; first term zero. Divide by T."
      },
      {
        "id": "aml2070-circulation-q4",
        "chapterId": "aml2070-circulation",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 10,
        "minutes": 18,
        "question": "Derive the elastic-tube wave equation from linearized continuity and momentum.",
        "hint": "Differentiate continuity in t and momentum in x.",
        "answer": "C_A p_tt+A0 u_xt=0; ρu_xt+p_xx=0; substitute gives p_tt=A0/(ρC_A)p_xx."
      },
      {
        "id": "aml2070-circulation-q5",
        "chapterId": "aml2070-circulation",
        "type": "Numerical",
        "difficulty": "Advanced",
        "marks": 6,
        "minutes": 10,
        "question": "A thin elastic tube doubles wall modulus and halves radius, keeping thickness and density fixed. How does wave speed change?",
        "hint": "Use c²∝E/r.",
        "answer": "New c² is four times old, so c doubles under the same model assumptions."
      },
      {
        "id": "aml2070-circulation-q6",
        "chapterId": "aml2070-circulation",
        "type": "Conceptual",
        "difficulty": "Intermediate",
        "marks": 5,
        "minutes": 8,
        "question": "Why can an arterial pressure wave travel much faster than average flow?",
        "hint": "Distinguish disturbance and particles.",
        "answer": "Wave speed reflects wall compliance and fluid inertia; mean velocity describes net mass transport. They solve different mechanical problems."
      }
    ],
    "shortNotes": "Circulation is a closed-loop network; pressure power is ΔpQ. Windkessel C ṗ+(p−p_v)/R=Q_H, time constant RC. Mean flow sets mean resistive pressure in the linear model. Distributed tube waves satisfy p_tt=c²p_xx; c differs from blood speed. Classical filtration is conditional.",
    "visualPlan": "Closed-loop circuit, Windkessel and step curves, pulse wave diagram, barrier pressure balance."
  },
  {
    "id": "aml2070-hemodynamics",
    "title": "Blood rheology and hemodynamics",
    "source": "Ethier & Simmons (2007), §§3.1–3.3, printed pp. 119–146. Original steady Newtonian, Casson and oscillatory-flow derivations.",
    "status": "substantial-draft-review-pending",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "Blood as a fluid and as a suspension"
      },
      {
        "kind": "text",
        "type": "Learning objectives",
        "value": "Explain blood rheology and its continuum limitations; derive Poiseuille velocity, flow and shear; derive the Casson plug-flow solution; nondimensionalize pulsatile flow; interpret microvascular apparent viscosity and network resistance."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Blood consists of a liquid plasma carrying formed elements including red cells, white cells and platelets. Hematocrit is the volume fraction of red cells. At a scale much larger than individual cells, a continuum model may represent averaged behavior. At low shear, aggregation and deformation of cells contribute to non-Newtonian rheology. At sufficiently high shear in suitable larger vessels, a Newtonian approximation can be useful. In capillaries where the vessel dimension is comparable to the cell dimension, the discrete suspension nature matters."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The shear rate of simple flow u(y) is du/dy. A Newtonian material has signed shear stress τ=μ du/dy with dynamic viscosity μ in Pa·s. A shear-thinning fluid has decreasing apparent viscosity τ/γ̇ as the magnitude of shear rate increases. The apparent viscosity need not equal differential slope dτ/dγ̇. For a Newtonian fluid they are equal; for nonlinear rheology they generally differ. Constitutive law and force balance are separate equations."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Steady tube flow: derive rather than memorize Poiseuille"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Consider a long straight rigid circular tube of radius R and length L. Assume incompressible, Newtonian, axisymmetric, steady, fully developed laminar flow, with axial velocity u(r), no radial velocity and no slip at r=R. Let G=−dp/dz=Δp/L>0 be the driving pressure gradient."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Take a cylindrical fluid control volume of radius r and axial length ℓ. Pressure force Gℓ πr² acts downstream. The opposing shear force on its curved side has magnitude τ(r)2πrℓ. Axial acceleration vanishes for the fully developed steady flow. Balance yields τ(r)=Gr/2. Since u decreases toward the wall, τ(r) here denotes the positive magnitude −μ du/dr."
      },
      {
        "kind": "math",
        "value": "-\\mu\\frac{du}{dr}=\\frac{Gr}{2}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Integrate from r to R using u(R)=0. This eliminates the integration constant without invoking a singular centerline term:"
      },
      {
        "kind": "math",
        "value": "u(r)=\\frac{G}{4\\mu}(R^2-r^2)"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The velocity is parabolic; maximum at r=0 and zero at wall. To obtain flow rate, integrate velocity over concentric annuli dA=2πr dr:"
      },
      {
        "kind": "math",
        "value": "Q=\\int_0^R 2\\pi r u(r)\\,dr\n=\\frac{\\pi G}{2\\mu}\\left[\\frac{R^2r^2}{2}-\\frac{r^4}{4}\\right]_0^R\n=\\frac{\\pi R^4\\Delta p}{8\\mu L}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Mean velocity U=Q/(πR²)=GR²/(8μ), half the centerline velocity. The hydraulic resistance is 8μL/(πR⁴). The wall shear magnitude is τ_w=GR/2=4μQ/(πR³)=4μU/R."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "R=1 mm, L=.1 m, μ=.004 Pa·s and Δp=100 Pa. G=1000 Pa/m. Q=π(10⁻³)⁴(100)/(8×.004×.1)≈9.817×10⁻⁸ m³/s=.09817 mL/s. U=.03125 m/s, centerline=.0625 m/s and wall shear=.50 Pa. All quantities refer to an ideal synthetic tube."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The fourth power dependence is often misapplied. At fixed Δp, Q∝R⁴; halving radius reduces flow sixteenfold. At fixed flow, the required pressure drop rises sixteenfold, and wall shear rises eightfold. At fixed pressure gradient the wall shear instead scales directly with R. State what remains fixed before discussing a change."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Reynolds number and modeling regimes"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Compare inertial and viscous force scales. For characteristic speed U, diameter D=2R and density ρ, Re=ρUD/μ. This is dimensionless. In the preceding example with ρ=1000 kg/m³, Re=15.625. A small value supports viscous-dominated laminar behavior in that ideal geometry. A particular critical Reynolds number from a rigid straight pipe is not a universal transition rule for pulsatile, branching, compliant biological vessels."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A fully developed solution also presumes the inlet development region is excluded. Vessel curvature, branches, moving walls and flow acceleration can change the velocity field even when a local Reynolds number appears modest. Conservation of mass gives mean flow Q=UA, but this alone does not imply a parabolic profile."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Casson rheology: yielding and the central plug"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "An ideal Casson model uses a yield stress τ_y and a viscosity parameter μ_c. For yielded material with shear magnitude τ≥τ_y,"
      },
      {
        "kind": "math",
        "value": "\\sqrt{\\tau}=\\sqrt{\\tau_y}+\\sqrt{\\mu_c\\dot\\gamma},\n\\qquad\n\\dot\\gamma=\\frac{(\\sqrt{\\tau}-\\sqrt{\\tau_y})^2}{\\mu_c}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Below the yield threshold the ideal model sets shear rate to zero. In a fully developed tube the force balance remains τ(r)=Gr/2 independent of the constitutive law. The radius r_c where τ reaches τ_y satisfies r_c=2τ_y/G. When r_c≥R, the ideal no-slip model has no yielded annulus and no flow. When r_c<R, the central region translates with constant velocity while the outer region shears. It is a plug because shear rate vanishes, not because shear stress is identically zero."
      },
      {
        "kind": "text",
        "type": "Derivation",
        "value": "For r≥r_c, expand the squared roots using τ=Gr/2:"
      },
      {
        "kind": "math",
        "value": "-\\frac{du}{dr}=\\frac{G}{2\\mu_c}(\\sqrt r-\\sqrt{r_c})^2"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Integrate from r to R and enforce no slip:"
      },
      {
        "kind": "math",
        "value": "u(r)=\\frac{G}{2\\mu_c}\\left[\n\\frac{R^2-r^2}{2}-\\frac{4\\sqrt{r_c}}{3}(R^{3/2}-r^{3/2})+r_c(R-r)\\right]"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For 0≤r≤r_c, set u(r)=u(r_c), giving a continuous profile and zero shear derivative at the interface. A particularly efficient route to Q is to write u(r)=∫_r^R γ̇(s)ds, with γ̇(s)=0 in the plug. Interchanging the annulus and radial integrals yields Q=π∫_0^R s² γ̇(s)ds. Substitute the yielded expression and integrate:"
      },
      {
        "kind": "math",
        "value": "Q=\\frac{\\pi GR^4}{8\\mu_c}\n\\left[1-\\frac{16}{7}\\sqrt{\\xi}+\\frac43\\xi-\\frac1{21}\\xi^4\\right],\n\\qquad \\xi=r_c/R,\\quad 0\\le\\xi<1"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For ξ=0 the Newtonian flow formula with μ_c is recovered. For ξ=1 the bracket becomes 1−16/7+4/3−1/21=0. The bracket quantifies the flow reduction from this ideal yield-stress constitutive law; real blood does not always follow an ideal sharp yield criterion."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "G=1000 Pa/m, R=.002 m and τ_y=.25 Pa give r_c=.0005 m, ξ=.25. The bracket is approximately 1−1.14286+.33333−.000186=.19029. The Casson model predicts about 19% of the Newtonian flow with the same μ_c and pressure gradient. The center plug radius occupies 25% of the radius, not 25% of area; its area fraction is ξ²=.0625."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Pulsatile flow and the Womersley parameter"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "In a rigid straight tube with fully developed unsteady axial Newtonian flow, the axial momentum equation is:"
      },
      {
        "kind": "math",
        "value": "\\rho\\,\\partial_t u=G(t)+\\mu\\frac1r\\partial_r(r\\partial_r u)"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Boundary conditions are finite regular velocity at r=0, no slip at r=R, and an initial velocity field for transient problems. For a harmonic pressure gradient G(t)=Re[G_hat exp(iωt)], seek a periodic response u=Re[u_hat(r)exp(iωt)]. Then"
      },
      {
        "kind": "math",
        "value": "i\\omega\\rho\\hat u=\\hat G+\\mu\\frac1r\\frac{d}{dr}(r\\hat u')"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Scale radius by R. The ratio of unsteady inertia ρ ω U to viscous term μ U/R² is α²=ρ ω R²/μ. Define Womersley number α=R√(ρω/μ). Unlike Re, α describes unsteadiness relative to viscosity and uses frequency, not mean velocity."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For α≪1, viscous diffusion is fast compared with the driving time scale and the quasi-steady parabolic approximation may work. For α≫1, inertia matters; the interior velocity can become flatter and phase-shifted, with a near-wall oscillatory layer. The viscous penetration length scale δ=√(2μ/(ρω)); δ/R=√2/α. The flow is not universally in phase with the pressure gradient."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A supplementary exact harmonic solution can be obtained using the Bessel function J0. Define k²=−iωρ/μ. A constant particular solution is G_hat/(iωρ). The homogeneous equation is v''+v'/r+k²v=0; the regular solution is proportional to J0(kr). Apply the wall boundary condition:"
      },
      {
        "kind": "math",
        "value": "\\hat u(r)=\\frac{\\hat G}{i\\omega\\rho}\n\\left[1-\\frac{J_0(kr)}{J_0(kR)}\\right],\\qquad k^2=-i\\omega\\rho/\\mu"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The second independent Bessel solution is excluded by centerline regularity. Integrating over annuli and using the identity d[rJ1(kr)]/dr=krJ0(kr) gives the harmonic flow amplitude:"
      },
      {
        "kind": "math",
        "value": "\\hat Q=\\frac{\\pi R^2\\hat G}{i\\omega\\rho}\n\\left[1-\\frac{2J_1(kR)}{kR J_0(kR)}\\right]"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Check the low-frequency limit using J0(z)≈1−z²/4. The bracket in velocity becomes approximately k²(r²−R²)/4. Since k²=−iωρ/μ, cancellation gives G_hat(R²−r²)/(4μ), the steady parabolic profile. This is a consistency check, not a recommendation to numerically evaluate the formula at ω=0 where its representation is singular."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "R=2 mm, ρ=1000 kg/m³, μ=.004 Pa·s, f=1 Hz gives α=.002√(1000×2π/.004)≈2.507. The oscillatory inertia scale is α²≈6.28, so assuming perfectly quasi-steady flow without checking the error is questionable. Mean and oscillatory components can be superposed for the linear rigid Newtonian equation; nonlinear rheology or geometry changes invalidate simple superposition."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Small vessels and apparent viscosity"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "When red cells approach the vessel length scale, a homogeneous continuum with fixed viscosity becomes insufficient. The Fåhræus effect concerns the difference between tube hematocrit and discharge hematocrit; the Fåhræus–Lindqvist effect concerns the diameter dependence of apparent flow resistance. Cells can migrate relative to the wall and form a relatively cell-depleted near-wall region, affecting effective viscosity. At diameters comparable to cell size, deformation and confined passage can increase apparent resistance again. The trends depend on experimental conditions."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "An effective viscosity can be defined operationally from measured Q and Δp using the Poiseuille expression:"
      },
      {
        "kind": "math",
        "value": "\\mu_{\\rm app}=\\frac{\\pi R^4\\Delta p}{8LQ}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "This number summarizes measured resistance; it does not prove the actual fluid is Newtonian or has a parabolic profile. It can vary with diameter, hematocrit and flow conditions. For very small vessels a cell-resolved or suspension model may be needed."
      },
      {
        "kind": "text",
        "type": "Exam insight",
        "value": "Derive shear stress first from force balance, then insert the constitutive law. Always state fixed pressure versus fixed flow, radius versus diameter, and whether the model is steady, fully developed, Newtonian, rigid and no-slip. Re and Womersley number answer different questions. Apparent viscosity is a fitted resistance summary, not a universal material constant."
      },
      {
        "kind": "text",
        "type": "Exploration specification",
        "value": "Plot the parabolic profile, annulus integration and τ(r). Compare fixed-gradient and fixed-flow radius sensitivity. Draw Casson plug/annulus geometry and compare profiles for ξ=0,.1,.25,.75. For pulsatile flow, show phase and profile changes from the harmonic equation or a verified numerical solver; explicitly label the rigid Newtonian assumptions. A simple animated flow diagram alone is not a quantitative Womersley solver."
      }
    ],
    "sections": [
      [
        0,
        "Blood as a fluid and as a suspension"
      ],
      [
        4,
        "Steady tube flow: derive rather than memorize Poiseuille"
      ],
      [
        15,
        "Reynolds number and modeling regimes"
      ],
      [
        18,
        "Casson rheology: yielding and the central plug"
      ],
      [
        30,
        "Pulsatile flow and the Womersley parameter"
      ],
      [
        43,
        "Small vessels and apparent viscosity"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-hemodynamics-f1",
        "chapterId": "aml2070-hemodynamics",
        "name": "Newtonian viscosity",
        "tex": "\\tau=\\mu\\dot\\gamma",
        "variables": "Shear stress, rate and dynamic viscosity",
        "units": "Pa",
        "conditions": "Newtonian simple shear",
        "example": "μ=.004 Pa s,γdot=100: .4 Pa",
        "significance": "Linear constitutive response"
      },
      {
        "id": "aml2070-hemodynamics-f2",
        "chapterId": "aml2070-hemodynamics",
        "name": "Tube shear magnitude",
        "tex": "\\tau(r)=Gr/2",
        "variables": "G=Δp/L,r radial position",
        "units": "Pa",
        "conditions": "Fully developed steady tube force balance",
        "example": "G=1000,r=.001:.5 Pa",
        "significance": "Linear shear stress distribution"
      },
      {
        "id": "aml2070-hemodynamics-f3",
        "chapterId": "aml2070-hemodynamics",
        "name": "Poiseuille velocity",
        "tex": "u=G(R^2-r^2)/(4\\mu)",
        "variables": "G gradient,R radius,r location,μ viscosity",
        "units": "m/s",
        "conditions": "Steady Newtonian rigid circular no-slip tube",
        "example": "Centerline=2U",
        "significance": "Velocity distribution"
      },
      {
        "id": "aml2070-hemodynamics-f4",
        "chapterId": "aml2070-hemodynamics",
        "name": "Poiseuille flow",
        "tex": "Q=\\pi R^4\\Delta p/(8\\mu L)",
        "variables": "R,L,pressure drop,viscosity",
        "units": "m³/s",
        "conditions": "Fully developed laminar Newtonian tube",
        "example": "Radius halved at fixed Δp:Q/16",
        "significance": "Geometry-sensitive resistance"
      },
      {
        "id": "aml2070-hemodynamics-f5",
        "chapterId": "aml2070-hemodynamics",
        "name": "Wall shear",
        "tex": "\\tau_w=4\\mu Q/(\\pi R^3)",
        "variables": "μ,Q,R",
        "units": "Pa",
        "conditions": "Poiseuille model",
        "example": "Fixed Q, radius halved:τ×8",
        "significance": "Wall traction"
      },
      {
        "id": "aml2070-hemodynamics-f6",
        "chapterId": "aml2070-hemodynamics",
        "name": "Reynolds number",
        "tex": "\\mathrm{Re}=\\rho U(2R)/\\mu",
        "variables": "ρ density,U mean velocity,R radius,μ",
        "units": "dimensionless",
        "conditions": "Diameter-based scale",
        "example": "ρ=1000,U=.03125,R=.001,μ=.004:15.625",
        "significance": "Inertia/viscosity"
      },
      {
        "id": "aml2070-hemodynamics-f7",
        "chapterId": "aml2070-hemodynamics",
        "name": "Casson law",
        "tex": "\\dot\\gamma=(\\sqrt\\tau-\\sqrt{\\tau_y})^2/\\mu_c",
        "variables": "τ stress magnitude,τ_y yield stress,μ_c viscosity parameter",
        "units": "s⁻¹",
        "conditions": "Yielded region τ≥τ_y",
        "example": "τ=τ_y:zero shear rate",
        "significance": "Non-Newtonian plug behavior"
      },
      {
        "id": "aml2070-hemodynamics-f8",
        "chapterId": "aml2070-hemodynamics",
        "name": "Casson plug radius",
        "tex": "r_c=2\\tau_y/G",
        "variables": "τ_y yield stress,G gradient",
        "units": "m",
        "conditions": "Fully developed tube, plug clipped at R",
        "example": "τ_y=.25,G=1000:r_c=.5 mm",
        "significance": "Yielded annulus size"
      },
      {
        "id": "aml2070-hemodynamics-f9",
        "chapterId": "aml2070-hemodynamics",
        "name": "Casson flow factor",
        "tex": "Q/Q_N=1-\\tfrac{16}{7}\\sqrt\\xi+\\tfrac43\\xi-\\tfrac1{21}\\xi^4",
        "variables": "ξ=r_c/R, Q_N Newtonian flow using μ_c",
        "units": "dimensionless",
        "conditions": "0≤ξ<1; zero flow at ξ≥1",
        "example": "ξ=.25: .19029",
        "significance": "Yield-stress flow reduction"
      },
      {
        "id": "aml2070-hemodynamics-f10",
        "chapterId": "aml2070-hemodynamics",
        "name": "Womersley number",
        "tex": "\\alpha=R\\sqrt{\\rho\\omega/\\mu}",
        "variables": "R,ρ,ω angular frequency,μ",
        "units": "dimensionless",
        "conditions": "Rigid Newtonian oscillatory tube scale",
        "example": "R=.002,ρ=1000,f=1,μ=.004:2.507",
        "significance": "Unsteady inertia/viscosity"
      },
      {
        "id": "aml2070-hemodynamics-f11",
        "chapterId": "aml2070-hemodynamics",
        "name": "Apparent viscosity",
        "tex": "\\mu_{\\rm app}=\\pi R^4\\Delta p/(8LQ)",
        "variables": "Measured flow and geometry/pressure",
        "units": "Pa s",
        "conditions": "Operational resistance fit, Q≠0",
        "example": "Dependence on R may be non-Newtonian",
        "significance": "Resistance summary"
      }
    ],
    "practice": [
      {
        "id": "aml2070-hemodynamics-q1",
        "chapterId": "aml2070-hemodynamics",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 10,
        "minutes": 16,
        "question": "Derive Poiseuille flow from a cylindrical force balance and no slip.",
        "hint": "Find shear then integrate velocity over area.",
        "answer": "τ=Gr/2; −μu'=Gr/2; u=G(R²−r²)/(4μ); Q=2π∫ru dr=πGR⁴/(8μ)."
      },
      {
        "id": "aml2070-hemodynamics-q2",
        "chapterId": "aml2070-hemodynamics",
        "type": "Numerical",
        "difficulty": "Intermediate",
        "marks": 6,
        "minutes": 9,
        "question": "A tube's radius decreases by 20%. Find flow ratio at fixed pressure drop, and pressure ratio at fixed flow.",
        "hint": "R_new/R_old=.8.",
        "answer": "At fixed Δp, Q_new/Q_old=.8⁴=.4096. At fixed Q, Δp_new/Δp_old=1/.4096≈2.4414."
      },
      {
        "id": "aml2070-hemodynamics-q3",
        "chapterId": "aml2070-hemodynamics",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 10,
        "minutes": 18,
        "question": "Derive Casson plug radius and flow factor via Q=π∫s²γ̇(s)ds.",
        "hint": "Use force balance independent of constitutive law.",
        "answer": "r_c=2τ_y/G. Insert γ̇=G(s−2√(sr_c)+r_c)/(2μ_c) for s≥r_c. Integral gives πGR⁴/(8μ_c)[1−16√ξ/7+4ξ/3−ξ⁴/21]."
      },
      {
        "id": "aml2070-hemodynamics-q4",
        "chapterId": "aml2070-hemodynamics",
        "type": "Proof",
        "difficulty": "Advanced",
        "marks": 7,
        "minutes": 12,
        "question": "Prove the Casson expression has Newtonian and zero-flow endpoint limits.",
        "hint": "Substitute ξ=0 and ξ=1.",
        "answer": "At zero bracket=1; at one bracket=(21−48+28−1)/21=0."
      },
      {
        "id": "aml2070-hemodynamics-q5",
        "chapterId": "aml2070-hemodynamics",
        "type": "Numerical",
        "difficulty": "Advanced",
        "marks": 6,
        "minutes": 10,
        "question": "Radius doubles and driving frequency quadruples; density and viscosity fixed. How does α change?",
        "hint": "α∝R√ω.",
        "answer": "Factor 2×2=4; α² increases sixteenfold."
      },
      {
        "id": "aml2070-hemodynamics-q6",
        "chapterId": "aml2070-hemodynamics",
        "type": "Conceptual",
        "difficulty": "Advanced",
        "marks": 5,
        "minutes": 8,
        "question": "Why does a measured apparent viscosity not establish a Newtonian constitutive law?",
        "hint": "Consider the inverse resistance fit.",
        "answer": "Many non-Newtonian or particulate profiles can produce the same Q and pressure drop; the fitted scalar summarizes only resistance."
      }
    ],
    "shortNotes": "Blood is a suspension; continuum assumptions depend on scale. Fully developed shear τ=Gr/2 precedes rheology. Poiseuille Q∝R⁴; Casson creates a central plug. Re compares convective inertia with viscosity, Womersley compares unsteady inertia with viscosity. Apparent viscosity summarizes resistance.",
    "visualPlan": "Tube force balance and profile, radius sensitivity, Casson profile and plug, verified harmonic-flow plot specification."
  }
];
