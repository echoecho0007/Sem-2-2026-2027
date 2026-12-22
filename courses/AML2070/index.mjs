import {cellularChapters} from './learning/cellular.mjs';
import {softTissueChapters} from './learning/soft-tissues.mjs';
import {muscleChapters} from './learning/musculoskeletal.mjs';
import {gaitChapters} from './learning/gait.mjs';
import {cardiovascularChapters} from './learning/cardiovascular.mjs';
import {computationalChapters} from './learning/computational.mjs';
import {academicDepth} from './learning/advanced.mjs';
import {scientificVisuals} from './learning/visuals.mjs';
import {revisionNotes} from './learning/revision.mjs';
import {assemble} from './learning/assemble.mjs';
import {foundationPractice} from './practice.mjs';
import {axial} from './models.mjs';
const course={
  "code": "AML2070",
  "title": "Biomechanics",
  "department": "Applied Mechanics",
  "semester": "II 2026–2027",
  "credits": 3,
  "ltp": [
    3,
    0,
    0
  ],
  "components": [
    "LEC"
  ],
  "prerequisites": [
    "AML2010",
    "AML2020"
  ],
  "instructor": null,
  "instructorCandidate": "Amitabh Bhattacharya",
  "instructorStatus": "user-provided; semester assignment unverified",
  "lectureSlotCandidate": "D",
  "timetableStatus": "user-provided provisional Tue/Wed/Fri 09:00–09:50; not applied",
  "source": "https://curriculum.iitd.ac.in/coursesbyau.php?au=AM",
  "theme": {
    "accent": "#42966c"
  },
  "contentStatus": "Partial draft; not release-ready",
  "syllabus": [
    {
      "id": "aml2070-foundations",
      "title": "Biomechanics foundations and mechanical language",
      "order": 1,
      "scope": "prerequisite",
      "reading": "Ethier & Simmons ch. 1; Uchida & Delp ch. 1",
      "topics": [
        {
          "id": "aml2070-foundations-t1",
          "title": "Stress and strain; balance laws; constitutive laws; dimensions; model validation"
        }
      ],
      "artifactPlan": "Axial specimen stress and strain",
      "status": "partial-draft"
    },
    {
      "id": "aml2070-cell-structure",
      "title": "Cell architecture, membranes and cytoskeleton",
      "order": 2,
      "scope": "cells",
      "reading": "Ethier & Simmons §§2.1–2.4",
      "topics": [
        {
          "id": "aml2070-cell-structure-t1",
          "title": "Cell structure"
        },
        {
          "id": "aml2070-cell-structure-t2",
          "title": "actin"
        },
        {
          "id": "aml2070-cell-structure-t3",
          "title": "microtubules"
        },
        {
          "id": "aml2070-cell-structure-t4",
          "title": "intermediate filaments"
        },
        {
          "id": "aml2070-cell-structure-t5",
          "title": "membrane mechanics"
        },
        {
          "id": "aml2070-cell-structure-t6",
          "title": "adhesion"
        },
        {
          "id": "aml2070-cell-structure-t7",
          "title": "ECM"
        }
      ],
      "artifactPlan": "Membrane tension and filament stiffness",
      "status": "not-authored"
    },
    {
      "id": "aml2070-cell-rheology",
      "title": "Cell mechanical measurements and rheology",
      "order": 3,
      "scope": "cells",
      "reading": "Ethier & Simmons §§2.5–2.9",
      "topics": [
        {
          "id": "aml2070-cell-rheology-t1",
          "title": "AFM"
        },
        {
          "id": "aml2070-cell-rheology-t2",
          "title": "aspiration"
        },
        {
          "id": "aml2070-cell-rheology-t3",
          "title": "optical trapping"
        },
        {
          "id": "aml2070-cell-rheology-t4",
          "title": "viscoelasticity"
        },
        {
          "id": "aml2070-cell-rheology-t5",
          "title": "mechanotransduction"
        },
        {
          "id": "aml2070-cell-rheology-t6",
          "title": "cell models"
        }
      ],
      "artifactPlan": "AFM indentation; creep and relaxation",
      "status": "not-authored"
    },
    {
      "id": "aml2070-epithelium",
      "title": "Epithelial tissue mechanics",
      "order": 4,
      "scope": "epithelial",
      "reading": "Instructor materials pending; Ethier & Simmons §§2.4,9.10 for background",
      "topics": [
        {
          "id": "aml2070-epithelium-t1",
          "title": "Junctions"
        },
        {
          "id": "aml2070-epithelium-t2",
          "title": "polarity"
        },
        {
          "id": "aml2070-epithelium-t3",
          "title": "sheet stress"
        },
        {
          "id": "aml2070-epithelium-t4",
          "title": "active tension"
        },
        {
          "id": "aml2070-epithelium-t5",
          "title": "static and dynamic constitutive response"
        }
      ],
      "artifactPlan": "Vertex-model energy; sheet tension",
      "status": "not-authored"
    },
    {
      "id": "aml2070-soft-constitutive",
      "title": "Nonlinear and time-dependent tissue mechanics",
      "order": 5,
      "scope": "soft",
      "reading": "Ethier & Simmons §§9.8–9.10",
      "topics": [
        {
          "id": "aml2070-soft-constitutive-t1",
          "title": "Finite kinematics"
        },
        {
          "id": "aml2070-soft-constitutive-t2",
          "title": "stress measures"
        },
        {
          "id": "aml2070-soft-constitutive-t3",
          "title": "energy"
        },
        {
          "id": "aml2070-soft-constitutive-t4",
          "title": "incompressibility"
        },
        {
          "id": "aml2070-soft-constitutive-t5",
          "title": "anisotropy"
        },
        {
          "id": "aml2070-soft-constitutive-t6",
          "title": "viscoelasticity"
        }
      ],
      "artifactPlan": "Neo-Hookean stretch; relaxation",
      "status": "not-authored"
    },
    {
      "id": "aml2070-heart-tissue",
      "title": "Myocardial tissue mechanics",
      "order": 6,
      "scope": "soft",
      "reading": "Ethier & Simmons §§4.2–4.3 for context; specific readings pending",
      "topics": [
        {
          "id": "aml2070-heart-tissue-t1",
          "title": "Fiber architecture"
        },
        {
          "id": "aml2070-heart-tissue-t2",
          "title": "passive and active response"
        },
        {
          "id": "aml2070-heart-tissue-t3",
          "title": "anisotropic constitutive law"
        },
        {
          "id": "aml2070-heart-tissue-t4",
          "title": "limitations"
        }
      ],
      "artifactPlan": "Fiber orientation and passive response",
      "status": "not-authored"
    },
    {
      "id": "aml2070-brain-tissue",
      "title": "Brain and nervous tissue mechanics",
      "order": 7,
      "scope": "soft",
      "reading": "Specific readings pending; general constitutive background ch. 9",
      "topics": [
        {
          "id": "aml2070-brain-tissue-t1",
          "title": "Regional heterogeneity"
        },
        {
          "id": "aml2070-brain-tissue-t2",
          "title": "shear"
        },
        {
          "id": "aml2070-brain-tissue-t3",
          "title": "nonlinear and rate-dependent response"
        },
        {
          "id": "aml2070-brain-tissue-t4",
          "title": "measurement"
        }
      ],
      "artifactPlan": "Viscoelastic shear model",
      "status": "not-authored"
    },
    {
      "id": "aml2070-muscle",
      "title": "Muscle physiology and muscle–tendon mechanics",
      "order": 8,
      "scope": "musculoskeletal",
      "reading": "Ethier & Simmons ch. 8; Uchida & Delp chs. 4–5",
      "topics": [
        {
          "id": "aml2070-muscle-t1",
          "title": "Sarcomere"
        },
        {
          "id": "aml2070-muscle-t2",
          "title": "activation"
        },
        {
          "id": "aml2070-muscle-t3",
          "title": "force–length"
        },
        {
          "id": "aml2070-muscle-t4",
          "title": "force–velocity"
        },
        {
          "id": "aml2070-muscle-t5",
          "title": "Hill-type model"
        },
        {
          "id": "aml2070-muscle-t6",
          "title": "pennation"
        }
      ],
      "artifactPlan": "Force–length and velocity curves",
      "status": "not-authored"
    },
    {
      "id": "aml2070-skeletal",
      "title": "Bone, tendon, ligament and cartilage mechanics",
      "order": 9,
      "scope": "musculoskeletal",
      "reading": "Ethier & Simmons ch. 9",
      "topics": [
        {
          "id": "aml2070-skeletal-t1",
          "title": "Structure–property relations"
        },
        {
          "id": "aml2070-skeletal-t2",
          "title": "anisotropy"
        },
        {
          "id": "aml2070-skeletal-t3",
          "title": "bending"
        },
        {
          "id": "aml2070-skeletal-t4",
          "title": "adaptation"
        },
        {
          "id": "aml2070-skeletal-t5",
          "title": "tension"
        },
        {
          "id": "aml2070-skeletal-t6",
          "title": "compression"
        },
        {
          "id": "aml2070-skeletal-t7",
          "title": "biphasic response"
        }
      ],
      "artifactPlan": "Bone bending and cartilage response",
      "status": "not-authored"
    },
    {
      "id": "aml2070-joint",
      "title": "Musculoskeletal geometry and joint loading",
      "order": 10,
      "scope": "musculoskeletal",
      "reading": "Ethier & Simmons §8.4; Uchida & Delp ch. 6",
      "topics": [
        {
          "id": "aml2070-joint-t1",
          "title": "Moment arms"
        },
        {
          "id": "aml2070-joint-t2",
          "title": "tendon excursion"
        },
        {
          "id": "aml2070-joint-t3",
          "title": "joint equilibrium"
        },
        {
          "id": "aml2070-joint-t4",
          "title": "limb free-body diagrams"
        }
      ],
      "artifactPlan": "Joint torque explorer",
      "status": "not-authored"
    },
    {
      "id": "aml2070-gait",
      "title": "Human movement and gait kinematics",
      "order": 11,
      "scope": "movement",
      "reading": "Ethier & Simmons §10.2; Uchida & Delp chs. 1–3",
      "topics": [
        {
          "id": "aml2070-gait-t1",
          "title": "Gait phases"
        },
        {
          "id": "aml2070-gait-t2",
          "title": "ground reactions"
        },
        {
          "id": "aml2070-gait-t3",
          "title": "kinematics"
        },
        {
          "id": "aml2070-gait-t4",
          "title": "coordinate conventions"
        }
      ],
      "artifactPlan": "Gait-cycle phase animation",
      "status": "not-authored"
    },
    {
      "id": "aml2070-locomotion",
      "title": "Walking, running and locomotion dynamics",
      "order": 12,
      "scope": "movement",
      "reading": "Ethier & Simmons ch. 10; Uchida & Delp chs. 2–3,11–12",
      "topics": [
        {
          "id": "aml2070-locomotion-t1",
          "title": "Pendulum and spring-mass models"
        },
        {
          "id": "aml2070-locomotion-t2",
          "title": "Froude number"
        },
        {
          "id": "aml2070-locomotion-t3",
          "title": "impulse"
        },
        {
          "id": "aml2070-locomotion-t4",
          "title": "work and energy"
        }
      ],
      "artifactPlan": "Pendulum and spring-mass",
      "status": "not-authored"
    },
    {
      "id": "aml2070-circulation",
      "title": "Circulatory system and cardiovascular mechanics",
      "order": 13,
      "scope": "circulation",
      "reading": "Ethier & Simmons ch. 4",
      "topics": [
        {
          "id": "aml2070-circulation-t1",
          "title": "Heart pump"
        },
        {
          "id": "aml2070-circulation-t2",
          "title": "pressure–volume loop"
        },
        {
          "id": "aml2070-circulation-t3",
          "title": "Windkessel"
        },
        {
          "id": "aml2070-circulation-t4",
          "title": "pulse waves"
        },
        {
          "id": "aml2070-circulation-t5",
          "title": "filtration"
        },
        {
          "id": "aml2070-circulation-t6",
          "title": "venous return"
        }
      ],
      "artifactPlan": "Windkessel pressure response",
      "status": "not-authored"
    },
    {
      "id": "aml2070-hemodynamics",
      "title": "Blood rheology and hemodynamics",
      "order": 14,
      "scope": "hemodynamics",
      "reading": "Ethier & Simmons ch. 3",
      "topics": [
        {
          "id": "aml2070-hemodynamics-t1",
          "title": "Blood composition"
        },
        {
          "id": "aml2070-hemodynamics-t2",
          "title": "constitutive behavior"
        },
        {
          "id": "aml2070-hemodynamics-t3",
          "title": "steady and pulsatile flow"
        },
        {
          "id": "aml2070-hemodynamics-t4",
          "title": "microcirculation"
        }
      ],
      "artifactPlan": "Poiseuille profile; resistance; pulsatile flow",
      "status": "not-authored"
    },
    {
      "id": "aml2070-measurement",
      "title": "Biomechanical data acquisition and analysis",
      "order": 15,
      "scope": "data",
      "reading": "Ethier & Simmons §§2.5,10.3; Uchida & Delp ch. 7",
      "topics": [
        {
          "id": "aml2070-measurement-t1",
          "title": "Sampling"
        },
        {
          "id": "aml2070-measurement-t2",
          "title": "calibration"
        },
        {
          "id": "aml2070-measurement-t3",
          "title": "noise"
        },
        {
          "id": "aml2070-measurement-t4",
          "title": "filtering"
        },
        {
          "id": "aml2070-measurement-t5",
          "title": "coordinate transforms"
        },
        {
          "id": "aml2070-measurement-t6",
          "title": "stress–strain fitting"
        }
      ],
      "artifactPlan": "Synthetic data fitting and trajectory analysis",
      "status": "not-authored"
    },
    {
      "id": "aml2070-inverse",
      "title": "Inverse kinematics and inverse dynamics",
      "order": 16,
      "scope": "data",
      "reading": "Ethier & Simmons §10.3; Uchida & Delp chs. 7–8",
      "topics": [
        {
          "id": "aml2070-inverse-t1",
          "title": "Segment parameters"
        },
        {
          "id": "aml2070-inverse-t2",
          "title": "joint angles"
        },
        {
          "id": "aml2070-inverse-t3",
          "title": "ground reactions"
        },
        {
          "id": "aml2070-inverse-t4",
          "title": "center of pressure"
        },
        {
          "id": "aml2070-inverse-t5",
          "title": "inverse dynamics"
        }
      ],
      "artifactPlan": "Planar linked segment explorer",
      "status": "not-authored"
    },
    {
      "id": "aml2070-optimization",
      "title": "Muscle-force estimation and simulation validation",
      "order": 17,
      "scope": "data",
      "reading": "Uchida & Delp chs. 9–12; ch. 13 optional",
      "topics": [
        {
          "id": "aml2070-optimization-t1",
          "title": "Redundancy"
        },
        {
          "id": "aml2070-optimization-t2",
          "title": "constrained optimization"
        },
        {
          "id": "aml2070-optimization-t3",
          "title": "forward dynamics"
        },
        {
          "id": "aml2070-optimization-t4",
          "title": "verification"
        },
        {
          "id": "aml2070-optimization-t5",
          "title": "validation"
        }
      ],
      "artifactPlan": "Two-muscle force sharing",
      "status": "not-authored"
    }
  ],
  "chapters": [
    {
      "id": "aml2070-foundations",
      "title": "Biomechanics foundations and mechanical language",
      "source": "Original prerequisite bridge; Ethier & Simmons ch. 1 (orientation), supplied AML2070 course blueprint module 1; standard engineering mechanics. Uchida & Delp ch. 1 listed for later comparison; full text not inspected.",
      "status": "partial-draft",
      "blocks": [
        {
          "kind": "text",
          "type": "Learning objectives",
          "value": "This prerequisite bridge connects engineering mechanics to biological systems. You should be able to isolate a system, distinguish forces from stresses and motions from deformation, derive the axial stiffness of a specimen, identify the assumptions behind a constitutive law, and recognize when a tissue cannot be treated as a passive elastic solid. Prerequisites: Newton's laws, vector algebra, elementary calculus and introductory solid/fluid mechanics."
        },
        {
          "kind": "text",
          "type": "Concept",
          "value": "A biological system is not defined by its material alone. A tendon transfers tensile force, a cell changes shape while consuming energy, and a vessel conducts a fluid while its wall deforms. In each case first identify the system boundary, the mechanical question and the length and time scales. A model of an entire limb may use rigid segments, whereas a model of the cartilage between two bones must represent deformation. These are choices of resolution, not contradictory descriptions."
        },
        {
          "kind": "text",
          "type": "Visual intuition",
          "value": "Consider two strips of the same ideal material. One is twice as wide, with the same length and thickness. Under the same tensile force it extends half as far if both remain in the linear regime. The force–extension behavior is therefore a structural property; the stress–strain relation attempts to remove the effect of specimen geometry. This distinction becomes essential when comparing tissue tests."
        },
        {
          "kind": "diagram",
          "value": "courses/AML2070/assets/axial-specimen.svg"
        },
        {
          "kind": "text",
          "type": "Definition",
          "value": "Let L₀ and A₀ be the unloaded reference length and cross-sectional area, L the current length, A the current area, and F the signed axial force (positive in tension). Engineering strain compares the length change with the reference length. Nominal axial stress uses the reference area. Cauchy axial stress is the force divided by the current area under a uniform uniaxial stress assumption."
        },
        {
          "kind": "math",
          "value": "\\varepsilon=\\frac{L-L_0}{L_0},\\qquad s=\\frac{F}{A_0},\\qquad \\sigma=\\frac{F}{A},\\qquad \\lambda=\\frac{L}{L_0}=1+\\varepsilon"
        },
        {
          "kind": "text",
          "type": "Units",
          "value": "Strain and stretch are dimensionless; stress has units N/m² or Pa. A useful conversion in tissue mechanics is 1 N/mm² = 1 MPa, since one square millimeter is 10⁻⁶ m². An area of 4 mm² is 4×10⁻⁶ m², not 4×10⁻³ m². In cellular mechanics, 1 nN/µm² = 1 kPa."
        },
        {
          "kind": "text",
          "type": "Worked example",
          "value": "A synthetic test specimen has L₀=20 mm, A₀=4 mm², tensile force 0.8 N and extension 0.4 mm. Engineering strain is 0.4/20=0.02 (2%). Nominal stress is 0.8/4=0.2 N/mm²=200 kPa. These measurements alone do not establish an elastic modulus: a slope or a specified constitutive assumption is needed. If the stress–strain law is linear through the origin in this range, E=200 kPa/0.02=10 MPa."
        },
        {
          "kind": "text",
          "type": "Derivation",
          "value": "For a homogeneous slender bar with uniform cross-section and a small axial deformation, assume a passive linear elastic law s=Eε. In the absence of axial distributed load and with static end forces, the internal axial resultant F is constant along the bar. Substituting the definitions gives F/A₀=E ΔL/L₀. Rearranging yields the force–extension law."
        },
        {
          "kind": "math",
          "value": "F=\\frac{EA_0}{L_0}\\Delta L,\\qquad k=\\frac{EA_0}{L_0},\\qquad \\Delta L=\\frac{FL_0}{EA_0}"
        },
        {
          "kind": "text",
          "type": "Physical interpretation",
          "value": "E is a material modulus in pascals, whereas k is structural stiffness in newtons per meter. For the example above, k=0.8 N/(0.0004 m)=2000 N/m. Doubling area doubles k; doubling length halves k. The modulus E does not change in either comparison if material, loading direction, state and constitutive regime are unchanged. For a nonuniform bar one must integrate the local extension dL=F dx/[E(x)A₀(x)]."
        },
        {
          "kind": "math",
          "value": "\\Delta L=F\\int_0^{L_0}\\frac{dx}{E(x)A_0(x)}\\quad\\text{(constant axial force)}"
        },
        {
          "kind": "text",
          "type": "Concept",
          "value": "At a point inside a three-dimensional continuum, stress is a tensor, not a single scalar. Imagine cutting through a tiny material volume with a plane of unit normal n. The traction vector t is force per current area on that plane. It generally contains both a normal part and a tangential part. The Cauchy stress tensor maps the plane normal to its traction; its units are pascals. Use the convention that σᵢⱼ is the i-component of traction on the plane with normal along coordinate j."
        },
        {
          "kind": "math",
          "value": "\\mathbf t(\\mathbf n)=\\boldsymbol{\\sigma}\\mathbf n,\\qquad \\sigma_n=\\mathbf n\\cdot\\boldsymbol{\\sigma}\\mathbf n,\\qquad \\mathbf t_s=\\mathbf t-\\sigma_n\\mathbf n"
        },
        {
          "kind": "text",
          "type": "Worked example",
          "value": "For a two-dimensional stress state with σxx=100 kPa, σyy=40 kPa and σxy=σyx=20 kPa, take n=(1,1)/√2. Then t=(120,60)/√2 kPa and σn=(120+60)/2=90 kPa. With tangent q=(−1,1)/√2, the signed shear traction is q·t=−30 kPa. The shear magnitude is 30 kPa. A plane can carry shear even if the original coordinate-plane shear is zero, whenever the normal principal stresses differ."
        },
        {
          "kind": "text",
          "type": "Definition",
          "value": "For a displacement field u(X) with small gradients, the infinitesimal strain tensor is the symmetric part of the displacement gradient. Its diagonal terms describe normal strain; off-diagonal terms are half the engineering shear strain. The skew-symmetric part represents infinitesimal rotation rather than strain. The approximation requires small displacement gradients, not merely small visible extension."
        },
        {
          "kind": "math",
          "value": "\\epsilon_{ij}=\\tfrac12(u_{i,j}+u_{j,i}),\\qquad \\gamma_{xy}=2\\epsilon_{xy}"
        },
        {
          "kind": "text",
          "type": "Derivation",
          "value": "Take a small rigid in-plane rotation with displacement uₓ=−θy and uᵧ=θx, valid to first order in θ. The normal displacement gradients are zero; ∂uₓ/∂y=−θ and ∂uᵧ/∂x=θ cancel. Thus the infinitesimal strain is zero at first order. A large rigid rotation requires a finite-deformation strain measure to obtain exactly zero strain; that distinction motivates the later soft-tissue chapter."
        },
        {
          "kind": "text",
          "type": "Principle",
          "value": "For a material volume, the rate of linear momentum equals the sum of external surface and body forces. With density ρ, acceleration a and body force b per unit mass, applying the divergence theorem to the surface traction gives the local equation of motion. In static equilibrium a=0. At a prescribed-traction boundary use σn=t̄; at a prescribed-displacement boundary use u=ū. A complete time-dependent problem also needs suitable initial conditions."
        },
        {
          "kind": "math",
          "value": "\\rho\\mathbf a=\\nabla\\cdot\\boldsymbol{\\sigma}+\\rho\\mathbf b"
        },
        {
          "kind": "text",
          "type": "Concept",
          "value": "Balance laws alone do not tell us how a tissue responds to deformation. A constitutive equation supplies that information. A linear spring responds to current strain; a viscoelastic material also depends on time/history; active tissue can generate force using biochemical energy. Anisotropy means the response depends on direction. Nonlinearity means superposition does not hold. These distinctions are independent: a linear viscoelastic material may still have a time-dependent response."
        },
        {
          "kind": "text",
          "type": "Worked example",
          "value": "For a scalar illustrative nonlinear law s=E₀ε+Cε³ with E₀=100 kPa and C=400 kPa, at ε=0.2 the stress is 20+3.2=23.2 kPa. The secant modulus is s/ε=116 kPa, but the tangent modulus ds/dε=E₀+3Cε²=148 kPa. These are not interchangeable. Parameters are synthetic and not calibrated to any tissue."
        },
        {
          "kind": "math",
          "value": "E_{\\rm sec}=\\frac{s}{\\varepsilon},\\qquad E_{\\rm tan}=\\frac{ds}{d\\varepsilon}"
        },
        {
          "kind": "text",
          "type": "Interactive exploration",
          "value": "Use the offline axial specimen explorer to vary reference area, modulus and force at fixed length. Compare nominal stress, strain and stiffness. Double area at fixed force and observe that stress and extension halve while modulus remains unchanged. Then use the curve explorer to vary the modulus and observe slope changes. The plots are educational linear-elastic models, not measured tissue curves. At large strain or if the specimen is anisotropic, active or rate dependent, the simple scalar law is insufficient."
        },
        {
          "kind": "text",
          "type": "Examination insight",
          "value": "A defensible solution begins with a free-body diagram, sign convention and units. Then write balance, constitutive law and kinematics separately. Use boundary conditions to close the model and check limiting behavior. Do not confuse a fitted secant modulus with a material constant, or use nominal stress with current area. State the loading direction and reference state when reporting tissue properties."
        },
        {
          "kind": "text",
          "type": "Concept checkpoint",
          "value": "If two samples have the same measured force–extension slope, must their Young's moduli be the same? No. The relation k=EA₀/L₀ means different geometries can compensate for different moduli. A second checkpoint: does a material with nonlinear elastic response necessarily dissipate energy? No. A reversible nonlinear elastic law may store and return energy; hysteresis requires a dissipative or other history-dependent mechanism."
        },
        {
          "kind": "text",
          "type": "Revision preview",
          "value": "Keep force and stress, displacement and strain, structural stiffness and material modulus separate. Balance and constitutive laws answer different questions. A tensor maps orientation to traction; a scalar stress is a special case. The chapter is an initial installment, not a complete reviewed foundation: finite deformation, mass conservation, work-energy and further examples remain to be expanded."
        }
      ],
      "formulas": [
        {
          "id": "aml2070-foundations-f1",
          "name": "Engineering strain",
          "tex": "\\varepsilon=(L-L_0)/L_0",
          "variables": "L, L₀: current/reference length",
          "units": "dimensionless",
          "conditions": "L₀>0; reference length specified",
          "example": "20 mm to 20.4 mm gives 0.02",
          "significance": "Relative length change",
          "chapterId": "aml2070-foundations"
        },
        {
          "id": "aml2070-foundations-f2",
          "name": "Nominal axial stress",
          "tex": "s=F/A_0",
          "variables": "F: signed axial resultant; A₀: reference area",
          "units": "Pa",
          "conditions": "Uniform nominal axial stress; A₀>0",
          "example": "0.8 N / 4 mm² = 200 kPa",
          "significance": "Load normalized by reference geometry",
          "chapterId": "aml2070-foundations"
        },
        {
          "id": "aml2070-foundations-f3",
          "name": "Linear axial stiffness",
          "tex": "k=EA_0/L_0",
          "variables": "E: modulus; A₀: reference area; L₀: length",
          "units": "N/m",
          "conditions": "Homogeneous prismatic slender bar; small strain; linear elasticity",
          "example": "10 MPa, 4 mm², 20 mm gives 2000 N/m",
          "significance": "Geometry and material combine to determine stiffness",
          "chapterId": "aml2070-foundations"
        },
        {
          "id": "aml2070-foundations-f4",
          "name": "Cauchy traction",
          "tex": "\\mathbf t=\\boldsymbol\\sigma\\mathbf n",
          "variables": "σ: Cauchy stress; n: unit plane normal",
          "units": "Pa",
          "conditions": "Continuum; current configuration",
          "example": "For σ=−pI, t=−pn",
          "significance": "Plane-dependent force per area",
          "chapterId": "aml2070-foundations"
        },
        {
          "id": "aml2070-foundations-f5",
          "name": "Infinitesimal strain",
          "tex": "\\epsilon_{ij}=\\tfrac12(u_{i,j}+u_{j,i})",
          "variables": "u: displacement; comma denotes derivative",
          "units": "dimensionless",
          "conditions": "Small displacement gradients",
          "example": "Simple shear uₓ=γy gives εxy=γ/2",
          "significance": "Separates infinitesimal strain from rotation",
          "chapterId": "aml2070-foundations"
        },
        {
          "id": "aml2070-foundations-f6",
          "name": "Local momentum balance",
          "tex": "\\rho\\mathbf a=\\nabla\\cdot\\boldsymbol\\sigma+\\rho\\mathbf b",
          "variables": "ρ: density; a: acceleration; b: body force per mass",
          "units": "N/m³",
          "conditions": "Continuum, current configuration",
          "example": "Static with negligible body force: div σ=0",
          "significance": "Local force balance",
          "chapterId": "aml2070-foundations"
        },
        {
          "id": "aml2070-foundations-f7",
          "name": "Tangent modulus",
          "tex": "E_{\\rm tan}=ds/d\\varepsilon",
          "variables": "s: nominal stress; ε: engineering strain",
          "units": "Pa",
          "conditions": "Differentiable scalar constitutive curve at specified state",
          "example": "s=100ε+400ε³ kPa gives 148 kPa at ε=0.2",
          "significance": "Incremental resistance to deformation",
          "chapterId": "aml2070-foundations"
        }
      ],
      "shortNotes": "Draft chapter recap only; grouped notes after chapters 1–3 pending. Distinguish F, s, σ, ε, λ, k and E. For a uniform linear bar k=EA₀/L₀; for a nonuniform bar integrate 1/(EA₀). Traction σn; infinitesimal strain sym ∇u; local momentum balance div σ+ρb=ρa. Check geometry, loading direction, reference state, units and limitations."
    }
  ],
  "sections": [
    [
      [
        0,
        "Physical systems and scales"
      ],
      [
        4,
        "Uniaxial stress and strain"
      ],
      [
        8,
        "Axial stiffness derivation"
      ],
      [
        12,
        "Stress tensor and traction"
      ],
      [
        15,
        "Strain and momentum balance"
      ],
      [
        20,
        "Constitutive response and exploration"
      ]
    ]
  ],
  "modules": [
    {
      "title": "Foundations (partial)",
      "start": 0,
      "end": 1
    }
  ],
  "practiceMeta": [
    [
      [
        "Numerical",
        "Intermediate",
        5,
        "Use consistent N/mm² units."
      ],
      [
        "Derivation",
        "Advanced",
        8,
        "Add segment compliances."
      ],
      [
        "Proof",
        "Advanced",
        6,
        "Decompose traction."
      ],
      [
        "Data interpretation",
        "Intermediate",
        5,
        "Differentiate the stress law."
      ]
    ]
  ],
  "revisionGuides": [
    [
      "Separate geometry from modulus.",
      "Check force balance and units.",
      "State the constitutive regime."
    ]
  ]
};
course.foundationPractice=foundationPractice;
course.visualizations=[['Linear elastic stress–strain','Modulus (MPa)',1,20,1,10,0,0.05,0,1,(x,E)=>axial(x*E,1,1,E).stressMPa,'Engineering strain','Nominal stress (MPa)','Change the modulus; the slope changes. Ideal homogeneous small-strain bar, not actual tissue data.']];
assemble(course,foundationPractice,[cellularChapters,softTissueChapters,muscleChapters,gaitChapters,cardiovascularChapters,computationalChapters],academicDepth,scientificVisuals,revisionNotes);
// Compatibility metadata for the existing reader.
course.modules=[{title:'Foundations, cells and epithelia',start:0,end:4},{title:'Soft tissue mechanics',start:4,end:7},{title:'Musculoskeletal mechanics and movement',start:7,end:12},{title:'Cardiovascular mechanics',start:12,end:14},{title:'Measurement and computational biomechanics',start:14,end:17}];
course.firstLabSection=[1];
course.exercises=course.chapters.map(c=>c.practice);
export default course;
