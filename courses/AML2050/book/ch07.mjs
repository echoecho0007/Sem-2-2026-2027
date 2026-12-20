import {lesson as L,exercise as Q} from './author.mjs';
export const lessons=[
L('continuous-model',0,'Concept','From discrete masses to continuous probability',String.raw`
A measurement such as time, length or temperature may be modeled by a real-valued variable with no individual point carrying positive probability. Instead of assigning probabilities to isolated values, a continuous model assigns probabilities to intervals. The probability density describes how the mass is distributed per unit of the measurement. The cumulative distribution describes the total mass accumulated below a threshold.

An absolutely continuous random variable has a nonnegative integrable function \(f_X\) whose integral over the real line is one. Its probability over a measurable set is the integral of that function over the set. For an interval,

$$
P(a<X\le b)=\int_a^b f_X(x)\,dx.
$$

The density is not itself the probability of equality. A density can exceed one, for example when a uniform distribution is concentrated in an interval shorter than one measurement unit. What must remain between zero and one is the area under the density over an event. The density's units are the reciprocal of the variable's units; probability has no units. Changing from meters to centimeters changes numerical density heights because the horizontal coordinate is rescaled, but interval probabilities remain unchanged.

Because the integral over a singleton is zero, the distinction between strict and nonstrict interval endpoints disappears for a continuous density. This is different from the discrete distributions of Chapter 6. It is not true for every random variable: mixed distributions can include both atoms and a continuous part. The present chapter focuses on absolutely continuous distributions.

### CDF and density

The cumulative distribution is

$$
F_X(x)=\int_{-\infty}^x f_X(t)\,dt.
$$

It is nondecreasing and continuous, tends to zero and one at the two ends of the real line, and has derivative equal to the density wherever the fundamental theorem applies (almost everywhere in general). For a differentiable CDF the derivative offers a convenient way to recover the density, but isolated points of nondifferentiability do not prevent a valid continuous distribution. Changing a density at finitely many points does not change its interval integrals.

To check a candidate density, verify nonnegativity throughout its stated support, integrate over that support to verify total mass one, and set it to zero elsewhere. To check a candidate CDF, verify monotonicity, endpoint limits and continuity for an absolutely continuous model. When differentiating a piecewise CDF, check that there are no unaccounted jumps. A jump would represent a point mass, not an ordinary density contribution.

A plot of the density communicates local concentration, whereas a plot of the CDF directly answers threshold questions. A narrow high peak can have smaller probability than a broad low region; always compare areas, not only heights.
`),
L('continuous-moments',4,'Derivation','Continuous expectations, moments and dimensions',String.raw`
The continuous expectation is the integral analogue of a weighted sum. For a variable with finite absolute first moment, multiply each numerical value by the density and integrate.

$$
E[X]=\int_{-\infty}^{\infty}x f_X(x)\,dx,
\qquad E[g(X)]=\int_{-\infty}^{\infty}g(x)f_X(x)\,dx.
$$

The second identity is a change-of-variable viewpoint: averaging a transformed quantity uses the original distribution as the weight. It is often simpler than first finding the transformed density. For example, to compute mean energy proportional to squared velocity, integrate the square of velocity against its density, rather than squaring the mean velocity.

Variance is still the expectation of squared centered deviation. Expanding the square gives the same moment identity as for discrete variables. Its properties depend on linearity of integration rather than the discreteness of the distribution.

$$
\operatorname{Var}(X)=\int(x-\mu)^2f_X(x)\,dx
=\int x^2f_X(x)\,dx-\mu^2.
$$

A normalized density need not have a finite mean or variance. The integral of f may converge while the integral of \(|x|f(x)\) diverges. Heavy tails are particularly important in this regard. A symmetric density with divergent positive and negative contributions does not automatically have a well-defined expectation of zero; a symmetric principal-value cancellation is not the same as absolute convergence.

### Units and transformations

If Y=aX+b with a nonzero constant, its numerical scale changes by \(|a|\). Mean transforms affinely and variance by the square of a. Density must compensate for horizontal scaling: it transforms as \(f_Y(y)=f_X((y-b)/a)/|a|\). The absolute value arises because a negative scale reverses interval orientation. The transformed density integrates to one regardless of the sign of a.

For a continuous variable with finite second moment, the best constant prediction under squared error is again the mean. The proof expands the square around the expectation and uses the vanishing cross term. This is a structural result shared by discrete and continuous models. Its meaning is an average error criterion, not a claim that individual observations will be close to the mean.

When doing an improper integral, check convergence before applying formulas that assume finite moments. For bounded support, polynomial moments are automatically finite. For exponential tails, any fixed nonnegative integer power remains integrable. For power-law tails, the exponent determines which moments exist.
`),
L('uniform-exponential',8,'Concept','Uniform and exponential distributions as different modeling assumptions',String.raw`
A uniform distribution on \([a,b]\), with a strictly less than b, assigns equal probability to intervals of equal length within its support. The density is constant there, and normalization determines its height.

$$
f(x)=\frac1{b-a}\quad(a<x<b),\qquad
F(x)=\frac{x-a}{b-a}\quad(a\le x\le b).
$$

Outside the support the density is zero and the CDF is respectively zero or one. The mean is the midpoint by symmetry; evaluating the second moment or integrating the centered square yields variance \((b-a)^2/12\). The uniform distribution is a model of constant density over a specified range, not a universal representation of ignorance. If a nonlinear transformation is applied, equal-length intervals in the new coordinate may no longer carry equal probability.

An exponential model instead describes a nonnegative duration with a constant hazard rate. For rate \(\lambda>0\), its density is \(\lambda e^{-\lambda t}\) and survival function \(S(t)=P(X>t)=e^{-\lambda t}\) for nonnegative t. Differentiate the survival function to obtain the density with a negative sign. The rate has units inverse time.

### Memorylessness

For positive s and t,

$$
P(X>s+t\mid X>s)=\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}.
$$

The conditional distribution of additional duration after surviving s is the same as the original duration distribution. This property is specific to the constant-rate idealization. It does not imply that every physical component has no aging; the model must be checked against the process. A changing hazard can represent wear or other time-dependent effects and generally destroys memorylessness.

The mean is \(1/\lambda\) and variance \(1/\lambda^2\), as shown by integration by parts in the existing supplementary derivation. The median solves survival equal to one half and is \(\ln2/\lambda\), smaller than the mean. This difference reflects the right-skewed distribution. The mean is not the point splitting probability into equal halves.

For a nonnegative variable, a useful identity expresses its mean as the integral of its survival probability. It follows from writing each nonnegative value as the length of the interval below it and interchanging nonnegative integrals. For the exponential model, it immediately yields the mean from the integral of an exponential survival curve.

$$
E[X]=\int_0^\infty P(X>t)\,dt.
$$

This identity also clarifies the physical meaning of the survival curve: its area measures mean duration, not total probability. Its horizontal axis has duration units while its vertical axis is dimensionless.
`),
L('normal-theory',11,'Concept','The normal model, standardization and quantiles',String.raw`
A normal distribution is specified by a location parameter \(\mu\) and a positive scale parameter \(\sigma\). Its density is proportional to a Gaussian function of the squared standardized deviation.

$$
f_X(x)=\frac1{\sigma\sqrt{2\pi}}
\exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right).
$$

The normalization follows from the Gaussian integral. Squaring the integral of \(e^{-z^2/2}\) over the line converts it into a nonnegative double integral over the plane. Polar coordinates separate the angular integral, equal to \(2\pi\), from a radial integral equal to one. Taking the positive square root gives \(\sqrt{2\pi}\). This explains the normalization constant instead of treating it as an unexplained number.

The density is symmetric around the mean. Symmetry gives mean \(\mu\), and the centered second moment can be found by integration by parts after standardization. Let \(Z=(X-\mu)/\sigma\); its density has mean zero and variance one. The odd first-moment integrand integrates to zero, while the second-moment integral equals the normalization integral because the derivative of \(e^{-z^2/2}\) is \(-ze^{-z^2/2}\).

### Standardization

The standardized variable measures deviation in units of standard deviation. The probability between two physical thresholds equals the probability between the corresponding standardized thresholds. Write the standard normal CDF as \(\Phi\).

$$
P(a<X\le b)=\Phi\left(\frac{b-\mu}{\sigma}\right)
-\Phi\left(\frac{a-\mu}{\sigma}\right).
$$

Since the standard density is even, \(\Phi(-z)=1-\Phi(z)\). This symmetry is useful when a table lists only positive standardized values. The CDF has no elementary antiderivative, so numerical values are normally obtained from a table or suitable numerical function. An exact answer in terms of \(\Phi\) is valid when no table is supplied.

A quantile is a threshold corresponding to a specified cumulative probability. For a normal distribution, convert the standard normal quantile back by multiplying by the scale and adding the mean. Do not multiply a cumulative probability itself by the scale; probability and physical threshold are different kinds of quantities.

### Modeling limitations

A normal model extends over the entire real line. If the physical variable cannot be negative, a normal approximation may be reasonable only when negative modeled probability is negligible for the intended application. A strongly skewed or bounded process may require a different distribution. A bell-shaped plot alone is not a proof of normality. The model is valuable because many measurement errors and aggregated effects are approximately normal under suitable assumptions, but advanced limit-theorem justification is supplementary to the introductory course plan.
`),
L('transformation-theory',13,'Derivation','Transforming continuous variables without losing probability mass',String.raw`
Let \(Y=g(X)\). The safest general starting point is the cumulative distribution \(F_Y(y)=P(g(X)\le y)\). Determine the subset of original x-values satisfying the inequality and integrate the original density over it. This approach works whether g is increasing, decreasing or nonmonotone, and it forces the support of the new variable to be identified explicitly.

When g is strictly increasing and differentiable with an appropriate inverse, the event \(g(X)\le y\) corresponds to \(X\le g^{-1}(y)\). Differentiating the CDF gives the inverse-derivative formula. For a decreasing map the inequality reverses, which accounts for an absolute value.

$$
f_Y(y)=f_X(g^{-1}(y))
\left|\frac{d}{dy}g^{-1}(y)\right|.
$$

For a map with several differentiable inverse branches, add their contributions over every admissible preimage. This follows from partitioning the original support into intervals where the map is one-to-one. The derivative factor converts a small interval in the new coordinate into the corresponding interval length in the original coordinate. It is the one-dimensional Jacobian of the transformation.

For a squaring transformation, both positive and negative original values can contribute to the same positive new value. Forgetting one branch undercounts mass. At a stationary point of g, the inverse derivative can become unbounded, producing an integrable singularity in the new density. The CDF method is particularly helpful around such points because it computes the probability before differentiating.

### Choosing the appropriate representation

If the problem asks for a probability involving a transformed variable, it may be simpler to translate the inequality back to the original variable than to derive a whole new density. If the problem asks for a moment of the transformation, use the expectation-of-a-function identity. Deriving a new density is most useful when the distribution itself is requested or many subsequent probability calculations depend on it.

After deriving a transformed density, check support, nonnegativity and normalization. Verify a simple moment by integrating in the original variable if possible. These checks detect missing branches and wrong inverse-derivative signs.

The same change-of-variable principle appears throughout engineering mathematics. Fourier transform scaling introduces a reciprocal factor because changing the spatial variable changes the integration measure. In conservation-law models, changing coordinate or cross-sectional area likewise changes the relationship between density and total stored quantity. The unifying lesson is that a density transforms with the measure, not simply by substituting a new numerical coordinate into an old formula.
`),
L('example-normalize',4,'Worked example','Normalize a polynomial density and compute a threshold',String.raw`Problem: A density equals \(cx\) on \(0<x<2\) and zero elsewhere. Find c and P(X>1).

Normalization gives \(c\int_0^2x\,dx=2c=1\), so c=1/2. Integrate over the requested region:

$$
P(X>1)=\int_1^2\frac x2\,dx=\frac34.
$$

The CDF within the support is \(x^2/4\). Evaluating it at one and taking the complement verifies the answer. The density is nonnegative, and its total integral is one. The numerical height at two is one, but the probability of equality at two is still zero.`),
L('example-piecewise-cdf',4,'Worked example','Build a density from a continuous CDF',String.raw`Problem: Let F(x)=0 for x≤0, \(F(x)=x^3/8\) for 0<x<2, and F(x)=1 for x≥2. Find the density and P(1<X≤1.5).

The CDF is continuous at both joins and nondecreasing. Differentiate inside the support to get \(f(x)=3x^2/8\), zero outside. The requested probability is

$$
F(1.5)-F(1)=\frac{27}{64}-\frac18=\frac{19}{64}.
$$

Integrating the density on that interval produces the same value. No atom is present at either join because there is no jump. The derivative need not match the outside derivative at two; the density may be discontinuous while the CDF remains continuous.`),
L('example-moments',4,'Worked example','Compute moments from a triangular density',String.raw`Problem: A variable has density \(2x\) for 0<x<1. Find mean and variance.

The density integrates to one. Multiply by x and integrate for the mean; multiply by x² and integrate for the second moment.

$$
E[X]=2\int_0^1x^2dx=\frac23,\qquad
E[X^2]=2\int_0^1x^3dx=\frac12,\qquad
\operatorname{Var}(X)=\frac1{18}.
$$

The mean exceeds the midpoint one half because density is greater near the upper endpoint. The variance is positive and has squared units. Squaring the expectation alone would give 4/9, which is not the second moment.`),
L('example-heavy-tail',4,'Worked example','A valid density with divergent mean',String.raw`Problem: Consider \(f(x)=1/x^2\) for x≥1, zero elsewhere. Is it a valid density and does it have a finite mean?

Its integral from one to infinity is one, so it is a valid nonnegative density. The mean integral is

$$
\int_1^\infty x\frac1{x^2}\,dx
=\int_1^\infty\frac{dx}{x}=\infty.
$$

The distribution is well defined despite its infinite mean. This illustrates why moment existence must be checked before applying variance or expectation identities requiring finite quantities. Normalization alone does not guarantee that the tail decays rapidly enough for all moments.`),
L('example-uniform',8,'Worked example','Uniform calibration error and interval probability',String.raw`Problem: A modeled calibration error is uniform on [−0.2,0.2] mm. Find the probability its magnitude is at most 0.05 mm, mean and standard deviation.

The favorable interval has length 0.1 mm out of a total width 0.4 mm, giving probability one quarter. Symmetry gives mean zero. The variance is \(0.4^2/12\) square millimeters, and standard deviation is \(0.4/\sqrt{12}\) mm.

The density height is 2.5 per millimeter, larger than one, which is entirely valid. Multiplying height by the support length returns total probability one. This example separates density units from probability values.`),
L('example-memoryless',8,'Worked example','Use exponential residual duration correctly',String.raw`Problem: A modeled lifetime has mean 200 hours and is exponential. Given survival for 150 hours, find the probability it survives at least another 100 hours.

The rate is \(1/200\) per hour. Memorylessness gives the residual survival probability \(e^{-100/200}=e^{-1/2}\). A direct check computes the ratio \(e^{-250/200}/e^{-150/200}\), giving the same result.

This calculation depends on the constant-rate model. It would not generally hold for a lifetime distribution with increasing hazard. The elapsed 150 hours is evidence of survival, not an amount to subtract from the mean in this particular model.`),
L('example-exponential-quantile',8,'Worked example','Determine a time threshold for a reliability requirement',String.raw`Problem: A duration is exponential with rate 0.04 per minute. Find t so that 90 percent of durations exceed t.

Set survival equal to 0.9 and solve:

$$
e^{-0.04t}=0.9,\qquad
t=-\frac{\ln0.9}{0.04}\approx2.63\ {\rm minutes}.
$$

The mean is 25 minutes, much larger than this threshold because requiring 90 percent to exceed it asks for a low quantile. The answer is positive because the logarithm of 0.9 is negative. A probability requirement must be translated into the correct CDF or survival equation before inversion.`),
L('example-normal-standard',11,'Worked example','Standardize two measurement limits',String.raw`Problem: X is normal with mean 50 and standard deviation 4. Express P(46<X<58) in standard-normal terms.

The lower standardized threshold is −1 and upper is 2. Therefore

$$
P(46<X<58)=\Phi(2)-\Phi(-1)
=\Phi(2)+\Phi(1)-1.
$$

Using standard normal values gives about 0.819. The event is asymmetric around the mean, so doubling a one-sided probability around zero would not be correct. The standardized bounds are dimensionless, while the original thresholds have the measurement's units. The same procedure works for arbitrary location and positive scale.`),
L('example-normal-quantile',11,'Worked example','Convert a standardized quantile into a physical threshold',String.raw`Problem: X is normal with mean 100 and standard deviation 6. Find the threshold whose upper-tail probability is 0.05, using \(z_{0.95}\approx1.645\).

An upper-tail probability 0.05 corresponds to cumulative probability 0.95. Transform back from the standard normal quantile.

$$
x_*=100+6(1.645)=109.87.
$$

The threshold is above the mean, as expected for a small upper tail. The number 0.95 is a probability, whereas 1.645 is a standardized coordinate; substituting 0.95 into the affine back-transformation would confuse these quantities. The answer is approximate because the supplied quantile is rounded.`),
L('example-transform',13,'Worked example','A monotone nonlinear transformation',String.raw`Problem: X is uniform on (0,1), and Y=−ln X. Find its distribution.

For y≥0, the event \(-\ln X\le y\) is equivalent to \(X\ge e^{-y}\), because the map is decreasing. Uniformity gives

$$
F_Y(y)=1-e^{-y},\qquad f_Y(y)=e^{-y}\quad(y>0).
$$

For negative y the CDF is zero. Thus Y is exponential of rate one. The derived density integrates to one. The inverse-derivative method gives the same density by using \(x=e^{-y}\) and the absolute derivative. This example shows that uniformity is not preserved under a nonlinear transformation.`)
];
export const exercises=[
Q("density","Conceptual","Foundation",3,"Can a continuous probability density exceed one?","Distinguish area from height.","Yes; only interval integrals must be probabilities. A uniform density on (0,1/2) has height 2."),
Q("normalize","Numerical","Foundation",3,"Normalize f(x)=c on (2,5).","The total area is three times c.","c=1/3."),
Q("point","Conceptual","Foundation",3,"For an absolutely continuous X, what is P(X=a)?","Integrate over a singleton.","Zero."),
Q("cdf","Numerical","Intermediate",4,"For f(x)=3x² on (0,1), find F(x) inside the support.","Integrate from zero.","F(x)=x³."),
Q("interval","Numerical","Intermediate",4,"For that density find P(1/2<X<1).","Use the CDF.","1−1/8=7/8."),
Q("moment","Numerical","Intermediate",4,"Compute the mean of f(x)=3x² on (0,1).","Multiply by x before integrating.","3∫₀¹x³dx=3/4."),
Q("variance","Numerical","Intermediate",5,"Compute its variance.","Find the second moment 3/5.","3/5−9/16=3/80."),
Q("uniform","Numerical","Foundation",3,"Find mean and variance of Uniform(2,8).","Use midpoint and width.","Mean 5, variance 36/12=3."),
Q("uniform-area","Numerical","Foundation",3,"For Uniform(−1,3), find P(0<X<2).","Compare lengths.","2/4=1/2."),
Q("exponential","Numerical","Intermediate",4,"An exponential variable has rate 0.2. Find P(X>3).","Use survival.","\\(e^{-0.6}\\)."),
Q("memoryless","Proof","Intermediate",5,"Prove the exponential memoryless identity.","Use the ratio of survival probabilities.","\\(e^{-\\lambda(s+t)}/e^{-\\lambda s}=e^{-\\lambda t}\\)."),
Q("exponential-mean","Derivation","Intermediate",5,"Derive the exponential mean by integrating its survival function.","Integrate from zero to infinity.","\\(\\int_0^\\infty e^{-\\lambda t}dt=1/\\lambda\\)."),
Q("median","Numerical","Intermediate",4,"Find the median of Exponential(λ).","Set survival to one half.","\\(\\ln2/\\lambda\\)."),
Q("normal","Numerical","Intermediate",4,"If X~N(20,3²), express P(17<X<26) using Φ.","Standardize both endpoints.","\\(\\Phi(2)-\\Phi(-1)\\)."),
Q("symmetry","Proof","Intermediate",4,"Prove Φ(−z)=1−Φ(z).","Use evenness of the standard density.","Change variables t→−t in the integral to −z, obtaining the upper tail beyond z."),
Q("normal-scale","Conceptual","Intermediate",3,"What happens to normal density height and spread if σ doubles?","Inspect its normalization and standardized coordinate.","The peak halves and horizontal spread doubles, preserving total area."),
Q("transform-linear","Derivation","Intermediate",5,"Derive the density of Y=aX+b for a≠0.","Use CDF and consider both signs of a.","\\(f_Y(y)=f_X((y-b)/a)/|a|\\)."),
Q("transform-square","Numerical","Advanced",6,"X is uniform on (−1,1), Y=X². Find F_Y(y) for 0≤y≤1.","Use both inverse branches.","\\(P(-\\sqrt y\\le X\\le\\sqrt y)=\\sqrt y\\); density \\(1/(2\\sqrt y)\\) inside support."),
Q("tail","Conceptual","Advanced",4,"Why does a normalized heavy-tailed density not guarantee finite expectation?","Compare integrability of f and |x|f.","Multiplying by |x| can make a convergent integral divergent; f(x)=x⁻² for x≥1 is an example."),
Q("units","Engineering application","Intermediate",4,"If time is measured in seconds, what are the units of its density and variance?","Use dimensional consistency.","Density s⁻¹ and variance s².")
];
