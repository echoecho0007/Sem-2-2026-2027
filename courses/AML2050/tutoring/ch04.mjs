import {lesson as L} from '../book/author.mjs';
const data=[
  {
    "id": "outcomes-weights",
    "section": 0,
    "title": "Session 1 · Build the probability model before counting",
    "body": "\n### The experiment is not the event\n\nSuppose a quality-control station inspects two components, recording pass P or fail F in order. Before assigning probabilities, list the elementary outcomes: PP, PF, FP and FF. The statement “exactly one fails” is not an elementary outcome in this model; it is an event containing PF and FP. The random experiment produces one outcome, whereas an event asks whether that outcome belongs to a selected subset.\n\nWe could instead record only the number of failed components. The new sample space is 0, 1, 2, but those three values are not automatically equally likely. For independent components with failure probability p, the probabilities are \\((1-p)^2,2p(1-p),p^2\\). At p=1/2, the middle value has twice the probability of either extreme. Counting favorable values divided by three would be incorrect. The distinction between elementary outcomes and grouped outcomes is the foundation of the discrete random-variable chapter.\n\n### Probability is a consistent assignment of mass\n\nA probability space consists of a sample space, a collection of measurable events and a probability measure. For a finite space, we can take every subset as an event. Assign each elementary outcome a nonnegative weight and require all weights to sum to one. The probability of an event is the sum of weights of its members. The familiar ratio of favorable outcomes to all outcomes follows only when every elementary weight is identical.\n\nFor a general space, the collection of events is closed under complements and countable unions; it is called a sigma-algebra. The three probability axioms are nonnegativity, normalization \\(P(\\Omega)=1\\), and countable additivity on pairwise disjoint events. We do not need advanced measure theory to calculate finite probabilities, but these axioms explain which algebraic operations are legitimate.\n\nThe empty event has probability zero: adding it to the entire space does not change that space, and additivity therefore implies its probability is zero. Since A and its complement partition the space, \\(P(A^c)=1-P(A)\\). If A is contained in B, write B as the disjoint union of A and the portion of B outside A. Nonnegativity proves \\(P(A)\\le P(B)\\). These are consequences of the axioms rather than independent rules to memorize.\n\n### The model determines the answer\n\nA machine selects one of three production lines with probabilities 0.5, 0.3 and 0.2. The event “line 1 or line 3” contains two of the three outcomes, but its probability is 0.7 rather than 2/3. If the lines were sampled uniformly, the answer would be 2/3. There is no mathematical contradiction: the two experiments have different probability measures.\n\nUse the outcome explorer to vary two independent failure probabilities. Predict which ordered outcomes change and how the grouped count changes. Notice that grouping outcomes adds probability mass without changing the total. When the probabilities differ, PF and FP can have different weights even though both correspond to one failure.\n\nFor a written exam, first state the sample space or the events in your model, then justify equal likelihood or the probability weights, then compute. A neat counting formula cannot rescue an incorrectly modeled experiment.\n",
    "explorer": "outcomeMass",
    "checkpoints": [
      {
        "question": "Four ordered outcomes are equally likely. Is the number of heads in two tosses uniform over 0, 1, 2?",
        "choices": [
          "Yes, because there are three possible counts.",
          "No, the middle count combines two elementary outcomes.",
          "Only if both tosses are independent."
        ],
        "correct": 1,
        "feedback": [
          "Counting categories is not the same as counting elementary outcomes.",
          "Correct: probabilities are 1/4, 1/2, 1/4.",
          "Even independent fair tosses give unequal count probabilities."
        ]
      }
    ]
  },
  {
    "id": "counting-bijections",
    "section": 4,
    "title": "Session 2 · Count by constructing bijections",
    "body": "\n### Multiplication is a statement about choices\n\nIf an object can be built by choosing one of a possibilities and then one of b possibilities for each first choice, there are ab objects, provided every sequence identifies one distinct object. The number of second choices must be b on every branch. When branch sizes differ, count each branch separately and add. This principle is not the probability multiplication rule: it counts objects and does not require random independence.\n\nImagine selecting an ordered pair of distinct sensors from n available sensors. There are n options first and n−1 second, hence \\(n(n-1)\\) ordered pairs. Extend to r positions to obtain \\(n!/(n-r)!\\). When order does not matter, each r-element subset corresponds to exactly r! orderings. Dividing by this constant fiber size produces\n\n$$\n\\binom nr=\\frac{n!}{r!(n-r)!}.\n$$\n\nThe division is a combinatorial proof, not a cancellation of factorials without meaning. If different objects have different numbers of representations, dividing by a single number is invalid.\n\n### Prove identities by counting the same objects twice\n\nTo prove Pascal's identity, distinguish one particular element in an n-element set. An r-subset either contains that element or does not. In the first case select r−1 elements from the remaining n−1; in the second select r from those n−1. These cases are disjoint and exhaustive, giving\n\n$$\n\\binom nr=\\binom{n-1}{r-1}+\\binom{n-1}{r}.\n$$\n\nFor the identity \\(\\sum_{r=0}^n\\binom nr=2^n\\), classify every subset by its size on the left. On the right each element independently has two membership choices. Here “independently” describes unrestricted combinatorial choices, not probabilistic independence.\n\nA third useful identity counts selecting a committee and then a leader. First select r from n, then select one of those r as leader. Alternatively select the leader first, then r−1 other members. Thus \\(r\\binom nr=n\\binom{n-1}{r-1}\\). This exact identity later simplifies the expectation of a binomial count.\n\n### Multinomial and allocation models\n\nSuppose n positions are divided into labelled categories of sizes \\(n_1,\\ldots,n_k\\) summing to n. Choose positions for category one, then category two, and continue. Multiplying the binomial coefficients and canceling gives \\(n!/(n_1!\\cdots n_k!)\\). This is also the number of distinct arrangements of n symbols with specified repeated labels.\n\nFor identical objects in labelled bins, represent the allocation by a row of stars separated by bars. Distributing m identical units among k bins with zero permitted gives m stars and k−1 bars. Choosing positions of the bars yields \\(\\binom{m+k-1}{k-1}\\). If every bin must contain one unit, allocate one to each first and count the remaining m−k units. This method is an optional combinatorial extension unless required in class.\n\n### Worked example: constraints change the sample space\n\nSix distinct components must be placed in a row. Two particular components A and B must not be adjacent. Count all 6! arrangements, then subtract the arrangements where A and B are adjacent. Treat the pair as one block, giving 5! placements and two internal orders. The result is \\(720-240=480\\). If the arrangement is uniformly random, the required probability is 480/720=2/3.\n\nDo not subtract 5! alone: that counts only one internal ordering. The complementary event is easier to count because adjacency becomes a single-block construction.\n",
    "explorer": null,
    "checkpoints": [
      {
        "question": "Why divide the number of ordered r-selections by r! to obtain subsets?",
        "choices": [
          "Each subset has exactly r! distinct orderings.",
          "Every outcome is equally likely by definition.",
          "Order never matters in probability."
        ],
        "correct": 0,
        "feedback": [
          "Correct: every fiber has the same size.",
          "This is a counting proof, independent of weights.",
          "Ordered and unordered models answer different questions."
        ]
      }
    ]
  },
  {
    "id": "event-partitions",
    "section": 8,
    "title": "Session 3 · Event algebra, inclusion–exclusion and bounds",
    "body": "\n### Draw the disjoint regions, then calculate\n\nTwo events A and B partition the space into four regions: only A, both, only B, neither. The overlap is counted in both marginal probabilities. Therefore\n\n$$\nP(A\\cup B)=P(A)+P(B)-P(A\\cap B).\n$$\n\nThis identity follows by disjoint additivity, not by an assumption of independence. More generally, for three events, add the three individual probabilities, subtract all three pairwise overlaps, then add the triple overlap. A point lying in exactly two events is initially counted twice and then subtracted once. A point lying in all three is counted three times, subtracted three times and must be restored once.\n\nThe same reasoning proves general inclusion–exclusion. If a point belongs to k events, its net coefficient on the right is \\(\\sum_{j=1}^k(-1)^{j+1}\\binom kj=1\\), by expanding \\((1-1)^k\\). Points outside every event contribute zero. This is an indicator-function proof that works beyond finite sample spaces as well, because finite sums of indicators can be integrated.\n\n### Marginals do not determine the overlap\n\nLet \\(P(A)=a\\) and \\(P(B)=b\\), and write \\(P(A\\cap B)=c\\). The four region probabilities are \\(a-c,c,b-c,1-a-b+c\\). Nonnegativity of each gives the sharp bounds\n\n$$\n\\max(0,a+b-1)\\le c\\le\\min(a,b).\n$$\n\nEvery c in this interval is realizable by a four-outcome probability space with these weights. Thus the bounds are not merely necessary: they describe all possible intersections given only the two marginals.\n\nFor a=0.7 and b=0.6, the intersection can be anywhere from 0.3 to 0.6. The union can range from 0.7 to 1. Independence would impose c=0.42, but nothing in the two marginal numbers alone implies independence. If someone gives c=0.1, the neither region would have probability −0.2. A negative region exposes the inconsistency immediately.\n\nExplore the four-region diagram. The intersection slider is interpreted as a fraction of the feasible interval, so no setting produces an invalid probability model. Moving the overlap changes the union even with fixed marginals. When A and B are mutually exclusive, c=0; when one is contained in the other, c is the smaller marginal. These are geometric statements about regions, not universal facts about arbitrary events.\n\n### A proof-based bound for many events\n\nThe union bound says \\(P(\\bigcup_i A_i)\\le\\sum_iP(A_i)\\). For finitely many events, replace each A_i by the part not covered by earlier events. The resulting pieces are disjoint, their union is unchanged, and each piece has probability at most that of its original event. The same construction works for countable unions with countable additivity. Equality holds in the disjoint case, but overlaps generally make the bound loose.\n\nAn engineering system has four possible fault events with individual probabilities at most 0.01. Without knowing their dependence, we can guarantee that the chance of any fault is at most 0.04. Multiplying four survival probabilities would require a much stronger assumption. The union bound is valuable precisely because it does not need that assumption.\n",
    "explorer": "eventRegions",
    "checkpoints": [
      {
        "question": "Given P(A)=0.8 and P(B)=0.7, which intersection is impossible?",
        "choices": [
          "0.6",
          "0.5",
          "0.3"
        ],
        "correct": 2,
        "feedback": [
          "This lies inside the feasible interval [0.5,0.7].",
          "This is the lower bound.",
          "Correct: the union would be 1.2."
        ]
      },
      {
        "question": "Can the union bound be used for dependent events?",
        "choices": [
          "Yes.",
          "No, independence is required.",
          "Only when events have equal probabilities."
        ],
        "correct": 0,
        "feedback": [
          "Correct: the proof uses additivity of disjoint pieces and monotonicity.",
          "No independence assumption occurs in the proof.",
          "The probabilities can be unequal."
        ]
      }
    ]
  },
  {
    "id": "counting-exam",
    "section": 13,
    "title": "Session 4 · Solve a complex counting problem two ways",
    "body": "\n### Sampling without replacement\n\nA lot of twelve components contains four defective and eight functioning items. A uniformly selected sample contains five distinct components. What is the probability that exactly two are defective? The sample is unordered, so all \\(\\binom{12}{5}\\) possible subsets are equally likely. Select two of the four defective and three of the eight functioning, obtaining\n\n$$\nP(X=2)=\\frac{\\binom42\\binom83}{\\binom{12}5}\n=\\frac{336}{792}=\\frac{14}{33}.\n$$\n\nNow solve using ordered sampling. Fix a pattern of two D positions and three F positions. Its probability is \\(4\\cdot3\\cdot8\\cdot7\\cdot6/(12\\cdot11\\cdot10\\cdot9\\cdot8)\\). Every pattern with these counts has the same product, because the available defective and functioning counts decrease only when a member of their category is selected. There are \\(\\binom52=10\\) patterns. Multiplication gives the same 14/33.\n\nThis equality is a useful verification: an unordered model and an ordered model can describe the same event if the weights are handled correctly. Using binomial probability with a fixed defect rate 1/3 would instead describe independent sampling with replacement, a different experiment.\n\n### Derive the normalization instead of trusting it\n\nFor possible counts j, the number of five-element subsets with j defective is \\(\\binom4j\\binom8{5-j}\\), using zero for impossible selections. These disjoint categories partition all five-element subsets. Consequently their sum equals \\(\\binom{12}5\\). This is an instance of Vandermonde's identity. The counting argument proves the identity for arbitrary nonnegative group sizes and a fixed sample size.\n\nA related problem asks for at least one defect. The complement has no defective components, so its probability is \\(\\binom85/\\binom{12}5=7/99\\). The desired probability is 92/99. Summing the four positive-count probabilities would give the same result, but the complement is simpler and reduces opportunities for arithmetic errors.\n\n### A challenge about probability zero\n\nFor a continuous model, an individual point may have probability zero without being logically impossible. Imagine choosing a number uniformly from [0,1]. The chance of obtaining exactly 1/2 is zero, yet 1/2 is an allowed outcome. The empty event and a nonempty event of probability zero are therefore not necessarily identical. Countable additivity does not license adding uncountably many zero probabilities to obtain the interval probability. Chapter 7 develops the density framework that makes this precise.\n\nBefore continuing, you should be able to distinguish the counting model, probability measure and event; prove the basic probability identities; derive combinatorial formulas by bijections and partitions; and identify when equal likelihood is unjustified. These skills are more important than a large memorized collection of factorial expressions.\n",
    "explorer": null,
    "checkpoints": [
      {
        "question": "Why is a binomial model generally wrong for this sample of five without replacement?",
        "choices": [
          "The sample size is odd.",
          "The probability of a defect changes depending on earlier selections.",
          "Combinations cannot be used for probability."
        ],
        "correct": 1,
        "feedback": [
          "Sample parity is irrelevant.",
          "Correct: the trials are dependent.",
          "Combinations provide the exact hypergeometric calculation."
        ]
      }
    ]
  }
];
export const sessions=data.map(s=>({...L('tutor-'+s.id,s.section,'Concept',s.title,s.body,'Guided tutoring · suggested course coverage'),explorer:s.explorer,checkpoints:s.checkpoints}));
