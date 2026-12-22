export const foundationPractice = [
  {
    "id": "aml2070-foundations-q1",
    "chapterId": "aml2070-foundations",
    "type": "Numerical",
    "difficulty": "Intermediate",
    "marks": 5,
    "minutes": 7,
    "question": "Two prismatic samples have the same E=8 MPa and L₀=40 mm, but areas 2 and 5 mm². Under tensile force 0.4 N, find each stress, strain and extension; state assumptions.",
    "hint": "Use N/mm² consistently.",
    "answer": "E=8 N/mm². Sample 1: s=0.2 MPa, ε=0.025, ΔL=1 mm. Sample 2: s=0.08 MPa, ε=0.01, ΔL=0.4 mm. Uniform small-strain uniaxial linear elasticity and no distributed axial loads assumed."
  },
  {
    "id": "aml2070-foundations-q2",
    "chapterId": "aml2070-foundations",
    "type": "Derivation",
    "difficulty": "Advanced",
    "marks": 8,
    "minutes": 12,
    "question": "A bar comprises two serial uniform segments of lengths L₁,L₂, moduli E₁,E₂ and areas A₁,A₂. Derive total stiffness and explain why the weaker segment dominates when its compliance is large.",
    "hint": "Force continuity and compatibility; add extensions.",
    "answer": "Force F is the same in both segments by equilibrium. ΔL=F L₁/(E₁A₁)+F L₂/(E₂A₂). Therefore 1/k=L₁/(E₁A₁)+L₂/(E₂A₂). If one compliance is much greater than the other, total compliance approaches that term; equivalently k approaches that segment stiffness. This is valid for perfectly joined segments and small axial deformation."
  },
  {
    "id": "aml2070-foundations-q3",
    "chapterId": "aml2070-foundations",
    "type": "Proof",
    "difficulty": "Advanced",
    "marks": 6,
    "minutes": 10,
    "question": "For a purely hydrostatic Cauchy stress σ=−pI, prove that every plane has zero shear traction.",
    "hint": "Decompose traction into normal and tangent components.",
    "answer": "For every unit n, t=σn=−pn. The scalar normal component is n·t=−p. The shear vector is t−(n·t)n=−pn+pn=0. Thus no plane has shear traction; this does not imply zero normal stress."
  },
  {
    "id": "aml2070-foundations-q4",
    "chapterId": "aml2070-foundations",
    "type": "Data interpretation",
    "difficulty": "Intermediate",
    "marks": 5,
    "minutes": 8,
    "question": "A synthetic stress law is s=50ε+250ε³ kPa. At ε=0.1 compute stress, secant modulus and tangent modulus. Which predicts an infinitesimal increment?",
    "hint": "Differentiate before substituting strain.",
    "answer": "s=5.25 kPa; Esec=52.5 kPa; Etan=50+750(0.1)²=57.5 kPa. Tangent modulus predicts the local first-order increment. The scalar relation is an illustrative model, not a calibrated tissue law."
  }
];
