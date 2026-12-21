import {chapter} from './author.mjs';
export default chapter("mechanical",
"Holman 7e Ch. 5 §§5.2–5.5, Ch. 10 §§10.2–10.11; Nakra 4e Chs. 8–10, §4.6; Doebelin 4e Chs. 4–5 as background",
[
  [
    "displacement",
    0,
    "Concept",
    "Displacement is a relative geometric quantity",
    "Before choosing a displacement instrument, identify what moves, relative to which reference, in which direction and over what interval. A displacement of an instrument mount can be indistinguishable from specimen displacement if the reference is not stable. If you want a length rather than a change in length, define the endpoints and geometrical convention. Translational displacement, angular displacement and dimensional measurement use different scales and conversion models.\n\nA conceptual mechanical comparator converts a change in probe position into pointer movement. In a small-angle ideal lever, displacement x at arm length l₁ gives rotation θ≈x/l₁; pointer motion y≈l₂θ. Hence y/x≈l₂/l₁. Magnification increases pointer travel but does not automatically improve accuracy: bearing friction, backlash, alignment and loading affect the input. The small-angle approximation requires |θ|≪1; for exact geometry one may need sine or tangent instead. In Chapter 1 we derived the elastic loading model. If the measured object is compliant, the contact probe's force may change the desired displacement.\n\nA reading may also contain geometric error when the sensing axis is not aligned with the motion. For a rigid translation of magnitude x at angle θ to the sensor axis, an ideal projection sensor reads x cos θ. The relative shortfall is 1−cos θ≈θ²/2 for small θ measured in radians. A 2° misalignment gives approximately .061% shortfall. This is a cosine error; an offset between the measurement axis and a reference axis undergoing small angular motion can give a first-order Abbe-type error approximately hθ, where h is the offset. They are different mechanisms.\n\n$$\nx_{\\rm indicated}=x\\cos\\theta,\\qquad e_{\\rm offset}\\approx h\\theta.\n$$\n\nA vernier scale or micrometer uses a fine subdivision or screw displacement to estimate a length relative to a reference. Their nominal least count follows the geometry of scale divisions or screw pitch divided by subdivisions. Neither least count is a complete uncertainty estimate. Zero offset, scale calibration, thermal expansion and contact effects must be evaluated. Specific handling and laboratory procedure are governed by the instructor's manual.\n\nNoncontact principles include optical, capacitive and inductive sensing. Optical measurement can avoid probe loading but needs line of sight and a calibrated relation between optical quantity and position. Capacitive sensing is sensitive to gap and dielectric changes. LVDTs offer signed displacement after demodulation near null. The suitable instrument depends on the material, required range, uncertainty, bandwidth, environment and reference stability. The choice cannot be made by comparing catalogue resolution alone."
  ],
  [
    "optical",
    0,
    "Derivation",
    "Optical displacement, fringe counts and resolution",
    "An interference measurement compares optical phase along two paths. For an ideal reflected-beam displacement arrangement, moving a reflecting surface by Δx along the optical axis changes the round-trip path length by 2Δx. Optical phase change is 2π times path change divided by wavelength λ in the propagation medium. Therefore\n\n$$\n\\Delta\\phi=\\frac{4\\pi\\Delta x}{\\lambda},\\qquad \\Delta x=\\frac{\\lambda}{4\\pi}\\Delta\\phi.\n$$\n\nA full phase cycle 2π corresponds to λ/2 displacement. If N complete fringes and a fractional phase δφ are resolved, displacement magnitude with a known direction can be inferred from Nλ/2+λδφ/(4π). Counting alone may not reveal direction, and a missed fringe introduces a discrete error. The wavelength depends on the propagation medium, so air refractive index and environmental changes affect precision measurements. Alignment affects the projection onto the optical axis.\n\nFor synthetic wavelength 632.8 nm, 40 full fringes correspond to 12.656 μm. If the phase measurement adds .25 of a cycle, that adds .0791 μm, giving 12.7351 μm. This is the nominal displacement conversion; uncertainty from wavelength, direction, counting, alignment and phase resolution must be considered independently. The example is an ideal optical model, not a laser experiment procedure.\n\nA digital incremental encoder similarly converts a count to motion. If a rotation produces N_c counts per revolution (as defined by the decoder), angular increment is 2π/N_c rad per count. With a known lead p for a conceptual linear motion conversion, one revolution corresponds to p and count increment p/N_c. An absolute encoder encodes position directly within its range; an incremental one needs a reference and correct count accumulation. Backlash or slip between the measured shaft and the intended object can destroy the mechanical conversion even if counts are exact.\n\nCheckpoint: a display changes by 1 μm per count, but the mounting reference moves by 5 μm during a run. Can you claim 1 μm accuracy? No. The code interval measures resolution of an indicated coordinate, not the stability of the physical reference."
  ],
  [
    "force",
    1,
    "Derivation",
    "Force measurements: equilibrium and elastic conversion",
    "Force is not measured by reading mass unless the force model justifies that conversion. A balance compares forces or moments. For ideal static equilibrium of a lever with forces F₁,F₂ perpendicular to arms l₁,l₂, net moment vanishes: F₁l₁=F₂l₂. If F₂=m g under a known local gravitational acceleration and appropriate buoyancy corrections, infer F₁=m g l₂/l₁. The result assumes equilibrium, known lever geometry and negligible parasitic forces. A balance can be used to compare masses in a common gravitational field, where g cancels in an equal-arm comparison. A force standard and a mass comparison are different metrological tasks.\n\nAn elastic force element measures deformation. For an ideal axial member of uniform cross section A, length L and Young's modulus E, uniform stress is σ=F/A and strain ε=ΔL/L. Under small linear elastic deformation σ=Eε. Thus\n\n$$\nF=EA\\epsilon=\\frac{EA}{L}\\Delta L,\\qquad k_{\\rm axial}=EA/L.\n$$\n\nThis equation is a forward relation from force to deformation and inverse relation from measured strain to force. Its validity requires axial load, suitable geometry, small deformation and elastic behavior. A local gauge in a nonuniform stress field does not directly measure the average axial strain. Real load cells often use flexures designed for measurable strain at a practical force range and use calibration against reference loads instead of relying only on nominal E and A.\n\nFor a conceptual cantilever of length L, second moment I, rectangular cross section and small deflection under end force F, beam theory gives bending moment M(z)=F(L−z), curvature M/(EI). Integrating twice with clamped boundary conditions y(0)=y'(0)=0 yields y(L)=FL³/(3EI). Surface strain at distance c from the neutral axis has magnitude ε(z)=M(z)c/(EI). At the clamp ideal ε=FLc/(EI), so force can be inferred from local surface strain if the model applies. This is a useful supplementary link to solid mechanics; real fixtures and strain concentration require calibration.\n\n$$\ny(L)=\\frac{FL^3}{3EI},\\qquad |\\epsilon(0)|=\\frac{FLc}{EI}.\n$$\n\nA load cell converts mechanical deformation to resistance change, typically read through a bridge and conditioning stage. The complete calibrated sensitivity may be expressed in mV/V of excitation per rated input or as output units per newton. A rating is a specification, not a license to operate at that load without official procedures. For analysis, use the stated reference data and never infer safe loads from an ideal beam formula."
  ],
  [
    "force-example",
    1,
    "Worked example",
    "Compare strain-derived and calibration-derived force",
    "A synthetic axial element has A=50 mm², E=200 GPa and strain 150 microstrain. Convert A=50×10⁻⁶ m², E=200×10⁹ Pa, ε=150×10⁻⁶. Then EA=10⁷ N and F=1500 N. A gauge with GF=2 changes resistance fraction by 300×10⁻⁶. For an ideal quarter bridge with 5 V reference excitation, magnitude of output is 5×300×10⁻⁶/4=.000375 V=.375 mV. If the calibrated signal-conditioning gain is 400, the output magnitude becomes .15 V, assuming valid linear operation.\n\nNow imagine an independent load-cell calibration gives conditioned sensitivity .095 mV/N with offset 5 mV. An observed 150 mV corresponds to (150−5)/.095≈1526.3 N. The nominal elastic model gave 1500 N. The discrepancy can come from effective cross section, modulus, strain transfer, bridge calibration or offset. Which result should you report? Use the validated measurement model appropriate to the actual instrument, accounting for its reference uncertainty. Do not average incompatible results without a justified model.\n\nFor independent relative standard uncertainties of E=.5%, A=.8%, and ε=1.0%, the elastic model's relative uncertainty is √(.005²+.008²+.01²)=.01375=1.375%, giving about 20.6 N at 1500 N. If a calibration directly maps voltage to force, its uncertainty budget may already include some geometric and elastic effects. Do not add all nominal-model uncertainties again unless they are separate contributions.\n\nOther force measurement principles include elastic spring deflection, calibrated pressure acting on effective piston area (F≈pA), electromagnetic force balance and piezoelectric sensing for changing force. Hydraulic or pneumatic force estimation requires effective area and pressure calibration plus friction and dynamics; a piezoelectric instrument with finite leakage may lose static information. No pressure or electrical apparatus setup is specified here: these are conceptual comparisons, not lab instructions.\n\nThe strain explorer varies effective stiffness of an ideal axial element; compare strain response per force. The important observation is a trade-off: a stiffer element produces less deformation for the same force, so its transducer may need greater readout sensitivity, while actual suitability depends on range, dynamics and calibration."
  ],
  [
    "torsion",
    2,
    "Derivation",
    "Torque from a circular shaft and strain transformation",
    "Torque is the moment of a force about an axis: in vector form T=r×F, and the component about the shaft is the relevant rotational torque. An ideal torsion model for a solid circular shaft of radius R, length L and shear modulus G assumes uniform twist per length θ/L and linear elastic pure torsion. A material point at radius r has tangential displacement rθ, so shear strain γ(r)=rθ/L. Hooke's shear law gives shear stress τ(r)=G rθ/L. The elemental torque is r τ dA; integrate over the cross section:\n\n$$\nT=\\int_A r\\tau(r)dA=\\frac{G\\theta}{L}\\int_A r^2dA=\\frac{GJ\\theta}{L}.\n$$\n\nFor a solid circular cross section use dA=r dr dφ. Then J=∫₀^{2π}∫₀^R r³drdφ=πR⁴/2=πd⁴/32. A hollow circular shaft has J=π(R_o⁴−R_i⁴)/2. Substituting surface shear strain γ_R=Rθ/L gives\n\n$$\nT=\\frac{GJ}{R}\\gamma_R,\\qquad \\tau_R=\\frac{TR}{J}.\n$$\n\nThis derivation relies on circular-section torsion; noncircular warping changes the distribution and cannot in general be handled by simply substituting the polar area moment into the same stress formula.\n\nA surface resistive gauge measures normal strain along its axis, not shear strain directly. In coordinates z along shaft and circumferential direction θ, ideal pure torsion has ε_z=ε_θ=0 and engineering shear γ_zθ. For a direction inclined angle α to z, tensor transformation gives\n\n$$\n\\epsilon_\\alpha=\\epsilon_z\\cos^2\\alpha+\\epsilon_\\theta\\sin^2\\alpha+\\frac{\\gamma_{z\\theta}}2\\sin 2\\alpha.\n$$\n\nAt +45° and −45°, ideal pure shear produces ±γ/2. Their difference equals γ. This explains why opposed orientations distinguish torsion from some common normal-strain effects. For a general in-plane strain state, the sum of the two ±45° readings equals ε_z+ε_θ, while their difference equals γ. The bridge response depends on which gauges occupy which arms; use the signed four-arm equation from Chapter 7 rather than an assumed multiplier.\n\nExample: radius .01 m, G=80 GPa, measured ideal surface shear strain .0004. J=π(0.01)⁴/2≈1.5708×10⁻⁸ m⁴. Then T≈50.27 N·m. The ±45° normal strains are ±200 microstrain. A 1% radius error has strong influence: for a solid circular shaft GJ/R∝R³. Under independent inputs, relative torque uncertainty from radius alone is approximately 3%. The exact instrument must account for gauge placement, bending, temperature and calibration."
  ],
  [
    "power",
    2,
    "Concept",
    "Power and dynamometers: a torque reading is only half the result",
    "Mechanical work for a shaft is dW=T dθ, with consistent signs. Power is the time derivative P=T dθ/dt=Tω. If N is rotational speed in revolutions per minute, ω=2πN/60 rad/s, so P=2πNT/60 W when T is N·m. This is a mechanical relation; electrical input power need not equal shaft output power because losses and efficiency intervene.\n\nA transmission dynamometer estimates torque transmitted through a shaft or calibrated elastic element while power continues through the system. A conceptual absorption dynamometer infers a resisting torque from the reaction force at a known perpendicular moment arm; the absorbed shaft power is the product of resisting torque magnitude and angular speed. A driving dynamometer can impose or measure driving torque. Real instruments have inertia, loss, calibration and transient effects. These descriptions identify measurement principles, not operating procedures or equipment settings.\n\nFor a reaction force measured along a perpendicular moment arm l, torque magnitude is T=Fl. If force makes angle α with the arm, magnitude is rF sin α; using Fl without perpendicular geometry can introduce a systematic error. If a reaction is inferred from two force readings, propagate their difference and any shared offset.\n\nA synthetic system records T=20 N·m and N=900 rpm. ω=30π≈94.248 rad/s, P≈1885 W. With independent standard uncertainties u_T=.3 N·m and u_N=9 rpm, relative u_P=√(.015²+.01²)=.01803, giving u_P≈34.0 W. If torque and speed are measured at different times while the shaft changes speed, the product may not represent instantaneous power.\n\nFor time-varying signals, average power is\n\n$$\n\\bar P=\\frac1{\\Delta t}\\int_{t_0}^{t_0+\\Delta t}T(t)\\omega(t)dt.\n$$\n\nIn general, average of product equals product of means plus covariance over the averaging interval. If T=T₀+A cos ω₀t and shaft speed Ω=Ω₀+B cos(ω₀t+φ), averaging over an integer number of periods yields T₀Ω₀+(AB/2)cosφ. A time synchronization error changes estimated φ and therefore average power. This is a direct connection to dynamic response and DAQ. Use synchronized measurements and appropriate bandwidth when the product is the desired quantity.\n\nCheckpoint: if average torque and average speed are known but their fluctuations are correlated, is their product sufficient to compute average power? No; covariance term must be known or justified negligible."
  ],
  [
    "selection",
    3,
    "Engineering application",
    "Selecting mechanical instrumentation with a defensible uncertainty model",
    "Suppose a conceptual engineering analysis requires displacement and force on a compliant component. A contact sensor may have excellent nominal resolution but may alter the displacement under study. A noncontact optical sensor may avoid loading but require careful reference alignment. A force inferred from local strain may be sensitive to bending or eccentric loading. The choice should begin with the required measurands, operating range, relevant dynamic bandwidth and allowable uncertainty.\n\nFor displacement, identify the reference and geometric alignment; compare direct scale, LVDT, capacitive and optical principles. For force, identify whether equilibrium comparison, elastic response, pressure-area conversion or dynamic transduction is appropriate. For torque, distinguish torque due to perpendicular force from shaft torsion inference; consider bending cross-sensitivity and local strain orientation. For power, establish whether instantaneous or averaged mechanical power is needed and whether torque and angular speed are synchronized.\n\nExample: a synthetic torque inferred from strain has relative uncertainties u_G/G=.8%, u_R/R=.4%, and u_γ/γ=1.5%, mutually uncorrelated. Because T∝GR³γ for a solid circular shaft, the relative contribution from radius is 1.2%, not .4%. Combined relative uncertainty is √(.008²+.012²+.015²)=.02081=2.08%. If radius is known exactly but gauge calibration is uncertain, the budget changes accordingly. If two strain gauges share temperature variation, subtracting their readings may cancel common effects, but imperfect matching leaves residual error.\n\nCalibration can identify actual force or torque sensitivity directly under representative conditions, reducing dependence on nominal geometry but not eliminating uncertainty. Validate the response under relevant load directions and conditions, track drift and hysteresis, and avoid claiming data outside the calibrated range. Keep the original readings and model parameters separate.\n\nExam strategy: draw the mechanical principle (reference length, force balance, bending, torsion or reaction arm), derive the governing relation with units, identify the sensor's actual measured quantity, and propagate uncertainty. If using ideal theory, state the assumptions. For laboratory work, the official supervised experimental procedure governs setup and allowable conditions; the diagrams and simulated data here are educational only."
  ]
],
[
  [
    "cosine",
    "Cosine alignment error",
    "x_{\\rm ind}/x=\\cos\\theta",
    "x true translation, θ angle to sensing axis",
    "dimensionless",
    "projection measurement, rigid translation",
    "θ=2° gives ≈.061% shortfall"
  ],
  [
    "fringe",
    "Ideal reflected interferometer phase",
    "\\Delta x=\\lambda\\Delta\\phi/(4\\pi)",
    "λ wavelength in medium, Δφ signed phase change",
    "m",
    "ideal reflected path, known phase unwrapping",
    "one 2π fringe gives λ/2"
  ],
  [
    "encoder",
    "Angular encoder increment",
    "\\Delta\\theta=2\\pi/N_c",
    "Nc defined counts per revolution",
    "rad",
    "ideal calibrated incremental encoder",
    "Nc=1024 gives .006136 rad"
  ],
  [
    "axial",
    "Ideal axial stiffness",
    "k=EA/L",
    "E Young modulus, A area, L length",
    "N/m",
    "uniform axial linear elastic element",
    "EA=10⁷ N,L=.1 m gives 10⁸ N/m"
  ],
  [
    "beam",
    "Cantilever end deflection",
    "\\delta=FL^3/(3EI)",
    "F end load, L length, E modulus,I second moment",
    "m",
    "small deflection, ideal clamped slender beam; supporting mechanics",
    "doubling L gives eightfold deflection"
  ],
  [
    "torsionJ",
    "Solid circular polar second moment",
    "J=\\pi R^4/2=\\pi d^4/32",
    "R radius; d diameter",
    "m⁴",
    "solid circular cross-section",
    "R=.01 m gives 1.571×10⁻⁸ m⁴"
  ],
  [
    "strain-transform",
    "Normal strain in an inclined direction",
    "\\epsilon_\\alpha=\\epsilon_z\\cos^2\\alpha+\\epsilon_\\theta\\sin^2\\alpha+\\tfrac12\\gamma_{z\\theta}\\sin2\\alpha",
    "εz,εθ normal strains; γ engineering shear; α angle",
    "dimensionless",
    "small plane strain transformation",
    "pure shear γ=.0004 at ±45° gives ±.0002"
  ],
  [
    "average-power",
    "Time-averaged shaft power",
    "\\bar P=\\overline{T\\omega}=\\bar T\\bar\\omega+\\operatorname{Cov}_t(T,\\omega)",
    "T torque; ω angular speed; time averaging covariance",
    "W",
    "synchronized measurements over same interval",
    "sinusoids add AB cosφ/2"
  ]
],
[
  [
    "alignment",
    "Numerical",
    "Intermediate",
    5,
    "A projection sensor is misaligned by 3° when actual translation is 10 mm. Find indicated length and error.",
    "Use cosine, convert to radians for approximation.",
    "10 cos3°=9.98630 mm; signed error −.01370 mm. Small-angle prediction −10(π/60)²/2≈−.01371 mm."
  ],
  [
    "fringe",
    "Numerical",
    "Intermediate",
    5,
    "An ideal reflected interferometer at λ=600 nm observes 25 full cycles plus phase π/2. Find displacement with known positive direction.",
    "One full fringe λ/2; fractional cycle 1/4.",
    "(25+.25)×300 nm=7575 nm=7.575 μm. Assumes phase unwrapping, no missed cycles, known medium."
  ],
  [
    "balance",
    "Derivation",
    "Intermediate",
    6,
    "Derive force ratio for an ideal static balance with perpendicular forces and arms l1,l2. State limits.",
    "Take moments about pivot.",
    "F1 l1−F2 l2=0, F1=F2 l2/l1. Requires equilibrium, known lever arms and negligible parasitic moments; if F2=mg, local g and reference conditions enter."
  ],
  [
    "axial",
    "Numerical",
    "Intermediate",
    6,
    "Axial specimen E=70 GPa, A=100 mm², measured strain 250 microstrain. Find force and quarter-bridge voltage magnitude for GF=2, Vex=4 V.",
    "Use EAε and Vex GF ε/4.",
    "EA=7×10⁶ N, F=1750 N. Ideal bridge |V|=4×2×.00025/4=.0005 V=.5 mV."
  ],
  [
    "beam",
    "Derivation",
    "Advanced",
    8,
    "Supplementary: derive cantilever end deflection under end force from EI y''=F(L−z) and clamped conditions.",
    "Integrate twice.",
    "EI y'=F(Lz−z²/2), EI y=F(Lz²/2−z³/6), y(L)=FL³/(3EI). Sign depends on chosen deflection convention."
  ],
  [
    "torsion",
    "Proof",
    "Advanced",
    8,
    "Derive T=GJθ/L for a circular shaft and J for an annulus.",
    "Use shear strain rθ/L and integrate rτ over area.",
    "τ=G rθ/L, T=Gθ/L∫r²dA. In polar coordinates J=2π∫Ri^Ro r³dr=π(Ro⁴−Ri⁴)/2. Assumes circular section, uniform twist and linear elasticity."
  ],
  [
    "strain",
    "Derivation",
    "Advanced",
    7,
    "Explain why difference of ideal ±45° normal strains gives engineering shear even with nonzero normal strains.",
    "Apply transformation to both directions.",
    "At ±45°, ε±=(εz+εθ)/2±γ/2; subtract gives γ, sum gives εz+εθ. Assumes same local state and correct orientations."
  ],
  [
    "torque-u",
    "Numerical",
    "Advanced",
    6,
    "Solid-shaft torque T∝GR³γ. Independent relative SDs 1%, .5%, 2%. Find relative torque SD.",
    "Radius sensitivity exponent 3.",
    "√(.01²+.015²+.02²)=.02693=2.693%. Radius contributes 1.5%, not .5%."
  ],
  [
    "power",
    "Numerical",
    "Intermediate",
    5,
    "T=15 N·m at 1200 rpm. Compute shaft power and uncertainty if uT=.2 N·m and uN=12 rpm independent.",
    "Convert rpm to rad/s then RSS.",
    "ω=40π≈125.664, P≈1884.96 W. Relative u=√((.2/15)²+.01²)=.016667, u≈31.42 W."
  ],
  [
    "average",
    "Derivation",
    "Advanced",
    8,
    "Over full periods T=10+2cos t and Ω=100+5cos(t+π/3). Compute mean power and compare product of means.",
    "Use product-to-sum and average sinusoidal terms.",
    "Mean product=1000+(2×5/2)cos(π/3)=1002.5 W. Product of means 1000 W neglects fluctuation covariance."
  ],
  [
    "selection",
    "Engineering application",
    "Advanced",
    6,
    "A compliant specimen is measured by a contact displacement probe and load cell. Name key error mechanisms and a better validation strategy.",
    "Separate reference, loading, calibration and cross-sensitivity.",
    "Probe may deform specimen, mount may move, load cell may respond to bending and temperature. Compare a validated noncontact reference or appropriate calibration, check alignment and relevant dynamic behavior, keep raw data and propagate reference uncertainty."
  ]
],
[[0,"Projection alignment error","Angle (degrees)",0,10,0.5,3,0,20,0,20,(x,a)=>x*Math.cos(a*Math.PI/180),"True displacement (mm)","Indicated displacement (mm)","Ideal projection model. Changing alignment alters scale; the effect grows with displacement."],
[1,"Elastic strain per force","Axial stiffness EA (MN)",2,20,0.5,10,0,2000,0,1000,(F,a)=>F/a,"Force (N)","Strain (microstrain)","Synthetic uniform axial model ε=F/(EA). Lower EA increases strain per force, not necessarily accuracy."],
[2,"Torsion strain orientation","Surface engineering shear (microstrain)",100,800,25,400,-90,90,-400,400,(x,a)=>.5*a*Math.sin(2*x*Math.PI/180),"Gauge angle (degrees)","Normal strain (microstrain)","Pure shear model. ±45° readings have opposite signs and largest magnitude; subtract to estimate γ."],
[2,"Shaft power at variable speed","Torque (N m)",5,30,1,15,0,2000,0,6500,(n,a)=>2*Math.PI*n*a/60,"Speed (rpm)","Power (W)","Synthetic constant torque model; power is linear in speed. If torque varies, average the synchronized product."],
[3,"Relative torque uncertainty from radius","Relative radius SD (%)",0,2,0.1,0.5,0,3,0,7,(x,a)=>Math.hypot(1,3*a,x),"Relative strain SD (%)","Relative torque SD (%)","G uncertainty fixed at 1%; independent inputs. Radius contributes three times its relative SD for a solid shaft."]],
[
  "Define reference and direction; distinguish alignment, resolution and loading.",
  "Use equilibrium or calibrated elastic models with stated assumptions.",
  "Circular torsion: integrate rτ, use J and surface shear; ±45° strains reveal γ.",
  "Power is Tω, and mean power is mean synchronized product.",
  "Calibration and uncertainty must match actual geometry and range; supervised laboratory procedures govern equipment."
]);
