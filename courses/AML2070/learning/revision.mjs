export const revisionNotes = [
  [
    "Mechanical language and cellular response",
    "Force balance and constitutive response answer different questions. Geometry converts stress into force and modulus into stiffness. Surface tension, filament bending, cortical prestress and adhesion govern cellular shape; rheology introduces memory and frequency dependence.",
    "Check whether a strain or stress is prescribed; do not equate cell indentation modulus with intrinsic material stiffness. Distinguish membrane tension (N/m) from 3D stress (Pa)."
  ],
  [
    "Epithelial sheets and finite-strain tissues",
    "Energy derivatives generate vertex forces, while finite-strain continuum models use reference and current configurations. Objectivity, incompressibility and boundary conditions constrain admissible constitutive models. Myocardium combines passive anisotropy, active tension and chamber geometry.",
    "Do not confuse pressure with stress, or engineering stress with Cauchy stress. An incompressibility multiplier is not a material shear modulus. Thin-wall estimates are approximations."
  ],
  [
    "Brain, muscle and skeletal tissue",
    "Brain response couples deformation and timescale. Muscle active force depends on activation, length and shortening rate; tendon transmits force in series. Bone geometry controls bending, collagen recruitment governs nonlinear tension, and cartilage fluid transport introduces time dependence.",
    "Nearly incompressible does not mean rigid. Muscle force is not joint moment. Do not identify a single relaxation time without checking the loading mode and specimen dimensions."
  ],
  [
    "Joint mechanics and locomotion",
    "Moment arms follow tendon geometry and virtual work. External forces and inertial changes determine net joint moments, but individual muscle forces are not unique. Gait phase, center-of-mass motion, energy exchange and compliant stance connect kinematics with mechanics.",
    "Use signed moments and consistent coordinates. Ground reaction force is not necessarily body weight. A net joint moment cannot identify agonist and antagonist forces separately."
  ],
  [
    "Circulation, hemodynamics and measurement",
    "Conservation, hydraulic resistance and compliance explain pressure and flow. Viscous tube flow is strongly radius-dependent; non-Newtonian rheology and pulsatility change the velocity profile. Measurements require calibration, uncertainty estimation and careful differentiation.",
    "Use radius rather than diameter in Poiseuille expressions; specify steady-flow assumptions. A pressure wave is not the same as a fluid parcel. Numerical differentiation amplifies noise."
  ],
  [
    "Inverse dynamics and computational biomechanics",
    "Kinematics, inertial properties and external forces determine net reactions and moments through Newton–Euler balance. Optimization adds an explicit objective to resolve muscle redundancy. Forward simulation and validation test whether the chosen assumptions predict measured motion.",
    "Check Jacobian rank, feasibility and active bounds. A mathematically optimal solution is not proof of physiological recruitment. Distinguish verification from validation."
  ]
];
