import {chapter} from './author.mjs';
export default chapter("errors",
"Holman 7e §§3.2–3.5, 3.18; Nakra 4e Ch. 2 (supplied reading map)",
[
  [
    "model",
    0,
    "Concept",
    "From a reading to a defensible result",
    "Start with a distinction: the unknown physical quantity X, the reference value x_ref assigned by a calibration procedure, the raw indication x_i, and the corrected estimate x̂ are not interchangeable. The observed indication error is x_i−x_ref. It is signed and can be investigated when a reference exists. Uncertainty is a nonnegative characterization of the dispersion of values that could reasonably be attributed to the measurand under the adopted model. You can estimate uncertainty without knowing the exact true value. A correction is an estimate of a systematic effect with reversed sign, not a guarantee that error has disappeared.\n\nImagine a balance whose zero has drifted by +0.20 g. Repeated weighing produces 10.21, 10.19, 10.20 g. Their mean is 10.20 g. Subtracting a separately established offset of 0.20 g yields 10.00 g, but the zero reference and the offset estimate are uncertain. Repetition reduces random fluctuation; it does not independently identify a common zero error.\n\nWrite a simple observation model:\n\n$$\nx_i=X+b+e_i,\\qquad E[e_i]=0,\\qquad \\bar x=X+b+\\bar e.\n$$\n\nThe expectation of the mean is X+b, not X. If the e_i are independent with variance σ², the variance of the mean is σ²/n. If a fixed bias is left uncorrected, the mean-square error about X is b²+σ²/n. The second term tends to zero as n grows; the first remains. This is why increasing the number of observations is not a substitute for calibrating the instrument.\n\nGross mistakes (wrong sensor connection, units, transcription, a mistaken reading) are investigated and documented; they are not simply assigned a Gaussian error model. Systematic influences include zero and scale drift, reference error, loading and temperature sensitivity. Random effects include reading fluctuation and stochastic disturbances. Classification depends on the model and experimental conditions; an environmental drift can appear random if the conditions vary randomly between runs. Do not delete an inconvenient reading merely because it makes the mean or standard deviation less attractive.\n\nThe historical terminology of fixed versus random error in experimental-methods texts is useful, but modern uncertainty evaluation can treat imperfect knowledge of a systematic correction probabilistically. Do not confuse a realized systematic error with the standard uncertainty of its estimated correction."
  ],
  [
    "specifications",
    0,
    "Worked example",
    "Read the instrument specification before doing arithmetic",
    "A 0–250 kPa pressure indicator has a stated permissible deviation of ±0.4% of full scale plus 0.2 kPa. Assuming the maker defines full scale as 250 kPa, the bound is 1.2 kPa, independent of the current reading. At 20 kPa it is 6% of reading; at 200 kPa it is 0.6%. The absolute bound is the same. A specification of ±0.4% of reading plus 0.2 kPa instead gives 0.28 and 1.0 kPa at these inputs. The denominator is part of the statement.\n\nAbsolute uncertainty has the units of the measured quantity. Relative uncertainty is u_x/|x| for a nonzero estimate, and percentage uncertainty is 100 times that ratio. At zero the relative form is undefined, even if absolute uncertainty is small and well characterized. If you measure the difference of two nearly equal temperatures, a modest uncertainty in either temperature can dominate the small difference.\n\nA digital display step q suggests an ideal rounding bound q/2 for an unsaturated rounded conversion. If the error is appropriately modeled as uniform over [−q/2,q/2], derive its variance from the density 1/q:\n\n$$\nu_q^2=\\frac1q\\int_{-q/2}^{q/2}e^2\\,de=\\frac{q^2}{12}.\n$$\n\nFor q=0.1 mm this gives standard uncertainty 0.0289 mm. The 0.05 mm bound and 0.0289 mm standard uncertainty are different descriptions. The uniform model is not automatic: a slowly varying input synchronized with converter codes can yield deterministic quantization errors. Similarly, a manufacturer tolerance is not automatically a standard deviation. For a symmetric limit a, a justified uniform model gives a/√3; a symmetric triangular model gives a/√6; without a probability model the stated bound remains a bound.\n\nCheckpoint: a reading of 0.00 V has standard uncertainty 0.005 V. Report the absolute uncertainty; do not divide by zero to manufacture a percentage."
  ],
  [
    "taylor",
    1,
    "Derivation",
    "Propagate errors from the measurement equation",
    "Let y=f(x₁,…,x_n) and let Δx be a small perturbation. Define g(t)=f(x+tΔx). By the chain rule g'(0)=Σ f_i(x)Δx_i. Taylor expansion of g(1) around t=0 gives\n\n$$\n\\Delta y=\\sum_i c_i\\Delta x_i+\\frac12\\sum_{i,j}f_{ij}(x)\\Delta x_i\\Delta x_j+R_3,\\qquad c_i=\\frac{\\partial f}{\\partial x_i}.\n$$\n\nThis derivation explains the linear approximation: it retains the gradient and neglects curvature, not the uncertainty itself. Each c_i has units output/input, so c_iΔx_i has units of y. Terms of different units cannot be summed before converting them to output contributions.\n\nIf |Δx_i|≤a_i and no information constrains their signs, the triangle inequality yields\n\n$$\n|\\Delta y|\\lesssim\\sum_i|c_i|a_i.\n$$\n\nFor the linearized model the bound is exact and attainable when each Δx_i=a_i sign(c_i) for a positive maximum. For a nonlinear model it is only a first-order estimate; evaluate the exact interval or bound the remainder if required.\n\nFor y=x₁+x₂ and y=x₁−x₂, the conservative magnitude bound is a₁+a₂ in both cases; the negative sensitivity in a difference is not permission to subtract unsigned bounds. For y=x₁x₂, exact perturbation is x₂Δx₁+x₁Δx₂+Δx₁Δx₂. A rectangular area with sides 100 and 40 mm, each bounded by 0.5 mm, has linear bound 70 mm² and exact largest positive error 70.25 mm². This cross term may be negligible for small fractions, but at a zero derivative the higher order term can become decisive.\n\nFor y=C∏x_i^{p_i} with nonzero inputs in a differentiable domain, logarithmic differentiation of |y| gives\n\n$$\n\\frac{dy}{y}=\\sum_i p_i\\frac{dx_i}{x_i}.\n$$\n\nThis includes ratios (negative powers) and circular area (diameter exponent 2). Do not use relative propagation at zero or across a singular denominator. Derive sensitivities directly there."
  ],
  [
    "covariance",
    2,
    "Derivation",
    "Why variances add, and when they do not",
    "Suppose the perturbation vector has means zero and covariance Σ_ij=E[Δx_iΔx_j]. The linearized output perturbation is cᵀΔx. Expand its square term by term and take expectations:\n\n$$\n\\begin{aligned}\nu_y^2&=E[(\\sum_i c_i\\Delta x_i)^2]\\\\\n&=\\sum_i c_i^2u_i^2+2\\sum_{i<j}c_ic_j\\Sigma_{ij}\\\\\n&=\\mathbf c^\\mathsf{T}\\Sigma\\mathbf c.\n\\end{aligned}\n$$\n\nFor uncorrelated inputs, off-diagonal covariances vanish and root-sum-square follows. Independence implies zero covariance for finite second moments; the converse is not generally true. For two inputs, write Σ₁₂=ρu₁u₂, where −1≤ρ≤1 by Cauchy–Schwarz. If y=x₁−x₂, then u_y²=u₁²+u₂²−2ρu₁u₂. If a common additive offset affects both equally, ρ=1 for that contribution and it cancels in the difference. The same offset doubles in a sum. This is not a contradiction: the signed derivatives are different.\n\nExample: two length readings 80 and 60 mm each have independent repeatability standard uncertainty 0.05 mm and a common reference-zero uncertainty 0.10 mm. For their difference, the independent contributions give √(0.05²+0.05²)=0.07071 mm. The common zero cancels. For their sum, the common zero contributes 0.20 mm, so combined uncertainty is √(0.005+0.04)=0.21213 mm. Treating the two complete uncertainties as independent would give the wrong result in both cases.\n\nMore generally, repeated values from a sensor share calibration coefficients. If estimates x_i=(y_i−a)/b use the same uncertain a and b, their errors are correlated. Build the uncertainty budget from distinct underlying inputs rather than from repeated derived estimates that already contain common effects. The covariance matrix must be positive semidefinite: cᵀΣc≥0 for every c, since it is a variance. A negative calculated variance signals inconsistent covariance assumptions or arithmetic, not a physical negative uncertainty."
  ],
  [
    "budget",
    2,
    "Worked example",
    "An uncertainty budget with different sensitivities",
    "Determine the density of a cylindrical specimen from synthetic readings m=78.4 g, d=20.00 mm, L=31.20 mm. Standard uncertainties are u_m=0.10 g, u_d=0.03 mm, u_L=0.05 mm, assumed mutually uncorrelated. Convert to SI: m=0.0784 kg, d=0.02000 m, L=0.03120 m. The model is ρ=4m/(πd²L), giving approximately 7998.3 kg/m³.\n\n$$\nc_m=\\frac{\\rho}{m},\\qquad c_d=-\\frac{2\\rho}{d},\\qquad c_L=-\\frac{\\rho}{L}.\n$$\n\nThe dimensionless magnitudes of the relative contributions are 0.10/78.4=0.001276, 2(0.03/20)=0.003000, and 0.05/31.20=0.001603. Squaring and adding gives 0.00001320, hence u_ρ/ρ≈0.003633 and u_ρ≈29.1 kg/m³. Report approximately (7998±29) kg/m³, with the ± explicitly identified as combined standard uncertainty. If the purpose requires an expanded uncertainty with k=2, report U≈58 kg/m³ and identify the coverage factor; do not claim exactly 95% without an appropriate distribution and degrees-of-freedom model.\n\nWhich improvement matters most? Diameter contributes 9×10⁻⁶ to the relative variance, roughly 68% of the total. Halving diameter uncertainty reduces this contribution by a factor of four. Halving mass uncertainty is less effective because mass contributes only about 12%. Improving the instrument with the largest raw uncertainty is not necessarily best: compare squared output-referred contributions.\n\nNow consider a derived speed v=s/t for s=2.00 m, t=0.50 s with independent standard uncertainties 0.01 m and 0.01 s. v=4.00 m/s; relative uncertainty is √(0.005²+0.02²)=0.02062, so u_v=0.0825 m/s. Timing dominates. Doubling the measured distance at the same speed can reduce the relative timing contribution if the absolute timing uncertainty is unchanged; the experiment must still measure the same physical regime.\n\nFor electrical power P=VI, the first-order sensitivity coefficients are I and V. If V and I share a reference-gain error, the covariance term is positive for a common positive relative gain, so treating them independently underestimates the combined uncertainty. In the analysis workspace use RSS only for genuinely uncorrelated terms, and annotate the model and units."
  ],
  [
    "nonlinear",
    3,
    "Derivation",
    "When a linear uncertainty estimate breaks down",
    "The linear formula is not a theorem for arbitrary uncertainty amplitudes. Let X=μ+e with E[e]=0. Expand y=f(X) to second order:\n\n$$\nE[f(X)]\\approx f(\\mu)+\\frac12 f''(\\mu)u_X^2.\n$$\n\nThus a nonlinear transformation can shift the mean even when the input error is centered. For f(X)=X² and μ=0, the first derivative vanishes; linear propagation predicts zero output variation. But E[X²]=u_X². If X is Gaussian, E[X⁴]=3u_X⁴ (obtain by integration by parts; see Chapter 5), so Var(X²)=2u_X⁴. The true standard deviation of the squared quantity is √2 u_X², not zero. The first-order approximation has completely missed the leading term.\n\nFor a ratio y=A/B, if the denominator's plausible range contains zero, linearizing around its mean can conceal extreme or undefined outcomes. State the model domain and consider an exact interval or an explicitly justified nonlinear numerical distribution. Monte Carlo propagation is supplementary: sample the joint input model, transform each sample, inspect the empirical output distribution and convergence. It cannot compensate for wrong input distributions, ignored correlations or invalid physical equations.\n\nAnother source of failure is selection bias: excluding observations solely because they disagree with a target can shift both mean and variance. Investigate metadata, instrument failures and pre-established rejection criteria. Keep original values in the record. A correction should be documented separately and uncertainty assigned to the correction.\n\nA reporting checklist: identify the measurand, raw readings, equation, input estimates and units, sources of uncertainty and distribution/bound assumptions, sensitivities, covariance where relevant, combined standard or bounded uncertainty, and any coverage factor. Round at the reporting stage only. Distinguish reference conditions from operational conditions. These practices make a result reproducible and interpretable instead of merely supplying a number with a ± symbol."
  ],
  [
    "uncertainty-limits",
    3,
    "Exam tip",
    "Three questions that prevent the common errors",
    "First, ask whether the given ± values are limits, standard uncertainties, expanded uncertainties or sample scatter. Their arithmetic is not interchangeable. Second, ask which underlying sources are shared. A common scale or zero offset can cancel or reinforce depending on the measurement equation. Third, ask whether the equation is locally smooth with nonzero appropriate sensitivities and a valid domain. Near zero differences or singular ratios, a relative expression may be misleading.\n\nIn an exam, if the question is ambiguous, explicitly state a defensible interpretation and solve under it, or provide both a conservative bound and an independent-standard-uncertainty result if relevant. For a product of x=5±0.1 and z=2±0.2, the linear bound is 2(0.1)+5(0.2)=1.2; exact upper deviation adds 0.02. Under independent standard uncertainties, the result is √(0.2²+1²)=1.0198. Neither is universally the answer without the premise.\n\nUse the plots to vary common correlation, independent noise and relative denominator. The key observations are the cancellation at correlation +1 for equal uncertainties in a difference, the floor set by common calibration uncertainty when repetitions increase, and growth of relative uncertainty as a measured difference approaches zero. Explain each curve with its governing equation rather than memorizing the shape."
  ]
],
[
  [
    "relative",
    "Relative uncertainty",
    "u_r=u_x/|x|",
    "u_x absolute uncertainty; x nonzero estimate",
    "dimensionless",
    "x≠0; same units",
    "0.2 mm / 20 mm = 1%"
  ],
  [
    "uniform",
    "Uniform symmetric uncertainty",
    "u=a/\\sqrt3",
    "a half-width of uniform error interval",
    "input units",
    "uniform distribution on [-a,a]",
    "a=.3 mm gives .1732 mm"
  ],
  [
    "quantizer",
    "Ideal rounding standard uncertainty",
    "u_q=q/\\sqrt{12}",
    "q display step",
    "input units",
    "uniform rounding model, no saturation",
    "q=.1 mm gives .0289 mm"
  ],
  [
    "powers",
    "Independent relative propagation of powers",
    "\\left(\\frac{u_y}{|y|}\\right)^2\\approx\\sum_i p_i^2\\left(\\frac{u_i}{x_i}\\right)^2",
    "y=C∏x_i^p_i; u_i input standard uncertainties",
    "dimensionless",
    "nonzero inputs/output; independent, small errors",
    "diameter 0.15% gives area 0.30% contribution"
  ],
  [
    "correlation",
    "Standard uncertainty of a difference",
    "u_{x-z}=\\sqrt{u_x^2+u_z^2-2r u_xu_z}",
    "r correlation; u_x,u_z standard uncertainties",
    "input units",
    "common units; finite second moments",
    "equal .1, r=1 gives zero for this contribution"
  ],
  [
    "mse",
    "Mean-square error with fixed bias",
    "\\operatorname{MSE}(\\bar X)=b^2+\\sigma^2/n",
    "b fixed bias; σ independent repeat SD; n count",
    "input units squared",
    "iid zero-mean repeat errors",
    "b=.2, σ=.3, n=9 gives .05"
  ],
  [
    "second-order",
    "Second-order mean correction",
    "E[f(X)]\\approx f(\\mu)+\\tfrac12 f''(\\mu)u_X^2",
    "μ input mean; u_X SD",
    "output units",
    "smooth local approximation with small spread",
    "f=x² gives exact mean μ²+u²"
  ]
],
[
  [
    "bounds",
    "Derivation",
    "Intermediate",
    6,
    "For y=ab, derive the exact perturbation and its first-order bound for positive a,b with limits A,B.",
    "Expand (a+Δa)(b+Δb).",
    "Δy=bΔa+aΔb+ΔaΔb. The first-order magnitude bound is bA+aB. The exact upper deviation is bA+aB+AB when both perturbations are positive. For positive nominal values and symmetric limits this also bounds the magnitude."
  ],
  [
    "density",
    "Numerical",
    "Advanced",
    8,
    "Mass 50.0 g, diameter 10.0 mm, length 64.0 mm, independent standard uncertainties .1 g,.02 mm,.1 mm. Compute relative density uncertainty and identify dominant source.",
    "ρ∝m d⁻²L⁻¹.",
    "Contributions .002,.004,.0015625. Relative uncertainty sqrt(.000004+.000016+.000002441)=.004737=0.474%. Diameter accounts for .000016/.000022441≈71.3% of variance."
  ],
  [
    "difference",
    "Derivation",
    "Advanced",
    7,
    "Two thermometers share common additive reference uncertainty u_c and independent reading uncertainty u_r. Derive variance of their difference and sum.",
    "Write each error as the same random variable plus an independent term.",
    "Let e1=c+r1,e2=c+r2. Difference error r1−r2, variance 2u_r². Sum error 2c+r1+r2, variance 4u_c²+2u_r². Common terms cancel only in the difference."
  ],
  [
    "ratio",
    "Conceptual",
    "Advanced",
    5,
    "Explain why a denominator 0.1±0.2 cannot safely be handled by ordinary relative linear propagation.",
    "Inspect possible values of denominator.",
    "The plausible bounded interval contains zero, where division is undefined. Even a probabilistic model can create very large tails near zero. A first-order approximation around .1 does not describe the global transformation."
  ],
  [
    "power",
    "Numerical",
    "Intermediate",
    6,
    "V=12 V, I=2 A, u_V=.1 V, u_I=.03 A, correlation .5. Find u_P.",
    "Use c_V=I and c_I=V.",
    "P=24 W. Variance=(.2)²+(.36)²+2(.5)(.2)(.36)=.2416 W²; u_P=.4915 W. Independent model would give .4118 W."
  ],
  [
    "rounding",
    "Numerical",
    "Foundation",
    4,
    "A display rounds to nearest .02 V. Find ideal rounding bound and uniform standard uncertainty.",
    "Half step versus q/√12.",
    "Bound .01 V; standard uncertainty .02/√12=.00577 V under the uniform rounding model."
  ],
  [
    "nonlinear",
    "Proof",
    "Advanced",
    8,
    "For X~N(0,σ²), derive mean and variance of X² and explain the failure of linear propagation.",
    "Use E[X⁴]=3σ⁴.",
    "E[X²]=σ², Var(X²)=3σ⁴−σ⁴=2σ⁴. Since f'(0)=0 the linear approximation predicts zero even though the leading random term is quadratic."
  ],
  [
    "design",
    "Engineering application",
    "Intermediate",
    6,
    "Independent repeat scatter is .6 units and shared calibration standard uncertainty .2. How many repeats to reach total standard uncertainty ≤.25?",
    "Solve .36/n+.04≤.0625.",
    "n≥.36/.0225=16. If target ≤.2, no finite n with nonzero repeat scatter can reach it; improve calibration."
  ],
  [
    "spec",
    "Experimental interpretation",
    "Intermediate",
    5,
    "Compare a ±1% full-scale 100 N instrument with ±1% reading +.2 N at 10 and 90 N.",
    "Compute absolute stated bounds.",
    "First is 1 N at either point. Second is .3 N at 10 and 1.1 N at 90; crossover 80 N. These are bounds, not necessarily SDs."
  ]
],
[[2,"Correlated differences","Second standard uncertainty",0.2,2,0.1,1,-1,1,0,3,(r,u)=>Math.sqrt(Math.max(0,1+u*u-2*r*u)),"Correlation coefficient","Combined standard uncertainty","The first contribution has unit SD. Adjust the second SD and compare how positive correlation cancels a difference only when the magnitudes match."],
[1,"Bound versus independent RSS","Second contribution",0,4,0.25,2,0,4,0,8,(x,a)=>x+a,"First bounded contribution","Sum of bounds","This upper-envelope bound is linear. Compare with the independent RSS explorer in the same chapter; the two models answer different questions."],
[3,"Repetition and calibration floor","Common calibration SD",0,1,0.05,0.3,1,100,0,1.5,(n,a)=>Math.hypot(1/Math.sqrt(n),a),"Independent repeat count n","Combined standard uncertainty","Repeat scatter SD fixed at 1. Observe the asymptote as n increases; shared calibration cannot be averaged away."],
[3,"Relative error near a small difference","Absolute standard uncertainty",0.01,0.2,0.01,0.05,0.05,1,0,4,(x,a)=>a/x,"Difference magnitude","Relative standard uncertainty","Nonzero differences with fixed absolute uncertainty. Relative uncertainty grows near zero; do not assume the linearized model is reliable when uncertainty is comparable to the difference."]],
[
  "State the uncertainty convention before combining values.",
  "Use signed sensitivities in covariance propagation, absolute values for worst-case bounds.",
  "Propagate independent primitive sources rather than double counting derived values.",
  "Check Taylor validity, units and nonzero denominators.",
  "Rank variance contributions to choose improvements; common calibration sets a floor.",
  "Report model, estimate, standard/expanded uncertainty and conditions."
]);
