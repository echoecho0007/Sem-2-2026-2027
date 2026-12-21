// Original cumulative review and examination problems; no previous-year claims.
export const groups=[
  {
    "end": 3,
    "title": "Chapters 1–3: measurement, uncertainty and statistical description",
    "review": [
      "Start from the measurand, not the displayed number: identify reference, units, conditions, forward relation and inverse.",
      "Separate observed error, correction, bounds and standard uncertainty. Derive local sensitivities; common sources are correlated.",
      "For stable independent repeats, sample variance uses n−1 and estimated mean uncertainty uses s/√n; calibration uncertainty does not average away.",
      "For a nonlinear inverse, assess whether Taylor propagation is valid. Absolute error is often clearer near zero.",
      "Practice set: solve the following integrated problems using the original question bank's Cumulative practice filter."
    ],
    "questions": [
      [
        "calibration-and-uncertainty",
        8,
        "Synthetic linear displacement calibration V=.20+.10x, x in mm. Four indications .693,.701,.698,.708 V. Independent calibration offset standard uncertainty .003 V, slope SD .001 V/mm, and negligible covariance. Estimate x and combined standard uncertainty using independent repeat scatter.",
        "Compute the mean and sample SD of voltage; differentiate x=(V−a)/b.",
        "Mean=.700 V, estimated x=5 mm. Centered squared deviations .000049+.000001+.000004+.000064=.000118; sample SD √(.000118/3)=.006272 V; mean SD=.003136 V. Sensitivities to mean voltage and offset have magnitude 10 mm/V; slope sensitivity magnitude x/b=50 mm²/V. Contributions .03136,.030,.050 mm; RSS=.06623 mm. Report about 5.000±.066 mm combined standard uncertainty under assumptions; common offset/slope contributions are not divided by √4."
      ],
      [
        "difference",
        7,
        "Two readings x=10.0 and z=9.8 mm each contain common zero SD .15 mm and independent repeat SD .04 mm. Determine the difference and sum uncertainties. Explain why relative difference uncertainty is substantial.",
        "Represent common zero by the same variable.",
        "Difference .2 mm has SD √2×.04=.05657 mm, relative 28.3%. Sum 19.8 mm has SD √(4×.15²+2×.04²)=.30529 mm. The shared source cancels in the difference but doubles in the sum. A relative linear measure near a small difference should be interpreted cautiously."
      ],
      [
        "estimator",
        7,
        "Prove the iid sample mean is unbiased for a centered measurement process and derive its MSE in the presence of fixed uncorrected bias b. Explain why n→∞ cannot prove accuracy.",
        "Write X_i=θ+b+e_i.",
        "Mean expectation θ+b; error about θ equals b+ē. Squaring and taking expectation gives b²+σ²/n since E[ē]=0. As n→∞ variance term vanishes but b² remains. For b=0 the mean is unbiased; independent calibration is needed to address fixed bias."
      ],
      [
        "histogram",
        6,
        "Synthetic residual counts 5,20,15 in intervals [−2,−1),[−1,1),[1,4]. Compute density heights and approximate grouped mean. Is the mean exact?",
        "Use n=40, widths 1,2,3 and midpoints −1.5,0,2.5.",
        "Densities .125,.25,.125. Areas .125,.50,.375 sum 1. Midpoint approximation (5×−1.5+20×0+15×2.5)/40=.75. Actual within-bin means unknown; grouped mean is only approximate."
      ]
    ]
  },
  {
    "end": 6,
    "title": "Chapters 4–6: regression, error distributions and instrument dynamics",
    "review": [
      "Ordinary least squares with intercept is a projection onto span{1,x}; residuals sum to zero and are orthogonal to x.",
      "For simple intercept OLS, R²=r² on the fitting data, not a direct tolerance criterion.",
      "Select discrete or continuous probability models based on the measurement process; chi-square degrees of freedom reflect total count and fitted parameters.",
      "Use transfer functions with specified initial conditions; distinguish steady gain, step overshoot, transient settling, and harmonic resonance.",
      "Dynamic compensation is a model-dependent inverse problem with noise and mismatch limitations."
    ],
    "questions": [
      [
        "fit-and-check",
        8,
        "Synthetic calibration x=0,1,2,3; y=.1,1.2,1.9,3.2. Fit affine OLS, compute SSE and R², and explain whether a high R² establishes static accuracy.",
        "Use centered sums; inspect units of residual.",
        "x̄=1.5, ȳ=1.6; Sxx=5, Sxy=5, slope 1, intercept .1. Predictions .1,1.1,2.1,3.1; residuals 0,.1,−.2,.1; SSE=.06. Syy=5.06; R²=1−.06/5.06≈.98814. High R² does not bound calibration discrepancy or address independent validation and uncertainty."
      ],
      [
        "normal-dynamic",
        8,
        "A static sensor calibration is unity gain. A first-order sensor with τ=.1 s measures a 2 Hz sinusoid of amplitude 10 units. Independent output Gaussian noise SD .3 units. Compute steady amplitude and phase; explain why noise averaging alone cannot fix attenuation.",
        "Evaluate ωτ and transfer magnitude.",
        "ωτ=2π×2×.1=1.25664. Magnitude ratio≈.62268; output amplitude≈6.227 units, phase≈−51.49°. Noise averaging addresses stochastic variation, not deterministic frequency attenuation. A correction needs a justified model and accounts for noise amplification."
      ],
      [
        "chi-square",
        7,
        "An independently specified normal-error model predicts class probabilities .1,.4,.4,.1. For 100 readings observed counts are 8,46,38,8. Compute χ², degrees of freedom and decision at critical value 7.815.",
        "Expected counts 10,40,40,10; no fitted parameters.",
        "χ²=.4+.9+.1+.4=1.8; ν=3. Do not reject at the specified level. Non-rejection is not proof of normality; graphical diagnostics and calibration still matter."
      ],
      [
        "response-design",
        9,
        "A second-order unit-gain instrument has natural frequency 20 rad/s and damping ratio .5. Find step overshoot, peak time, steady harmonic response magnitude at ω=20 rad/s and steady unit-ramp lag. Explain why the four metrics answer different questions.",
        "Use normalized step formulas, r=1 and ramp particular solution.",
        "Overshoot exp(−π×.5/√.75)=.1630; peak time π/(20√.75)=.18138 s. At r=1 magnitude=1/(2ζ)=1, phase −90°. Unit-ramp lag=2ζ/ωn=.05 units. Peak overshoot is transient, harmonic magnitude/phase describes steady periodic behavior, and ramp lag describes changing input at constant rate."
      ],
      [
        "compensation",
        8,
        "Two identical τ=.2 s first-order stages are cascaded. At ω=5 rad/s calculate gain ratio and phase, then propose the exact conceptual inverse and explain its limitation.",
        "H=(1+sτ)^−2; ωτ=1.",
        "Magnitude .5, phase −90°. Exact inverse C=(1+sτ)² under the ideal model; it contains second derivatives and strongly amplifies high-frequency noise. A realizable filtered inverse or redesigned instrument is needed; exact inverse is not generally suitable."
      ]
    ]
  },
  {
    "end": 9,
    "title": "Chapters 7–9: sensing, mechanical, thermal and fluid measurements",
    "review": [
      "Trace each physical measurand through a sensing mechanism, transduction, conditioning and calibration; identify cross-sensitivities.",
      "Resistive, inductive, capacitive and piezoelectric models require their own geometry, excitation/reference, dynamic and calibration assumptions.",
      "Use equilibrium and elastic constitutive relations for force and torque only within validated models; power is synchronized Tω.",
      "Temperature needs the correct scale/reference and thermal disturbance model. Pressure needs a defined reference and hydrostatic geometry.",
      "Flow requires distinguishing local velocity from integrated volume or mass rate; use calibrated coefficients and propagate primitive input uncertainty."
    ],
    "questions": [
      [
        "force-chain",
        8,
        "Synthetic axial element E=200 GPa,A=25 mm²,GF=2.0. Force 1000 N gives strain; ideal quarter-bridge excitation 4 V, conditioning gain 250. Compute strain and conditioned output magnitude; identify one shared uncertainty source.",
        "Use F=EAε, GFε, Vex GFε/4.",
        "EA=5×10⁶ N; ε=.0002=200 microstrain; |bridge output|=.0004 V=.4 mV; conditioned magnitude .1 V. Excitation variation can affect all bridge readings as a shared scale uncertainty; geometry, gauge factor, temperature and calibration also matter. Conceptual analysis only."
      ],
      [
        "pressure-flow",
        9,
        "A conceptual differential manometer uses density difference 600 kg/m³ and height .10 m with equal taps. A calibrated contraction has d₂=.02 m, β=.5, Cd=.95, process density 1000 kg/m³. Calculate Δp and Q; find pressure-height contribution to relative Q uncertainty for u_h=.001 m.",
        "Δp=Δρgh, then square-root flow formula; uQ/Q=.5 uh/h if others fixed.",
        "Δp=588.6 Pa. A₂=.000314159 m²; Q=.95 A₂√(1177.2/937.5)≈.00033443 m³/s=.3344 L/s. Relative height contribution=.5×.001/.10=.005=0.5%, assuming density and other sources fixed."
      ],
      [
        "thermocouple",
        7,
        "Thermocouple local coefficient 40 μV/K, reference 25°C, measured 2.4 mV; amplifier gain 100. Determine hot temperature and conditioned voltage, then combined hot-temperature SD for independent reference SD .5 K and input-voltage SD 20 μV.",
        "ΔT=V/S and propagate temperature plus voltage.",
        "ΔT=60 K, hot 85°C, conditioned output .240 V. Voltage-referred temperature SD 20/40=.5 K. Combined SD √(.5²+.5²)=.7071 K, excluding coefficient and amplifier uncertainty."
      ],
      [
        "power-covariance",
        8,
        "T(t)=12+3cos(ω₀t) N·m, shaft speed Ω(t)=80+4cos(ω₀t+π/3) rad/s. Compute average power over integer periods. A phase measurement has synchronization error +π/6; what average would be inferred?",
        "Mean product includes AB cosφ/2.",
        "True mean=960+(3×4/2)cos(π/3)=963 W. Apparent phase π/2 makes covariance term zero, inferred 960 W. Synchronization changes cross-covariance despite unchanged individual means."
      ],
      [
        "selection",
        7,
        "Compare an RTD, thermocouple and radiation thermometer for a hypothetical moving surface with uncertain emissivity and changing temperature. Explain what information is required before selecting one.",
        "Consider contact feasibility, response, emissivity and reference.",
        "RTD and thermocouple infer contact sensor temperature and require appropriate thermal coupling, response and calibration; RTD needs excitation and lead effects, thermocouple reference compensation. Radiation avoids contact but depends on emissivity, reflected environment and optical path. Need range, allowable uncertainty, time response and surface conditions. No universal best instrument."
      ]
    ]
  },
  {
    "end": 11,
    "title": "Chapters 10–11: experimental design, DAQ and cumulative synthesis",
    "review": [
      "Plan the experiment around an identifiable claim, independent factor variation, calibration, replication and uncertainty target.",
      "Record raw data, conditions and timing; independent validation tests the model rather than merely reproducing fit results.",
      "A DAQ system discretizes time and amplitude; analog anti-alias filtering and timing metadata are part of the measurement chain.",
      "Use converter span, reconstruction convention and total calibrated sensitivity to compute input-referred resolution; never equate bit count with complete accuracy.",
      "Cross-course integration: justify model, static and dynamic performance, uncertainty, statistics, experimental design and acquisition before accepting a result."
    ],
    "questions": [
      [
        "identifiability",
        8,
        "A conceptual sensor output is y=a+bx+cT. In all observations T=20+2x. Prove which parameter combinations are identifiable and describe how to modify the conceptual design.",
        "Substitute T and compare coefficients.",
        "y=(a+20c)+(b+2c)x. Only combined intercept and slope identifiable. For any δ, set c'=c+δ,a'=a−20δ,b'=b−2δ to obtain same observations. Vary x and T independently, use reference conditions, repeat and validate."
      ],
      [
        "precision",
        7,
        "A measurement has repeat SD .4 mm and common calibration SD .08 mm. Find minimum independent repeats to achieve standard uncertainty .10 mm, and explain whether .07 mm is attainable.",
        "Use total variance .16/n+.0064.",
        "Require .16/n≤.0036, n≥44.444, so 45. Target .07 below calibration floor .08 is not attainable by repetition alone."
      ],
      [
        "alias-and-sensor",
        8,
        "A first-order sensor τ=.01 s sees components at 20 Hz and 180 Hz. A DAQ samples at 200 Hz. Determine alias frequency of the high component and sensor magnitude ratios at both frequencies. Explain whether sensor attenuation proves alias absence.",
        "Use fold and 1/√(1+(2πfτ)²).",
        "180 folds to 20 Hz. Ratios at 20 Hz≈.6227 and 180 Hz≈.0881. The high component is attenuated but not eliminated; its amplitude may be large enough to alias significantly. Need justified analog bandwidth/attenuation and sampling design."
      ],
      [
        "codes-and-budget",
        9,
        "Synthetic sensor V=.20+.05x (mm), conditioning gain 5, ideal 12-bit ADC span 0–5 V. Decoded converter voltage 2.50 V. Find x, input-referred bin width, uniform quantization SD and combined uncertainty if independent calibration SD .03 mm.",
        "Divide by gain, invert affine relation; use ADC span / 4096.",
        "Sensor voltage .50 V; x=6 mm. ΔV=5/4096=.0012207 V; total sensitivity .25 V/mm, input step .0048828 mm; uniform SD .0014095 mm. RSS with .03 mm gives .030033 mm. Calibration dominates; no accuracy claim beyond assumptions."
      ],
      [
        "synchronization",
        8,
        "Two channels measuring sinusoidal force and velocity at 50 Hz have sample skew .4 ms. Determine phase discrepancy; explain its effect on average power and how the data record should represent timing.",
        "Use Δφ=2πfΔt and average product term.",
        "Δφ=.04π rad=7.2°. Average product includes amplitude product times cos(relative phase)/2; skew biases this covariance term. Record channel-specific timestamps/skew, calibration and acquisition architecture; validate synchronization before inference."
      ],
      [
        "full-design",
        10,
        "Outline a conceptual plan to assess whether a displacement sensor preserves a specified periodic signal's amplitude over its intended range. Include static calibration, dynamics, uncertainty, design and sampling reasoning; no physical setup procedure.",
        "Integrate Chapters 1,2,4,6,10,11.",
        "Define measurand, range, frequency band and tolerance. Establish independent reference and affine/nonlinear static calibration with residual checks. Model dynamic amplitude and phase versus frequency; compare against independent reference using appropriate timing. Plan reference levels and repeats to separate variation, account for shared calibration and model uncertainty. Ensure appropriate analog bandwidth, anti-alias and converter range/resolution. Preserve raw data/units/conditions/timestamps, report discrepancies and uncertainty, and identify limitations. Actual apparatus procedures are set by the instructor."
      ]
    ]
  }
];
