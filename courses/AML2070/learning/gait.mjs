// Original academic lessons, UI-independent.
export const gaitChapters=[
  {
    "id": "aml2070-gait",
    "title": "Human movement and gait kinematics",
    "source": "Ethier & Simmons §§10.2–10.3; Uchida & Delp chs. 1–3 companion chapter listings, https://learn.holomotion.tech/lectures/x/Lectures.htm. Original examples.",
    "status": "substantial-draft-review-pending",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "The gait cycle"
      },
      {
        "kind": "text",
        "type": "Learning objectives",
        "value": "Describe stance and swing, calculate spatial and temporal parameters, interpret segment angle conventions, derive center-of-mass and ground reaction relationships, and identify what motion data alone cannot establish."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A gait cycle runs from one event on a given foot to the next occurrence of that event on the same foot. Stance means that foot contacts the ground, and swing is its noncontact phase. In walking there are generally periods when both feet contact the ground. Running commonly includes flight periods. The relative timings depend on the individual motion and speed. A gait plot should identify its events rather than assume a fixed percentage for every subject."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Step length is distance between successive opposite-foot contacts, while stride length is distance between successive same-foot contacts. Cadence c measures steps per minute. For symmetric steady walking, two steps make one stride, so T_stride=120/c seconds. Average speed is displacement divided by elapsed time."
      },
      {
        "kind": "math",
        "value": "\\bar v=\\frac{L_{\\rm stride}}{T_{\\rm stride}}=\\frac{c L_{\\rm step}}{60}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "Synthetic cadence 108 steps/min, step length .65 m. The average speed is 1.17 m/s, stride length 1.30 m and period 1.111 s. For asymmetric walking use the sum of left and right step lengths to obtain stride length; do not double one side automatically."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Kinematics and coordinate conventions"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Kinematics describes motion without considering its causes. Define a laboratory coordinate system and local frames attached to each modeled segment. In a planar model the segment orientation follows from the vector between proximal and distal markers:"
      },
      {
        "kind": "math",
        "value": "\\theta=\\operatorname{atan2}(y_d-y_p,x_d-x_p),\\qquad\n\\theta_{\\rm rel}=\\theta_{\\rm distal}-\\theta_{\\rm proximal}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The atan2 function preserves the quadrant; arctan of a ratio alone does not. Reversing the marker order changes the segment axis direction by π. Relative orientation is not automatically the anatomical flexion angle: the latter also depends on the zero reference and positive direction. In three dimensions rotation matrices or a specified joint-coordinate convention are required, since finite rotations do not commute."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "A proximal segment orientation of +20° and a distal orientation of −15° produce distal-minus-proximal angle −35°. Reporting this as anatomical flexion without defining the reference is unjustified."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "To compare cycles of different duration, normalize time by φ=100(t−t0)/T percent. A derivative in degrees per percentage point is not an angular velocity until the time conversion is applied: dθ/dt=(100/T)dθ/dφ. If φ is expressed as a fraction rather than percent, the conversion is 1/T instead. Differentiate with respect to physical time when calculating acceleration for dynamics."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Center of mass and force"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For segment masses m_i and center positions r_i, whole-body center of mass is their mass-weighted average. Internal forces cancel in the whole-system translational balance. If upward is z, external forces are ground contact and weight, and air resistance is neglected, the equations are:"
      },
      {
        "kind": "math",
        "value": "\\mathbf r_G=\\frac{\\sum_i m_i\\mathbf r_i}{M},\\quad\nF_z=M(g+\\ddot z_G),\\quad F_x=M\\ddot x_G"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The vertical ground reaction force of an individual foot may rise and fall through stance. The whole-body force is the sum over all contacts; during flight it is zero. A force above body weight produces upward acceleration, not necessarily upward velocity. For a complete periodic cycle, integrate the vertical momentum equation. Because v_z(T)=v_z(0), the time integral of F_z−Mg is zero. Therefore average total vertical force equals weight for steady periodic motion, even though instantaneous force fluctuates."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "Synthetic mass 50 kg and total upward ground force 600 N give upward acceleration (600−490.5)/50=2.19 m/s². When force is 400 N, acceleration becomes −1.81 m/s². Velocity may remain positive while this negative acceleration slows it."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Kinetics and interpreting data"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Kinetics addresses forces and moments. Ground reaction is force exerted by ground on the body; the equal opposite force acts on the ground. Center of pressure is the effective location associated with the measured ground force and moment, not generally the center of mass. Ground force acting at a distance from a joint creates a moment about that joint."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "When reviewing gait data, align joint angles, contact events and force traces on the same time base. Unsynchronized measurements can produce apparent phase shifts. Normalize force to weight only with known mass and gravitational convention, and retain original units for inverse dynamics. A gait deviation is a description of a pattern, not a clinical diagnosis or proof of a particular muscle weakness. Several distinct combinations of joint moments and muscle forces can produce similar movement."
      },
      {
        "kind": "text",
        "type": "Checkpoint",
        "value": "Is a larger vertical ground reaction peak necessarily a larger net impulse? No. Impulse is the time integral of net force; peak and duration both matter. Two different profiles may have identical areas."
      },
      {
        "kind": "text",
        "type": "Exploration specification",
        "value": "A two-leg timeline should show left/right stance and swing separately, plus contact events. A linked segment graphic should display absolute and relative angle conventions. Plot synthetic force and center-of-mass acceleration in synchrony, with time and percent-cycle views. Do not label the synthetic curves as actual physiological data."
      }
    ],
    "sections": [
      [
        0,
        "The gait cycle"
      ],
      [
        6,
        "Kinematics and coordinate conventions"
      ],
      [
        12,
        "Center of mass and force"
      ],
      [
        17,
        "Kinetics and interpreting data"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-gait-f1",
        "chapterId": "aml2070-gait",
        "name": "Average gait speed",
        "tex": "\\bar v=L_{\\rm stride}/T_{\\rm stride}",
        "variables": "Stride length and period",
        "units": "m/s",
        "conditions": "Steady mean displacement",
        "example": "1.30/1.111=1.17 m/s",
        "significance": "Spatial-temporal measure"
      },
      {
        "id": "aml2070-gait-f2",
        "chapterId": "aml2070-gait",
        "name": "Normalized gait phase",
        "tex": "\\phi=100(t-t_0)/T",
        "variables": "t, t0 and period",
        "units": "percent",
        "conditions": "Single selected cycle",
        "example": "Halfway=50%",
        "significance": "Cycle comparison"
      },
      {
        "id": "aml2070-gait-f3",
        "chapterId": "aml2070-gait",
        "name": "Planar angle",
        "tex": "\\theta=\\operatorname{atan2}(\\Delta y,\\Delta x)",
        "variables": "Marker vector components",
        "units": "rad",
        "conditions": "Nonzero vector",
        "example": "Vertical upward=π/2",
        "significance": "Quadrant-aware angle"
      },
      {
        "id": "aml2070-gait-f4",
        "chapterId": "aml2070-gait",
        "name": "Center of mass",
        "tex": "\\mathbf r_G=\\sum_i m_i\\mathbf r_i/M",
        "variables": "M total mass, m_i and r_i segment properties",
        "units": "m",
        "conditions": "All modeled masses included",
        "example": "Equal masses: midpoint",
        "significance": "Mass-weighted location"
      },
      {
        "id": "aml2070-gait-f5",
        "chapterId": "aml2070-gait",
        "name": "Vertical ground force",
        "tex": "F_z=M(g+\\ddot z_G)",
        "variables": "F_z total ground force, M mass",
        "units": "N",
        "conditions": "No other vertical external force",
        "example": "50 kg,600 N:2.19 m/s² upward",
        "significance": "Acceleration from GRF"
      }
    ],
    "practice": [
      {
        "id": "aml2070-gait-q1",
        "chapterId": "aml2070-gait",
        "type": "Numerical",
        "difficulty": "Intermediate",
        "marks": 5,
        "minutes": 8,
        "question": "Cadence 120 steps/min and mean step length .55 m: speed and stride period?",
        "hint": "Two steps per stride.",
        "answer": "Speed=1.10 m/s and stride period=1 s."
      },
      {
        "id": "aml2070-gait-q2",
        "chapterId": "aml2070-gait",
        "type": "Proof",
        "difficulty": "Advanced",
        "marks": 7,
        "minutes": 12,
        "question": "Prove mean total vertical ground reaction equals weight for steady periodic motion.",
        "hint": "Integrate momentum balance.",
        "answer": "Integral F_z dt−MgT=MΔv_z=0, so mean F_z=Mg."
      },
      {
        "id": "aml2070-gait-q3",
        "chapterId": "aml2070-gait",
        "type": "Data interpretation",
        "difficulty": "Intermediate",
        "marks": 6,
        "minutes": 10,
        "question": "Angle rises 20° across 10% of a 1.2 s cycle. Mean angular velocity?",
        "hint": "Convert phase to time.",
        "answer": "20°/.12 s=166.7°/s=2.91 rad/s."
      },
      {
        "id": "aml2070-gait-q4",
        "chapterId": "aml2070-gait",
        "type": "Conceptual",
        "difficulty": "Advanced",
        "marks": 5,
        "minutes": 8,
        "question": "Can positive upward velocity coexist with total vertical force below weight?",
        "hint": "Compare velocity with acceleration.",
        "answer": "Yes: acceleration is downward, but existing upward motion can continue while slowing."
      }
    ],
    "shortNotes": "Step and stride differ. Normalized phase requires time conversion for derivatives. Joint angles depend on coordinate conventions. COM is mass weighted; total GRF gives acceleration and average vertical GRF equals weight in a periodic cycle.",
    "visualPlan": "Gait timeline, segment coordinate graphic, aligned GRF and COM acceleration plots."
  },
  {
    "id": "aml2070-locomotion",
    "title": "Walking, running and locomotion dynamics",
    "source": "Ethier & Simmons ch. 10; Uchida & Delp chs. 2–3,11–12 companion listings https://learn.holomotion.tech/lectures/x/Lectures.htm. Original reduced-order models.",
    "status": "substantial-draft-review-pending",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "Simplify the system without losing the phenomenon"
      },
      {
        "kind": "text",
        "type": "Learning objectives",
        "value": "Derive an inverted-pendulum walking model, interpret mechanical energy exchange, analyze an ideal mass–spring stance, derive dimensionless Froude scaling, and distinguish net impulse from contact force impulse."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A model of locomotion does not need every anatomical detail to teach a particular principle. A point mass on a rigid leg shows gravitational energy exchange during stance; a compliant leg model shows storage and release of elastic energy. The models complement one another and neither constitutes a complete description of an actual person."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Inverted-pendulum approximation"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Represent the center of mass by point mass M on a massless rigid leg of length L above a stationary pivot. Define θ positive from upward vertical, with coordinates x=L sinθ and z=L cosθ. Its kinetic and potential energies are ½ML²θ̇² and MgL cosθ. Apply Lagrange's equation d/dt(∂T/∂θ̇)+∂V/∂θ=0:"
      },
      {
        "kind": "math",
        "value": "ML^2\\ddot\\theta-MgL\\sin\\theta=0,\\qquad\n\\ddot\\theta=(g/L)\\sin\\theta"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For small θ, θ̈≈(g/L)θ. The two modes are exp(±√(g/L)t). Hence the upright configuration is unstable in this passive ideal model. This differs fundamentally from an ordinary hanging pendulum. At the top of the arc potential energy is greatest; for fixed total energy, kinetic energy is smallest."
      },
      {
        "kind": "math",
        "value": "{\\cal E}=\\tfrac12ML^2\\dot\\theta^2+MgL\\cos\\theta=\\mathrm{constant}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "A synthetic model has L=1 m and speed 1.4 m/s at θ=30°. The speed squared at θ=0 would be 1.96−2(9.81)(1−cos30°)=−.668 m²/s². The negative result means that the ideal passive model lacks enough mechanical energy to reach the top. Do not take the absolute value; the target state is inaccessible with those initial conditions."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "When support changes between legs, the velocity direction must change. An ideal perfectly inelastic collision with a new rigid-leg constraint removes the incoming velocity component perpendicular to the new tangent. If the angle between incoming velocity and new tangent is β, retained speed is v cosβ and kinetic energy loss is ½Mv² sin²β. Active work may offset transition losses; this collision projection is an ideal mathematical model, not an exact law of human gait."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Dynamic similarity"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Inertial force scale Mv²/L divided by weight Mg gives the Froude number Fr=v²/(gL). Equal Fr for geometrically similar models indicates the same ratio of these scales, not identical muscular activity or gait."
      },
      {
        "kind": "math",
        "value": "\\mathrm{Fr}=v^2/(gL),\\qquad v=\\sqrt{\\mathrm{Fr}\\,gL}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "v=1.3 m/s and L=.9 m give Fr=.191. A similar model with L=.6 m at the same Fr has v=1.061 m/s. These are nondimensional scaling illustrations, not movement recommendations."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Mechanical or metabolic cost of transport can be expressed as C=E/(Mgd), where d is traveled distance and the definition of energy E must be explicit. Net mechanical work, positive work and metabolic energy are not generally equal. Energy exchange in an ideal pendulum does not imply zero biological energy expenditure."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Compliant spring–mass stance"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Take a vertical point mass with a linear compressive spring, x≥0 measured downward from its unloaded contact length. During contact Newton's equation is Mẍ=Mg−kx. Let ω=√(k/M), x_eq=Mg/k. Then y=x−x_eq satisfies ÿ+ω²y=0. For initial displacement x0 and velocity v0,"
      },
      {
        "kind": "math",
        "value": "x(t)=x_{\\rm eq}+(x_0-x_{\\rm eq})\\cos\\omega t+\\frac{v_0}{\\omega}\\sin\\omega t"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For contact starting at x0=0 with downward speed v0, maximum compression has zero speed. Conservation of energy gives ½Mv0²+Mgx_max=½kx_max². The quadratic has one positive root:"
      },
      {
        "kind": "math",
        "value": "x_{\\max}=\\frac{Mg+\\sqrt{M^2g^2+kMv_0^2}}{k}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "Synthetic M=10 kg,k=2000 N/m,v0=.5 m/s gives x_max=(98.1+√(98.1²+5000))/2000≈.1095 m. Peak spring force≈219 N. This is a purely educational mechanical calculation. The linear vertical model lacks horizontal motion, leg geometry, damping, active work and detailed tissue properties."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "When x reaches zero while moving upward, the compressive contact force becomes zero and the contact-phase equation ceases to apply. During ideal flight gravity is the only modeled force. The gravity-free contact half-cycle has duration π/ω, but gravity and initial velocity change that duration."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Impulse, work and model limits"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "With upward coordinate, momentum balance gives integral(F_z−Mg)dt=MΔv_z. The integral of F_z alone is ground-force impulse, not net impulse. Work instead depends on force dotted with displacement. Equal impulses do not guarantee equal work or peak force."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "A synthetic 10 kg mass experiences mean upward contact force 150 N for .2 s. Its net impulse is (150−98.1)×.2=10.38 N s and Δv_z=1.038 m/s. This follows from momentum, regardless of the detailed profile, provided the stated mean and duration are correct."
      },
      {
        "kind": "text",
        "type": "Exam insight",
        "value": "Specify contact regime and energy losses. In a reduced model the equations explain a mechanism, not every measured feature. Do not infer tissue loading or individual performance from point-mass models."
      },
      {
        "kind": "text",
        "type": "Exploration specification",
        "value": "Illustrate inverted pendulum arc and energy exchange, velocity projection at a support transition, and mass–spring compression versus time. Vary synthetic mass and stiffness; show exact contact termination and analytical limiting cases. Use no real-world activity instructions."
      }
    ],
    "sections": [
      [
        0,
        "Simplify the system without losing the phenomenon"
      ],
      [
        3,
        "Inverted-pendulum approximation"
      ],
      [
        10,
        "Dynamic similarity"
      ],
      [
        15,
        "Compliant spring–mass stance"
      ],
      [
        22,
        "Impulse, work and model limits"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-locomotion-f1",
        "chapterId": "aml2070-locomotion",
        "name": "Inverted pendulum",
        "tex": "\\ddot\\theta=(g/L)\\sin\\theta",
        "variables": "θ from upward vertical,L leg length",
        "units": "rad/s²",
        "conditions": "Point mass, rigid fixed pivot",
        "example": "Small θ: unstable",
        "significance": "Gravity-driven stance"
      },
      {
        "id": "aml2070-locomotion-f2",
        "chapterId": "aml2070-locomotion",
        "name": "Pendulum energy",
        "tex": "{\\cal E}=\\tfrac12 ML^2\\dot\\theta^2+MgL\\cos\\theta",
        "variables": "M,L,θ, angular velocity",
        "units": "J",
        "conditions": "No nonconservative work",
        "example": "Potential maximum at θ=0",
        "significance": "Energy exchange"
      },
      {
        "id": "aml2070-locomotion-f3",
        "chapterId": "aml2070-locomotion",
        "name": "Froude number",
        "tex": "\\mathrm{Fr}=v^2/(gL)",
        "variables": "v speed,L length",
        "units": "dimensionless",
        "conditions": "Gravity-based similarity",
        "example": "v=1.3,L=.9: .191",
        "significance": "Inertial/gravity ratio"
      },
      {
        "id": "aml2070-locomotion-f4",
        "chapterId": "aml2070-locomotion",
        "name": "Spring stance",
        "tex": "M\\ddot x=Mg-kx",
        "variables": "x compression,k stiffness",
        "units": "N",
        "conditions": "Linear vertical contact",
        "example": "x_eq=Mg/k",
        "significance": "Elastic storage"
      },
      {
        "id": "aml2070-locomotion-f5",
        "chapterId": "aml2070-locomotion",
        "name": "Maximum compression",
        "tex": "x_{\\max}=(Mg+\\sqrt{M^2g^2+kMv_0^2})/k",
        "variables": "M,k,g,v0",
        "units": "m",
        "conditions": "Initial x=0, conservative contact",
        "example": "10 kg,2000 N/m,.5 m/s: .1095 m",
        "significance": "Energy balance"
      },
      {
        "id": "aml2070-locomotion-f6",
        "chapterId": "aml2070-locomotion",
        "name": "Net impulse",
        "tex": "\\int(F_z-Mg)\\,dt=M\\Delta v_z",
        "variables": "Contact force and total mass",
        "units": "N s",
        "conditions": "No other vertical force",
        "example": "10.38 N s/10 kg=1.038 m/s",
        "significance": "Momentum change"
      }
    ],
    "practice": [
      {
        "id": "aml2070-locomotion-q1",
        "chapterId": "aml2070-locomotion",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 14,
        "question": "Derive the inverted pendulum equation and classify upright equilibrium.",
        "hint": "Use Lagrange's equation.",
        "answer": "ML²θ̈−MgLsinθ=0. Linearization has exponents ±√(g/L); unstable."
      },
      {
        "id": "aml2070-locomotion-q2",
        "chapterId": "aml2070-locomotion",
        "type": "Numerical",
        "difficulty": "Intermediate",
        "marks": 5,
        "minutes": 8,
        "question": "Models L=.8 and 1.2 m have equal Fr. If first v=1 m/s, find second.",
        "hint": "Equal v²/L.",
        "answer": "v=√1.5=1.225 m/s."
      },
      {
        "id": "aml2070-locomotion-q3",
        "chapterId": "aml2070-locomotion",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 12,
        "question": "Derive maximum compression for a vertical mass–spring model with x0=0.",
        "hint": "Energy at contact and turning point.",
        "answer": "½Mv0²+Mgx=½kx². Positive root [Mg+√(M²g²+kMv0²)]/k."
      },
      {
        "id": "aml2070-locomotion-q4",
        "chapterId": "aml2070-locomotion",
        "type": "Conceptual",
        "difficulty": "Advanced",
        "marks": 5,
        "minutes": 8,
        "question": "Equal net impulse but different force peaks: are all mechanical effects the same?",
        "hint": "Distinguish momentum from deformation.",
        "answer": "Momentum changes equal, but peak loads, tissue deformation and work can differ."
      }
    ],
    "shortNotes": "Walking pendulum exchanges kinetic and gravitational energy; passive upright is unstable. Fr compares inertia and weight. Spring–mass stance stores elastic energy. Distinguish contact and flight, impulse and work.",
    "visualPlan": "Inverted pendulum and energy, collision projection, Froude and vertical spring–mass model."
  }
];
