import {lesson as L} from '../book/author.mjs';
const data=[
  {
    "id": "density-probability",
    "section": 4,
    "title": "Session 1 · From probability mass to probability density",
    "body": "\n### Why a density can exceed one\n\nFor a continuously distributed measurement, asking for a probability at one exact real number is usually not meaningful in the same way as a discrete atom. In an absolutely continuous model, \\(P(X=x)=0\\) at every individual point. Probability is distributed over intervals through a nonnegative density f satisfying \\(\\int_{\\mathbb R}f(x)\\,dx=1\\).\n\n$$\nP(a<X\\le b)=\\int_a^b f(x)\\,dx.\n$$\n\nThe density is not the probability itself. If X is measured in meters, f has inverse-meter units. Multiplying by a small length gives an approximate dimensionless probability: \\(P(x<X\\le x+h)\\approx f(x)h\\) when f is continuous near x. Changing measurement units changes numerical density heights but not the probability of the corresponding physical interval.\n\nA uniform distribution over [0,0.2] has density 5 on its support. This does not violate any probability axiom, because the integral is \\(5(0.2)=1\\). The probability of a subinterval of length 0.03 entirely inside the support is 0.15. It is the area that cannot exceed one.\n\nThe CDF is \\(F(x)=\\int_{-\\infty}^x f(t)\\,dt\\). At points where f is continuous, the fundamental theorem of calculus gives \\(F'(x)=f(x)\\). The CDF is nondecreasing, approaches zero and one at the two ends of the real line, and is continuous for an absolutely continuous law. More general continuous CDFs need not admit an ordinary density; this distinction is beyond the elementary density calculations used here.\n\n### Normalize, integrate, verify\n\nSuppose \\(f(x)=cx^2\\) on [0,2] and zero elsewhere. Integrating gives \\(c(8/3)=1\\), so c=3/8. The CDF inside the support is \\(x^3/8\\), extended by zero below zero and one above two. Thus \\(P(1<X<1.5)=(1.5^3-1)/8=19/64\\).\n\nThe expectation is \\(\\int_0^2 x(3x^2/8)\\,dx=3/2\\). The second moment is \\( (3/8)(32/5)=12/5\\). Variance is \\(12/5-9/4=3/20\\). The density puts greater weight on higher values, so a mean greater than the midpoint one is plausible. The variance is positive and has squared measurement units. These are independent checks on the calculation.\n\n### Connect density, CDF and quantiles visually\n\nThe explorer uses a uniform measurement model with adjustable center and width, and a threshold x. As width decreases, density height increases while total area stays one. The CDF slope becomes steeper, but the CDF itself still lies between zero and one. The selected threshold's CDF value is the fraction of the support lying to its left. A p-quantile is a threshold whose cumulative probability reaches p, subject to the usual generalized-inverse convention for non-strict CDFs.\n\nNever integrate a density beyond its support as if its interior formula held everywhere. Always construct the piecewise CDF and check its boundary values before taking differences or computing inverse quantiles.\n",
    "explorer": "uniformArea",
    "checkpoints": [
      {
        "question": "Can a valid density equal 5 at a point?",
        "choices": [
          "No, all densities must be ≤1.",
          "Yes, provided it is nonnegative and integrates to one.",
          "Only for discrete random variables."
        ],
        "correct": 1,
        "feedback": [
          "The height has inverse measurement units.",
          "Correct: probability is area under density.",
          "Discrete probabilities are masses, not continuous density heights."
        ]
      }
    ]
  },
  {
    "id": "exponential-survival",
    "section": 8,
    "title": "Session 2 · Survival, hazard and memoryless waiting",
    "body": "\n### Derive the waiting model from a constant hazard\n\nLet T be a nonnegative lifetime and S(t)=P(T>t). When a density exists and S(t)>0, define the hazard rate \\(h(t)=f(t)/S(t)\\). For small positive dt, the conditional probability of failure in the next interval, given survival up to t, is approximately h(t)dt. This is a conditional rate, not the unconditional probability of failure at an exact time.\n\nSince \\(f(t)=-S'(t)\\), constant hazard λ gives the first-order equation \\(S'=-\\lambda S\\) with S(0)=1. Solve it using Chapter 1:\n\n$$\nS(t)=e^{-\\lambda t},\\quad\nF(t)=1-e^{-\\lambda t},\\quad\nf(t)=\\lambda e^{-\\lambda t},\\qquad t\\ge0.\n$$\n\nThis is a direct link between differential-equation modeling and probability. The rate λ has units inverse time. Its reciprocal is the mean lifetime, not the time at which failure is certain.\n\n### Compute moments by integration and a survival identity\n\nThe mean follows from the tail-integral formula \\(E[T]=\\int_0^\\infty P(T>t)\\,dt\\) for nonnegative variables. To see why, write each realized nonnegative lifetime as the integral of the indicator of t<T and interchange nonnegative integrations. The resulting mean is 1/λ. Integration by parts twice gives \\(E[T^2]=2/\\lambda^2\\); subtracting the squared mean yields variance \\(1/\\lambda^2\\).\n\nThe memoryless property follows immediately:\n\n$$\nP(T>s+t\\mid T>s)=S(s+t)/S(s)=e^{-\\lambda t}.\n$$\n\nConversely, a continuous survival function with S(0)=1, strictly positive for finite times, tending to zero at infinity and obeying S(s+t)=S(s)S(t) must be exponential. Take minus logarithms to obtain a continuous additive function on the nonnegative reals. Additivity determines its values on rational multiples of one; continuity extends that linear form to all nonnegative real arguments. The limit at infinity makes its coefficient positive.\n\n### Compare constant and time-dependent hazard\n\nReal components can exhibit wear or early defects. The constant-hazard model is an assumption, not a universal law. As a supplementary comparison, a Weibull survival law has \\(S(t)=e^{-(t/\\eta)^k}\\), where η is a positive time scale and k a positive shape. Differentiation gives hazard \\(k t^{k-1}/\\eta^k\\). When k>1 the hazard increases with age; when k<1 it decreases; k=1 recovers an exponential law.\n\nThe lifetime explorer displays survival and conditional residual survival at an adjustable age. With k=1 the two curves overlap exactly. With k>1 an older surviving component has lower residual survival at the same additional time. This is a mathematical illustration, not a claim about the reliability of any real device without fitted data.\n\nFor a worked example, suppose λ=0.2 per hour. The chance of surviving five hours is e⁻¹, approximately 0.368. Given survival for ten hours, the chance of surviving five more hours remains e⁻¹. The unconditional chance of surviving fifteen hours is e⁻³, much smaller. These are different events with different reference populations.\n",
    "explorer": "survivalAge",
    "checkpoints": [
      {
        "question": "What does memorylessness mean?",
        "choices": [
          "Every device fails at the mean lifetime.",
          "Conditional residual survival does not depend on elapsed age.",
          "The lifetime density is constant."
        ],
        "correct": 1,
        "feedback": [
          "The mean is a weighted average, not a fixed lifetime.",
          "Correct: this is the exponential survival ratio property.",
          "The exponential density decreases with time."
        ]
      }
    ]
  },
  {
    "id": "normal-calculus",
    "section": 11,
    "title": "Session 3 · Understand the normal law through standardization",
    "body": "\n### Why location and spread can be separated\n\nThe standard normal density is\n\n$$\n\\phi(z)=\\frac1{\\sqrt{2\\pi}}e^{-z^2/2}.\n$$\n\nIt is symmetric about zero, so its first moment vanishes. Its normalization can be established by squaring the Gaussian integral and using polar coordinates: the integral of \\(e^{-(x^2+y^2)/2}\\) over the plane becomes \\(2\\pi\\int_0^\\infty r e^{-r^2/2}\\,dr=2\\pi\\). The positive one-dimensional integral is therefore \\(\\sqrt{2\\pi}\\).\n\nIts second moment equals one. Since \\(\\phi'(z)=-z\\phi(z)\\), integration by parts gives \\(\\int z^2\\phi(z)\\,dz=-\\int z\\phi'(z)\\,dz=\\int\\phi(z)\\,dz=1\\); the boundary term vanishes by exponential decay. Thus the standard normal has mean zero and variance one.\n\nFor X=μ+σZ with σ>0, the change-of-variable formula yields\n\n$$\nf_X(x)=\\frac1{\\sigma}\\phi\\left(\\frac{x-\\mu}{\\sigma}\\right).\n$$\n\nThe factor 1/σ preserves total area. Linearity of expectation and the scaling rule for variance give E[X]=μ and Var(X)=σ². The standardized quantity \\(Z=(X-\\mu)/\\sigma\\) measures distance from the mean in standard-deviation units.\n\n### Use the CDF rather than the density for interval probabilities\n\nWrite \\(\\Phi(z)=P(Z\\le z)\\). There is no elementary antiderivative for the Gaussian density. Use numerical tables, a reliable approximation or an offline numerical calculation of the CDF. Symmetry gives \\(\\Phi(-z)=1-\\Phi(z)\\), and \\(\\Phi(0)=1/2\\).\n\nSuppose a modeled dimension has mean 10 and standard deviation 0.2. The probability it lies between 9.8 and 10.4 is \\(\\Phi(2)-\\Phi(-1)\\), about 0.97725−0.15866=0.81859. This is an area, not a difference of density heights. Standardize both bounds before evaluating the CDF.\n\nUse the normal explorer to adjust μ, σ and a threshold. Notice that moving μ shifts the density, while enlarging σ flattens and widens it. If the standardized threshold remains fixed, the lower-tail probability remains fixed even though the physical threshold moves. This is why one standard-normal reference table serves an entire family of distributions.\n\n### Normal approximation to a binomial count\n\nAs supplementary material, when a binomial law has sufficiently large np and n(1−p), its standardized count can often be approximated by a standard normal. A continuity correction replaces discrete boundaries with half-integer edges. For \\(X\\sim\\operatorname{Bin}(100,0.5)\\), mean 50 and standard deviation 5, \\(P(45\\le X\\le55)\\) is approximated by \\(\\Phi(1.1)-\\Phi(-1.1)\\), approximately 0.729. The half-unit correction matches the area of integer-centered bins. It does not make the approximation exact, especially for small or highly skewed samples.\n\nDo not assume a measurement is normal solely because it is continuous. The normal model has unbounded support and a specific symmetric shape. Its usefulness is a modeling decision that depends on the physical mechanism or available data.\n",
    "explorer": "normalThreshold",
    "checkpoints": [
      {
        "question": "For X with mean 10 and standard deviation 2, which standardized value corresponds to x=13?",
        "choices": [
          "1.5",
          "6.5",
          "3"
        ],
        "correct": 0,
        "feedback": [
          "Correct: subtract the mean, then divide by the standard deviation.",
          "The mean must be subtracted first.",
          "This is the raw deviation, not its standardized value."
        ]
      }
    ]
  },
  {
    "id": "variable-transform",
    "section": 13,
    "title": "Session 4 · Transform random variables without losing inverse branches",
    "body": "\n### Begin with the CDF event\n\nLet Y=g(X). The most reliable transformation method starts from \\(F_Y(y)=P(g(X)\\le y)\\). Solve the inequality in terms of X and integrate the original distribution over the resulting set. This method does not require g to be monotone.\n\nFor a differentiable strictly increasing g with differentiable inverse on the relevant support, \\(F_Y(y)=F_X(g^{-1}(y))\\). Differentiating gives the inverse Jacobian factor:\n\n$$\nf_Y(y)=f_X(g^{-1}(y))\\left|\\frac{d}{dy}g^{-1}(y)\\right|.\n$$\n\nThe absolute value is necessary for a decreasing transformation because the lower-tail inequality reverses. For a piecewise monotone map with multiple inverse branches, sum the density contributions from all valid branches. A formula with only the positive inverse is often incomplete.\n\n### A fully solved two-branch example\n\nLet X be uniform on [−1,1] and Y=X². For 0≤y≤1,\n\n$$\nF_Y(y)=P(-\\sqrt y\\le X\\le\\sqrt y)=\\sqrt y.\n$$\n\nTherefore the density is \\(1/(2\\sqrt y)\\) for 0<y<1 and zero outside. It diverges at zero but is integrable. Deriving the same result by branches gives one contribution \\(1/(4\\sqrt y)\\) from each of ±√y. Adding both is essential. The expectation can be calculated from the new density or more simply from E[X²]=1/3; both methods agree.\n\nA related affine example is Y=3−2X for X uniform on [0,1]. Then the new support is [1,3], density one half. The decreasing map reverses interval orientation but cannot produce a negative density. The absolute Jacobian factor makes this automatic.\n\n### A probability-integral transform\n\nIf X has a continuous strictly increasing CDF on its support, U=F_X(X) is uniform on (0,1). Indeed, for u in that interval, \\(P(U\\le u)=P(X\\le F_X^{-1}(u))=u\\). Conversely, applying the inverse CDF to a uniform variable generates the desired law. More generally, a generalized inverse handles non-strict CDFs, while transforming a variable with atoms by its ordinary CDF need not produce a continuous uniform law.\n\nFor an exponential rate λ, the inverse CDF is \\(t=-\\ln(1-u)/\\lambda\\). The substitution transforms a uniform probability level into a lifetime. This inverse method explains how simulations can generate values with a prescribed continuous distribution. It is supplementary computational intuition; the mathematical derivation is independent of software.\n\n### Connect the whole probability unit\n\nCounting builds finite equally likely models; conditioning restricts or mixes distributions; random variables gather outcomes into numerical values; expectation and variance summarize the resulting law; continuous densities describe interval masses; and transformations propagate those laws through deterministic engineering equations. At every stage, identify what is random, what has been conditioned upon, the support, and the assumptions that justify a standard formula.\n\nA rigorous written solution should not merely state a distribution name. Derive or justify its mass or density, check normalization where appropriate, then compute the requested probability or moment using the correct event.\n",
    "explorer": null,
    "checkpoints": [
      {
        "question": "When Y=X² and X can be positive or negative, why must the density transformation include two branches?",
        "choices": [
          "Both inverse values can contribute probability to the same output.",
          "The density must always be doubled.",
          "A square is a strictly increasing function on the whole real line."
        ],
        "correct": 0,
        "feedback": [
          "Correct: both roots belong to the support in this example.",
          "Only valid branches contribute; their weights need not match.",
          "The square decreases on the negative half-line."
        ]
      }
    ]
  }
];
export const sessions=data.map(s=>({...L('tutor-'+s.id,s.section,'Concept',s.title,s.body,'Guided tutoring · suggested course coverage'),explorer:s.explorer,checkpoints:s.checkpoints}));
