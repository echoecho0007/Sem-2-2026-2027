// Original extended tutoring lessons. Section keys are the existing chapter block starts.
const lesson=(id,section,type,title,body,scope='Core syllabus or prerequisite')=>({
 id:'tutor-'+id,section,type,title,scope,kind:'component',
 blocks:body.trim().split(/\n\s*\n/).map(p=>p.trim()).filter(Boolean).map(p=>p.startsWith('$$')&&p.endsWith('$$')?{kind:'math',value:p.slice(2,-2).trim()}:p.startsWith('### ')?{kind:'subheading',value:p.slice(4)}:{kind:'text',value:p})
});
export const lessons=[
lesson('measurand-model',0,'Concept','What does a measurement actually mean?', String.raw`
Imagine you are comparing the predictions of a beam model with a displacement sensor. The model says the end moves by 2 mm. Your instrument reports 1.96 mm. Before deciding that the model is wrong, ask what the two numbers describe. Is the measured displacement vertical or along the probe direction? Is the reference the initial unloaded position, or a point on a support that itself moves? Was the reading taken at equilibrium? An apparent discrepancy may reflect a difference between quantities rather than a faulty theory.

The measurand is defined by the intended quantity, location, time and relevant conditions. A measured indication is an observation produced by an instrument. A result is the estimate of the measurand after applying an appropriate measurement model, calibration and corrections. These are three distinct ideas. For example, a voltage reading from a load cell is an indication; the inferred force in newtons is the measurement result. Force is not directly present in the voltage display; it enters through the model relating voltage to force.

A useful mathematical starting point is a forward model. Let x be the desired input, y the observed output, z an environmental or interfering variable, and θ a set of calibrated parameters. Write

$$
y=h(x,z;\theta)+e.
$$

Here e collects the effects not explicitly modeled. This representation does not require e to be Gaussian, independent or zero mean. Such properties are assumptions that must be justified separately. If h is known and invertible in x with z fixed, the inverse model estimates x. If z is unknown and affects the same output, one reading may not contain enough information to separate x from z. In this sense every measurement is an inverse problem.

### A miniature identifiability proof

Suppose y=ax+bz, with a and b known and both nonzero. For any number t, choose a new pair x'=x+t and z'=z−at/b. Then

$$
a(x+t)+b(z-at/b)=ax+bz=y.
$$

There are infinitely many input pairs consistent with the same output. An instrument cannot uniquely recover x unless we know z, add a second independent observation, or make and justify an additional assumption. This is why temperature compensation, independent reference measurements and experimental design are conceptually connected. Adding digits to a display does not cure this kind of information deficit.

A second measurement y₂=cx+dz gives two linear equations. Eliminate z by multiplying the first by d and the second by b and subtracting.

$$
dy_1-by_2=(ad-bc)x.
$$

If ad−bc is nonzero, x is identifiable and similarly z is identifiable. If the determinant is nearly zero, small errors in readings can produce large errors in the recovered inputs. The existence of an inverse is therefore necessary but not sufficient for good measurement quality.

Checkpoint: a temperature-sensitive pressure sensor gives one voltage. Can you infer both unknown pressure and unknown temperature from it? No, not without a second independent relation. A sensor whose temperature coefficient is negligibly small within a stated range may instead justify neglecting that variable, but this is a model limitation, not a mathematical identity.`),
lesson('classification',0,'Concept','Choose the measurement method before choosing the instrument',String.raw`
Direct and indirect measurement classify how the desired quantity is inferred. A calibrated ruler indicates a length directly in length units; density computed from mass and volume is indirect. But the distinction is relative to the stated measurement chain. A digital caliper internally converts an electrical signal into distance. It is direct from the user's perspective even though an electrical conversion exists inside. Do not confuse direct measurement with a measurement that is free of models or calibration.

Static versus dynamic classification is independent of direct versus indirect. A static measurement treats the relevant quantity as unchanged over the observation interval. A dynamic measurement asks how the output evolves when the input varies. A single final temperature may be obtained from a dynamic sensor after enough settling time, while a rapidly changing force needs time-resolved measurements. A sensor can be accurate at constant input yet attenuate or delay a fluctuating input; Chapter 6 develops the governing equations.

Absolute and comparison methods are another useful distinction. A comparison measurement uses a reference of the same quantity; a null method adjusts a reference until an indicator detects balance. A deflection method infers input from a nonzero indication. An ideal null detector need only establish equality, but the reference and balance mechanism still contribute uncertainty. In a conceptual mass balance, equal moments around the pivot imply equality of mass only when arm lengths and local gravitational acceleration are appropriately accounted for.

The fundamental dimensions of mass, length, time, electric current and thermodynamic temperature are denoted M, L, T, I and Θ. Dimensions express the kind of quantity, while units express the scale used to report it. Density has dimensions M L⁻³. If mass is 120 g and volume is 15 cm³, the numerical ratio 8 is meaningful only with units g/cm³; it equals 8000 kg/m³ because one gram is 10⁻³ kg and one cubic centimetre is 10⁻⁶ m³.

$$
[\rho]=ML^{-3},\qquad 1\;\mathrm{g/cm^3}=10^3\;\mathrm{kg/m^3}.
$$

A model must be dimensionally homogeneous. In y=a+bx, the intercept a must have the units of y and the slope b has units of y divided by x. A numerical slope cannot be carried unchanged between an input expressed in metres and one expressed in millimetres. Check by substituting x_m=x_mm/1000; the slope per millimetre is one thousandth of the slope per metre. An intercept in volts is unchanged by changing the input length unit.

Examination strategy: draw a simple chain from the defined target to the recorded indication; identify all inferred variables and reference quantities. Classify the method only after this. Explain why a static calibration may be inadequate when input changes rapidly. This way your answer demonstrates engineering reasoning rather than a memorized list of instrument types.`),
lesson('static-characteristics',4,'Concept','A calibration curve contains more information than its slope',String.raw`
Consider an instrument with static response y=h(x) under fixed conditions. Range refers to the interval in which the instrument is intended and characterized to operate. Span is the difference between upper and lower limits. A device specified from −10 to +10 mm has a 20 mm span; its upper endpoint is +10 mm. Do not automatically identify either one with the manufacturer's definition of full scale; use the exact specification when converting percentages.

Sensitivity is a local property of the characteristic. For a smooth curve, imagine zooming in until it resembles a straight line. The slope of that tangent is dy/dx. If the curve is affine, sensitivity is constant. A nonzero local sensitivity permits small input changes to be inferred from small output changes. The sign indicates whether output rises or falls. Sensitivity is distinct from resolution, which is the smallest change distinguishable by the complete readout under specified conditions.

$$
h(x+\delta x)=h(x)+h'(x)\delta x+\tfrac12 h''(x)(\delta x)^2+\cdots.
$$

The first derivative determines local conversion; the second derivative describes how that conversion changes. A useful approximation requires the neglected terms to be small compared with the required accuracy. For h(x)=0.1x² V with x expressed numerically in mm, the slope at 2 mm is 0.4 V/mm, whereas at 8 mm it is 1.6 V/mm. A 0.01 V readout increment corresponds locally to 0.025 mm near 2 mm and 0.00625 mm near 8 mm. The same readout is not equally sensitive across the entire input range.

$$
\delta x\approx\frac{\delta y}{h'(x)}.
$$

At x=0 this expression is invalid because h'(0)=0. The exact inverse on x≥0 gives x=√(10y). Near zero a small output change does not translate to a small change according to a linear slope. On a range containing both positive and negative x, the same output also corresponds to two inputs. Distinguish loss of local sensitivity from loss of global uniqueness.

Nonlinearity is a departure from a specified reference straight line, not departure from all possible lines. An endpoint line, a best-fit line and a line constrained through zero may give different nonlinearity values. The percentage must state whether the denominator is input span or output span and which reference line is used. A line fitted in Chapter 4 minimizes squared residuals; it need not minimize the largest residual.

Hysteresis means a reading depends on prior input history even under nominally static conditions. At the same reference x, upward and downward sweeps can return different values, e.g. due to friction or magnetic memory. The two branches cannot be collapsed into one invertible static calibration without additional assumptions. Hysteresis is often quantified by the maximum separation of ascending and descending indications divided by a stated output span. Distinguish it from drift: drift means the response changes over time at fixed input or conditions; hysteresis follows the input path. Neither is identical to a dead band, in which a range of changes produces no distinguishable response.

The accompanying plots use synthetic response laws rather than real device data. Compare the curve tangent as input changes and compare the two hysteresis branches at one input. Ask what would happen if you used a single straight line to infer input from both branches. Your answer should refer to ambiguity, not merely a larger numerical error.`),
lesson('readout',4,'Worked example','Sensitivity, resolution, noise and specification language',String.raw`
Suppose a displacement system has an ideal output of 0.1 V/mm, a display increment of 0.002 V, and an independently specified output noise standard deviation of 0.004 V. Its nominal input-referred display increment is 0.002/0.1=0.02 mm. Its input-referred noise standard deviation is 0.004/0.1=0.04 mm. It would therefore be misleading to claim repeatable physical resolution of 0.02 mm simply from the display increment. Noise may mask one code change. Conversely, averaging can improve estimation under justified statistical conditions even though individual display codes remain unchanged.

Consider two gauges specified over 0–200 kPa. Gauge A has a maximum error specification ±0.5% of its 200 kPa full-scale value. Gauge B has ±0.5% of reading plus 0.2 kPa. At 20 kPa the numerical bounds are

$$
\begin{aligned}
d_A&=0.005(200)=1.0\;\mathrm{kPa},\\
d_B&=0.005(20)+0.2=0.3\;\mathrm{kPa}.
\end{aligned}
$$

At 180 kPa the bounds are 1.0 kPa and 1.1 kPa. So a full-scale specification can be comparatively poor at small readings; neither gauge dominates throughout its range. Solve 1=0.005p+0.2 to find their crossover p=160 kPa. These are specified limits, not measured standard deviations. Do not combine them in root-sum-square without an uncertainty model.

Accuracy, trueness, precision and repeatability are frequently used loosely. Here accuracy refers qualitatively to agreement with the reference, trueness to the tendency of repeated averages to agree with a reference, and precision to the agreement among repeated indications. A numerical error or uncertainty characterizes performance more directly than saying that an instrument has a particular 'accuracy' without defining the specification.

A set of nearly identical readings may be biased by a common offset. A noisy but centered set can have a mean near the reference. The comparison plot illustrates this distinction using synthetic probability densities; the slider model shifts a response distribution without changing its spread. The entire distribution moves, not just its mean label. In Chapter 2 we will distinguish corrections, biases and uncertainty; in Chapter 3 we will quantify the spread.

Checkpoint: does increasing amplifier gain always increase measurement quality? Gain increases output signal and existing noise amplitudes together; ideal noiseless gain leaves input-referred noise and SNR unchanged. A real amplifier adds noise and may introduce drift. Gain can improve input-referred converter resolution when quantisation dominates, but also reduces the input range before saturation. Gain cannot recover information that was never transduced. Select the gain for the signal range and uncertainty requirement rather than maximum display movement.`),
lesson('chain-and-loading',8,'Derivation','The measurement chain is a physical interaction',String.raw`
A generalized measuring system can be described by functional roles: primary sensing, conversion, conditioning, transmission and presentation. A sensor interacts with a quantity; a conversion element changes the signal domain; conditioning changes the form of the signal without intentionally changing the information of interest; transmission transports it; presentation and recording make it available to the user. An actual device may combine several roles in one physical component. For example, a pressure sensor may directly provide a voltage and include amplification and digital conversion within the same housing.

Think about how these blocks compose. If a displacement x produces resistance R=R₀+kx, and a signal conditioner maps resistance changes to voltage y=G(R−R₀)+a, substitution yields y=a+Gkx. The overall sensitivity is Gk, with units V/mm if k is Ω/mm and G is V/Ω. If the next stage changes the signal nonlinearly, the local sensitivity follows the chain rule, and each derivative must be evaluated at the relevant intermediate operating point.

$$
\frac{dy}{dx}=\frac{dy}{dR}\frac{dR}{dx}.
$$

The ideal chain assumes each stage passes information forward without undesired back-action. In reality connecting a measurement device can alter the system. Model a voltage source as an unloaded voltage V_s in series with internal resistance R_s. A meter with input resistance R_m closes the circuit. By Kirchhoff's voltage law V_s=I R_s+I R_m. Solve for current and then apply Ohm's law to the meter. Define the resistance ratio r=R_m/R_s for R_s>0.

$$
\begin{aligned}
V_m&=V_s\frac{R_m}{R_s+R_m},\\
\frac{V_m}{V_s}&=\frac{r}{1+r},\\
\frac{|V_s-V_m|}{|V_s|}&=\frac{1}{1+r}.
\end{aligned}
$$

The last expression applies for nonzero source voltage and positive resistances. A large input resistance reduces loading for this voltage measurement. For a desired fractional bound ε in (0,1), solve 1/(1+r)≤ε. Multiply by the positive denominator, then rearrange r≥1/ε−1. This is an explicit selection criterion derived from the physical model. A high-resolution meter with r=9 reads only 90% of the unloaded voltage. A meter with r=999 reads 99.9%. Precision of the readout cannot remove the systematic disturbance unless you know enough about the source to correct it.

The inverse correction V_s=V_m(1+R_s/R_m) is mathematically straightforward, but uncertainty in the resistance ratio must then be propagated. Changing the instrument can be preferable to making a large correction. The correct choice depends on what can be calibrated reliably.

A mechanical analogue is a source of displacement with finite stiffness k_s. Model its unloaded displacement x₀ as the rest position of a spring, and a contacting probe of stiffness k_p as a second spring referenced to zero. At static equilibrium, k_s(x₀−x)=k_p x. Rearrange to find x=k_s x₀/(k_s+k_p). The relative reduction is k_p/(k_s+k_p). A compliant probe reduces loading, the opposite direction from the electrical meter resistance ratio because the model uses stiffness rather than its inverse. These are simplified models for reasoning, not physical assembly instructions.

$$
\frac{x}{x_0}=\frac{k_s}{k_s+k_p}.
$$

For k_s=20 N/mm and k_p=1 N/mm, a conceptual unloaded displacement of 2 mm becomes 1.90476 mm, a reduction of 4.76%. This matters in measurements of soft specimens or compliant structures. A noncontact sensor might avoid this mechanical interaction but introduce optical alignment or calibration errors.

Explore the loading curve next. Change the source resistance relative to meter resistance and observe the fractional loss. The curve approaches zero error only asymptotically. This is a limiting-case test you should habitually apply: when a model predicts an impossible limit, revisit assumptions or algebra.`),
lesson('cross-sensitivity',8,'Worked example','Cross-sensitivity and independent information',String.raw`
A nominal force sensor produces y=0.005F+0.012(T−25) volts, with F in N and T in degrees Celsius. The coefficient of temperature is in V/K because a Celsius temperature difference has the same numerical value as a kelvin difference. The calibration at 25°C has zero intercept and a slope of 0.005 V/N. If the force is 80 N and the actual temperature is 35°C, the observed output is 0.4+0.12=0.52 V. Applying the 25°C calibration blindly gives 104 N, an overestimate of 24 N.

If temperature is measured independently, subtract its modeled contribution before dividing by force sensitivity. At 35°C the corrected estimate is (0.52−0.12)/0.005=80 N. But the temperature reading is itself uncertain. A 0.5 K error in the temperature estimate gives a force-estimation deviation of magnitude 0.012(0.5)/0.005=1.2 N, even if voltage were exact. Chapter 2 derives the combined result when both voltage and temperature are uncertain.

$$
\hat F=\frac{y-c(T-T_0)}{b},\qquad
\frac{\partial \hat F}{\partial T}=-\frac cb.
$$

Notice that the inverse cross-sensitivity has units N/K, not V/K. Its negative sign says that an overestimate of temperature reduces the inferred force. This distinction is important for correlated uncertainty propagation: signs can determine whether common errors cancel or reinforce.

Two measurement channels can also help when their sensitivities to the two variables differ. Suppose y₁=2x+z, y₂=x−z in consistent normalized units. Add equations: y₁+y₂=3x, so x=(y₁+y₂)/3; then z=y₁−2x. With y₁=7 and y₂=2, x=3 and z=1. In contrast, a second channel y₂=4x+2z contains no independent information, because it is simply twice the first. More sensors are useful only if their measurements constrain the unknowns independently or reduce stochastic uncertainty under a suitable model.

In the shared measurement-chain diagram, follow the physical input and its signal at each stage. For pressure, a primary elastic element can deflect, a transducer converts deflection to electrical signal, conditioning scales it, and readout converts it to a pressure estimate. For temperature, a resistive element changes resistance with temperature. For displacement, position may change resistance or inductive coupling. These are representative examples; specific device principles and calibration limitations are developed in Chapters 7–9.`),
lesson('standards',11,'Concept','Why calibration is an evidence chain, not a reset button',String.raw`
A measuring instrument is useful only if its indications are linked to a reference and the relationship remains valid for the intended task. A unit is an agreed scale. A standard realizes or maintains a reference quantity with a stated uncertainty. A calibration compares indications with reference values and establishes a relation with uncertainty under stated conditions. An adjustment changes the instrument to alter its indications. Verification checks whether specified requirements are satisfied. These activities are related but not synonymous: a calibration certificate may reveal an error without adjusting it.

Imagine a reference length artifact used to calibrate a comparator, which in turn is used to calibrate a workshop measuring instrument. Each comparison contributes uncertainty. Metrological traceability means the result is related to a stated reference through a documented, unbroken chain of calibrations, each contributing uncertainty. It does not imply that the final instrument is exact. The historical material on standards in Holman's seventh edition is useful context; modern SI definitions are not assumed to be unchanged from the book's publication date. We use current unit symbols without relying on historical artifact definitions.

A calibration relation should state both direction and units. When we fit output as a function of reference input, the forward relation is y=a+bx. In ordinary least squares we minimize vertical output residuals. The inferred input is obtained by inversion if b is nonzero and the observed output lies within the validated range. Fitting x as a function of y is a different statistical task in the presence of noise. Chapter 4 explains why the two slopes are not generally reciprocals.

Consider two reference values x₁=0 and x₂=20 mm and indications y₁=0.10 and y₂=2.30 V. Then b=0.11 V/mm and a=0.10 V. A subsequent reading 1.20 V gives x̂=10 mm. Does this establish a perfectly linear sensor? No. Two points determine an affine relation exactly; a third independent check is needed to observe departure from that line. Even a third point on the line does not establish perfect linearity everywhere between them. A physical model and calibration coverage help justify interpolation.

To see why the range matters, construct two candidate forward relations that agree at the endpoints:

$$
h_1(x)=0.1+0.11x,\qquad
h_2(x)=h_1(x)+k x(x-20).
$$

The additional term vanishes at x=0 and x=20. For k=0.001 V/mm², at x=10 mm the first predicts 1.20 V and the second predicts 1.10 V. Thus identical endpoint calibration cannot exclude substantial curvature. The calibration experiment must be designed to resolve the departures relevant to the uncertainty requirement. This connects directly to experimental design in Chapter 10.`),
lesson('affine-calibration',11,'Derivation','Zero, span, residuals and inverse calibration',String.raw`
The two-point relation follows from a minimal system of equations. For x₁≠x₂, write y₁=a+bx₁ and y₂=a+bx₂. Subtract the first from the second, giving y₂−y₁=b(x₂−x₁); divide by the nonzero difference. Substitute b back into either relation. The intercept is the predicted indication at zero input; if zero is outside the calibrated interval, it is an extrapolated model parameter rather than a measured zero.

$$
\begin{aligned}
b&=\frac{y_2-y_1}{x_2-x_1},\\
a&=\frac{x_2y_1-x_1y_2}{x_2-x_1},\\
\hat x&=\frac{y-a}{b},\quad b\ne0.
\end{aligned}
$$

The dimensions in the numerator of a are input times output; the denominator is input, giving output. For x₁ and x₂ very close together, a fixed small output error produces a large slope error. Wider reference separation reduces this effect for an affine model, but a wide range may include nonlinearity, so it is not universally preferable. A good calibration spans the intended measurement interval and includes independent checks within it.

Suppose the actual output at a validation input x* is y*. Define output residual e_y=y*−(a+bx*). The corresponding input-space deviation from the inverse model is

$$
\hat x-x^*=\frac{y^*-a}{b}-x^*=\frac{e_y}{b}.
$$

A negative calibration slope reverses the residual's sign. When reporting magnitudes use absolute values consistently; when studying corrections and covariance keep signed sensitivities. If y*=1.16 V at x*=10 mm for the previous calibration, e_y=−0.04 V and the inferred input is 9.636 mm, so input deviation is −0.364 mm. This is a validation discrepancy, not automatically a complete error bound for the entire range.

A gain error changes slope; a zero error changes intercept. If the true relationship is y=(a+δa)+(b+δb)x but you invert using old coefficients a,b, the inferred error is

$$
\hat x-x=\frac{\delta a}{b}+\frac{\delta b}{b}x.
$$

The first term is constant in input and the second is proportional to input. At zero, a gain error is invisible. At two separated points, ideal affine deviations can be separated. Real devices may also have curvature, hysteresis and drift; do not infer that correcting only zero and span solves all errors.

The calibration exploration has an adjustable slope. The separate curvature explorer holds the two calibration endpoints fixed and changes only curvature. Observe that the endpoint readings remain unchanged while the intermediate calibration error changes. In an exam, this is a constructive counterexample to the claim that two accurate endpoint readings prove linearity.`),
lesson('data-representation',16,'Concept','From a raw record to an informative graph',String.raw`
Start from the question the graph should answer. If you are checking a sensor calibration, put reference input on the horizontal axis and instrument output on the vertical axis, unless the stated analysis uses a different convention. Each point is a pair of observations. Keep raw readings in a separate record with identifiers, units, acquisition order, instrument configuration and relevant conditions. Do not overwrite them with calibrated or corrected values; a correction is a derived column with a documented model.

Here is a synthetic example: reference displacement x in mm is 0, 2, 4, 6, 8; recorded outputs y in V are 0.12, 0.51, 0.91, 1.34, 1.69. An independently specified comparison model is y_ref=0.10+0.20x, giving predicted values 0.10, 0.50, 0.90, 1.30, 1.70. The residuals y−y_ref are +0.02,+0.01,+0.01,+0.04,−0.01 V. These are not least-squares residuals because the model was specified independently rather than fitted to the sample. Consequently their sum need not be zero.

A graph of the raw points alongside a comparison line shows the overall relation. A residual plot magnifies discrepancies and makes their sign visible. A plot connected by straight segments can be appropriate for a continuous time record, but connecting independently collected calibration points can suggest a path or interpolation that was not observed. A histogram of the outputs would lose the reference-input pairing and would therefore not answer the calibration question.

Use units on axes and column headings. A graph of normalized output should state its reference quantity. A logarithmic axis requires positive values; log of a dimensioned number is formally meaningful only after dividing by a reference of the same dimension. A logarithmic transform changes the error model as well as the plotted shape. It is not simply a way of making an arbitrary curve straight. Chapter 4 discusses model fitting and transformations.

For values separated by many orders of magnitude, scientific notation makes meaningful scale explicit. Suppose a calculation from measured quantities yields 0.003141592 m and its estimated standard uncertainty is 0.00008 m. A transparent report might be (3.14 ± 0.08) mm, identifying the plus/minus term as standard uncertainty, not a guarantee. Carry extra digits internally to avoid rounding accumulation. Do not infer an uncertainty from decimal digits alone; it must be based on a measurement model or stated specification.

A table should retain enough digits to reproduce the reported analysis. If a sensor records 0.001 V increments, rounding each input to 0.1 V before fitting may erase relevant information. Reporting and computation are different stages. In the course analysis workspace, the original CSV is retained locally and calculations are derived from it; use synthetic labels for examples, and never replace observations to improve agreement with theory.

Checkpoint: a student reports a graph with no units and R²=0.999. Can you assess whether the sensor is good enough for a required error limit? No. R² is a dimensionless fit statistic and does not establish absolute error, calibration range, environmental validity or uncertainty. You need the residual scale and measurement requirement.`),
lesson('selection-case',16,'Engineering application','An integrated selection and interpretation problem',String.raw`
A conceptual engineering project requires measuring displacement between 0 and 12 mm. The allowable indication-to-reference discrepancy is 0.05 mm across the validated interval. Two candidates have the following synthetic calibration characteristics. A: 0.08 V/mm sensitivity, 1 mV nominal increment, maximum validation residual 2 mV. B: 0.20 V/mm sensitivity, 2 mV increment, maximum validation residual 12 mV. Both are nominally linear within the interval, and the stated residuals are from independent validation.

For A the nominal input increment is 0.001/0.08=0.0125 mm. Its largest observed input-referred validation discrepancy is 0.002/0.08=0.025 mm. For B the corresponding numbers are 0.002/0.20=0.010 mm and 0.012/0.20=0.060 mm. Candidate B has higher sensitivity and smaller nominal increment, yet its observed calibration discrepancy exceeds the specified 0.05 mm. Candidate A is the more promising candidate on these criteria.

Does A necessarily meet the requirement? No. The observed validation residual is only evidence at tested points. The required decision should also account for reference uncertainty, repeatability, operating environment, possible loading, hysteresis and whether the expected time response is sufficient. A conservative bound may add separate relevant limits only if they really describe distinct effects; double-counting a residual that already contains readout noise would exaggerate uncertainty.

Now suppose the probe loading model predicts an additional 0.04 mm displacement change for A on the intended object. If this has not been corrected and was absent from the validation arrangement, then the combined discrepancy may exceed the requirement. A sensor selected using only the calibration bench can fail in the actual application. Conversely an independent correction or alternate transducer may reduce the disturbance, but its remaining uncertainty must be quantified.

This is the central logic of experimental methods: define the quantity; select a physically appropriate measurement model; validate the model against evidence; characterize interference and dynamics; communicate a result with limitations. In subsequent chapters you will learn to turn each part into a quantitative argument. The practical experiments prescribed by the course instructor are the authority for actual apparatus and procedures. These conceptual examples do not establish safe operating conditions or an official lab experiment list.`),
lesson('synthesis',16,'Exam tip','Chapter synthesis: how to write a defensible measurement answer',String.raw`
A good written examination answer does not begin and end with a numerical formula. First state the measurand and model. Draw the relevant block or equivalent-system diagram. Define variables with units, distinguish reference and indication, then derive or apply the appropriate relation. Check whether the inverse is unique, the operating point is calibrated and the assumptions are defensible. Finally, interpret the numerical result relative to the required measurement performance.

When a question gives a percentage specification, identify its denominator. When it gives multiple readings, distinguish repeatability from agreement with the reference. When it gives a dynamic signal, do not use a static calibration alone to justify transient accuracy. When it gives a calibration line, do not silently extend it beyond the data. When a result changes if you change units, inspect dimensions and coefficients. When it gives a fit, distinguish the model prediction from residual and uncertainty.

Useful limiting cases include infinite meter input resistance, vanishing mechanical probe stiffness, zero calibration slope, and an input beyond the validated range. The first two remove loading in the ideal models. A zero slope makes affine inversion impossible. An out-of-range reading makes the inference unvalidated rather than mathematically impossible; physical saturation can also destroy uniqueness. These differences are worth explaining explicitly.

For the next chapter, remember that the measurement equation expresses how quantities combine. Sensitivities are its partial derivatives. They tell how small perturbations propagate. Chapter 2 will replace informal statements about error with bounded and probabilistic uncertainty models. Chapter 3 will develop statistics for repeated observations; Chapter 4 will derive calibration from more than two points; Chapter 6 will relax the assumption of instantaneous response. The measurement chain is the organizing idea behind all of them.`)
];
