// Original explanations, questions and derivations; not a transcription of the reference books.
export default {
  "id": "ell1000-elements",
  "title": "Electrical quantities and circuit elements",
  "source": "Hughes 10th ed., §§1.1–1.7, 2.1–2.12, 3.5–3.8; supporting preview §§5.3–5.4,5.19,8.2–8.3,8.10. Original exposition and examples.",
  "status": "initial-authored-draft-review-pending",
  "sections": [
    [
      0,
      "Charge, current and the circuit abstraction"
    ],
    [
      10,
      "Voltage, reference potential and EMF"
    ],
    [
      16,
      "Power, energy and conservation"
    ],
    [
      24,
      "Resistance and Ohmic behavior"
    ],
    [
      35,
      "Ideal components, sources and stored energy"
    ],
    [
      42,
      "Model selection, checkpoints and revision"
    ]
  ],
  "blocks": [
    {
      "kind": "text",
      "type": "Section",
      "value": "Charge, current and the circuit abstraction"
    },
    {
      "kind": "text",
      "type": "Learning objectives",
      "value": "Distinguish charge, current, potential difference, energy and power; choose consistent references; derive ohmic power relations from definitions; distinguish ideal components from physical devices. Prerequisite refresher: algebra, differentiation, integration, SI prefixes and conservation of energy. All examples and interactive tools are mathematical models, not instructions for working on live equipment."
    },
    {
      "kind": "text",
      "type": "Concept",
      "value": "Electrical engineering starts with a modeling decision: instead of tracking every electron, represent a device by the relationship between voltage and current at its terminals. A circuit diagram is a statement about connectivity, not physical position. An ideal conductor forms one node when its voltage drop is negligible. This lumped approximation is useful when electromagnetic propagation effects over the dimensions of the system can be ignored. A real long cable at high frequency may require a distributed model instead."
    },
    {
      "kind": "text",
      "type": "Definition",
      "value": "Charge q measures the signed amount of electric charge in coulombs. Choose an oriented cross-section of a branch. Let q(t) be the cumulative signed charge crossing it in the chosen direction, not the total charge present in the wire. Current is the rate of that transport."
    },
    {
      "kind": "math",
      "value": "i(t)=\\frac{dq}{dt},\\qquad q(t_2)-q(t_1)=\\int_{t_1}^{t_2}i(t)\\,dt"
    },
    {
      "kind": "text",
      "type": "Physical intuition",
      "value": "Conventional current is defined as positive-charge flow. In metals mobile electrons typically drift in the opposite direction to conventional current. A negative computed current means the actual conventional current is opposite to the chosen arrow; it is not a mistake by itself. Current is an oriented flow variable, whereas charge is a stored extensive quantity. Zero net current does not imply the absence of moving microscopic charges."
    },
    {
      "kind": "text",
      "type": "Derivation",
      "value": "For a steady uniform current density across area A, consider charge carriers of number density n, signed charge q_c and signed drift velocity u along the chosen direction. In dt the signed transported charge is n q_c A u dt. Division by dt gives the current; for nonuniform density use the oriented surface integral of current density."
    },
    {
      "kind": "math",
      "value": "i=nq_cAu,\\qquad i=\\int_A\\mathbf J\\cdot d\\mathbf A"
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "A model current is i(t)=2t mA with t in seconds. From 0 to 3 s the charge is the integral of 0.002t A, giving 0.001(3²)=0.009 C=9 mC. The average current is 3 mA, not the terminal instantaneous value 6 mA. The area under an i–t plot, not its slope, gives transferred charge."
    },
    {
      "kind": "text",
      "type": "Checkpoint",
      "value": "If i is constant and nonzero, q changes linearly. If i changes sign, contributions to net transferred charge cancel; total absolute transported charge would instead integrate |i|."
    },
    {
      "kind": "text",
      "type": "Section",
      "value": "Voltage, reference potential and EMF"
    },
    {
      "kind": "text",
      "type": "Concept",
      "value": "Potential difference is energy per unit charge associated with moving between two terminals. Under the lumped-circuit approximation we assign node potentials relative to a selected reference node. A terminal voltage is a difference; an individual node potential depends on our chosen zero."
    },
    {
      "kind": "math",
      "value": "v_{ab}=V_a-V_b,\\qquad 1\\ \\mathrm V=1\\ \\mathrm{J/C}"
    },
    {
      "kind": "text",
      "type": "Physical intuition",
      "value": "A source converts another form of energy into electrical energy. Its electromotive force (EMF) is energy supplied per unit charge by the source mechanism; the term force is historical, not a mechanical force measured in newtons. A terminal voltage can differ from the EMF due to internal losses. A voltage difference can exist even when the current is zero, as across an open ideal branch. A closed ideal zero-resistance connection can carry current with zero drop."
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "If V_a=5 V and V_b=−2 V relative to a reference, v_ab=7 V. Shifting both potentials by −5 V gives 0 V and −7 V and leaves the same 7 V difference. This invariance is why grounding a mathematical node is a choice, not an assertion that every physical conductor called ground has the same potential."
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/passive-sign.svg"
    },
    {
      "kind": "text",
      "type": "Section",
      "value": "Power, energy and conservation"
    },
    {
      "kind": "text",
      "type": "Concept",
      "value": "Choose voltage polarity and current arrow independently. The passive sign convention pairs them so that positive reference current enters the terminal labeled +. Energy absorbed during a small charge transfer is v dq. Divide by dt to get the instantaneous absorbed power; integrate in time to get energy. The word absorbed is essential: negative absorbed power is delivery to the rest of the circuit."
    },
    {
      "kind": "math",
      "value": "p_{\\rm abs}(t)=v(t)i(t),\\qquad W_{\\rm abs}=\\int_{t_1}^{t_2}vi\\,dt"
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "An ideal model element has v=4 V and i=−0.25 A under passive references. Its absorbed power is −1 W, so it delivers 1 W. Over 8 s at these constant values its absorbed energy is −8 J. Reversing both voltage and current references leaves power invariant; reversing only one requires an explicit minus sign in the formula."
    },
    {
      "kind": "text",
      "type": "Derivation",
      "value": "With KCL at each ideal node, sum over all branches whose reference current enters their positive-voltage terminal. Write each branch power as (V_a−V_b)i_ab. Collect terms by node: each node potential multiplies the algebraic sum of currents leaving that node, which is zero. Hence the branch power sum is zero. This proof assumes a consistent lumped circuit with all relevant branches included. Chapter 2 develops KCL systematically."
    },
    {
      "kind": "math",
      "value": "\\sum_b p_b=\\sum_b(V_{a(b)}-V_{b(b)})i_b=\\sum_n V_n\\sum_{b\\ {\\rm incident}} i_{n,b}=0"
    },
    {
      "kind": "text",
      "type": "Engineering connection",
      "value": "Power has the same SI unit in electrical and mechanical descriptions. Rotational mechanical output is torque times angular velocity. In a motor, electrical input power is shared among mechanical output, stored-energy change and losses. At steady operation with no net stored-energy change, efficiency is useful output divided by input. A passive device cannot continuously deliver more energy than it receives or has stored."
    },
    {
      "kind": "math",
      "value": "\\eta=\\frac{P_{\\rm useful}}{P_{\\rm input}},\\quad P_{\\rm mech}=T\\omega,\\quad 1\\ {\\rm W}=1\\ {\\rm J/s}"
    },
    {
      "kind": "text",
      "type": "Section",
      "value": "Resistance and Ohmic behavior"
    },
    {
      "kind": "text",
      "type": "Concept",
      "value": "An ideal positive linear resistor dissipates energy and has a straight current–voltage characteristic through the origin. Resistance is a lumped parameter; resistivity is a material property. For a uniform isotropic conductor of constant cross-section A, length ℓ and resistivity ρ, assume uniform axial field and current density, neglect end effects, and hold temperature fixed. The local law E=ρJ, together with v=Eℓ and i=JA, yields the lumped law."
    },
    {
      "kind": "math",
      "value": "v=Ri,\\qquad R=\\rho\\ell/A,\\qquad G=1/R"
    },
    {
      "kind": "text",
      "type": "Units",
      "value": "Resistance is in ohms (V/A); conductance in siemens (A/V); resistivity in ohm metres. Doubling length doubles resistance at fixed cross-section; doubling circular diameter multiplies area by four, reducing resistance to one quarter. These geometric relations are not generally valid for contacts, heterogeneous conductors or nonuniform current density."
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/resistor-iv.svg"
    },
    {
      "kind": "text",
      "type": "Derivation",
      "value": "Insert v=Ri into passive absorbed power. For R>0 this gives nonnegative instantaneous dissipation irrespective of current direction. The alternative voltage form follows by substituting i=v/R. At fixed resistance, doubling voltage or current doubles the other and quadruples dissipation."
    },
    {
      "kind": "math",
      "value": "p_R=vi=Ri^2=\\frac{v^2}{R}\\geq0"
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "For an ideal 2 kΩ element at 3 V, i=3/2000 A=1.5 mA, p=9/2000 W=4.5 mW. With constant current for 10 s, the absorbed energy is 45 mJ. This is a simulated calculation, not an experimental reading."
    },
    {
      "kind": "text",
      "type": "Concept",
      "value": "A physical resistor can be approximately modeled by R(T)=R_0[1+α(T−T_0)] over a modest range near a reference temperature. The temperature coefficient α has units K⁻¹ and can be positive or negative depending on material. Treating R as constant is not justified if self-heating produces appreciable temperature change; a nonlinear device may have a differential resistance dv/di different from v/i."
    },
    {
      "kind": "math",
      "value": "R(T)\\approx R_0[1+\\alpha(T-T_0)]"
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "A theoretical material has R_0=100 Ω at 20°C, α=0.004 K⁻¹. At 45°C the temperature change is 25 K; R≈110 Ω. The linear approximation does not extrapolate to all temperatures. At fixed 2 V, power changes from 40 mW to about 36.4 mW."
    },
    {
      "kind": "text",
      "type": "Section",
      "value": "Ideal components, sources and stored energy"
    },
    {
      "kind": "text",
      "type": "Concept",
      "value": "Circuit elements are constitutive models. A voltage source specifies terminal voltage independently of current; a current source specifies current independently of voltage. They are constraints, not claims that a physical source can deliver unlimited power. A realistic source may be approximated by an ideal voltage source in series with a positive internal resistance r, giving terminal voltage E−ri for a defined delivery current. A load can cause terminal voltage to fall; at open circuit the model gives v=E. Chapter 2 develops equivalents and loading mathematically."
    },
    {
      "kind": "math",
      "value": "v_{\\rm terminal}=E-ri"
    },
    {
      "kind": "text",
      "type": "Concept",
      "value": "A capacitor stores energy in an electric field and an inductor stores energy in a magnetic field. Under constant ideal component values with passive references, q=Cv implies i=C dv/dt. Flux linkage λ=Li implies v=dλ/dt=L di/dt. Integrating absorbed power from zero state gives the ideal stored-energy expressions; unlike a resistor, these ideal models can return stored energy."
    },
    {
      "kind": "math",
      "value": "i_C=C\\,dv_C/dt,\\quad W_C=\\int_0^{v_C}C u\\,du=\\tfrac12 Cv_C^2"
    },
    {
      "kind": "math",
      "value": "v_L=L\\,di_L/dt,\\quad W_L=\\int_0^{i_L}L u\\,du=\\tfrac12 Li_L^2"
    },
    {
      "kind": "text",
      "type": "Interpretation",
      "value": "For finite current a capacitor voltage is continuous, and for finite voltage an inductor current is continuous. At a constant DC steady state the ideal capacitor current is zero and ideal inductor voltage is zero. Do not interpret these as universal statements during a transient or as real-device behavior at all frequencies. Chapter 3 develops initial conditions, first-order equations and energy balance. Physical laboratory work requires the official supervised procedure."
    },
    {
      "kind": "text",
      "type": "Section",
      "value": "Model selection, checkpoints and revision"
    },
    {
      "kind": "text",
      "type": "Common mistakes",
      "value": "Confusing mA with A; mixing voltage polarity with current reference; treating negative power as impossible; treating resistance as a universal material property; assuming every real device obeys a linear constitutive law; using v/i when i=0 without considering the model; interpreting steady-state capacitor and inductor approximations as valid immediately after switching."
    },
    {
      "kind": "text",
      "type": "Conceptual synthesis",
      "value": "Electrical effort and flow variables have an analogy with mechanical force and velocity: their product is power. The analogy is useful for coupled electromechanical models, not an identity between physical quantities. The modeling sequence is: define terminals and references, identify device equations, apply conservation laws, solve, check units and power balance, then compare assumptions with the actual situation."
    },
    {
      "kind": "text",
      "type": "Interactive explorer",
      "value": "In the shared Visuals workspace, vary ideal resistance from 0.5 to 5 kΩ while examining voltages −3 to +3 V. The plotted current is I(mA)=V(V)/R(kΩ). A larger resistance flattens the line; reversing voltage reverses current. The curve always passes through the origin. Model assumes a linear time-invariant positive resistor, no heating, no parasitics, and is entirely virtual."
    },
    {
      "kind": "text",
      "type": "Revision",
      "value": "Remember i=dq/dt; v_ab=V_a−V_b; p=vi with passive references; R=ρℓ/A for uniform material; p_R=i²R≥0; W_C=Cv²/2 and W_L=Li²/2 for ideal linear storage; efficiency compares useful output with input. Use definitions and sign conventions before substituting numbers."
    }
  ],
  "formulas": [
    {
      "id": "ell1000-elements-current",
      "name": "Current",
      "tex": "i=dq/dt",
      "variables": "q: transported signed charge; t: time",
      "units": "A=C/s",
      "conditions": "Oriented cross-section; differentiable q",
      "example": "6 mC in 3 s at constant rate = 2 mA",
      "significance": "Charge transport",
      "chapterId": "ell1000-elements",
      "limitations": "Oriented cross-section; differentiable q"
    },
    {
      "id": "ell1000-elements-voltage",
      "name": "Potential difference",
      "tex": "v_{ab}=V_a-V_b",
      "variables": "V_a,V_b: node potentials",
      "units": "V=J/C",
      "conditions": "Consistent lumped node reference",
      "example": "5−(−2)=7 V",
      "significance": "Energy per charge",
      "chapterId": "ell1000-elements",
      "limitations": "Consistent lumped node reference"
    },
    {
      "id": "ell1000-elements-power",
      "name": "Passive absorbed power",
      "tex": "p=vi",
      "variables": "v: voltage; i: current entering positive terminal",
      "units": "W",
      "conditions": "Passive sign convention",
      "example": "4 V × −0.25 A=−1 W",
      "significance": "Energy transfer rate",
      "chapterId": "ell1000-elements",
      "limitations": "Passive sign convention"
    },
    {
      "id": "ell1000-elements-energy",
      "name": "Energy absorbed",
      "tex": "W=\\int_{t_1}^{t_2}vi\\,dt",
      "variables": "t: time; v,i: terminal variables",
      "units": "J",
      "conditions": "Passive sign convention",
      "example": "1 W for 8 s gives 8 J",
      "significance": "Accumulated energy",
      "chapterId": "ell1000-elements",
      "limitations": "Passive sign convention"
    },
    {
      "id": "ell1000-elements-ohm",
      "name": "Ohmic resistance",
      "tex": "v=Ri",
      "variables": "R: constant resistance",
      "units": "Ω",
      "conditions": "Linear ideal resistor, constant temperature",
      "example": "3 V / 2 kΩ=1.5 mA",
      "significance": "Constitutive relation",
      "chapterId": "ell1000-elements",
      "limitations": "Linear ideal resistor, constant temperature"
    },
    {
      "id": "ell1000-elements-geometry",
      "name": "Uniform conductor resistance",
      "tex": "R=\\rho\\ell/A",
      "variables": "ρ: resistivity; ℓ: length; A: cross-section",
      "units": "Ω; Ω m; m; m²",
      "conditions": "Uniform isotropic conductor; neglect end effects",
      "example": "Double diameter → R/4",
      "significance": "Geometry dependence",
      "chapterId": "ell1000-elements",
      "limitations": "Uniform isotropic conductor; neglect end effects"
    },
    {
      "id": "ell1000-elements-joule",
      "name": "Resistor power",
      "tex": "p_R=i^2R=v^2/R",
      "variables": "R>0; passive current and voltage",
      "units": "W",
      "conditions": "Ideal positive resistor",
      "example": "3 V across 2 kΩ → 4.5 mW",
      "significance": "Dissipation",
      "chapterId": "ell1000-elements",
      "limitations": "Ideal positive resistor"
    },
    {
      "id": "ell1000-elements-temp",
      "name": "Linear temperature model",
      "tex": "R(T)\\approx R_0[1+\\alpha(T-T_0)]",
      "variables": "α: temperature coefficient; T₀: reference",
      "units": "Ω; K⁻¹",
      "conditions": "Small range near reference",
      "example": "100 Ω at 20°C, α=0.004 K⁻¹, 45°C →110 Ω",
      "significance": "Temperature sensitivity",
      "chapterId": "ell1000-elements",
      "limitations": "Small range near reference"
    },
    {
      "id": "ell1000-elements-source",
      "name": "Series source model",
      "tex": "v=E-ri",
      "variables": "E: ideal EMF; r: internal resistance; i: delivery current",
      "units": "V; Ω; A",
      "conditions": "Linear source equivalent, no saturation",
      "example": "E=3 V, r=10 Ω, i=10 mA → 2.9 V",
      "significance": "Terminal loading",
      "chapterId": "ell1000-elements",
      "limitations": "Linear source equivalent, no saturation"
    },
    {
      "id": "ell1000-elements-capacitor",
      "name": "Capacitor current",
      "tex": "i_C=C\\,dv_C/dt",
      "variables": "C: capacitance; v_C: voltage",
      "units": "A; F; V",
      "conditions": "Ideal constant C",
      "example": "C=1 µF, slope 1 V/s →1 µA",
      "significance": "Charge storage",
      "chapterId": "ell1000-elements",
      "limitations": "Ideal constant C"
    },
    {
      "id": "ell1000-elements-capenergy",
      "name": "Capacitor energy",
      "tex": "W_C=\\tfrac12 Cv_C^2",
      "variables": "C: capacitance; v_C: voltage",
      "units": "J",
      "conditions": "Ideal linear capacitor; zero-energy reference at v=0",
      "example": "2 µF, 3 V → 9 µJ",
      "significance": "Stored electric energy",
      "chapterId": "ell1000-elements",
      "limitations": "Ideal linear capacitor; zero-energy reference at v=0"
    },
    {
      "id": "ell1000-elements-inductor",
      "name": "Inductor voltage",
      "tex": "v_L=L\\,di_L/dt",
      "variables": "L: inductance; i_L: current",
      "units": "V; H; A",
      "conditions": "Ideal constant L",
      "example": "2 mH, slope 1 A/s →2 mV",
      "significance": "Flux linkage",
      "chapterId": "ell1000-elements",
      "limitations": "Ideal constant L"
    },
    {
      "id": "ell1000-elements-indenergy",
      "name": "Inductor energy",
      "tex": "W_L=\\tfrac12 Li_L^2",
      "variables": "L: inductance; i_L: current",
      "units": "J",
      "conditions": "Ideal linear inductor; zero-energy reference at i=0",
      "example": "2 mH, 0.1 A →10 µJ",
      "significance": "Stored magnetic energy",
      "chapterId": "ell1000-elements",
      "limitations": "Ideal linear inductor; zero-energy reference at i=0"
    },
    {
      "id": "ell1000-elements-efficiency",
      "name": "Efficiency",
      "tex": "\\eta=P_{\\rm useful}/P_{\\rm input}",
      "variables": "P: useful output and input powers",
      "units": "Dimensionless",
      "conditions": "Steady state; positive input, consistent system boundary",
      "example": "3 W useful / 4 W input = 75%",
      "significance": "Energy conversion",
      "chapterId": "ell1000-elements",
      "limitations": "Steady state; positive input, consistent system boundary"
    }
  ],
  "practice": [
    {
      "id": "charge",
      "type": "Numerical",
      "difficulty": "Foundation",
      "marks": 3,
      "question": "A signed branch current is 4 mA for 2 s then −1 mA for 6 s. Find net signed transferred charge and integral of absolute current.",
      "hint": "Integrate each constant interval separately.",
      "answer": "Net = 8−6=2 mC. Integral of absolute current = 8+6=14 mC. Net and total magnitude are different.",
      "chapterId": "ell1000-elements",
      "provenance": "original; suggested marks"
    },
    {
      "id": "reference",
      "type": "Conceptual",
      "difficulty": "Foundation",
      "marks": 3,
      "question": "Node A is 1.2 V and B is −0.8 V. Shift the reference so B=0. What changes?",
      "hint": "Subtract the old B potential from both.",
      "answer": "New A=2.0 V, B=0. v_AB stays 2.0 V; terminal voltage is reference invariant.",
      "chapterId": "ell1000-elements",
      "provenance": "original; suggested marks"
    },
    {
      "id": "power",
      "type": "Numerical",
      "difficulty": "Intermediate",
      "marks": 4,
      "question": "A branch has v=−3 V, i=2 mA with passive references, for 5 s. Identify its power and energy transfer.",
      "hint": "Use signed product; interpret negative absorption.",
      "answer": "p=−6 mW, W=−30 mJ. It delivers 30 mJ to the rest of the modeled circuit.",
      "chapterId": "ell1000-elements",
      "provenance": "original; suggested marks"
    },
    {
      "id": "geometry",
      "type": "Derivation",
      "difficulty": "Intermediate",
      "marks": 5,
      "question": "A uniform wire is stretched to twice its initial length at constant volume and resistivity. Derive the resistance ratio.",
      "hint": "Volume ℓA is conserved.",
      "answer": "A'=A/2. R'=ρ(2ℓ)/(A/2)=4R. Assumptions: uniform cross-section and unchanged resistivity.",
      "chapterId": "ell1000-elements",
      "provenance": "original; suggested marks"
    },
    {
      "id": "heat",
      "type": "Numerical",
      "difficulty": "Intermediate",
      "marks": 5,
      "question": "A hypothetical resistor has R₀=500 Ω, α=0.002 K⁻¹. Its temperature rises 30 K. At fixed 2 V compare ideal initial and final power.",
      "hint": "Use the linear temperature model before evaluating V²/R.",
      "answer": "R'=530 Ω; P₀=8 mW, P'=4/530 W≈7.547 mW; ratio 500/530≈0.9434. Not a real-device prediction beyond the stated model.",
      "chapterId": "ell1000-elements",
      "provenance": "original; suggested marks"
    },
    {
      "id": "energy",
      "type": "Derivation",
      "difficulty": "Advanced",
      "marks": 6,
      "question": "Starting from the constitutive law of a linear capacitor, prove that absorbed energy between two voltage states is C(v₂²−v₁²)/2. Explain negative results.",
      "hint": "Use p=vi and i=C dv/dt.",
      "answer": "W=∫Cv(dv/dt)dt=∫ from v₁ to v₂ Cv dv=C(v₂²−v₁²)/2. Negative means stored energy is returned; ideal capacitor itself has no dissipation.",
      "chapterId": "ell1000-elements",
      "provenance": "original; suggested marks"
    },
    {
      "id": "balance",
      "type": "Proof",
      "difficulty": "Advanced",
      "marks": 7,
      "question": "Prove that the sum of branch powers is zero when each branch voltage is its node-potential difference and KCL holds. Why need consistent references?",
      "hint": "Collect terms by node.",
      "answer": "Σ_b(V_a−V_b)i_b=Σ_n V_n Σ_b i_(n,b)=0 by KCL. Each directed current contributes + at its start and − at its end. With passive references this is the sum of absorbed powers.",
      "chapterId": "ell1000-elements",
      "provenance": "original; suggested marks"
    },
    {
      "id": "nonlinear",
      "type": "Conceptual",
      "difficulty": "Advanced",
      "marks": 5,
      "question": "A mathematical element obeys v=ki³, k>0. Is it passive? Is its differential resistance equal to v/i?",
      "hint": "Compute vi and differentiate.",
      "answer": "p=ki⁴≥0. For nonzero i, v/i=ki² while dv/di=3ki². Passivity does not require linearity.",
      "chapterId": "ell1000-elements",
      "provenance": "original; suggested marks"
    },
    {
      "id": "source",
      "type": "Numerical",
      "difficulty": "Intermediate",
      "marks": 4,
      "question": "An idealized source has E=3 V and r=20 Ω. At delivered current 20 mA, calculate terminal voltage, internal dissipation and power delivered at terminals.",
      "hint": "Use E−ri; verify balance.",
      "answer": "v=2.6 V, internal power=8 mW, delivered power=52 mW; ideal-source power=60 mW.",
      "chapterId": "ell1000-elements",
      "provenance": "original; suggested marks"
    },
    {
      "id": "inductor",
      "type": "Conceptual",
      "difficulty": "Intermediate",
      "marks": 4,
      "question": "An ideal inductor carries constant nonzero current, while an ideal capacitor has constant nonzero voltage. What are their terminal powers and stored energies?",
      "hint": "A constant derivative is zero.",
      "answer": "v_L=0 and i_C=0, so both powers are zero; W_L=Li²/2 and W_C=Cv²/2 may be positive. Zero instantaneous power does not mean zero stored energy.",
      "chapterId": "ell1000-elements",
      "provenance": "original; suggested marks"
    }
  ],
  "shortNotes": "Charge transport i=dq/dt; voltage is a node difference; p=vi under passive references. Positive linear resistor dissipates i²R. Ideal capacitor/inductor store Cv²/2 and Li²/2. Check units, sign and energy balance.",
  "objectives": [
    "Define and relate basic electrical quantities",
    "Apply passive references and derive energy relations",
    "Identify ideal component assumptions and limitations"
  ]
}
