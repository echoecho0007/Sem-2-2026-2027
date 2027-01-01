import {chapter} from './author.mjs';
export default chapter("statistics",
"Nakra 4e §§23.1–23.5; Holman 7e §§3.6–3.9, 3.14; confidence intervals supplementary",
[
  [
    "data",
    0,
    "Concept",
    "The dataset is a sample, not the entire phenomenon",
    "Before calculating any statistic, distinguish a measurement variable from its realized readings. X is a random variable representing the measurement process under specified conditions; x₁,…,x_n are observed numbers. A population is the conceptual collection or distribution to which the analysis refers. A sample is a finite selection. A parameter such as μ or σ is a property of the population model; an estimator such as the sample mean is a function of the sample; an estimate is the computed value. These distinctions become essential in probability and inference.\n\nA recorded quantity may be continuous (displacement), discrete (number of detected events), categorical (instrument status) or ordinal (ordered categories). Arithmetic averages are meaningful only when the measurement scale supports numerical differences. Time-ordered readings must retain their order: a histogram of a drifting signal can look broad and symmetric while concealing nonstationarity. Independent repeat observations require a sampling design, not just distinct rows in a file.\n\nConsider synthetic readings of a length, in mm: 9.96, 10.02, 9.99, 10.01, 10.02. The arithmetic mean is 10.00. The middle of the sorted list is 10.01, and the most frequent recorded code is 10.02. These summarize different properties. The mode depends on display quantization and, for continuous observations, on the density estimate or histogram binning. Do not interpret the modal displayed code as the exact physical value.\n\nIf the model is X_i=θ+e_i with independent, centered errors of equal variance, the mean is an unbiased estimator of θ. This does not imply θ equals the true physical input in the presence of uncorrected calibration bias. A best estimate is conditional on the measurement model and available information. For a known skewed distribution, mean and median may answer different engineering questions. A robust center reduces sensitivity to extreme values but cannot automatically correct systematic error."
  ],
  [
    "optimal-center",
    0,
    "Proof",
    "Why the mean minimizes squared error and median minimizes absolute error",
    "For arbitrary center a, expand x_i−a=(x_i−x̄)+(x̄−a). Squaring and summing produces a cross term 2(x̄−a)Σ(x_i−x̄), which vanishes by definition of the mean.\n\n$$\n\\sum_i(x_i-a)^2=\\sum_i(x_i-\\bar x)^2+n(a-\\bar x)^2.\n$$\n\nBecause the second term is nonnegative and vanishes only at a=x̄, the mean is the unique least-squares center for n>0. Differentiating the objective gives the same answer, but the completed-square identity also proves global optimality.\n\nFor absolute deviations, sort x_(1)≤…≤x_(n). Between consecutive observed values, the derivative of Σ|x_i−a| equals the number of values below a minus the number above a. To the left of the central values this slope is negative; to the right it is positive. Hence the minimizers are the median for odd n and the entire interval between the two middle observations for even n. At an observation the derivative may not exist, but the piecewise-linear slope argument remains valid.\n\nFor data 1,2,3,4,50, mean=12 and median=3. Replacing 50 by 500 changes the mean to 102 but leaves the median unchanged. This illustrates the mean's sensitivity to extreme magnitudes. It does not prove that 50 is wrong: an outlying reading might be a valid event. Examine the measurement process and preserve raw values. The center chosen should reflect the objective (expected value, typical rank, least-squares model) rather than a desired answer.\n\nSupplementary: if measurements estimate the same θ with known independent variances u_i², a weighted estimator Σw_i x_i with Σw_i=1 is unbiased. Minimize Σw_i²u_i² with a Lagrange multiplier: 2w_i u_i²=λ, so w_i∝1/u_i². This result requires known variances and absence of uncorrected common bias. It is useful background for weighted fitting, not a replacement for the prescribed unweighted statistics."
  ],
  [
    "variance",
    1,
    "Derivation",
    "Population variance, sample variance and degrees of freedom",
    "Variance measures the mean squared deviation from a center. Population variance is E[(X−μ)²]. Expand the square and use E[X]=μ to get E[X²]−μ². For a complete finite population of N equally weighted values, variance is Σ(x_i−μ)²/N. When the population mean is unknown and estimated from a random sample, the usual sample variance uses n−1.\n\nTo derive the denominator rather than memorize it, write X_i−μ=(X_i−X̄)+(X̄−μ). The cross term vanishes as before, so\n\n$$\n\\sum_i(X_i-\\bar X)^2=\\sum_i(X_i-\\mu)^2-n(\\bar X-\\mu)^2.\n$$\n\nFor iid observations with mean μ and variance σ², E[Σ(X_i−μ)²]=nσ². Because Var(X̄)=σ²/n, E[n(X̄−μ)²]=σ². Thus\n\n$$\nE\\!\\left[\\frac{\\sum_i(X_i-\\bar X)^2}{n-1}\\right]=\\sigma^2.\n$$\n\nThe sample variance is unbiased, but its square root is not generally an unbiased estimator of σ. The centered residual vector has constraint Σ(x_i−x̄)=0, leaving n−1 independent directions. This geometric reasoning explains the degrees of freedom; the expectation proof establishes the correction under the iid model.\n\nFor readings 2,3,4,5,6, mean=4, centered squares 4,1,0,1,4. Sample variance=10/4=2.5 and SD=1.5811; finite-population variance for exactly these five values is 2. Do not choose n or n−1 based on which yields a preferred number. The distinction is between the quantity being described and the inference being made.\n\nRange is max−min, here 4. It is easily interpreted but uses only two observations and tends to increase with sample size even if the underlying distribution is unchanged. Variance and SD use all observations but respond strongly to extremes. The coefficient of variation s/|x̄| is dimensionless for a nonzero mean on a meaningful ratio scale; for arbitrary temperature offsets or means near zero it can be misleading."
  ],
  [
    "sample-mean",
    2,
    "Derivation",
    "Standard error is not the scatter of individual readings",
    "The arithmetic mean is a linear combination, so\n\n$$\n\\operatorname{Var}(\\bar X)=\\frac1{n^2}\\left(\\sum_i\\operatorname{Var}(X_i)+2\\sum_{i<j}\\operatorname{Cov}(X_i,X_j)\\right).\n$$\n\nIf independent and identically distributed, this reduces to σ²/n. Estimate the standard deviation of the mean by s/√n. Individual future readings still have scatter approximately σ; averaging reduces the uncertainty of the estimated center, not the inherent repeat variation of a single reading.\n\nFor n=16 readings with mean 50.2 mm and s=.8 mm, estimated standard error is .2 mm. A future single reading has expected repeatability scatter about .8 mm under the same process. Reporting 50.2±.2 mm for every future single reading would misuse the standard error.\n\nA shared error C with variance u_c² and independent deviations R_i with variance σ² gives X_i=θ+C+R_i. Then mean variance is u_c²+σ²/n. The covariance between different observations is u_c². A more general equal pairwise correlation r yields\n\n$$\n\\operatorname{Var}(\\bar X)=\\frac{\\sigma^2}{n}[1+(n-1)r].\n$$\n\nThis holds for an admissible covariance matrix; r cannot be arbitrarily negative for large n (positive semidefiniteness requires r≥−1/(n−1)). Positive correlation leaves a floor σ²r as n increases. For n=25 and r=.2, the mean SD is σ√(5.8/25)≈.4817σ instead of .2σ. Rapidly sampled correlated sensor readings are therefore not equivalent to 25 independent experiments.\n\nIn practice, inspect timestamps and trends before treating repeats as iid. Plot acquisition order, group observations by meaningful conditions, and distinguish repetitions of the instrument from independent repetitions of the experimental unit. Chapter 10 builds this into the experimental design."
  ],
  [
    "histograms",
    3,
    "Concept",
    "Histograms represent probability by area, not always height",
    "A frequency table partitions the numerical axis into disjoint intervals. A convention such as left-closed, right-open intervals (with final endpoint included) prevents double counting. Frequency n_j counts observations in interval j. Relative frequency n_j/n is a fraction. For unequal bin widths Δ_j, a density histogram uses height n_j/(nΔ_j), so the area is exactly the relative frequency.\n\n$$\n\\sum_j\\frac{n_j}{n\\Delta_j}\\Delta_j=\\sum_j\\frac{n_j}{n}=1.\n$$\n\nExample: 20 readings yield counts 4,10,6 in intervals [0,1),[1,3),[3,6]. Density heights are .20,.25,.10 per unit, whereas relative frequencies are .20,.50,.30. The last bin has three times the width of the first; its lower height does not mean smaller count than the first. Plot density with a labeled vertical axis and use contiguous rectangles over intervals. A bar chart of discrete counts uses distinct categories and heights, not continuous density areas.\n\nA histogram changes if bin boundaries shift or widths change; a tiny sample may yield a misleading visual shape. Use a reasonable range of bin widths and report the sample count. A frequency histogram of residuals can help assess a random-error model, but a time-order plot may reveal drift that the histogram hides. Neither replaces calibration evidence.\n\nFor grouped data without raw values, approximate the mean by Σ n_j m_j/n with midpoint m_j. This is exact only when each within-bin mean equals its midpoint (or errors cancel). Similarly a variance calculated from midpoints discards within-bin spread. Preserve original readings when possible.\n\nThe accompanying discrete frequency explorer varies the number of high observations while holding total count fixed. The key idea is the relation between frequencies, center and spread. Compare a histogram-like display with the ordered record: the same frequencies can correspond to a random sequence or a strong drift. Statistical summaries do not encode every feature of the process."
  ],
  [
    "inference",
    3,
    "Concept",
    "A confidence interval is not a tolerance band",
    "Supplementary to the explicitly listed descriptive statistics: under independent Gaussian observations with known σ, (X̄−μ)/(σ/√n) is standard normal. For a two-sided central probability 1−α, choose z with P(−z≤Z≤z)=1−α. Rearrange the inequalities to obtain the random interval X̄±zσ/√n, which covers the fixed μ with that probability over repeated samples.\n\nIf σ is unknown, the standardized quantity using s instead of σ has Student's t distribution with n−1 degrees of freedom under iid normal observations. Its derivation uses the independence of normal sample mean and sample variance and the chi-square distribution of the scaled sample variance. These assumptions matter; the expression is not automatically appropriate for strongly correlated readings or an uncorrected bias.\n\n$$\n\\bar x\\pm t_{1-\\alpha/2,n-1}\\frac{s}{\\sqrt n}.\n$$\n\nFor n=9, x̄=20.0, s=.6, t_{.975,8}≈2.306, the illustrative 95% confidence interval is 20.0±.4612, assuming the stated normal model. A prediction interval for a new reading is wider; a manufacturing tolerance interval is a different concept again. This confidence interval quantifies sampling variation of the estimated mean, not the total measurement uncertainty including all calibration sources.\n\nCheckpoint: if a confidence interval is narrower after taking more readings, does that prove the instrument is more accurate? No. It can become very narrow around a biased mean. The statistical model and independent calibration evidence are distinct. Confidence intervals and Student t are enrichment pending lecturer confirmation; focus first on the prescribed mean, dispersion and standard deviation of the sample mean.",
    "Supplementary — confidence inference"
  ]
],
[
  [
    "population",
    "Finite-population variance",
    "\\sigma^2=\\frac1N\\sum_i(x_i-\\mu)^2",
    "N all equally weighted population values; μ population mean",
    "input units squared",
    "describes full finite population",
    "2,4,6 gives 8/3"
  ],
  [
    "density-bin",
    "Normalized histogram height",
    "h_j=\\frac{n_j}{n\\Delta_j}",
    "n_j bin count; n total; Δ_j bin width",
    "inverse input units",
    "nonoverlapping bins of positive width",
    "4 of 10 in width 2 gives .2"
  ],
  [
    "correlated-mean",
    "Equal-correlation sample mean variance",
    "\\operatorname{Var}(\\bar X)=\\sigma^2[1+(n-1)r]/n",
    "σ common SD; r pairwise correlation",
    "input units squared",
    "valid equal-correlation covariance model",
    "n=25,r=.2 gives .232σ²"
  ],
  [
    "weighted-mean",
    "Inverse-variance weighted mean",
    "\\hat\\theta=\\frac{\\sum_i x_i/u_i^2}{\\sum_i 1/u_i^2}",
    "x_i unbiased estimates; u_i positive known SD",
    "input units",
    "independent estimates of same parameter; enrichment",
    "2±1,4±2 gives 2.4"
  ],
  [
    "confidence",
    "Student t mean interval",
    "\\bar x\\pm t_{1-\\alpha/2,n-1}s/\\sqrt n",
    "t quantile, s sample SD, n count",
    "input units",
    "iid normal, unknown variance; supplementary",
    "n=9,s=.6,t=2.306 half-width .4612"
  ]
],
[
  [
    "median",
    "Proof",
    "Advanced",
    6,
    "Prove that every point between the middle two observations minimizes sum of absolute deviations for even sample size.",
    "Use slopes of the piecewise-linear objective.",
    "For sorted observations x₍₁₎ ≤ ⋯ ≤ x₍ₙ₎, set F(a)=Σ|a−xᵢ|. If L,G,E count observations strictly below, strictly above and equal to a, the subgradient interval is [L−G−E,L−G+E]. Convexity implies a minimizes F exactly when zero lies in this interval, i.e. L≤n/2 and G≤n/2. For odd n this is the middle observation; for even n it is the closed interval between the middle two. Repeated observations and endpoints are included."
  ],
  [
    "variance",
    "Derivation",
    "Advanced",
    8,
    "Derive E[s²]=σ² for iid samples without assuming Gaussianity.",
    "Expand around μ and use Var(X̄)=σ²/n.",
    "Sum of squared centered residuals equals sum around μ minus n(X̄−μ)². Expectations nσ²−σ²=(n−1)σ²; division by n−1 gives σ². Finite second moment and independence suffice."
  ],
  [
    "stats",
    "Numerical",
    "Intermediate",
    6,
    "Readings 8,9,9,10,14. Compute mean, median, mode, range, sample SD.",
    "Sort and compute centered squares.",
    "Mean 10, median 9, mode 9, range 6; deviations −2,−1,−1,0,4, squares sum 22. Sample variance 5.5, SD 2.345."
  ],
  [
    "hist",
    "Experimental interpretation",
    "Intermediate",
    5,
    "Counts 12,18,10 in bins of widths 1,3,2. Compute density heights and check normalization.",
    "Divide each count by 40 times bin width.",
    "Heights .3,.15,.125. Areas .3,.45,.25 sum to 1. Largest count is second bin but highest density is first."
  ],
  [
    "mean",
    "Numerical",
    "Advanced",
    6,
    "64 readings each have σ=2 and pairwise correlation .1. Find SD of mean and compare independence.",
    "Use the covariance sum.",
    "Var=4(1+63×.1)/64=.45625; SD=.67546. Independent SD=.25. Correlation changes effective information."
  ],
  [
    "bias",
    "Conceptual",
    "Intermediate",
    5,
    "A mean of 1000 identical displayed readings has sample SD zero. Can you claim zero uncertainty?",
    "Think about quantization, bias and reference.",
    "No. At observed resolution repeat scatter is zero, but calibration, common offset, quantization and environmental sources may be nonzero."
  ],
  [
    "weighted",
    "Numerical",
    "Advanced",
    6,
    "Supplementary: independent estimates 10±1 and 14±2 standard units. Compute weighted estimate and SD.",
    "Use normalized inverse variance weights.",
    "Weights .8,.2; estimate 10.8. Variance=.8²×1+.2²×4=.8, SD=.8944, assuming known independent variances."
  ],
  [
    "grouped",
    "Experimental interpretation",
    "Intermediate",
    5,
    "Only grouped counts 2 in [0,2), 3 in [2,6) are available. Estimate mean by midpoints; explain limitation.",
    "Use weighted midpoint values.",
    "Approximate mean=(2×1+3×4)/5=2.8. Raw values are unknown within bins, so exact mean and spread cannot be recovered."
  ],
  [
    "t",
    "Numerical",
    "Advanced",
    5,
    "Supplementary: n=16, mean=4.5, s=.8; t_.975,15=2.131. Compute the 95% interval under the iid normal model.",
    "Half-width=t s/√n.",
    "Half-width .4262, interval [4.0738,4.9262]. This is a confidence interval for the population mean, not for a future single reading."
  ]
],
[[0,"Mean under an extreme observation","Fourth ordinary observation",3,5,.5,4,5,50,0,14,(x,a)=>(1+2+3+a+x)/5,"Fifth observation","Arithmetic mean","Change the fourth reading and compare mean sensitivity to a large fifth observation. With these ranges the median stays at 3 while the mean grows linearly."],
[2,"Mean SD with equal correlation","Correlation coefficient",0,0.8,0.05,0.2,1,100,0,1,(n,r)=>Math.sqrt((1+(n-1)*r)/n),"Sample size n","SD of mean / σ","Compare independence with correlated readings. Observe a nonzero limiting floor for positive correlation."],
[3,"Two-category relative frequency","Count at category 1",0,20,1,8,0,1,0,1,(x,a)=>x===0?(20-a)/20:a/20,"Category","Relative frequency","Total count 20. Slide to redistribute observations. Relative frequencies remain nonnegative and sum to 1.","bars"]],
[
  "Identify sample, population, parameter and estimator.",
  "Mean minimizes squared loss; median minimizes absolute loss.",
  "Use n−1 for unbiased iid sample variance and n for a complete finite population.",
  "Standard error is s/√n only under appropriate independence.",
  "Histogram area, not height alone, represents relative frequency.",
  "Confidence intervals are supplementary and do not remove calibration bias."
]);
