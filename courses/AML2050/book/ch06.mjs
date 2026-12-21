import {lesson as L,exercise as Q} from './author.mjs';
export const lessons=[
L('random-variable-language',0,'Concept','A random variable is a numerical function of an outcome',String.raw`
The probability space describes the experiment, but an engineer frequently wants a particular numerical result rather than the entire elementary outcome. A random variable assigns a real number to each outcome. For example, a manufacturing inspection may record the statuses of every tested unit; the number of defective units is a function of that complete status sequence. Several distinct sequences have the same count, and their probabilities must be added to obtain the probability of that count.

This distinction between a random variable and its distribution is essential. Two different functions on a common sample space can have the same marginal distribution and nevertheless be strongly related to each other. A single-variable distribution records how probability is allocated across the possible numerical values; it does not describe all relationships with other variables.

A discrete random variable takes values in a finite or countably infinite set with total probability one. Its probability mass function, usually abbreviated PMF, gives the probability assigned to each possible value.

$$
p_X(x)=P(X=x),\qquad p_X(x)\ge0,\qquad \sum_x p_X(x)=1.
$$

The sum runs over the support. A function satisfying these conditions on a countable support specifies a discrete distribution. The possible values need not be consecutive integers: they can include negative numbers, fractions or irregularly spaced measurements. The distinction between probability mass and the numerical value itself is important; a negative value can have a positive probability mass.

### Constructing a distribution

To derive a PMF from elementary outcomes, partition the sample space by the numerical value assigned to them. For each value, sum the masses of the outcomes in its inverse image. If the underlying outcomes are uniform, the resulting masses are ratios of counts. If the underlying outcomes are not uniform, sum their actual masses rather than simply counting them.

The CDF provides another representation that works for discrete and continuous variables alike. It records the probability that the variable is at most a specified threshold. A discrete CDF is a nondecreasing, right-continuous step function whose jumps equal the masses.

$$
F_X(t)=P(X\le t)=\sum_{x\le t}p_X(x).
$$

The CDF approaches zero as the threshold goes to negative infinity and approaches one as the threshold goes to positive infinity. At a support value a, the jump \(F(a)-F(a^-)\) is the probability of equality. This is why strict and nonstrict inequalities can make a difference in a discrete model. For example, a threshold event defined by \(X<3\) excludes the entire mass at three, whereas \(X\le3\) includes it.

These representations are complementary: the PMF makes individual probabilities visible, while the CDF is convenient for threshold questions and for checking whether all probability has been accounted for.
`),
L('expectation-meaning',7,'Concept','Expectation as a weighted average and an operator',String.raw`
For a discrete variable with a finite first absolute moment, expectation is the weighted sum of its possible values. The weights are probabilities rather than frequencies observed in one experiment. The result is a characteristic of the assumed distribution, not necessarily an attainable value of the variable.

$$
E[X]=\sum_x x p_X(x).
$$

A useful interpretation is a balance point of masses placed along a number line. If all probability mass lies in a bounded interval, the expectation lies within that interval. It may fall between support values. For example, a count with mean two and one half does not imply that any observed count can be fractional.

For a function g of the random variable, expectation can be calculated directly from the original PMF. Group together all original values that map to the same value of g, then rearrange the weighted sum. This gives the law of the unconscious statistician in the discrete setting.

$$
E[g(X)]=\sum_x g(x)p_X(x).
$$

There is no general equality between \(E[g(X)]\) and \(g(E[X])\). Nonlinear transformations change the weighting of different outcomes. This distinction is crucial for squared losses, energy models, and moments. Squaring the mean is not the same operation as averaging the squared values.

### Linearity of expectation

Linearity holds even for dependent variables when the relevant expectations exist. One way to see this is to use the joint distribution and sum over all pairs. Distribute the sum through the linear expression; the marginalization sums then produce the expectations of the individual variables.

$$
E[aX+bY+c]=aE[X]+bE[Y]+c.
$$

No independence condition is required here. In particular, if a count is the sum of indicator variables, its expected value equals the sum of their success probabilities even when the indicators are dependent. This often avoids the difficult task of first deriving the count distribution.

An indicator takes value one when its event occurs and zero otherwise. Its expectation equals the event probability. By representing a complicated count as a sum of simple indicators, one can calculate expected quantities such as the number of failed components, matches or occupied bins. Dependence becomes important when computing variance or the full distribution, but not for this linear calculation.

For infinite supports, existence deserves attention. Absolute summability of the first moment permits standard rearrangements. A distribution may be normalized while its expectation is infinite or undefined. Probability mass summing to one does not guarantee every weighted moment is finite.
`),
L('variance-develop',7,'Theorem','Variance, spread and optimal constant prediction',String.raw`
The mean locates the center of a distribution but does not describe how widely the variable fluctuates. Two variables with the same mean can have very different chances of large deviations. Variance measures the expected squared displacement from the mean, provided the second moment exists.

$$
\operatorname{Var}(X)=E[(X-\mu)^2]
=E[X^2]-\mu^2,\qquad \mu=E[X].
$$

The second equality follows by expanding the square and using linearity. The original definition makes nonnegativity obvious, while the moment formula is often easier to compute. A negative calculated variance indicates an arithmetic or modeling error. Variance has squared units; its nonnegative square root, the standard deviation, has the same units as the original variable.

Adding a constant shifts the distribution without changing its spread. Multiplying by a factor scales every centered deviation by that factor; therefore variance scales by its square. This is a useful way to convert units. If a length is converted from meters to centimeters, its variance is multiplied by ten thousand, not one hundred.

$$
\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X).
$$

### The best constant under squared loss

For a constant prediction a, write \(X-a=(X-\mu)+(\mu-a)\). Expand the square and use that the mean centered deviation is zero. The cross term disappears, leaving

$$
E[(X-a)^2]=\operatorname{Var}(X)+(\mu-a)^2.
$$

This identity proves that the mean uniquely minimizes expected squared error among constants, and the minimum error is the variance. It gives the mean an operational meaning rather than treating it as an arbitrary averaging convention. Other loss functions can lead to different optimal summaries; the claim here is specifically about squared loss.

For sums of random variables, expand the square of the centered sum. The covariance terms describe how deviations occur together. Under independence and finite second moments, these cross terms vanish, so variances add. Without independence, dropping them is generally invalid. Zero covariance suffices for variance addition but does not imply independence.

### A bound on deviations

As supporting theory, for any nonnegative variable Z and positive threshold a, the inequality \(Z\ge a\,1_{\{Z\ge a\}}\) gives \(P(Z\ge a)\le E[Z]/a\). Apply it to the squared centered variable to obtain Chebyshev's bound.

$$
P(|X-\mu|\ge r)\le\frac{\operatorname{Var}(X)}{r^2},
\qquad r>0.
$$

This bound uses no distribution-specific shape assumption. It may be loose, but it provides a guaranteed upper bound based solely on a finite variance. It is a supplementary result unless prescribed by the instructor.
`),
L('bernoulli-binomial',11,'Derivation','The Bernoulli and binomial models from repeated trials',String.raw`
A Bernoulli variable records the success indicator for a single trial. If the success probability is p, the support is zero and one. Its expectation is p because the one outcome contributes p and the zero outcome contributes nothing. Since the square of an indicator equals itself, its second moment is also p, giving variance p(1−p).

The binomial model describes the count of successes in n mutually independent Bernoulli trials with the same success probability. Each binary pattern containing k successes has probability \(p^k(1-p)^{n-k}\), since independence gives the product and every pattern of that count has the same factors. There are \(\binom nk\) such patterns, so summing their disjoint probabilities yields

$$
P(X=k)=\binom nk p^k(1-p)^{n-k},\qquad k=0,\ldots,n.
$$

Normalization follows from the binomial theorem. Alternatively, the disjoint count classes cover every possible trial pattern. The expectation is np by writing the count as the sum of n indicators. Independence makes their covariance terms zero, so the variance is np(1−p).

These derivations show exactly when the formula applies. If probabilities differ across independent trials, the sum is not generally binomial, though its expectation is the sum of the individual probabilities. If trials are dependent but have common marginal probability p, the expectation is still np but the binomial mass and variance may fail. Sampling without replacement usually introduces dependence and uses a different count model.

### Behavior and parameter interpretation

For fixed n, increasing p shifts the typical count upward. The variance is largest at p=1/2 and becomes zero at p=0 or one because every trial is then deterministic. For fixed p strictly between zero and one, increasing n increases both mean and variance, but the standard deviation of the fraction X/n decreases like the reciprocal square root of n. This explains why a sample proportion can become more concentrated even as the raw count fluctuates over a wider absolute range.

For a threshold question, sum masses over the relevant integer values. For at least one success, the complement contains exactly zero successes and gives \(1-(1-p)^n\). The CDF is a partial sum of the PMF; there is no need to assume a continuous density for an exact discrete calculation.
`),
L('poisson-geometric',13,'Concept','Rare events, waiting counts and sampling distinctions',String.raw`
The Poisson distribution assigns mass to every nonnegative integer using a positive parameter lambda. Its normalization follows from the exponential power series.

$$
P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!},
\qquad k=0,1,2,\ldots
$$

The parameter represents the expected count in the specified observation window. To derive the expectation, multiply the mass by k, cancel k against its factorial and shift the summation index. The remaining series is the exponential series, so the result is lambda. The factorial second moment similarly uses k(k−1) to cancel the first two factorial factors, giving lambda squared. Since \(X^2=X(X-1)+X\), the variance is lambda.

A useful recurrence is \(p(k+1)/p(k)=\lambda/(k+1)\). It gives a numerically efficient way to build masses from \(p(0)=e^{-\lambda}\) without directly computing huge factorials. It also reveals the behavior of the PMF: masses increase while the ratio exceeds one and decrease after it falls below one. If lambda is an integer, two adjacent modes tie; otherwise the integer part is the mode.

The binomial-to-Poisson limit explains the common rare-event approximation: many independent trials, small individual success probabilities, and approximately fixed expected count. A Poisson model is not automatically justified for every count merely because the mean is known. Clustering, changing rates and dependence can invalidate the assumed distribution.

### Supplementary distributions

A geometric waiting variable counts the trial on which the first success occurs, assuming independent equal-probability trials. Its support begins at one in this convention, and the mass at k is \((1-p)^{k-1}p\). The tail probability that more than k trials are needed is \((1-p)^k\). Some textbooks use the number of failures before the first success instead, shifting the support and mean by one. State the convention.

For sampling without replacement, the hypergeometric count uses combinations of property-bearing and other items, as derived in Chapter 4. Its mean still follows from indicator linearity. Its variance is smaller than the corresponding independent binomial model because success indicators are negatively correlated in the simple uniform sampling model.

These supplementary cases sharpen method selection. Ask whether the model counts successes in a fixed number of trials, events in an observation window, trials until a first success, or successes in a finite sample without replacement. The random variable's definition determines the support and assumptions before any distribution formula is selected.
`),
L('example-pmf-normalize',4,'Worked example','Normalize an unknown discrete mass function',String.raw`Problem: A variable has support 1,2,3 and masses proportional to the square of its value. Find the normalization and the probability of at least two.

Write \(p(k)=ck^2\). Normalization gives \(c(1+4+9)=1\), hence c=1/14. The desired event contains values two and three, giving \(13/14\).

The masses are nonnegative and sum to one, so the candidate is valid. The CDF jumps by 1/14, 4/14 and 9/14 at the three support values. A proportionality statement alone does not specify a PMF until the normalization is imposed.`),
L('example-transform-pmf',4,'Worked example','Transform a discrete variable with merged outcomes',String.raw`Problem: X takes −2,−1,1,2 with probabilities 0.1,0.2,0.3,0.4. Find the PMF of \(Y=X^2\).

The inverse image of Y=1 consists of −1 and 1; add their masses to get 0.5. The inverse image of Y=4 consists of −2 and 2, also total 0.5. There are no other values.

Thus the transformed variable has mean \(1(0.5)+4(0.5)=2.5\). Verify directly from the original distribution: \(E[X^2]=4(.1+.4)+1(.2+.3)=2.5\). A transformation can merge support points; one must add, not choose only one preimage.`),
L('example-cdf',4,'Worked example','Read strict and nonstrict events from a CDF',String.raw`Problem: A discrete variable has masses 0.2 at zero, 0.3 at two and 0.5 at five. Find P(0<X≤2) and P(X<2).

The CDF values are F(0)=0.2, F(2)=0.5 and F(5)=1. The first event subtracts the probability up through zero from the probability up through two, giving 0.3. The second uses the left limit at two, giving 0.2.

The difference between F(2) and F(2⁻) is exactly the mass 0.3 at two. In a discrete problem the inequality direction is not a cosmetic detail; a threshold can exclude a positive amount of probability.`),
L('example-expectation-indicator',7,'Worked example','Expected occupied bins without deriving a distribution',String.raw`Problem: Four independent balls are assigned uniformly to three labelled bins. Find the expected number of occupied bins.

For each bin i define an indicator of being occupied. Its probability of remaining empty is \((2/3)^4\), since every ball independently avoids it. Therefore each indicator has expectation \(1-(2/3)^4\).

$$
E[N]=3\left(1-\frac{16}{81}\right)=\frac{65}{27}.
$$

The occupancy indicators are dependent, but expectation is linear without independence. The result lies between one and three as required. Deriving the entire distribution of the number occupied is unnecessary for this expectation calculation.`),
L('example-variance-units',7,'Worked example','Calculate and rescale a variance',String.raw`Problem: X takes values 0 and 4 with equal probability, measured in meters. Find its mean and variance, then those of \(Y=100X+10\) measured in centimeters with an offset.

The mean is two meters, and the second moment is eight square meters. Therefore variance is four square meters. Linearity gives the transformed mean 210 centimeters, and variance scaling gives 40,000 square centimeters.

Its standard deviation is 200 centimeters, the converted two-meter standard deviation. The additive offset shifts the mean but has no effect on centered deviations. Using a factor of 100 rather than its square for variance would be dimensionally inconsistent.`),
L('example-binomial-tail',11,'Worked example','At least one success via a complement',String.raw`Problem: A procedure independently succeeds on each of six attempts with probability 0.25. Find the probability of at least one success and the expected number.

Let X be the binomial count. The probability of no success is \((3/4)^6=729/4096\). Hence the desired probability is \(3367/4096\). The mean is \(6/4=1.5\).

The probability of at least one success is not the expected count. The expectation can exceed one because it is measured in successes, whereas a probability cannot exceed one. The complement approach avoids summing six positive-count masses.`),
L('example-nonidentical',11,'Worked example','Independent trials with unequal success probabilities',String.raw`Problem: Two independent indicators have probabilities 0.2 and 0.8. Find the distribution of their sum.

Zero successes has probability \(0.8(0.2)=0.16\). Two successes also has probability \(0.2(0.8)=0.16\). One success has probability 0.68 from the two disjoint mixed patterns. The masses sum to one.

The mean is one, and the variance is \(0.2(0.8)+0.8(0.2)=0.32\). A binomial model with n=2,p=0.5 would instead give masses 0.25,0.5,0.25 and variance 0.5. Equal mean is not sufficient to replace one distribution by another.`),
L('example-poisson-tail',13,'Worked example','Poisson thresholds from adjacent masses',String.raw`Problem: A modeled count has Poisson parameter three. Find the probability of at least two events.

The zero and one masses are \(e^{-3}\) and \(3e^{-3}\). Their sum is the probability below two. Hence

$$
P(X\ge2)=1-4e^{-3}\approx0.801.
$$

The expectation and variance are both three. For numerical work, successive masses can be generated by multiplying the previous one by \(3/(k+1)\). The result is consistent with the mean being larger than the threshold, but the mean alone would not determine this probability without the Poisson model.`),
L('example-geometric',13,'Worked example','A waiting count and its tail',String.raw`Problem: Independent attempts succeed with probability 0.2. Let T count trials up to and including the first success. Find P(T>4), P(T=5), and the expected trial count.

No success in the first four attempts has probability \(0.8^4\). First success on attempt five additionally requires success next, giving \(0.8^4(0.2)\). The mean is \(1/0.2=5\), using the geometric series tail-sum identity.

The two requested probabilities differ by the probability of eventually succeeding on the fifth attempt rather than later. The count starts at one; a count of failures before success would have mean four. The distinction is a convention, not a different experiment.`),
L('example-hypergeom-mean',13,'Worked example','Mean under sampling without replacement',String.raw`Problem: Draw four distinct objects uniformly from a population of ten with three defective. Find the expected number of defects without evaluating its full PMF.

For each of the four draw positions, the marginal probability of a defect is 3/10 by symmetry. The defect count is the sum of the four indicators.

$$
E[X]=4\frac3{10}=\frac65.
$$

The draws are dependent, but their dependence is irrelevant to the expectation calculation. A binomial count with n=4,p=0.3 has the same mean but a different distribution and variance. The result illustrates why linearity is stronger and more general than an assumption of independent trials.`)
];
export const exercises=[
Q("normalize","Numerical","Foundation",3,"A PMF is p(k)=c k for k=1,2,3. Find c.","Sum the masses.","c=1/6."),
Q("cdf","Numerical","Foundation",3,"Masses .2 at 1 and .8 at 4: find F(2).","Sum values at most 2.","0.2."),
Q("jump","Proof","Intermediate",4,"Show a discrete CDF jump at a equals P(X=a).","Subtract the left limit from F(a).","P(X≤a)−P(X<a)=P(X=a)."),
Q("expected","Numerical","Foundation",3,"X is −1 or 3 with equal masses. Find E[X].","Weighted average.","1."),
Q("second","Numerical","Intermediate",4,"For the same X, find E[X²] and variance.","Square values before averaging.","E[X²]=5; variance=4."),
Q("nonlinear","Conceptual","Intermediate",4,"Give a counterexample to E[X²]=(E[X])².","Use a nonconstant variable.","Fair X=±1 has E[X²]=1 and E[X]=0."),
Q("linearity","Proof","Intermediate",5,"Why does expectation of a sum not require independence?","Use a joint weighted sum.","Distribute the sum and marginalize each term separately."),
Q("indicator","Proof","Foundation",3,"Prove E[1_A]=P(A).","The indicator is zero or one.","0·P(Aᶜ)+1·P(A)=P(A)."),
Q("variance","Derivation","Intermediate",4,"Derive Var(X)=E[X²]−E[X]².","Expand the centered square.","Linearity gives E[X²]−2μE[X]+μ²=E[X²]−μ²."),
Q("scale","Proof","Intermediate",4,"Prove Var(aX+b)=a²Var(X).","Center the transformed variable.","aX+b−E[aX+b]=a(X−E[X]); square and average."),
Q("prediction","Proof","Advanced",5,"Find the constant minimizing expected squared prediction error.","Expand around the mean.","E[(X−a)²]=Var(X)+(μ−a)²; unique minimizer a=μ."),
Q("bern","Numerical","Foundation",3,"Find mean and variance of Bernoulli(.3).","Use I²=I.","Mean .3, variance .21."),
Q("binomial","Numerical","Intermediate",4,"For Binomial(4,.5), find P(X=2).","Choose two success positions.","6/16=3/8."),
Q("binomial-tail","Numerical","Intermediate",4,"For Binomial(5,.2), find P(X≥1).","Complement zero.","1−.8⁵=.67232."),
Q("binomial-mean","Derivation","Intermediate",5,"Derive the binomial mean and variance from indicators.","Use linearity and independence.","Sum n means p and n variances p(1−p), giving np and np(1−p)."),
Q("poisson","Numerical","Intermediate",4,"For Poisson(2), find P(X=3).","Use the mass formula.","\\(\\frac43e^{-2}\\)."),
Q("poisson-mean","Proof","Advanced",5,"Derive the Poisson expectation from its series.","Cancel k with k! and shift.","\\(\\sum_{k\\ge1}ke^{-\\lambda}\\lambda^k/k!=\\lambda e^{-\\lambda}\\sum_{j\\ge0}\\lambda^j/j!=\\lambda\\)."),
Q("geometric","Numerical","Intermediate",4,"With independent success probability .25, find P(T>3) for trial count T to first success.","No successes in first three.",".75³."),
Q("dependent","Conceptual","Advanced",4,"Does common marginal success p suffice for a binomial count?","Check joint patterns.","No; dependence may change the mass and variance, though mean remains np."),
Q("bound","Proof","Advanced",5,"Derive the deviation bound P(|X−μ|≥r)≤Var(X)/r².","Apply Markov’s inequality to the squared deviation.","Since (X−μ)²≥r² on the event, its expectation is at least r² times that probability.")
];
