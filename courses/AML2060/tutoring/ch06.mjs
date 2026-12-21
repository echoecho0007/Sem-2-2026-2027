import {chapter} from './author.mjs';
export default chapter("dynamics",
"Holman 7e §§2.7–2.9; Nakra 4e §§3.1–3.5, 3.7; Doebelin 4e Ch. 3 as background only",
[
  [
    "physical",
    0,
    "Concept",
    "Why a static calibration cannot describe a changing input",
    "Imagine an ideal temperature instrument that reads the correct temperature after equilibrium but takes time to approach it. At the instant the environmental temperature changes, the sensor cannot change its own thermal energy infinitely quickly. Its output therefore depends on past inputs. Static calibration tells us the final relation; dynamics tells us how the instrument approaches that relation and how changing inputs are distorted.\n\nWe model a measurement instrument using a governing equation derived from physical laws. A linear time-invariant lumped model has constant coefficients:\n\n$$\na_n y^{(n)}+\\cdots+a_1\\dot y+a_0y=b_m x^{(m)}+\\cdots+b_0x.\n$$\n\nHere x(t) is the physical input and y(t) the indication. Coefficients have units that make every term consistent. The highest nonzero derivative of y determines the differential-equation order. With zero initial conditions the Laplace transform of y' is sY(s), so the transfer function is\n\n$$\nH(s)=\\frac{Y(s)}{X(s)}=\\frac{\\sum_{k=0}^{m}b_ks^k}{\\sum_{j=0}^{n}a_js^j}.\n$$\n\nFor nonzero initial conditions the transform of y' is sY−y(0), and an additional natural response appears. The transfer function characterizes zero-state input-output behavior; it does not erase stored energy. Stable natural modes decay in time. The static gain K=H(0), where it exists for a stable system, is output/input. A zero-order ideal instrument y=Kx responds instantaneously, a useful approximation only when input changes slowly relative to instrument bandwidth.\n\nA conceptual thermal sensor illustrates how an equation arises. Let its lumped thermal capacitance be C (J/K) and conductance to a uniform environment be G (W/K). Energy balance gives stored energy rate C dT/dt=G(T_env−T). Divide by G to get τ T'+T=T_env with τ=C/G in seconds. The assumptions are spatially uniform sensor temperature, constant parameters and a single dominant heat-transfer path. If internal temperature gradients matter, more states or a distributed model are necessary. No physical experiment procedure is implied.\n\nCheckpoint: two sensors with identical static gain may have very different time constants. Agreement in a final reading cannot establish agreement during a transient."
  ],
  [
    "first-step",
    1,
    "Derivation",
    "First-order instrument: arbitrary input and step response",
    "Start from τ y'+y=Kx with τ>0. Divide by τ and multiply by integrating factor e^{t/τ}. The left side becomes a product derivative:\n\n$$\n\\frac{d}{dt}(e^{t/\\tau}y)=\\frac K\\tau e^{t/\\tau}x(t).\n$$\n\nIntegrate from zero to t, solve for y(t), and keep the initial condition y₀:\n\n$$\ny(t)=y_0e^{-t/\\tau}+\\frac K\\tau\\int_0^t e^{-(t-v)/\\tau}x(v)\\,dv.\n$$\n\nThis is the convolution form plus natural response. It shows that old input values are weighted exponentially less than recent ones. For a step input x=A for t≥0, integrate e^{v/τ} explicitly. The result is y=KA+(y₀−KA)e^{-t/τ}. From zero initial output, normalized response y/(KA)=1−e^{-t/τ}, provided KA≠0.\n\nThe time constant is the time for the remaining deviation from final value to fall to e^{-1}=.3679 of its initial magnitude. At one τ the response reaches 63.2%; at two τ 86.5%; at three τ 95.0%; at five τ 99.33%. For a fractional settling tolerance ε, solve e^{-t/τ}≤ε to obtain t≥τ ln(1/ε). The 2% settling time is about 3.912τ, not exactly 4τ. The 10–90% rise time is τ ln9≈2.197τ.\n\nThe slope immediately after a zero-initial step is KA/τ. The tangent at the origin reaches the final value at t=τ, a geometric interpretation of the time constant for ideal first-order data. If the input is a finite pulse of duration T, represent it as the difference of two steps; for t≥T, the response is KA(1−e^{-T/τ})e^{-(t−T)/τ}. The instrument can miss a short pulse's true amplitude when T≪τ. This is an important distinction between static sensitivity and temporal fidelity.\n\nWorked example: a synthetic sensor with τ=.8 s and gain 1 receives a 20-unit step from zero. At t=.8 s, y=12.64; at 2.4 s, y=19.00. To reach within .2 units of the final value (1%), require t≥.8 ln100=3.684 s. Read the time-response plot in normalized coordinates and verify the same percentage is obtained at the same t/τ for different τ."
  ],
  [
    "first-inputs",
    1,
    "Derivation",
    "Ramp, sinusoid and dynamic error",
    "For ramp x(t)=at, with y(0)=0, substitute into the convolution integral or try a particular solution y_p=At+B. Comparing τ A+At+B=Kat gives A=Ka and B=−Kaτ. Add natural response C e^{-t/τ}, enforce y(0)=0 so C=Kaτ:\n\n$$\ny(t)=Ka[t-\\tau(1-e^{-t/\\tau})].\n$$\n\nThe desired quasi-static output is Kat. Define dynamic deviation e_d=Kx−y=Kaτ(1−e^{-t/τ}), which tends to Kaτ. Thus a constant ramp has a constant steady lag in output units, even though input keeps increasing. Dividing by Ka when nonzero gives an equivalent time delay τ for a steady ramp. This is not a universal pure time-delay model for arbitrary inputs.\n\nFor x=A cos ωt, write the complex forcing A e^{iωt}. Seek y_p=B e^{iωt}. Substitution gives (1+iωτ)B=KA. The physical steady response is the real part:\n\n$$\ny_{\\mathrm{ss}}(t)=\\frac{KA}{\\sqrt{1+(\\omega\\tau)^2}}\\cos(\\omega t-\\tan^{-1}(\\omega\\tau))\n$$\n\nfor positive K. The transient depends on initial conditions and decays; it must not be confused with the steady sinusoid. At ωτ=1 the magnitude ratio is 1/√2≈.707, phase −45°, and gain change 20 log₁₀(.707)=−3.010 dB. At high frequency the amplitude ratio falls approximately as 1/(ωτ) and the phase tends to −90°. At low frequency it approaches one with small phase lag.\n\nIf the specification allows at most 5% steady amplitude attenuation, require 1/√(1+(ωτ)²)≥.95. Squaring and rearranging gives ωτ≤√(.95^{-2}−1)≈.3287. For a 2 Hz signal, τ≤.3287/(4π)=.02616 s. This criterion does not bound phase error; a phase requirement may be more stringent. An instrument's quoted bandwidth alone is insufficient unless the permitted amplitude and phase distortion are stated.\n\nA frequency-response plot displays magnitude ratio versus ω or normalized ωτ, and another plot phase. A Bode representation uses logarithmic frequency and gain in decibels; a tenfold increase far above cutoff gives approximately −20 dB for one pole. Zero-frequency gain in dB is 20 log₁₀|K| (use dimensionless gain ratio when K is dimensional). The graph can be understood directly from the transfer function."
  ],
  [
    "second-model",
    2,
    "Derivation",
    "Second-order instrument from mass, stiffness and damping",
    "Consider a conceptual force-sensitive elastic element modeled by one mass m, viscous damping c and stiffness k. Newton's law is m y''=F−c y'−ky, with y displacement. Rearrangement and division by k give\n\n$$\n\\frac{m}{k}y''+\\frac{c}{k}y'+y=\\frac1k F.\n$$\n\nDefine ω_n=√(k/m) in rad/s, ζ=c/(2√(km)) dimensionless, and K=1/k in m/N for this model. Then\n\n$$\ny''+2\\zeta\\omega_n y'+\\omega_n^2y=K\\omega_n^2x,\\qquad\nH(s)=\\frac{K\\omega_n^2}{s^2+2\\zeta\\omega_ns+\\omega_n^2}.\n$$\n\nThe characteristic equation has roots s₁,₂=−ζω_n±ω_n√(ζ²−1). For 0<ζ<1, roots are complex conjugates and the homogeneous response is e^{-ζω_n t}(C cos ω_dt+D sin ω_dt), where ω_d=ω_n√(1−ζ²). For ζ=1, repeated root yields (C+Dt)e^{-ω_n t}. For ζ>1, two distinct real negative roots give C e^{s₁t}+D e^{s₂t}. For ζ=0 the ideal model is undamped and natural oscillation persists; for ζ<0 it is unstable. In a measurement instrument positive damping is normally intended, but stability must follow from the model rather than an assumed label.\n\nPhysically m stores kinetic energy, k stores elastic energy, and c dissipates energy. Multiplying the unforced equation by y' yields d/dt[(m/2)y'²+(k/2)y²]=−c y'²≤0 for c≥0. This energy argument explains decay with positive damping and why ζ controls transient oscillation. It is a single-degree-of-freedom idealization; flexible structures with several modes require higher-order models.\n\nFor synthetic m=.2 kg, k=500 N/m, c=4 N·s/m, ω_n=50 rad/s and ζ=4/(2√100)=.2. Static gain is .002 m/N. The damped frequency is approximately 48.99 rad/s, while the decay envelope time scale is 1/(ζω_n)=.1 s. The natural frequency and decay rate describe different physical aspects. Increasing damping at fixed stiffness/mass reduces oscillation; sufficiently large damping creates a slow overdamped pole."
  ],
  [
    "second-step",
    2,
    "Derivation",
    "Step response in all damping regimes",
    "For a step x=A from zero initial output and velocity, the particular solution is KA. Define normalized response z=y/(KA). In the underdamped case z=1+e^{-ζω_n t}(C cos ω_dt+D sin ω_dt). At t=0, z=0 gives C=−1. Differentiating at zero and imposing z'=0 gives D=−ζω_n/ω_d. Thus\n\n$$\nz(t)=1-e^{-\\zeta\\omega_nt}\\left[\\cos(\\omega_dt)+\\frac{\\zeta}{\\sqrt{1-\\zeta^2}}\\sin(\\omega_dt)\\right].\n$$\n\nDifferentiate carefully: cosine terms cancel and z'=ω_n² e^{-ζω_n t} sin(ω_dt)/ω_d. The first nonzero peak therefore occurs at t_p=π/ω_d. Substitute cosπ=−1, sinπ=0 to obtain fractional overshoot M_p=exp[−πζ/√(1−ζ²)]. Percent overshoot is 100M_p. For ζ=.5, M_p=.1630, not 16.3 output units; it is 16.3% relative to the step's final output magnitude.\n\nFor critical damping ζ=1, use z=1+(C+Dt)e^{-ω_n t}. Initial z=0 gives C=−1; z'=0 gives D=−ω_n. Therefore\n\n$$\nz_{\\mathrm{crit}}(t)=1-(1+\\omega_nt)e^{-\\omega_nt}.\n$$\n\nFor ζ>1 with real roots s₁≠s₂, z=1+C e^{s₁t}+D e^{s₂t}. From C+D=−1 and s₁C+s₂D=0, solve C=s₂/(s₁−s₂), D=−s₁/(s₁−s₂):\n\n$$\nz_{\\mathrm{over}}(t)=1+\\frac{s_2e^{s_1t}-s_1e^{s_2t}}{s_1-s_2}.\n$$\n\nBoth critically damped and overdamped ideal step responses are monotone for the stated zero initial conditions. At very large ζ, the slower root is approximately −ω_n/(2ζ), so heavy damping can make the response sluggish. Critical damping eliminates oscillatory overshoot without introducing the very slow pole of extreme overdamping, but performance criteria may favor a small allowed overshoot.\n\nA sufficient underdamped settling bound follows from |cos θ+ζ/√(1−ζ²) sin θ|≤1/√(1−ζ²). Require e^{-ζω_n t}/√(1−ζ²)≤ε. Then t≥ln[1/(ε√(1−ζ²))]/(ζω_n). The familiar 4/(ζω_n) approximation for 2% settling ignores the prefactor and is not exact, especially near critical damping. Use the actual response or a stated approximation.\n\nFor ω_n=10 rad/s, ζ=.4, ω_d≈9.165, peak time .3428 s, overshoot ≈25.38%. The envelope decays with exponent 4t. A critically damped sensor with the same ω_n has no overshoot but reaches 90% at approximately ω_n t=3.89. Compare the all-regime slider around ζ=1; the formula changes form but the physical response changes continuously."
  ],
  [
    "second-inputs",
    3,
    "Derivation",
    "Ramp and sinusoid for second-order systems",
    "For a ramp x=at, try y_p=At+B. Substitution into y''+2ζω_n y'+ω_n² y=Kω_n² at gives A=Ka and B=−2ζKa/ω_n. Thus for a stable instrument the steady dynamic lag is 2ζKa/ω_n. For 0<ζ<1, the full zero-initial response is\n\n$$\ny(t)=Ka\\!\\left[t-\\frac{2\\zeta}{\\omega_n}+e^{-\\zeta\\omega_nt}\n\\left(\\frac{2\\zeta}{\\omega_n}\\cos\\omega_dt+\n\\frac{2\\zeta^2-1}{\\omega_d}\\sin\\omega_dt\\right)\\right].\n$$\n\nDerivation: use y_p above and add e^{-ζω_n t}(C cos+D sin); y(0)=0 fixes C=2ζKa/ω_n, and y'(0)=0 gives D=Ka(2ζ²−1)/ω_d. For critical and overdamped cases use the corresponding natural modes and the same two initial-condition equations. The ramp lag is not valid for undamped oscillation that does not decay.\n\nFor harmonic forcing, substitute s=iω into H. With r=ω/ω_n,\n\n$$\n\\frac{H(i\\omega)}K=\\frac1{1-r^2+i2\\zeta r},\\qquad\nM(r)=\\frac1{\\sqrt{(1-r^2)^2+(2\\zeta r)^2}}.\n$$\n\nPhase equals −atan2(2ζr,1−r²) for positive K. The two-argument arctangent is essential above r=1 because the real part of the denominator becomes negative. At r=1, M=1/(2ζ) and phase −90°. As r→∞, M≈1/r² and phase approaches −180° for positive damping.\n\nTo find a resonant peak, minimize the squared denominator D=1+(4ζ²−2)r²+r⁴. Differentiate D'=4r(r²+2ζ²−1). A positive stationary point exists only if ζ<1/√2. Then r_p=√(1−2ζ²) and M_p=1/[2ζ√(1−ζ²)]. This is the frequency-response resonant peak, not the time-domain step overshoot M_p used in the previous lesson; distinguish notation by context. For ζ≥1/√2 the magnitude decreases from its DC value without a nonzero-frequency peak.\n\nExample: ζ=.25 gives r_p≈.9354, resonant magnitude ≈2.066, while at r=1 magnitude=2.0. A rapidly varying input near resonance can be amplified, so a sensor does not always merely attenuate fluctuations. Compare magnitude and phase curves for ζ=.2 and ζ=.8. The same natural frequency can give substantially different waveform distortion."
  ],
  [
    "higher-compensation",
    3,
    "Concept",
    "Higher-order systems and compensation without pretending noise disappears",
    "An instrument chain may contain a sensing element, conditioning filter and readout, each with dynamics. For independent cascaded LTI stages with no loading between them and zero initial conditions, outputs multiply in Laplace form: H_total=H₁H₂… . Pole orders generally add unless there is exact cancellation. For two identical first-order stages with time constant τ and total DC gain K, H=K/(1+sτ)². Inverse transform of the step response gives\n\n$$\ny/(KA)=1-(1+t/\\tau)e^{-t/\\tau}.\n$$\n\nThis is the critically damped shape in normalized time, illustrating how a cascade can be modeled as higher order. At ωτ=1 each stage contributes 1/√2 magnitude and −45° phase, so total magnitude is .5 and phase −90°. A single-stage correction cannot fully compensate an unmodeled second stage.\n\nDynamic compensation attempts to improve effective response over the required frequency band. If an ideal first-order sensor satisfies τy'+y=Kx, an ideal inverse is x̂=(y+τy')/K. This follows directly from its governing equation. However differentiation amplifies high-frequency noise. For output noise n(t)=A_n cos Ωt, the inverse multiplies its amplitude by √(1+(Ωτ)²)/|K|, which grows without bound. An exact inverse is not automatically a useful instrument.\n\nOne realizable conceptual compensator is\n\n$$\nC(s)=\\frac{1+s\\tau}{K(1+s\\tau_f)},\\qquad H(s)C(s)=\\frac1{1+s\\tau_f}.\n$$\n\nWith exact known τ and τ_f>0 this yields a faster first-order overall response if τ_f<τ. Its high-frequency compensator gain is bounded by τ/(|K|τ_f), but it may still amplify noise significantly. Parameter mismatch leaves a residual pole-zero pair. For a sensor with actual τ_a and nominal τ used in correction, the product becomes (1+sτ)/[(1+sτ_a)(1+sτ_f)]. The nominal cancellation is no longer exact.\n\nAlternative strategies include choosing a naturally faster sensor, reducing signal bandwidth to what the instrument can faithfully track, calibrated dynamic correction, or estimating the input with a model incorporating noise. Each trades temporal resolution, noise and uncertainty. Compensation does not recover information lost through saturation, aliasing or an unobservable mode. The chapter's numerical explorations are conceptual and simulated; physical instrumentation must follow supervised procedures.\n\nExam synthesis: derive the instrument equation from energy or force balance; identify K, τ or ω_n,ζ; apply correct initial conditions; distinguish natural and forced responses; check limits t=0,t→∞ and ω→0,∞; express amplitude and phase distortion; justify any compensation and its limitations."
  ]
],
[
  [
    "settle1",
    "First-order settling time",
    "t_s=\\tau\\ln(1/\\varepsilon)",
    "τ time constant; ε remaining fractional tolerance",
    "s",
    "ideal first-order step from equilibrium, 0<ε<1",
    "2% requires 3.912τ"
  ],
  [
    "ramp1",
    "First-order ramp response",
    "y=Ka[t-\\tau(1-e^{-t/\\tau})]",
    "a ramp slope; K gain; τ time constant",
    "output units",
    "zero initial output; ramp input",
    "long-time lag Kaτ"
  ],
  [
    "omega",
    "Natural frequency and damping ratio",
    "\\omega_n=\\sqrt{k/m},\\quad\\zeta=c/(2\\sqrt{km})",
    "m mass; k stiffness; c viscous damping",
    "rad/s; dimensionless",
    "single linear mass-spring-damper",
    "m=.2,k=500,c=4 gives 50 rad/s,.2"
  ],
  [
    "critical",
    "Critical-damping step",
    "y/(KA)=1-(1+\\omega_nt)e^{-\\omega_nt}",
    "K static gain; A step amplitude; ωn natural frequency",
    "dimensionless",
    "ζ=1, zero initial conditions",
    "ωnt=1 gives 1−2/e"
  ],
  [
    "peak",
    "Underdamped peak time",
    "t_p=\\pi/(\\omega_n\\sqrt{1-\\zeta^2})",
    "ωn natural frequency; ζ damping ratio",
    "s",
    "0<ζ<1, zero initial step",
    "ωn=10,ζ=.5 gives .3628 s"
  ],
  [
    "ramp2",
    "Second-order steady ramp lag",
    "e_{\\mathrm{ss}}=2\\zeta Ka/\\omega_n",
    "K gain; a ramp slope; ζ damping; ωn natural frequency",
    "output units",
    "stable system, ramp input",
    "K=1,a=2,ζ=.5,ωn=10 gives .2"
  ],
  [
    "mag2",
    "Second-order harmonic magnitude ratio",
    "M=[(1-r^2)^2+(2\\zeta r)^2]^{-1/2}",
    "r=ω/ωn; ζ damping",
    "dimensionless",
    "stable steady response",
    "r=1,ζ=.25 gives 2"
  ],
  [
    "resonance",
    "Second-order resonant frequency",
    "\\omega_p=\\omega_n\\sqrt{1-2\\zeta^2}",
    "ωn natural frequency; ζ damping",
    "rad/s",
    "0<ζ<1/√2",
    "ζ=.5 gives .707ωn"
  ],
  [
    "compensator",
    "Filtered first-order inverse",
    "C(s)=\\frac{1+s\\tau}{K(1+s\\tau_f)}",
    "τ sensor time constant; τf filter constant; K gain",
    "input/output",
    "known linear model, τf>0; noise trade-off",
    "τ=.5,τf=.1 gives 5/K high-frequency gain"
  ]
],
[
  [
    "step",
    "Derivation",
    "Advanced",
    8,
    "Derive the first-order step response with arbitrary initial output and a 2% relative settling criterion.",
    "Integrating factor and normalized remaining error.",
    "Integrate τy'+y=KA to get y=KA+(y₀−KA)e^(−t/τ). Relative remaining deviation e^(−t/τ); ≤.02 gives t≥τ ln50=3.912τ."
  ],
  [
    "pulse",
    "Numerical",
    "Advanced",
    7,
    "A unit-gain first-order sensor τ=.2 s observes a 10-unit pulse lasting .1 s. Find peak response and output .2 s after pulse ends.",
    "Subtract shifted step responses.",
    "At end of pulse peak=10(1−e⁻.5)=3.9347. After .2 s it decays by e⁻¹ to 1.4475. The sensor misses peak amplitude due to bandwidth."
  ],
  [
    "ramp",
    "Derivation",
    "Intermediate",
    6,
    "For τy'+y=K at derive zero-initial ramp response and steady lag.",
    "Try At+B, then impose y(0)=0.",
    "Particular y=Kat−Kaτ. Natural term Kaτe^(−t/τ). Lag K at−y=Kaτ(1−e^(−t/τ))→Kaτ."
  ],
  [
    "bandwidth",
    "Numerical",
    "Advanced",
    7,
    "First-order sensor must preserve amplitude within 2% at 5 Hz. Find largest τ; determine phase magnitude at that τ.",
    "Use ω=2πf and 1/√(1+(ωτ)²)≥.98.",
    "ωτ≤√(.98⁻²−1)=.20306, τ≤.006464 s. Phase magnitude atan(.20306)=11.48°. An amplitude condition alone need not meet phase specification."
  ],
  [
    "critical",
    "Derivation",
    "Advanced",
    8,
    "Derive the critically damped zero-state unit-step response, including both initial conditions.",
    "Repeated pole gives (C+Dt)e^(−ωnt).",
    "z=1+(C+Dt)e^(−ωnt), z(0)=0 gives C=−1, z'(0)=0 gives D=−ωn. Hence z=1−(1+ωnt)e^(−ωnt)."
  ],
  [
    "over",
    "Derivation",
    "Advanced",
    8,
    "For ζ>1 derive normalized step response in terms of distinct roots s1,s2.",
    "Solve C+D=−1, s1 C+s2 D=0.",
    "C=s2/(s1−s2), D=−s1/(s1−s2), giving z=1+(s2e^(s1t)−s1e^(s2t))/(s1−s2). Both roots negative for positive ωn and ζ>1."
  ],
  [
    "peak",
    "Numerical",
    "Advanced",
    7,
    "For ωn=20 rad/s, ζ=.3 find ωd, peak time and fractional overshoot.",
    "Use underdamped formulas.",
    "ωd=20√.91=19.079; tp=π/19.079=.16466 s; overshoot exp(−π×.3/√.91)=.3723, or 37.23%."
  ],
  [
    "resonance",
    "Proof",
    "Advanced",
    8,
    "Prove nonzero frequency resonance occurs only for ζ<1/√2 and find magnitude.",
    "Minimize D=(1−r²)²+4ζ²r².",
    "D'=4r(r²+2ζ²−1). Positive minimum r=√(1−2ζ²) if ζ<1/√2; D=4ζ²(1−ζ²), M=1/[2ζ√(1−ζ²)]. Otherwise magnitude falls from DC."
  ],
  [
    "phase",
    "Numerical",
    "Advanced",
    6,
    "Second-order instrument has ζ=.5 and r=2. Find magnitude and phase.",
    "Denominator −3+i2; use quadrant-aware angle.",
    "M=1/√13=.27735. Phase=−atan2(2,−3)=−146.31°. Using ordinary atan(−2/3) would give wrong quadrant."
  ],
  [
    "cascade",
    "Conceptual",
    "Intermediate",
    5,
    "Two first-order stages with τ each are cascaded. Compare harmonic amplitude and phase at ωτ=1 with one stage.",
    "Multiply complex transfer functions.",
    "Each gives magnitude .7071 and phase −45°; total magnitude .5 and phase −90°. DC gain ratio normalized to one."
  ],
  [
    "compensate",
    "Engineering application",
    "Advanced",
    8,
    "A unit-gain τ=.6 s sensor is compensated with τf=.1 s. Derive ideal total response and limiting high-frequency compensation gain. What if τ actual differs?",
    "Multiply H and C; take s→∞.",
    "HC=1/(1+.1s) under exact model, faster time constant .1 s. High-frequency |C|→6; noise may be amplified. Actual τ mismatch prevents cancellation."
  ],
  [
    "energy",
    "Proof",
    "Advanced",
    7,
    "Prove the unforced linear mechanical model with c>0 cannot gain total mechanical energy.",
    "Multiply governing equation by velocity.",
    "m y'' y'+k y y'=−c y'². Thus derivative of kinetic plus elastic energy is −c y'²≤0. The argument requires positive m,k and viscous damping."
  ]
],
[[1,"First-order step in physical time","Time constant τ (s)",0.25,2,0.05,0.8,0,8,0,1,(t,a)=>1-Math.exp(-t/a),"Time (s)","Normalized step","Adjust τ. At t=τ the response is 0.632 regardless of τ; larger τ means slower response."],
[1,"First-order ramp lag","Time constant τ (s)",0.2,2,0.1,0.8,0,8,0,2,(t,a)=>a*(1-Math.exp(-t/a)),"Time (s)","Lag for unit ramp rate","Compare steady lag τ with transient growth. Gain and ramp slope are one in this normalized model."],
[1,"First-order amplitude distortion","Time constant τ (s)",0.05,1,0.05,0.3,0,10,0,1,(w,a)=>1/Math.sqrt(1+(w*a)**2),"Angular frequency (rad/s)","Magnitude / DC gain","At ωτ=1 the normalized amplitude is 0.707. Increase τ to reduce bandwidth."],
[2,"All damping regimes: unit step","Damping ratio ζ",0.1,2,0.05,0.5,0,20,0,2,(t,z)=>{if(Math.abs(z-1)<1e-8)return 1-(1+t)*Math.exp(-t);if(z<1){const d=Math.sqrt(1-z*z);return 1-Math.exp(-z*t)*(Math.cos(d*t)+z/d*Math.sin(d*t))}const d=Math.sqrt(z*z-1),s1=-z+d,s2=-z-d;return 1+(s2*Math.exp(s1*t)-s1*Math.exp(s2*t))/(s1-s2)},"Normalized time ωₙt","Normalized step output","Includes underdamped, critical and overdamped formulas; compare overshoot and slow tail beyond ζ=1."],
[3,"Second-order resonance","Damping ratio ζ",0.15,1.5,0.05,0.5,0,4,0,4,(r,z)=>1/Math.sqrt((1-r*r)**2+(2*z*r)**2),"Frequency ratio ω/ωₙ","Magnitude / DC gain","Damping below 1/√2 permits a resonant peak. Increase ζ and observe the peak disappear."],
[3,"Second-order phase","Damping ratio ζ",0.1,1.5,0.05,0.5,0,4,-180,0,(r,z)=>-Math.atan2(2*z*r,1-r*r)*180/Math.PI,"Frequency ratio ω/ωₙ","Phase (degrees)","Quadrant-aware angle tends toward −180° at high frequency; always −90° at r=1 for ζ>0."],
[3,"Filtered inverse compensation","Filter time constant τf",0.1,1,0.05,0.2,0,10,0,10,(w,a)=>Math.sqrt(1+w*w)/Math.sqrt(1+(w*a)**2),"Angular frequency (rad/s)","Compensator magnitude","Sensor τ=1 and K=1. Lower τf speeds ideal response but raises high-frequency gain; observe the noise trade-off."]],
[
  "Derive physical governing equations and transfer functions with initial conditions stated.",
  "Distinguish static gain, time constant, natural frequency and damping.",
  "First-order step, ramp, sinusoid: use exact normalized forms and limits.",
  "Second-order step: separate underdamped, critical and overdamped formulas.",
  "Use atan2 for phase; distinguish resonance from step overshoot.",
  "Cascade transfer functions; dynamic compensation trades response speed against noise."
]);
