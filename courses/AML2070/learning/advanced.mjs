// Additional original academic sections, independent of the UI.
export const academicDepth=[
  {
    "id": "aml2070-foundations",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "Principal stresses: choose a useful orientation"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A tensor contains more information than its diagonal entries. In a classical continuum without body couples, angular momentum balance requires the Cauchy stress tensor to be symmetric. In two dimensions let the components be σxx,σyy and τxy. For a plane with unit normal n=(cosθ,sinθ), the normal traction is nᵀσn. Expand using double-angle identities:"
      },
      {
        "kind": "math",
        "value": "\\sigma_n=\\frac{\\sigma_{xx}+\\sigma_{yy}}2+\n\\frac{\\sigma_{xx}-\\sigma_{yy}}2\\cos 2\\theta+\\tau_{xy}\\sin2\\theta"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The maximum and minimum possible normal stresses are the mean plus or minus the amplitude of the combined sine and cosine. Equivalently they are eigenvalues of the symmetric matrix."
      },
      {
        "kind": "math",
        "value": "\\sigma_{1,2}=\\frac{\\sigma_{xx}+\\sigma_{yy}}2\n\\pm\\sqrt{\\left(\\frac{\\sigma_{xx}-\\sigma_{yy}}2\\right)^2+\\tau_{xy}^2}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Why does a principal plane have zero shear? Extremize nᵀσn subject to nᵀn=1. The Lagrange multiplier equation is σn=λn. Traction is then parallel to the normal, so subtracting its normal component leaves zero tangential traction. Conversely zero shear means n is an eigenvector of σ. This proof generalizes to three dimensions."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For σxx=100,σyy=40,τxy=20 kPa, mean=70 kPa and radius=√(30²+20²)=36.056 kPa. Principal stresses are 106.056 and 33.944 kPa. The maximum in-plane shear magnitude is 36.056 kPa. This does not determine the full 3D maximum shear unless the out-of-plane principal stress is known."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Mass balance and deformation"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A material volume moves with the matter. Its mass M=∫_V(t)ρ dV cannot change in the absence of a mass source. Applying the transport theorem gives ∫_V(t)[∂ρ/∂t+∇·(ρv)]dV=0 for arbitrary material regions. The integrand must vanish:"
      },
      {
        "kind": "math",
        "value": "\\frac{\\partial\\rho}{\\partial t}+\\nabla\\cdot(\\rho\\mathbf v)=0,\\qquad\n\\frac{D\\rho}{Dt}+\\rho\\nabla\\cdot\\mathbf v=0"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For a constant-density incompressible fluid, ∇·v=0. Incompressibility does not mean velocity is uniform; it constrains the rate of volume change. In steady flow through a control volume with one inlet and one outlet, equal mass flow rates follow. If density is the same at both sections, A1U1=A2U2. U here is the cross-sectional mean velocity."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "A synthetic tube narrows from area 8 mm² to 2 mm². With incompressible steady flow and no side branches, if mean inlet speed is .05 m/s then outlet mean speed is .20 m/s. This equation alone does not determine pressure difference or local profile. Momentum and constitutive laws are also needed."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Work, stored energy and nondimensional reasoning"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Work is force dotted with displacement; power is force dotted with velocity. For uniform uniaxial loading the work per reference volume is ∫s dε, where s=F/A0 and ε=ΔL/L0. Indeed dW=F dL and reference volume V0=A0 L0, so dW/V0=(F/A0)(dL/L0)=s dε. A linear elastic law s=Eε yields energy density Eε²/2. An ideal elastic unloading path returns that energy. A closed loading–unloading loop has nonzero enclosed area when the mechanical state undergoes dissipative cycling."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The ratio of two mechanisms should be dimensionless. For example, elastic stress scale Eε compared with viscous stress scale ηε/T yields η/(ET), where T is observation time. If η/(ET) is much smaller than one the simple viscous contribution may be comparatively small; if it is not, rate effects can matter. This ratio is a model-dependent scale estimate, not a universal criterion for all biological materials."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A reliable modeling routine is to define the system, choose signs and scales, write conservation equations, supply constitutive relations, impose initial/boundary conditions, solve, then test dimensions, limiting cases and comparison to measurements. The later chapters repeatedly use this same routine."
      },
      {
        "kind": "text",
        "type": "Checkpoint",
        "value": "A solver returns a numerical displacement that diverges when modulus tends to zero. Is divergence automatically an error? Not necessarily: a force-controlled linear spring predicts F/k→∞ as stiffness vanishes, but the small-strain model eventually ceases to be valid. Limits help reveal both algebraic correctness and physical limitations."
      }
    ],
    "sections": [
      [
        0,
        "Principal stresses: choose a useful orientation"
      ],
      [
        7,
        "Mass balance and deformation"
      ],
      [
        12,
        "Work, stored energy and nondimensional reasoning"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-foundations-f101",
        "chapterId": "aml2070-foundations",
        "name": "Principal stresses (2D)",
        "tex": "\\sigma_{1,2}=\\tfrac12(\\sigma_{xx}+\\sigma_{yy})\\pm\\sqrt{[\\tfrac12(\\sigma_{xx}-\\sigma_{yy})]^2+\\tau_{xy}^2}",
        "variables": "Normal and shear stress components",
        "units": "Pa",
        "conditions": "Symmetric planar stress tensor",
        "example": "100,40,20 kPa: 106.056,33.944 kPa",
        "significance": "Principal orientations"
      },
      {
        "id": "aml2070-foundations-f102",
        "chapterId": "aml2070-foundations",
        "name": "Mass conservation",
        "tex": "\\partial_t\\rho+\\nabla\\cdot(\\rho\\mathbf v)=0",
        "variables": "ρ density,v velocity",
        "units": "kg/(m³ s)",
        "conditions": "No mass source",
        "example": "Constant ρ: div v=0",
        "significance": "Local mass balance"
      },
      {
        "id": "aml2070-foundations-f103",
        "chapterId": "aml2070-foundations",
        "name": "Uniaxial energy density",
        "tex": "W=\\int_0^\\varepsilon s(e)\\,de",
        "variables": "Nominal stress s, engineering strain e",
        "units": "J/m³",
        "conditions": "Reversible uniaxial work-conjugate response",
        "example": "Linear: Eε²/2",
        "significance": "Stored energy in elastic model"
      }
    ],
    "practice": [
      {
        "id": "aml2070-foundations-q101",
        "chapterId": "aml2070-foundations",
        "type": "Proof",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 12,
        "question": "Prove that principal traction has no tangential component using constrained optimization.",
        "hint": "Extremize nᵀσn with |n|=1.",
        "answer": "Stationarity σn=λn for symmetric σ. Then t=(nᵀt)n and tangential traction vanishes."
      },
      {
        "id": "aml2070-foundations-q102",
        "chapterId": "aml2070-foundations",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 7,
        "minutes": 12,
        "question": "Derive the constant-density incompressibility condition from the local mass law.",
        "hint": "Expand divergence.",
        "answer": "∂tρ+v·∇ρ+ρ div v=0; Dρ/Dt=0,ρ>0 imply div v=0."
      },
      {
        "id": "aml2070-foundations-q103",
        "chapterId": "aml2070-foundations",
        "type": "Numerical",
        "difficulty": "Intermediate",
        "marks": 5,
        "minutes": 8,
        "question": "Linear synthetic material E=2 MPa, ε=.03. Find energy density and work for reference volume 10⁻⁶ m³.",
        "hint": "Integrate s=Eε.",
        "answer": "W=900 J/m³; total stored energy=.0009 J."
      }
    ]
  },
  {
    "id": "aml2070-cell-structure",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "Cytoskeletal assembly and low-Reynolds-number mechanics"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The mechanical properties of the cytoskeleton can change without changing the chemical identity of the filaments. Actin has directional polymerization dynamics. A simple two-end model uses association and dissociation rates at each end; for concentration c, net subunit flux at one end is k_on c−k_off. Each end may have a different critical concentration k_off/k_on. If concentration lies between the two critical values, one end can grow while the other shrinks. Equal opposite net rates produce approximately constant total length while material subunits move through the filament. This is treadmilling, a dynamic state rather than a static equilibrium."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Cell-scale movement also often occurs in a viscous-dominated regime. Use Re=ρUL/μ. For a synthetic aqueous environment with ρ=1000 kg/m³, μ=.001 Pa s, L=10 µm and U=1 µm/s, Re=10⁻⁵. Inertia is small relative to viscous forces. An overdamped idealization can balance active and elastic forces against drag. This does not mean all intracellular phenomena are Newtonian or all local inertia can always be neglected; the estimate applies to the selected scale."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A simple mechanical motor model consists of a force-dependent stepping element acting against a spring. At low Reynolds number a steady speed under constant effective drag can be approximated by v=(F_active−kx)/ζ. This relates active force to movement but cannot predict biochemical cycle kinetics without a model for motor states. Its key message is that cellular mechanics is an active, dissipative system."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Cell adhesion as a force-sensitive boundary"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Consider N identical parallel attachments each with stiffness k_a. If all share equal displacement U, total force is Nk_a U. Effective adhesion stiffness is Nk_a. In contrast, N serial elements each with the same stiffness would have effective stiffness k_a/N. The comparison explains why topology matters: identical constituents can generate very different aggregate responses."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A stiffer extracellular substrate may allow an attached contractile cell to develop different traction than a softer substrate. In a two-spring model, prescribed active shortening Δ of a cell spring against a substrate spring gives common force Δ/(1/k_c+1/k_s), increasing with substrate stiffness at fixed active shortening. Living cells can also adjust their active state, so this is not a complete prediction of mechanosensing."
      },
      {
        "kind": "text",
        "type": "Checkpoint",
        "value": "The same total adhesion force is carried by fewer attachments after some detach. Can local load per attachment rise even if total force stays fixed? Yes, in an equal-sharing idealization each remaining attachment carries a larger fraction. A real network may have nonuniform sharing and feedback."
      }
    ],
    "sections": [
      [
        0,
        "Cytoskeletal assembly and low-Reynolds-number mechanics"
      ],
      [
        4,
        "Cell adhesion as a force-sensitive boundary"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-cell-structure-f101",
        "chapterId": "aml2070-cell-structure",
        "name": "End assembly flux",
        "tex": "j=k_{\\rm on}c-k_{\\rm off}",
        "variables": "c monomer concentration; rate constants",
        "units": "subunits/s per end (consistent concentration units)",
        "conditions": "Simplified end kinetics",
        "example": "Zero net flux at c=k_off/k_on",
        "significance": "Dynamic filament assembly"
      },
      {
        "id": "aml2070-cell-structure-f102",
        "chapterId": "aml2070-cell-structure",
        "name": "Cell-scale Reynolds number",
        "tex": "\\mathrm{Re}=\\rho UL/\\mu",
        "variables": "ρ density,U speed,L scale,μ viscosity",
        "units": "dimensionless",
        "conditions": "Newtonian reference scale",
        "example": "Example Re=10⁻⁵",
        "significance": "Inertia relative to viscous effects"
      }
    ],
    "practice": [
      {
        "id": "aml2070-cell-structure-q101",
        "chapterId": "aml2070-cell-structure",
        "type": "Conceptual",
        "difficulty": "Advanced",
        "marks": 5,
        "minutes": 8,
        "question": "Explain how actin can maintain constant length while subunits move through it.",
        "hint": "Consider the two ends.",
        "answer": "Opposite net assembly and disassembly fluxes of equal magnitude preserve length while constituents turn over."
      },
      {
        "id": "aml2070-cell-structure-q102",
        "chapterId": "aml2070-cell-structure",
        "type": "Numerical",
        "difficulty": "Intermediate",
        "marks": 5,
        "minutes": 8,
        "question": "Eight equal parallel attachments of .004 N/m each support displacement 50 nm. Find total force and per-attachment force.",
        "hint": "Parallel displacement is common.",
        "answer": "Total stiffness=.032 N/m, total force=1.6 nN; each=.2 nN."
      }
    ]
  },
  {
    "id": "aml2070-cell-rheology",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "Network stiffness, prestress and the cell-in-matrix problem"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A useful tensegrity intuition is that a pre-tensioned load-bearing network can resist transverse displacement even when its constituent axial modulus is unchanged. Consider two identical taut segments, each initial horizontal span L, tension T0, joined at a central node. Displace the node transversely by small y while the remote ends stay fixed. Each segment forms angle approximately y/L. Their vertical restoring forces add to −2T0 y/L. Thus the small transverse stiffness is approximately 2T0/L. Without initial tension the leading restoring force from axial stretching is of higher order in y for an ideal pin-jointed geometry."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "This example gives a mechanical explanation of why contractile prestress can alter cell stiffness. It does not establish that a real cytoskeletal network is a particular ideal tensegrity structure. Filament bending, cross-links, steric interactions and geometry may also provide transverse stiffness."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "An alternative class of models treats networks as porous or cellular solids. Imagine a bending-dominated strut network. A strut of span L and radius r has bending stiffness scaling E_s r⁴/L³. If a representative cell of the network experiences displacement δ across width L, its force scale is E_s r⁴ δ/L³. Divide by representative area L² and strain δ/L to obtain effective modulus scale E_s(r/L)^4. Relative density scales as (r/L)² for a simple 3D strut architecture, giving E_eff/E_s proportional to relative density squared. The proportionality and exponent depend on topology. This shows how an actin network can be compliant although filament material is stiff."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A cell embedded in surrounding matrix, such as a chondrocyte, experiences boundary tractions determined by matrix deformation and material mismatch. A computational model may represent cell and matrix as separate continua, impose remote strain, ensure displacement and traction continuity on a perfectly bonded interface, and compare cell deformation with matrix deformation. Even in simple serial layers at uniform stress, ε_cell/ε_matrix=E_matrix/E_cell. Other geometries produce different concentration fields; a full inclusion problem generally needs continuum or numerical analysis."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Mechanical stimulation, measured responses and model validation"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A mechanical stimulation experiment should define which load is controlled. A compression test may prescribe sample displacement or force. A stretch experiment may prescribe substrate strain, which is not necessarily equal to every cell's local strain. A flow chamber may apply surface shear. For a wide, shallow rectangular Newtonian channel of width b and gap h, h≪b, fully developed pressure-driven flow has Q≈b h³ Δp/(12μL). Derive wall shear from parallel-plate momentum balance or differentiate the parabolic profile: |τ_w|≈6μQ/(b h²). This provides a controlled fluid-mechanical stimulus in a simplified model, not a biological experiment protocol."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A time-dependent cell response can include immediate passive deformation, relaxation of a network, and slower biological reorganization. A single observation at one time cannot separate those contributions. Compare loading history, repeatability, and independent measurements. If fitted modulus changes with active state, report the state rather than labeling it a permanent material constant."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For an ideal synthetic parallel-plate channel, b=.01 m,h=.001 m, μ=.001 Pa s and Q=10⁻⁶ m³/s, shear magnitude is .6 Pa. If h doubles at fixed flow, shear decreases fourfold to .15 Pa. The relation is conditional on the wide-channel approximation and no-slip Newtonian steady flow."
      }
    ],
    "sections": [
      [
        0,
        "Network stiffness, prestress and the cell-in-matrix problem"
      ],
      [
        5,
        "Mechanical stimulation, measured responses and model validation"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-cell-rheology-f101",
        "chapterId": "aml2070-cell-rheology",
        "name": "Prestress stiffness",
        "tex": "k_\\perp\\approx 2T_0/L",
        "variables": "T0 initial tension per segment,L span",
        "units": "N/m",
        "conditions": "Symmetric taut two-segment small-deflection model",
        "example": "T0=10 nN,L=2 µm:k=.01 N/m",
        "significance": "Network prestress effect"
      },
      {
        "id": "aml2070-cell-rheology-f102",
        "chapterId": "aml2070-cell-rheology",
        "name": "Wide-channel wall shear",
        "tex": "\\tau_w\\approx6\\mu Q/(bh^2)",
        "variables": "μ viscosity,Q flow,b width,h gap",
        "units": "Pa",
        "conditions": "Wide parallel-plate steady Newtonian approximation",
        "example": "Example .6 Pa",
        "significance": "Mechanical stimulus scale"
      }
    ],
    "practice": [
      {
        "id": "aml2070-cell-rheology-q101",
        "chapterId": "aml2070-cell-rheology",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 7,
        "minutes": 12,
        "question": "Derive small transverse restoring stiffness of two taut segments meeting at a node.",
        "hint": "Small angle sinθ≈y/L.",
        "answer": "Each contributes vertical force −T0 y/L; sum gives −2T0 y/L and k≈2T0/L."
      },
      {
        "id": "aml2070-cell-rheology-q102",
        "chapterId": "aml2070-cell-rheology",
        "type": "Proof",
        "difficulty": "Advanced",
        "marks": 7,
        "minutes": 12,
        "question": "Derive the density-squared scaling for the ideal bending-dominated strut network.",
        "hint": "Use beam stiffness and representative stress/strain.",
        "answer": "k∼E_s r⁴/L³, E_eff∼(kδ/L²)/(δ/L)=E_s(r/L)^4; relative density∼(r/L)², giving square dependence."
      }
    ]
  },
  {
    "id": "aml2070-epithelium",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "Pressure, line tension and mechanical inference"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "In a two-dimensional cell tiling, a convenient pressure-like quantity is minus the derivative of energy with respect to cell area while holding the other independent model coordinates fixed: p_2D=−K_A(A−A0). It has units N/m (energy per sheet area), not bulk pressure in Pa. An edge energy Λℓ contributes a line-tension-like force scale Λ in N, because energy per length is a force. Do not confuse a 2D model coefficient with a membrane stress resultant or a measured 3D surface tension."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "At a single ideal vertex with three straight interfaces carrying positive constant edge tensions T1,T2,T3, neglect area-pressure contributions at the vertex and let unit tangents point outward along the three edges. Equilibrium requires T1 t1+T2 t2+T3 t3=0. If tensions are equal, dot the condition t1+t2+t3=0 with itself or use geometry: |t1+t2|²=|t3|²=1, hence 2+2cosθ12=1 and θ12=120°. Cyclic permutation gives the same pairwise angles. Unequal tensions give a force triangle instead of equal angles."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "This is a simple force-inference principle, not a general guarantee that every epithelial junction has 120° angles. Pressures, curvature, anisotropy, external tractions and non-equilibrium dynamics alter the geometry. A measured shape alone may not identify all tensions because multiplying all forces by the same constant can leave a static force-balance geometry unchanged. Independent force calibration is needed to recover the absolute scale."
      },
      {
        "kind": "text",
        "type": "Exam insight",
        "value": "If an energy coefficient has unexpected units, derive its units from its term in U before comparing it with material moduli. In a polygon model pressure-like area derivative and edge-tension derivative have different physical dimensions."
      }
    ],
    "sections": [
      [
        0,
        "Pressure, line tension and mechanical inference"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-epithelium-f101",
        "chapterId": "aml2070-epithelium",
        "name": "2D pressure-like derivative",
        "tex": "p_{2D}=-\\partial U/\\partial A=-K_A(A-A_0)",
        "variables": "Area penalty coefficient K_A,A,A0",
        "units": "N/m",
        "conditions": "Area penalty only",
        "example": "A>A0 gives negative p_2D with stated sign",
        "significance": "Area tendency"
      },
      {
        "id": "aml2070-epithelium-f102",
        "chapterId": "aml2070-epithelium",
        "name": "Junction equilibrium",
        "tex": "\\sum_{i=1}^3T_i\\mathbf t_i=0",
        "variables": "T_i edge tensions,t_i outward tangents",
        "units": "N",
        "conditions": "Three straight edge forces; other forces neglected",
        "example": "Equal T: pairwise 120°",
        "significance": "Force triangle"
      }
    ],
    "practice": [
      {
        "id": "aml2070-epithelium-q101",
        "chapterId": "aml2070-epithelium",
        "type": "Proof",
        "difficulty": "Advanced",
        "marks": 7,
        "minutes": 12,
        "question": "Show equal edge tensions in a force-only three-edge vertex give 120° angles.",
        "hint": "Use t1+t2=−t3 and unit norms.",
        "answer": "1=|t1+t2|²=2+2cosθ12, so cosθ12=−.5; cyclic pairs yield 120°."
      },
      {
        "id": "aml2070-epithelium-q102",
        "chapterId": "aml2070-epithelium",
        "type": "Conceptual",
        "difficulty": "Advanced",
        "marks": 5,
        "minutes": 8,
        "question": "Why may geometry determine relative but not absolute tensions?",
        "hint": "Consider scaling force balance.",
        "answer": "Multiplying every term in homogeneous equilibrium by the same factor preserves zero balance; an independent calibrated force is needed."
      }
    ]
  },
  {
    "id": "aml2070-soft-constitutive",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "Principal stretches and invariants"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For an orientation-preserving F, its polar decomposition can be expressed as F=RU=VR, where R is a proper orthogonal rotation and U,V are positive-definite stretch tensors. Since C=FᵀF=U², the eigenvalues of C are squares of the principal stretches λ_i. Hence I1=λ1²+λ2²+λ3², I2=λ1²λ2²+λ2²λ3²+λ3²λ1² and I3=λ1²λ2²λ3²=J². Isotropic elastic energies can use invariant combinations; anisotropic energies require structural directions or structural tensors as well."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A useful supplementary incompressible Mooney–Rivlin law is W=C1(I1−3)+C2(I2−3). For homogeneous uniaxial stretch λ, λ2=λ3=λ^−1/2, so I1=λ²+2λ⁻¹ and I2=λ⁻²+2λ. Differentiate the reduced energy to obtain nominal stress:"
      },
      {
        "kind": "math",
        "value": "P_{11}=2C_1(\\lambda-\\lambda^{-2})+2C_2(1-\\lambda^{-3})"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "At λ=1 stress vanishes. The slope there is 6(C1+C2), corresponding to small-strain shear modulus 2(C1+C2) for an incompressible isotropic solid. With C2=0 and C1=μ/2 the neo-Hookean response is recovered. This model illustrates how two energy contributions can produce similar small-strain slopes but different finite-strain curves. Do not claim that it is necessarily the instructor's assigned constitutive model."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Stability, compressibility and parameter fitting"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For a scalar elastic relation P(λ)=dW/dλ, a positive tangent dP/dλ indicates local convexity of the reduced scalar energy. This is useful in a homogeneous one-parameter deformation; it does not by itself prove full three-dimensional material stability or ellipticity. Multiaxial perturbations may reveal other modes. A fitted constitutive law must be checked over the deformation range for which it will be used."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A compressible energy often separates distortional and volumetric terms. As a simple illustrative volumetric penalty W_vol=K(J−1)²/2, K has units Pa and penalizes volume change. This is not the same as setting J=1 exactly: finite K permits volume change. If K is much larger than shear modulus, numerical displacement-based methods may become poorly conditioned or exhibit volumetric locking; a pressure-based mixed formulation is one possible remedy. This is supplementary computational context."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Parameter fitting should distinguish a law's domain and data. In uniaxial incompressible neo-Hookean response, P_i=μ g(λ_i) where g=λ−λ⁻². For a zero-offset least-squares fit, μ=Σg_iP_i/Σg_i². This analytic estimate is possible because μ enters linearly, although the stress law is nonlinear in stretch. In a two-parameter Mooney–Rivlin fit, the two basis functions can become nearly proportional close to λ=1, making separate coefficients poorly determined. Large enough deformation range and independent modes improve identifiability."
      }
    ],
    "sections": [
      [
        0,
        "Principal stretches and invariants"
      ],
      [
        5,
        "Stability, compressibility and parameter fitting"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-soft-constitutive-f101",
        "chapterId": "aml2070-soft-constitutive",
        "name": "Mooney–Rivlin nominal stress",
        "tex": "P_{11}=2C_1(\\lambda-\\lambda^{-2})+2C_2(1-\\lambda^{-3})",
        "variables": "C1,C2 energy coefficients,λ stretch",
        "units": "Pa",
        "conditions": "Incompressible homogeneous uniaxial, free lateral faces",
        "example": "C2=0,C1=μ/2 gives neo-Hookean",
        "significance": "Two-invariant response"
      },
      {
        "id": "aml2070-soft-constitutive-f102",
        "chapterId": "aml2070-soft-constitutive",
        "name": "Volumetric penalty",
        "tex": "W_{\\rm vol}=\\tfrac12 K(J-1)^2",
        "variables": "K volumetric penalty,J volume ratio",
        "units": "Pa",
        "conditions": "Illustrative compressible energy",
        "example": "J=1 gives zero",
        "significance": "Volume-change resistance"
      }
    ],
    "practice": [
      {
        "id": "aml2070-soft-constitutive-q101",
        "chapterId": "aml2070-soft-constitutive",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 14,
        "question": "Derive Mooney–Rivlin nominal uniaxial stress and small-strain slope.",
        "hint": "Use incompressible lateral stretches.",
        "answer": "I1=λ²+2λ⁻¹,I2=λ⁻²+2λ. Differentiate W to obtain 2C1(λ−λ⁻²)+2C2(1−λ⁻³). At λ=1 derivative=6(C1+C2)."
      },
      {
        "id": "aml2070-soft-constitutive-q102",
        "chapterId": "aml2070-soft-constitutive",
        "type": "Conceptual",
        "difficulty": "Advanced",
        "marks": 5,
        "minutes": 8,
        "question": "Why might near-zero-strain data fail to identify C1 and C2 separately?",
        "hint": "Compare first-order slopes.",
        "answer": "Both terms have leading slope 6ε times their coefficients, so data chiefly determine C1+C2, not independent values."
      }
    ]
  },
  {
    "id": "aml2070-heart-tissue",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "Thick-wall equilibrium: why pressure does not specify local stress"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "As an additional mathematical idealization, consider a thick, spherical, isotropic, linearly elastic shell with inner radius a and outer radius b under spherically symmetric pressures p_i and p_o. Radial displacement u(r) gives ε_rr=du/dr and ε_θθ=ε_φφ=u/r. For homogeneous isotropic elasticity and no body force, radial equilibrium reduces to u''+2u'/r−2u/r²=0. Seeking u=r^n yields n(n−1)+2n−2=(n+2)(n−1)=0. Thus u=C r+D/r²."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Substitution into linear elasticity yields the stress form σ_rr=A−B/r³ and σ_θθ=σ_φφ=A+B/(2r³), where A and B are constants. Verify equilibrium directly: derivative of σ_rr is 3B/r⁴ and 2(σ_rr−σ_θθ)/r=−3B/r⁴, so they cancel. The boundary conditions determine the constants:"
      },
      {
        "kind": "math",
        "value": "B=\\frac{p_i-p_o}{a^{-3}-b^{-3}},\\qquad\nA=-p_i+B/a^3"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "This model predicts nonuniform radial and tangential stresses even for perfect spherical geometry. It assumes linear isotropic elasticity, a static reference geometry and spherical symmetry; real myocardium is anisotropic, active and undergoes finite deformation. The purpose is to show why thin-wall formulas are only a limiting geometry approximation."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "a=20 mm,b=30 mm,p_i=10 kPa,p_o=0. Then B≈113684 kPa·mm³ when radii are expressed in mm and pressures in kPa. A=4.2105 kPa. At the inner wall σ_rr=−10 kPa and σ_θθ=4.2105+7.1053=11.3158 kPa. At the outer wall σ_rr=0 and σ_θθ=6.3158 kPa. These are synthetic shell stresses, not patient data."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A passive ventricular constitutive fit may use fiber, sheet and coupling invariants. Add active tension separately, or use an active-strain model with a specified multiplicative decomposition; these two choices need not give the same stresses. A local model should satisfy frame invariance and appropriate material symmetry, whereas the pressure–volume relation is a system-level observable affected by shape and activation. Comparing both local strains and chamber loads gives stronger constraints than a single pressure–volume curve."
      }
    ],
    "sections": [
      [
        0,
        "Thick-wall equilibrium: why pressure does not specify local stress"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-heart-tissue-f101",
        "chapterId": "aml2070-heart-tissue",
        "name": "Thick spherical radial stress",
        "tex": "\\sigma_{rr}=A-B/r^3,\\quad\\sigma_{\\theta\\theta}=A+B/(2r^3)",
        "variables": "A stress constant,B stress×length³,r radial position",
        "units": "Pa",
        "conditions": "Homogeneous isotropic linear thick spherical shell, pressure boundary conditions",
        "example": "Derivative verifies radial equilibrium",
        "significance": "Nonuniform wall stresses"
      }
    ],
    "practice": [
      {
        "id": "aml2070-heart-tissue-q101",
        "chapterId": "aml2070-heart-tissue",
        "type": "Proof",
        "difficulty": "Advanced",
        "marks": 7,
        "minutes": 12,
        "question": "Verify thick-shell stress satisfies spherical radial equilibrium.",
        "hint": "Differentiate σrr and subtract hoop stress.",
        "answer": "dσrr/dr=3B/r⁴; 2(σrr−σθθ)/r=−3B/r⁴; sum zero."
      }
    ]
  },
  {
    "id": "aml2070-brain-tissue",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "Distinguishing shear relaxation and fluid redistribution"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A small-strain shear law can be treated as an SLS with relaxation modulus G(t)=G∞+G1 exp(−t/τ). If a sinusoidal shear strain γ=γa cosωt is imposed, the derivation in Chapter 3 applies with E replaced by G. Storage G' and loss G'' describe the in-phase and quadrature response. The energy dissipated per unit volume per cycle is πG''γa². When amplitude is large, nonlinear response can generate higher harmonics and the linear complex modulus alone may be inadequate."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A nearly incompressible viscoelastic law does not automatically represent fluid exchange. In a poroelastic idealization, total stress has a skeleton term and fluid pressure term, with relative flux driven by pressure gradient. A homogeneous shear with no volume change may excite different fluid mechanisms from a confined compression test. A length-dependent apparent time scale can therefore be informative, but the distinction also depends on boundary drainage and material heterogeneity."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Consider two synthetic models of a single relaxation dataset. Model A has one exponential relaxation time. Model B has two relaxation times with positive amplitudes. The second may fit measured points better but has additional parameters. Without early and late observations, one coefficient and time constant may be poorly identifiable. Evaluate held-out times or independent loading modes rather than choosing the more complex fit only because training residual decreases."
      },
      {
        "kind": "text",
        "type": "Exam insight",
        "value": "A statement such as \"brain tissue is viscoelastic\" does not choose a constitutive equation. State deformation measure, loading regime, material symmetry, time dependence, region, boundary conditions and measured observable. The cited studies establish that these distinctions matter; the educational SLS and Ogden examples are not a full reconstruction of their research model."
      }
    ],
    "sections": [
      [
        0,
        "Distinguishing shear relaxation and fluid redistribution"
      ]
    ],
    "formulas": [],
    "practice": [
      {
        "id": "aml2070-brain-tissue-q101",
        "chapterId": "aml2070-brain-tissue",
        "type": "Conceptual",
        "difficulty": "Advanced",
        "marks": 5,
        "minutes": 8,
        "question": "How could specimen-size and drainage experiments help distinguish intrinsic relaxation from poroelasticity?",
        "hint": "Compare L²/D with local time constants.",
        "answer": "Diffusion-like time scales with size and drainage, whereas a local viscoelastic time need not. Test multiple sizes and modes; coupled mechanisms are possible."
      }
    ]
  }
];
