import {lesson as L} from '../book/author.mjs';
const data=[
  {
    "id": "random-mapping",
    "section": 0,
    "title": "Session 1 · A random variable is a function, not an outcome",
    "body": "\n### Follow the information from outcome to number\n\nAn experiment selects three independently tested components, each failing with probability p. An elementary outcome records which components fail, not merely how many. Define X to be the number of failures. Then X maps every elementary outcome to one of the numbers 0,1,2,3. Several distinct outcomes can have the same X value. The probability mass function gathers their probabilities:\n\n$$\np_X(k)=P(X=k)=\\sum_{\\omega:X(\\omega)=k}P(\\{\\omega\\}).\n$$\n\nFor p=1/2, the eight elementary outcomes are equally likely. Exactly one failure corresponds to three outcomes, so its mass is 3/8. The count is not uniform despite having four possible values. For a countably infinite support, the sum of all masses is still one by countable additivity. Conversely, any nonnegative masses summing to one define a discrete law.\n\nThe cumulative distribution function is the probability of a lower-tail event, \\(F_X(x)=P(X\\le x)\\). It is defined for every real x, including values outside the support. For a discrete law it increases by exactly the mass at each atom. In general \\(P(X=x)=F_X(x)-F_X(x^-)\\), where the left limit is approached from smaller arguments. The use of a left limit matters when the support is not a consecutive sequence of integers.\n\n### Decode a cumulative distribution\n\nSuppose the support is −2, 1 and 4, with masses 0.2, 0.5 and 0.3. The CDF is zero below −2, 0.2 on [−2,1), 0.7 on [1,4), and one from 4 onward. At x=1, the CDF is 0.7, not 0.2. A CDF includes the mass at its argument and is right-continuous.\n\nIf we need \\(P(-2<X\\le1)\\), subtract F(−2) from F(1), obtaining 0.5. To include the lower endpoint, instead subtract the left limit F(−2⁻), obtaining 0.7. The distinction between strict and non-strict inequalities is not a stylistic issue: at an atom it changes the answer.\n\n### Why the CDF is a useful universal representation\n\nEvery distribution, whether discrete, absolutely continuous or mixed, admits a CDF. It is nondecreasing because lower-tail events are nested. Its limits at negative and positive infinity are zero and one. Right continuity follows from continuity of probability for decreasing events: if x_n decreases to x, the events \\(X\\le x_n\\) decrease to \\(X\\le x\\). Countable additivity implies their probabilities converge to the probability of the intersection.\n\nA random variable is not necessarily a physical measurement, and its expected value need not be a possible outcome. A mathematical distribution describes the probabilities of numerical values; it is not a claim that a particular future trial will equal its mean.\n\nBefore applying any standard distribution formula, define the random variable in words, identify its support, and explain the underlying model. Those three lines often reveal whether the calculation should use a count, waiting time, or an entirely different variable.\n",
    "explorer": null,
    "checkpoints": [
      {
        "question": "A discrete variable has F(1)=0.7 and F(1⁻)=0.2. What is P(X=1)?",
        "choices": [
          "0.7",
          "0.5",
          "0.2"
        ],
        "correct": 1,
        "feedback": [
          "The CDF includes every value up to 1.",
          "Correct: the jump is the point mass.",
          "This is the probability below 1."
        ]
      }
    ]
  },
  {
    "id": "moments-loss",
    "section": 7,
    "title": "Session 2 · Expectation, variance and the best constant prediction",
    "body": "\n### The mean is a weighted average, not the most probable value\n\nFor a discrete law, define \\(E[X]=\\sum_x x p_X(x)\\) when the absolute first moment is finite. Think of probability masses placed along a number line. The mean is their balance point. A distribution can have a mean in a gap in its support; the mean is not necessarily a likely individual observation.\n\nWhen computing the expectation of a function g(X), there is no need to derive its entire distribution first. Grouping the original outcomes gives\n\n$$\nE[g(X)]=\\sum_x g(x)p_X(x).\n$$\n\nThis is the law of the unconscious statistician. It is just weighted averaging after transforming each possible value. In particular, the second moment is \\(E[X^2]\\), not \\((E[X])^2\\).\n\nDefine \\(\\mu=E[X]\\). The variance measures average squared distance from that balance point:\n\n$$\n\\operatorname{Var}(X)=E[(X-\\mu)^2]\n=E[X^2]-2\\mu E[X]+\\mu^2\n=E[X^2]-\\mu^2.\n$$\n\nThe calculation requires a finite second moment. Variance is nonnegative, and zero variance means X equals its mean almost surely, since a nonnegative random variable has expectation zero only if it vanishes almost surely. Standard deviation is the square root of variance and has the original units.\n\n### Derive the minimum mean-square error result\n\nSuppose an engineer must predict a random load X using one fixed number a. Under squared-error loss, expand \\(X-a=(X-\\mu)+(\\mu-a)\\):\n\n$$\nE[(X-a)^2]=\\operatorname{Var}(X)+(\\mu-a)^2.\n$$\n\nThe cross term vanishes because \\(E[X-\\mu]=0\\). The unique minimizer is a=μ. This gives an operational interpretation of expectation: it is the optimal constant prediction under squared error. For absolute error the corresponding optimum is a median, not generally the mean. Different loss functions answer different engineering questions.\n\nConsider X=0,2,5 with masses 0.2,0.5,0.3. Then E[X]=2.5 and E[X²]=9.5, so variance is 3.25. Predicting a=3 instead of 2.5 increases the squared loss by exactly 0.25. The minimum prediction loss is already nonzero because the underlying state is uncertain.\n\nUse the loss explorer to vary the weights of X=0,2,5 and the selected prediction independently. The parabola's minimum moves with the weighted mean; the live loss agrees with direct summation. You should see that changing the mean and changing uncertainty are distinct effects.\n\n### Linearity and dependence\n\nFor integrable variables X,Y, \\(E[aX+bY]=aE[X]+bE[Y]\\) whether or not X and Y are independent. This follows from linearity of the probability-weighted sum over the joint outcomes. Variance is different:\n\n$$\n\\operatorname{Var}(X+Y)=\\operatorname{Var}(X)+\\operatorname{Var}(Y)+2\\operatorname{Cov}(X,Y).\n$$\n\nHere covariance is \\(E[(X-E[X])(Y-E[Y])]\\) when second moments exist. Independence implies zero covariance because the joint expectation factors. The reverse is false in general: let X be uniform on −1,0,1 and Y=X². Their covariance is zero by symmetry, but Y is determined by X. This is useful supporting material for later probabilistic modeling.\n",
    "explorer": "meanLoss",
    "checkpoints": [
      {
        "question": "Which assumption is needed for E[X+Y]=E[X]+E[Y]?",
        "choices": [
          "Independence.",
          "Equal distributions.",
          "Finite expectations; independence is not necessary."
        ],
        "correct": 2,
        "feedback": [
          "Dependence does not invalidate linearity.",
          "The variables need not share a law.",
          "Correct: expectation is linear over joint outcomes."
        ]
      },
      {
        "question": "Which prediction minimizes E[(X−a)²]?",
        "choices": [
          "The mean.",
          "The largest support value.",
          "Always the mode."
        ],
        "correct": 0,
        "feedback": [
          "Correct: the loss is variance plus the squared difference from the mean.",
          "A large value is not generally the balance point.",
          "The most probable value need not equal the mean."
        ]
      }
    ]
  },
  {
    "id": "binomial-indicators",
    "section": 11,
    "title": "Session 3 · Build the binomial law from indicator variables",
    "body": "\n### Four assumptions, one distribution\n\nA binomial count requires a fixed number n of trials, two outcome categories, a common success probability p, and mutual independence of the trials. A particular pattern with k successes has probability \\(p^k(1-p)^{n-k}\\). There are \\(\\binom nk\\) such patterns. Their disjoint union gives\n\n$$\nP(X=k)=\\binom nk p^k(1-p)^{n-k},\\qquad k=0,\\ldots,n.\n$$\n\nThe normalization follows immediately from the binomial theorem. At p=0 or p=1 the law degenerates to a point mass. Interpret a zeroth power as one in the probability polynomial, including at those endpoints.\n\nThe cleanest moment derivation writes \\(X=I_1+\\cdots+I_n\\), where I_j equals one on success and zero otherwise. For a Bernoulli indicator, \\(E[I_j]=p\\) and \\(I_j^2=I_j\\), hence variance \\(p(1-p)\\). Linearity gives E[X]=np regardless of independence. Under independent trials the covariances vanish and variances add:\n\n$$\nE[X]=np,\\qquad \\operatorname{Var}(X)=np(1-p).\n$$\n\nThis distinction is important: if all n trials share the same perfectly correlated indicator, the mean is still np but the variance is \\(n^2p(1-p)\\). The binomial formula is then wrong even though the mean formula survives.\n\n### Compare sampling with and without replacement\n\nSuppose N components contain K marked items. Select n uniformly without replacement. The number marked has hypergeometric mass\n\n$$\nP(X=k)=\\frac{\\binom Kk\\binom{N-K}{n-k}}{\\binom Nn}.\n$$\n\nThe feasible support runs from \\(\\max(0,n-N+K)\\) to \\(\\min(n,K)\\). Each draw has marginal success probability p=K/N, so the expectation is np. But indicators for different draws are negatively correlated: their joint probability is \\(K(K-1)/(N(N-1))\\). Subtract p² to obtain covariance \\(-p(1-p)/(N-1)\\). Summing n individual variances and n(n−1) ordered covariance terms gives\n\n$$\n\\operatorname{Var}(X)=np(1-p)\\frac{N-n}{N-1},\n\\qquad N>1.\n$$\n\nThe finite-population factor is at most one and becomes zero when the entire population is sampled: then the count is exactly K. The two models share the mean but differ in spread.\n\nUse the sampling explorer to compare both distributions for a fixed population of 20. Change the marked count and sample size. As the sampling fraction grows, the without-replacement law concentrates relative to the binomial law. At a sample of 20, it is deterministic even when p lies strictly between zero and one.\n\n### Examination reasoning\n\nA question about at least k successes often requires a tail sum or its complement, not one PMF term. Distinguish \\(P(X\\ge k)\\) from \\(P(X=k)\\). When using numerical computation, check the sum of all masses and consider the support endpoints. These checks are quick ways to detect an incorrect combinatorial coefficient or a missing complement.\n",
    "explorer": "samplingCompare",
    "checkpoints": [
      {
        "question": "If every member of a finite population is sampled without replacement, what is the variance of the number of marked items?",
        "choices": [
          "np(1−p).",
          "Zero.",
          "Always one."
        ],
        "correct": 1,
        "feedback": [
          "That is the independent sampling variance.",
          "Correct: the count equals the fixed marked population size.",
          "There is no residual randomness in the count."
        ]
      }
    ]
  },
  {
    "id": "poisson-geometric",
    "section": 13,
    "title": "Session 4 · Counts of rare events versus waiting for a first event",
    "body": "\n### Derive the Poisson limit\n\nConsider independent trials with p=λ/n, where λ is fixed and n grows. For a fixed nonnegative integer k,\n\n$$\n\\binom nk(\\lambda/n)^k\n=\\frac{\\lambda^k}{k!}\\prod_{j=0}^{k-1}(1-j/n)\n\\longrightarrow\\frac{\\lambda^k}{k!}.\n$$\n\nThe remaining factor \\((1-\\lambda/n)^{n-k}\\) tends to \\(e^{-\\lambda}\\). Thus the binomial mass converges pointwise to\n\n$$\nP(X=k)=e^{-\\lambda}\\frac{\\lambda^k}{k!},\\quad k=0,1,2,\\ldots.\n$$\n\nThe exponential series normalizes these masses. To compute the mean, shift the summation index after replacing k/k! by 1/(k−1)!. This yields E[X]=λ. Similarly the factorial moment E[X(X−1)] equals λ². Since X²=X(X−1)+X, the variance equals λ. This is a distinctive mean-variance relationship, not a universal count property.\n\nThe Poisson approximation is especially appropriate for many independent rare opportunities with moderate total expected count. A Poisson model is not justified merely because a variable counts events. Strong clustering or dependence can produce a much larger variance than its mean. In the explorer, compare binomial and Poisson masses at a fixed λ while increasing n. Notice the approach in shape and the different variance λ(1−λ/n) versus λ.\n\n### Waiting for success: a different question\n\nLet T be the trial index of the first success in independent Bernoulli trials of probability p>0. To have T=k, the first k−1 trials must fail and trial k must succeed:\n\n$$\nP(T=k)=(1-p)^{k-1}p,\\qquad k=1,2,\\ldots.\n$$\n\nIts survival probability is \\(P(T>k)=(1-p)^k\\). The sum of a geometric series proves normalization. For a nonnegative integer-valued variable, counting indicators of the events T>k gives \\(E[T]=\\sum_{k=0}^{\\infty}P(T>k)\\). Here the sum is 1/p. This tail-sum proof reveals why the mean waiting time grows rapidly as p becomes small.\n\nThe geometric law is memoryless: for nonnegative integers s,t,\n\n$$\nP(T>s+t\\mid T>s)=\\frac{(1-p)^{s+t}}{(1-p)^s}=(1-p)^t\n$$\n\nwhen the conditioning event is positive. Past failures do not change the residual waiting distribution under the independence assumption. This property motivates the continuous exponential waiting law in Chapter 7.\n\n### A model-selection challenge\n\nA component screening operation tests 100 independent devices with defect probability 0.02. The number of defective devices is binomial with mean two; a Poisson(2) law can approximate it. The number of tests until the first defective device instead follows a geometric law with mean 50, assuming tests continue indefinitely. A batch sampled without replacement from a known stock of defective items requires a hypergeometric model. These distributions may arise in similar engineering language, but they answer mathematically different questions.\n",
    "explorer": "poissonLimit",
    "checkpoints": [
      {
        "question": "A geometric variable counts trials until the first success. What is its support under this convention?",
        "choices": [
          "0,1,2,…",
          "1,2,3,…",
          "Only 0 and 1."
        ],
        "correct": 1,
        "feedback": [
          "That convention would count failures before success.",
          "Correct: the successful trial itself is counted.",
          "That would describe a single Bernoulli indicator."
        ]
      }
    ]
  }
];
export const sessions=data.map(s=>({...L('tutor-'+s.id,s.section,'Concept',s.title,s.body,'Guided tutoring · suggested course coverage'),explorer:s.explorer,checkpoints:s.checkpoints}));
