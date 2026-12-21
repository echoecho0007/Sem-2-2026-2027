// Original academic content; no UI dependencies.
export const muscleChapters=[
  {
    "id": "aml2070-muscle",
    "title": "Muscle physiology and muscle–tendon mechanics",
    "source": "Ethier & Simmons §§8.1–8.3; Uchida & Delp chs. 4–5 (companion chapter listings: https://learn.holomotion.tech/lectures/x/Lectures.htm). Original illustrative models.",
    "status": "substantial-draft-review-pending",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "From molecular motors to whole-muscle force"
      },
      {
        "kind": "text",
        "type": "Learning objectives",
        "value": "Explain sliding filaments, activation, force–length and force–velocity, derive pennation and series tendon equilibrium, and distinguish muscle force from joint torque."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A skeletal muscle is composed of bundles of muscle fibers. Inside a fiber, repeating sarcomeres contain actin and myosin filaments. Cycling cross-bridges convert chemical energy from ATP into force and relative filament sliding. Electrical excitation initiates calcium-dependent activation. When a muscle shortens, the filaments slide; the filaments themselves need not become shorter. This microstructure motivates a model that depends on activation, length, velocity and the passive material response."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Isometric means approximately fixed length of the specified object. An isometric muscle–tendon unit can still have shortening fibers and an elongating tendon. Concentric and eccentric describe shortening and lengthening of an activated muscle. Isotonic denotes a constant-force idealization. These distinctions are important because joint angle, total muscle length and fiber length are not identical."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Force–length and activation"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Active force is reduced when sarcomeres are too short or too long for favorable filament overlap. Passive tension generally increases as elastic structures extend. Define fiber length l normalized by optimal length l_opt, activation a between zero and one, and reference active force F0. An illustrative isometric relation is:"
      },
      {
        "kind": "math",
        "value": "F_f=F_0[a f_l(\\ell)+f_p(\\ell)],\\quad \\ell=l_f/l_{\\rm opt}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For teaching one may choose f_l=exp[-((ℓ−1)/w)²] and f_p=k max(ℓ−1,0)². The active curve peaks at ℓ=1. The passive curve contributes even at zero activation for ℓ>1. Neither function is asserted to be a universal measured muscle curve."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "F0=600 N, a=.5, w=.4, k=2, ℓ=1.2. Active factor exp(−.25)=.7788 and passive factor=.08. Force=600(.3894+.08)=281.6 N. At ℓ=1, force=300 N. Increasing passive force does not imply increasing active force."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Activation can be represented by a first-order state equation for constant excitation u, da/dt=(u−a)/τ_a. Separation or an integrating factor yields a(t)=u+[a(0)−u]exp(−t/τ_a). A step from zero to one reaches 63.2% at τ_a. Real muscle activation/deactivation can have different rates and nonlinear dynamics."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Force–velocity and mechanical power"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Let v_s be positive fiber shortening speed. Hill's ideal concentric force–velocity relation is:"
      },
      {
        "kind": "math",
        "value": "(F+A)(v_s+B)=(F_{\\rm iso}+A)B"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A is a force scale and B a speed scale. Rearranging yields F=(F_iso+A)B/(v_s+B)−A. At zero speed, F=F_iso; at zero force, v_max=BF_iso/A. Differentiation gives a negative force slope for positive parameters. This is an empirical shortening law; it should not be extrapolated to lengthening without an explicit eccentric model."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Mechanical shortening power is P=Fv_s. Both endpoints have zero mechanical power: isometric motion has zero shortening speed, and zero load has zero force. Isometric muscle can nevertheless consume metabolic energy. Differentiate P:"
      },
      {
        "kind": "math",
        "value": "\\frac{dP}{dv_s}=\\frac{(F_{\\rm iso}+A)B^2}{(v_s+B)^2}-A"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The derivative is strictly decreasing. Setting it to zero yields:"
      },
      {
        "kind": "math",
        "value": "v_*=B\\left[\\sqrt{\\frac{F_{\\rm iso}+A}{A}}-1\\right]"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "F_iso=400 N, A=100 N, B=.2 m/s. v_max=.8 m/s; F(.2)=150 N; power=30 W. v*=.2472 m/s and F(v*)≈123.6 N, so P_max≈30.56 W. These are synthetic parameters and an analytical model, not individualized physical advice."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Architecture and compliant tendon"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For a collection of parallel fibers of uniform length l, the fiber volume V≈A_f l. Thus physiological cross-sectional area PCSA≈V/l. At a given specific tension, force scales with PCSA. For equal volume shorter fibers can allow greater parallel force capacity; longer fibers accommodate a larger absolute excursion for the same normalized shortening. In a pennate arrangement, force projected along tendon direction is F_t=F_f cosα. Comparing only cosα is misleading, since pennation can permit a different PCSA."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "An ideal muscle–tendon length constraint is l_MT=l_t+l_f cosα. A tendon above slack length l_s can be approximated by F_t=k_t max(l_t−l_s,0). Quasi-static equilibrium requires F_t=F_f cosα. For prescribed total length and activation, solve both equations together; the tendon and fiber lengths are not independently prescribed."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "α=0, l_MT=.30 m, tendon slack .20 m, passive fiber reference .08 m, k_f=4000 N/m, k_t=8000 N/m. Both are taut. Total extension=.02 m. Common force equals .02/(1/4000+1/8000)=53.33 N. Fiber length=.09333 m, tendon length=.20667 m. If activation adds fiber force, solve a new equilibrium rather than adding the active force directly to the tendon output."
      },
      {
        "kind": "text",
        "type": "Checkpoint",
        "value": "Why can a muscle generate force while the joint remains stationary? It can balance external or antagonist moments, and internal activation need not require net joint movement. Mechanical power at the fixed joint is zero, but biochemical energy use is not."
      },
      {
        "kind": "text",
        "type": "Exploration specification",
        "value": "Plot separate active and passive force–length curves, Hill force and power versus shortening speed, and projected pennation force. Illustrate tendon and fiber series equilibrium with adjustable synthetic stiffness. Show axes, units, model assumptions and limiting cases."
      }
    ],
    "sections": [
      [
        0,
        "From molecular motors to whole-muscle force"
      ],
      [
        4,
        "Force–length and activation"
      ],
      [
        10,
        "Force–velocity and mechanical power"
      ],
      [
        19,
        "Architecture and compliant tendon"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-muscle-f1",
        "chapterId": "aml2070-muscle",
        "name": "Normalized fiber length",
        "tex": "\\ell=l_f/l_{\\rm opt}",
        "variables": "Fiber and optimal lengths",
        "units": "dimensionless",
        "conditions": "Specified reference",
        "example": "ℓ=1.2 is 20% longer",
        "significance": "Operating length"
      },
      {
        "id": "aml2070-muscle-f2",
        "chapterId": "aml2070-muscle",
        "name": "Force–length",
        "tex": "F_f=F_0[a f_l(\\ell)+f_p(\\ell)]",
        "variables": "F0 reference force, a activation, f_l and f_p curves",
        "units": "N",
        "conditions": "Illustrative isometric model",
        "example": "a=0 leaves passive force",
        "significance": "Active/passive distinction"
      },
      {
        "id": "aml2070-muscle-f3",
        "chapterId": "aml2070-muscle",
        "name": "Hill law",
        "tex": "(F+A)(v_s+B)=(F_{\\rm iso}+A)B",
        "variables": "F,A forces; v_s,B speeds",
        "units": "N m/s",
        "conditions": "Concentric branch, fixed activation and length",
        "example": "v=0 gives F_iso",
        "significance": "Shortening force"
      },
      {
        "id": "aml2070-muscle-f4",
        "chapterId": "aml2070-muscle",
        "name": "Peak power speed",
        "tex": "v_*=B(\\sqrt{(F_{\\rm iso}+A)/A}-1)",
        "variables": "Hill parameters",
        "units": "m/s",
        "conditions": "Positive parameters",
        "example": "400,100,.2: .247 m/s",
        "significance": "Interior power maximum"
      },
      {
        "id": "aml2070-muscle-f5",
        "chapterId": "aml2070-muscle",
        "name": "Pennation",
        "tex": "F_t=F_f\\cos\\alpha",
        "variables": "α fiber angle to tendon",
        "units": "N",
        "conditions": "Quasi-static ideal projection",
        "example": "200 N,30°:173.2 N",
        "significance": "Force transmission"
      }
    ],
    "practice": [
      {
        "id": "aml2070-muscle-q1",
        "chapterId": "aml2070-muscle",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 14,
        "question": "Derive maximum power speed for the Hill shortening relation.",
        "hint": "Differentiate Fv.",
        "answer": "P'=(F_iso+A)B²/(v+B)²−A; root v*=B(√((F_iso+A)/A)−1), P''<0."
      },
      {
        "id": "aml2070-muscle-q2",
        "chapterId": "aml2070-muscle",
        "type": "Numerical",
        "difficulty": "Intermediate",
        "marks": 5,
        "minutes": 8,
        "question": "F_iso=300 N,A=75 N,B=.15 m/s. Find zero-load speed and force at .15 m/s.",
        "hint": "Rearrange Hill law.",
        "answer": "v_max=.6 m/s, F=112.5 N."
      },
      {
        "id": "aml2070-muscle-q3",
        "chapterId": "aml2070-muscle",
        "type": "Modeling",
        "difficulty": "Advanced",
        "marks": 7,
        "minutes": 12,
        "question": "Series fiber and tendon stiffnesses 3000 and 6000 N/m; total extension .015 m. Find common force and extensions.",
        "hint": "Add compliances.",
        "answer": "F=30 N; extensions .01 and .005 m."
      },
      {
        "id": "aml2070-muscle-q4",
        "chapterId": "aml2070-muscle",
        "type": "Conceptual",
        "difficulty": "Advanced",
        "marks": 5,
        "minutes": 8,
        "question": "Why does a smaller pennation projection not necessarily imply lower muscle force at equal muscle volume?",
        "hint": "Consider PCSA.",
        "answer": "Shorter parallel fiber paths can increase PCSA and force capacity enough to outweigh projection loss."
      }
    ],
    "shortNotes": "Muscle activation and sarcomere overlap determine active force. Passive force and velocity must be modeled separately. Hill shortening power has an interior maximum. PCSA, pennation and tendon compliance affect transmission.",
    "visualPlan": "Sarcomere overlap, active/passive curves, Hill force and power, pennate/parallel geometry, tendon equilibrium."
  },
  {
    "id": "aml2070-skeletal",
    "title": "Bone, tendon, ligament and cartilage mechanics",
    "source": "Ethier & Simmons ch. 9, especially §§9.2–9.10. Original beam and cartilage derivations.",
    "status": "substantial-draft-review-pending",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "Hierarchical skeletal materials"
      },
      {
        "kind": "text",
        "type": "Learning objectives",
        "value": "Explain structure–property relationships, derive beam and fracture-mechanics expressions, distinguish nonlinear elastic and viscoelastic tension, and derive a simple cartilage consolidation equation."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Bone is a mineralized composite containing organic collagen and water. Dense cortical regions and porous trabecular regions differ structurally and mechanically. Tendons transfer muscle force to bones, ligaments connect bones and constrain relative motion, and articular cartilage distributes compressive loads at joints. Different compositions and fiber architectures produce different constitutive responses. Apparent modulus of trabecular bone is measured using total specimen area, whereas tissue-level modulus concerns the material forming its load-bearing struts."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A useful cellular-solid scaling model is E*/E_s=C(ρ*/ρ_s)^n. This is a fitted structural law, not a universal law for bone. If n=2, halving relative density reduces apparent stiffness by a factor of four. The exponent depends on load path, geometry and deformation mode."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Bending and cross-section"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "In an elementary homogeneous slender beam, plane sections remain plane and axial strain at distance y from the neutral axis is ε_x=−κy. Hooke's law gives σ_x=−Eκy. Integrating the moment of axial stresses gives a bending moment magnitude M=Eκ∫_A y²dA. Define I=∫ y²dA."
      },
      {
        "kind": "math",
        "value": "M=EI\\kappa,\\qquad \\sigma_x=-My/I,\\qquad I_{\\rm annulus}=\\frac{\\pi}{4}(R_o^4-R_i^4)"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The annular expression follows by subtracting the second moments of two concentric circular disks. Material far from the neutral axis contributes strongly to bending stiffness, because the integrand contains y². Thus structure and material properties are separate contributors to load capacity."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "A synthetic annular beam with outer radius 10 mm, inner radius 6 mm and M=8 N m has I=6836 mm⁴. Extreme-fiber stress magnitude=8000×10/6836=11.70 MPa. Units work because N/mm²=MPa. An axial force adds N/A to bending stress under linear superposition. Real bone is heterogeneous and anisotropic, and cannot be assessed clinically using this simple beam."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Fracture, fatigue and adaptation"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A simple mode-I linear-elastic crack model gives K_I=Yσ√(πa), where a is a characteristic crack length and Y a dimensionless geometry factor. K has units Pa√m, not Pa. At fixed geometry and stress, quadrupling a doubles K. A toughness-based fracture criterion requires the appropriate linear-elastic regime and material/test conditions. Bone's hierarchical structure and biological adaptation complicate that approximation."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Repeated loading can alter mechanical integrity even below the monotonic failure load; fatigue depends on the history and loading regime. Living bone also adapts through cellular processes responding to its mechanical environment. A structural law describes mechanical consequences, whereas an adaptation law requires biological state variables and evidence. Do not infer a universal adaptation response from beam stress alone."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Collagen-rich tissues: recruitment and time dependence"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Tendon and ligament tensile curves often stiffen as initially crimped or differently oriented collagen fibers are recruited. A simple scalar teaching law is:"
      },
      {
        "kind": "math",
        "value": "s=a(e^{b\\varepsilon}-1),\\qquad E_{\\rm tan}=ab e^{b\\varepsilon}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For positive a,b this stress–strain curve is convex. Its stored energy per reference volume is the integral from zero strain: W=a[(exp(bε)−1)/b−ε]. Loading and unloading follow the same path if this reversible model is the entire law. A nonlinear elastic curve alone does not explain hysteresis."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A quasi-linear viscoelastic model may use an instantaneous nonlinear response s_e(ε) and a normalized relaxation function g(t). For a smooth history from rest, integrate g(t−u)d[s_e(ε(u))]/du. For an ideal step the result reduces to s(t)=g(t)s_e(ε₀). The assumed separability between time and strain effects is a limitation."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "a=1 MPa,b=10,ε=.03 yields s=.350 MPa, tangent=13.50 MPa. If g(t)=.4+.6 exp(−t/5), stress after 5 s is .217 MPa. These are synthetic values."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Cartilage: a two-phase material"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Articular cartilage contains a solid matrix, interstitial fluid and charged proteoglycans. Fiber orientation and composition vary through its thickness. In compression fluid pressure can carry part of the transient total load. Redistribution of fluid and deformation of the matrix therefore interact. This differs from treating a sample as one homogeneous dashpot."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Consider a small-strain one-dimensional confined compression model. With tensile strain positive, total normal stress is σ=H_A ε−p. Quasi-static equilibrium implies σ_z=0, so p_z=H_A ε_z. Let relative volume flux be q=−k p_z, with constant hydraulic permeability k in m⁴/(N s). Incompressible mixture continuity is ε̇+q_z=0. Substitute the flux:"
      },
      {
        "kind": "math",
        "value": "\\partial_t\\varepsilon=H_A k\\,\\partial_{zz}\\varepsilon,\\qquad D=H_Ak"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "D has units m²/s. The characteristic time scales as L²/D; exact modal factors depend on drainage and boundary conditions. Doubling sample thickness increases that time scale fourfold. This is a testable contrast with a simple local relaxation time independent of specimen size."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "H_A=.5 MPa,k=2×10⁻¹⁵ m⁴/(N s), giving D=10⁻⁹ m²/s. For L=1 mm, L²/D=1000 s; for 2 mm it is 4000 s. This is a scaling estimate, not a full solution."
      },
      {
        "kind": "text",
        "type": "Exam insight",
        "value": "distinguish hydraulic permeability from intrinsic permeability, aggregate modulus from tensile modulus, and local material stress from measured force. Specify the drainage condition before interpreting a cartilage compression test."
      },
      {
        "kind": "text",
        "type": "Exploration specification",
        "value": "Draw cortical shell and porous core, beam section and neutral axis, collagen recruitment curve and an ideal confined compression chamber with drainage arrows. Plot consolidation scale versus thickness."
      }
    ],
    "sections": [
      [
        0,
        "Hierarchical skeletal materials"
      ],
      [
        4,
        "Bending and cross-section"
      ],
      [
        9,
        "Fracture, fatigue and adaptation"
      ],
      [
        12,
        "Collagen-rich tissues: recruitment and time dependence"
      ],
      [
        18,
        "Cartilage: a two-phase material"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-skeletal-f1",
        "chapterId": "aml2070-skeletal",
        "name": "Relative density",
        "tex": "E^*/E_s=C(\\rho^*/\\rho_s)^n",
        "variables": "Apparent/solid modulus and density, constants",
        "units": "dimensionless",
        "conditions": "Phenomenological architecture model",
        "example": "n=2, half density gives quarter modulus",
        "significance": "Porosity"
      },
      {
        "id": "aml2070-skeletal-f2",
        "chapterId": "aml2070-skeletal",
        "name": "Beam stress",
        "tex": "\\sigma_x=-My/I",
        "variables": "M moment,y position,I second moment",
        "units": "Pa",
        "conditions": "Slender linear homogeneous beam",
        "example": "8 N m example:11.7 MPa",
        "significance": "Bending load"
      },
      {
        "id": "aml2070-skeletal-f3",
        "chapterId": "aml2070-skeletal",
        "name": "Annulus I",
        "tex": "I=\\pi(R_o^4-R_i^4)/4",
        "variables": "Outer and inner radii",
        "units": "m⁴",
        "conditions": "Circular annulus",
        "example": "10/6 mm:6836 mm⁴",
        "significance": "Section geometry"
      },
      {
        "id": "aml2070-skeletal-f4",
        "chapterId": "aml2070-skeletal",
        "name": "Crack intensity",
        "tex": "K_I=Y\\sigma\\sqrt{\\pi a}",
        "variables": "Y geometry factor,a crack scale",
        "units": "Pa√m",
        "conditions": "Linear elastic mode-I model",
        "example": "a×4 gives K×2",
        "significance": "Fracture measure"
      },
      {
        "id": "aml2070-skeletal-f5",
        "chapterId": "aml2070-skeletal",
        "name": "Exponential tension",
        "tex": "s=a(e^{b\\varepsilon}-1)",
        "variables": "a stress scale,b dimensionless",
        "units": "Pa",
        "conditions": "Reversible scalar tensile model",
        "example": "a=1 MPa,b=10,ε=.03:s=.350 MPa",
        "significance": "Recruitment"
      },
      {
        "id": "aml2070-skeletal-f6",
        "chapterId": "aml2070-skeletal",
        "name": "Consolidation scale",
        "tex": "D=H_Ak,\\quad t_c\\sim L^2/D",
        "variables": "H_A modulus,k hydraulic permeability,L thickness",
        "units": "m²/s and s",
        "conditions": "Linear confined mixture",
        "example": "L doubles: time ×4",
        "significance": "Fluid redistribution"
      }
    ],
    "practice": [
      {
        "id": "aml2070-skeletal-q1",
        "chapterId": "aml2070-skeletal",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 12,
        "question": "Derive M=EIκ from plane-section strain.",
        "hint": "Integrate moment of stress.",
        "answer": "σ=−Eκy, moment magnitude Eκ∫y²dA=EIκ."
      },
      {
        "id": "aml2070-skeletal-q2",
        "chapterId": "aml2070-skeletal",
        "type": "Numerical",
        "difficulty": "Intermediate",
        "marks": 6,
        "minutes": 10,
        "question": "R_o=8 mm,R_i=4 mm,M=4 N m. Extreme-fiber stress?",
        "hint": "Use consistent mm units.",
        "answer": "I=3015.93 mm⁴, stress=4000×8/I=10.61 MPa."
      },
      {
        "id": "aml2070-skeletal-q3",
        "chapterId": "aml2070-skeletal",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 12,
        "question": "Derive the confined compression diffusion equation.",
        "hint": "Use σ_z=0 and Darcy flux.",
        "answer": "p_z=H_Aε_z, q=−kH_Aε_z, ε̇+q_z=0 gives ε̇=H_Akε_zz."
      },
      {
        "id": "aml2070-skeletal-q4",
        "chapterId": "aml2070-skeletal",
        "type": "Conceptual",
        "difficulty": "Advanced",
        "marks": 5,
        "minutes": 8,
        "question": "Why cannot a reversible nonlinear elastic law predict hysteresis?",
        "hint": "Compare work on closed cycle.",
        "answer": "Single-valued reversible stress retraces the loading path; closed work is zero. Add history-dependent mechanisms."
      }
    ],
    "shortNotes": "Bone apparent properties depend on architecture. Bending stress scales My/I; crack intensity is not stress. Collagen recruitment produces nonlinear tension; viscoelasticity adds history. Cartilage fluid transport yields L² consolidation scaling.",
    "visualPlan": "Bone structure, beam cross-section, collagen curve, confined compression and fluid flux."
  },
  {
    "id": "aml2070-joint",
    "title": "Musculoskeletal geometry and joint loading",
    "source": "Ethier & Simmons §8.4; Uchida & Delp ch. 6, companion https://learn.holomotion.tech/lectures/x/Lectures.htm. Original planar models.",
    "status": "substantial-draft-review-pending",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "Force is not moment"
      },
      {
        "kind": "text",
        "type": "Learning objectives",
        "value": "Construct joint free-body diagrams, derive moment arms by virtual work, solve equilibrium and reaction forces, and explain muscle force redundancy."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A muscle transmits tensile force through its tendon. A joint moment depends on the perpendicular distance from the joint axis to the line of action, not simply the distance to attachment. Choose positive rotation before assigning signs. For a planar vector r measured from pivot to point of application, τ_z=r_x F_y−r_y F_x. If r and F are parallel, torque vanishes even when the force is large."
      },
      {
        "kind": "math",
        "value": "\\boldsymbol\\tau=\\mathbf r\\times\\mathbf F,\\qquad |\\tau|=F d_\\perp"
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Moment arm from tendon excursion"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Let tendon path length ℓ(q) depend on joint coordinate q in radians. Tension pulls toward decreasing length, so its virtual work is δW=−F_t δℓ. The generalized moment does work τ δq. Since δℓ=(dℓ/dq)δq, compare coefficients of the arbitrary virtual displacement:"
      },
      {
        "kind": "math",
        "value": "\\tau=-F_t\\frac{d\\ell}{dq}=F_t r(q),\\qquad r(q)=-\\frac{d\\ell}{dq}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For several coordinates, δℓ=Σ(∂ℓ/∂q_j)δq_j. Thus τ_j=−F_t∂ℓ/∂q_j. A muscle crossing more than one joint can produce different signed actions at each. The sign convention is essential. Multiplying by velocity gives τ·q̇=−F_tℓ̇ for an ideal path, connecting muscle shortening power to joint power."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "ℓ(q)=.30−.04 sin q m gives r=.04 cos q m. At q=60°, moment arm=.02 m and tension 250 N gives +5 N m. At q=90°, the ideal arm vanishes despite unchanged tension. This synthetic path illustrates why force and moment need separate functions."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Static free-body equilibrium"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Consider a planar horizontal rigid forearm idealization. A pivot at the elbow supplies an unknown reaction. The forearm weight W_a acts downward at distance d_a, an external weight W_L acts downward at d_L, and an upward muscle force acts at perpendicular moment arm r_m. Take counterclockwise positive. Sum moments about pivot, then sum vertical forces:"
      },
      {
        "kind": "math",
        "value": "F_m r_m-W_a d_a-W_Ld_L=0,\\qquad R_y+F_m-W_a-W_L=0"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "W_a=15 N,d_a=.15 m,W_L=20 N,d_L=.30 m,r_m=.04 m. F_m=(2.25+6)/.04=206.25 N. R_y=35−206.25=−171.25 N, downward on the isolated segment. The short muscle lever amplifies required force; the reaction is not simply the external weight. Real joint forces include multiple muscles, other tissues, contact and geometry."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Dynamics and redundancy"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For a rigid segment rotating about a fixed inertial axis, Στ=I_O q̈. If the axis moves, the safest general method is Newton–Euler balance about the center of mass together with translation. Static equilibrium requires both force and moment balance; zero angular acceleration alone does not prove all forces are balanced."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Two muscles may have opposite signed moment arms. Let r1=.04 m,r2=−.025 m. Then τ=.04F1−.025F2. At required τ=6 N m, F2=0 gives F1=150 N. F2=80 N gives F1=200 N. Both produce identical net moment but different internal loading. This is muscle force redundancy. Joint inverse dynamics returns a net moment, not automatically the individual muscle forces. Additional measurements or a chosen optimization criterion are required."
      },
      {
        "kind": "text",
        "type": "Checkpoint",
        "value": "Can a muscle exert a large force without contributing net joint rotation? Yes, if its moment arm is zero or other moments balance it. The force may still affect joint reactions. Co-contraction changes internal forces even at unchanged net moment."
      },
      {
        "kind": "text",
        "type": "Exam insight",
        "value": "Write vectors or perpendicular lever arms, state coordinate conventions, isolate the segment, and distinguish joint reaction, net moment and individual muscle force. Do not substitute one for another."
      },
      {
        "kind": "text",
        "type": "Exploration specification",
        "value": "Draw an original planar forearm free-body diagram with pivot, weights, muscle tension and reaction. Vary the geometric moment arm and plot required tension. Plot the feasible two-muscle force pairs along a line of constant torque. Synthetic examples only."
      }
    ],
    "sections": [
      [
        0,
        "Force is not moment"
      ],
      [
        4,
        "Moment arm from tendon excursion"
      ],
      [
        9,
        "Static free-body equilibrium"
      ],
      [
        13,
        "Dynamics and redundancy"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-joint-f1",
        "chapterId": "aml2070-joint",
        "name": "Moment",
        "tex": "\\boldsymbol\\tau=\\mathbf r\\times\\mathbf F",
        "variables": "r relative position,F force",
        "units": "N m",
        "conditions": "Specified pivot",
        "example": "20 N perpendicular at .1 m:2 N m",
        "significance": "Rotational effect"
      },
      {
        "id": "aml2070-joint-f2",
        "chapterId": "aml2070-joint",
        "name": "Moment arm",
        "tex": "r=-d\\ell/dq",
        "variables": "ℓ path length,q angle",
        "units": "m",
        "conditions": "Differentiable ideal tendon path",
        "example": "ℓ=.30−.04sin q:r=.04cos q",
        "significance": "Signed leverage"
      },
      {
        "id": "aml2070-joint-f3",
        "chapterId": "aml2070-joint",
        "name": "Power",
        "tex": "\\tau\\dot q=-F_t\\dot\\ell",
        "variables": "Tension and coordinate rate",
        "units": "W",
        "conditions": "Ideal path",
        "example": "4 N m×2 rad/s=8 W",
        "significance": "Energy transfer"
      },
      {
        "id": "aml2070-joint-f4",
        "chapterId": "aml2070-joint",
        "name": "Static muscle force",
        "tex": "F_m=(W_a d_a+W_Ld_L)/r_m",
        "variables": "Weights, distances and muscle arm",
        "units": "N",
        "conditions": "Single-muscle static planar idealization",
        "example": "8.25/.04=206.25 N",
        "significance": "Mechanical advantage"
      },
      {
        "id": "aml2070-joint-f5",
        "chapterId": "aml2070-joint",
        "name": "Fixed-axis dynamics",
        "tex": "\\sum\\tau=I_O\\ddot q",
        "variables": "I_O inertia, q angular position",
        "units": "N m",
        "conditions": "Fixed inertial rotation axis",
        "example": "I=.1, q̈=4: .4 N m",
        "significance": "Acceleration torque"
      }
    ],
    "practice": [
      {
        "id": "aml2070-joint-q1",
        "chapterId": "aml2070-joint",
        "type": "Proof",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 12,
        "question": "Derive signed moment arm for several joint coordinates.",
        "hint": "Use arbitrary virtual δq.",
        "answer": "δW=−FΣ∂ℓ/∂q_j δq_j=Στ_jδq_j, so τ_j=−F∂ℓ/∂q_j."
      },
      {
        "id": "aml2070-joint-q2",
        "chapterId": "aml2070-joint",
        "type": "Numerical",
        "difficulty": "Intermediate",
        "marks": 6,
        "minutes": 9,
        "question": "Weights 12 N at .12 m and 18 N at .28 m; muscle arm .035 m. Compute upward force and reaction.",
        "hint": "Moments then forces.",
        "answer": "Moment=6.48 N m; force=185.14 N; R_y=−155.14 N."
      },
      {
        "id": "aml2070-joint-q3",
        "chapterId": "aml2070-joint",
        "type": "Modeling",
        "difficulty": "Advanced",
        "marks": 7,
        "minutes": 12,
        "question": "Net moment 4 N m, arms .05 and −.02 m. Find F1 when F2=0,50,100 N.",
        "hint": "Solve torque balance.",
        "answer": "F1=80,100,120 N respectively. Same net moment, different muscle force."
      },
      {
        "id": "aml2070-joint-q4",
        "chapterId": "aml2070-joint",
        "type": "Conceptual",
        "difficulty": "Intermediate",
        "marks": 4,
        "minutes": 7,
        "question": "Why may a moving joint pivot invalidate the fixed-axis formula?",
        "hint": "Use a center-of-mass balance.",
        "answer": "A moving noninertial pivot can require additional acceleration terms; use force balance and moment balance about COM."
      }
    ],
    "shortNotes": "Moment is cross product; r=−dℓ/dq. Force and moment equilibrium solve different quantities. Co-contraction changes internal force without changing net torque.",
    "visualPlan": "Joint free-body, angle-dependent moment arm, muscle redundancy line."
  }
];
