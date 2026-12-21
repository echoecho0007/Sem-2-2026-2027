// Original tutoring material. No UI dependencies.
export const cellularChapters=[
  {
    "id": "aml2070-cell-structure",
    "title": "Cell architecture, membranes and cytoskeleton",
    "source": "Ethier & Simmons (2007), §§2.1–2.4, printed pp. 18–34; original engineering model derivations.",
    "status": "substantial-draft-review-pending",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "Why a cell is mechanical"
      },
      {
        "kind": "text",
        "type": "Learning objectives",
        "value": "Explain load-bearing cell constituents, distinguish membrane tension from bulk stress, derive pressure-curvature and beam stiffness relations, understand adhesion and active force transmission."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Imagine a water-rich object that can hold its shape, move, adhere to its surroundings and reorganize its internal supports. A cell is closer to that actively controlled system than to a miniature rubber ball. For mechanics, identify the membrane, cytoplasm, nucleus, cytoskeleton and surrounding connections. The nucleus has a load-bearing lamina and envelope; the cytoplasm is a crowded aqueous environment. Molecular motors can use ATP to perform work, so cell forces need not originate solely from passive deformation."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "At the cellular scale tiny forces need not mean tiny stresses. A nanonewton acting over one square micrometer produces 1000 Pa. An engineer must therefore identify length, force and time scales before selecting the model. A whole-cell apparent modulus cannot be inferred directly from a single molecular modulus: volume fraction, network geometry, attachments, fluid, prestress and the measurement boundary conditions intervene."
      },
      {
        "kind": "text",
        "type": "Checkpoint",
        "value": "If a cell doubles its cortical cross-link density while filament material properties remain constant, can measured stiffness change? Yes; network load paths and connectivity can change without altering the constituents."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Membrane tension and curvature"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A lipid bilayer permits lateral molecular rearrangement. In the ideal fluid-membrane limit it resists area dilation and bending but has no equilibrium in-plane shear modulus like a permanently cross-linked solid. An intact cell also has an attached cortex and surface reservoirs. The tension T is force per length (N/m), not bulk stress in Pa. Consider a spherical interface of radius R, with Δp=p_inside−p_outside. In a virtual radial expansion the pressure work Δp dV balances the interfacial work T dA. With A=4πR² and V=4πR³/3, differentiation yields:"
      },
      {
        "kind": "math",
        "value": "\\Delta p\\,4\\pi R^2dR=T\\,8\\pi R\\,dR\\quad\\Rightarrow\\quad\\Delta p=2T/R"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A long cylindrical interface has one nonzero principal curvature. At fixed length L, A=2πRL and V=πR²L; the ratio dA/dV is 1/R. The general relation is Δp=T(1/R₁+1/R₂) with consistently signed curvatures. Tangential tensions produce a normal resultant because the surface is curved. These relations assume equilibrium, uniform isotropic tension, negligible bending and no other normal traction."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For R=8 µm and T=0.2 mN/m, Δp=50 Pa. At fixed tension halving radius doubles pressure. Values are synthetic, not tissue constants."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Area dilation near a reference may be described by T=T₀+K_A(A−A₀)/A₀ with K_A in N/m. Bending can occur even without area change. A useful supplementary membrane model assigns bending energy per area κ(2H−C₀)²/2, where H is mean curvature, κ is bending rigidity in joules, and C₀ is spontaneous curvature. The model distinguishes surface tension, area resistance and bending resistance."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Filaments as load-bearing structures"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Actin forms cortical networks, bundles and contractile assemblies; actin–myosin interaction permits active forces. Microtubules are hollow polymer tubes important in cellular organization, transport and division. Intermediate filaments provide mechanical continuity and toughness, with composition depending on cell type. All three networks can interact; their functions are not mechanically exclusive."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Why can a rod resist stretching yet bend readily? For an ideal slender homogeneous filament, axial stiffness is EA/L. For a cantilever with end force P, the bending moment is P(L−x) in a consistent sign convention. The small-deflection beam equation is EI w''=P(L−x). Integrate twice, imposing w(0)=0 and w'(0)=0:"
      },
      {
        "kind": "math",
        "value": "EIw'=P(Lx-x^2/2),\\quad EIw=P(Lx^2/2-x^3/6),\\quad w(L)=PL^3/(3EI)"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The tip stiffness is 3EI/L³. Doubling length halves axial stiffness but reduces bending stiffness eightfold. For a circular solid section I=πd⁴/64; for a tube I=π(d_o⁴−d_i⁴)/64. For a pinned ideal column the Euler critical force is π²EI/L². The longer the filament, the easier bending and buckling become. These are continuum approximations, not universal molecular constitutive laws."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Thermal bending matters at microscopic lengths. The persistence length ℓ_p=EI/(k_BT) compares flexural rigidity with thermal energy for an ideal semiflexible filament in equilibrium. For contour length much shorter than ℓ_p, direction remains relatively persistent; for much longer contours, thermal changes in direction are important. Check dimensions: N·m² divided by J=N·m gives meters. Living active networks need not be at equilibrium."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "Two ideal identical filaments have lengths 1 and 2 µm. The longer has one eighth the cantilever stiffness, one half the axial stiffness and one quarter the pinned buckling force. A mechanically stiff molecule can still form a compliant network if deformation is dominated by bending."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Cell–matrix interaction and force transfer"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The extracellular matrix (ECM) provides an external mechanical and biochemical environment. Collagen supplies tensile load paths, elastin contributes recoil in appropriate tissues, and hydrated proteoglycans help retain fluid. Integrins bind extracellular ligands and connect through adhesion complexes to actin. Cadherin-mediated junctions connect neighboring cells. This establishes a path for external forces to affect internal structures."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Represent a cell element k_c and adhesion k_a as linear springs in series. At total displacement U the common force F produces component displacements F/k_c and F/k_a. Adding yields U=F(1/k_c+1/k_a). The softer part dominates compliance."
      },
      {
        "kind": "math",
        "value": "k_{\\mathrm{eff}}=(k_c^{-1}+k_a^{-1})^{-1}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "Let k_c=0.02 N/m, k_a=0.01 N/m, U=100 nm. Then k_eff=0.00667 N/m and F=0.667 nN. Cell and adhesion extend 33.3 and 66.7 nm respectively. Assuming rigid adhesion overestimates force threefold."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Mechanotransduction is the conversion of mechanical input into biochemical signaling. Forces can modify molecular conformation, channel activity and adhesion signaling. Responses can change contractility and matrix organization, closing a feedback loop. A passive spring model can describe immediate mechanical transfer but requires additional evolving variables to model adaptation."
      },
      {
        "kind": "text",
        "type": "Examination insight",
        "value": "Identify which quantity is measured (tension, pressure, modulus, bending rigidity or force), state geometry and boundary conditions, and distinguish active force from passive elasticity. In the next chapter, we learn how experiments estimate these properties."
      },
      {
        "kind": "text",
        "type": "Exploration specification",
        "value": "Show a spherical versus cylindrical curved membrane with tangent force arrows; vary radius and tension. Show a cantilever beside an axial filament, vary L and compare L⁻¹ and L⁻³ curves. Show cell–adhesion series springs and vary k_a/k_c. Use original diagrams and synthetic parameters."
      }
    ],
    "sections": [
      [
        0,
        "Why a cell is mechanical"
      ],
      [
        5,
        "Membrane tension and curvature"
      ],
      [
        11,
        "Filaments as load-bearing structures"
      ],
      [
        18,
        "Cell–matrix interaction and force transfer"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-cell-structure-f1",
        "chapterId": "aml2070-cell-structure",
        "name": "Young–Laplace relation",
        "tex": "\\Delta p=T(1/R_1+1/R_2)",
        "variables": "T: isotropic tension; R₁,R₂ principal radii",
        "units": "Pa; T N/m",
        "conditions": "Equilibrium, negligible bending",
        "example": "Sphere R=8 µm, T=.2 mN/m: 50 Pa",
        "significance": "Curvature converts tension to pressure"
      },
      {
        "id": "aml2070-cell-structure-f2",
        "chapterId": "aml2070-cell-structure",
        "name": "Area dilation",
        "tex": "T=T_0+K_A(A-A_0)/A_0",
        "variables": "T₀ baseline; K_A area modulus; A,A₀ areas",
        "units": "N/m",
        "conditions": "Small area change around reference",
        "example": "K_A=.1 N/m, 1% area: ΔT=1 mN/m",
        "significance": "Surface extension"
      },
      {
        "id": "aml2070-cell-structure-f3",
        "chapterId": "aml2070-cell-structure",
        "name": "Cantilever stiffness",
        "tex": "k_b=3EI/L^3",
        "variables": "E modulus; I second moment; L length",
        "units": "N/m",
        "conditions": "Small deflection, clamped end, tip load",
        "example": "L doubles: k_b/8",
        "significance": "Bending sensitivity to geometry"
      },
      {
        "id": "aml2070-cell-structure-f4",
        "chapterId": "aml2070-cell-structure",
        "name": "Pinned buckling",
        "tex": "P_{\\rm cr}=\\pi^2EI/L^2",
        "variables": "EI flexural rigidity, L length",
        "units": "N",
        "conditions": "Ideal pinned slender column",
        "example": "L doubles: P_cr/4",
        "significance": "Compression instability"
      },
      {
        "id": "aml2070-cell-structure-f5",
        "chapterId": "aml2070-cell-structure",
        "name": "Persistence length",
        "tex": "\\ell_p=EI/(k_BT)",
        "variables": "k_B Boltzmann constant, T absolute temperature",
        "units": "m",
        "conditions": "Equilibrium semiflexible filament",
        "example": "EI=4.14×10⁻²⁶ N m² at 300 K: ~10 µm",
        "significance": "Thermal bending scale"
      },
      {
        "id": "aml2070-cell-structure-f6",
        "chapterId": "aml2070-cell-structure",
        "name": "Series compliance",
        "tex": "1/k_{\\rm eff}=1/k_c+1/k_a",
        "variables": "k_c,k_a component stiffnesses",
        "units": "m/N",
        "conditions": "Linear springs in series",
        "example": "0.02 and 0.01 N/m: .00667 N/m",
        "significance": "Adhesion alters measured stiffness"
      }
    ],
    "practice": [
      {
        "id": "aml2070-cell-structure-q1",
        "chapterId": "aml2070-cell-structure",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 12,
        "question": "Derive spherical and cylindrical pressure jumps by virtual work.",
        "hint": "Differentiate area and volume.",
        "answer": "Sphere: dA/dV=2/R; cylinder at fixed length: dA/dV=1/R. Δp=T dA/dV. Assumes uniform tension and equilibrium."
      },
      {
        "id": "aml2070-cell-structure-q2",
        "chapterId": "aml2070-cell-structure",
        "type": "Numerical",
        "difficulty": "Intermediate",
        "marks": 5,
        "minutes": 8,
        "question": "A sphere of radius 5 µm has a pressure jump of 80 Pa. Find T and the pressure at radius 10 µm at fixed T.",
        "hint": "T=ΔpR/2.",
        "answer": "T=0.2 mN/m; pressure at 10 µm=40 Pa."
      },
      {
        "id": "aml2070-cell-structure-q3",
        "chapterId": "aml2070-cell-structure",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 15,
        "question": "Integrate the cantilever equation to obtain stiffness and compare axial length scaling.",
        "hint": "Use w(0)=w'(0)=0.",
        "answer": "EIw'=P(Lx−x²/2), EIw=P(Lx²/2−x³/6); w(L)=PL³/(3EI). Bending stiffness scales L⁻³, axial L⁻¹."
      },
      {
        "id": "aml2070-cell-structure-q4",
        "chapterId": "aml2070-cell-structure",
        "type": "Conceptual",
        "difficulty": "Advanced",
        "marks": 5,
        "minutes": 8,
        "question": "Explain three mechanisms for increased apparent cellular stiffness without an increased molecular modulus.",
        "hint": "Consider networks, attachment and activity.",
        "answer": "Increased cross-links, stiffer adhesion, increased active prestress or altered orientation change effective stiffness; these are not constituent modulus changes."
      }
    ],
    "shortNotes": "Cell mechanics is active and multiscale. Tension N/m differs from stress Pa. Sphere Δp=2T/R; cantilever stiffness 3EI/L³; thermal length EI/kBT. Adhesion adds compliance. Mechanotransduction closes mechanical–biochemical feedback.",
    "visualPlan": "Membrane curvature, filament deformation, ECM–integrin–actin path and spring-series explorer specifications."
  },
  {
    "id": "aml2070-cell-rheology",
    "title": "Cell mechanical measurements and rheology",
    "source": "Ethier & Simmons §§2.5–2.9, printed pp. 35–98; original derivations of ideal contact and rheology models.",
    "status": "substantial-draft-review-pending",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "Measurement is an inverse problem"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "An instrument measures an observable: force, displacement, pressure, time or motion. A mechanical model converts those measurements to parameters. There is no universal modulus printed on a cell. Probe depth, contact geometry, loading rate, substrate and active state can change a fitted value. A good model should predict more than the data used to fit it."
      },
      {
        "kind": "text",
        "type": "Learning objectives",
        "value": "Explain AFM, aspiration, optical trapping and microrheometry; derive Maxwell, Kelvin–Voigt and standard linear solid responses; interpret creep, relaxation and oscillatory tests."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Atomic force microscopy and indentation"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "AFM uses a calibrated compliant cantilever. If its deflection is z_c, force is k_c z_c. After initial contact a piezo advance d is split between cantilever deflection and indentation δ=d−z_c. Treating the total stage motion as indentation systematically biases the modulus."
      },
      {
        "kind": "math",
        "value": "F=k_cz_c,\\qquad\\delta=d-z_c"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The Hertz spherical contact model for a rigid tip on an isotropic linear-elastic half-space gives F=(4/3)E*√R δ^(3/2), with E*=E/(1−ν²). Assumptions include small indentation, sufficient thickness, negligible adhesion and frictionless contact. A conical tip instead gives F=(2/π)E* tanα δ² under the ideal Sneddon model. The exponent depends on tip geometry; an observed exponent alone is not proof of constitutive behavior."
      },
      {
        "kind": "math",
        "value": "F_{\\rm sphere}=\\frac43 E^*\\sqrt R\\delta^{3/2},\\qquad F_{\\rm cone}=\\frac2\\pi E^*\\tan\\alpha\\,\\delta^2"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "R=5 µm, δ=0.2 µm, F=2 nN gives E*=7.50 kPa. With ν=.45, E≈5.98 kPa. The denominator √R δ^(3/2) has dimensions of area. These are illustrative data."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Thermal fluctuation in a harmonic cantilever mode satisfies equipartition: ½k_c⟨z²⟩=½k_BT. Thus z_rms=√(k_BT/k_c) and F_rms=√(k_c k_BT). A softer cantilever reduces this force fluctuation scale while increasing displacement fluctuations. Actual measurement noise also depends on bandwidth, detector and averaging."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Optical, magnetic and aspiration techniques"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A small bead near a calibrated optical trap center experiences F=−k_trap x in the harmonic regime. A bead coupled to a cell can probe local mechanical response. Magnetic bead microrheometry applies forces or torques and observes motion. For reference, an isolated rigid sphere moving slowly in unbounded Newtonian fluid experiences Stokes drag 6πηav. Cell interiors may be viscoelastic, confined and active, so the drag law is not automatically an intracellular viscosity estimator."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Micropipette aspiration deforms a cell through an imposed pressure difference. In an equilibrium liquid-drop model with uniform tension, the pressure inside the cell relative to bath is 2T/R_c and relative to pipette fluid is 2T/R_p for a hemispherical aspirated cap. Subtracting gives:"
      },
      {
        "kind": "math",
        "value": "\\Delta p_{\\rm asp}=p_{\\rm bath}-p_{\\rm pip}=2T(1/R_p-1/R_c)"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "R_p=3 µm, R_c=9 µm and Δp=100 Pa give T=2.25×10⁻⁴ N/m. Assumes hemispherical cap, uniform tension, negligible bending and flow. The same formula is not a general law for every aspirated adherent cell."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Methods differ in the mechanical mode they excite. AFM primarily indents locally; aspiration changes overall shape; optical and magnetic beads probe local forces and motions; flow can apply distributed shear. Matching model parameters across these measurements is a stronger validation than matching one curve."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Maxwell and Kelvin–Voigt models"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A spring obeys σ=Eε and a dashpot σ=ηε̇. In series stresses match and strains add. A Maxwell element therefore has ε̇=σ̇/E+σ/η. Rearranging yields the constitutive ODE."
      },
      {
        "kind": "math",
        "value": "\\dot\\sigma+\\frac E\\eta\\sigma=E\\dot\\varepsilon"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "At a step strain ε₀, the spring initially takes the strain; the dashpot cannot undergo a finite jump under finite stress. For t>0, ε̇=0 and σ(0+)=Eε₀. Integrating the ODE gives σ=Eε₀ exp(−t/τ), τ=η/E. The stress tends to zero. Under a step stress σ₀ the spring immediately extends by σ₀/E and the dashpot flows at σ₀/η, so ε=σ₀/E+σ₀t/η. The model creeps indefinitely."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Kelvin–Voigt is a parallel spring and dashpot, with common strain and summed stresses: σ=Eε+ηε̇. For step stress σ₀ and zero initial strain, solve ε̇+(E/η)ε=σ₀/η. Multiplying by exp(Et/η) and integrating gives:"
      },
      {
        "kind": "math",
        "value": "\\varepsilon(t)=\\frac{\\sigma_0}{E}(1-e^{-t/\\tau}),\\qquad\\tau=\\eta/E"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Kelvin–Voigt has delayed bounded creep but no gradual relaxation after an ideal step strain (there is an impulsive dashpot stress at the step). Maxwell relaxes completely and creeps indefinitely. Neither reproduces both instantaneous and long-time elasticity."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "Maxwell E=2 kPa, η=6 kPa·s, ε₀=.04 gives τ=3 s and σ(6)=80e⁻²≈10.8 Pa. Kelvin–Voigt with the same parameters under 80 Pa step stress gives ε(6)=.04(1−e⁻²)≈.0346. Same element parameters, different topology."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Standard linear solid (SLS) and history"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Put an equilibrium spring E∞ in parallel with a Maxwell arm E₁,η. Let arm stress be q; then σ=E∞ε+q and q̇+q/τ=E₁ε̇ where τ=η/E₁. Under step strain q(0+)=E₁ε₀ and ε̇=0 afterwards."
      },
      {
        "kind": "math",
        "value": "\\sigma(t)=\\varepsilon_0(E_\\infty+E_1 e^{-t/\\tau})"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Under constant step stress σ₀ eliminate q using q=σ₀−E∞ε. Substitution gives (E∞+E₁)ε̇+E∞ε/τ=σ₀/τ. Initial strain is σ₀/(E∞+E₁); equilibrium strain is σ₀/E∞. The retardation time is τ_c=τ(E∞+E₁)/E∞. Solve the first-order ODE:"
      },
      {
        "kind": "math",
        "value": "\\varepsilon(t)=\\frac{\\sigma_0}{E_\\infty}+\\left(\\frac{\\sigma_0}{E_\\infty+E_1}-\\frac{\\sigma_0}{E_\\infty}\\right)e^{-t/\\tau_c}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "A 0.05 strain step gives 150 Pa initially, 50 Pa at long time and 50+100/e Pa at 4 s. E∞=1 kPa, E₁=2 kPa, τ=4 s, η=8 kPa·s. Under 100 Pa step stress, strain rises from .0333 toward .10 with τ_c=12 s. The creep and relaxation time constants differ."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Multiple Maxwell arms produce E(t)=E∞+ΣE_i exp(−t/τ_i). For a smooth strain history from rest, stress is the convolution of relaxation modulus with strain rate; a step jump is interpreted as a limiting ramp. Adding arms gives flexibility but may overfit if the observed time interval does not span their characteristic times."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Oscillatory response and active cell mechanics"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Apply harmonic strain Re[ε̂exp(iωt)] after transients. For the Maxwell arm q̂/ε̂=E₁iωτ/(1+iωτ). Multiply numerator and denominator by 1−iωτ; add equilibrium spring to obtain storage and loss moduli."
      },
      {
        "kind": "math",
        "value": "E'=E_\\infty+E_1\\frac{(\\omega\\tau)^2}{1+(\\omega\\tau)^2},\\quad E''=E_1\\frac{\\omega\\tau}{1+(\\omega\\tau)^2}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "At low frequency the arm relaxes within each cycle and E' approaches E∞. At high frequency E' approaches E∞+E₁. Loss peaks at ωτ=1. For ε=ε_a cosωt, σ=ε_a(E'cosωt−E''sinωt), integrate σ ε̇ over one period. The mixed sine-cosine term integrates to zero, leaving πE''ε_a², energy dissipated per unit volume. A positive loss modulus represents dissipation."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Cells may show active prestress, cytoskeletal remodeling, complex network geometry and fluid redistribution. Tensegrity models emphasize tension/compression load paths; network models emphasize filament arrangement; cell–matrix models include surrounding tissue. Compression, stretch and fluid flow stimulation can initiate mechanotransduction. One relaxation curve alone cannot prove a microscopic mechanism."
      },
      {
        "kind": "text",
        "type": "Exploration specification",
        "value": "Compare step creep and relaxation of the three models; vary E∞, E₁, η and load. Plot storage/loss versus logarithmic frequency. Inspect t=0+, t=τ, t→∞ and ωτ=1. Include AFM and aspiration geometry diagrams. Synthetic values only."
      }
    ],
    "sections": [
      [
        0,
        "Measurement is an inverse problem"
      ],
      [
        3,
        "Atomic force microscopy and indentation"
      ],
      [
        10,
        "Optical, magnetic and aspiration techniques"
      ],
      [
        16,
        "Maxwell and Kelvin–Voigt models"
      ],
      [
        24,
        "Standard linear solid (SLS) and history"
      ],
      [
        31,
        "Oscillatory response and active cell mechanics"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-cell-rheology-f1",
        "chapterId": "aml2070-cell-rheology",
        "name": "AFM force",
        "tex": "F=k_cz_c",
        "variables": "k_c cantilever stiffness, z_c deflection",
        "units": "N",
        "conditions": "Calibrated linear cantilever",
        "example": "0.02 N/m×50 nm=1 nN",
        "significance": "Force measurement"
      },
      {
        "id": "aml2070-cell-rheology-f2",
        "chapterId": "aml2070-cell-rheology",
        "name": "Hertz sphere",
        "tex": "F=\\tfrac43E^*\\sqrt R\\,\\delta^{3/2}",
        "variables": "R tip radius, δ indentation, E* effective modulus",
        "units": "N",
        "conditions": "Elastic half-space, rigid sphere, small indentation",
        "example": "2 nN, 5 µm, .2 µm: E*=7.5 kPa",
        "significance": "Apparent indentation stiffness"
      },
      {
        "id": "aml2070-cell-rheology-f3",
        "chapterId": "aml2070-cell-rheology",
        "name": "Aspiration tension",
        "tex": "T=\\frac{\\Delta p}{2(1/R_p-1/R_c)}",
        "variables": "Rp,Rc radii; Δp bath minus pipette pressure",
        "units": "N/m",
        "conditions": "Uniform-tension drop, hemispherical cap",
        "example": "100 Pa,3/9 µm: .225 mN/m",
        "significance": "Cortical tension estimate"
      },
      {
        "id": "aml2070-cell-rheology-f4",
        "chapterId": "aml2070-cell-rheology",
        "name": "Maxwell relaxation",
        "tex": "\\sigma=E\\varepsilon_0e^{-tE/\\eta}",
        "variables": "E modulus, η viscosity, ε₀ step strain",
        "units": "Pa",
        "conditions": "Linear Maxwell element, held strain",
        "example": "E=2 kPa, η=6 kPa·s: τ=3 s",
        "significance": "Complete relaxation"
      },
      {
        "id": "aml2070-cell-rheology-f5",
        "chapterId": "aml2070-cell-rheology",
        "name": "Kelvin–Voigt creep",
        "tex": "\\varepsilon=\\sigma_0(1-e^{-tE/\\eta})/E",
        "variables": "σ₀ applied stress, E,η",
        "units": "dimensionless",
        "conditions": "Linear parallel model, step stress",
        "example": "t=τ: 63.2% of equilibrium",
        "significance": "Delayed creep"
      },
      {
        "id": "aml2070-cell-rheology-f6",
        "chapterId": "aml2070-cell-rheology",
        "name": "SLS relaxation",
        "tex": "E(t)=E_\\infty+E_1e^{-t/\\tau}",
        "variables": "τ=η/E₁; E∞ equilibrium modulus",
        "units": "Pa",
        "conditions": "Linear SLS",
        "example": "1+2e^(−t/4) kPa",
        "significance": "Nonzero equilibrium stiffness"
      },
      {
        "id": "aml2070-cell-rheology-f7",
        "chapterId": "aml2070-cell-rheology",
        "name": "SLS retardation",
        "tex": "\\tau_c=\\tau(E_\\infty+E_1)/E_\\infty",
        "variables": "E∞>0, E₁>0",
        "units": "s",
        "conditions": "Step stress, SLS",
        "example": "τ=4, E∞=1, E₁=2: 12 s",
        "significance": "Different creep time"
      },
      {
        "id": "aml2070-cell-rheology-f8",
        "chapterId": "aml2070-cell-rheology",
        "name": "Loss modulus",
        "tex": "E''=E_1\\omega\\tau/(1+(\\omega\\tau)^2)",
        "variables": "ω angular frequency, τ relaxation time",
        "units": "Pa",
        "conditions": "Linear steady harmonic response",
        "example": "ωτ=1: E₁/2",
        "significance": "Dissipation"
      }
    ],
    "practice": [
      {
        "id": "aml2070-cell-rheology-q1",
        "chapterId": "aml2070-cell-rheology",
        "type": "Numerical",
        "difficulty": "Intermediate",
        "marks": 6,
        "minutes": 10,
        "question": "AFM k=.04 N/m, deflection 30 nm, stage advance 130 nm. Infer E* for R=4 µm.",
        "hint": "δ=stage minus deflection.",
        "answer": "F=1.2 nN, δ=100 nm, E*≈14.23 kPa assuming Hertz conditions."
      },
      {
        "id": "aml2070-cell-rheology-q2",
        "chapterId": "aml2070-cell-rheology",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 14,
        "question": "Derive SLS creep and show τ_c>τ.",
        "hint": "Eliminate q from the arm equation.",
        "answer": "(E∞+E₁)ε̇+E∞ε/τ=σ₀/τ. Initial ε=σ₀/(E∞+E₁), final σ₀/E∞. τ_c/τ=1+E₁/E∞>1."
      },
      {
        "id": "aml2070-cell-rheology-q3",
        "chapterId": "aml2070-cell-rheology",
        "type": "Numerical",
        "difficulty": "Advanced",
        "marks": 7,
        "minutes": 10,
        "question": "Relaxation modulus starts at 5 kPa, ends at 2 kPa and equals 2+3/e kPa at 2 s. Fit SLS and loss peak.",
        "hint": "Find E₁ by difference.",
        "answer": "E∞=2, E₁=3 kPa, τ=2 s, η=6 kPa·s. E'' peak 1.5 kPa at ω=.5 rad/s."
      },
      {
        "id": "aml2070-cell-rheology-q4",
        "chapterId": "aml2070-cell-rheology",
        "type": "Proof",
        "difficulty": "Advanced",
        "marks": 6,
        "minutes": 12,
        "question": "Prove the loss modulus maximum occurs at ωτ=1.",
        "hint": "Differentiate x/(1+x²).",
        "answer": "Derivative (1−x²)/(1+x²)² switches from positive to negative at 1; both limits zero."
      },
      {
        "id": "aml2070-cell-rheology-q5",
        "chapterId": "aml2070-cell-rheology",
        "type": "Conceptual",
        "difficulty": "Intermediate",
        "marks": 4,
        "minutes": 7,
        "question": "Why can AFM estimates vary with loading speed and depth?",
        "hint": "Consider rate and geometry.",
        "answer": "Viscoelasticity, heterogeneity, contact geometry, substrate, adhesion and active state alter apparent values; the fitted model must state its assumptions."
      }
    ],
    "shortNotes": "AFM measures F=kz and δ=d−z. Aspiration estimates tension by comparing curvature. Maxwell relaxes completely; Kelvin–Voigt has bounded delayed creep; SLS has E₀=E∞+E₁ and τ_c=τE₀/E∞. Storage and loss describe harmonic response. Fit across loading modes.",
    "visualPlan": "AFM and pipette diagrams, spring/dashpot networks, step curves and harmonic modulus explorer specification."
  }
];
