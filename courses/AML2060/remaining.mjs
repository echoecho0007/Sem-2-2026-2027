export const remaining = [
  {
    "id": "aml2060-errors",
    "blocks": [
      {
        "kind": "text",
        "type": "Concept",
        "value": "A measurement error is indication minus a reference value. Its signed value differs from uncertainty, a nonnegative measure of doubt. A systematic effect, such as an offset, can persist when measurements are repeated; a random effect varies among repetitions. Gross mistakes, including wrong units or transcription, require investigation and correction, not an arbitrary statistical allowance. A correction compensates a known systematic effect but remains uncertain. In a model x_i=X+b+e_i with independent zero-mean e_i, the mean estimates X+b, not X; the bias cannot be learned from repetitions alone."
      },
      {
        "kind": "math",
        "value": "\\bar{x}-X=b+\\frac1n\\sum_{i=1}^n e_i"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For a reference 20 mm and readings centered at 20.3 mm, a known +0.3 mm offset is corrected by subtraction. The reference and offset correction each retain uncertainty. Distinguish repeatability from accuracy and record the correction separately."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Let the result y=f(x1,...,xn). Taylor expand about the estimates. Neglect second and higher orders only if changes are small on the scale of variation of the derivatives. The gradient gives signed sensitivity coefficients. For independent bounded deviations with magnitudes d_i, use the triangle inequality to obtain a first-order upper bound. This is not a standard deviation."
      },
      {
        "kind": "math",
        "value": "\\begin{aligned}\\Delta y&\\approx\\sum_i c_i\\Delta x_i,\\quad c_i=\\frac{\\partial f}{\\partial x_i}\\\\|\\Delta y|&\\lesssim\\sum_i |c_i|d_i\\end{aligned}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For area L W with 10.0±0.1 cm and 5.0±0.1 cm, the first-order bound is 5(0.1)+10(0.1)=1.5 cm²; the exact cross term can add 0.01 cm². Use bounds rather than probabilities when only limits are known."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Subtract the expected first-order response, square the linear perturbation and take expectations. Diagonal terms produce variances; off-diagonal terms occur twice. Independent errors have zero covariance, but zero covariance alone need not imply independence. Standard uncertainties must be in consistent units. A uniform distribution on a symmetric interval of half-width a has variance a²/3, found by integrating x²/(2a). This assumption must be justified, not imposed on every specification."
      },
      {
        "kind": "math",
        "value": "\\begin{aligned}u_y^2&\\approx \\mathbf c^\\mathsf{T}\\Sigma\\mathbf c\\\\&=\\sum_i c_i^2u_i^2+2\\sum_{i<j}c_ic_j\\operatorname{Cov}(x_i,x_j)\\end{aligned}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For density m/V, independent standard uncertainties 0.2 g in 50 g and 0.1 cm³ in 10 cm³ give relative standard uncertainty sqrt(0.004²+0.01²)=0.01077; density 5.00 g/cm³ with u≈0.054 g/cm³. A common scale error cancels in a difference only when the sensitivity coefficients and covariance support that cancellation."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For products and powers, logarithmic differentiation gives relative sensitivities when inputs and output are nonzero. For correlated errors use covariance, not an independent root-sum-square shortcut. A second-order term may dominate near a zero derivative: for x centered on zero and y=x², first-order propagation predicts zero, despite positive mean and spread. Use a justified nonlinear calculation or simulated distribution in that case. Expanded uncertainty U=k u requires a stated coverage factor; k=2 is not universally an exact 95% confidence statement."
      },
      {
        "kind": "math",
        "value": "\\frac{u_y}{|y|}\\approx\\sqrt{\\sum_i p_i^2\\left(\\frac{u_{x_i}}{x_i}\\right)^2},\\quad y=C\\prod_i x_i^{p_i}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For a circular area A=πd²/4 with d=20 mm and u_d=0.1 mm, relative u_A≈2u_d/d=1%; u_A≈3.14 mm². Keep enough intermediate digits, then report uncertainty and result to compatible precision."
      },
      {
        "kind": "quiz",
        "value": "{\"question\":\"A rectangle is 100±0.5 mm by 40±0.2 mm (independent standard uncertainties). Find area and standard uncertainty.\",\"answer\":\"A=4000 mm². u_A=sqrt((40×0.5)²+(100×0.2)²)=28.28 mm². Relative standard uncertainty 0.707%.\"}"
      }
    ],
    "sections": [
      [
        0,
        "Error, bias and uncertainty"
      ],
      [
        3,
        "Linear propagation and bounds"
      ],
      [
        6,
        "Standard uncertainty and covariance"
      ],
      [
        9,
        "Reporting and nonlinearity"
      ]
    ],
    "formulas": [
      {
        "id": "aml2060-errors-f1",
        "name": "Independent RSS",
        "tex": "u_y=\\sqrt{\\sum_i(c_i u_i)^2}",
        "variables": "c_i: partial sensitivity; u_i: standard uncertainty",
        "units": "output units",
        "conditions": "first-order, uncorrelated inputs",
        "example": "3 and 4 output units give 5"
      },
      {
        "id": "aml2060-errors-f2",
        "name": "Worst-case linear bound",
        "tex": "d_y\\approx\\sum_i|c_i|d_i",
        "variables": "d_i input bounds",
        "units": "output units",
        "conditions": "small bounded changes",
        "example": "two bounds of 1 and 2 give 3"
      },
      {
        "id": "aml2060-errors-f3",
        "name": "Covariance propagation",
        "tex": "u_y^2=\\mathbf c^\\mathsf{T}\\Sigma\\mathbf c",
        "variables": "c gradient; Σ covariance matrix",
        "units": "output units squared",
        "conditions": "local linear approximation",
        "example": "equal perfectly correlated offsets cancel in a difference"
      }
    ],
    "shortNotes": "Error, bias and uncertainty: A measurement error is indication minus a reference value. Linear propagation and bounds: Let the result y=f(x1,...,xn). Standard uncertainty and covariance: Subtract the expected first-order response, square the linear perturbation and take expectations. Reporting and nonlinearity: For products and powers, logarithmic differentiation gives relative sensitivities when inputs and output are nonzero.",
    "guide": [
      "Error, bias and uncertainty: A measurement error is indication minus a reference value.",
      "Linear propagation and bounds: Let the result y=f(x1,...,xn).",
      "Standard uncertainty and covariance: Subtract the expected first-order response, square the linear perturbation and take expectations.",
      "Reporting and nonlinearity: For products and powers, logarithmic differentiation gives relative sensitivities when inputs and output are nonzero."
    ],
    "meta": [
      [
        "Numerical",
        "Intermediate",
        5,
        "Compute the two sensitivity coefficients first."
      ]
    ],
    "spec": [
      "Uncertainty combination",
      "Second contribution (output units)",
      0,
      10,
      0.25,
      4,
      0,
      10,
      0,
      15,
      null,
      "First contribution",
      "Combined standard uncertainty",
      "Synthetic independent standard uncertainties; change the second contribution to inspect RSS."
    ],
    "fnIndex": 10
  },
  {
    "id": "aml2060-statistics",
    "blocks": [
      {
        "kind": "text",
        "type": "Concept",
        "value": "A dataset is a finite set of recorded observations together with conditions and units. An arithmetic mean minimizes the sum of squared distances: write each x_i−a=(x_i−mean)+(mean−a); the cross term vanishes because centered observations sum to zero. A median minimizes the sum of absolute distances; moving a candidate to the right reduces the distances to values on its right and increases those on its left. For odd samples the central order statistic is a median. A mode describes a most frequent value or class and is sensitive to binning."
      },
      {
        "kind": "math",
        "value": "\\sum_i(x_i-a)^2=\\sum_i(x_i-\\bar x)^2+n(a-\\bar x)^2"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "Readings 9,10,10,11,40 have mean 16, median 10 and mode 10. The large value needs an investigation; choosing the median does not justify deleting it."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Range is the difference between the maximum and minimum; it ignores the interior. Population variance averages squared deviations from a known population mean. For independent identically distributed observations with finite variance, estimating the mean consumes one degree of freedom: expand the sum of squares around the unknown mean and subtract n times the squared sample-mean deviation. Taking expectations gives nσ²−σ². Therefore dividing by n−1 makes sample variance unbiased, not necessarily sample standard deviation."
      },
      {
        "kind": "math",
        "value": "\\begin{aligned}\\sum_i(X_i-\\bar X)^2&=\\sum_i(X_i-\\mu)^2-n(\\bar X-\\mu)^2\\\\E\\left[\\sum_i(X_i-\\bar X)^2\\right]&=(n-1)\\sigma^2\\\\s^2&=\\frac{\\sum_i(x_i-\\bar x)^2}{n-1}\\end{aligned}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For 2,4,6, mean=4; squared deviations 4,0,4; s²=4, s=2. Units of s² are squared input units. This is a sample statistic, not a claim about every future reading."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For independent observations of equal variance, variance of their sum is nσ²; dividing by n² gives variance σ²/n. Its square root decreases as 1/sqrt(n). Repetition reduces independent scatter but not an offset common to all readings. For correlated time series, covariance terms change the variance of the mean; simply increasing the sample rate may not increase independent information."
      },
      {
        "kind": "math",
        "value": "\\operatorname{Var}(\\bar X)=\\frac1{n^2}\\sum_{i,j}\\operatorname{Cov}(X_i,X_j),\\quad u_{\\bar X}=\\frac{s}{\\sqrt n}\\quad\\text{(iid estimate)}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "If 25 independent repeats have s=0.5 V, estimated standard error is 0.1 V. A common calibration standard uncertainty of 0.2 V adds independently in RSS to give 0.224 V, not 0.1 V."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A histogram groups data into intervals; a normalized density histogram divides counts by sample size and bin width so its total area is one, even with unequal widths. A scatter plot retains pairing and ordering; a histogram loses temporal drift. Supplementary: for independent normal observations with unknown variance, (mean−μ)/(s/sqrt(n)) follows Student t with n−1 degrees of freedom. A two-sided confidence interval uses the corresponding quantile. Its repeated-sampling coverage is not a probability distribution for a fixed unknown parameter."
      },
      {
        "kind": "math",
        "value": "h_j=\\frac{n_j}{n\\Delta_j},\\quad\\sum_j h_j\\Delta_j=1,\\qquad\\bar x\\pm t_{1-\\alpha/2,n-1}\\frac{s}{\\sqrt n}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For 10 readings, 4 in a bin of width 2 and 6 in width 3, both density heights are 0.2 per input unit. Their areas 0.4 and 0.6 carry the probabilities. Retain raw data to compare alternate binning."
      },
      {
        "kind": "quiz",
        "value": "{\"question\":\"Calculate mean, sample SD and estimated standard error for 10,12,14,16.\",\"answer\":\"Mean 13; sum squares=20; sample SD=sqrt(20/3)=2.582; standard error=1.291. No statement about bias follows.\"}"
      }
    ],
    "sections": [
      [
        0,
        "Data, central tendency and order"
      ],
      [
        3,
        "Dispersion and variance"
      ],
      [
        6,
        "Uncertainty of the mean"
      ],
      [
        9,
        "Histograms and supplementary confidence intervals"
      ]
    ],
    "formulas": [
      {
        "id": "aml2060-statistics-f1",
        "name": "Sample mean",
        "tex": "\\bar x=\\frac1n\\sum_i x_i",
        "variables": "n sample count, x_i observations",
        "units": "input unit",
        "conditions": "finite sample",
        "example": "2,4,6 gives 4"
      },
      {
        "id": "aml2060-statistics-f2",
        "name": "Sample variance",
        "tex": "s^2=\\frac{\\sum_i(x_i-\\bar x)^2}{n-1}",
        "variables": "s standard deviation, n sample count",
        "units": "input units squared",
        "conditions": "n≥2; unbiased for iid population variance",
        "example": "2,4,6 gives 4"
      },
      {
        "id": "aml2060-statistics-f3",
        "name": "Standard error",
        "tex": "u_{\\bar x}=\\frac{s}{\\sqrt n}",
        "variables": "s sample SD, n sample size",
        "units": "input units",
        "conditions": "independent identically distributed repeats",
        "example": "s=0.5, n=25 gives 0.1"
      }
    ],
    "shortNotes": "Data, central tendency and order: A dataset is a finite set of recorded observations together with conditions and units. Dispersion and variance: Range is the difference between the maximum and minimum; it ignores the interior. Uncertainty of the mean: For independent observations of equal variance, variance of their sum is nσ²; dividing by n² gives variance σ²/n. Histograms and supplementary confidence intervals: A histogram groups data into intervals; a normalized density histogram divides counts by sample size and bin width so its total area is one, even with unequal widths.",
    "guide": [
      "Data, central tendency and order: A dataset is a finite set of recorded observations together with conditions and units.",
      "Dispersion and variance: Range is the difference between the maximum and minimum; it ignores the interior.",
      "Uncertainty of the mean: For independent observations of equal variance, variance of their sum is nσ²; dividing by n² gives variance σ²/n.",
      "Histograms and supplementary confidence intervals: A histogram groups data into intervals; a normalized density histogram divides counts by sample size and bin width so its total area is one, even with unequal widths."
    ],
    "meta": [
      [
        "Numerical",
        "Intermediate",
        5,
        "Use n−1 for sample variance."
      ]
    ],
    "spec": [
      "Standard error",
      "Sample standard deviation",
      0.5,
      4,
      0.25,
      2,
      1,
      100,
      0,
      4,
      null,
      "Sample count n",
      "Standard error",
      "The continuous curve interpolates the integer sample-size relation for independent observations."
    ],
    "fnIndex": 10
  },
  {
    "id": "aml2060-regression",
    "blocks": [
      {
        "kind": "text",
        "type": "Concept",
        "value": "Regression estimates an input-output relation from paired observations. Ordinary least squares fits an affine conditional mean when reference-input uncertainty is negligible for the task. It minimizes the sum of squared vertical residuals, not the sum of perpendicular distances. A calibration model may be linear in coefficients while nonlinear in the input. A fitted trend is not proof of a physical law; use physical reasoning, independent validation and residuals."
      },
      {
        "kind": "math",
        "value": "S(a,b)=\\sum_i(y_i-a-bx_i)^2"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "A temperature sensor gives a sequence of voltages against reference temperatures. Fit the voltage response, retain units on both axes and do not infer valid temperatures outside the reference interval."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Differentiate S with respect to a and b and set both derivatives to zero. The first equation gives a=mean y−b mean x. Substitution into the second yields the centered covariance sum divided by the centered input square sum. If input values are distinct, the Hessian is positive definite: for any nonzero (v,w), sum(v+w x_i)²>0, so the stationary point is the unique global minimum. With all inputs identical no slope can be identified."
      },
      {
        "kind": "math",
        "value": "\\begin{aligned}0&=\\sum_i(y_i-a-bx_i)\\\\0&=\\sum_i x_i(y_i-a-bx_i)\\\\b&=\\frac{\\sum_i(x_i-\\bar x)(y_i-\\bar y)}{\\sum_i(x_i-\\bar x)^2}\\\\a&=\\bar y-b\\bar x\\end{aligned}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "Synthetic pairs (0,1),(1,2),(2,5): means 1 and 8/3; centered cross sum 4, square sum 2; slope 2, intercept 2/3. Predictions 2/3,8/3,14/3 yield residuals 1/3,−2/3,1/3."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The normal equations imply sum of residuals zero and sum of input-weighted residuals zero for an intercept model. Correlation is centered cross sum divided by the geometric mean of centered square sums. Cauchy–Schwarz bounds its magnitude by one. In simple regression with intercept, fitted and residual vectors are orthogonal, so total corrected sum of squares partitions into explained and residual sums. R²=1−SSE/SST equals r² if both variables vary. It is undefined for a constant response and says nothing by itself about predictive uncertainty."
      },
      {
        "kind": "math",
        "value": "\\begin{aligned}r&=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}\\\\R^2&=1-\\frac{\\sum_i e_i^2}{\\sum_i(y_i-\\bar y)^2}\\\\s_e&=\\sqrt{\\frac{\\sum_i e_i^2}{n-2}}\\quad(n>2)\\end{aligned}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For the preceding synthetic pairs SSE=2/3; SST=26/3; R²=12/13; residual SD=sqrt(2/3). Three observations leave only one residual degree of freedom; do not overinterpret the high R²."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Plot residuals versus fitted values and collection order. Curvature suggests misspecification; increasing spread suggests nonconstant variance; systematic temporal structure suggests drift or dependence. Weighted least squares is supplementary when independent response variances differ: minimizing sum w_i e_i² with positive weights gives weighted normal equations. If both axes have material uncertainty, ordinary least squares may attenuate slope; an errors-in-variables model needs additional information. Never remove a reading just to improve R²."
      },
      {
        "kind": "math",
        "value": "S_w(a,b)=\\sum_i w_i(y_i-a-bx_i)^2,\\qquad w_i\\propto u_{y_i}^{-2}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "A sensor with low-voltage noise that triples at high input may need a variance-aware fit. Preserve raw readings and justify weights from an uncertainty model, rather than selecting weights after seeing which result is desired."
      },
      {
        "kind": "quiz",
        "value": "{\"question\":\"Fit (0,2),(1,4),(2,5),(3,7) and find SSE.\",\"answer\":\"Means x=1.5,y=4.5; Sxx=5,Sxy=8, b=1.6,a=2.1. Predictions 2.1,3.7,5.3,6.9; residuals −0.1,0.3,−0.3,0.1, SSE=0.20.\"}"
      }
    ],
    "sections": [
      [
        0,
        "Model and residuals"
      ],
      [
        3,
        "Derive the normal equations"
      ],
      [
        6,
        "Residual diagnostics and correlation"
      ],
      [
        9,
        "Limits and model selection"
      ]
    ],
    "formulas": [
      {
        "id": "aml2060-regression-f1",
        "name": "OLS slope and intercept",
        "tex": "b=S_{xy}/S_{xx},\\quad a=\\bar y-b\\bar x",
        "variables": "Sxy centered cross sum; Sxx centered input square sum",
        "units": "slope output/input; intercept output",
        "conditions": "nonconstant x; intercept model",
        "example": "(0,1),(1,3),(2,5) gives b=2,a=1"
      },
      {
        "id": "aml2060-regression-f2",
        "name": "Correlation",
        "tex": "r=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}",
        "variables": "centered cross and square sums",
        "units": "dimensionless",
        "conditions": "both variables nonconstant",
        "example": "exact increasing line gives 1"
      },
      {
        "id": "aml2060-regression-f3",
        "name": "Residual standard deviation",
        "tex": "s_e=\\sqrt{\\frac{\\sum_i e_i^2}{n-2}}",
        "variables": "e_i residuals; n observations",
        "units": "output units",
        "conditions": "n>2; fitted slope and intercept",
        "example": "SSE=8,n=4 gives 2"
      }
    ],
    "shortNotes": "Model and residuals: Regression estimates an input-output relation from paired observations. Derive the normal equations: Differentiate S with respect to a and b and set both derivatives to zero. Residual diagnostics and correlation: The normal equations imply sum of residuals zero and sum of input-weighted residuals zero for an intercept model. Limits and model selection: Plot residuals versus fitted values and collection order.",
    "guide": [
      "Model and residuals: Regression estimates an input-output relation from paired observations.",
      "Derive the normal equations: Differentiate S with respect to a and b and set both derivatives to zero.",
      "Residual diagnostics and correlation: The normal equations imply sum of residuals zero and sum of input-weighted residuals zero for an intercept model.",
      "Limits and model selection: Plot residuals versus fitted values and collection order."
    ],
    "meta": [
      [
        "Numerical",
        "Intermediate",
        5,
        "Compute centered sums."
      ]
    ],
    "spec": [
      "Regression residual model",
      "Candidate slope",
      0,
      3,
      0.1,
      1.6,
      0,
      3,
      -5,
      5,
      null,
      "Synthetic input index",
      "Residual (output units)",
      "Four fixed synthetic observations. Adjust candidate slope while keeping the line through the centroid.",
      "bars"
    ],
    "fnIndex": 10
  },
  {
    "id": "aml2060-probability",
    "blocks": [
      {
        "kind": "text",
        "type": "Concept",
        "value": "A probability mass function assigns nonnegative probabilities to discrete values that sum to one. A density is a probability per unit input; an interval probability is the integral of density. Expectation is the probability-weighted average, and variance is the expected squared deviation. Expanding the square gives E[X²]−E[X]². A model of errors must describe the process generating readings: assumptions about independence, equal probability and stationarity are hypotheses, not facts."
      },
      {
        "kind": "math",
        "value": "\\operatorname{Var}(X)=E[(X-E[X])^2]=E[X^2]-E[X]^2"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For a discrete error taking −1 and +1 mm with equal probability, mean zero and variance 1 mm². Individual readings are not equal to the mean."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For n independent Bernoulli trials with constant probability p, a particular sequence with k successes has probability p^k(1−p)^(n−k). Choose k positions to get the binomial mass. The sum of independent indicators has mean np and variance np(1−p). When n grows and p=λ/n, for fixed k the product n(n−1)…(n−k+1)/n^k tends to one and (1−λ/n)^n tends to exp(−λ), yielding Poisson mass. Poisson models independent counts at constant average rate over a specified interval; its mean and variance both equal λ."
      },
      {
        "kind": "math",
        "value": "\\begin{aligned}P(B=k)&=\\binom nk p^k(1-p)^{n-k}\\\\P(N=k)&=e^{-\\lambda}\\frac{\\lambda^k}{k!}\\end{aligned}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "Ten independent tests with p=0.1 give P(no event)=0.9¹⁰≈0.3487. For a Poisson count with λ=2, P(at most one)=3e⁻²≈0.4060. Overdispersion may indicate rate variation or dependence."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The normal density is symmetric about μ with width σ. Its normalization follows by squaring the Gaussian integral, using polar coordinates and integrating r exp(−r²/2) from zero to infinity. Substituting z=(x−μ)/σ reduces interval probability to the standard normal CDF. Sums of independent normal variables are normal. The central limit theorem can justify a normal approximation for averages under suitable conditions, but cannot justify normality of arbitrary individual errors or remove bias."
      },
      {
        "kind": "math",
        "value": "\\begin{aligned}f(x)&=\\frac{1}{\\sigma\\sqrt{2\\pi}}\\exp\\left[-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right]\\\\P(a\\le X\\le b)&=\\Phi((b-\\mu)/\\sigma)-\\Phi((a-\\mu)/\\sigma)\\end{aligned}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "If voltage errors are N(0,0.2² V²), the interval ±0.4 V corresponds to z=±2 and probability about 0.9545. This probability applies to the assumed model, not a certification of instrument accuracy."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Divide observations into disjoint categories defined before evaluating the test. Under the hypothesized distribution the expected counts are n p_i. Compare observed O_i with expected E_i using squared deviations scaled by E_i. For sufficiently large expected counts and standard regularity conditions, the null statistic is approximately chi-square with k−1−q degrees of freedom when q parameters were estimated from the same grouped data under suitable fitting conditions. Small expected counts may require combining bins or an alternative procedure. A small p-value indicates incompatibility, not the probability that the null is true."
      },
      {
        "kind": "math",
        "value": "\\chi^2=\\sum_{i=1}^k\\frac{(O_i-E_i)^2}{E_i},\\qquad \\nu=k-1-q"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For observed 18,22,30,30 and equal expected 25, statistic=(49+9+25+25)/25=4.32 with 3 degrees of freedom. Since 4.32<7.815 (5% upper critical value), do not reject equal probabilities at 5%. This does not prove the model true."
      },
      {
        "kind": "quiz",
        "value": "{\"question\":\"A count is Poisson with mean 3. Find probability of at least two counts and explain an assumption.\",\"answer\":\"1−P(0)−P(1)=1−4e⁻³≈0.80085. A Poisson model assumes constant rate and independent increments.\"}"
      }
    ],
    "sections": [
      [
        0,
        "Random error models"
      ],
      [
        3,
        "Binomial and Poisson"
      ],
      [
        6,
        "Gaussian distribution and standardized variable"
      ],
      [
        9,
        "Chi-square goodness of fit"
      ]
    ],
    "formulas": [
      {
        "id": "aml2060-probability-f1",
        "name": "Binomial mass",
        "tex": "P(X=k)=\\binom nk p^k(1-p)^{n-k}",
        "variables": "n trials,p success probability,k count",
        "units": "dimensionless",
        "conditions": "independent trials, constant p",
        "example": "n=2,p=0.5,k=1 gives 0.5"
      },
      {
        "id": "aml2060-probability-f2",
        "name": "Poisson mass",
        "tex": "P(X=k)=e^{-\\lambda}\\lambda^k/k!",
        "variables": "λ expected count; k observed count",
        "units": "dimensionless",
        "conditions": "Poisson count model",
        "example": "λ=2,k=0 gives e^-2"
      },
      {
        "id": "aml2060-probability-f3",
        "name": "Gaussian density",
        "tex": "f(x)=\\frac{e^{-(x-\\mu)^2/(2\\sigma^2)}}{\\sigma\\sqrt{2\\pi}}",
        "variables": "μ mean,σ standard deviation",
        "units": "inverse input units",
        "conditions": "σ>0; Gaussian model",
        "example": "μ=0,σ=1 peak ≈0.399"
      },
      {
        "id": "aml2060-probability-f4",
        "name": "Chi-square statistic",
        "tex": "\\chi^2=\\sum_i(O_i-E_i)^2/E_i",
        "variables": "O_i observed,E_i expected counts",
        "units": "dimensionless",
        "conditions": "adequate positive expected counts",
        "example": "O=18,22; E=20,20 gives 0.4"
      }
    ],
    "shortNotes": "Random error models: A probability mass function assigns nonnegative probabilities to discrete values that sum to one. Binomial and Poisson: For n independent Bernoulli trials with constant probability p, a particular sequence with k successes has probability p^k(1−p)^(n−k). Gaussian distribution and standardized variable: The normal density is symmetric about μ with width σ. Chi-square goodness of fit: Divide observations into disjoint categories defined before evaluating the test.",
    "guide": [
      "Random error models: A probability mass function assigns nonnegative probabilities to discrete values that sum to one.",
      "Binomial and Poisson: For n independent Bernoulli trials with constant probability p, a particular sequence with k successes has probability p^k(1−p)^(n−k).",
      "Gaussian distribution and standardized variable: The normal density is symmetric about μ with width σ.",
      "Chi-square goodness of fit: Divide observations into disjoint categories defined before evaluating the test."
    ],
    "meta": [
      [
        "Numerical",
        "Intermediate",
        5,
        "Use the complement."
      ]
    ],
    "spec": [
      "Gaussian error density",
      "Standard deviation",
      0.5,
      2,
      0.1,
      1,
      -5,
      5,
      0,
      0.85,
      null,
      "Error (arbitrary unit)",
      "Probability density",
      "Synthetic mean-zero Gaussian; increasing σ spreads probability without changing total area."
    ],
    "fnIndex": 10
  },
  {
    "id": "aml2060-dynamics",
    "blocks": [
      {
        "kind": "text",
        "type": "Concept",
        "value": "A dynamic instrument has memory: output depends on past input. Model a lumped linear time-invariant instrument by a constant-coefficient differential equation. The largest derivative order with nonzero coefficient defines order; a zero-order instrument has an instantaneous proportional output, an approximation valid only over a specified bandwidth. With zero initial conditions the Laplace transform converts derivatives to powers of s. Nonzero initial conditions create additional terms; do not silently discard them."
      },
      {
        "kind": "math",
        "value": "\\sum_{j=0}^n a_j y^{(j)}=\\sum_{k=0}^m b_k x^{(k)},\\qquad H(s)=\\frac{\\sum_k b_k s^k}{\\sum_j a_j s^j}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "A small thermal sensor modeled as spatially uniform has heat capacity C and conductance G to surroundings: C dT/dt=G(T_env−T). Divide by G to obtain first-order time constant τ=C/G in seconds. Neglect internal gradients only when justified."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For τy′+y=Kx, multiply by exp(t/τ) and integrate the product derivative. For step input A and initial output zero, integrate the constant forcing to get KA(1−e⁻ᵗ/τ). At t=τ the normalized output is 1−e⁻¹≈0.632. For ramp input at, integration by parts gives Ka[t−τ(1−e⁻ᵗ/τ)], with steady ramp lag Kaτ. For sinusoidal steady state replace s by iω: magnitude K/sqrt(1+(ωτ)²) for positive K, phase −atan(ωτ)."
      },
      {
        "kind": "math",
        "value": "\\begin{aligned}y(t)&=y(0)e^{-t/\\tau}+\\frac K\\tau\\int_0^t e^{-(t-v)/\\tau}x(v)\\,dv\\\\H(i\\omega)&=\\frac K{1+i\\omega\\tau}\\end{aligned}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "At τ=2 s, t=6 s and unit step, y/K=0.9502. For ω=0.5 rad/s, magnitude ratio 0.707 and phase −45°. A steady calibration cannot detect this dynamic attenuation."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Mass-spring-damper sensing follows m y″+c y′+k y=F. Divide by m and identify ω_n=sqrt(k/m), ζ=c/(2sqrt(km)). Characteristic roots are −ζω_n±ω_n sqrt(ζ²−1). Underdamped roots give an exponentially decaying sinusoid; repeated roots at ζ=1 yield (A+Bt)e⁻ω_nt, and overdamped roots give two decays. For a unit step, normalized underdamped response is obtained by adding steady value 1, imposing zero initial output and velocity to fix the cosine and sine coefficients."
      },
      {
        "kind": "math",
        "value": "\\begin{aligned}H(s)&=\\frac{K\\omega_n^2}{s^2+2\\zeta\\omega_ns+\\omega_n^2}\\\\\\frac{y(t)}{K A}&=1-e^{-\\zeta\\omega_nt}\\left(\\cos\\omega_dt+\\frac{\\zeta}{\\sqrt{1-\\zeta^2}}\\sin\\omega_dt\\right)\\\\\\omega_d&=\\omega_n\\sqrt{1-\\zeta^2}\\end{aligned}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For ζ=0.5, ω_n=10 rad/s, peak time π/ω_d≈0.363 s and fractional overshoot exp(−πζ/sqrt(1−ζ²))≈0.163. The underdamped step formula is valid for 0<ζ<1, not for overdamping."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "At frequency ratio r=ω/ω_n, the second-order magnitude ratio is 1/sqrt((1−r²)²+(2ζr)²), phase is the negative quadrant-aware argument of 1−r²+i2ζr. For ramp input at, the stable second-order transfer function gives steady output lag 2ζKa/ω_n via the small-s expansion H(s)≈K(1−2ζs/ω_n). Cascaded instruments multiply transfer functions, so gains multiply and phases add. Compensation may approximate the inverse over a limited band: exact differentiation of a noisy first-order measurement strongly amplifies high-frequency noise. A realizable filtered compensator trades bandwidth against noise."
      },
      {
        "kind": "math",
        "value": "\\begin{aligned}\\left|\\frac{H(i\\omega)}K\\right|&=\\frac1{\\sqrt{(1-r^2)^2+(2\\zeta r)^2}}\\\\H_{\\mathrm{cascade}}(s)&=\\prod_jH_j(s)\\end{aligned}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "Two identical first-order stages at ωτ=1 have total magnitude ratio 1/2 and phase −90°. A single-stage calibration is inadequate for the combined instrument."
      },
      {
        "kind": "quiz",
        "value": "{\"question\":\"A first-order instrument τ=0.4 s receives a unit step. When does it reach 90%?\",\"answer\":\"0.9=1−e^(−t/0.4); t=0.4 ln(10)=0.921 s. Assumes zero initial output and normalized gain.\"}"
      }
    ],
    "sections": [
      [
        0,
        "From physical laws to instrument models"
      ],
      [
        3,
        "First-order response"
      ],
      [
        6,
        "Second-order instrument"
      ],
      [
        9,
        "Frequency response, higher order and compensation"
      ]
    ],
    "formulas": [
      {
        "id": "aml2060-dynamics-f1",
        "name": "First-order step",
        "tex": "y=KA(1-e^{-t/\\tau})",
        "variables": "K gain, A step, τ time constant",
        "units": "y output; t,τ seconds",
        "conditions": "zero initial output; τ>0",
        "example": "t=τ gives 63.2%"
      },
      {
        "id": "aml2060-dynamics-f2",
        "name": "First-order frequency response",
        "tex": "H(i\\omega)=K/(1+i\\omega\\tau)",
        "variables": "ω rad/s,τ s,K static gain",
        "units": "output/input",
        "conditions": "linear stable model",
        "example": "ωτ=1 gives |H/K|=0.707"
      },
      {
        "id": "aml2060-dynamics-f3",
        "name": "Second-order transfer",
        "tex": "H(s)=\\frac{K\\omega_n^2}{s^2+2\\zeta\\omega_ns+\\omega_n^2}",
        "variables": "ω_n natural frequency,ζ damping ratio",
        "units": "output/input",
        "conditions": "linear constant parameters; zero initial conditions",
        "example": "ζ=1 critically damped"
      },
      {
        "id": "aml2060-dynamics-f4",
        "name": "Overshoot ratio",
        "tex": "M_p=e^{-\\pi\\zeta/\\sqrt{1-\\zeta^2}}",
        "variables": "ζ damping ratio",
        "units": "dimensionless",
        "conditions": "0<ζ<1, zero initial conditions, step",
        "example": "ζ=0.5 gives 0.163"
      }
    ],
    "shortNotes": "From physical laws to instrument models: A dynamic instrument has memory: output depends on past input. First-order response: For τy′+y=Kx, multiply by exp(t/τ) and integrate the product derivative. Second-order instrument: Mass-spring-damper sensing follows m y″+c y′+k y=F. Frequency response, higher order and compensation: At frequency ratio r=ω/ω_n, the second-order magnitude ratio is 1/sqrt((1−r²)²+(2ζr)²), phase is the negative quadrant-aware argument of 1−r²+i2ζr.",
    "guide": [
      "From physical laws to instrument models: A dynamic instrument has memory: output depends on past input.",
      "First-order response: For τy′+y=Kx, multiply by exp(t/τ) and integrate the product derivative.",
      "Second-order instrument: Mass-spring-damper sensing follows m y″+c y′+k y=F.",
      "Frequency response, higher order and compensation: At frequency ratio r=ω/ω_n, the second-order magnitude ratio is 1/sqrt((1−r²)²+(2ζr)²), phase is the negative quadrant-aware argument of 1−r²+i2ζr."
    ],
    "meta": [
      [
        "Numerical",
        "Intermediate",
        5,
        "Solve the exponential for time."
      ]
    ],
    "spec": [
      "Second-order step response",
      "Damping ratio",
      0.1,
      0.95,
      0.05,
      0.5,
      0,
      15,
      0,
      1.8,
      null,
      "Normalized time ωₙt",
      "Normalized output",
      "Simulated underdamped unit-step response. Increasing damping reduces overshoot."
    ],
    "fnIndex": 10
  },
  {
    "id": "aml2060-transducers",
    "blocks": [
      {
        "kind": "text",
        "type": "Concept",
        "value": "A transducer maps a physical input to a usable output. A self-generating transducer produces a signal from the measured energy (for example a piezoelectric element); a modulating sensor changes an electrical parameter and requires external excitation (for example a resistive strain gauge). Terminology active/passive differs across disciplines; state which convention is used. Selection must consider range, sensitivity, hysteresis, drift, noise, loading, frequency response and environmental constraints, not simply output magnitude."
      },
      {
        "kind": "math",
        "value": "S_x=\\frac{\\partial y}{\\partial x},\\qquad S_T=\\frac{\\partial y}{\\partial T}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "Cross-sensitivity to temperature means a strain gauge resistance may change even with no mechanical strain. A calibration at one temperature does not necessarily transfer to another."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "An ideal unloaded potentiometer has uniform resistance along length L. Its tap divides the excitation voltage in proportion to position; finite readout resistance distorts the linear divider. An LVDT uses a movable magnetic core and differential secondary voltages. Around its null, amplitude and phase identify displacement magnitude and sign after appropriate demodulation. Outside its calibrated range the local linear approximation fails. Resistive sensors have excitation-related heating; inductive sensors require appropriate conditioning."
      },
      {
        "kind": "math",
        "value": "V_o=V_{\\mathrm{ex}}\\frac{x}{L},\\quad 0\\le x\\le L"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "An ideal potentiometer with L=100 mm and 5 V excitation gives 1.5 V at 30 mm; sensitivity 0.05 V/mm. This result assumes negligible electrical loading."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For ideal parallel plates with area A, separation d and permittivity ε, field E=V/d and surface charge density εE give Q=εAV/d. Hence C=Q/V=εA/d. A small gap change produces dC/dd=−εA/d²; fringes and stray capacitance cause deviations. A piezoelectric element produces charge approximately proportional to force in its calibrated linear regime; finite leakage makes steady force difficult to measure. A resistive strain gauge uses gauge factor GF=(ΔR/R)/strain. Temperature compensation and bridge balance matter."
      },
      {
        "kind": "math",
        "value": "\\begin{aligned}C&=\\frac{\\varepsilon A}{d}\\\\\\frac{\\Delta R}{R}&=GF\\,\\epsilon\\\\Q&=d_pF\\end{aligned}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For GF=2 and strain 500 microstrain, fractional resistance change is 0.001; a 120 Ω gauge changes by 0.12 Ω. A 1% change in capacitor gap produces approximately a −1% capacitance change for small displacement."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A balanced Wheatstone bridge converts small resistance changes to voltage. With three R resistors and one R+ΔR, take the difference of divider midpoints; expanding R/(2R+ΔR) to first order gives an output magnitude V_ex ΔR/(4R). Sign depends on bridge orientation. An amplifier scales signal and noise; it cannot recover information already lost. A first-order low-pass RC network obeys RC V′_out+V_out=V_in and attenuates high frequencies. Differentiation accentuates high-frequency noise; integration suppresses rapid fluctuations but can accumulate offsets. Evaluate bandwidth, saturation and interference throughout the chain."
      },
      {
        "kind": "math",
        "value": "\\begin{aligned}|V_o|&\\approx\\frac{V_{\\mathrm{ex}}}{4}GF|\\epsilon|\\\\H_{\\mathrm{LP}}(i\\omega)&=\\frac1{1+i\\omega RC}\\end{aligned}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "At 5 V excitation, GF=2, 500 microstrain, quarter-bridge output magnitude is 1.25 mV. An ideal gain of 100 gives 0.125 V, assuming linear operation and no offset. The next chapter applies these principles to mechanical measurements."
      },
      {
        "kind": "quiz",
        "value": "{\"question\":\"An ideal parallel-plate sensor has gap 1 mm. If gap increases to 1.1 mm, what is C_new/C_old? Compare linearization.\",\"answer\":\"Exact 1/1.1=0.9091. Linear approximation 1−0.1=0.9, with error −0.0091 in the ratio.\"}"
      }
    ],
    "sections": [
      [
        0,
        "Transduction and classifications"
      ],
      [
        3,
        "Resistive and inductive elements"
      ],
      [
        6,
        "Capacitance, piezoelectricity and strain"
      ],
      [
        9,
        "Signal conditioning and transmission"
      ]
    ],
    "formulas": [
      {
        "id": "aml2060-transducers-f1",
        "name": "Potentiometer",
        "tex": "V_o=V_{\\mathrm{ex}}x/L",
        "variables": "x position,L track length,V_ex excitation",
        "units": "V",
        "conditions": "uniform unloaded track",
        "example": "5 V, x/L=0.3 gives 1.5 V"
      },
      {
        "id": "aml2060-transducers-f2",
        "name": "Parallel plate capacitance",
        "tex": "C=\\varepsilon A/d",
        "variables": "ε permittivity,A area,d gap",
        "units": "F",
        "conditions": "uniform field, negligible fringing",
        "example": "doubling d halves C"
      },
      {
        "id": "aml2060-transducers-f3",
        "name": "Gauge factor",
        "tex": "GF=(\\Delta R/R)/\\epsilon",
        "variables": "ε strain,R resistance",
        "units": "dimensionless",
        "conditions": "linear strain regime",
        "example": "GF=2,ε=0.001 gives ΔR/R=0.002"
      },
      {
        "id": "aml2060-transducers-f4",
        "name": "Quarter bridge",
        "tex": "|V_o|\\approx V_{\\mathrm{ex}}GF|\\epsilon|/4",
        "variables": "V_ex excitation,GF gauge factor,ε strain",
        "units": "V",
        "conditions": "balanced bridge; small resistance change",
        "example": "5 V,GF=2,500 με gives 1.25 mV"
      }
    ],
    "shortNotes": "Transduction and classifications: A transducer maps a physical input to a usable output. Resistive and inductive elements: An ideal unloaded potentiometer has uniform resistance along length L. Capacitance, piezoelectricity and strain: For ideal parallel plates with area A, separation d and permittivity ε, field E=V/d and surface charge density εE give Q=εAV/d. Signal conditioning and transmission: A balanced Wheatstone bridge converts small resistance changes to voltage.",
    "guide": [
      "Transduction and classifications: A transducer maps a physical input to a usable output.",
      "Resistive and inductive elements: An ideal unloaded potentiometer has uniform resistance along length L.",
      "Capacitance, piezoelectricity and strain: For ideal parallel plates with area A, separation d and permittivity ε, field E=V/d and surface charge density εE give Q=εAV/d.",
      "Signal conditioning and transmission: A balanced Wheatstone bridge converts small resistance changes to voltage."
    ],
    "meta": [
      [
        "Numerical",
        "Intermediate",
        5,
        "Hold area and permittivity fixed."
      ]
    ],
    "spec": [
      "Capacitive transducer",
      "Gap scale factor",
      0.5,
      2,
      0.1,
      1,
      0.5,
      2,
      0,
      4,
      null,
      "Relative displacement scale",
      "Normalized capacitance",
      "Ideal parallel-plate relation C/C₀=1/(ax), illustrating nonlinear sensitivity."
    ],
    "fnIndex": 10
  },
  {
    "id": "aml2060-mechanical",
    "blocks": [
      {
        "kind": "text",
        "type": "Concept",
        "value": "Dimensional metrology compares length or motion with a reference. Mechanical contact probes may load compliant specimens; optical methods avoid contact but depend on alignment, surface and optical calibration. An LVDT measures displacement around a null; a potentiometer relates position to a divider ratio. Interferometry infers displacement from optical phase: in an ideal reflected-beam arrangement, displacement changes the round-trip path by twice the movement, so one full fringe corresponds to λ/2. This principle is supplementary to the prescribed measurand, not a laboratory instruction."
      },
      {
        "kind": "math",
        "value": "\\Delta x=N\\frac{\\lambda}{2}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "If a conceptual reflected-beam interferometer sees 20 full fringes with λ=633 nm, displacement is 6.33 μm. Direction and fractional fringes need additional phase information."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For a calibrated linear elastic sensing element F=kδ. In a slender uniform axial member under uniaxial stress, σ=F/A and Hooke law σ=Eε give F=EAε. This assumes uniform axial load, linear elasticity and known effective area. A load cell uses calibrated elastic deformation rather than assuming a nominal modulus alone. Bending, temperature and creep introduce additional signals. Hydraulic and pneumatic force sensors infer force from pressure acting on an effective area, with friction and area uncertainty affecting the result."
      },
      {
        "kind": "math",
        "value": "\\begin{aligned}\\sigma&=F/A=E\\epsilon\\\\F&=EA\\epsilon\\end{aligned}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For E=200 GPa, A=100 mm² and 100 microstrain, F=2000 N. The product E A converts dimensionless strain to newtons. If the strain field is nonuniform, a local gauge reading cannot simply be substituted for mean axial strain."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A circular elastic shaft transmitting torque T has shear stress τ=T r/J and surface shear strain γ=τ/G. Combine to obtain T=GJγ/r. For pure shear, transformation of strain gives normal strains ±γ/2 on directions at ±45° to the axis. This relation requires a circular shaft and linear torsional response, and must account for bending and gauge alignment. Mechanical power is rate of work: dW=T dθ, so P=Tω; torque in N·m and angular speed in rad/s give watts. A dynamometer can infer torque from measured force and perpendicular moment arm; avoid conflating torque with power."
      },
      {
        "kind": "math",
        "value": "\\begin{aligned}T&=\\frac{GJ\\gamma}{r},\\quad J=\\frac{\\pi r^4}{2}\\\\P&=T\\omega=\\frac{2\\pi NT}{60}\\end{aligned}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "A synthetic drive produces 12 N·m at 1500 rpm, giving ω=157.08 rad/s and P≈1885 W. If torque or speed changes with time, mean power is mean(Tω), not necessarily product of their means."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Select an instrument by expected displacement, force or torque range and required bandwidth. A force inferred from strain has uncertainty from gauge factor, bridge excitation, elastic model, geometry, temperature and calibration. For independent torque and speed uncertainties, relative standard uncertainty in power is the RSS of their relative uncertainties when both are nonzero. Calibration against a reference load may reduce dependence on geometry but introduces reference uncertainty and interpolation error. The conceptual comparisons here do not specify safe operating loads or procedures; use only supervised official lab arrangements."
      },
      {
        "kind": "math",
        "value": "\\left(\\frac{u_P}{P}\\right)^2\\approx\\left(\\frac{u_T}{T}\\right)^2+\\left(\\frac{u_\\omega}{\\omega}\\right)^2"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "At T=12±0.2 N·m and N=1500±10 rpm (independent standard uncertainties), relative u_P≈sqrt((0.2/12)²+(10/1500)²)=1.80%, giving about 34 W."
      },
      {
        "kind": "quiz",
        "value": "{\"question\":\"Torque is 8 N·m at 1200 rpm. Determine power and relative uncertainty if u_T=0.1 N·m, u_N=12 rpm, independent.\",\"answer\":\"P=8×40π=1005.3 W. Relative u=sqrt(0.0125²+0.01²)=0.0160, so u_P≈16.1 W.\"}"
      }
    ],
    "sections": [
      [
        0,
        "Displacement measurement"
      ],
      [
        3,
        "Force from elastic deformation"
      ],
      [
        6,
        "Torque and power"
      ],
      [
        9,
        "Measurement uncertainty and comparisons"
      ]
    ],
    "formulas": [
      {
        "id": "aml2060-mechanical-f1",
        "name": "Elastic axial force",
        "tex": "F=EA\\epsilon",
        "variables": "E Young modulus,A area,ε strain",
        "units": "N",
        "conditions": "uniaxial linear elasticity",
        "example": "E=200 GPa,A=100 mm²,ε=100 με gives 2000 N"
      },
      {
        "id": "aml2060-mechanical-f2",
        "name": "Shaft torque",
        "tex": "T=GJ\\gamma/r",
        "variables": "G shear modulus,J polar moment,γ shear strain,r radius",
        "units": "N m",
        "conditions": "circular shaft; elastic pure torsion",
        "example": "doubling γ doubles T"
      },
      {
        "id": "aml2060-mechanical-f3",
        "name": "Rotational power",
        "tex": "P=2\\pi NT/60",
        "variables": "N rpm, T torque N m",
        "units": "W",
        "conditions": "consistent instantaneous speed and torque",
        "example": "12 N m,1500 rpm gives 1885 W"
      }
    ],
    "shortNotes": "Displacement measurement: Dimensional metrology compares length or motion with a reference. Force from elastic deformation: For a calibrated linear elastic sensing element F=kδ. Torque and power: A circular elastic shaft transmitting torque T has shear stress τ=T r/J and surface shear strain γ=τ/G. Measurement uncertainty and comparisons: Select an instrument by expected displacement, force or torque range and required bandwidth.",
    "guide": [
      "Displacement measurement: Dimensional metrology compares length or motion with a reference.",
      "Force from elastic deformation: For a calibrated linear elastic sensing element F=kδ.",
      "Torque and power: A circular elastic shaft transmitting torque T has shear stress τ=T r/J and surface shear strain γ=τ/G.",
      "Measurement uncertainty and comparisons: Select an instrument by expected displacement, force or torque range and required bandwidth."
    ],
    "meta": [
      [
        "Numerical",
        "Intermediate",
        5,
        "Convert rpm to rad/s."
      ]
    ],
    "spec": [
      "Axial elastic calibration",
      "Stiffness (N/mm)",
      10,
      100,
      5,
      50,
      0,
      5,
      0,
      500,
      null,
      "Deflection (mm)",
      "Force (N)",
      "Simulated linear load-cell characteristic, not an actual rated instrument."
    ],
    "fnIndex": 10
  },
  {
    "id": "aml2060-thermal-fluid",
    "blocks": [
      {
        "kind": "text",
        "type": "Concept",
        "value": "Temperature measures thermodynamic state; a thermometer measures its own response after interacting with the target. Contact measurement assumes sufficiently close thermal equilibrium or a justified dynamic correction. RTDs approximate resistance R=R₀(1+αΔT) over a limited interval; thermistors exhibit strongly nonlinear resistance-temperature characteristics. A thermocouple voltage is a difference between integrated Seebeck coefficients along the temperature interval, so it needs a known or compensated reference junction. Lead resistance, self-heating, heat conduction and thermal lag may dominate readout resolution."
      },
      {
        "kind": "math",
        "value": "\\begin{aligned}R&\\approx R_0(1+\\alpha\\Delta T)\\\\V_{\\mathrm{tc}}&=\\int_{T_{\\mathrm{ref}}}^{T_{\\mathrm{hot}}}(S_A-S_B)\\,dT\\end{aligned}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For R₀=100 Ω at 0°C and α=0.00385 K⁻¹, an ideal local linear reading of 119.25 Ω corresponds to 50°C. Actual high-accuracy RTD conversion needs the applicable calibration polynomial. Radiation thermometry is affected by emissivity, reflected radiation and optical path; blackbody behavior cannot be presumed."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Pressure is normal force per area. Absolute pressure uses vacuum as reference; gauge pressure subtracts ambient pressure; differential pressure is a difference between two locations. Static fluid equilibrium gives dp/dz=−ρg. Integrating between elevations produces hydrostatic head; in a two-fluid differential manometer with equal-elevation taps, the relevant density difference appears. Bourdon tubes and diaphragms convert pressure into elastic deformation; calibration and dynamic tubing effects determine response. Never infer an instrument's safe pressure range from these equations."
      },
      {
        "kind": "math",
        "value": "\\begin{aligned}\\frac{dp}{dz}&=-\\rho g\\\\\\Delta p&=(\\rho_m-\\rho_f)gh\\end{aligned}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For a conceptual differential manometer with ρ_m=1000 kg/m³, negligible gas density and h=0.08 m, Δp≈784.8 Pa. Different tap elevations require additional hydrostatic terms."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Volumetric flow Q=integral of normal velocity over area; uniform mean velocity gives Q=A V̄. Steady incompressible flow has Q constant through a contraction. Bernoulli between equal-height sections neglecting losses gives Δp=ρ(V₂²−V₁²)/2. Substitute V_i=Q/A_i and solve for Q. Real Venturi or orifice meters use discharge coefficient C_d to account for departures from the ideal model. Compressible flow, swirl, upstream disturbance and viscosity can invalidate a simple coefficient. Pitot measurement compares stagnation and static pressure at a location and therefore does not directly give total flow without velocity-profile information."
      },
      {
        "kind": "math",
        "value": "\\begin{aligned}\\Delta p&=\\frac{\\rho Q^2}{2}(A_2^{-2}-A_1^{-2})\\\\Q&=C_d A_2\\sqrt{\\frac{2\\Delta p}{\\rho(1-\\beta^4)}},\\quad\\beta=d_2/d_1\\\\V_{\\mathrm{Pitot}}&\\approx\\sqrt{2\\Delta p/\\rho}\\end{aligned}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For synthetic water data ρ=1000 kg/m³, d₂=20 mm, d₁=40 mm, Δp=500 Pa, C_d=0.98: A₂=3.1416×10⁻⁴ m²; Q≈3.18×10⁻⁴ m³/s. A coefficient is valid only under its calibrated conditions."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Positive-displacement flow meters count calibrated volumes, turbine meters relate rotation to flow, electromagnetic meters require electrically conductive liquid and hot-wire techniques infer flow from heat transfer. Each has different dependencies, dynamic response and uncertainty. Differential pressure flow scales as sqrt(Δp), so at low differential pressure a fixed absolute pressure uncertainty produces a large relative flow uncertainty. For fixed geometry and density, local propagation gives u_Q/Q≈u_Δp/(2Δp). If geometry, density or coefficient vary, include their sensitivities as well. A temperature sensor's installation may change the temperature it is meant to observe; a pressure line may alter transient response."
      },
      {
        "kind": "math",
        "value": "\\frac{u_Q}{Q}\\approx\\frac{u_{\\Delta p}}{2\\Delta p}\\quad\\text{(other inputs fixed)}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "At Δp=100 Pa and u=5 Pa, pressure contribution to relative flow uncertainty is 2.5%; at 10 Pa it is 25% and first-order approximation becomes questionable. Use conceptual or synthetic examples only; physical labs follow official procedures."
      },
      {
        "kind": "quiz",
        "value": "{\"question\":\"Synthetic fluid density 1000 kg/m³, Pitot differential 2000 Pa. Find velocity and uncertainty if pressure u=40 Pa.\",\"answer\":\"V=sqrt(4)=2 m/s. Relative pressure contribution=40/(2×2000)=1%, so u_V=0.02 m/s, ignoring density and model uncertainty.\"}"
      }
    ],
    "sections": [
      [
        0,
        "Temperature and electrical sensors"
      ],
      [
        3,
        "Pressure and reference levels"
      ],
      [
        6,
        "Flow principles and derivation"
      ],
      [
        9,
        "Selection and limitations"
      ]
    ],
    "formulas": [
      {
        "id": "aml2060-thermal-fluid-f1",
        "name": "Linear RTD",
        "tex": "R=R_0(1+\\alpha\\Delta T)",
        "variables": "R0 reference resistance,α coefficient,ΔT temperature difference",
        "units": "Ω",
        "conditions": "limited calibrated range",
        "example": "100 Ω,α=.00385,ΔT=50 gives 119.25 Ω"
      },
      {
        "id": "aml2060-thermal-fluid-f2",
        "name": "Hydrostatic differential",
        "tex": "\\Delta p=(\\rho_m-\\rho_f)gh",
        "variables": "densities, g gravity, h height",
        "units": "Pa",
        "conditions": "static fluids, equal-elevation taps",
        "example": "water h=.08 m gives 784.8 Pa"
      },
      {
        "id": "aml2060-thermal-fluid-f3",
        "name": "Differential-pressure flow",
        "tex": "Q=C_dA_2\\sqrt{\\frac{2\\Delta p}{\\rho(1-\\beta^4)}}",
        "variables": "Cd discharge coefficient,A2 throat area,β diameter ratio",
        "units": "m³/s",
        "conditions": "steady incompressible; calibrated coefficient",
        "example": "doubling Δp multiplies Q by sqrt(2)"
      },
      {
        "id": "aml2060-thermal-fluid-f4",
        "name": "Pitot velocity",
        "tex": "V=\\sqrt{2\\Delta p/\\rho}",
        "variables": "Δp stagnation minus static pressure,ρ density",
        "units": "m/s",
        "conditions": "ideal incompressible flow",
        "example": "Δp=50 Pa,ρ=1000 gives 0.316 m/s"
      }
    ],
    "shortNotes": "Temperature and electrical sensors: Temperature measures thermodynamic state; a thermometer measures its own response after interacting with the target. Pressure and reference levels: Pressure is normal force per area. Flow principles and derivation: Volumetric flow Q=integral of normal velocity over area; uniform mean velocity gives Q=A V̄. Selection and limitations: Positive-displacement flow meters count calibrated volumes, turbine meters relate rotation to flow, electromagnetic meters require electrically conductive liquid and hot-wire techniques infer flow from heat transfer.",
    "guide": [
      "Temperature and electrical sensors: Temperature measures thermodynamic state; a thermometer measures its own response after interacting with the target.",
      "Pressure and reference levels: Pressure is normal force per area.",
      "Flow principles and derivation: Volumetric flow Q=integral of normal velocity over area; uniform mean velocity gives Q=A V̄.",
      "Selection and limitations: Positive-displacement flow meters count calibrated volumes, turbine meters relate rotation to flow, electromagnetic meters require electrically conductive liquid and hot-wire techniques infer flow from heat transfer."
    ],
    "meta": [
      [
        "Numerical",
        "Intermediate",
        5,
        "Apply square-root sensitivity."
      ]
    ],
    "spec": [
      "Differential-pressure flow law",
      "Normalized coefficient",
      0.5,
      1,
      0.025,
      0.9,
      0,
      100,
      0,
      10,
      null,
      "Normalized pressure difference",
      "Normalized flow",
      "Simulated square-root dependence at fixed geometry and density."
    ],
    "fnIndex": 10
  },
  {
    "id": "aml2060-design",
    "blocks": [
      {
        "kind": "text",
        "type": "Concept",
        "value": "An experiment starts with a testable engineering question, not a collection of readings. Specify a response, controllable factors, nuisance variables, measurement range and desired uncertainty. A factor is a controllable or recorded input; a level is its chosen setting. A controlled experiment deliberately varies factors while an observational study records conditions without assigning them. Identifiability requires enough independent variation to distinguish effects; two factors always changed together are confounded."
      },
      {
        "kind": "math",
        "value": "Y=f(x_1,\\ldots,x_p)+\\epsilon"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "A synthetic sensor study asks whether response varies with reference displacement and ambient temperature. If every high displacement observation is taken at high temperature, the two effects cannot be separately inferred."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Replication independently repeats experimental units under defined settings, while repeated readings on the same unit assess only some sources of variation. Randomizing order helps prevent systematic drift from aligning with treatment levels. Blocking groups comparable units or periods so comparisons occur within blocks. These are design principles, not guarantees: instrument drift, missing observations, or dependent units still need investigation. Predefine the data record, exclusions, uncertainty method and analysis before inspecting outcomes."
      },
      {
        "kind": "math",
        "value": "\\bar Y_A-\\bar Y_B=\\frac1{n_A}\\sum_iY_{Ai}-\\frac1{n_B}\\sum_iY_{Bi}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "If an instrument drift adds +0.1 V per hour and all A tests precede B tests, the apparent treatment difference may include drift. Interleaved or blocked comparisons reduce this confounding under an appropriate design."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For independent repeats with standard deviation σ, standard error is σ/sqrt(n). To target standard error at most u*, solve σ/sqrt(n)≤u*, giving n≥(σ/u*)², rounded upward. This is a precision planning result, not a universal power calculation. Pilot variability may be uncertain; common calibration uncertainty sets a floor that repetition cannot beat. Plan reference checks, equipment suitability, environmental records and stopping rules. Use supervisor-approved procedures for physical measurements."
      },
      {
        "kind": "math",
        "value": "n\\ge\\left\\lceil\\left(\\frac{\\sigma}{u_*}\\right)^2\\right\\rceil"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "If pilot repeatability is 0.6 units and target standard error 0.15 units, at least 16 independent repeats are required under the model. If common standard uncertainty is 0.2 units, combined uncertainty cannot be reduced below 0.2 by repeats."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Introductory design can distinguish main effects from interaction. For coded levels −1,+1 and a balanced four-condition mean response, write y=b₀+b_A x_A+b_B x_B+b_AB x_A x_B. Multiplication by each coded column and summation isolates its coefficient because each column has squared norm four and distinct columns are orthogonal. The interaction measures change in the A effect across B settings. This illustration is enrichment, not confirmed examination scope; factorial inference and ANOVA are not assumed."
      },
      {
        "kind": "math",
        "value": "b_A=\\frac14\\sum_{i=1}^4 x_{Ai}y_i,\\quad b_{AB}=\\frac14\\sum_{i=1}^4 x_{Ai}x_{Bi}y_i"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "Synthetic condition means at (−,−),(+,−),(−,+),(+,+) are 10,14,12,20. b_A=(−10+14−12+20)/4=3; b_AB=(10−14−12+20)/4=1. A effect changes from 4 to 8 across B levels; without replication, residual variance cannot be estimated from this saturated model."
      },
      {
        "kind": "quiz",
        "value": "{\"question\":\"An uncertainty budget contains independent repeat SD 0.8 and common calibration u=0.2. Can total standard uncertainty reach 0.15?\",\"answer\":\"No. u_total=sqrt(0.8²/n+0.2²) is at least 0.2 regardless of n. Improve calibration or redefine the target.\"}"
      }
    ],
    "sections": [
      [
        0,
        "Question, response and factors"
      ],
      [
        3,
        "Replication, randomization and blocking"
      ],
      [
        6,
        "Precision, sample size and design protocol"
      ],
      [
        9,
        "Supplementary two-factor illustration"
      ]
    ],
    "formulas": [
      {
        "id": "aml2060-design-f1",
        "name": "Standard-error planning",
        "tex": "n\\ge\\lceil(\\sigma/u_*)^2\\rceil",
        "variables": "σ anticipated repeat SD,u* target standard error",
        "units": "count",
        "conditions": "independent repeats, known or estimated σ",
        "example": "0.6/0.15 squared gives 16"
      },
      {
        "id": "aml2060-design-f2",
        "name": "Difference of independent means",
        "tex": "u_{\\bar A-\\bar B}=\\sqrt{s_A^2/n_A+s_B^2/n_B}",
        "variables": "s_A,s_B group SD,n_A,n_B counts",
        "units": "response units",
        "conditions": "independent groups, n≥2 each",
        "example": "s=2,n=4 each gives sqrt(2)"
      }
    ],
    "shortNotes": "Question, response and factors: An experiment starts with a testable engineering question, not a collection of readings. Replication, randomization and blocking: Replication independently repeats experimental units under defined settings, while repeated readings on the same unit assess only some sources of variation. Precision, sample size and design protocol: For independent repeats with standard deviation σ, standard error is σ/sqrt(n). Supplementary two-factor illustration: Introductory design can distinguish main effects from interaction.",
    "guide": [
      "Question, response and factors: An experiment starts with a testable engineering question, not a collection of readings.",
      "Replication, randomization and blocking: Replication independently repeats experimental units under defined settings, while repeated readings on the same unit assess only some sources of variation.",
      "Precision, sample size and design protocol: For independent repeats with standard deviation σ, standard error is σ/sqrt(n).",
      "Supplementary two-factor illustration: Introductory design can distinguish main effects from interaction."
    ],
    "meta": [
      [
        "Numerical",
        "Intermediate",
        5,
        "Identify the uncertainty floor."
      ]
    ],
    "spec": [
      "Precision planning",
      "Common calibration uncertainty",
      0,
      1,
      0.05,
      0.2,
      1,
      100,
      0,
      1.5,
      null,
      "Independent repeat count",
      "Combined standard uncertainty",
      "Synthetic repeat SD=1 and independent common calibration uncertainty; observe the floor."
    ],
    "fnIndex": 10
  },
  {
    "id": "aml2060-daq",
    "blocks": [
      {
        "kind": "text",
        "type": "Concept",
        "value": "A data acquisition system converts physical signals into recorded data using sensing, conditioning, sampling, conversion, timestamps and storage. Analog signals vary continuously in time and amplitude; sampling observes values at discrete times. A sampled record must preserve sample interval, units, scaling, channel identity and calibration. Multiplexed channels may be sampled at different instants; comparing fast signals requires attention to timing skew."
      },
      {
        "kind": "math",
        "value": "x[n]=x(nT_s),\\qquad f_s=1/T_s"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "A 2 kHz sample rate gives spacing 0.5 ms. A timestamp error of 0.1 ms can matter when comparing rapidly varying signals across channels."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For a sinusoid, sampling frequencies f and f+k f_s give identical discrete complex exponentials because exp(i2πkn)=1 for integer n,k. Real cosines also identify positive and negative frequencies. Consequently content above the Nyquist band folds into the observed band. For ideal band-limited reconstruction, sampling rate must exceed twice the highest nonzero frequency; practical systems use an analog anti-alias filter and a transition band. Digital filtering after sampling cannot distinguish components that have already aliased."
      },
      {
        "kind": "math",
        "value": "\\cos(2\\pi(f+k f_s)n/f_s)=\\cos(2\\pi f n/f_s)"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "A 900 Hz sinusoid sampled at 1000 Hz yields the same real cosine samples as 100 Hz (phase conventions matter). A clean-looking 100 Hz sampled record cannot rule out the high-frequency component."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For an ideal N-bit uniform ADC over a full-scale interval V_FS, there are 2^N codes, and the ideal code-bin width is V_FS/2^N. Some specifications express endpoint scaling with 2^N−1; state the converter convention. Ideal rounding error is at most half a bin in the interior when not saturated. If quantization error can reasonably be modeled uniform and independent, its standard uncertainty is Δ/sqrt(12). Flash ADCs compare simultaneously against thresholds; successive approximation performs a binary search; integrating and oversampling designs trade bandwidth and noise performance. Resolution is not absolute accuracy."
      },
      {
        "kind": "math",
        "value": "\\begin{aligned}L&=2^N\\\\\\Delta&=V_{\\mathrm{FS}}/2^N\\\\u_q&=\\Delta/\\sqrt{12}\\quad\\text{(uniform model)}\\end{aligned}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For 12 bits over 0–10 V, Δ=10/4096≈2.441 mV; ideal half-bin bound 1.221 mV and uniform-model u_q≈0.705 mV. Reference drift, gain, offset, nonlinearity and input noise add further errors."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "An acquisition chain may use an analog amplifier, low-pass filter, sample-and-hold and converter. If y=Gx+a before conversion, input-referred code width is Δ_y/|G| when G is nonzero. Increase gain only while the full expected signal fits the range; saturation destroys information. For M channels, sample rate f_s per channel and b bytes per sample, raw throughput is M f_s b, excluding metadata and overhead. A spectrum or digital filter is supplementary; core requirements are accurate sampling, conversion and acquisition. Preserve raw records and calibration metadata so downstream corrections are reproducible."
      },
      {
        "kind": "math",
        "value": "\\Delta_x=\\frac{\\Delta_y}{|G|},\\qquad R_{\\mathrm{data}}=M f_s b"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "Four channels at 1000 samples/s/channel stored as 2 bytes per sample generate 8000 bytes/s, or 480000 bytes per minute before overhead. A file of readings without units, timestamp convention or calibration cannot establish an experimental result."
      },
      {
        "kind": "quiz",
        "value": "{\"question\":\"An ideal 0–5 V, 10-bit ADC digitizes a signal amplified by gain 20. Determine input-referred nominal bin width.\",\"answer\":\"ADC Δ=5/1024=4.8828 mV; input-referred Δ=0.24414 mV, assuming gain 20, no saturation and ideal converter.\"}"
      }
    ],
    "sections": [
      [
        0,
        "Analog chain and sampling"
      ],
      [
        3,
        "Aliasing and bandwidth"
      ],
      [
        6,
        "Quantization and ADC architectures"
      ],
      [
        9,
        "Conditioning, storage and interpretation"
      ]
    ],
    "formulas": [
      {
        "id": "aml2060-daq-f1",
        "name": "Sampling rate",
        "tex": "f_s=1/T_s",
        "variables": "T_s sample interval",
        "units": "Hz",
        "conditions": "uniform sample timing",
        "example": "0.5 ms gives 2 kHz"
      },
      {
        "id": "aml2060-daq-f2",
        "name": "ADC resolution",
        "tex": "\\Delta=V_{\\mathrm{FS}}/2^N",
        "variables": "V_FS full-scale span,N bits",
        "units": "V",
        "conditions": "ideal uniform bins",
        "example": "10 V,12 bits gives 2.441 mV"
      },
      {
        "id": "aml2060-daq-f3",
        "name": "Quantization standard uncertainty",
        "tex": "u_q=\\Delta/\\sqrt{12}",
        "variables": "Δ code width",
        "units": "input/output units as stated",
        "conditions": "uniform independent quantization model",
        "example": "Δ=2.441 mV gives 0.705 mV"
      },
      {
        "id": "aml2060-daq-f4",
        "name": "Raw data rate",
        "tex": "R=Mf_s b",
        "variables": "M channels,f_s per-channel rate,b bytes/sample",
        "units": "bytes/s",
        "conditions": "no overhead",
        "example": "4×1000×2=8000 B/s"
      }
    ],
    "shortNotes": "Analog chain and sampling: A data acquisition system converts physical signals into recorded data using sensing, conditioning, sampling, conversion, timestamps and storage. Aliasing and bandwidth: For a sinusoid, sampling frequencies f and f+k f_s give identical discrete complex exponentials because exp(i2πkn)=1 for integer n,k. Quantization and ADC architectures: For an ideal N-bit uniform ADC over a full-scale interval V_FS, there are 2^N codes, and the ideal code-bin width is V_FS/2^N. Conditioning, storage and interpretation: An acquisition chain may use an analog amplifier, low-pass filter, sample-and-hold and converter.",
    "guide": [
      "Analog chain and sampling: A data acquisition system converts physical signals into recorded data using sensing, conditioning, sampling, conversion, timestamps and storage.",
      "Aliasing and bandwidth: For a sinusoid, sampling frequencies f and f+k f_s give identical discrete complex exponentials because exp(i2πkn)=1 for integer n,k.",
      "Quantization and ADC architectures: For an ideal N-bit uniform ADC over a full-scale interval V_FS, there are 2^N codes, and the ideal code-bin width is V_FS/2^N.",
      "Conditioning, storage and interpretation: An acquisition chain may use an analog amplifier, low-pass filter, sample-and-hold and converter."
    ],
    "meta": [
      [
        "Numerical",
        "Intermediate",
        5,
        "Divide the converter bin width by gain."
      ]
    ],
    "spec": [
      "Ideal ADC staircase",
      "Bit depth",
      2,
      8,
      1,
      3,
      0,
      1,
      0,
      1,
      null,
      "Normalized input",
      "Code / 2ᴺ",
      "Simulated uniform floor quantizer. More bits shrink bins; the top code saturates."
    ],
    "fnIndex": 10
  }
];
const functions = [(x,a)=>Math.hypot(x,a),
(x,a)=>a/Math.sqrt(x),
(x,b)=>[2,4,5,7][x]-(4.5+b*(x-1.5)),
(x,a)=>Math.exp(-x*x/(2*a*a))/(a*Math.sqrt(2*Math.PI)),
(x,z)=>1-Math.exp(-z*x)*(Math.cos(Math.sqrt(1-z*z)*x)+z/Math.sqrt(1-z*z)*Math.sin(Math.sqrt(1-z*z)*x)),
(x,a)=>1/(a*x),
(x,a)=>a*x,
(x,a)=>a*Math.sqrt(x),
(x,a)=>Math.hypot(1/Math.sqrt(x),a),
(x,n)=>Math.min(2**n-1,Math.floor(x*2**n))/(2**n)];
remaining.forEach((r,i)=>{r.spec[r.fnIndex]=functions[i]});
