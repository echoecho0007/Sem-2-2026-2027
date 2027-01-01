import {chapter} from './author.mjs';
export default chapter("probability",
"Holman 7e §§3.7–3.10; Nakra 4e §§24.1–24.4, 24.8–24.9; Student t supplementary",
[
  [
    "probability",
    0,
    "Concept",
    "Probability is a model for variation, not a statement about certainty",
    "Let an experiment under fixed conditions be repeated. The sample space is the set of possible outcomes; events are subsets. A random variable maps outcomes to numbers. A discrete variable has a probability mass function p(k)≥0 with Σp(k)=1. A continuous variable has density f(x)≥0 with ∫f(x)dx=1. Probability of an interval is its area, not the height of the density. A density can exceed one if its units are inverse input units and its support is narrow.\n\nThe cumulative distribution F(x)=P(X≤x) is nondecreasing and lies between zero and one. For a continuous density F'(x)=f(x) where differentiable. For any a<b, P(a<X≤b)=F(b)−F(a). A continuous model assigns probability zero to each exact value even when its density is large; a real quantized readout may instead have discrete masses.\n\nExpectation is the probability-weighted average. For g(X), integrate g(x)f(x) or sum g(k)p(k). Variance is E[(X−μ)²]=E[X²]−μ². Linearity of expectation does not require independence; variance of a sum requires covariance. Independence of events means P(A∩B)=P(A)P(B); for random variables it means the joint distribution factors. Disjoint events of positive probability are not independent: knowing one occurs rules out the other.\n\nModel an indication X=θ+b+E. A centered error distribution E has zero mean, but θ+b may differ from the intended measurand. Probability models describe repeated variation and uncertain quantities under assumptions; they cannot diagnose a systematic bias without reference evidence. This is the statistical counterpart of Chapters 1 and 2."
  ],
  [
    "binomial",
    1,
    "Derivation",
    "Binomial law from independent Bernoulli trials",
    "Suppose n trials, each with probability p of a specified outcome, independently and under fixed conditions. Let I_i=1 if the outcome occurs, 0 otherwise. The count K=ΣI_i. A particular sequence with k successes and n−k failures has probability p^k(1−p)^{n−k}. There are C(n,k) distinct choices of success positions. These sequences are disjoint, so their probabilities add:\n\n$$\nP(K=k)=\\binom nk p^k(1-p)^{n-k},\\quad k=0,\\ldots,n.\n$$\n\nThe binomial theorem gives ΣP=(p+1−p)^n=1. For each indicator E[I_i]=p, E[I_i²]=p, Var(I_i)=p−p². Linearity and independence give E[K]=np and Var(K)=np(1−p). The variance vanishes for p=0 or p=1, when the count is deterministic. For fixed n, spread is largest at p=.5. Symmetry follows by replacing p with 1−p and k with n−k.\n\nSynthetic example: a measurement-quality process has probability .1 that an independently selected reading exceeds a prespecified limit. For n=5, P(no exceedance)=.9⁵=.59049. P(exactly one)=5(.1)(.9⁴)=.32805. P(at least two)=1−.59049−.32805=.08146. Do not confuse the event probability per trial with the expected count np=.5. This binomial example is not an assertion about real laboratory rejection rates.\n\nA binomial model fails if trial probabilities differ or successive outcomes are dependent, for example when an instrument drifts and clusters exceedances. If p_i differ but trials remain independent, the mean is Σp_i and variance Σp_i(1−p_i), but the count need not have a binomial mass. An observed sample fraction k/n estimates p; it is not the known population probability unless additional information establishes it."
  ],
  [
    "poisson",
    1,
    "Derivation",
    "Poisson distribution as a rare-event limit",
    "Consider the binomial law with p=λ/n and fixed k as n grows. Rewrite\n\n$$\n\\binom nk(\\lambda/n)^k(1-\\lambda/n)^{n-k}\n=\\frac{\\lambda^k}{k!}\\left[\\prod_{j=0}^{k-1}(1-j/n)\\right](1-\\lambda/n)^n(1-\\lambda/n)^{-k}.\n$$\n\nEach finite product factor tends to one, the central factor tends to e^{-λ}, and the last tends to one. Hence\n\n$$\nP(N=k)=e^{-\\lambda}\\lambda^k/k!,\\quad k=0,1,2,\\ldots.\n$$\n\nThe exponential series proves normalization. For λ>0, derive the mean by shifting the summation index: Σ_{k≥1} k e^{-λ} λ^k/k! = λe^{-λ}Σ_{j≥0} λ^j/j!=λ. Likewise E[N(N−1)]=λ², so E[N²]=λ²+λ and variance equals λ. At λ=0 the distribution is concentrated at zero.\n\nAn ideal homogeneous Poisson counting process has independent increments and constant event rate r. Counts over interval t have mean λ=rt. In a synthetic optical counting example with rate 2 events/s over 3 s, λ=6; P(no events)=e^{-6}≈.002479. The standard deviation of counts is √6; the rate estimate N/t has variance λ/t²=r/t, so longer observation reduces relative count noise if the model holds.\n\nPoisson variance equaling mean is a diagnostic of the model, not proof of it. Varying rates, burst events or detector dead time can change variance. The probability explorer lets you adjust λ and observe the peak shift and distribution broaden. For large λ the standardized distribution is approximately normal, but discrete probabilities require care; a continuity correction is useful as supplementary approximation."
  ],
  [
    "gaussian",
    2,
    "Derivation",
    "Normal density: normalization, moments and standardized areas",
    "The Gaussian density with mean μ and positive standard deviation σ is\n\n$$\nf(x)=\\frac1{\\sigma\\sqrt{2\\pi}}\\exp[-(x-\\mu)^2/(2\\sigma^2)].\n$$\n\nWhy √(2π)? Let I=∫_{−∞}^∞ exp(−z²/2)dz. Its square is the integral of exp[−(x²+y²)/2] over the plane. Convert to polar coordinates with Jacobian r; the angular integral is 2π, and ∫₀^∞ r e^{−r²/2}dr=1 by substitution u=r²/2. Thus I²=2π and I=√(2π). Substitution z=(x−μ)/σ normalizes the general density.\n\nSymmetry gives E[Z]=0. To derive E[Z²], use φ'(z)=−zφ(z). Then ∫z²φ dz=−∫zφ' dz=−[zφ]_{−∞}^∞+∫φ dz=1. The boundary term vanishes because exponential decay dominates powers. Similarly E[Z⁴]=−∫z³φ' dz=3∫z²φ dz=3. Therefore X=μ+σZ has mean μ and variance σ². These identities also justify the nonlinear uncertainty example in Chapter 2.\n\nStandardization gives\n\n$$\nP(a<X<b)=\\Phi((b-\\mu)/\\sigma)-\\Phi((a-\\mu)/\\sigma).\n$$\n\nThe standard normal cumulative function Φ is an integral without an elementary antiderivative. Tables and numerical algorithms evaluate it. Common central probabilities: ±σ about .6827, ±2σ about .9545, ±3σ about .9973. These numbers refer to the assumed Gaussian population, not a guaranteed interval for every sample.\n\nExample: synthetic sensor indication errors have μ=.1 mm, σ=.2 mm. The chance of an error within [−.2,.2] is Φ(.5)−Φ(−1.5)=.69146−.06681=.62465. Centering the interval around zero instead of μ matters. If a correction exactly removed the .1 mm mean without introducing additional uncertainty, the corresponding probability would be Φ(1)−Φ(−1)=.68269. Actual calibration corrections are uncertain, as discussed in Chapter 2.\n\nA Gaussian model is often plausible for many small additive disturbances. The central limit theorem describes the standardized mean of iid finite-variance observations approaching a normal distribution, not every underlying reading automatically becoming Gaussian. Strong skew, mixtures, heavy tails, clipping or drift may invalidate a normal assumption."
  ],
  [
    "chi-square",
    3,
    "Derivation",
    "Goodness of fit: compare observed and predicted frequency classes",
    "Suppose a proposed distribution assigns probabilities p₁,…,p_k to mutually exclusive exhaustive bins. For n observations, expected counts are E_i=np_i. Observed counts O_i satisfy ΣO_i=ΣE_i=n. Pearson's statistic is\n\n$$\n\\chi^2=\\sum_{i=1}^k\\frac{(O_i-E_i)^2}{E_i}.\n$$\n\nSquaring prevents signs cancelling; dividing by E_i accounts for the typical size of count fluctuation. For a multinomial model with known probabilities, the normalized residual vector has one constraint because total count is fixed. Under appropriate large-sample conditions, its squared length approaches a chi-square distribution with k−1 degrees of freedom. If q independent parameters are estimated from the same grouped data in a suitable way, subtract q additional degrees of freedom (ν=k−1−q). Estimation method and regularity conditions matter; do not mechanically subtract parameters that were independently fixed in advance.\n\nConstruct bins before inspecting deviations when possible. They must cover the full model support, including tail bins. Small expected counts make the asymptotic approximation unreliable; a common practical rule is to combine adjacent sparse categories where appropriate, often targeting expected counts around five or more. Preserve the original data and justify combining. Do not merge only categories that disagree to reduce the test statistic.\n\nA worked example: four equal-probability categories, n=100, observed 18,22,30,30. Expected=25 each. Contributions are 49/25,9/25,25/25,25/25, total 4.32. With ν=3 and 5% upper critical value 7.815, do not reject. This means the data do not provide sufficient evidence against the model at that level; it does not establish that the model is true.\n\nFor a Gaussian goodness-of-fit problem, calculate expected counts using differences of Φ at bin boundaries after standardization. For example, if μ and σ are known, bins (−∞,μ−σ], (μ−σ,μ], (μ,μ+σ], (μ+σ,∞) have probabilities .158655,.341345,.341345,.158655. For n=200, expected counts 31.731,68.269,68.269,31.731. Observed 24,74,72,30 give contributions about 1.884,.481,.204,.094=2.663, ν=3. If μ and σ were estimated by a suitable grouped fit from these data, ν would instead be one and the expected counts could differ. Use the premise of the question.\n\nThe p-value is the probability under the null model of a statistic at least as extreme as observed. It is not P(null is true) or the probability that observations were generated by chance. The test may have limited power for small samples. Combine graphical inspection, measurement knowledge and inferential evidence rather than declaring every non-rejected model correct."
  ],
  [
    "selection",
    3,
    "Exam tip",
    "Which distribution is appropriate?",
    "Ask first what random variable is being modeled. A fixed count of independent yes/no trials with common success probability suggests binomial. Counts over a time or spatial interval under constant independent event-rate assumptions suggest Poisson. Continuous additive errors or averages under suitable conditions suggest Gaussian. A chi-square goodness-of-fit statistic is a different random variable: it measures discrepancy between observed and expected counts.\n\nDistinguish sample statistics from probability parameters: the observed count is random, the assumed p or λ is fixed in the model, and an estimate is calculated from observations. When comparing binomial and Poisson for rare outcomes, verify n is large and p small with np comparable. For a normal approximation to binomial, both np and n(1−p) should be reasonably large; a continuity correction maps integer counts to half-integer boundaries. These are approximations, not universally exact identities.\n\nA useful exam approach is to state model assumptions, identify the event in notation, calculate the correct sum or area, and interpret the answer. For at least one event use the complement; for an interval use CDF difference; for goodness of fit calculate all expected categories and degrees of freedom. The most common mistakes are treating density as probability, omitting tail bins, using n rather than ν in a chi-square critical-value lookup, and interpreting non-rejection as proof of correctness."
  ]
],
[
  [
    "binom-moments",
    "Binomial mean and variance",
    "E[K]=np,\\quad\\operatorname{Var}(K)=np(1-p)",
    "n independent trials; p common success probability",
    "count; count squared",
    "binomial model",
    "n=10,p=.2 gives mean 2, variance 1.6"
  ],
  [
    "pois-moments",
    "Poisson mean and variance",
    "E[N]=\\operatorname{Var}(N)=\\lambda",
    "λ expected count",
    "count; count squared",
    "Poisson model",
    "λ=4 gives SD 2"
  ],
  [
    "cdf",
    "Interval probability",
    "P(a<X\\le b)=F(b)-F(a)",
    "F cumulative distribution",
    "dimensionless",
    "a≤b; correct endpoint convention",
    "F(b)=.8,F(a)=.2 gives .6"
  ],
  [
    "z",
    "Normal standardization",
    "Z=(X-\\mu)/\\sigma",
    "μ mean; σ positive SD",
    "dimensionless",
    "σ>0; standard normal if X normal",
    "X=12, μ=10,σ=2 gives z=1"
  ],
  [
    "df",
    "Chi-square degrees of freedom",
    "\\nu=k-1-q",
    "k exhaustive classes; q fitted independent parameters",
    "count",
    "appropriate asymptotic grouped goodness-of-fit setting",
    "k=6,q=2 gives ν=3"
  ],
  [
    "expected",
    "Expected class count",
    "E_i=n[F(b_i)-F(a_i)]",
    "n sample count; F model CDF; bin endpoints",
    "count",
    "disjoint exhaustive classes, stated distribution",
    "n=100,p=.2 gives 20"
  ],
  [
    "count-rate",
    "Poisson rate-estimator variance",
    "\\operatorname{Var}(N/t)=r/t",
    "r constant event rate; t observation duration",
    "rate squared",
    "homogeneous Poisson count; t>0",
    "r=2,t=8 gives .25 (1/s)²"
  ]
],
[
  [
    "binom",
    "Numerical",
    "Intermediate",
    5,
    "For 8 independent trials with p=.2, find P(K≥2) and mean/variance.",
    "Use 1−P(0)−P(1).",
    "P0=.8⁸=.167772, P1=8(.2).8⁷=.335544; P≥2=.496684. Mean=1.6, variance=1.28."
  ],
  [
    "binom-proof",
    "Derivation",
    "Advanced",
    7,
    "Derive binomial mean and variance using indicators, not differentiation of the generating function.",
    "Write K as sum of independent Bernoulli variables.",
    "E[I]=p and I²=I so Var(I)=p(1−p). Sum means by linearity and variances by independence, yielding np and np(1−p)."
  ],
  [
    "poisson",
    "Proof",
    "Advanced",
    8,
    "Obtain the Poisson probability mass by taking the rare-event binomial limit with np=λ.",
    "Factor C(n,k)(λ/n)^k.",
    "For fixed k the product ∏(1−j/n)→1, (1−λ/n)^n→e⁻λ, (1−λ/n)^−k→1. Remaining λ^k/k! gives the mass. Sum equals 1 by exponential series."
  ],
  [
    "poisson-count",
    "Numerical",
    "Intermediate",
    5,
    "A synthetic constant-rate process has 3 counts/s. Over 2 s find P(N=2) and count SD.",
    "λ=rt.",
    "λ=6. P2=e⁻⁶36/2≈.04462. SD=√6≈2.449 counts."
  ],
  [
    "gaussian",
    "Numerical",
    "Intermediate",
    6,
    "X~N(10,2²), find P(8<X<13), using Φ(1.5)=.93319 and Φ(−1)=.15866.",
    "Standardize endpoints.",
    "z endpoints −1,1.5. Probability .77453."
  ],
  [
    "moments",
    "Proof",
    "Advanced",
    8,
    "Using φ' = −zφ, prove E[Z²]=1 and E[Z⁴]=3 for standard normal.",
    "Integrate by parts; boundary terms vanish.",
    "E[Z²]=−∫zφ'=−[zφ]+∫φ=1. E[Z⁴]=−∫z³φ'=−[z³φ]+3∫z²φ=3."
  ],
  [
    "chi",
    "Numerical",
    "Advanced",
    8,
    "Six categories have expected counts 20 each and observed 15,25,20,18,22,20. Compute statistic, ν and decision at 5% (critical 11.07 for ν=5).",
    "Sum squared deviations divided by 20.",
    "χ²=(25+25+0+4+4+0)/20=2.9. Known category probabilities imply ν=5; 2.9<11.07, do not reject."
  ],
  [
    "fitted",
    "Conceptual",
    "Advanced",
    5,
    "A Gaussian distribution is fitted to grouped observations with 7 suitable bins, estimating mean and SD. What is typical ν and what extra condition is required?",
    "Subtract two fitted parameters and one total constraint.",
    "ν=7−1−2=4 under standard grouped-fitting regularity conditions. Expected counts must be adequate and bins exhaustive; exact df treatment depends on estimation method."
  ],
  [
    "interpretation",
    "Experimental interpretation",
    "Intermediate",
    5,
    "Observed count variance is much larger than sample mean. What might cause it? Does it conclusively disprove Poisson?",
    "Consider sampling variability and varying rate.",
    "Overdispersion may indicate dependence, rate changes or mixtures, but finite samples fluctuate. Investigate process and use justified inference rather than declaring from one pair of estimates."
  ],
  [
    "density",
    "Conceptual",
    "Foundation",
    4,
    "A uniform continuous error on [−.1,.1] has density 5. Is that invalid?",
    "Integrate density over its support.",
    "No; total area 5×.2=1. Density units are inverse error units; point probability is zero in a continuous model."
  ]
],
[[1,"Binomial count distribution","Success probability p",0.05,0.95,0.05,0.3,0,10,0,0.65,(k,p)=>{let c=1;for(let i=1;i<=k;i++)c*=((10-i+1)/i);return c*p**k*(1-p)**(10-k)},"Success count k","Probability","Ten independent trials. Change p; mean moves to 10p and spread is greatest near .5. Discrete bar masses sum to one.","bars"],
[1,"Poisson rare-event counts","Expected count λ",0.5,10,0.5,4,0,24,0,0.7,(k,a)=>{let p=Math.exp(-a);for(let j=1;j<=k;j++)p*=a/j;return p},"Count k","Probability","Increase λ to observe peak shift and spread √λ. Plot shows k≤24; omitted tail is not renormalized.","bars"],
[2,"Gaussian density and standardization","Standard deviation σ",0.5,2,0.1,1,-6,6,0,0.85,(x,a)=>Math.exp(-x*x/(2*a*a))/(a*Math.sqrt(2*Math.PI)),"Centered error","Density","Mean held at zero; change σ. Wider density has lower peak but the full integral remains one."],
[3,"Chi-square contribution versus discrepancy","Expected count E",10,30,1,20,-10,10,0,20,(d,a)=>d*d/a,"Observed minus expected","Single χ² contribution","Change expected count for the same discrepancy. Squaring gives symmetry; lower E gives a larger contribution. Observed counts O=E+d must be nonnegative integers; use integer discrepancies for actual frequency counts. A complete test requires exhaustive classes, positive expected counts and degrees of freedom equal to class count minus one minus the number of fitted parameters, under standard assumptions."]],
[
  "Choose a distribution by the process, not just the shape of data.",
  "Derive binomial/Poisson moments and normal density properties.",
  "Standardize Gaussian intervals using CDF differences.",
  "Chi-square compares exhaustive observed/expected frequency classes; check expected counts and degrees of freedom.",
  "Non-rejection is not proof, and random error distributions do not remove bias."
]);
