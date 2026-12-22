// Original course content; structured shared-renderer module.
export default {
  "id": "ell1000-transients",
  "title": "Capacitors, inductors and transients",
  "source": "Hughes 10th ed., §§5.1–5.8, 5.14–5.19, 8.1–8.13; original explanation, examples and diagrams. Mutual-inductance/energy and general first-order reduction are supporting depth.",
  "status": "authored-draft-review-pending",
  "objectives": [
    "Derive capacitor and inductor laws and connect them to field energy.",
    "Compute uncoupled series and parallel equivalents; distinguish DC steady state from transient behavior.",
    "Solve RC and RL first-order responses with nonzero initial conditions and check energy balances.",
    "Interpret mutual coupling and idealized limits without confusing model predictions with physical measurements."
  ],
  "sections": [
    [
      0,
      "Capacitance and inductance models"
    ],
    [
      14,
      "Series and parallel equivalents"
    ],
    [
      24,
      "RC and RL first-order step responses"
    ],
    [
      40,
      "Initial conditions, state and energy accounting"
    ],
    [
      50,
      "Mutual inductance and coupled magnetic energy (selective)"
    ]
  ],
  "topics": [
    {
      "id": "ell1000-transients-t1",
      "title": "Capacitance and inductance models",
      "blockStart": 0
    },
    {
      "id": "ell1000-transients-t2",
      "title": "Series and parallel equivalents",
      "blockStart": 14
    },
    {
      "id": "ell1000-transients-t3",
      "title": "RC and RL first-order step responses",
      "blockStart": 24
    },
    {
      "id": "ell1000-transients-t4",
      "title": "Initial conditions, state and energy accounting",
      "blockStart": 40
    },
    {
      "id": "ell1000-transients-t5",
      "title": "Mutual inductance and coupled magnetic energy (selective)",
      "blockStart": 50
    }
  ],
  "blocks": [
    {
      "kind": "text",
      "type": "Section",
      "value": "Capacitance and inductance models"
    },
    {
      "kind": "text",
      "type": "Why memory matters",
      "value": "A purely resistive network responds algebraically to changes in ideal sources; a capacitor or inductor introduces a state variable whose evolution depends on the past. A capacitor stores energy in an electric field; an inductor stores energy in a magnetic field. The analogy to Applied Mechanics is useful: an elastic spring stores energy in displacement and a mass stores energy in velocity. The mathematical connection is state and energy, not a literal interchange of units. Prerequisites: derivatives, integrals, DC equivalents and passive signs. All experiments in this chapter are simulations."
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/trans-elements.svg"
    },
    {
      "kind": "text",
      "type": "Capacitor from charge and voltage",
      "value": "Take two ideal conductive plates with potentials differing by v, equal and opposite plate charges, and insulating material separating them. In a linear dielectric and fixed geometry, q=Cv. Here q is charge on the terminal labeled positive, not total net charge of the two plates. Since current entering that terminal is dq/dt, the constitutive law follows. The capacitance C is measured in farads (C/V). Current into the capacitor changes its voltage; it does not imply charge carriers traverse the ideal insulating layer."
    },
    {
      "kind": "math",
      "value": "q=Cv_C,\\qquad i_C=C\\frac{dv_C}{dt}"
    },
    {
      "kind": "text",
      "type": "Parallel-plate idealization",
      "value": "For wide plates with area A and separation d much smaller than plate dimensions, neglect fringe fields and assume uniform permittivity ε. The field magnitude is E=σ/ε=q/(ε A). Integrating across the gap gives v=Ed=qd/(ε A); therefore C=εA/d. Increasing area increases stored charge at fixed voltage; increasing separation decreases capacitance. The formula is an approximation for this geometry, not a universal capacitance law."
    },
    {
      "kind": "math",
      "value": "C=\\frac{\\epsilon A}{d},\\qquad E=\\frac{v}{d}"
    },
    {
      "kind": "text",
      "type": "Energy derivation",
      "value": "Under passive references, p=vi=Cv dv/dt. Integrate in time from zero voltage to v; substituting u=v gives W=∫₀ᵛ Cu du. This is nonnegative for either polarity and depends only on the state for an ideal constant C. Energy can decrease when power is negative, so a capacitor can return previously stored energy. If ε is linear, electric-field energy density is εE²/2, integrated over the ideal plate volume Ad; substituting E=v/d recovers Cv²/2."
    },
    {
      "kind": "math",
      "value": "W_C=\\frac12Cv_C^2,\\qquad w_e=\\frac12\\epsilon E^2"
    },
    {
      "kind": "text",
      "type": "Inductor from flux linkage",
      "value": "Let a coil have flux linkage λ (sum of linked magnetic flux over its turns, in Wb-turn). For an ideal linear inductor λ=Li. Under passive references, terminal voltage is the derivative dλ/dt. Faraday’s induced EMF opposes the change of flux, but the externally applied passive terminal voltage balances that EMF; this explains the positive sign in v_L=L di/dt. L has units H = V s/A."
    },
    {
      "kind": "math",
      "value": "\\lambda=Li_L,\\qquad v_L=L\\frac{di_L}{dt}"
    },
    {
      "kind": "text",
      "type": "Magnetic energy",
      "value": "With passive signs p=iL di/dt. Integrate from i=0 to i: W_L=Li²/2. The derivation requires constant L and a reversible ideal magnetic relation. Real cores can saturate and have hysteresis, and windings have resistance. These losses are not captured by the ideal law. A simple long air-core solenoid with N turns, length ℓ and area A has approximately B=μ₀Ni/ℓ and λ=NBA, so L≈μ₀N²A/ℓ. This is a field-model connection to the next magnetics chapter."
    },
    {
      "kind": "math",
      "value": "W_L=\\frac12Li_L^2,\\qquad L\\approx\\mu_0N^2A/\\ell"
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "A model 20 µF capacitor has voltage changing at 100 V/s, giving i=20×10⁻⁶×100=2 mA. At 3 V, stored energy is 90 µJ. A 50 mH inductor with current changing at 2 A/s has terminal voltage 0.1 V; at current 0.04 A its stored energy is 40 µJ. Neither stored energy formula implies constant voltage or constant current at all times."
    },
    {
      "kind": "text",
      "type": "Section",
      "value": "Series and parallel equivalents"
    },
    {
      "kind": "text",
      "type": "Capacitors in parallel",
      "value": "Their voltages are equal, while charge and current add. q_tot=ΣC_k v, so C_eq=ΣC_k. Parallel capacitance is larger than each. With finite currents and compatible initial voltages this reproduces terminal response; joining differently charged ideal capacitors directly creates a singular idealization and requires a real impedance model."
    },
    {
      "kind": "math",
      "value": "C_p=\\sum C_k"
    },
    {
      "kind": "text",
      "type": "Capacitors in series",
      "value": "Series current is common. Thus dv_k/dt=i/C_k; the total voltage derivative equals iΣ(1/C_k). Therefore C_s=(Σ1/C_k)⁻¹. For initially uncharged capacitors with no isolated-node net charge, the magnitudes of their series charges coincide; then v_k=q/C_k and the smaller capacitance has larger voltage. Pre-existing charges can add constant voltage offsets; equivalent capacitance predicts incremental terminal behavior, not every internal state."
    },
    {
      "kind": "math",
      "value": "C_s=\\left(\\sum_k C_k^{-1}\\right)^{-1}"
    },
    {
      "kind": "text",
      "type": "Inductors without mutual coupling",
      "value": "Series currents are equal; sum voltages L_k di/dt to obtain L_s=ΣL_k. For parallel uncoupled branches, the common voltage gives di_k/dt=v/L_k; total current derivative sums them, so L_p=(Σ1/L_k)⁻¹. Pre-existing circulating branch currents can persist in ideal lossless models; terminal equivalent current is not sufficient to reconstruct each state. Mutual coupling invalidates these simple rules."
    },
    {
      "kind": "math",
      "value": "L_s=\\sum L_k,\\qquad L_p=\\left(\\sum_k L_k^{-1}\\right)^{-1}"
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/trans-combinations.svg"
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "A 2 µF and 3 µF initially uncharged pair in series have C_s=1.2 µF. At a total voltage 5 V their common charge magnitude is 6 µC; v₁=3 V and v₂=2 V. Energy sum=9+6=15 µJ, equal to ½(1.2 µF)(5 V)². Two uncoupled inductors of 0.2 and 0.3 H in parallel have equivalent 0.12 H; if currents initially zero and common terminal-voltage impulse integral is 0.006 V s (finite integral of a modeled waveform), currents become 0.03 and 0.02 A. Total 0.05 A gives λ_equiv=L_p i_tot=0.006 V s."
    },
    {
      "kind": "text",
      "type": "Misconception",
      "value": "Memorizing capacitor rules as the reverse of resistor rules is not enough. The underlying distinction is that capacitor current responds to voltage derivative and inductor voltage responds to current derivative. Always identify terminal topology, initial state assumptions and mutual coupling before reduction."
    },
    {
      "kind": "text",
      "type": "Section",
      "value": "RC and RL first-order step responses"
    },
    {
      "kind": "text",
      "type": "Mathematical setup",
      "value": "An ideal switching instant t=0 separates a pre-event circuit determining the initial state and a post-event circuit determining its evolution. Define t=0⁻ and t=0⁺ as left and right limits. Do not assume the circuit was initially relaxed unless stated. If capacitor current is finite, integrate i=C dv/dt over the infinitesimal interval: the integral vanishes; v_C cannot jump. Similarly a finite inductor voltage implies continuous i_L. These statements exclude ideal impulses."
    },
    {
      "kind": "math",
      "value": "v_C(0^+)=v_C(0^-),\\qquad i_L(0^+)=i_L(0^-)"
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/trans-rc-rl.svg"
    },
    {
      "kind": "text",
      "type": "RC natural and forced response",
      "value": "For t≥0, a constant Thévenin source V_f and series resistance R>0 drive a linear capacitor C. KVL yields V_f=Ri+v_C. Substitute i=C dv_C/dt to get τ dv_C/dt+v_C=V_f, τ=RC. Shift the state y=v_C−V_f. Then dy/dt=−y/τ. For y≠0 separate dy/y=−dt/τ; integrate from y₀ to y(t) to obtain ln|y/y₀|=−t/τ. Sign remains that of y₀; if y₀=0 the constant solution satisfies the equation. Thus:"
    },
    {
      "kind": "math",
      "value": "v_C(t)=V_f+(v_0-V_f)e^{-t/(RC)},\\qquad i_C(t)=\\frac{V_f-v_0}{R}e^{-t/(RC)}"
    },
    {
      "kind": "text",
      "type": "Physical interpretation",
      "value": "The difference from final voltage decays by the factor e⁻¹≈0.3679 every time constant. At t=τ, about 63.2% of the initial-to-final voltage change has occurred. At 5τ the residual is about 0.67%, not exactly zero. If v₀>V_f, the capacitor voltage decreases and current referenced into its positive terminal is negative. At t→∞ current is zero because derivative vanishes; the capacitor acts as an open branch in the settled DC model, not at every instant."
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/trans-rc-response.svg"
    },
    {
      "kind": "text",
      "type": "Worked RC example",
      "value": "R=2 kΩ, C=100 µF, V_f=5 V, v₀=1 V. τ=0.2 s. Initial current=(5−1)/2000=2 mA. At t=0.2 s, v_C=5−4/e≈3.5285 V and i≈0.7358 mA. Final voltage is 5 V. To find the first time voltage reaches 4 V, set 5−4e^(−t/0.2)=4 → e^(−t/0.2)=1/4 → t=0.2 ln 4≈0.2773 s. The logarithm argument is dimensionless."
    },
    {
      "kind": "text",
      "type": "RL derivation",
      "value": "For t≥0 a constant Thévenin source V_s and equivalent series R>0 drive ideal inductor L. KVL V_s=Ri_L+L di_L/dt gives τ=L/R and i_f=V_s/R. Subtract i_f, separate variables and integrate identically to the RC equation. The inductor voltage follows from L di/dt."
    },
    {
      "kind": "math",
      "value": "i_L(t)=i_f+(i_0-i_f)e^{-tR/L},\\qquad v_L(t)=R(i_f-i_0)e^{-tR/L}"
    },
    {
      "kind": "text",
      "type": "Worked RL example",
      "value": "R=100 Ω, L=0.5 H; V_s=2 V and i₀=5 mA. τ=5 ms and i_f=20 mA. At t=τ, i=20−15/e≈14.482 mA; v_L=1.5/e≈0.5518 V. Current cannot jump under finite voltage, so at t=0⁺ it is still 5 mA. At t→∞ voltage is zero; constant current does not imply zero magnetic energy."
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/trans-rl-response.svg"
    },
    {
      "kind": "text",
      "type": "General first-order method",
      "value": "For a linear post-event network with exactly one independent storage state and a well-defined positive finite equivalent resistance, replace the rest of the circuit as seen by the element with a Thévenin equivalent. Find x(0⁺) by continuity, x(∞) from the settled DC circuit, and τ from R_seen C or L/R_seen. R_seen is the resistance looking into the post-event network with independent sources suppressed symbolically; dependent sources remain. Then x(t)=x∞+[x(0⁺)−x∞]exp(−t/τ). If the source varies with time, use the differential equation rather than a constant-final-value ansatz. Multiple independent states generally require more than one exponential; zero, negative or infinite effective resistance require separate analysis."
    },
    {
      "kind": "math",
      "value": "x(t)=x_\\infty+(x_0-x_\\infty)e^{-t/\\tau}"
    },
    {
      "kind": "text",
      "type": "Interactive model",
      "value": "The response graph shows an RC voltage with fixed V_f=5 V, v₀=1 V and C=100 µF. The slider varies R in kΩ; time is in seconds. Resistance raises τ, so the curve becomes slower even though the final voltage is unchanged. For an RL circuit with fixed L and changed resistance, τ=L/R moves in the opposite direction; the ultimate current may also change if the applied source voltage is fixed. The offline model exports both solutions for arbitrary finite initial states and positive time constants."
    },
    {
      "kind": "text",
      "type": "Section",
      "value": "Initial conditions, state and energy accounting"
    },
    {
      "kind": "text",
      "type": "Discharge energy",
      "value": "For source-free RC with R>0 and initial v₀, voltage=v₀e^(−t/RC), resistor dissipation p_R=v₀²/R·e^(−2t/RC). Integrating from 0 to infinity gives (v₀²/R)(RC/2)=Cv₀²/2, exactly the initial stored energy. Equivalent source-free RL gives i=i₀e^(−tR/L), p_R=Ri₀²e^(−2tR/L); integral=Ri₀²(L/2R)=Li₀²/2. Energy decays twice as fast in exponent as the state amplitude."
    },
    {
      "kind": "math",
      "value": "W_C(t)=\\frac12 Cv_0^2e^{-2t/(RC)},\\qquad W_L(t)=\\frac12 Li_0^2e^{-2tR/L}"
    },
    {
      "kind": "text",
      "type": "Charging energy from constant source",
      "value": "Let an initially uncharged capacitor reach V_f through positive R from a constant ideal source. Source-delivered energy is ∫ V_f i dt=V_f ∫i dt=CV_f². Final stored energy is CV_f²/2. The remaining CV_f²/2 is dissipated in R. It is independent of R because a larger resistor reduces instantaneous power but increases the duration. The singular R=0 case is not obtained by substituting zero in the ordinary differential equation; omitted parasitics or waveform constraints become essential."
    },
    {
      "kind": "math",
      "value": "W_s=CV_f^2,\\qquad W_R=\\frac12 CV_f^2,\\qquad W_C(\\infty)=\\frac12 CV_f^2"
    },
    {
      "kind": "text",
      "type": "General nonzero initial voltage",
      "value": "For constant source V_f, initial v₀ and positive series R, source energy is V_f C(V_f−v₀), capacitor energy change is C(V_f²−v₀²)/2. Subtraction yields resistor loss C(V_f−v₀)²/2, always nonnegative even if source energy is negative. Resistive loss is directly tied to the square of the required state change. This follows equally by integrating Ri²."
    },
    {
      "kind": "math",
      "value": "W_R=\\frac12 C(V_f-v_0)^2"
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/trans-energy.svg"
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "C=100 µF, v₀=4 V, V_f=1 V. Source energy=100 µF×1×(−3)=−300 µJ, so the modeled source absorbs energy. Capacitor energy change=50 µF×(1−16)=−750 µJ. Resistor loss=450 µJ. Balance −300=−750+450 in µJ. The resistor never supplies energy."
    },
    {
      "kind": "text",
      "type": "Initial and final traps",
      "value": "A capacitor is not generally an ideal short at 0⁺: it imposes its initial voltage. An inductor is not generally an open at 0⁺: it imposes its initial current. Use the actual stored state. Only a zero-voltage capacitor or zero-current inductor can be represented by those special initial constraints. At DC steady state an ideal capacitor has zero current and an ideal inductor has zero voltage, if such a state exists."
    },
    {
      "kind": "text",
      "type": "Section",
      "value": "Mutual inductance and coupled magnetic energy (selective)"
    },
    {
      "kind": "text",
      "type": "Coupling intuition",
      "value": "Two coils may share part of their magnetic flux. A changing current in coil 1 then contributes to the flux linkage of coil 2. For linear reciprocal coupling, use a common signed mutual inductance M; polarity depends on reference orientation. Dots on an ideal schematic identify relative winding orientations. With both currents referenced entering dotted terminals and both voltages measured dot-to-undotted, choose positive M. Reversing one reference changes the off-diagonal signs."
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/trans-mutual.svg"
    },
    {
      "kind": "math",
      "value": "\\lambda_1=L_1i_1+Mi_2,\\quad \\lambda_2=Mi_1+L_2i_2,\\qquad v_k=d\\lambda_k/dt"
    },
    {
      "kind": "text",
      "type": "Energy and coupling bound",
      "value": "For constant L₁,L₂,M, integrate total absorbed power v₁i₁+v₂i₂. The cross terms are M(i₁ di₂/dt+i₂ di₁/dt)=M d(i₁i₂)/dt. Thus W=½L₁i₁²+Mi₁i₂+½L₂i₂². A passive reversible magnetic model cannot have negative stored energy for any state. Completing the square gives W=½L₁(i₁+Mi₂/L₁)²+½(L₂−M²/L₁)i₂². Therefore |M|≤√(L₁L₂). The dimensionless coupling coefficient k=|M|/√(L₁L₂) lies between 0 and 1."
    },
    {
      "kind": "math",
      "value": "W=\\frac12 L_1i_1^2+Mi_1i_2+\\frac12 L_2i_2^2,\\qquad |M|\\le\\sqrt{L_1L_2}"
    },
    {
      "kind": "text",
      "type": "Series effective inductance",
      "value": "For a series connection where reference currents both enter dots i₁=i₂=i, total passive voltage is v₁+v₂=(L₁+L₂+2M)di/dt. If winding polarity reverses relative to series current, the sign becomes negative and L_eq=L₁+L₂−2M. The uncoupled limit M=0 recovers the earlier series rule. A zero equivalent in the ideal perfectly coupled cancellation limit signals omitted leakage and resistance matter."
    },
    {
      "kind": "math",
      "value": "L_{\\rm eq}=L_1+L_2\\pm2M"
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "L₁=0.2 H, L₂=0.8 H and k=0.5 yield M=0.2 H. Series aiding L_eq=1.4 H, opposing L_eq=0.6 H. For i₁=0.1 A and i₂=0.05 A both entering dots, W=0.001+0.001+0.001=3 mJ. These equations are conceptual models connecting to transformers; do not infer real winding limits from them."
    },
    {
      "kind": "text",
      "type": "Chapter checkpoint",
      "value": "Start with state variables and post-event circuit; use continuity only for finite excitations. Derive the time constant from the relevant port resistance, not necessarily the resistor drawn nearest the element. Verify initial limit, final limit, derivative sign and energy balance. In a coupled network, declare dot references before using mutual terms."
    }
  ],
  "formulas": [
    {
      "id": "ell1000-transients-cap",
      "name": "Linear capacitor",
      "tex": "q=Cv,\\quad i=C\\,dv/dt",
      "variables": "q: terminal charge; C: capacitance; v: voltage",
      "units": "C, F, V, A",
      "conditions": "Ideal constant C; passive sign",
      "example": "20 µF × 100 V/s=2 mA",
      "significance": "Charge memory",
      "limitations": "Ideal constant C; passive sign",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t1"
    },
    {
      "id": "ell1000-transients-plates",
      "name": "Parallel-plate capacitance",
      "tex": "C=\\epsilon A/d",
      "variables": "ε permittivity; A plate area; d gap",
      "units": "F, F/m, m², m",
      "conditions": "Uniform dielectric; negligible fringing",
      "example": "ε doubles → C doubles",
      "significance": "Field to terminal model",
      "limitations": "Uniform dielectric; negligible fringing",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t1"
    },
    {
      "id": "ell1000-transients-inductor",
      "name": "Linear inductor",
      "tex": "\\lambda=Li,\\quad v=L\\,di/dt",
      "variables": "λ flux linkage; L inductance; i current",
      "units": "Wb-turn, H, A, V",
      "conditions": "Linear constant L; passive sign",
      "example": "50 mH × 2 A/s=0.1 V",
      "significance": "Current memory",
      "limitations": "Linear constant L; passive sign",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t1"
    },
    {
      "id": "ell1000-transients-cap-energy",
      "name": "Capacitor energy",
      "tex": "W_C=Cv_C^2/2",
      "variables": "C, v_C",
      "units": "J, F, V",
      "conditions": "Ideal constant C",
      "example": "20 µF,3 V →90 µJ",
      "significance": "Electric field energy",
      "limitations": "Ideal constant C",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t1"
    },
    {
      "id": "ell1000-transients-ind-energy",
      "name": "Inductor energy",
      "tex": "W_L=Li_L^2/2",
      "variables": "L, i_L",
      "units": "J, H, A",
      "conditions": "Ideal constant L",
      "example": "50 mH,40 mA →40 µJ",
      "significance": "Magnetic field energy",
      "limitations": "Ideal constant L",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t1"
    },
    {
      "id": "ell1000-transients-solenoid",
      "name": "Long solenoid inductance",
      "tex": "L\\approx\\mu_0N^2A/\\ell",
      "variables": "N turns; A area; ℓ length; μ₀ vacuum permeability",
      "units": "H, m², m, H/m",
      "conditions": "Long uniform air-core approximation",
      "example": "N doubles → L quadruples",
      "significance": "Geometry and flux linkage",
      "limitations": "Long uniform air-core approximation",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t1"
    },
    {
      "id": "ell1000-transients-cap-series",
      "name": "Series capacitance",
      "tex": "C_s=(\\sum C_k^{-1})^{-1}",
      "variables": "C_k: individual capacitances",
      "units": "F",
      "conditions": "Ideal series topology; initial state offsets accounted for",
      "example": "2 and 3 µF →1.2 µF",
      "significance": "Voltage derivative adds",
      "limitations": "Ideal series topology; initial state offsets accounted for",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t2"
    },
    {
      "id": "ell1000-transients-cap-parallel",
      "name": "Parallel capacitance",
      "tex": "C_p=\\sum C_k",
      "variables": "C_k: individual capacitances",
      "units": "F",
      "conditions": "Compatible terminal voltages",
      "example": "2 and 3 µF →5 µF",
      "significance": "Charge adds",
      "limitations": "Compatible terminal voltages",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t2"
    },
    {
      "id": "ell1000-transients-ind-series",
      "name": "Series inductance",
      "tex": "L_s=\\sum L_k",
      "variables": "L_k: individual inductances",
      "units": "H",
      "conditions": "Uncoupled inductors; consistent currents",
      "example": "0.2+0.3=0.5 H",
      "significance": "Voltage adds",
      "limitations": "Uncoupled inductors; consistent currents",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t2"
    },
    {
      "id": "ell1000-transients-ind-parallel",
      "name": "Parallel inductance",
      "tex": "L_p=(\\sum L_k^{-1})^{-1}",
      "variables": "L_k: uncoupled inductances",
      "units": "H",
      "conditions": "Uncoupled branches; state offsets accounted for",
      "example": "0.2∥0.3=0.12 H",
      "significance": "Current derivative adds",
      "limitations": "Uncoupled branches; state offsets accounted for",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t2"
    },
    {
      "id": "ell1000-transients-continuity",
      "name": "State continuity",
      "tex": "v_C(0^+)=v_C(0^-),\\quad i_L(0^+)=i_L(0^-)",
      "variables": "v_C capacitor voltage; i_L inductor current",
      "units": "V, A",
      "conditions": "Finite current/voltage; no impulses",
      "example": "v_C initially 1 V remains 1 V at 0+",
      "significance": "Initial condition",
      "limitations": "Finite current/voltage; no impulses",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t3"
    },
    {
      "id": "ell1000-transients-rc-tau",
      "name": "RC time constant",
      "tex": "\\tau_{RC}=R_{\\rm seen}C",
      "variables": "R_seen post-event port resistance; C capacitance",
      "units": "s, Ω, F",
      "conditions": "One independent state; positive R",
      "example": "2 kΩ ×100 µF=0.2 s",
      "significance": "Response rate",
      "limitations": "One independent state; positive R",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t3"
    },
    {
      "id": "ell1000-transients-rc",
      "name": "RC step response",
      "tex": "v_C=V_f+(v_0-V_f)e^{-t/(RC)}",
      "variables": "v₀ initial, V_f final voltage; t≥0",
      "units": "V, s",
      "conditions": "Constant source; ideal C,R>0",
      "example": "5−4/e at t=τ",
      "significance": "State trajectory",
      "limitations": "Constant source; ideal C,R>0",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t3"
    },
    {
      "id": "ell1000-transients-rc-current",
      "name": "RC current",
      "tex": "i_C=(V_f-v_0)e^{-t/(RC)}/R",
      "variables": "i_C into positive terminal",
      "units": "A",
      "conditions": "Same RC conditions",
      "example": "(5−1)/2 kΩ=2 mA at t=0",
      "significance": "Derivative response",
      "limitations": "Same RC conditions",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t3"
    },
    {
      "id": "ell1000-transients-rl-tau",
      "name": "RL time constant",
      "tex": "\\tau_{RL}=L/R_{\\rm seen}",
      "variables": "L inductance; R_seen post-event resistance",
      "units": "s, H, Ω",
      "conditions": "One independent state; positive resistance",
      "example": "0.5 H/100 Ω=5 ms",
      "significance": "Response rate",
      "limitations": "One independent state; positive resistance",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t3"
    },
    {
      "id": "ell1000-transients-rl",
      "name": "RL step response",
      "tex": "i_L=i_f+(i_0-i_f)e^{-tR/L}",
      "variables": "i₀ initial; i_f=V_s/R final",
      "units": "A, s",
      "conditions": "Constant source; positive R,L",
      "example": "20−15/e mA at t=τ",
      "significance": "State trajectory",
      "limitations": "Constant source; positive R,L",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t3"
    },
    {
      "id": "ell1000-transients-rl-voltage",
      "name": "RL transient voltage",
      "tex": "v_L=R(i_f-i_0)e^{-tR/L}",
      "variables": "v_L passive terminal voltage; i_f,i₀",
      "units": "V",
      "conditions": "Same RL conditions",
      "example": "1.5/e V at t=τ",
      "significance": "Derivative response",
      "limitations": "Same RL conditions",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t3"
    },
    {
      "id": "ell1000-transients-time-target",
      "name": "First-order crossing time",
      "tex": "t=-\\tau\\ln\\!\\left(\\frac{x_*-x_\\infty}{x_0-x_\\infty}\\right)",
      "variables": "x_* target between initial/final; x₀≠x∞",
      "units": "s",
      "conditions": "Ratio in (0,1]; monotonic step",
      "example": "τ ln4 for residual 1/4",
      "significance": "Time to a state",
      "limitations": "Ratio in (0,1]; monotonic step",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t3"
    },
    {
      "id": "ell1000-transients-energy-rc-loss",
      "name": "RC step dissipation",
      "tex": "W_R=C(V_f-v_0)^2/2",
      "variables": "C: capacitance; v₀,V_f: initial/final voltages",
      "units": "J, F, V",
      "conditions": "Constant source and positive R; integrate over infinite settling time",
      "example": "100 µF,4→1 V gives 450 µJ",
      "significance": "Energy conservation",
      "limitations": "Constant source and positive R; integrate over infinite settling time",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t4"
    },
    {
      "id": "ell1000-transients-energy-state",
      "name": "Source-free state energy",
      "tex": "W=W_0e^{-2t/\\tau}",
      "variables": "W₀ initial stored energy; τ state time constant",
      "units": "J, s",
      "conditions": "Ideal source-free first-order resistive discharge",
      "example": "At t=τ, W/W₀=e⁻²≈0.1353",
      "significance": "Energy decay",
      "limitations": "Ideal source-free first-order resistive discharge",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t4"
    },
    {
      "id": "ell1000-transients-mutual",
      "name": "Coupled inductors",
      "tex": "v_1=L_1\\dot i_1+M\\dot i_2,\\quad v_2=M\\dot i_1+L_2\\dot i_2",
      "variables": "L₁,L₂ self inductance; M signed mutual",
      "units": "V, H, A/s",
      "conditions": "Linear reciprocal constant coupling; dot references",
      "example": "M=0 gives independent inductors",
      "significance": "Linked flux",
      "limitations": "Linear reciprocal constant coupling; dot references",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t5"
    },
    {
      "id": "ell1000-transients-coupling",
      "name": "Coupling bound",
      "tex": "|M|\\le\\sqrt{L_1L_2},\\quad k=|M|/\\sqrt{L_1L_2}",
      "variables": "k coupling coefficient; L₁,L₂>0",
      "units": "H, dimensionless",
      "conditions": "Passive reversible inductance matrix",
      "example": "0.2,0.8 H,k=.5 →M=.2 H",
      "significance": "Positive semidefinite energy",
      "limitations": "Passive reversible inductance matrix",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t5"
    },
    {
      "id": "ell1000-transients-coupled-energy",
      "name": "Coupled field energy",
      "tex": "W=\\tfrac12L_1i_1^2+Mi_1i_2+\\tfrac12L_2i_2^2",
      "variables": "i₁,i₂ referenced consistently; M signed",
      "units": "J",
      "conditions": "Linear symmetric inductance matrix",
      "example": "0.2,0.8 H,M=.2 H; .1,.05 A →3 mJ",
      "significance": "Cross energy",
      "limitations": "Linear symmetric inductance matrix",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t5"
    },
    {
      "id": "ell1000-transients-coupled-series",
      "name": "Coupled series inductance",
      "tex": "L_{\\rm eq}=L_1+L_2\\pm2|M|",
      "variables": "± according to relative dot orientation",
      "units": "H",
      "conditions": "Linear series aiding/opposing",
      "example": ".2+.8±.4=1.4/.6 H",
      "significance": "Polarity dependence",
      "limitations": "Linear series aiding/opposing",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t5"
    }
  ],
  "practice": [
    {
      "id": "ell1000-transients-q-field",
      "type": "Derivation",
      "difficulty": "Intermediate",
      "marks": 5,
      "question": "Derive C=εA/d from the uniform-field capacitor model, then recover stored energy from field energy density.",
      "hint": "Use E=q/(εA), v=Ed, volume Ad.",
      "answer": "v=qd/(εA), C=q/v=εA/d. W=(εE²/2)Ad=εAv²/(2d)=Cv²/2.",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t1",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-transients-q-linear",
      "type": "Numerical",
      "difficulty": "Foundational",
      "marks": 4,
      "question": "A 0.2 H ideal inductor has i(t)=0.01+0.03t A for 0≤t≤2 s. Find voltage and energy change.",
      "hint": "Derivative gives v; use endpoint energies.",
      "answer": "v=0.006 V. i₂=0.07 A, ΔW=0.1(0.07²−0.01²)=0.00048 J=0.48 mJ.",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t1",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-transients-q-combo",
      "type": "Numerical",
      "difficulty": "Intermediate",
      "marks": 5,
      "question": "Three uncharged capacitors 2, 4, 4 µF are in series across a final 4 V. Find charge, voltages and energies.",
      "hint": "Find series C and common charge.",
      "answer": "C_eq=1 µF; q=4 µC. Voltages 2,1,1 V. Energies 4,2,2 µJ; sum=8 µJ=½C_eq(4 V)².",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t2",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-transients-q-memory",
      "type": "Conceptual",
      "difficulty": "Intermediate",
      "marks": 4,
      "question": "Can two parallel uncoupled ideal inductors have nonzero opposite branch currents when total current is zero?",
      "hint": "Think about constant initial currents.",
      "answer": "Yes. Equal constant opposite branch currents give zero total and common v=0; each retains magnetic energy. Terminal equivalent alone cannot reveal internal state.",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t2",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-transients-q-rc",
      "type": "Numerical",
      "difficulty": "Intermediate",
      "marks": 6,
      "question": "R=4 kΩ, C=50 µF, v₀=2 V, V_f=0. Find initial current, voltage at 0.2 s and time to 0.2 V.",
      "hint": "Use the homogeneous response.",
      "answer": "τ=0.2 s; i₀=(0−2)/4=−0.5 mA; v(τ)=2/e≈0.7358 V; t=0.2 ln10≈0.4605 s.",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t3",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-transients-q-rl",
      "type": "Numerical",
      "difficulty": "Intermediate",
      "marks": 6,
      "question": "L=0.2 H, R=40 Ω, V_s=1.2 V, i₀=−10 mA. Find i(0+), v_L(0+), current at t=5 ms and final current.",
      "hint": "τ=L/R; use signed difference from i_f.",
      "answer": "τ=5 ms; i(0+)=−10 mA, i_f=30 mA, v_L(0+)=40×0.04=1.6 V; i(τ)=30−40/e≈15.285 mA.",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t3",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-transients-q-time",
      "type": "Proof",
      "difficulty": "Advanced",
      "marks": 6,
      "question": "Show the residual reaches exactly 1% of its initial magnitude at τ ln100, independent of amplitude; explain if x₀=x∞.",
      "hint": "Divide by initial residual and solve.",
      "answer": "|x−x∞|/|x₀−x∞|=exp(−t/τ). Set 0.01 →t=τ ln100≈4.605τ. If x₀=x∞, residual is identically zero and fractional ratio is undefined.",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t3",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-transients-q-thevenin-rc",
      "type": "Integrated numerical",
      "difficulty": "Advanced",
      "marks": 8,
      "question": "A 6 V source, upper 1 kΩ, lower 2 kΩ divider supplies 30 µF capacitor across the lower arm. Initially v_C=1 V. Derive v(t) and current at 0+.",
      "hint": "Replace divider by port equivalent.",
      "answer": "V_f=4 V; R_seen=2/3 kΩ; τ=0.02 s; v=4−3e^(−t/0.02) V. i(0+)=3/(2/3 kΩ)=4.5 mA.",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t3",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-transients-q-energy",
      "type": "Derivation",
      "difficulty": "Advanced",
      "marks": 6,
      "question": "Integrate resistor power in source-free RC and prove it equals initial stored energy. At one time constant what fraction remains?",
      "hint": "Square the state exponential before integrating.",
      "answer": "p=v₀²/R e^(−2t/RC); integral 0..∞=v₀²/R×RC/2=Cv₀²/2. Remaining fraction e⁻²≈0.1353.",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t4",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-transients-q-nonzero",
      "type": "Numerical",
      "difficulty": "Advanced",
      "marks": 6,
      "question": "C=40 µF, v₀=−2 V and final source=3 V. Find source energy, capacitor energy change and resistive loss.",
      "hint": "Use signed source energy V_f CΔv.",
      "answer": "Source=3×40×5=600 µJ; ΔW_C=20×(9−4)=100 µJ; W_R=20×25=500 µJ; balance holds.",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t4",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-transients-q-bound",
      "type": "Proof",
      "difficulty": "Advanced",
      "marks": 7,
      "question": "Prove the coupling bound using the energy quadratic form; why is k=1 degenerate?",
      "hint": "Complete the square in i₁.",
      "answer": "W=½L₁(i₁+Mi₂/L₁)²+½(L₂−M²/L₁)i₂². Nonnegative for all i requires second coefficient≥0. At |M|=√(L₁L₂), nonzero states along the null direction have zero modeled energy; ideal perfect coupling has no leakage.",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t5",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-transients-q-coupled",
      "type": "Numerical",
      "difficulty": "Intermediate",
      "marks": 5,
      "question": "L₁=4 mH, L₂=9 mH, k=0.5. Compute M and aiding/opposing series equivalents.",
      "hint": "M=k√(L₁L₂).",
      "answer": "M=3 mH; L_aiding=19 mH; L_opposing=7 mH.",
      "chapterId": "ell1000-transients",
      "topicId": "ell1000-transients-t5",
      "provenance": "original; suggested marks"
    }
  ],
  "tutorials": [
    "ell1000-transients-q-field",
    "ell1000-transients-q-combo",
    "ell1000-transients-q-rc",
    "ell1000-transients-q-rl",
    "ell1000-transients-q-thevenin-rc",
    "ell1000-transients-q-energy",
    "ell1000-transients-q-nonzero",
    "ell1000-transients-q-bound"
  ],
  "shortNotes": "q=Cv and i=C dv/dt; λ=Li and v=L di/dt; energy Cv²/2, Li²/2. C adds in parallel, L in series (uncoupled). Finite current implies v_C continuous; finite voltage implies i_L continuous. For one stable state x=x∞+(x₀−x∞)e^(−t/τ), τ=R_seen C or L/R_seen. RC infinite settling loss C(V_f−v₀)²/2 for constant source. Coupled W has cross term Mi₁i₂, |M|≤√(L₁L₂). Check state not arbitrary terminal variable; 5τ is approximate settling."
};
