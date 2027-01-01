import {chapter} from './author.mjs';
export default chapter("regression",
"Holman 7e §§3.11–3.18; multivariable/weighted fitting supplementary",
[
  [
    "loss",
    0,
    "Concept",
    "A fitted line is an estimator, not a physical law",
    "Think of a displacement calibration with reference values x in mm and measured indications y in V. Even when the true sensor response is affine, repeated voltage readings fluctuate. We need a principled way to estimate a model that represents the underlying relation instead of joining every measured point. Write y_i=a+b x_i+e_i. The model assumes that x_i are specified or known with negligible error relative to the task and that the residual variation is in the output direction. A least-squares fit minimizes the sum of squared vertical discrepancies. It does not minimize perpendicular distances, and its inverse is not generally the least-squares fit of x on y.\n\nThe residual r_i=y_i−ŷ_i is the discrepancy from a fitted model, not necessarily the actual error relative to the unknown true response. Distinguish a physical prediction (specified before observing data), a fitted prediction (estimated from data), and an independent validation prediction. A model may have small fitted residuals but poor validation if its parameters were selected to fit noise.\n\n$$\nS(a,b)=\\sum_{i=1}^n(y_i-a-bx_i)^2.\n$$\n\nSquaring penalizes large discrepancies more heavily and prevents positive and negative errors cancelling. Sum of absolute deviations is another possible objective but has different statistical properties. If independent errors are Gaussian with common variance σ², the joint density of the observations is proportional to exp[−S/(2σ²)]. Maximizing that likelihood is equivalent to minimizing S. This is a conditional justification of least squares, not a requirement for computing it. Even if the errors are non-Gaussian, the same algebra finds a least-squares line; inference about uncertainty requires additional assumptions.\n\nBefore fitting, ask whether a line is physically plausible across the range. A spring relation may be linear over a small deflection interval but cease to be so when deformation becomes large. Do not select a line merely because a spreadsheet has a trendline button. The model must have engineering meaning, a specified range and an appropriate error direction."
  ],
  [
    "normal-equations",
    1,
    "Derivation",
    "Derive slope and intercept, then prove the minimum is unique",
    "Treat x_i and y_i as observed numbers. Differentiate S with respect to a and b. Setting both derivatives to zero gives\n\n$$\n\\begin{aligned}\n\\frac{\\partial S}{\\partial a}&=-2\\sum_i(y_i-a-bx_i)=0,\\\\\n\\frac{\\partial S}{\\partial b}&=-2\\sum_i x_i(y_i-a-bx_i)=0.\n\\end{aligned}\n$$\n\nThe first equation yields a=ȳ−b x̄. Insert it into the second. Since y_i−a−bx_i=(y_i−ȳ)−b(x_i−x̄), and each centered sum is zero, replacing x_i by x_i−x̄ in the second equation leaves it unchanged. Thus\n\n$$\nS_{xx}=\\sum_i(x_i-\\bar x)^2,\\quad S_{xy}=\\sum_i(x_i-\\bar x)(y_i-\\bar y),\\quad\n\\hat b=S_{xy}/S_{xx},\\quad \\hat a=\\bar y-\\hat b\\bar x.\n$$\n\nThe line passes through the centroid (x̄,ȳ). If S_xx=0, all inputs coincide and slope is not identifiable. Otherwise complete the square after optimizing a for each b: S(b)=S_yy−2bS_xy+b²S_xx=S_yy−S_xy²/S_xx+S_xx(b−b̂)². This proves the unique global minimum for nonconstant x, not just a stationary point.\n\nThere is a geometric interpretation. The fitted vector lies in the plane spanned by the all-ones vector and the input vector; the residual is orthogonal to both. For any alternative line with prediction difference d_i, the residual cross term Σr_i d_i vanishes. Hence its SSE equals SSE_min+Σd_i². The fitted line is the orthogonal projection of the observed output vector onto this two-dimensional model space. This projection occurs in n-dimensional observation space, not as perpendicular distances from points to the plotted line.\n\nA through-origin fit instead imposes a=0 and yields b=Σx_i y_i/Σx_i². It need not pass through the centroid, and residuals need not sum to zero. Only impose the constraint if physical theory and calibration justify zero output at zero input. A zero offset is a parameter to check, not an assumption to hide."
  ],
  [
    "hand-fit",
    1,
    "Worked example",
    "A complete fit from raw data to residuals",
    "Take synthetic readings x=0,1,2,3,4 mm and y=0.2,0.9,2.2,2.8,4.1 V. The means are x̄=2 and ȳ=2.04. Centered x values −2,−1,0,1,2 give S_xx=10. The cross sum can be computed as Σ(x_i−2)y_i=−0.4−0.9+0+2.8+8.2=9.7. Therefore b̂=.97 V/mm and â=.10 V.\n\nThe predictions are .10,1.07,2.04,3.01,3.98 V; residuals are .10,−.17,.16,−.21,.12 V. Their sum is zero, and their input-weighted sum is −.17+.32−.63+.48=0. SSE=.01+.0289+.0256+.0441+.0144=.1230 V². With n−2=3 residual degrees of freedom, s_e=√(.123/3)=.2025 V. Input-referred scatter under the affine inverse is approximately .2025/.97=.2088 mm, but a complete inverse-calibration uncertainty also includes uncertain slope/intercept and new reading noise.\n\nS_yy=Σy_i²−n ȳ²=9.532 V² (compute from centered values or from the decomposition S_yy=SSE+b²S_xx=.123+9.409=9.532). R²=1−.123/9.532=.98710. High R² is consistent with a strong linear trend; it does not mean every prediction is within 1.3% error. A residual of −.21 V corresponds to −.2165 mm under the inverse. If a task requires ±.05 mm, the fit is inadequate despite excellent R².\n\nUse the experimental-analysis workspace to enter the same synthetic dataset and compare slope, intercept, SSE and residual graph. Save the original rows, not a corrected set chosen to align with the model. Independently verify the two normal-equation checks. These checks are useful in written exams because they catch arithmetic errors without repeating the entire fit."
  ],
  [
    "correlation",
    2,
    "Proof",
    "Correlation, projection and the meaning of R-squared",
    "For nonconstant x and y, Pearson's sample correlation is\n\n$$\nr=\\frac{S_{xy}}{\\sqrt{S_{xx}S_{yy}}}.\n$$\n\nCauchy–Schwarz applied to the centered vectors gives |r|≤1. Equality holds if and only if the centered vectors are linearly dependent, so an exact affine relation exists with nonzero slope. The sign of r equals the sign of b̂. A large magnitude indicates strong linear association, not necessarily causation or acceptable absolute error.\n\nFor an intercept fit, y_i−ȳ=(ŷ_i−ȳ)+r_i. Squaring and summing eliminates the cross term because the centered prediction is a multiple of centered x and Σ(x_i−x̄)r_i=0. Therefore\n\n$$\nS_{yy}=\\underbrace{\\sum_i(\\hat y_i-\\bar y)^2}_{b^2 S_{xx}}+\\underbrace{\\sum_i r_i^2}_{SSE}.\n$$\n\nWhen S_yy>0, R²=1−SSE/S_yy=b²S_xx/S_yy=r². This identity applies to simple ordinary least squares with intercept on the fitting data; it need not hold for a constrained line, a validation dataset, or arbitrary nonlinear regression. For a constant response S_yy=0, R² is undefined. A validation R² can even be negative when predictions are worse than a constant comparison baseline.\n\nZero correlation does not imply independence. Take centered inputs −2,−1,0,1,2 and y=x². The cross sum is Σx³=0, but the response is exactly determined by x. The best affine line is horizontal with ȳ=2 and all variation goes into residuals. A residual plot has a conspicuous U-shape. A model can be completely deterministic and still have r=0 because correlation detects only linear association.\n\nThe slope slider with a line constrained through the centroid changes residuals and SSE. At the least-squares slope the SSE is smallest. Observe that departures on either side increase SSE quadratically. Explain using the completed-square expression rather than treating the plotted minimum as a numerical coincidence."
  ],
  [
    "sampling",
    2,
    "Derivation",
    "Parameter uncertainty and prediction versus mean response",
    "Supplementary inference: assume fixed nonconstant x_i and independent centered output errors with common variance σ². Since b̂=b+Σ(x_i−x̄)e_i/S_xx, its variance is\n\n$$\n\\operatorname{Var}(\\hat b)=\\frac{\\sigma^2}{S_{xx}}.\n$$\n\nSimilarly â=a+ē−x̄(b̂−b). Because Cov(ē,b̂)=σ²Σ(x_i−x̄)/(nS_xx)=0,\n\n$$\n\\operatorname{Var}(\\hat a)=\\sigma^2(1/n+\\bar x^2/S_{xx}),\\qquad\n\\operatorname{Cov}(\\hat a,\\hat b)=-\\bar x\\sigma^2/S_{xx}.\n$$\n\nThe variance of the fitted mean response at x₀ is therefore σ²[1/n+(x₀−x̄)²/S_xx]. Its minimum occurs at the input centroid; it increases as we move toward or beyond the observed range. A new independent observation at x₀ also has its own variance σ², so prediction variance is σ²[1+1/n+(x₀−x̄)²/S_xx]. These are different targets.\n\nEstimate σ² by SSE/(n−2): fitting two linearly independent parameters removes two dimensions from the observation space, and the expected squared length of the residual projection is (n−2)σ². With n=2 a line always fits exactly but leaves no residual degrees of freedom; zero SSE is not evidence of zero noise. If normality is assumed, t-based intervals can be constructed using n−2 degrees of freedom. These inferential details are enrichment unless specifically taught.\n\nFor a sensor model with significant uncertainty in both axes, ordinary least squares can bias the slope (regression dilution). Inverse calibration uncertainty is also not exactly a simple division by b when b is uncertain or near zero. State these limitations rather than using a sophisticated-looking confidence interval to conceal an invalid error model.",
    "Supplementary — parameter inference"
  ],
  [
    "diagnostics",
    3,
    "Concept",
    "Inspect residuals, graph scales and transformations",
    "After fitting, plot residuals against input, fitted response and acquisition order. A systematic curve suggests a missing nonlinear term; a funnel-shaped scatter suggests varying output variance; long runs of residuals of the same sign can indicate drift or time dependence. Individual large residuals may indicate a gross error, a valid unusual event, or model inadequacy. Keep the original record and investigate the cause. Never remove a point merely to increase R².\n\nGraph axes should carry units and distinguish measured points from the fitted relation. Use interpolation only over a range supported by calibration and model; extrapolation requires independent justification. A power law y=Cx^p for positive x,y can be linearized as log(y/y_ref)=A+p log(x/x_ref). But fitting in log space minimizes squared log discrepancies, not squared original-unit discrepancies. It corresponds approximately to relative errors for small deviations, whereas original-space fitting treats absolute errors. A log transformation cannot accommodate zero or negative values without a different model.\n\nWeighted least squares is supplementary: if output uncertainties differ and are known, minimize Σw_i(y_i−a−bx_i)² with w_i∝1/u_i². Derive the same normal equations with weighted means and weighted centered sums. This choice has a variance-based rationale; choosing weights after seeing which values are inconvenient does not. Multivariable linear regression fits an intercept and multiple predictors; matrix rank determines identifiability. These extensions do not replace the core single-line derivation.\n\nA practical workflow: define the response and reference input; choose and justify a model; record raw paired observations; fit with the correct error direction; calculate residuals and units; inspect patterns, range and uncertainty; validate with independent readings; report parameter estimates and limitations. The resulting fit is a scientific argument, not only a graph."
  ]
],
[
  [
    "origin",
    "Slope constrained through origin",
    "\\hat b_0=\\frac{\\sum_i x_i y_i}{\\sum_i x_i^2}",
    "x reference input; y output",
    "output/input",
    "a=0 justified, nonzero input vector",
    "x=(1,2), y=(3,5) gives 13/5"
  ],
  [
    "sse",
    "Minimum residual sum of squares",
    "SSE_{\\min}=S_{yy}-S_{xy}^2/S_{xx}",
    "centered sums Sxx,Sxy,Syy",
    "output squared",
    "OLS with intercept; Sxx>0",
    "Syy=10,Sxy=6,Sxx=4 gives 1"
  ],
  [
    "r2",
    "Coefficient of determination",
    "R^2=1-SSE/S_{yy}=r^2",
    "SSE residual sum; Syy total centered sum",
    "dimensionless",
    "simple OLS intercept, training data, nonconstant response",
    "SSE=1,Syy=10 gives .9"
  ],
  [
    "mean-pred",
    "Fitted mean response variance",
    "\\operatorname{Var}(\\hat y_0)=\\sigma^2[1/n+(x_0-\\bar x)^2/S_{xx}]",
    "σ common response SD; x0 target",
    "output squared",
    "fixed x; iid centered errors; supplementary",
    "at centroid gives σ²/n"
  ],
  [
    "slope-var",
    "Slope variance",
    "\\operatorname{Var}(\\hat b)=\\sigma^2/S_{xx}",
    "σ common response SD; Sxx centered input squares",
    "(output/input)²",
    "fixed x; independent homoscedastic errors; supplementary",
    "σ=.2,Sxx=10 gives .004"
  ],
  [
    "prediction",
    "New observation prediction variance",
    "u_{\\mathrm{pred}}^2=\\sigma^2[1+1/n+(x_0-\\bar x)^2/S_{xx}]",
    "σ response SD; n sample count",
    "output squared",
    "new independent observation, fixed input, supplementary",
    "n=4 at centroid gives 1.25σ²"
  ]
],
[
  [
    "normal",
    "Derivation",
    "Advanced",
    8,
    "Derive the normal equations, eliminate intercept and prove global uniqueness for Sxx>0.",
    "Complete the square in centered variables.",
    "∂S/∂a=−2Σr=0 gives a=ȳ−bx̄. ∂S/∂b=−2Σxr=0 yields b=Sxy/Sxx. Reduced objective equals Syy−Sxy²/Sxx+Sxx(b−b̂)², strictly minimized at b̂ for Sxx>0."
  ],
  [
    "fit",
    "Numerical",
    "Advanced",
    8,
    "Fit x=0,1,2,3 and y=1,3,3,5. Find slope, intercept and residual SSE.",
    "x̄=1.5,ȳ=3; compute centered sums.",
    "Sxx=5,Sxy=6, b=1.2,a=1.2. Predictions 1.2,2.4,3.6,4.8. Residuals −.2,.6,−.6,.2, SSE=.8; s_e=√(.8/2)=.6325."
  ],
  [
    "origin",
    "Numerical",
    "Intermediate",
    6,
    "Fit y to x=(1,2,3), y=(3,5,7) with and without intercept. Explain the difference.",
    "Use constrained slope versus affine exact line.",
    "Affine y=1+2x, SSE=0. Through origin slope=(3+10+21)/(1+4+9)=34/14=2.42857; predicted residuals .5714,.1429,−.2857, SSE≈.42857. Constraint hides true offset."
  ],
  [
    "orthogonality",
    "Proof",
    "Advanced",
    7,
    "Prove SST=SSR+SSE for OLS with intercept and state one situation where r² identity fails.",
    "Expand y−ȳ as fitted centered value plus residual.",
    "Cross term =2bΣ(x−x̄)r=0 by normal equations. Thus Syy=b²Sxx+SSE. In ordinary simple linear least-squares regression with an intercept on the fitting data, R²=r² when Sxx>0 and Syy>0. A constant predictor or response makes the corresponding correlation undefined; do not apply the identity. A no-intercept or out-of-sample fit need not satisfy this."
  ],
  [
    "nonlinear",
    "Conceptual",
    "Intermediate",
    5,
    "Give an example of exact deterministic dependence with r=0.",
    "Use a symmetric input and even function.",
    "x=−1,0,1, y=1,0,1; centered cross sum zero. y=x² exactly, but no linear association; a nonlinear fit explains the relation."
  ],
  [
    "degenerate",
    "Experimental interpretation",
    "Intermediate",
    5,
    "Three reference inputs all equal 2 mm. Output scatter is small. Can you estimate sensitivity by OLS?",
    "Inspect Sxx.",
    "Sxx=0 so slope/intercept are not separately identifiable. Only the mean response at 2 mm is estimable. Use independent reference levels."
  ],
  [
    "precision",
    "Numerical",
    "Advanced",
    6,
    "Supplementary: n=5, x̄=2, Sxx=10, σ=.2 V. Calculate mean prediction SD at x0=2 and 6.",
    "Apply mean response variance formula.",
    "At centroid .2√(.2)=.08944 V. At 6: .2√(.2+16/10)=.26833 V. If 6 is beyond the calibration range these mathematical SDs do not validate extrapolation."
  ],
  [
    "transform",
    "Conceptual",
    "Advanced",
    5,
    "Why can log-linear fitting of a power law produce a different answer than fitting in original units?",
    "Compare objective functions.",
    "Log fitting minimizes squared log errors, approximately squared relative errors for small deviations. Original fitting minimizes absolute-unit squared errors. Different error models imply different estimators."
  ],
  [
    "data",
    "Experimental interpretation",
    "Advanced",
    6,
    "A fit has R²=.999 but maximum input-referred validation residual .4 mm; specification is .05 mm. Is fit acceptable?",
    "Separate association from performance.",
    "No on the stated validation criterion: observed discrepancy exceeds tolerance by factor 8. High R² does not bound absolute errors or validate extrapolation."
  ]
],
[[1,"Least-squares objective around optimum","Centroid prediction offset (V)",-0.5,0.5,0.05,0,0,2,0,13,(x,a)=>.123+10*(x-.97)**2+5*a*a,"Candidate slope (V/mm)","SSE (V²)","Synthetic dataset has Sxx=10, optimum slope .97 and minimum SSE=.123. The slider displaces the fitted line from the centroid; the quadratic penalty grows while optimal slope stays fixed."],
[2,"Mean-response uncertainty away from centroid","Output SD (V)",0.05,0.5,0.025,0.2,0,8,0,1.1,(x,a)=>a*Math.sqrt(.2+(x-4)**2/20),"Reference input","Fitted mean SD (V)","Supplementary fixed-input model with n=5, centroid 4, Sxx=20. Vary noise and observe minimum uncertainty at centroid."],
[3,"Nonlinear residual shape","Curvature coefficient",0,0.2,0.01,0.1,-4,4,-2,2,(x,a)=>a*(x*x-8),"Centered input","Model residual","Synthetic quadratic omitted term with mean removed. Curvature creates systematic residuals; changing coefficient changes pattern, not just scatter."]],
[
  "State error direction and whether intercept is fitted.",
  "Derive normal equations and use centered sums to avoid algebraic mistakes.",
  "For intercept OLS check Σr=Σxr=0.",
  "R²=r² for simple ordinary least squares with intercept on fitting data and nonzero predictor and response variances; not an accuracy measure.",
  "Inspect residuals and validate independently before inversion.",
  "Confidence/prediction and weighted fitting are supplementary."
]);
