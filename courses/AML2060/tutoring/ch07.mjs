import {chapter} from './author.mjs';
export default chapter("transducers",
"Nakra 4e §§1.2–1.3, Chs. 4–5; Holman 7e §§4.6–4.12, 4.19–4.31",
[
  [
    "chain",
    0,
    "Concept",
    "Start with the physical conversion, not the device name",
    "A transducer converts a physical quantity into a signal that can be interpreted by another system. For a pressure sensor, pressure may first deform a diaphragm (primary sensing element), then a resistive element converts strain into resistance change (secondary transduction), then a bridge converts resistance change to voltage, and conditioning and readout complete the chain. Some devices combine the primary and secondary functions in one physical structure. The functional decomposition helps you identify how disturbances enter and where calibration is needed.\n\nSelf-generating transducers produce an electrical response through energy conversion from the measurand or associated physical process; a thermocouple develops a thermoelectric voltage and a piezoelectric element produces charge in response to mechanical stress. Modulating transducers change an electrical property and require excitation to read that change, such as a resistive strain gauge or variable capacitor. Textbooks use active/passive terminology with different conventions, especially when discussing electronics. State the self-generating versus externally excited distinction explicitly rather than relying on a bare label.\n\nAnalog transducers yield a continuously varying output over an operating range, although noise and physical resolution limit distinguishability. Digital transducers may encode position as discrete code or pulses. A digital display does not guarantee that the sensing process itself was digital. An encoder can convert position to a code, while a digital voltmeter quantizes an analog voltage internally. For a pulse-count encoder, the observed pulse count gives increments of position, while an absolute encoder reports a code for position. Direction, missed pulses, reference position and finite code resolution matter.\n\nEach stage has sensitivity, range, bandwidth and uncertainty. Suppose z=h(x) and y=g(z). Local sensitivity dy/dx=g'(z)h'(x) when other variables are fixed. If ambient temperature affects either stage, cross-sensitivity adds additional terms. A high output signal cannot compensate for a primary sensor with negligible sensitivity or a transducer whose response is nonunique. Select by measurand, operating range, bandwidth, environment, loading, linearity, repeatability and calibration, not by sensitivity alone."
  ],
  [
    "resistive",
    1,
    "Derivation",
    "Potentiometric displacement and finite readout loading",
    "For an ideal uniform resistive track of total resistance R and length L, let α=x/L in [0,1]. The lower portion has resistance αR and upper portion (1−α)R. With a high-impedance readout, the same current V_ex/R flows through both. Voltage at the tap relative to the lower end is therefore V_ex α. The sensitivity is V_ex/L, constant in the ideal geometry.\n\nA finite input resistance R_m connected across the lower portion changes the division. The effective lower resistance is αR R_m/(αR+R_m). Write the output ratio as this lower resistance divided by the sum of upper and effective lower resistance. Simplify by multiplying numerator and denominator by αR+R_m:\n\n$$\n\\frac{V_o}{V_{\\rm ex}}=\\frac{\\alpha}{1+\\alpha(1-\\alpha)R/R_m}.\n$$\n\nThe ideal ratio α is recovered as R_m→∞. The loading term α(1−α) is zero at endpoints and largest at α=.5, so a two-point endpoint calibration cannot detect the nonlinear loading distortion in the interior. This directly connects to Chapter 1's endpoint counterexample.\n\nFor R=10 kΩ, R_m=20 kΩ and α=.5, the ratio is .5/[1+.25×.5]=.44444. A 5 V excitation would correspond to an ideal 2.5 V indication but a loaded 2.222 V indication in this conceptual equivalent model. If the user applies the unloaded inverse, the relative position is underestimated by .05556 of the track. The model neglects contact resistance, excitation source impedance, nonuniform resistivity and mechanical effects. Real sensor selection must account for them.\n\nAn ordinary resistive element can also respond to strain or temperature because resistance depends on resistivity and geometry, R=ρ_e L/A. Logarithmic differentiation gives dR/R=dρ_e/ρ_e+dL/L−dA/A. This is a useful bridge between strain gauges and temperature sensors: a resistance change is not automatically caused by the intended mechanical input."
  ],
  [
    "inductive",
    1,
    "Concept",
    "LVDT and inductive measurement: amplitude and sign",
    "A linear variable differential transformer (LVDT) has a primary winding and two secondary windings arranged around a movable magnetic core. The primary is conceptually excited by an alternating signal. Core position changes coupling to each secondary; their induced voltages are connected in opposition. At the symmetric null the magnitudes are equal and ideal differential output vanishes. Move toward one secondary and its coupling increases relative to the other, reversing the differential sign across the null.\n\nNear the null, symmetry implies the differential output is approximately an odd function of displacement. A Taylor model is V_d(x)≈kx+O(x³). Because the output is an AC waveform, displacement sign is associated with phase relative to the excitation reference; amplitude alone |V_d| cannot distinguish positive and negative displacement. A phase-sensitive demodulation stage converts the signed AC response to a calibrated low-frequency output. A conceptual model is v_d(t)=k x cos ω_c t. Multiply by a reference cos ω_c t and use cos²=(1+cos2ω_c t)/2; ideal low-pass filtering yields kx/2. Scale factor restores signed displacement.\n\n$$\nv_d(t)\\cos(\\omega_ct)=\\frac{kx}{2}[1+\\cos(2\\omega_ct)].\n$$\n\nThis model explains the information conversion without prescribing practical electrical construction. LVDT advantages include little electrical contact with the moving core and good repeatability near the calibrated range. Limitations include nonlinearity away from null, temperature and excitation dependence, residual null voltage, alignment, mechanical attachment and dynamic limits of demodulation. A nominal sensitivity in V/mm must specify excitation and conditioning.\n\nA variable-reluctance sensor changes inductance with magnetic path geometry. In a simplified magnetic circuit L=N²/ℜ with magnetic reluctance ℜ≈l/(μA) for a uniform path, so increasing a dominant air gap increases reluctance and decreases inductance. Fringing, permeability variation and saturation invalidate this ideal law outside a suitable range. Compare with capacitive gap sensing: both depend on geometry, but their fields and practical environmental sensitivities differ."
  ],
  [
    "capacitive",
    2,
    "Derivation",
    "Capacitive sensing and its linearization limits",
    "For ideal parallel conducting plates with overlapping area A, gap d and permittivity ε, the approximately uniform field is E=V/d. Surface charge density is εE, so total charge Q=εAV/d. The capacitance is Q/V=εA/d. Capacitance changes with gap, overlap area or dielectric constant. In gap sensing, define displacement x as increasing the initial gap d₀; then C(x)=εA/(d₀+x).\n\n$$\n\\frac{dC}{dx}=-\\frac{\\varepsilon A}{(d_0+x)^2},\\quad\n\\frac{C(x)}{C_0}=\\frac1{1+x/d_0}.\n$$\n\nUsing 1/(1+u)=1−u+u²−… for |u|<1 gives the first-order relative change ΔC/C₀≈−x/d₀. If x/d₀=.1, exact C/C₀=.90909 while linearized .9 differs by .00909 of C₀. At x/d₀=.5 exact .6667 versus .5, a substantial discrepancy. The gap must stay positive and within the validated geometry; the ideal formula ignores fringing and parasitic capacitance.\n\nWith a differential configuration of nominal equal gaps d₀±x, ideal capacitances C₁=εA/(d₀−x), C₂=εA/(d₀+x). Their normalized difference is\n\n$$\n\\frac{C_1-C_2}{C_1+C_2}=\\frac{x}{d_0},\\qquad |x|<d_0.\n$$\n\nProof: combine fractions over the same denominator d₀²−x²; the numerator difference has factor 2x, the sum factor 2d₀. Common multiplicative εA cancels under ideal matched geometry. This linearizes the ratio, not the raw capacitance difference. Mismatch, parasitic effects and electronics can destroy the cancellation. The diagram and parameter plot show the opposed gap mechanism conceptually.\n\nCapacitive transducers can be sensitive to small displacements but also to humidity, dielectric contamination, cable capacitance and plate tilt. If the required quantity is displacement, those effects are interfering inputs rather than the target signal. Calibration must represent actual environmental conditions."
  ],
  [
    "piezo-strain",
    2,
    "Concept",
    "Piezoelectric charge and resistive strain",
    "A piezoelectric material develops charge under appropriate mechanical stress. In a simplified calibrated mode Q=d_p F, where d_p is a charge sensitivity in C/N. If the element has effective capacitance C_p and ideal open-circuit behavior, V≈Q/C_p. A practical finite leakage resistance R creates a decay time constant R C_p. A step force produces an initial charge-related signal that decays as charge leaks; the resulting voltage response resembles a high-pass measurement chain. Thus piezoelectric sensors are often appropriate for changing forces but not truly steady force over long times unless the measurement system addresses leakage.\n\nAn idealized transfer from force to voltage is\n\n$$\n\\frac{V(s)}{F(s)}=\\frac{d_p}{C_p}\\frac{s\\tau}{1+s\\tau},\\qquad \\tau=RC_p.\n$$\n\nThis follows by modeling the generated current i=d_p dF/dt feeding parallel R and C_p: C_p V'+V/R=d_p F'. DC gain is zero for finite R; high-frequency gain tends to d_p/C_p within the valid physical bandwidth. The model is conceptual; real charge amplifiers and mechanical resonance modify the response.\n\nFor a resistive strain gauge, R=ρ_e L/A. Under uniaxial small strain ε, dL/L=ε and lateral strains approximately −νε for an isotropic substrate under appropriate uniaxial stress. Then dA/A≈−2νε and\n\n$$\nGF=\\frac{\\Delta R/R}{\\epsilon}\\approx1+2\\nu+\\frac{\\Delta\\rho_e/\\rho_e}{\\epsilon}.\n$$\n\nThe final term accounts for piezoresistivity. The gauge factor is a calibrated dimensionless sensitivity, not universally 1+2ν. With GF=2, R=120 Ω and ε=400 microstrain=4×10⁻⁴, resistance change is .096 Ω, a small fraction of baseline resistance. A bridge or other sensitive readout converts this change to voltage. Temperature changes may alter resistance independently; matching or compensation and calibration matter.\n\nDo not confuse strain ε (dimensionless) with stress σ (Pa) or gauge factor with Young's modulus. The gauge measures local strain; force or torque must be inferred using calibrated mechanical geometry or a justified constitutive model. Chapter 8 develops those relations."
  ],
  [
    "bridge",
    3,
    "Derivation",
    "Wheatstone bridge: exact relation, linear approximation and signs",
    "A conceptual bridge has two voltage-divider branches. Let upper/lower resistances of left branch be R₁,R₂ and right branch R₃,R₄. With excitation V_ex and negligible readout loading, midpoint voltages relative to the lower node are V_L=V_ex R₂/(R₁+R₂) and V_R=V_ex R₄/(R₃+R₄). Define output V_o=V_L−V_R. Balance requires R₂R₃=R₁R₄ (equivalent to equality of divider ratios).\n\n$$\nV_o=V_{\\rm ex}\\left(\\frac{R_2}{R_1+R_2}-\\frac{R_4}{R_3+R_4}\\right).\n$$\n\nTake R₁=R+ΔR, R₂=R₃=R₄=R. With δ=ΔR/R,\n\n$$\n\\frac{V_o}{V_{\\rm ex}}=\\frac1{2+\\delta}-\\frac12=-\\frac{\\delta}{2(2+\\delta)}\n\\approx-\\frac{\\delta}{4}.\n$$\n\nThe negative sign follows from placing the changing gauge in the upper-left arm and defining left minus right. Another arm or output polarity reverses the sign. Expanding 1/(2+δ) gives −δ/4+δ²/8−… . For δ=.002 and V_ex=5 V, exact output ≈−.0024975 V; linear approximation −.0025 V. This calculation concerns an ideal circuit model only, not a laboratory wiring procedure.\n\nFor all four small fractional changes δ_i=ΔR_i/R, linearize each divider around balance. The left midpoint change is V_ex(δ₂−δ₁)/4; right change V_ex(δ₄−δ₃)/4. Therefore\n\n$$\nV_o/V_{\\rm ex}\\approx(-\\delta_1+\\delta_2+\\delta_3-\\delta_4)/4.\n$$\n\nA common equal fractional resistance change cancels in the ideal symmetric bridge. Appropriate placement of gauges with opposite mechanical strain signs can add desired strain signals while suppressing common temperature effects. Real mismatches, lead resistance, excitation variation and gauge temperature coefficients limit cancellation. Avoid assuming every half- or full-bridge doubles or quadruples sensitivity without examining which arms change and their signs.\n\nAn instrumentation amplifier measures the differential output while ideally rejecting common-mode voltage. Common-mode rejection is finite; offset and input noise matter when the desired signal is millivolts on a much larger common-mode level. A large gain is limited by output range and bandwidth. Derive the conversion from strain to output and check dimensions before using a bridge calibration."
  ],
  [
    "conditioning",
    3,
    "Concept",
    "Signal conditioning: preserve information through the chain",
    "A conditioning stage may amplify, attenuate, filter, convert, isolate, demodulate or transmit a sensor signal. Its purpose is to make the information accessible to the readout while controlling interference and distortion. An ideal linear amplifier y=Gx+a has gain G and offset a. Output saturation occurs when required y exceeds the valid output range; clipping is not corrected by dividing by G afterward. An amplifier adds its own noise and may also amplify existing input noise. Increasing gain can improve input-referred converter resolution but not recover information lost before amplification.\n\nAn ideal low-pass filter obeying τ_f y'+y=x has H_LP=1/(1+sτ_f). Its magnitude falls at high frequency and phase lags. A complementary high-pass response H_HP=sτ_f/(1+sτ_f) can be obtained from x−y_LP. It suppresses DC, which is useful for some fluctuating measurements but destroys the mean level if that is the measurand. For harmonic signals the magnitude of an ideal differentiator is proportional to ω and that of an ideal integrator to 1/ω. Real implementations are band limited because high-frequency noise amplification or low-frequency drift would otherwise dominate.\n\n$$\nH_{\\rm LP}(i\\omega)=\\frac1{1+i\\omega\\tau_f},\\qquad\nH_{\\rm HP}(i\\omega)=\\frac{i\\omega\\tau_f}{1+i\\omega\\tau_f}.\n$$\n\nFiltering changes dynamic response; a clean-looking curve may be distorted in amplitude, phase or peak timing. Choose bandwidth relative to the information-bearing signal, not merely to make plots smooth. Chapter 11 connects analog filtering to alias prevention before sampling.\n\nTransmission can be voltage, current, optical or digital encoding depending on the system; cable impedance, noise coupling, ground-reference differences, finite bandwidth and transmission errors can alter the recorded signal. A digital channel can preserve codes robustly under appropriate error detection, but cannot fix inaccurate analog conversion. A complete measurement model includes calibration of the entire chain, not merely the primary sensing element.\n\nSelection example: a synthetic bridge signal is ±2 mV around zero; a readout accepts ±1 V. A gain of 100 gives ±.2 V, leaving headroom, while gain 1000 would demand ±2 V and clip. If the nominal converter step is 1 mV at its input, input-referred steps are 10 μV and 1 μV respectively, but the latter gain is invalid over the stated range. Gain selection balances range, noise and resolution. This is a mathematical illustration, not operational electrical advice."
  ]
],
[
  [
    "loaded-pot",
    "Loaded potentiometer ratio",
    "V_o/V_{\\rm ex}=\\alpha/[1+\\alpha(1-\\alpha)R/R_m]",
    "α=x/L; R total track; Rm readout resistance",
    "dimensionless",
    "ideal uniform track, resistive loading",
    "α=.5,R/Rm=.5 gives .4444"
  ],
  [
    "differential-cap",
    "Differential capacitive ratio",
    "(C_1-C_2)/(C_1+C_2)=x/d_0",
    "C1,C2 matched opposed gap capacitors; d0 nominal gap",
    "dimensionless",
    "ideal geometry, |x|<d0",
    "x=.1d0 gives .1"
  ],
  [
    "cap-slope",
    "Capacitive gap sensitivity",
    "dC/dx=-\\varepsilon A/(d_0+x)^2",
    "ε permittivity,A overlap,d0+x gap",
    "F/m",
    "parallel plates, negligible fringing",
    "at x=0 slope −C0/d0"
  ],
  [
    "piezo",
    "Ideal leaky piezoelectric response",
    "V(s)/F(s)=(d_p/C_p)s\\tau/(1+s\\tau)",
    "dp charge sensitivity; Cp capacitance; τ=RCp",
    "V/N",
    "lumped linear leakage model; supplementary device detail",
    "DC gain zero"
  ],
  [
    "bridge-exact",
    "Bridge exact divider difference",
    "V_o=V_{\\rm ex}[R_2/(R_1+R_2)-R_4/(R_3+R_4)]",
    "Ri four arm resistances; Vex excitation",
    "V",
    "negligible midpoint loading",
    "equal arms balance to 0"
  ],
  [
    "bridge-linear",
    "Four-arm bridge linear response",
    "V_o/V_{\\rm ex}\\approx(-\\delta_1+\\delta_2+\\delta_3-\\delta_4)/4",
    "δi fractional resistance change in arm i",
    "dimensionless",
    "initial equal arms, small changes",
    "equal common δ cancels"
  ],
  [
    "lowpass",
    "Low-pass magnitude",
    "|H_{\\rm LP}|=[1+(\\omega\\tau_f)^2]^{-1/2}",
    "ω angular frequency; τf filter time constant",
    "dimensionless",
    "ideal first-order low-pass",
    "ωτf=1 gives .707"
  ],
  [
    "gain-resolution",
    "Input-referred nominal readout step",
    "\\Delta_x=\\Delta_y/|G|",
    "G gain, Δy output step",
    "input units",
    "nonzero linear gain, no saturation",
    "1 mV at G=100 gives 10 μV"
  ]
],
[
  [
    "classification",
    "Conceptual",
    "Foundation",
    4,
    "Classify thermocouple, strain gauge and LVDT by self-generating versus externally excited transduction.",
    "Ask whether an excitation is needed to read property change.",
    "Thermocouple is self-generating thermoelectric voltage; strain gauge is externally excited resistive modulation; LVDT requires AC excitation and measures differential coupling. Active/passive vocabulary varies."
  ],
  [
    "pot",
    "Derivation",
    "Advanced",
    8,
    "Derive the loaded potentiometer divider and explain why endpoint calibration does not reveal loading.",
    "Parallel lower arm with readout resistance.",
    "Lower effective resistance αR Rm/(αR+Rm); divide by (1−α)R plus that resistance; simplify to α/[1+α(1−α)R/Rm]. Loading term zero at α=0 and 1, nonzero in interior."
  ],
  [
    "lvdt",
    "Conceptual",
    "Intermediate",
    5,
    "Why is LVDT output amplitude alone insufficient for signed displacement near null? Explain demodulation in the ideal model.",
    "Opposite directions reverse phase.",
    "v=kx cosωt; amplitude |kx| loses sign. Multiply by phase reference cosωt, low-pass to kx/2, then scale. Requires phase reference and calibrated linear range."
  ],
  [
    "cap",
    "Derivation",
    "Advanced",
    7,
    "For matched capacitances εA/(d−x) and εA/(d+x), derive normalized differential ratio and assumptions.",
    "Use common denominator.",
    "Difference has numerator 2εAx, sum 2εAd, both over d²−x²; ratio x/d. Requires matched plates, positive gaps and negligible parasitics."
  ],
  [
    "gauge",
    "Numerical",
    "Intermediate",
    5,
    "A 350 Ω gauge with GF=2.1 experiences 600 microstrain. Calculate ΔR.",
    "ΔR=R GF ε.",
    "ΔR=350×2.1×.0006=.441 Ω. Calibration, temperature and loading still matter."
  ],
  [
    "bridge",
    "Derivation",
    "Advanced",
    8,
    "Derive first-order bridge output for four fractional changes and show common-mode cancellation.",
    "Linearize each divider about equal resistances.",
    "Left midpoint/Vex≈1/2+(δ₂−δ₁)/4, right≈1/2+(δ₄−δ₃)/4; subtract. Equal δ gives zero first-order output; actually exact for common equal scaling of all ideal arms."
  ],
  [
    "bridge-number",
    "Numerical",
    "Intermediate",
    6,
    "Quarter bridge upper-left gauge δ=.004, Vex=2.5 V. Find signed exact and linear output.",
    "Define left minus right.",
    "Exact −2.5×.004/[2(2.004)]=−.002495 V; linear −.0025 V. Sign reverses if output convention changes."
  ],
  [
    "piezo",
    "Conceptual",
    "Advanced",
    5,
    "Explain why finite leakage makes the simple piezoelectric sensor unsuitable for long-duration constant-force measurement.",
    "Evaluate transfer function at s=0.",
    "H=(dp/Cp)sτ/(1+sτ), DC gain zero; response to a force step decays. Changing forces produce signal, but calibration and dynamics matter."
  ],
  [
    "filter",
    "Numerical",
    "Intermediate",
    6,
    "A first-order low-pass τ=.05 s observes a 10 Hz sinusoid. Determine magnitude ratio and phase.",
    "ωτ=2πfτ.",
    "ωτ=π; M=1/√(1+π²)=.3033, phase −atanπ≈−72.34°. Filtering substantially distorts this component."
  ],
  [
    "gain",
    "Engineering application",
    "Intermediate",
    6,
    "Input spans ±4 mV and readout spans ±.8 V. Compare ideal gains 100 and 250. If Δy=.5 mV, what is usable input-referred step?",
    "Check range before dividing resolution.",
    "G100 yields ±.4 V and Δx=5 μV. G250 requires ±1 V and clips, so nominal 2 μV input step is not useful for entire range."
  ],
  [
    "chain",
    "Experimental interpretation",
    "Advanced",
    6,
    "A strain measurement changes when room temperature changes at constant reference load. Give a model and distinguish two possible remedies.",
    "Introduce an interfering variable and an independent reference.",
    "Use y=a+bε+cΔT. Compensation can estimate T and subtract cΔT, with propagated uncertainty; matched bridge may cancel common thermal resistance change if sensitivities match. Validate under intended conditions."
  ]
],
[[1,"Potentiometer loading nonlinearity","Track/readout resistance ratio",0,3,0.1,0.5,0,1,0,1,(x,a)=>x/(1+x*(1-x)*a),"Relative position α","Output / excitation","Endpoints remain ideal while finite loading bends the middle. Larger R/Rm gives more deviation."],
[1,"LVDT signed differential characteristic","Normalized cubic coefficient",-0.25,0.25,0.025,0,-1,1,-1.4,1.4,(x,a)=>x+a*x*x*x,"Normalized displacement","Signed output","Synthetic odd response near null. Change curvature to see the limits of linear sensitivity; positive and negative displacement have opposite signs."],
[2,"Capacitance versus relative gap","Nominal capacitance (pF)",10,100,5,50,0.5,2,0,200,(x,a)=>a/x,"Gap / nominal gap","Capacitance (pF)","Ideal inverse-gap law; changing gap by equal amounts does not produce equal capacitance changes."],
[2,"Leaky piezoelectric step output","Leakage time constant (s)",0.2,2,0.1,0.8,0,8,0,1,(t,a)=>Math.exp(-t/a),"Time (s)","Normalized voltage","A conceptual force step causes initial signal then decay. Increase τ to prolong response; finite leakage still removes DC."],
[3,"Quarter-bridge nonlinearity","Excitation scale (V)",1,5,0.25,2.5,-0.1,0.1,-0.15,0.15,(x,a)=>-a*x/(2*(2+x)),"Fractional resistance change","Output (V)","Exact unloaded divider model. The slope near balance is −Vex/4; larger changes reveal asymmetry."],
[3,"High-pass response","Filter time constant (s)",0.05,1,0.05,0.3,0,10,0,1,(w,a)=>w*a/Math.sqrt(1+(w*a)**2),"Angular frequency (rad/s)","Magnitude ratio","DC is rejected, high frequencies approach unity. Compare low-pass in Chapter 6; filtering is not automatically suitable for mean measurements."]],
[
  "Identify physical conversion and which element requires excitation.",
  "Analyze the forward response, invert only over the calibrated range and include loading.",
  "LVDT phase conveys sign; capacitive gap response is nonlinear unless a justified differential ratio is used.",
  "Piezoelectric leakage limits static force sensing; strain-gauge factor is calibrated.",
  "Bridge signs depend on arm and polarity; common fractional changes can cancel.",
  "Conditioning must preserve relevant bandwidth and avoid clipping; account for noise and transmission."
]);
