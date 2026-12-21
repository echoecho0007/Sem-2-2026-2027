import {chapter} from './author.mjs';
export default chapter("thermal-fluid",
"Holman 7e Ch. 8 §§8.1–8.6, 8.9; Ch. 6 §§6.1–6.7; Ch. 7 §§7.1–7.8, 7.15, 7.17; Nakra 4e Chs. 11–13",
[
  [
    "temperature",
    0,
    "Concept",
    "Temperature is inferred from a calibrated physical property",
    "A thermometer responds to its own temperature or radiation from a target; the desired measurand may be a fluid temperature at a position, a surface temperature or a spatial average. Thermal contact, heat conduction to supports, radiation exchange and the time constant can create differences between the sensor and target. A static calibration is valid only if the relationship and environmental assumptions are appropriate.\n\nTemperature scales assign values to thermodynamic states. In SI, thermodynamic temperature T is in kelvin and Celsius temperature t is T−273.15 numerically. A temperature difference of 1 K equals a difference of 1 °C; absolute ratios and radiation laws require kelvin. Fahrenheit is related to Celsius by t_F=(9/5)t_C+32; differences scale by 9/5 without the offset. Do not use Celsius in absolute thermodynamic power laws. Historical standards discussed in older books are background rather than automatically current definitions.\n\nLiquid-in-glass thermometry exploits differential expansion of liquid and container, making a meniscus position a proxy for temperature. Bimetallic instruments exploit unequal thermal expansion of bonded materials, producing curvature. These can offer direct mechanical indication but have response lag, calibration and installation effects. Gas thermometry uses a pressure-volume-temperature relation under specified conditions as a conceptual standard principle.\n\nElectrical temperature sensing converts temperature to resistance or voltage. A platinum RTD is commonly represented locally by R=R₀[1+α(T−T₀)] with α in K⁻¹. For a wider interval, curvature and specified calibration relation may be necessary; do not treat one local coefficient as universal. Sensitivity dR/dT≈R₀α. At R₀=100 Ω and α=.00385 K⁻¹, sensitivity .385 Ω/K; reading 115.4 Ω corresponds to a 40 K increase under the linear model.\n\nLead resistance can add to measured RTD resistance. In a simplified two-wire model R_ind=R_RTD+R_L1+R_L2. If total lead resistance .77 Ω is ignored, the local model gives temperature bias .77/.385=2 K. A four-terminal conceptual measurement separates current-carrying and voltage-sensing paths so lead drops are largely excluded from the sensed voltage under ideal high-impedance readout. Three-wire compensation depends on matching assumptions. These are schematic measurement principles, not instructions for physical wiring.\n\nSelf-heating is another interaction: sensing current dissipates I²R in the element. If a lumped thermal conductance G_th to the measurand is used, ideal steady temperature rise ΔT≈I²R/G_th. The thermal model and actual calibration determine whether the correction is reliable. Improving electrical signal amplitude can increase thermal disturbance, exactly the kind of trade-off introduced in Chapter 1."
  ],
  [
    "thermistor-tc",
    0,
    "Derivation",
    "Thermistors and thermocouples: nonlinear and differential sensing",
    "An NTC thermistor typically decreases resistance as absolute temperature increases. A representative empirical model is\n\n$$\nR(T)=R_0\\exp[B(1/T-1/T_0)]\n$$\n\nwith positive material parameter B in kelvin, valid over a calibrated interval. Differentiate to obtain dR/dT=−BR/T²; the slope is large and negative at many operating points but not constant. Invert by taking logarithms: ln(R/R₀)=B(1/T−1/T₀), hence T=[1/T₀+(1/B)ln(R/R₀)]^{-1}. Use absolute kelvin. The formula is a local empirical model, not a universal thermistor law across all temperatures.\n\nSynthetic example: R₀=10 kΩ at T₀=298.15 K, B=3500 K. At T=308.15 K, exponent ≈−.3810 and R≈6.83 kΩ. An RTD with positive coefficient behaves in the opposite direction. A thermistor's large sensitivity may be attractive over a limited interval, but nonlinear calibration, self-heating and interchangeability matter.\n\nA thermocouple uses the Seebeck effect of dissimilar materials. In a simplified homogeneous-material model the open-circuit thermoelectric voltage is\n\n$$\nV=\\int_{T_{\\rm ref}}^{T_{\\rm hot}}[S_A(T)-S_B(T)]\\,dT.\n$$\n\nIf differential Seebeck coefficient is approximately constant S over a limited interval, V≈S(T_hot−T_ref). The signal is differential in temperature, so knowing the measuring-junction temperature requires a known reference-junction temperature or a calibrated compensation relation. The reference need not be literally at zero Celsius; compensation adds the equivalent voltage between the reference junction and a chosen reference temperature. For variable S, simply adding temperature differences as if voltage were globally linear is inaccurate.\n\nExample: in a synthetic constant-coefficient interval S=40 μV/K, junctions at 100°C and 25°C give 3.0 mV. If the reference is mistakenly treated as 0°C, the inferred hot temperature is 75°C, an error of −25 K. With a correct reference estimate, infer 25+3 mV/(40 μV/K)=100°C. A 1 K reference uncertainty contributes approximately 1 K in this constant-coefficient model. In actual thermocouple work, use the specified calibration relation and supervised procedures.\n\nThermocouple benefits include broad possible temperature coverage and small sensing junctions, while disadvantages include low signal level, reference compensation and material/environment effects. RTDs generally offer a different balance of stability, excitation and calibration; thermistors offer strong nonlinear sensitivity over selected ranges. Compare instruments against a specified measurement problem, not a universal ranking."
  ],
  [
    "radiation",
    0,
    "Concept",
    "Radiation temperature and thermal installation error",
    "Noncontact radiation thermometry infers temperature from emitted electromagnetic radiation. In an ideal gray-body, total hemispherical radiative exitance is M=εσ_SB T⁴, where ε is emissivity, σ_SB Stefan–Boltzmann constant and T absolute temperature. A real radiometer may measure a spectral band and direction, not total hemispherical exitance. Its signal depends on optical response, emissivity, reflected surroundings and path transmission. The gray total-radiation model is useful for understanding why assumed emissivity matters, but is not a complete model of every pyrometer.\n\nFor a simplified detector with zero background and gray emissivity, assuming blackbody emissivity 1 when the actual ε<1 gives apparent temperature T_app=ε^{1/4}T. At true 400 K and ε=.8, T_app≈378.3 K, about 21.7 K low. If reflected surrounding radiation matters, a simplified opaque diffuse gray surface observed against uniform surroundings has apparent radiance equivalent to εT⁴+(1−ε)T_sur⁴ in a total-radiation idealization. It is not valid to subtract arbitrary ambient Celsius values.\n\nA contact sensor has a different problem: it may not equilibrate to the intended target. Suppose thermal conductance from target at T_f to sensor is G_f and from sensor to support at T_s is G_s. At steady state, ignoring other heat transfer and self-heating,\n\n$$\nG_f(T_f-T_m)+G_s(T_s-T_m)=0,\\qquad\nT_m=\\frac{G_fT_f+G_sT_s}{G_f+G_s}.\n$$\n\nThus error T_m−T_f=(G_s/(G_f+G_s))(T_s−T_f). For synthetic T_f=80°C, support 20°C, G_f=4G_s, the sensor reads 68°C, 12 K low. This is a model of thermal conduction disturbance, not a recommendation for a particular installation. Add a thermal capacitance C to obtain time constant C/(G_f+G_s) in the lumped linear model. A larger support conductance can shorten response but make steady bias worse; dynamics and static accuracy can trade off.\n\nThe thermal explorer compares measured steady temperature as support coupling varies. Observe the weighted-average result approaching target temperature as support coupling tends to zero. State which temperature is the measurand and which temperatures are nuisance quantities. Specific thermal experiments and allowable operating conditions require official laboratory guidance."
  ],
  [
    "pressure",
    1,
    "Derivation",
    "Pressure references and hydrostatic manometry",
    "Pressure is normal compressive force per area for a static fluid. Absolute pressure is referenced to vacuum, gauge pressure to ambient pressure, and differential pressure to another location. The conversion p_abs=p_gauge+p_atm requires the actual ambient reference; a negative gauge reading does not mean negative absolute pressure. Pressure units are Pa=N/m², with kPa and MPa convenient. Distinguish pressure from total force: the resultant on a surface depends on distribution and area.\n\nFor a stationary fluid element of horizontal area A and vertical thickness dz, force balance in upward z direction is p(z)A−p(z+dz)A−ρg A dz=0. Divide by A dz and take limit:\n\n$$\n\\frac{dp}{dz}=-\\rho g.\n$$\n\nFor constant density and g, pressure decreases linearly with elevation, p₂−p₁=−ρg(z₂−z₁). Along a conceptual manometer path, move downward by h to add ρgh and upward to subtract it. At an interface between immiscible static fluids, neglecting capillary effects, pressure is continuous.\n\nFor a differential U-tube with same process fluid density ρ_f at two equal-elevation taps and manometer liquid density ρ_m>ρ_f, let the interface on the high-pressure side be depressed relative to the low-pressure side by h. Follow pressure from high tap down through process fluid, across manometer liquid between the two interface heights, then up to low tap. The net difference is\n\n$$\np_{\\rm high}-p_{\\rm low}=(\\rho_m-\\rho_f)gh.\n$$\n\nIf taps are at unequal elevations, hydrostatic head of the process fluid adds an additional term. Do not use density difference blindly for any manometer geometry. For a simple single-fluid head relative to a known gas pressure, if gas density is negligible, Δp≈ρgh.\n\nExample: water process fluid ρ_f=1000 kg/m³ and illustrative denser manometer fluid ρ_m=1500 kg/m³, interface difference .12 m, g=9.81 m/s². Equal tap elevations give Δp=500×9.81×.12=588.6 Pa. Using ρ_m alone would give 1765.8 Pa, three times too large. If the density difference is small, uncertainty in either density can dominate the relative uncertainty of the differential pressure. For a height uncertainty u_h=.002 m and fixed densities, u_p=500×9.81×.002=9.81 Pa.\n\nManometer resolution depends on reading the level, density, gravity, meniscus and geometry; dynamic use may suffer oscillation and response lag. This is a hydrostatic derivation, not an instruction for assembling or operating pressure apparatus."
  ],
  [
    "gauges",
    1,
    "Concept",
    "Elastic pressure gauges and calibrated pressure conversion",
    "A Bourdon gauge uses pressure-induced deformation of a curved tube with a noncircular cross section. The pressure difference tends to change tube shape and curvature, moving a free end. A linkage and pointer or transducer converts this displacement into an indication. The relationship is calibrated; a simple F=pA formula alone does not accurately describe the full tube deformation. Hysteresis, elastic nonlinearity, temperature, linkage friction and over-range effects are important error sources. The original conceptual schematic illustrates information flow rather than equipment construction.\n\nA diaphragm is an elastic plate or membrane deflected by pressure difference. A capacitive sensor may infer central displacement from a changing gap; a piezoresistive sensor may infer strain. For small deflection of a clamped thin circular plate under uniform differential pressure p, an illustrative plate-theory relation is w₀=p a⁴/(64D), D=Et³/[12(1−ν²)], where a radius, t thickness and D bending rigidity. This is supplementary ideal theory; residual stress, membrane tension, large deflection and shape affect actual response. It is not a safe-operating design equation for pressure equipment.\n\nA conceptual pressure reference based on equilibrium uses force acting over known effective area: p=F/A_eff, after appropriate reference, local gravity, buoyancy, geometry and friction corrections. Calibrated pressure balances establish a pressure reference under specialist procedures. A gauge calibrated against such a reference can still have dynamic errors from connecting lines and transducer dynamics. Do not infer safe pressures, setup or test procedure from these formulas.\n\nFor synthetic gauge calibration 0 kPa→.20 V and 100 kPa→2.20 V, slope .020 V/kPa. Indication 1.40 V gives 60 kPa gauge pressure. If ambient is independently 98 kPa absolute, inferred absolute pressure is 158 kPa. If gauge and ambient uncertainties are independent .5 and .2 kPa, combined standard uncertainty √(.25+.04)=.5385 kPa. If both share a common reference influence, consider covariance. This example ties the reference distinction to Chapter 2.\n\nVacuum/low-pressure techniques such as thermal-conductivity and ionization principles depend on gas properties or molecular density; they are enrichment unless required by class. The core is reference definition, hydrostatic and elastic conversion, calibration, error mechanisms and appropriate instrument selection. Always keep the actual laboratory's pressure procedures and allowable limits separate from conceptual learning."
  ],
  [
    "flow",
    2,
    "Derivation",
    "Volumetric flow, continuity and differential-pressure meters",
    "Volumetric flow rate is the integral of the normal component of fluid velocity through a cross section, Q=∫_A v·n dA. If normal velocity is uniform or represented by area-mean speed V̄, Q=A V̄. Mass flow rate is ṁ=∫_A ρ v·n dA, which becomes ρQ for constant density. A point velocity measurement does not automatically give area-mean velocity. For steady incompressible flow in a duct with no leakage, conservation of mass gives A₁V₁=A₂V₂=Q.\n\nFor an ideal inviscid steady incompressible flow along a streamline between horizontal sections, Bernoulli gives p₁+ρV₁²/2=p₂+ρV₂²/2. Combine with continuity to obtain\n\n$$\n\\Delta p=p_1-p_2=\\frac{\\rho Q^2}{2}(A_2^{-2}-A_1^{-2}).\n$$\n\nSolve for Q, assuming A₂<A₁ and Δp>0:\n\n$$\nQ_{\\rm ideal}=A_2\\sqrt{\\frac{2\\Delta p}{\\rho[1-(A_2/A_1)^2]}}\n=A_2\\sqrt{\\frac{2\\Delta p}{\\rho(1-\\beta^4)}},\\qquad \\beta=d_2/d_1.\n$$\n\nThe β⁴ arises because area ratio is β² and the velocity-energy term squares it. A real meter uses a discharge coefficient C_d appropriate to geometry, Reynolds number, pressure tapping and calibration: Q=C_d Q_ideal for an incompressible model. Orifice plates create a separated jet and pressure losses; Venturi geometry generally provides a smoother contraction/recovery, but actual coefficient and loss depend on design. A compressible gas may require expansion corrections and a different model. Do not assume C_d is universal or calculate equipment operating limits from these conceptual relations.\n\nWorked example: synthetic water ρ=1000 kg/m³, d₁=40 mm, d₂=20 mm, Δp=2000 Pa, C_d=.98. β=.5, A₂=π(.02)²/4=.00031416 m². Denominator ρ(1−.0625)=937.5. Square root √(4000/937.5)=2.06559 m/s, giving Q≈.0006359 m³/s=.6359 L/s. Mean throat speed Q/A₂≈2.024 m/s. Check units: Δp/ρ has units m²/s², so square root times area gives m³/s.\n\nFor fixed geometry and density, Q∝√Δp. At a small measured differential, a fixed absolute pressure uncertainty yields large relative flow uncertainty. With independent u_Δp=20 Pa at Δp=2000 Pa, pressure contribution is .5%; at 100 Pa it is 10%. At near-zero differential, sign, nonlinear uncertainty and calibration validity need special care rather than blindly applying a square root. The interactive flow curve is a synthetic mathematical model, not a physical experiment plan."
  ],
  [
    "pitot",
    2,
    "Concept",
    "Pitot, positive-displacement and rate meters measure different things",
    "A Pitot-static measurement compares stagnation and static pressure at a point. In the ideal steady incompressible, negligible-loss relation p₀−p=ρv²/2, infer v=√[2(p₀−p)/ρ]. This is the local speed along the sensed flow direction under the assumptions. If the velocity profile is nonuniform, total flow requires spatial integration or a calibrated profile factor, not simply local centerline speed times pipe area.\n\nFor a synthetic parabolic profile v(r)=v_max(1−r²/R²), integrate with dA=2πr dr:\n\n$$\nQ=2\\pi v_{\\max}\\int_0^R(1-r^2/R^2)r\\,dr=\\frac{\\pi R^2v_{\\max}}2.\n$$\n\nThus mean speed v_max/2; using centerline speed as mean doubles the flow in this ideal profile. A different profile gives a different factor. A point sensor and a full-bore flow meter answer different measurement questions. Alignment, turbulence, density and dynamic pressure response affect Pitot interpretation.\n\nA positive-displacement meter counts volumes associated with calibrated chambers or cycles; ideal volumetric flow Q=N V_c/Δt over an interval. Leakage/slip, wear, viscosity and pressure dependence alter the conversion. A turbine meter estimates flow from rotational frequency; calibrated meter factor relates counts or frequency to volume or rate. It may depend on flow regime and fluid properties. A rotameter (variable-area meter) uses equilibrium of a float between fluid forces and apparent weight in a tapered passage; float position is calibrated to flow, with density and viscosity dependence. Do not equate its scale with all fluids and orientations.\n\nAn electromagnetic flowmeter relies on induced voltage in a conducting fluid moving through a magnetic field, ideally proportional to mean velocity under specified geometry. It requires adequate conductivity and suitable flow conditions. Hot-wire or hot-film methods relate convective heat loss to velocity, with temperature and fluid-property sensitivity and calibration; detailed flow visualization and specialized methods are supplementary unless required by the instructor.\n\nFor comparison, select by desired total flow versus local speed, fluid properties, response time, pressure loss, calibration range, installation sensitivity and uncertainty. A high sensitivity does not compensate for an invalid flow profile assumption. The apparatus diagrams in this chapter illustrate conceptual geometry and signals, not procedures or safe fluid-system settings."
  ],
  [
    "flow-uncertainty",
    3,
    "Worked example",
    "A full flow uncertainty budget and instrument comparison",
    "Take the differential-pressure model Q=C_d A₂ sqrt[2Δp/(ρ(1−β⁴))]. Treat d₁ and d₂ as independently measured primitive diameters. Because A₂∝d₂² and β=d₂/d₁, their contributions are not independent if one treats derived A₂ and β as separate inputs: both involve d₂. Differentiate logarithmically using primitive diameters.\n\n$$\n\\begin{aligned}\nd\\ln Q={}&d\\ln C_d+\\tfrac12 d\\ln\\Delta p-\\tfrac12d\\ln\\rho\\\\\n&+\\frac{2}{1-\\beta^4}d\\ln d_2-\\frac{2\\beta^4}{1-\\beta^4}d\\ln d_1 .\n\\end{aligned}\n$$\n\nTo check: d ln(1−β⁴)=−4β⁴(d ln d₂−d ln d₁)/(1−β⁴). Multiply by −1/2 and add 2 d ln d₂ from area; the d₂ coefficient becomes 2+2β⁴/(1−β⁴)=2/(1−β⁴). As β approaches one, this model becomes increasingly sensitive to geometry and the measured pressure difference becomes small for given flow. A mathematically large derivative indicates poor conditioning, not a way to obtain unlimited sensitivity.\n\nAt β=.5, coefficients are 2.13333 for d₂ and −.13333 for d₁. Suppose independent relative standard uncertainties C_d=.5%, Δp=1%, ρ=.3%, d₂=.2%, d₁=.2%. Output relative contributions are .005, .005, .0015, .0042667, −.0002667. Square and add: about .00007052, square root .00840=0.84%. At Q=.6359 L/s this is ≈.00534 L/s. This budget excludes model discrepancy, flow profile, temperature-induced geometry changes and installation effects unless they are included in calibration. Report them or justify why negligible. If inputs share calibration, include covariance instead.\n\nFor temperature selection, ask whether contact is feasible, whether surface or fluid temperature is desired, whether response time matters and how emissivity or conduction affects the result. For pressure, choose correct reference and consider static versus dynamic response. For flow, identify volumetric versus mass flow and whether a local or area-average method is used. A comparison table should specify principle, output, calibration and dominant limitations, not a blanket 'best instrument' ranking.\n\nA legitimate experimental record identifies instrument and reference conditions, raw indications, derived quantities with units, calibration coefficients and uncertainty budget. Synthetic examples here are clearly model data. For actual laboratory observations, retain the measured values and follow the official supervised manual rather than using the examples as operating instructions."
  ]
],
[
  [
    "temperature-scale",
    "Kelvin and Celsius conversion",
    "T_{\\rm K}=t_{^\\circ C}+273.15",
    "T absolute temperature; t Celsius",
    "K",
    "absolute scale conversion",
    "25°C=298.15 K"
  ],
  [
    "thermistor",
    "NTC thermistor B model",
    "R=R_0\\exp[B(1/T-1/T_0)]",
    "R0 reference resistance; B fitted coefficient; T kelvin",
    "Ω",
    "empirical calibrated interval, absolute T",
    "R decreases with T for B>0"
  ],
  [
    "thermocouple",
    "Local thermocouple relation",
    "V\\approx S(T_h-T_r)",
    "S differential Seebeck coefficient; Th,Tr junction temperatures",
    "V",
    "approximately constant S in interval",
    "40 μV/K×75 K=3 mV"
  ],
  [
    "thermal-loading",
    "Steady contact thermal model",
    "T_m=(G_fT_f+G_sT_s)/(G_f+G_s)",
    "Gf,Gs conductances; Tf target,Ts support",
    "temperature units",
    "linear steady heat transfer, no additional sources",
    "Gf=4Gs,Tf=80,Ts=20 gives 68°C"
  ],
  [
    "radiation",
    "Ideal gray total-radiation exitance",
    "M=\\varepsilon\\sigma_{\\rm SB}T^4",
    "ε emissivity; σSB Stefan–Boltzmann constant; T kelvin",
    "W/m²",
    "gray total radiation idealization",
    "at fixed T, M scales with ε"
  ],
  [
    "pressure-ref",
    "Absolute pressure from gauge reference",
    "p_{\\rm abs}=p_{\\rm gauge}+p_{\\rm atm}",
    "p_atm actual ambient pressure",
    "Pa",
    "common pressure reference",
    "60 kPa gauge+98 kPa ambient=158 kPa absolute"
  ],
  [
    "flow-mass",
    "Mass flow in constant-density fluid",
    "\\dot m=\\rho Q",
    "ρ density; Q volumetric flow",
    "kg/s",
    "constant density over cross section",
    "ρ=1000,Q=.001 gives 1 kg/s"
  ],
  [
    "positive",
    "Ideal positive-displacement rate",
    "Q=N V_c/\\Delta t",
    "N count; Vc calibrated volume per cycle",
    "m³/s",
    "no slip, known calibration and time",
    "10 cycles of 1 mL in 2 s gives 5 mL/s"
  ],
  [
    "geometry",
    "Relative flow geometry sensitivities",
    "c_{d_2}^{\\rm rel}=\\frac2{1-\\beta^4},\\quad c_{d_1}^{\\rm rel}=-\\frac{2\\beta^4}{1-\\beta^4}",
    "β=d2/d1; log sensitivities",
    "dimensionless",
    "fixed other inputs; incompressible DP model",
    "β=.5 gives 2.133 and −.133"
  ]
],
[
  [
    "rtd",
    "Numerical",
    "Intermediate",
    5,
    "Synthetic RTD R0=100Ω, α=.00385/K. Measured 119.25Ω includes .385Ω total lead resistance. Find corrected rise and naive rise.",
    "Subtract lead resistance before inversion.",
    "Naive ΔT=19.25/.385=50 K. Corrected resistance 118.865Ω, ΔT=49 K. Lead bias +1 K."
  ],
  [
    "thermistor",
    "Derivation",
    "Advanced",
    6,
    "Invert the NTC B model and derive dR/dT.",
    "Take log then differentiate exponent.",
    "1/T=1/T0+ln(R/R0)/B; dR/dT=−BR/T². Absolute kelvin and calibrated B model required."
  ],
  [
    "tc",
    "Numerical",
    "Intermediate",
    5,
    "Local S=50 μV/K, measured voltage 2.0 mV, reference 20°C. Find hot junction and effect of +2 K reference estimation error.",
    "Use ΔT=V/S.",
    "ΔT=40 K, hot 60°C. Overestimated reference by 2 K gives inferred 62°C under constant S."
  ],
  [
    "thermal",
    "Derivation",
    "Advanced",
    7,
    "Target 100°C, support 25°C; derive measured temperature in linear two-conductance model and required Gf/Gs to limit bias magnitude to 2 K.",
    "Use steady energy balance and solve 75/(1+r)≤2.",
    "Tm=(GfTf+GsTs)/(Gf+Gs); bias −75/(1+r). Require r≥36.5. This is a conceptual model, not equipment setup advice."
  ],
  [
    "radiation",
    "Numerical",
    "Advanced",
    6,
    "Under ideal gray total radiation, ε=.64, true 500 K, what blackbody-equivalent temperature is inferred ignoring background?",
    "Use fourth-root ratio.",
    "Tapp=.64^(1/4)×500≈447.21 K. Bias −52.79 K; actual spectral instrument and reflected surroundings may differ."
  ],
  [
    "manometer",
    "Derivation",
    "Advanced",
    7,
    "Derive dp/dz=−ρg and equal-tap differential U-tube relation for denser manometer liquid.",
    "Vertical force balance and traverse fluid columns.",
    "pA−(p+dp)A−ρgA dz=0. Integrate each constant-density column. For equal taps, process-fluid head subtracts from manometer head, Δp=(ρm−ρf)gh."
  ],
  [
    "pressure",
    "Numerical",
    "Intermediate",
    5,
    "Gauge reads −20 kPa relative to ambient 95 kPa absolute. Determine absolute pressure and explain negative gauge.",
    "Add actual ambient reference.",
    "pabs=75 kPa. Negative gauge denotes pressure below ambient, not negative absolute pressure."
  ],
  [
    "venturi",
    "Derivation",
    "Advanced",
    8,
    "Combine continuity and Bernoulli for horizontal incompressible ideal contraction and explain β⁴.",
    "Substitute V_i=Q/A_i.",
    "Δp=ρQ²/2(A2⁻²−A1⁻²), so Q=A2√[2Δp/(ρ(1−(A2/A1)²))]. For circular sections A2/A1=β², giving β⁴. Real coefficient requires calibration."
  ],
  [
    "flow",
    "Numerical",
    "Advanced",
    7,
    "Synthetic water flow: β=.5, throat diameter .02 m, Δp=500 Pa, Cd=.98. Calculate Q in L/s.",
    "Use area and calibrated differential pressure model.",
    "A2=.000314159 m²; root √(1000/937.5)=1.03280; Q=.00031799 m³/s=.3180 L/s."
  ],
  [
    "profile",
    "Proof",
    "Advanced",
    7,
    "For v(r)=vmax(1−r²/R²), derive mean velocity and explain using centerline speed.",
    "Integrate velocity with annular area 2πr dr.",
    "Q=2πvmax[R²/2−R²/4]=πR²vmax/2. Mean vmax/2; centerline as mean doubles Q for this profile."
  ],
  [
    "uncertainty",
    "Derivation",
    "Advanced",
    8,
    "Derive log sensitivity of DP flow to both diameters when Q∝d2²(1−(d2/d1)^4)^−1/2.",
    "Differentiate log of β and denominator.",
    "dlnQ=2dln d2+2β⁴/(1−β⁴)(dln d2−dln d1). Coefficients 2/(1−β⁴) and −2β⁴/(1−β⁴). Do not double count d2 by treating derived β and area as independent."
  ],
  [
    "selection",
    "Engineering application",
    "Advanced",
    6,
    "Compare a local Pitot velocity and positive-displacement meter for total flow estimation. What extra information is needed?",
    "Identify measured quantities and calibration assumptions.",
    "Pitot gives local velocity from pressure difference and density, requiring profile/integration for Q. Positive-displacement counts calibrated volume per cycle, with slip and fluid-property limitations. Both need suitable range, dynamic and calibration validation."
  ]
],
[[0,"RTD local calibration","Reference resistance (Ω)",50,150,5,100,0,100,0,220,(x,a)=>a*(1+.00385*x),"Temperature rise (K)","Resistance (Ω)","Local linear RTD model. Slope scales with R0; extrapolation beyond calibrated interval not implied."],
[0,"NTC thermistor response","B coefficient (K)",2000,4500,100,3500,280,340,0,30,(x,a)=>10*Math.exp(a*(1/x-1/298.15)),"Absolute temperature (K)","Resistance (kΩ)","Synthetic empirical B model with R0=10 kΩ. Resistance decreases nonlinearly; compare sensitivity across temperature."],
[0,"Contact sensor thermal disturbance","Support conductance ratio Gs/Gf",0,2,0.05,0.25,20,120,0,120,(x,a)=>(x+a*20)/(1+a),"Target temperature (°C)","Sensor temperature (°C)","Support held at 20°C; stronger coupling pulls reading toward support temperature. Simplified steady model."],
[1,"Differential manometer","Density difference (kg/m³)",200,2000,100,500,0,0.2,0,4000,(h,a)=>a*9.81*h,"Interface difference (m)","Pressure difference (Pa)","Equal tap elevations, constant densities; differential pressure proportional to height and density difference."],
[2,"Differential-pressure flow","Discharge coefficient Cd",0.5,1,0.05,0.9,0,2000,0,1,(p,a)=>1000*a*Math.PI*.02**2/4*Math.sqrt(2*p/(1000*(1-.5**4))),"Pressure difference (Pa)","Flow (L/s)","Synthetic water, β=.5,d2=.02 m. Flow scales with square root of pressure and linearly with Cd."],
[2,"Parabolic velocity profile","Centerline speed (m/s)",0.5,3,0.1,2,-1,1,0,3,(x,a)=>a*(1-x*x),"Transverse radius / R","Local velocity (m/s)","Ideal parabolic profile; area-mean is half centerline speed, not the arithmetic average along a diameter."],
[3,"Diameter sensitivity of a DP meter","Relative throat diameter SD (%)",0.1,1,0.1,0.3,0,0.9,0,6,(b,a)=>2*a/(1-b**4),"Diameter ratio β","Relative flow SD contribution (%)","Only throat-diameter contribution is shown; sensitivity grows as β approaches one."]],
[
  "Use kelvin in absolute-temperature laws and state reference conditions.",
  "RTD, thermistor, thermocouple and radiation principles have distinct calibration and interference effects.",
  "Pressure reference and manometer geometry determine the relation; elastic gauges require calibration.",
  "For DP flow combine continuity/Bernoulli and a justified coefficient; Pitot measures local speed.",
  "Propagate primitive inputs without double counting; inspect low differential pressure and installation effects."
]);
