// Original explanatory content, separated from presentation.
export default {
  "id": "ell1000-ac",
  "title": "Sinusoidal AC circuits",
  "source": "Hughes 10th ed., §§9.1–9.10, 10.1–10.11, 11.1–11.5, 12.2–12.9, 13.1–13.12, 14.2–14.12 and selected 15.1–15.9. Resonance bandwidth and conjugate matching are supporting depth. Original explanations and examples.",
  "status": "authored-draft-review-pending",
  "objectives": [
    "Represent time-domain sinusoidal signals with RMS phasors and complex impedances.",
    "Solve series and parallel RLC networks; verify phase and power balance.",
    "Derive resonance, bandwidth and complex maximum-power conditions."
  ],
  "sections": [
    [
      0,
      "Waveforms, frequency, phase and RMS"
    ],
    [
      11,
      "Phasors and complex impedance"
    ],
    [
      21,
      "Series and parallel RLC"
    ],
    [
      28,
      "Active, reactive and apparent power"
    ],
    [
      37,
      "Resonance and frequency response (supporting depth)"
    ],
    [
      46,
      "AC network equivalents and conjugate matching"
    ]
  ],
  "topics": [
    {
      "id": "ell1000-ac-t1",
      "title": "Waveforms, frequency, phase and RMS",
      "blockStart": 0
    },
    {
      "id": "ell1000-ac-t2",
      "title": "Phasors and complex impedance",
      "blockStart": 11
    },
    {
      "id": "ell1000-ac-t3",
      "title": "Series and parallel RLC",
      "blockStart": 21
    },
    {
      "id": "ell1000-ac-t4",
      "title": "Active, reactive and apparent power",
      "blockStart": 28
    },
    {
      "id": "ell1000-ac-t5",
      "title": "Resonance and frequency response (supporting depth)",
      "blockStart": 37
    },
    {
      "id": "ell1000-ac-t6",
      "title": "AC network equivalents and conjugate matching",
      "blockStart": 46
    }
  ],
  "blocks": [
    {
      "kind": "text",
      "type": "Section",
      "value": "Waveforms, frequency, phase and RMS"
    },
    {
      "kind": "text",
      "type": "Physical motivation",
      "value": "Many electrical systems have voltage and current that alternate rather than stay constant. A sinusoid is especially important because a linear time-invariant circuit excited by a sinusoid settles, when stable, to a sinusoid of the same frequency with a modified amplitude and phase. This lets us transform differentiation into multiplication by a complex scalar. Prerequisites: trigonometry, complex numbers, integration, RLC constitutive laws. All examples are ideal virtual models rather than live electrical work."
    },
    {
      "kind": "math",
      "value": "v(t)=V_m\\cos(\\omega t+\\phi),\\qquad \\omega=2\\pi f,\\qquad T=\\frac{1}{f}"
    },
    {
      "kind": "text",
      "type": "Interpretation",
      "value": "V_m≥0 is peak amplitude, φ is initial phase modulo 2π, f is cycles per second, ω is radians per second and T is the period in seconds. A positive φ advances a cosine relative to φ=0. If two signals of the same frequency have phases φ_v and φ_i, their difference φ_v−φ_i represents which arrives earlier; positive difference means voltage leads current. A phase in degrees must be converted to radians before evaluating numerical trigonometric functions."
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/ac-phase.svg"
    },
    {
      "kind": "text",
      "type": "Mean and effective value",
      "value": "Average over a period is (1/T)∫₀ᵀv(t)dt. A symmetric sinusoid has zero mean, even if it transfers energy to a resistor. To quantify heating, consider instantaneous power v²/R. A constant voltage V_equiv produces the same average dissipation if V_equiv²=average(v²). The positive square root is root mean square (RMS). It works for any square-integrable periodic waveform, not just a sine."
    },
    {
      "kind": "math",
      "value": "V_{\\rm rms}=\\sqrt{\\frac1T\\int_0^T v^2(t)\\,dt}"
    },
    {
      "kind": "text",
      "type": "Derivation — sine RMS",
      "value": "Use cos²θ=(1+cos2θ)/2. Over a full cycle, the double-frequency cosine averages to zero. Thus average v²=V_m²/2, giving V_rms=V_m/√2. The average of |v| for a sinusoid is instead (2/π)V_m. Peak-to-peak is 2V_m. These quantities are distinct; RMS is not the arithmetic mean."
    },
    {
      "kind": "math",
      "value": "V_{\\rm rms}=V_m/\\sqrt2,\\qquad V_{\\rm pp}=2V_m,\\qquad \\overline{|v|}=\\frac{2V_m}{\\pi}"
    },
    {
      "kind": "text",
      "type": "Non-sinusoidal case",
      "value": "An ideal waveform that is +A during half a period and −A during the other half has zero mean and RMS A, not A/√2. A waveform with DC offset V₀ plus cosine peak V_m has RMS √(V₀²+V_m²/2), because its cross term averages to zero. The sinusoidal peak conversion cannot be used indiscriminately."
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "For v(t)=4cos(100πt+π/6) V, f=50 Hz, T=20 ms, peak=4 V, RMS=2√2≈2.828 V, peak-to-peak=8 V. Relative to zero-phase cosine, φ=30° means time advance φ/ω=1/600 s≈1.667 ms. With 2 kΩ ideal resistance, average dissipation=8/2000=4 mW."
    },
    {
      "kind": "text",
      "type": "Section",
      "value": "Phasors and complex impedance"
    },
    {
      "kind": "text",
      "type": "Complex representation",
      "value": "Using Euler’s identity e^(jθ)=cosθ+j sinθ, represent x(t)=√2 Re{X e^(jωt)} with RMS phasor X=(X_m/√2)e^(jφ). This is a complex amplitude, not a time-domain waveform. Phasors can be added directly when their frequencies match, because real-part extraction and addition commute. Polar form is convenient for products/ratios; rectangular form for addition."
    },
    {
      "kind": "math",
      "value": "\\underline X=X_{\\rm rms}e^{j\\phi}=X_{\\rm rms}(\\cos\\phi+j\\sin\\phi),\\quad x(t)=\\sqrt2\\operatorname{Re}(\\underline X e^{j\\omega t})"
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/ac-phasor.svg"
    },
    {
      "kind": "text",
      "type": "From differential equations to algebra",
      "value": "Differentiate a sinusoidal representation: d/dt of X e^(jωt)=jωX e^(jωt). Hence in sinusoidal steady state the derivative corresponds to multiplication by jω. With consistent passive references, apply v=Ri, v=L di/dt and i=C dv/dt to the three ideal elements. Ratio V/I is complex impedance Z, in ohms."
    },
    {
      "kind": "math",
      "value": "Z_R=R,\\qquad Z_L=j\\omega L,\\qquad Z_C=\\frac1{j\\omega C}=-\\frac{j}{\\omega C}"
    },
    {
      "kind": "text",
      "type": "Physical signs",
      "value": "The resistor has zero phase angle: voltage and current in phase. In an ideal inductor voltage leads current by 90° because derivative advances a cosine by π/2. In a capacitor current leads voltage by 90° for the same reason. Inductive reactance is positive imaginary; capacitive reactance is negative imaginary. Reactance is not dissipative resistance. With e^(−jωt) convention imaginary signs reverse; remain consistent with e^(+jωt) here."
    },
    {
      "kind": "text",
      "type": "Impedance and admittance",
      "value": "For Z=R+jX, |Z|=√(R²+X²), phase=atan2(X,R). Use quadrant-aware atan2, not unqualified arctangent. Admittance Y=1/Z=G+jB, where G=R/(R²+X²), B=−X/(R²+X²). Only purely resistive admittance has G=1/R. In parallel networks the real and imaginary parts of admittance add independently."
    },
    {
      "kind": "math",
      "value": "Y=\\frac{R-jX}{R^2+X^2},\\quad |\\underline I|=|\\underline V|/|Z|,\\quad \\angle I=\\angle V-\\angle Z"
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "At ω=1000 rad/s, R=100 Ω, L=0.2 H, C=10 µF have Z_R=100 Ω, Z_L=j200 Ω and Z_C=−j100 Ω. A series combination is 100+j100 Ω=141.421∠45° Ω. A 2∠0° V RMS source gives I=0.01−j0.01 A=14.142∠−45° mA. The current lags the source. Do not add impedance magnitudes: the reactive terms partially cancel."
    },
    {
      "kind": "text",
      "type": "Section",
      "value": "Series and parallel RLC"
    },
    {
      "kind": "text",
      "type": "Why Kirchhoff still works",
      "value": "Since KCL and KVL are linear constraints at every time, their single-frequency phasors satisfy the same algebraic sums. Series impedances add because current is common; parallel admittances add because voltage is common. This yields complex analogues of DC divider and nodal methods. Different excitation frequencies must be solved separately before adding real time-domain waveforms."
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/ac-rlc.svg"
    },
    {
      "kind": "math",
      "value": "Z_s=R+j(\\omega L-1/\\omega C),\\qquad Y_p=1/R+j(\\omega C-1/\\omega L)"
    },
    {
      "kind": "text",
      "type": "Series example",
      "value": "Consider R=100 Ω, L=0.2 H and C=10 µF at ω=1000 rad/s, driven by 2 V RMS. From the previous example I=0.01−j0.01 A. Thus V_R=1−j1 V; V_L=j200I=2+j2 V; V_C=−j100I=−1−j1 V. Their complex sum=2+j0 V, exactly source voltage. Individual reactive voltage magnitudes exceed or partly cancel each other; they do not add arithmetically."
    },
    {
      "kind": "text",
      "type": "Parallel example",
      "value": "With the same component values each branch now sees an RMS 2∠0° V. I_R=20 mA; I_L=−j10 mA; I_C=j20 mA. Total I=20+j10 mA=22.36∠26.565° mA. The susceptances cancel partly, leaving a net capacitive load. Equivalent impedance is 2/(.02+j.01)=80−j40 Ω. Verify both the current sum and inverse-admittance formula."
    },
    {
      "kind": "text",
      "type": "Potential pitfalls",
      "value": "A series branch may be almost purely reactive; a parallel network may have an admittance near zero. Zero denominators at ideal lossless resonances are a signal to examine assumptions and transient behavior rather than silently returning zero or infinity. For real networks, ESR, winding resistance and parasitics can change the peak response. At ω→0 the capacitor impedance magnitude diverges and inductor impedance tends to zero, consistent with DC steady state where it exists."
    },
    {
      "kind": "text",
      "type": "Section",
      "value": "Active, reactive and apparent power"
    },
    {
      "kind": "text",
      "type": "Derivation of mean power",
      "value": "Set v(t)=√2 V cos(ωt+φ_v), i(t)=√2 I cos(ωt+φ_i), where V and I are RMS magnitudes. Their product follows from 2cos A cos B=cos(A−B)+cos(A+B). The second term oscillates twice per cycle and averages to zero. The average active power P=VI cosφ, where φ=φ_v−φ_i; it is positive for dissipative passive loads under passive sign convention."
    },
    {
      "kind": "math",
      "value": "p(t)=VI\\{\\cos\\phi+\\cos(2\\omega t+\\phi_v+\\phi_i)\\},\\qquad P=VI\\cos\\phi"
    },
    {
      "kind": "text",
      "type": "Complex power",
      "value": "Define S=V̲ I̲* (conjugate of RMS current), not V̲I̲. Conjugation makes its phase the physical phase difference. P=Re S in watts, Q=Im S in var, and |S|=VI in VA. For an impedance, S=ZI² in magnitude notation, so P=R I² and Q=X I². Positive Q corresponds to net inductive loading with this convention, negative to capacitive. Pure ideal L/C have zero P despite nonzero RMS current."
    },
    {
      "kind": "math",
      "value": "\\underline S=\\underline V\\,\\underline I^*=P+jQ,\\quad Q=VI\\sin\\phi,\\quad |\\underline S|=\\sqrt{P^2+Q^2}"
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/ac-power-triangle.svg"
    },
    {
      "kind": "text",
      "type": "Power factor",
      "value": "For passive sinusoidal loads with P≥0, PF=P/|S|=cosφ. Specify leading or lagging to distinguish signs of Q. The magnitude is not itself a direction. For nonsinusoidal signals, true PF=P/(V_rms I_rms) includes waveform distortion and need not equal cosine of one phase. Larger reactive current can increase RMS current and conductor losses at a fixed active power. A purely mathematical shunt capacitive branch contributes negative Q=−ωCV² and can offset inductive Q, with net source current reduced. Real power-factor equipment requires engineering constraints outside this model."
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "The series RLC model above has V=2 V and I=0.01−j0.01 A. S=2(.01+j.01)=.02+j.02 VA. P=20 mW, Q=20 mvar, |S|=28.284 mVA, PF=0.707 lagging. Element powers: resistor 100×(.014142)²=20 mW; inductor Q=40 mvar, capacitor Q=−20 mvar. They sum to the complex source-delivered power."
    },
    {
      "kind": "text",
      "type": "Virtual correction example",
      "value": "A mathematical 5 V RMS load absorbs P=0.1 W and Q=0.075 var at ω=1000 rad/s. |S|=0.125 VA, PF=0.8 lagging; source current RMS=.025 A. A virtual compensating capacitor branch with reactive contribution −0.075 var would require model C=.075/(1000×25)=3 µF. Net S=0.1+j0 VA, source current=.02 A. This is an algebraic illustration, not guidance for actual electrical installation. The original load itself still consumes the same P and Q."
    },
    {
      "kind": "text",
      "type": "Section",
      "value": "Resonance and frequency response (supporting depth)"
    },
    {
      "kind": "text",
      "type": "Series resonance",
      "value": "In a series RLC system, reactance X=ωL−1/(ωC) crosses zero as ω increases. At resonance the two imaginary drops exactly cancel and Z=R. For fixed nonzero V and positive R, |I|=V/√(R²+X²) is maximal at X=0. Below resonance X<0 and above X>0. Reactive element voltages can be nonzero at resonance; vanishing sum is not vanishing individual quantities."
    },
    {
      "kind": "math",
      "value": "\\omega_0=\\frac{1}{\\sqrt{LC}},\\quad f_0=\\frac{1}{2\\pi\\sqrt{LC}},\\quad I_{\\max}=V/R"
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/ac-resonance.svg"
    },
    {
      "kind": "text",
      "type": "Bandwidth proof",
      "value": "With fixed RMS V, half of maximum resistor power is equivalent to current magnitude I_max/√2. Thus R²+X²=2R² → |X|=R. The lower root satisfies ωL−1/(ωC)=−R, giving Lω²+Rω−1/C=0; the upper root satisfies Lω²−Rω−1/C=0. Their positive roots differ by R/L and multiply to 1/(LC). This exact ideal series result does not require high Q."
    },
    {
      "kind": "math",
      "value": "\\omega_{1,2}=\\frac{\\sqrt{R^2+4L/C}\\mp R}{2L},\\quad \\Delta\\omega=\\omega_2-\\omega_1=\\frac RL,\\quad Q_s=\\frac{\\omega_0 L}{R}"
    },
    {
      "kind": "text",
      "type": "Physical meaning and mechanical analogy",
      "value": "Quality factor Q_s measures selectivity: higher Q produces a narrower normalized response. At resonance voltage magnitude across either ideal storage element is Q_s V; energy oscillates between electric and magnetic fields. This is analogous in mathematics to a damped forced oscillator: resistance dissipates energy, inductance contributes inertial-like behavior, and inverse capacitance corresponds to a restoring coefficient. For ideal parallel RLC with a fixed voltage, susceptance cancels at the same resonance; total input current is minimized, not maximized. Real coil losses can shift parallel resonance."
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "R=100 Ω, L=0.1 H, C=10 µF imply ω₀=1000 rad/s (f≈159.15 Hz), Δω=1000 rad/s, Q_s=1. Lower and upper ω=(√50000 ∓100)/.2≈618.03 and 1618.03 rad/s. Their product≈10⁶ rad²/s². With V=2 V RMS, resonance current=20 mA; at both endpoints=14.142 mA."
    },
    {
      "kind": "text",
      "type": "Interactive frequency response",
      "value": "The local graph plots normalized series current |I|/(V/R) against frequency ratio r=ω/ω₀. Slider changes Q_s; normalized response=1/√[1+Q_s²(r−1/r)²]. At r=0 use its limiting value zero, at r=1 all curves equal one. Larger Q means a sharper peak. Assumes ideal positive resistance and fixed RMS source amplitude; no physical equipment is controlled."
    },
    {
      "kind": "text",
      "type": "Section",
      "value": "AC network equivalents and conjugate matching"
    },
    {
      "kind": "text",
      "type": "Linear circuit methods",
      "value": "For one fixed frequency all linear DC equations generalize to complex impedance, admittance and phasor sources. In a nodal equation replace G by Y; in mesh equations replace R by Z. The original controlled-source relations remain part of the model. With multiple frequencies, each frequency has its own impedance and response; time waveforms combine, not complex phasors at unequal frequencies."
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "A source 3∠0° V RMS goes through Z₁=100+j50 Ω to an output port with shunt Z₂=100−j50 Ω. Before external loading, V_th=3 Z₂/(Z₁+Z₂)=1.5−j0.75 V. Suppressing the symbolic independent voltage constraint gives Z_th=Z₁∥Z₂=(100²+50²)/200=62.5 Ω real. Norton current is (1.5−j.75)/62.5=.024−j.012 A. For a 62.5 Ω virtual load, V_L=.75−j.375 V and active power=(.75²+.375²)/62.5=.01125 W."
    },
    {
      "kind": "text",
      "type": "Complex maximum power theorem",
      "value": "Let V_th be fixed RMS phasor, Z_th=R_th+jX_th with R_th>0, load Z_L=R_L+jX_L with R_L≥0. Then I=V_th/[R_th+R_L+j(X_th+X_L)]. Load active power is |I|²R_L. For fixed R_L>0, denominator is minimized when X_L=−X_th. This yields the real DC matching expression already derived. Therefore global maximum is obtained by R_L=R_th and X_L=−X_th, i.e. Z_L=Z_th*. If allowed loads are restricted to pure resistances, the optimum is instead R_L=|Z_th|; differentiate R_L/[(R_th+R_L)²+X_th²] to see the derivative numerator is |Z_th|²−R_L². These are ideal optimization results, not equipment operating limits."
    },
    {
      "kind": "math",
      "value": "P_L=\\frac{|V_{th}|^2 R_L}{(R_{th}+R_L)^2+(X_{th}+X_L)^2},\\quad Z_L=Z_{th}^*,\\quad P_{\\max}=\\frac{|V_{th}|^2}{4R_{th}}"
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "For |V_th|=2 V RMS, Z_th=50+j50 Ω, unconstrained passive load matches with 50−j50 Ω, giving max P=4/(4×50)=20 mW. A purely resistive load is optimal at 50√2≈70.71 Ω, delivering 4×70.71/[(120.71)²+2500]≈16.57 mW. Using RMS phasors avoids the erroneous extra factor 1/2 in the power equation."
    },
    {
      "kind": "text",
      "type": "Chapter revision",
      "value": "Use one consistent time convention and RMS phasors. Complex addition comes before magnitude. Check whether current or voltage is common. Use conjugation for complex power and distinguish Q sign. Resonance concerns cancellation of reactance or susceptance, not absence of stored energy. For maximum power state the load constraints and use RMS source voltage."
    }
  ],
  "formulas": [
    {
      "id": "ell1000-ac-frequency",
      "name": "Frequency and period",
      "tex": "\\omega=2\\pi f,\\quad T=1/f",
      "variables": "f frequency; ω angular frequency; T period",
      "units": "Hz, rad/s, s",
      "conditions": "Periodic sinusoid",
      "example": "50 Hz → ω=100π rad/s, T=.02 s",
      "significance": "Time-frequency connection",
      "limitations": "Periodic sinusoid",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t1"
    },
    {
      "id": "ell1000-ac-rms",
      "name": "General RMS",
      "tex": "X_{\\rm rms}=\\sqrt{T^{-1}\\int_0^T x(t)^2dt}",
      "variables": "x periodic signal; T period",
      "units": "Same as x",
      "conditions": "Square-integrable periodic waveform",
      "example": "Bipolar square ±3 V →3 V RMS",
      "significance": "Equivalent mean square",
      "limitations": "Square-integrable periodic waveform",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t1"
    },
    {
      "id": "ell1000-ac-sine-rms",
      "name": "Sinusoidal RMS",
      "tex": "X_{\\rm rms}=X_m/\\sqrt2",
      "variables": "X_m peak amplitude",
      "units": "V or A",
      "conditions": "Pure unbiased sinusoid",
      "example": "4 V peak →2.828 V RMS",
      "significance": "Peak/RMS conversion",
      "limitations": "Pure unbiased sinusoid",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t1"
    },
    {
      "id": "ell1000-ac-phasor",
      "name": "RMS phasor convention",
      "tex": "x(t)=\\sqrt2\\Re(\\underline X e^{j\\omega t})",
      "variables": "X complex RMS amplitude; ω rad/s",
      "units": "Same as x",
      "conditions": "Single-frequency steady state; positive exponential convention",
      "example": "2∠30° V →2√2cos(ωt+30°)",
      "significance": "Convert between domains",
      "limitations": "Single-frequency steady state; positive exponential convention",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t2"
    },
    {
      "id": "ell1000-ac-impedance",
      "name": "RLC impedances",
      "tex": "Z_R=R,\\ Z_L=j\\omega L,\\ Z_C=-j/(\\omega C)",
      "variables": "R Ω; L H; C F; ω rad/s",
      "units": "Ω",
      "conditions": "Ideal linear elements, ω>0",
      "example": "1000 rad/s; .2 H→j200 Ω",
      "significance": "Differential laws as algebra",
      "limitations": "Ideal linear elements, ω>0",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t2"
    },
    {
      "id": "ell1000-ac-admittance",
      "name": "Admittance",
      "tex": "Y=1/Z=(R-jX)/(R^2+X^2)",
      "variables": "Z=R+jX; Y=G+jB",
      "units": "S",
      "conditions": "Z≠0",
      "example": "1/(100+j100)=.005−j.005 S",
      "significance": "Parallel-response variable",
      "limitations": "Z≠0",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t2"
    },
    {
      "id": "ell1000-ac-series",
      "name": "Series RLC impedance",
      "tex": "Z_s=R+j(\\omega L-1/\\omega C)",
      "variables": "R,L,C ideal series elements",
      "units": "Ω",
      "conditions": "Sinusoidal steady state, ω>0",
      "example": "100+j100 Ω in worked example",
      "significance": "Net reactance",
      "limitations": "Sinusoidal steady state, ω>0",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t3"
    },
    {
      "id": "ell1000-ac-parallel",
      "name": "Parallel RLC admittance",
      "tex": "Y_p=1/R+j(\\omega C-1/\\omega L)",
      "variables": "R,L,C three parallel branches",
      "units": "S",
      "conditions": "Sinusoidal steady state; R>0",
      "example": "10+j5 mS in worked example",
      "significance": "Net susceptance",
      "limitations": "Sinusoidal steady state; R>0",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t3"
    },
    {
      "id": "ell1000-ac-series-voltage",
      "name": "Complex divider",
      "tex": "\\underline V_k=\\underline V_s Z_k/\\sum Z_j",
      "variables": "V_s total RMS phasor; Z_j series impedance",
      "units": "V, Ω",
      "conditions": "Series connection and finite nonzero total impedance",
      "example": "Phase and magnitude obtained together",
      "significance": "AC voltage allocation",
      "limitations": "Series connection and finite nonzero total impedance",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t3"
    },
    {
      "id": "ell1000-ac-active",
      "name": "Average active power",
      "tex": "P=VI\\cos\\phi",
      "variables": "V,I RMS; φ=φ_v−φ_i",
      "units": "W",
      "conditions": "Pure sinusoidal steady state",
      "example": "2 V×14.142 mA×cos45°=20 mW",
      "significance": "Net mean energy rate",
      "limitations": "Pure sinusoidal steady state",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t4"
    },
    {
      "id": "ell1000-ac-reactive",
      "name": "Reactive power",
      "tex": "Q=VI\\sin\\phi=I^2X",
      "variables": "I RMS; X reactance",
      "units": "var",
      "conditions": "Sinusoidal steady state; impedance load",
      "example": "Inductive X>0 →Q>0",
      "significance": "Reversible exchange",
      "limitations": "Sinusoidal steady state; impedance load",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t4"
    },
    {
      "id": "ell1000-ac-complex",
      "name": "Complex and apparent power",
      "tex": "\\underline S=\\underline V\\underline I^*=P+jQ,\\quad |S|=\\sqrt{P^2+Q^2}",
      "variables": "V,I RMS phasors",
      "units": "VA, W, var",
      "conditions": "Same frequency, passive references",
      "example": ".02+j.02 VA →.02828 VA",
      "significance": "Power balance",
      "limitations": "Same frequency, passive references",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t4"
    },
    {
      "id": "ell1000-ac-pf",
      "name": "Displacement power factor",
      "tex": "\\mathrm{PF}=P/|S|=\\cos\\phi",
      "variables": "φ voltage-minus-current phase",
      "units": "dimensionless",
      "conditions": "Sinusoid; nonzero apparent power",
      "example": "0.707 lagging at +45°",
      "significance": "Current utilization",
      "limitations": "Sinusoid; nonzero apparent power",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t4"
    },
    {
      "id": "ell1000-ac-shunt-q",
      "name": "Ideal shunt capacitor reactive power",
      "tex": "Q_C=-\\omega C V^2",
      "variables": "V RMS; C capacitance; ω angular frequency",
      "units": "var, F, V, rad/s",
      "conditions": "Ideal virtual branch",
      "example": "ω=1000, C=3 µF, V=5 V →−.075 var",
      "significance": "Reactive compensation model",
      "limitations": "Ideal virtual branch",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t4"
    },
    {
      "id": "ell1000-ac-resonance",
      "name": "RLC resonance",
      "tex": "\\omega_0=1/\\sqrt{LC}",
      "variables": "L H; C F",
      "units": "rad/s",
      "conditions": "Ideal constant RLC; L,C>0",
      "example": "0.1 H,10 µF →1000 rad/s",
      "significance": "Reactance cancellation",
      "limitations": "Ideal constant RLC; L,C>0",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t5"
    },
    {
      "id": "ell1000-ac-bandwidth",
      "name": "Series half-power bandwidth",
      "tex": "\\Delta\\omega=R/L,\\quad Q_s=\\omega_0 L/R",
      "variables": "R positive, L, ω₀",
      "units": "rad/s; dimensionless Q_s",
      "conditions": "Series model, fixed voltage magnitude",
      "example": "100 Ω,.1 H →1000 rad/s",
      "significance": "Frequency selectivity",
      "limitations": "Series model, fixed voltage magnitude",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t5"
    },
    {
      "id": "ell1000-ac-normalized",
      "name": "Normalized series current",
      "tex": "I/I_{\\max}=[1+Q_s^2(r-1/r)^2]^{-1/2}",
      "variables": "r=ω/ω₀, Q_s series quality factor",
      "units": "dimensionless",
      "conditions": "ω>0, positive L,C,R; limit r=0 is zero",
      "example": "r=1 →1 for all Q_s",
      "significance": "Scaled response",
      "limitations": "ω>0, positive L,C,R; limit r=0 is zero",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t5"
    },
    {
      "id": "ell1000-ac-port",
      "name": "AC Thévenin and Norton",
      "tex": "\\underline V=\\underline V_{oc}-Z_{th}\\underline I,\\quad \\underline I_N=\\underline V_{oc}/Z_{th}",
      "variables": "\\(Z_{th}\\) port impedance; I outward phasor",
      "units": "V, Ω, A",
      "conditions": "Single-frequency linear network, finite \\(Z_{th}\\); nonzero for conversion",
      "example": "62.5 Ω port above",
      "significance": "Equivalent terminal behavior",
      "limitations": "Single-frequency linear network, finite \\(Z_{th}\\); nonzero for conversion",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t6"
    },
    {
      "id": "ell1000-ac-matching",
      "name": "Conjugate load match",
      "tex": "Z_L=Z_{th}^*,\\quad P_{\\max}=|V_{th}|^2/(4R_{th})",
      "variables": "\\(R_{th}\\)>0; RMS \\(V_{th}\\)",
      "units": "Ω, W",
      "conditions": "Fixed source, freely variable passive \\(R_{L}\\),\\(X_{L}\\)",
      "example": "2 V, 50+j50 Ω →20 mW at 50−j50 Ω",
      "significance": "Maximize active load power",
      "limitations": "Fixed source, freely variable passive \\(R_{L}\\),\\(X_{L}\\)",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t6"
    },
    {
      "id": "ell1000-ac-resistive-match",
      "name": "Constrained resistive optimum",
      "tex": "R_L=|Z_{th}|",
      "variables": "\\(Z_{th}\\)=\\(R_{th}\\)+jX_th",
      "units": "Ω",
      "conditions": "Load must be purely resistive, \\(R_{th}\\)>0, fixed RMS source",
      "example": "50+j50 Ω →70.71 Ω",
      "significance": "Constraint changes optimum",
      "limitations": "Load must be purely resistive, \\(R_{th}\\)>0, fixed RMS source",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t6"
    }
  ],
  "practice": [
    {
      "id": "ell1000-ac-q-rms",
      "type": "Derivation",
      "difficulty": "Intermediate",
      "marks": 5,
      "question": "Derive RMS of x(t)=2+3cos(ωt) A over one period. State why 3/√2 is not the answer.",
      "hint": "Square and integrate including offset.",
      "answer": "Expand (2+3cos)²=4+12cos+9cos². Average=4+0+4.5=8.5 A²; RMS=√8.5≈2.915 A. Peak conversion for AC term alone omits offset.",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t1",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-ac-q-phase",
      "type": "Numerical",
      "difficulty": "Foundational",
      "marks": 4,
      "question": "Two 100 Hz cosines have phases −30° and +60°. How much does the second lead the first?",
      "hint": "Phase difference divided by angular frequency.",
      "answer": "90°=π/2 rad; advance=(π/2)/(200π)=0.0025 s=2.5 ms.",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t1",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-ac-q-phasor",
      "type": "Numerical",
      "difficulty": "Intermediate",
      "marks": 5,
      "question": "Add RMS phasors 3∠0° A and 4∠90° A. Write time waveform.",
      "hint": "Rectangular components first.",
      "answer": "I=3+j4=5∠53.13° A; i(t)=5√2 cos(ωt+53.13°) A.",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t2",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-ac-q-impedance",
      "type": "Conceptual",
      "difficulty": "Intermediate",
      "marks": 4,
      "question": "For an ideal inductor, why is voltage phase advanced relative to current? Does this imply positive average dissipation?",
      "hint": "Differentiate cosine and consider p(t).",
      "answer": "v=L di/dt, so v leads by 90°. Product alternates sign with zero mean; an ideal inductor stores and returns energy.",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t2",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-ac-q-series",
      "type": "Numerical",
      "difficulty": "Intermediate",
      "marks": 6,
      "question": "At ω=2000 rad/s, R=50 Ω, L=50 mH and C=10 µF are in series. A 1 V RMS source is reference. Find Z, I and individual voltage phasors.",
      "hint": "Z_L=j100, Z_C=−j50.",
      "answer": "Z=50+j50 Ω; I=.01−j.01 A. V_R=.5−j.5 V; V_L=1+j1 V; V_C=−.5−j.5 V; sum=1 V.",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t3",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-ac-q-parallel",
      "type": "Numerical",
      "difficulty": "Intermediate",
      "marks": 6,
      "question": "At a fixed frequency, parallel branches have Z₁=100 Ω, Z₂=j200 Ω, Z₃=−j200 Ω. Source 2∠0° V RMS. Determine branch/total currents and Z_eq.",
      "hint": "Opposite imaginary currents cancel.",
      "answer": "20 mA, −j10 mA, +j10 mA; total=20 mA; Z_eq=100 Ω. Individual reactive currents are not zero.",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t3",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-ac-q-power",
      "type": "Derivation",
      "difficulty": "Advanced",
      "marks": 6,
      "question": "Derive P=VI cosφ and explain why complex power uses conjugation.",
      "hint": "Product-to-sum; compare phases.",
      "answer": "p=VI[cos(φv−φi)+cos(2ωt+φv+φi)]; second averages zero. VI* has phase φv−φi; without conjugation it would depend on arbitrary common phase reference.",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t4",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-ac-q-pf",
      "type": "Numerical",
      "difficulty": "Intermediate",
      "marks": 6,
      "question": "A virtual load at 4 V RMS draws (0.03+j0.04) A. Find P,Q,|S| and PF, including leading/lagging.",
      "hint": "Conjugate the current.",
      "answer": "S=4(.03−j.04)=.12−j.16 VA, |S|=.20 VA, PF=.6 leading; Q negative.",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t4",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-ac-q-bandwidth",
      "type": "Derivation",
      "difficulty": "Advanced",
      "marks": 7,
      "question": "Prove ω₁ω₂=ω₀² and ω₂−ω₁=R/L at the half-power frequencies for an ideal series circuit.",
      "hint": "Solve the two quadratics for positive roots.",
      "answer": "ω₁=(D−R)/(2L), ω₂=(D+R)/(2L), D=√(R²+4L/C). Difference=R/L; product=(D²−R²)/(4L²)=1/(LC).",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t5",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-ac-q-resonance",
      "type": "Conceptual",
      "difficulty": "Advanced",
      "marks": 5,
      "question": "At ideal series resonance, can capacitor voltage exceed applied voltage while KVL still holds? Contrast ideal parallel resonance.",
      "hint": "Use phasors; do not sum magnitudes.",
      "answer": "Yes. At resonance V_L=−V_C as phasors; |V_C|=Q_s V and can exceed V. Parallel resonance has cancelling storage branch currents, not voltage drops; source current is minimal for fixed voltage.",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t5",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-ac-q-matching",
      "type": "Proof",
      "difficulty": "Advanced",
      "marks": 8,
      "question": "For fixed RMS Thévenin source and positive R_th prove conjugate matching maximizes active load power; derive pure-resistance optimum.",
      "hint": "First minimize imaginary denominator, then differentiate in R_L.",
      "answer": "For fixed R_L>0 cancel X_th with X_L. Remaining power is bounded by |V_th|²/(4R_th) with equality R_L=R_th via AM–GM. For X_L=0 derivative proportional to R_th²+X_th²−R_L², positive below |Z_th| and negative above.",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t6",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-ac-q-ac-network",
      "type": "Integrated numerical",
      "difficulty": "Advanced",
      "marks": 8,
      "question": "A virtual AC port has V_th=3∠30° V RMS, Z_th=100−j75 Ω. Find conjugate matching load, current phasor, active and reactive load power.",
      "hint": "Total impedance becomes 200 Ω real at match.",
      "answer": "Z_L=100+j75 Ω. I=.015∠30° A. P_L=.015²×100=.0225 W; Q_L=.015²×75=.016875 var. The reactances cancel in total but Q_L is positive.",
      "chapterId": "ell1000-ac",
      "topicId": "ell1000-ac-t6",
      "provenance": "original; suggested marks"
    }
  ],
  "tutorials": [
    "ell1000-ac-q-rms",
    "ell1000-ac-q-phasor",
    "ell1000-ac-q-series",
    "ell1000-ac-q-parallel",
    "ell1000-ac-q-power",
    "ell1000-ac-q-pf",
    "ell1000-ac-q-bandwidth",
    "ell1000-ac-q-matching",
    "ell1000-ac-q-ac-network"
  ],
  "shortNotes": "Pure sinusoid RMS=peak/√2; e^(jωt) phasors map derivative to jω. Z_R=R, Z_L=jωL, Z_C=1/(jωC); series Z add, parallel Y add. S=VI*=P+jQ, PF=P/|S|, positive Q inductive. At series ω₀=1/√(LC), |I| is maximal, Δω=R/L and Q_s=ω₀L/R. AC port equivalents use complex impedances; conjugate match Z_L=Z_th* for flexible load, pure resistance optimum |Z_th|. Distinguish phase vs magnitude, RMS vs peak, individual vs total reactive power."
};
