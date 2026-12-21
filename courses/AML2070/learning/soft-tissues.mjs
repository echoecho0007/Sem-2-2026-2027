// Original academic tutoring chapters; instructor-specific model review pending.
export const softTissueChapters=[
  {
    "id": "aml2070-epithelium",
    "title": "Epithelial tissue mechanics",
    "source": "Fletcher et al., Vertex Models of Epithelial Morphogenesis (2014), https://pmc.ncbi.nlm.nih.gov/articles/PMC4052277/ ; Linear viscoelastic properties of the vertex model, https://pmc.ncbi.nlm.nih.gov/articles/PMC9159552/ ; Ethier & Simmons §2.4 for adhesion. Specific instructor models unverified.",
    "status": "substantial-draft-review-pending",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "From a cell to a sheet"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Epithelia are sheets or layers of closely connected cells separating biological compartments. An epithelial monolayer has an apical side facing a lumen or the exterior, a basal side connected to supporting matrix, and lateral surfaces adjoining neighboring cells. Tight junctions contribute barrier function; adherens junctions help transmit actomyosin forces between neighbors. An epithelial sheet is not simply a thin rubber sheet: cells generate active tension, rearrange and change their preferred geometry."
      },
      {
        "kind": "text",
        "type": "Learning objectives",
        "value": "Distinguish bulk and sheet stress, derive a plane-stress sheet law, calculate polygonal cell forces from energy, and interpret passive relaxation versus active remodeling."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The choice of resolution determines the model. A continuum description averages over many cells; a vertex model explicitly represents apical cell polygons. Continuum models are convenient for averaged stress and strain; cell-resolved models can represent neighbor exchange. Neither automatically captures individual molecular dynamics."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Stress resultant and lateral constraints"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Integrating in-plane Cauchy stress through thickness h defines the membrane resultant N_ij. If stress is nearly uniform, N_ij=hσ_ij, with units N/m. A tensile force F applied uniformly along an edge of width w gives N=F/w. The corresponding bulk stress is F/(wh). If the sheet thickness is uncertain, report the directly inferred resultant rather than a falsely precise bulk stress."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Assume an isotropic passive small-strain sheet and plane stress, σzz=0. The 3D elastic equations reduce to εxx=(σxx−νσyy)/E, εyy=(σyy−νσxx)/E. Solve these simultaneous equations for σxx and σyy, then multiply by h:"
      },
      {
        "kind": "math",
        "value": "N_{xx}=\\frac{Eh}{1-\\nu^2}(\\varepsilon_{xx}+\\nu\\varepsilon_{yy}),\\quad N_{yy}=\\frac{Eh}{1-\\nu^2}(\\varepsilon_{yy}+\\nu\\varepsilon_{xx})"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For free lateral edges Nyy=0, giving εyy=−νεxx and Nxx=Ehεxx. If lateral contraction is prevented, εyy=0 and Nxx=Ehεxx/(1−ν²). The increase in apparent stiffness is a boundary effect, not necessarily a change in material. For a quasi-static sheet, div_s N+f_s=0, where f_s is substrate traction per sheet area. With inertia include areal density times acceleration."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "E=5 kPa, h=10 µm, w=1 mm and axial strain .02 give Nxx=.001 N/m and F=1 µN for free sides. For ν=.4 and constrained lateral strain, F=1/(1−.16) µN≈1.19 µN. Parameters are synthetic."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Vertex model and force derivation"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Approximate each cell's apical surface by a simple counterclockwise polygon with vertices r_i=(x_i,y_i). Its area A and perimeter P depend only on vertex geometry:"
      },
      {
        "kind": "math",
        "value": "A=\\frac12\\sum_i(x_iy_{i+1}-x_{i+1}y_i),\\qquad P=\\sum_i\\|\\mathbf r_{i+1}-\\mathbf r_i\\|"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A useful phenomenological energy is a sum of preferred-area and preferred-perimeter penalties. It represents a model of geometry and net junctional mechanics rather than a molecular law. Other variants use explicit edge tensions and perimeter contractility; avoid counting shared edges twice."
      },
      {
        "kind": "math",
        "value": "U=\\sum_c\\left[\\frac{K_{A,c}}2(A_c-A_{0,c})^2+\\frac{K_{P,c}}2(P_c-P_{0,c})^2\\right]"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "With U in J, K_A has units J/m⁴ and K_P J/m²; these are not the area modulus used for the cell membrane in Chapter 2. The force on a vertex is the negative gradient. To derive it, identify terms involving that vertex and differentiate:"
      },
      {
        "kind": "math",
        "value": "\\nabla_i A=\\tfrac12(y_{i+1}-y_{i-1},x_{i-1}-x_{i+1}),\\quad\\nabla_iP=\\frac{\\mathbf r_i-\\mathbf r_{i-1}}{\\|\\mathbf r_i-\\mathbf r_{i-1}\\|}+\\frac{\\mathbf r_i-\\mathbf r_{i+1}}{\\|\\mathbf r_i-\\mathbf r_{i+1}\\|}"
      },
      {
        "kind": "math",
        "value": "\\mathbf F_i=-\\sum_{c\\ni i}[K_{A,c}(A_c-A_{0,c})\\nabla_i A_c+K_{P,c}(P_c-P_{0,c})\\nabla_iP_c]"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "When A>A₀, increasing area raises the penalty, so force opposes that increase. At a shared vertex the incident cell forces sum; individual cell forces need not vanish at equilibrium. For a square of side a, A=a² and P=4a. Its scalar energy derivative under uniform dilation is 2K_Aa(a²−A₀)+4K_P(4a−P₀). If a=10 µm, A₀=100 µm² and P₀=36 µm, the area term vanishes but the perimeter penalty drives contraction. Preferred geometries can compete."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Dynamics, stability and active tension"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Cell-scale inertia is often neglected. For passive vertex dynamics, ζ_i ṙ_i=−∇_iU, with positive drag ζ_i in N·s/m. Differentiate the energy along a trajectory:"
      },
      {
        "kind": "math",
        "value": "\\frac{dU}{dt}=\\sum_i\\nabla_iU\\cdot\\dot{\\mathbf r}_i=-\\sum_i\\zeta_i\\|\\dot{\\mathbf r}_i\\|^2\\le0"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "This proof requires time-independent U and no external work. It demonstrates dissipation, not uniqueness of equilibrium. Nonconvex energies may have multiple stationary points and neutral rigid translations. Near a scalar stable equilibrium x*, U≈U*+k(x−x*)²/2. The equation ζẋ=−k(x−x*) gives exponential decay with time ζ/k. Active forces and changing preferred geometries add power terms and can break the passive monotonicity result."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Cell rearrangements also change topology: when a shared edge disappears, neighboring relations may change. A fixed-topology energy minimization does not itself implement those events. In experiments one may measure force while stretching a monolayer, image cell shapes, or estimate substrate traction from substrate deformation with a mechanical model. Recoil velocity after local stress release reflects both force and drag; it alone is not an absolute tension measurement."
      },
      {
        "kind": "text",
        "type": "Checkpoint",
        "value": "Two tissues return to their starting shape after loading. Must the cycle dissipate zero energy? No. A recoverable viscoelastic material can still dissipate energy. Permanent change can also arise from active remodeling, not simply passive plasticity."
      },
      {
        "kind": "text",
        "type": "Exploration specification",
        "value": "Draw apical and basal sheet faces, lateral junctions, stress resultant arrows, and a labelled polygon. Vary target area and perimeter in the square energy model; plot each penalty, total energy and driving force. Compare passive relaxation for different ζ/k. These are supporting model examples, not verified lecturer prescriptions."
      }
    ],
    "sections": [
      [
        0,
        "From a cell to a sheet"
      ],
      [
        4,
        "Stress resultant and lateral constraints"
      ],
      [
        10,
        "Vertex model and force derivation"
      ],
      [
        19,
        "Dynamics, stability and active tension"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-epithelium-f1",
        "chapterId": "aml2070-epithelium",
        "name": "Sheet stress resultant",
        "tex": "N_{ij}=\\int_{-h/2}^{h/2}\\sigma_{ij}dz\\approx h\\sigma_{ij}",
        "variables": "h thickness, σ stress",
        "units": "N/m",
        "conditions": "Uniform through-thickness stress for approximation",
        "example": "5 kPa×10 µm=.05 N/m",
        "significance": "Force per edge length"
      },
      {
        "id": "aml2070-epithelium-f2",
        "chapterId": "aml2070-epithelium",
        "name": "Plane-stress law",
        "tex": "N_{xx}=Eh(\\varepsilon_{xx}+\\nu\\varepsilon_{yy})/(1-\\nu^2)",
        "variables": "E,ν,h material and geometry",
        "units": "N/m",
        "conditions": "Isotropic small strain, plane stress",
        "example": "Free sides: Ehεxx",
        "significance": "Boundary restraint effect"
      },
      {
        "id": "aml2070-epithelium-f3",
        "chapterId": "aml2070-epithelium",
        "name": "Polygon area",
        "tex": "A=\\tfrac12\\sum_i(x_iy_{i+1}-x_{i+1}y_i)",
        "variables": "CCW ordered vertices",
        "units": "m²",
        "conditions": "Simple polygon",
        "example": "Square a: a²",
        "significance": "Cell geometry"
      },
      {
        "id": "aml2070-epithelium-f4",
        "chapterId": "aml2070-epithelium",
        "name": "Vertex energy",
        "tex": "U=\\sum_c[\\tfrac12K_A(A-A_0)^2+\\tfrac12K_P(P-P_0)^2]",
        "variables": "K_A, K_P energy coefficients",
        "units": "J",
        "conditions": "Chosen passive polygon model",
        "example": "Both penalties vanish at targets",
        "significance": "Preferred area and perimeter"
      },
      {
        "id": "aml2070-epithelium-f5",
        "chapterId": "aml2070-epithelium",
        "name": "Vertex force",
        "tex": "\\mathbf F_i=-\\nabla_iU",
        "variables": "r_i position, U energy",
        "units": "N",
        "conditions": "Conservative part of force",
        "example": "Stationary point: F_i=0",
        "significance": "Energy gradient"
      },
      {
        "id": "aml2070-epithelium-f6",
        "chapterId": "aml2070-epithelium",
        "name": "Dissipation",
        "tex": "\\dot U=-\\sum_i\\zeta_i\\|\\dot{\\mathbf r}_i\\|^2",
        "variables": "ζ positive drag",
        "units": "W",
        "conditions": "Passive time-independent energy, fixed boundaries",
        "example": "Zero velocity gives zero dissipation",
        "significance": "Energy decreases"
      }
    ],
    "practice": [
      {
        "id": "aml2070-epithelium-q1",
        "chapterId": "aml2070-epithelium",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 13,
        "question": "Derive free and constrained lateral sheet response.",
        "hint": "Set Nyy=0 or εyy=0.",
        "answer": "Free: εyy=−νεxx and Nxx=Ehεxx; constrained: Ehεxx/(1−ν²). Ratio 1/(1−ν²)."
      },
      {
        "id": "aml2070-epithelium-q2",
        "chapterId": "aml2070-epithelium",
        "type": "Proof",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 12,
        "question": "Prove passive overdamped dynamics decreases energy; does it prove a unique equilibrium?",
        "hint": "Use chain rule.",
        "answer": "dU/dt=Σ∇U·ṙ=−Σζ|ṙ|²≤0. Nonconvexity and constraints allow multiple equilibria."
      },
      {
        "id": "aml2070-epithelium-q3",
        "chapterId": "aml2070-epithelium",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 7,
        "minutes": 12,
        "question": "For a square derive the stationarity equation for uniform size.",
        "hint": "A=a² and P=4a.",
        "answer": "2K_Aa(a²−A₀)+4K_P(4a−P₀)=0. Check second derivative for a strict local minimum in this scalar coordinate."
      },
      {
        "id": "aml2070-epithelium-q4",
        "chapterId": "aml2070-epithelium",
        "type": "Conceptual",
        "difficulty": "Intermediate",
        "marks": 5,
        "minutes": 8,
        "question": "Two epithelial sheets have identical recoil speeds but different drag. Are junction forces necessarily equal?",
        "hint": "Force/drag ratio.",
        "answer": "No; the same speed can follow from different forces and drags. Geometry and other tensions also matter."
      }
    ],
    "shortNotes": "Epithelia are active connected sheets. N≈hσ; free and constrained edges differ. Polygon geometry defines energy and vertex force. Passive gradient flow dissipates energy; active and topological changes require additional rules.",
    "visualPlan": "Sheet cross-section, free versus constrained strip, polygon energy and relaxation explorer specifications."
  },
  {
    "id": "aml2070-soft-constitutive",
    "title": "Nonlinear and time-dependent tissue mechanics",
    "source": "Ethier & Simmons §§9.8–9.10 for tissue and rheology context; original standard continuum-mechanics derivations. Specific finite-strain laws are supporting model choices.",
    "status": "substantial-draft-review-pending",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "Why a finite-strain model is needed"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Collagen fibers may progressively straighten under loading; elastin provides recoil in some tissues; water can redistribute through a deformable network. Biological tissues can be nonlinear, anisotropic, active, rate dependent or nearly incompressible. These are independent properties. Incompressible does not mean rigid: a body can deform while preserving volume. A nonlinear elastic material need not dissipate energy."
      },
      {
        "kind": "text",
        "type": "Learning objectives",
        "value": "Derive objective strain and stress transformations, obtain incompressible neo-Hookean uniaxial and shear laws, introduce fiber invariants, and explain ramp-hold and hereditary response."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Deformation and objectivity"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A motion x=χ(X,t) maps material reference coordinates X to current coordinates x. F=∂x/∂X maps material line elements: dx=F dX. Its determinant J is the local volume ratio. Mass conservation for a material element gives ρJ=ρ₀. J>0 is required for a locally orientation-preserving deformation; incompressibility means J=1."
      },
      {
        "kind": "math",
        "value": "\\mathbf C=\\mathbf F^T\\mathbf F,\\quad \\mathbf B=\\mathbf F\\mathbf F^T,\\quad \\mathbf E_G=\\tfrac12(\\mathbf C-\\mathbf I)"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Derive Green strain from dx·dx−dX·dX=dX·(C−I)dX. Under superposed rigid motion x*=Qx+c, where Q is orthogonal, F*=QF, C*=FᵀQᵀQF=C. Hence E_G is unchanged. This establishes objective reference strain. With F=I+H, E_G=(H+Hᵀ+HᵀH)/2; dropping the quadratic term gives the infinitesimal strain. At a large rigid rotation the neglected term is essential."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For incompressible stretch λ=1.2, F=diag(λ,λ⁻¹/²,λ⁻¹/²), J=1 and C=diag(1.44,.8333,.8333). Green axial strain=.22, engineering strain=.20. They coincide only to first order."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Stress transformation and power"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Cauchy stress σ is defined on current area. First Piola stress P maps a reference area normal to force per reference area. Nanson's relation n da=J F⁻ᵀ N dA follows from transforming two tangent vectors and their cross product. Equate the same physical force in both configurations: σn da=P N dA, so"
      },
      {
        "kind": "math",
        "value": "\\mathbf P=J\\boldsymbol\\sigma\\mathbf F^{-T},\\qquad\\mathbf S=\\mathbf F^{-1}\\mathbf P,\\qquad \\boldsymbol\\sigma=J^{-1}\\mathbf F\\mathbf S\\mathbf F^T"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Second Piola stress S is symmetric in classical angular-momentum balance, while P need not be. Since P=FS, P:Ḟ=S:(FᵀḞ)=S:Ė_G, as a symmetric S removes the skew contribution. This is work conjugacy. Mixing arbitrary stress and strain measures in an energy integral is incorrect. For a homogeneous incompressible uniaxial test current area A=A₀/λ, so true axial stress σ=λ times nominal stress P11."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Hyperelasticity: derive from energy"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Let W be stored energy per reference volume (Pa). A hyperelastic constitutive law derives P from ∂W/∂F. For incompressibility use a multiplier p enforcing J=1. For the isotropic neo-Hookean W=μ(I₁−3)/2, I₁=tr C=F:F. Its derivative is μF, and ∂J/∂F=J F⁻ᵀ. Therefore at J=1:"
      },
      {
        "kind": "math",
        "value": "\\mathbf P=\\mu\\mathbf F-p\\mathbf F^{-T},\\qquad \\boldsymbol\\sigma=-p\\mathbf I+\\mu\\mathbf B"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Under homogeneous uniaxial stretch λ with free lateral surfaces, B=diag(λ²,λ⁻¹,λ⁻¹). Lateral traction zero requires p=μλ⁻¹. Substitute and divide by λ for nominal stress."
      },
      {
        "kind": "math",
        "value": "\\sigma_{11}=\\mu(\\lambda^2-\\lambda^{-1}),\\qquad P_{11}=\\mu(\\lambda-\\lambda^{-2})"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "At λ=1 both stresses vanish. For λ=1+ε, expand λ⁻²≈1−2ε and obtain P≈3με; hence the infinitesimal Young modulus is 3μ. The tangent dP/dλ=μ(1+2λ⁻³) is positive for μ>0. An independent derivation differentiates reduced W(λ)=μ(λ²+2λ⁻¹−3)/2."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "μ=8 kPa and λ=1.3 give P=8(1.3−1/1.69)=5.67 kPa; σ=λP=7.37 kPa. Comparing nominal stress to a true-stress curve would create a systematic apparent model error."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "In simple shear x=X+γY, y=Y, z=Z, F12=γ and J=1. B11=1+γ², B12=γ, B22=1. Therefore σ12=μγ and σ11−σ22=μγ². Finite shear produces normal stress differences even in an isotropic model."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Fiber anisotropy"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Introduce reference unit fiber vector a₀ and invariant I₄=a₀·C a₀=|Fa₀|². A simple tensile-only fiber contribution is W_f=k_f⟨I₄−1⟩_+²/2, where ⟨z⟩_+=max(z,0). For I₄>1, ∂I₄/∂F=2Fa₀⊗a₀, giving P_f=2k_f(I₄−1)Fa₀⊗a₀. In compression that contribution is zero in this model."
      },
      {
        "kind": "math",
        "value": "\\boldsymbol\\sigma_f=\\frac{2k_f}{J}\\langle I_4-1\\rangle_+(\\mathbf F\\mathbf a_0)\\otimes(\\mathbf F\\mathbf a_0)"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Under incompressible uniaxial stretch at fiber angle θ to the loading direction, I₄=λ²cos²θ+λ⁻¹sin²θ. At λ=1.2, axial fibers have I₄=1.44; transverse fibers have I₄=.8333; 45° fibers have I₄≈1.137. The latter two do not respond identically even with the same material coefficient. Real tissues may have distributed orientations and more complex interactions. One uniaxial curve cannot reliably identify all anisotropic coefficients."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "History, ramps and fluid transport"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For small strains in a linear time-invariant viscoelastic material initially at rest, σ(t)=∫₀ᵗ E(t−s)ε̇(s) ds. Consider a Maxwell arm with relaxation time τ and strain ramp ε=rt to t₁. The ODE q̇+q/τ=E₁r gives q(t)=ηr(1−exp(−t/τ)). During a hold q(t)=q(t₁)exp(−(t−t₁)/τ). Thus the peak differs from the ideal instantaneous step."
      },
      {
        "kind": "math",
        "value": "q(t_1)=E_1\\varepsilon_1\\frac{\\tau}{t_1}(1-e^{-t_1/\\tau})"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For t₁/τ→0, the normalized factor approaches 1; for large ratios it approaches τ/t₁. In finite strain the small-strain hereditary law does not automatically preserve objectivity. Internal-variable formulations and suitable stress measures are needed. Poroelasticity can also create delayed response through fluid redistribution; characteristic diffusion-like consolidation time scales as L²/D. Varying sample size can help distinguish this mechanism from local viscoelasticity."
      },
      {
        "kind": "text",
        "type": "Examination insight",
        "value": "Specify reference configuration, stress/strain measures, material symmetry, boundary conditions, volume constraint and time dependence. Check zero load, small-strain limits and units."
      },
      {
        "kind": "text",
        "type": "Exploration specification",
        "value": "Draw material line vectors before and after deformation and rigid rotation. Compare nominal and true neo-Hookean stresses, fiber angle effects and finite ramp relaxation. Label model parameters synthetic."
      }
    ],
    "sections": [
      [
        0,
        "Why a finite-strain model is needed"
      ],
      [
        3,
        "Deformation and objectivity"
      ],
      [
        8,
        "Stress transformation and power"
      ],
      [
        12,
        "Hyperelasticity: derive from energy"
      ],
      [
        20,
        "Fiber anisotropy"
      ],
      [
        24,
        "History, ramps and fluid transport"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-soft-constitutive-f1",
        "chapterId": "aml2070-soft-constitutive",
        "name": "Deformation gradient",
        "tex": "\\mathbf F=\\partial\\mathbf x/\\partial\\mathbf X,\\quad J=\\det\\mathbf F",
        "variables": "x,X configurations",
        "units": "dimensionless",
        "conditions": "Smooth orientation-preserving mapping",
        "example": "diag(λ,λ⁻½,λ⁻½): J=1",
        "significance": "Line and volume mapping"
      },
      {
        "id": "aml2070-soft-constitutive-f2",
        "chapterId": "aml2070-soft-constitutive",
        "name": "Green strain",
        "tex": "\\mathbf E_G=(\\mathbf F^T\\mathbf F-\\mathbf I)/2",
        "variables": "F deformation gradient",
        "units": "dimensionless",
        "conditions": "Finite reference strain",
        "example": "Pure rotation: E_G=0",
        "significance": "Objective strain"
      },
      {
        "id": "aml2070-soft-constitutive-f3",
        "chapterId": "aml2070-soft-constitutive",
        "name": "Piola transformation",
        "tex": "\\mathbf P=J\\boldsymbol\\sigma\\mathbf F^{-T}",
        "variables": "P nominal tensor, σ Cauchy, F,J",
        "units": "Pa",
        "conditions": "Continuum, J>0",
        "example": "Uniaxial J=1: P11=σ11/λ",
        "significance": "Area transformation"
      },
      {
        "id": "aml2070-soft-constitutive-f4",
        "chapterId": "aml2070-soft-constitutive",
        "name": "Neo-Hookean Cauchy stress",
        "tex": "\\boldsymbol\\sigma=-p\\mathbf I+\\mu\\mathbf B",
        "variables": "p pressure multiplier, μ shear modulus",
        "units": "Pa",
        "conditions": "Incompressible isotropic neo-Hookean",
        "example": "Simple shear: σ12=μγ",
        "significance": "Finite elastic response"
      },
      {
        "id": "aml2070-soft-constitutive-f5",
        "chapterId": "aml2070-soft-constitutive",
        "name": "Uniaxial nominal stress",
        "tex": "P_{11}=\\mu(\\lambda-\\lambda^{-2})",
        "variables": "λ stretch, μ shear modulus",
        "units": "Pa",
        "conditions": "Incompressible, traction-free lateral faces",
        "example": "μ=8 kPa,λ=1.3: 5.67 kPa",
        "significance": "Nonlinear nominal curve"
      },
      {
        "id": "aml2070-soft-constitutive-f6",
        "chapterId": "aml2070-soft-constitutive",
        "name": "Fiber invariant",
        "tex": "I_4=\\mathbf a_0\\cdot\\mathbf C\\mathbf a_0",
        "variables": "a₀ reference unit fiber direction",
        "units": "dimensionless",
        "conditions": "Affine fiber stretch",
        "example": "Axial λ=1.2: I₄=1.44",
        "significance": "Anisotropy"
      },
      {
        "id": "aml2070-soft-constitutive-f7",
        "chapterId": "aml2070-soft-constitutive",
        "name": "Ramp peak",
        "tex": "q(t_1)=E_1\\varepsilon_1(\\tau/t_1)(1-e^{-t_1/\\tau})",
        "variables": "E₁,ε₁,τ,t₁ ramp parameters",
        "units": "Pa",
        "conditions": "Linear Maxwell arm, zero initial stress",
        "example": "t₁=τ: peak=.632E₁ε₁",
        "significance": "Rise-time dependence"
      }
    ],
    "practice": [
      {
        "id": "aml2070-soft-constitutive-q1",
        "chapterId": "aml2070-soft-constitutive",
        "type": "Proof",
        "difficulty": "Advanced",
        "marks": 7,
        "minutes": 12,
        "question": "Prove objectivity of Green strain under superposed rigid motion.",
        "hint": "F*=QF.",
        "answer": "C*=FᵀQᵀQF=C; translation disappears on differentiation."
      },
      {
        "id": "aml2070-soft-constitutive-q2",
        "chapterId": "aml2070-soft-constitutive",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 10,
        "minutes": 18,
        "question": "Derive traction-free uniaxial neo-Hookean response.",
        "hint": "Use J=1 and solve p.",
        "answer": "F=diag(λ,λ⁻½,λ⁻½); σ22=0→p=μλ⁻¹. σ11=μ(λ²−λ⁻¹), P11=σ11/λ."
      },
      {
        "id": "aml2070-soft-constitutive-q3",
        "chapterId": "aml2070-soft-constitutive",
        "type": "Numerical",
        "difficulty": "Advanced",
        "marks": 7,
        "minutes": 10,
        "question": "λ=1.25, μ=6 kPa. Find nominal, true and nominal tangent stresses/modulus.",
        "hint": "Differentiate P.",
        "answer": "P=3.66 kPa, σ=4.575 kPa, tangent=6(1+2/1.25³)=12.144 kPa."
      },
      {
        "id": "aml2070-soft-constitutive-q4",
        "chapterId": "aml2070-soft-constitutive",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 15,
        "question": "Show that incompressible neo-Hookean simple shear generates a normal stress difference.",
        "hint": "Compute B=FFᵀ.",
        "answer": "B11=1+γ²,B22=1,B12=γ; σ11−σ22=μγ², σ12=μγ. Pressure cancels."
      },
      {
        "id": "aml2070-soft-constitutive-q5",
        "chapterId": "aml2070-soft-constitutive",
        "type": "Data interpretation",
        "difficulty": "Advanced",
        "marks": 6,
        "minutes": 10,
        "question": "Compare normalized peak Maxwell-arm stress for equal final strains with t₁=.1τ and 10τ.",
        "hint": "Use (1−e^−x)/x.",
        "answer": ".9516 and .1000 respectively. Slow ramp allows relaxation during loading."
      }
    ],
    "shortNotes": "F,J,C,B and Green strain; P=JσF⁻ᵀ; energy conjugacy. Neo-Hookean free uniaxial P=μ(λ−λ⁻²), σ=λP; E≈3μ. Fiber I₄ depends on direction. Ramp duration and fluid redistribution influence response.",
    "visualPlan": "Finite kinematics, true/nominal stress graph, fiber orientation and ramp-hold explorer specifications."
  },
  {
    "id": "aml2070-heart-tissue",
    "title": "Myocardial tissue mechanics",
    "source": "Ethier & Simmons §4.2 and ch. 9 for heart context; Holzapfel & Ogden (2009), https://pubmed.ncbi.nlm.nih.gov/19657007/ for structural anisotropy. Constitutive examples are original educational simplifications, not the full published law.",
    "status": "substantial-draft-review-pending",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "Mechanical architecture of the heart"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The myocardium is the muscular wall that changes ventricular shape and volume during a heartbeat. Cardiomyocytes are organized with direction-dependent architecture; fiber and sheet directions matter for stiffness and contraction. The extracellular matrix contributes passive resistance. A complete model separates passive material response, active force generation, chamber geometry and fluid pressure. The pressure inside a chamber is not itself the myocardial stress."
      },
      {
        "kind": "text",
        "type": "Learning objectives",
        "value": "Explain passive and active stress, derive thin-wall pressure–tension equilibrium, understand fiber anisotropy and work in the pressure–volume loop, identify model limitations."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Geometry and wall equilibrium"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Consider an ideal spherical chamber with inner radius r, thin wall h≪r and uniform internal gauge pressure p relative to outside. Cut through the equator. Pressure on the projected circular area produces outward force pπr². Uniform circumferential wall stress σ acting across an annular wall area approximately 2πrh supplies the resisting force. Balance gives:"
      },
      {
        "kind": "math",
        "value": "p\\pi r^2=2\\pi rh\\,\\sigma\\quad\\Rightarrow\\quad\\sigma=\\frac{pr}{2h}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A cylindrical chamber gives hoop stress pr/h, because a longitudinal cut of length L exposes projected pressure area 2rL and two walls of area hL. Axial stress in a closed thin cylinder is pr/(2h). The difference is geometric: a sphere carries pressure through two curved directions. Both idealizations ignore detailed wall thickness, nonuniform fiber stresses, shape and residual stress."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "A synthetic spherical chamber p=12 kPa, r=25 mm, h=2 mm gives wall stress 75 kPa. If thickness increases to 4 mm at same radius and pressure, ideal stress halves to 37.5 kPa. The second case is less thin; interpret the model as a trend, not a quantitative ventricular predictor."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For a thick spherical shell a single uniform stress is insufficient. Radial equilibrium in spherical coordinates is dσ_rr/dr+2(σ_rr−σ_θθ)/r=0 for spherical symmetry and equal tangential stresses. Boundary values are σ_rr(inner)=−p_in and σ_rr(outer)=−p_out. A constitutive relation and deformation field are needed to recover the distribution. A ventricular wall is not truly spherical or isotropic."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Passive anisotropic constitutive response"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The myocardial architecture motivates reference directions f₀ (fiber), s₀ (sheet) and n₀ (sheet normal). For C=FᵀF define I4f=f₀·Cf₀, I4s=s₀·Cs₀ and I8fs=f₀·Cs₀. These describe fiber stretch, sheet stretch and fiber–sheet coupling. In a passive energy model W may depend on I₁, I4f, I4s and I8fs. It then distinguishes orientations while remaining objective. The 2009 Holzapfel–Ogden framework is a detailed example; the simplified demonstration below is not its full constitutive equation."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For teaching, combine incompressible neo-Hookean matrix W_m=μ(I₁−3)/2 and a tensile fiber penalty W_f=k_f⟨I4f−1⟩_+²/2. The Cauchy stress is:"
      },
      {
        "kind": "math",
        "value": "\\boldsymbol\\sigma_{\\rm passive}=-p_c\\mathbf I+\\mu\\mathbf B+2k_f\\langle I_{4f}-1\\rangle_+(\\mathbf F\\mathbf f_0)\\otimes(\\mathbf F\\mathbf f_0)"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The multiplier p_c is set by boundary conditions, not automatically chamber pressure. The formula predicts increasing stiffness as the fiber direction stretches, but does not independently model sheet shear, fiber dispersion or all myocardial nonlinear behavior."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "λ=1.1 along the fiber, μ=2 kPa, k_f=10 kPa. With free lateral faces and J=1, matrix axial stress=μ(λ²−λ⁻¹)=.602 kPa; fiber axial contribution=2k_f(λ²−1)λ²=5.082 kPa. Total≈5.68 kPa. The coefficients are synthetic and not physiological estimates."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Active stress and chamber mechanics"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A simple active-stress decomposition is σ=σ_passive+T_a f⊗f, with current unit direction f=Ff₀/|Ff₀|. T_a represents active tension per current area and may depend on activation, fiber length and shortening rate. This extra term can do work using chemical energy, so passive energy dissipation assumptions cannot be applied to the whole active system. Alternative active-strain formulations split F into active and elastic factors; they are not identical to adding an active stress."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "At the chamber level pressure–volume changes reflect filling, contraction, ejection and relaxation. During idealized isovolumic phases volume is approximately constant while pressure changes. During ejection the chamber volume falls at elevated pressure. The work delivered to the blood over a cycle is −∮p dV with chamber volume V and the physiological cycle orientation; the magnitude is the area enclosed by the loop. This is hydraulic work, not the total metabolic energy consumed."
      },
      {
        "kind": "math",
        "value": "W_{\\rm out}=-\\oint p\\,dV,\\qquad {\\cal P}_{\\rm mean}=f_{\\rm beat}W_{\\rm out}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "A rectangular synthetic pressure–volume cycle has pressure difference 10 kPa and volume difference 60 mL. Work magnitude=10⁴×60×10⁻⁶=.60 J per cycle. At one cycle per second, mean hydraulic power=.60 W. Real loops are not rectangles."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Distinguish constitutive law (local stress versus deformation and activation) from pump performance (pressure and volume). Different combinations of geometry, passive stiffness and activation can produce similar pressure–volume curves. Identifying material coefficients requires independent strain and load information, often multiaxial data."
      },
      {
        "kind": "text",
        "type": "Exploration specification",
        "value": "Show a free-body diagram of a pressurized spherical shell; vary r/h at fixed pressure. Show fiber direction and a synthetic passive stress curve with activation overlay; illustrate a pressure–volume loop and its work area. No clinical predictions."
      }
    ],
    "sections": [
      [
        0,
        "Mechanical architecture of the heart"
      ],
      [
        3,
        "Geometry and wall equilibrium"
      ],
      [
        9,
        "Passive anisotropic constitutive response"
      ],
      [
        15,
        "Active stress and chamber mechanics"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-heart-tissue-f1",
        "chapterId": "aml2070-heart-tissue",
        "name": "Thin spherical shell",
        "tex": "\\sigma=pr/(2h)",
        "variables": "p gauge pressure,r radius,h wall thickness",
        "units": "Pa",
        "conditions": "Thin spherical wall, uniform stress",
        "example": "12 kPa,25/2 mm: 75 kPa",
        "significance": "Pressure load on chamber wall"
      },
      {
        "id": "aml2070-heart-tissue-f2",
        "chapterId": "aml2070-heart-tissue",
        "name": "Thin cylinder hoop",
        "tex": "\\sigma_\\theta=pr/h",
        "variables": "p,r,h",
        "units": "Pa",
        "conditions": "Thin cylindrical wall",
        "example": "Same p,r,h: twice spherical result",
        "significance": "Curvature matters"
      },
      {
        "id": "aml2070-heart-tissue-f3",
        "chapterId": "aml2070-heart-tissue",
        "name": "Fiber stretch invariant",
        "tex": "I_{4f}=\\mathbf f_0\\cdot\\mathbf C\\mathbf f_0",
        "variables": "f₀ unit fiber",
        "units": "dimensionless",
        "conditions": "Affine deformation",
        "example": "λ_f=1.1: I4f=1.21",
        "significance": "Structural anisotropy"
      },
      {
        "id": "aml2070-heart-tissue-f4",
        "chapterId": "aml2070-heart-tissue",
        "name": "Active stress",
        "tex": "\\boldsymbol\\sigma_{\\rm act}=T_a\\mathbf f\\otimes\\mathbf f",
        "variables": "T_a active stress, f current unit fiber",
        "units": "Pa",
        "conditions": "Simplified active stress model",
        "example": "T_a=0 passive limit",
        "significance": "Chemical-to-mechanical work"
      },
      {
        "id": "aml2070-heart-tissue-f5",
        "chapterId": "aml2070-heart-tissue",
        "name": "Stroke work",
        "tex": "W_{\\rm out}=-\\oint p\\,dV",
        "variables": "p chamber gauge pressure,V volume",
        "units": "J",
        "conditions": "Closed cycle, consistent orientation",
        "example": "10 kPa×60 mL=.60 J",
        "significance": "Hydraulic work per beat"
      }
    ],
    "practice": [
      {
        "id": "aml2070-heart-tissue-q1",
        "chapterId": "aml2070-heart-tissue",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 12,
        "question": "Derive thin-sphere stress and contrast cylinder hoop stress.",
        "hint": "Projected pressure area and resisting wall area.",
        "answer": "Sphere: pπr²=σ2πrh; cylinder: p2rL=σ2hL. Hence pr/(2h) versus pr/h."
      },
      {
        "id": "aml2070-heart-tissue-q2",
        "chapterId": "aml2070-heart-tissue",
        "type": "Numerical",
        "difficulty": "Intermediate",
        "marks": 5,
        "minutes": 8,
        "question": "For a spherical model p=8 kPa, r=20 mm and h=1.5 mm, estimate stress. What happens when r doubles?",
        "hint": "Use thin-shell relation.",
        "answer": "σ=53.33 kPa; doubles to 106.67 kPa at fixed p,h. Not a validated ventricular calculation."
      },
      {
        "id": "aml2070-heart-tissue-q3",
        "chapterId": "aml2070-heart-tissue",
        "type": "Conceptual",
        "difficulty": "Advanced",
        "marks": 6,
        "minutes": 10,
        "question": "Can two ventricles with equal pressure and volume have unequal fiber stress? Explain.",
        "hint": "Compare geometry and material.",
        "answer": "Yes; wall thickness, shape, fiber orientation, residual stress and activation can differ. Pressure is only a boundary load."
      },
      {
        "id": "aml2070-heart-tissue-q4",
        "chapterId": "aml2070-heart-tissue",
        "type": "Numerical",
        "difficulty": "Intermediate",
        "marks": 5,
        "minutes": 8,
        "question": "A rectangular PV loop has pressure span 7 kPa, volume span 50 mL and rate 1.2 Hz. Find ideal work and power.",
        "hint": "Convert mL to m³.",
        "answer": "Work=.35 J; power=.42 W. Rectangular-loop approximation."
      }
    ],
    "shortNotes": "Myocardium is passive and active, with fiber/sheet anisotropy. Thin sphere σ=pr/(2h) versus cylinder pr/h; real thick walls require local equilibrium. Active stress adds energy-dependent force. PV loop area is hydraulic work, not metabolic energy.",
    "visualPlan": "Original chamber free-body, fiber sheet orientation, passive-active curves and pressure–volume plot specifications."
  },
  {
    "id": "aml2070-brain-tissue",
    "title": "Brain and nervous tissue mechanics",
    "source": "Budday et al., Mechanical characterization of human brain tissue, https://pubmed.ncbi.nlm.nih.gov/27989920/ ; Fifty Shades of Brain, https://link.springer.com/article/10.1007/s11831-019-09352-w ; poro-viscoelastic testing https://www.frontiersin.org/journals/mechanical-engineering/articles/10.3389/fmech.2021.708350/full . Original pedagogical shear and relaxation models, not clinical tools.",
    "status": "substantial-draft-review-pending",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "Why brain mechanics is different"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Brain tissue contains water-rich cellular and extracellular structures. Gray and white matter differ in organization; white matter has oriented axonal pathways. Mechanical measurements depend on anatomical region, loading direction and test conditions. Brain tissue can exhibit nonlinear and time-dependent behavior and tension–compression asymmetry. An ideal elastic solid is a useful first mathematical model but not a comprehensive description."
      },
      {
        "kind": "text",
        "type": "Learning objectives",
        "value": "Distinguish shear and volumetric response, derive isotropic small-strain moduli relations, fit a relaxation model, understand test limitations and the difference between material and specimen behavior."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Nearly incompressible does not mean shear-stiff"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For an isotropic linear elastic solid, σ=2G ε+λ_L tr(ε)I, where λ_L is a Lamé parameter (not stretch). Separate ε into deviatoric part e=ε−tr(ε)I/3 and volumetric strain ε_v=tr(ε). Then σ=2G e+K ε_v I with bulk modulus K=λ_L+2G/3. A small simple shear has εxy=γ/2 and σxy=Gγ."
      },
      {
        "kind": "math",
        "value": "\\boldsymbol\\sigma=2G\\mathbf e+K\\varepsilon_v\\mathbf I,\\qquad G=\\frac E{2(1+\\nu)},\\quad K=\\frac E{3(1-2\\nu)}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Derive these modulus relations from uniaxial stress s with lateral stresses zero. The strains are s/E, −νs/E, −νs/E. Their trace is s(1−2ν)/E; the mean stress is s/3. Since mean stress=Kε_v, K=E/[3(1−2ν)]. Subtract a lateral stress from axial: s=2G(εxx−εyy)=2G(1+ν)s/E, giving G=E/[2(1+ν)]. As ν→.5 at finite E, K becomes very large but G→E/3 remains finite. Thus the tissue may be volume-resistant and shear-compliant."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "Synthetic E=3 kPa, ν=.49 gives G≈1.007 kPa and K=50 kPa. The bulk modulus is almost 50 times G. Under ideal small shear γ=.05, τ≈50.3 Pa. Do not use these illustrative values as measured human brain data."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Shear testing and rate dependence"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A simple shear test applies lateral displacement u to a specimen of thickness h with ideal uniform shear γ=u/h. If force F acts over area A, τ=F/A. The slope τ/γ gives a secant shear modulus, whereas dτ/dγ gives a tangent modulus. Real test conditions may have nonuniform shear, interface slip, geometry changes and preparation effects. A reported apparent modulus needs loading mode and reference state."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Use a small-strain SLS in shear: τ(t)=γ₀[G∞+G₁exp(−t/τ_r)] following an ideal strain step. The initial modulus is G∞+G₁; the final is G∞. Given measured stresses s₀ and s∞, fit G∞=s∞/γ₀ and G₁=(s₀−s∞)/γ₀. At an intermediate t, r=(s(t)−s∞)/(s₀−s∞)=exp(−t/τ_r), hence τ_r=−t/ln r when 0<r<1."
      },
      {
        "kind": "math",
        "value": "\\tau_r=-\\frac{t}{\\ln[(s(t)-s_\\infty)/(s_0-s_\\infty)]},\\quad\\eta=G_1\\tau_r"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "At γ₀=.04, synthetic stress drops from 80 Pa to 20 Pa and is 20+60/e Pa at 3 s. G∞=.5 kPa, G₁=1.5 kPa, τ_r=3 s and η=4.5 kPa·s. A finite loading ramp or uncertain equilibrium stress would bias this fit. More data should be used for a serious parameter estimate."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Stress relaxation may reflect intrinsic viscoelasticity, fluid movement or both. A local viscoelastic time does not directly scale with sample dimension; a diffusion-like fluid transport time often scales as L²/D. Testing two sizes and different drainage conditions may help distinguish the mechanisms. The two effects can be coupled; neither an exponential fit nor a size trend alone proves a particular tissue microstructure."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Nonlinear tension–compression asymmetry and validation"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The one-term Ogden family describes isotropic energy through principal stretches; as a supplementary illustration, use the incompressible form W=2μ/α²(λ₁^α+λ₂^α+λ₃^α−3), α≠0. The factor convention is chosen so μ is the infinitesimal shear modulus. With λ₁=λ, λ₂=λ₃=λ⁻¹/², reduced W gives:"
      },
      {
        "kind": "math",
        "value": "P_{11}=\\frac{2\\mu}{\\alpha}(\\lambda^{\\alpha-1}-\\lambda^{-\\alpha/2-1})"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Derive by differentiating W(λ). When α=2 the nominal neo-Hookean result μ(λ−λ⁻²) is recovered. Near λ=1 the derivative is 3μ independent of α; finite response changes with α. Do not assume one-term isotropic Ogden fully captures directional and time-dependent brain behavior. The cited research examines more complex multiaxial responses and models."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Identification requires independent tests in tension, compression and shear, preferably across rates and regions. A model fit to compression may fail in shear. Boundary conditions, sample preparation and measurement uncertainty can influence fitted parameters. Computational predictions are conditional on geometry and constitutive validation; classroom models cannot diagnose individuals or establish clinical thresholds."
      },
      {
        "kind": "text",
        "type": "Checkpoint",
        "value": "A nearly incompressible tissue is easy to distort in shear. Is that contradictory? No. Shear changes shape but can preserve volume. G controls shape change; K controls volume change."
      },
      {
        "kind": "text",
        "type": "Exploration specification",
        "value": "Show two equal-volume blocks before and after simple shear. Plot shear relaxation curves with varied G∞,G₁,τ_r; compare Ogden curves for different α while retaining the same initial slope. Label all data synthetic; no injury or diagnostic simulation."
      }
    ],
    "sections": [
      [
        0,
        "Why brain mechanics is different"
      ],
      [
        3,
        "Nearly incompressible does not mean shear-stiff"
      ],
      [
        8,
        "Shear testing and rate dependence"
      ],
      [
        14,
        "Nonlinear tension–compression asymmetry and validation"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-brain-tissue-f1",
        "chapterId": "aml2070-brain-tissue",
        "name": "Shear modulus",
        "tex": "G=E/[2(1+\\nu)]",
        "variables": "E Young modulus,ν Poisson ratio",
        "units": "Pa",
        "conditions": "Isotropic infinitesimal elasticity",
        "example": "E=3 kPa,ν=.49: G≈1.007 kPa",
        "significance": "Shape resistance"
      },
      {
        "id": "aml2070-brain-tissue-f2",
        "chapterId": "aml2070-brain-tissue",
        "name": "Bulk modulus",
        "tex": "K=E/[3(1-2\\nu)]",
        "variables": "E,ν",
        "units": "Pa",
        "conditions": "Isotropic infinitesimal elasticity,ν<.5",
        "example": "E=3 kPa,ν=.49: K=50 kPa",
        "significance": "Volume resistance"
      },
      {
        "id": "aml2070-brain-tissue-f3",
        "chapterId": "aml2070-brain-tissue",
        "name": "Simple shear",
        "tex": "\\gamma=u/h,\\quad\\tau=F/A",
        "variables": "u displacement,h thickness,F shear force,A area",
        "units": "dimensionless; Pa",
        "conditions": "Uniform simple shear approximation",
        "example": "u=.1 mm,h=2 mm: γ=.05",
        "significance": "Measured shear response"
      },
      {
        "id": "aml2070-brain-tissue-f4",
        "chapterId": "aml2070-brain-tissue",
        "name": "Shear relaxation",
        "tex": "\\tau(t)=\\gamma_0(G_\\infty+G_1e^{-t/\\tau_r})",
        "variables": "G∞,G₁ shear moduli,τ_r time",
        "units": "Pa",
        "conditions": "Linear SLS and step shear",
        "example": "γ₀=.04,G∞=.5 kPa: final20 Pa",
        "significance": "Rate-dependent response"
      },
      {
        "id": "aml2070-brain-tissue-f5",
        "chapterId": "aml2070-brain-tissue",
        "name": "Ogden nominal stretch",
        "tex": "P_{11}=\\frac{2\\mu}{\\alpha}(\\lambda^{\\alpha-1}-\\lambda^{-\\alpha/2-1})",
        "variables": "μ shear modulus,α exponent,λ stretch",
        "units": "Pa",
        "conditions": "Chosen incompressible isotropic one-term energy,free sides",
        "example": "α=2 recovers neo-Hookean",
        "significance": "Finite nonlinearity"
      }
    ],
    "practice": [
      {
        "id": "aml2070-brain-tissue-q1",
        "chapterId": "aml2070-brain-tissue",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 12,
        "question": "Derive K and G from isotropic uniaxial stress and strain.",
        "hint": "Use mean stress and stress difference.",
        "answer": "K=(s/3)/(s(1−2ν)/E)=E/[3(1−2ν)]; G=s/[2(εxx−εyy)]=E/[2(1+ν)]."
      },
      {
        "id": "aml2070-brain-tissue-q2",
        "chapterId": "aml2070-brain-tissue",
        "type": "Numerical",
        "difficulty": "Intermediate",
        "marks": 6,
        "minutes": 10,
        "question": "At E=6 kPa,ν=.495, calculate G,K and K/G.",
        "hint": "Use isotropic relations.",
        "answer": "G≈2.007 kPa, K=200 kPa, K/G≈99.67. Values synthetic."
      },
      {
        "id": "aml2070-brain-tissue-q3",
        "chapterId": "aml2070-brain-tissue",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 12,
        "question": "Derive the Ogden nominal law and show α=2 is neo-Hookean.",
        "hint": "Substitute λ,λ⁻½,λ⁻½ in W and differentiate.",
        "answer": "W=2μ(λ^α+2λ^−α/2−3)/α². Derivative=2μ(λ^(α−1)−λ^(−α/2−1))/α; α=2 gives μ(λ−λ⁻²)."
      },
      {
        "id": "aml2070-brain-tissue-q4",
        "chapterId": "aml2070-brain-tissue",
        "type": "Data interpretation",
        "difficulty": "Advanced",
        "marks": 6,
        "minutes": 10,
        "question": "Two geometrically similar specimens with L and 2L relax over times 2 and 8 s. Is local SLS necessarily the mechanism?",
        "hint": "Compare length scaling.",
        "answer": "No; times scale as L², consistent with a diffusion-like mechanism. Need boundary/drainage and material controls to infer cause."
      }
    ],
    "shortNotes": "Brain tissue response varies by region, loading direction and rate. Nearly incompressible means large K relative to G, not rigid. Step shear estimates relaxation parameters conditionally; finite models must be validated across loading modes.",
    "visualPlan": "Equal-volume shear diagram, relaxation and finite-strain curve explorer specifications."
  }
];
