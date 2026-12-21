import {lesson as L} from '../book/author.mjs';
const data=[
  {
    "id": "conditioning-measure",
    "section": 4,
    "title": "Session 1 · Conditioning changes the probability measure",
    "body": "\n### Keep the event, change the universe\n\nSuppose 1000 manufactured devices include 300 from line B, and 45 devices are both from B and defective. The unconditional probability of that intersection is 45/1000. If you are told that the selected device came from B, the relevant population has size 300. The defect probability in this restricted population is 45/300=0.15. The same 45 devices are counted, but the denominator changes.\n\nFor any event B with positive probability, define \\(P_B(A)=P(A\\cap B)/P(B)\\). This is itself a probability measure. It is nonnegative, \\(P_B(\\Omega)=1\\), and for disjoint events A_i the intersections \\(A_i\\cap B\\) are disjoint, so countable additivity follows from the original measure. Thus complement, monotonicity and union formulas still apply under conditioning.\n\nThe requirement \\(P(B)>0\\) is essential for this elementary definition. Conditioning a continuous variable on an exact value requires additional theory and cannot be obtained by dividing zero by zero. In this chapter we condition on events of positive probability.\n\n### Derive the chain rule carefully\n\nRearrange the definition to \\(P(A\\cap B)=P(B)P(A\\mid B)\\). Apply the same relation repeatedly to obtain\n\n$$\nP(A_1\\cap\\cdots\\cap A_n)\n=P(A_1)\\prod_{j=2}^n P(A_j\\mid A_1\\cap\\cdots\\cap A_{j-1}).\n$$\n\nAll conditional factors used must have positive conditioning probabilities. If an earlier intersection is already zero, the final intersection is zero and further conditional factors may be undefined. The chain rule is valid for dependent events and is often the best way to model sequential sampling.\n\nA box contains three red and two blue items. Draw two without replacement. The probability of red then blue is \\((3/5)(2/4)=3/10\\); blue then red gives \\((2/5)(3/4)=3/10\\). The event one of each is the disjoint union of these ordered patterns, so its probability is 3/5. The second conditional denominator is four, not five, because one item has been removed.\n\n### Observe how evidence changes a distribution\n\nIn the conditional explorer, use two initial event probabilities and a likelihood for each source. The original four regions correspond to whether the source is A and whether the observation occurs. Conditioning on the observation discards the non-observation regions and renormalizes the remaining two. The original joint probabilities remain the same numbers, but their proportions inside the observed event sum to one.\n\nDo not confuse \\(P(A\\mid B)\\) with \\(P(B\\mid A)\\). The first uses B as the reference population, the second uses A. They may have different denominators even though both contain the same joint probability in the numerator.\n",
    "explorer": "conditionalMass",
    "checkpoints": [
      {
        "question": "Which quantity is the denominator of P(A|B)?",
        "choices": [
          "P(A∩B)",
          "P(B)",
          "P(A)"
        ],
        "correct": 1,
        "feedback": [
          "The intersection is the numerator.",
          "Correct: B defines the conditioning population.",
          "That would normalize in the reverse direction."
        ]
      }
    ]
  },
  {
    "id": "bayes-inference",
    "section": 8,
    "title": "Session 2 · Bayes' theorem as an inverse problem",
    "body": "\n### Forward and inverse questions\n\nA production process is selected before a measurement is observed. Suppose source A produces 10 percent of the devices and source B produces 90 percent. A produces a defect with probability 0.4; B with probability 0.02. These are forward likelihoods: they describe an observation given the source.\n\nWe observe a defect and want to infer its source. The observed defect event receives contributions from both sources. Its probability is \\(0.1(0.4)+0.9(0.02)=0.058\\). Of this mass, 0.04 comes from A. Therefore the posterior probability of A is \\(0.04/0.058=20/29\\), about 0.690. The source is initially rare but becomes comparatively plausible after observing a defect.\n\nFor a partition \\(H_1,\\ldots,H_m\\) of the sample space, decompose any observed event E into the disjoint pieces \\(E\\cap H_i\\). The law of total probability is\n\n$$\nP(E)=\\sum_i P(E\\mid H_i)P(H_i),\n$$\n\nwhere zero-probability partition members may be omitted. Substitute this sum into the conditional definition:\n\n$$\nP(H_j\\mid E)=\n\\frac{P(E\\mid H_j)P(H_j)}\n{\\sum_i P(E\\mid H_i)P(H_i)}.\n$$\n\nThe denominator is a normalizing constant shared by every posterior hypothesis. Its value must be positive. Summing the posterior numerators reproduces it, so the posterior probabilities sum to one.\n\n### Think in odds when there are two hypotheses\n\nLet prior probability of A be p, likelihood of E under A be u, and likelihood under its complement be v. The posterior odds satisfy\n\n$$\n\\frac{P(A\\mid E)}{P(A^c\\mid E)}\n=\\frac p{1-p}\\frac uv\n$$\n\nwhen the denominators are positive. This makes the role of evidence clear: multiply the prior odds by the likelihood ratio. A ratio greater than one favors A, but does not guarantee the posterior exceeds one half. With prior odds 1:99 and likelihood ratio 9, the posterior odds are 9:99=1:11, giving probability 1/12. Evidence can strongly favor a rare hypothesis while it remains unlikely in absolute terms.\n\n### Sequential updating and assumptions\n\nIf two measurements E₁ and E₂ are independent conditional on each hypothesis, their joint likelihood under that hypothesis is the product of the two individual likelihoods. Posterior odds therefore multiply by both likelihood ratios. Without conditional independence, use \\(P(E_2\\mid E_1,A)\\), not \\(P(E_2\\mid A)\\). Two copies of the same sensor reading should not be treated as two independent pieces of evidence.\n\nThe Bayes explorer shows expected mass from each source and the corresponding posterior. Vary the prior and both likelihoods independently. When u=v, the observation gives no information about A and the posterior equals the prior. When u>v, the posterior exceeds the prior for interior p. You can prove the latter by subtracting p from the posterior fraction and simplifying to a numerator \\(p(1-p)(u-v)\\) over the positive evidence probability.\n\n### Exam technique\n\nWrite a table with columns hypothesis, prior, likelihood, and joint mass. Sum the joint column before dividing. This prevents mixing probabilities from different conditioning populations and provides a normalization check. The inverse probability is not the sensitivity of a detector or the defect probability of a line; it depends on the whole mixture.\n",
    "explorer": "bayesOdds",
    "checkpoints": [
      {
        "question": "Prior P(A)=0.01 and likelihood ratio 9. Does the observation guarantee A is more likely than not?",
        "choices": [
          "Yes, ratio greater than one guarantees it.",
          "No, posterior odds are 9:99.",
          "Yes, posterior probability is 0.09 exactly."
        ],
        "correct": 1,
        "feedback": [
          "A likelihood ratio multiplies odds, not posterior probability directly.",
          "Correct: posterior probability is 1/12.",
          "Normalize the odds; multiplying the prior directly is not exact."
        ]
      }
    ]
  },
  {
    "id": "independence-logic",
    "section": 11,
    "title": "Session 3 · Independence is not disjointness or causality",
    "body": "\n### The product criterion\n\nEvents A and B are independent when \\(P(A\\cap B)=P(A)P(B)\\). If B has positive probability, this is equivalent to \\(P(A\\mid B)=P(A)\\). The product criterion also makes sense when B has probability zero, unlike the conditional quotient. Independence says learning whether one event occurred does not change the probability of the other.\n\nFor independent A and B, A and the complement of B are independent because\n\n$$\nP(A\\cap B^c)=P(A)-P(A\\cap B)=P(A)(1-P(B)).\n$$\n\nRepeating the argument shows all complement pairs are independent. This is a valuable proof technique: once the original independence is established, you do not need to separately calculate all four possible intersections.\n\nTwo mutually exclusive events of positive probability are necessarily dependent. Their intersection is zero but the product of their positive probabilities is not. Learning that A occurred rules out B. Conversely, independent events may overlap with positive probability. Do not treat disjointness and independence as synonyms.\n\n### Pairwise and mutual independence\n\nTake two independent fair bits X and Y, and let Z be their exclusive-or. The four possible triples are 000, 011, 101, 110, each of probability 1/4. Let A be X=1, B be Y=1 and C be Z=1. Each event has probability 1/2. Each pair intersects in exactly one of the four outcomes, so the pairwise intersections have probability 1/4, equal to the product of marginals.\n\nHowever the event A∩B∩C is empty because X=Y=1 forces Z=0. Its probability is zero instead of 1/8. This proves pairwise independence does not imply mutual independence. For a finite family, mutual independence requires the product equality for every nonempty subcollection, not only for pairs and not only for the full intersection.\n\n### Conditioning can introduce dependence\n\nStart with independent fair bits X and Y. Condition on their equality. Only 00 and 11 remain, each with conditional probability one half. The conditional probability that both are one is one half, whereas the product of their conditional marginals is one quarter. They are now dependent. The observation ties the two originally independent outcomes together.\n\nThe reverse phenomenon can also occur: a common random environment can create marginal dependence even when variables are independent within each environment. Suppose the environment is equally likely to be high-risk or low-risk. Conditional on high risk, two components fail independently with probability 0.8; under low risk, independently with probability 0.2. The marginal probability of failure of each is 0.5, but the joint failure probability is \\((0.8^2+0.2^2)/2=0.34\\), not 0.25.\n\nThe mechanism is a mixture: observing one failure provides information about the hidden environment, which changes the predicted probability of the second. A model with conditional independence is not necessarily marginally independent. This distinction matters in reliability engineering and probabilistic machine learning.\n",
    "explorer": null,
    "checkpoints": [
      {
        "question": "If P(A)>0 and P(B)>0 and A,B are disjoint, can they be independent?",
        "choices": [
          "Yes, disjoint events do not interact.",
          "No, their joint probability is zero but the product is positive.",
          "Only if their probabilities are equal."
        ],
        "correct": 1,
        "feedback": [
          "Disjointness makes one occurrence rule out the other.",
          "Correct: the product criterion fails.",
          "Equal positive probabilities still have a positive product."
        ]
      },
      {
        "question": "What must mutual independence verify for three events?",
        "choices": [
          "Only the three pair intersections.",
          "Only the triple intersection.",
          "All pair intersections and the triple intersection."
        ],
        "correct": 2,
        "feedback": [
          "The XOR example disproves this.",
          "The triple alone is insufficient.",
          "Correct: every subcollection must satisfy the product rule."
        ]
      }
    ]
  },
  {
    "id": "conditioning-challenge",
    "section": 0,
    "title": "Session 4 · A complete reasoning workflow for hidden-source problems",
    "body": "\n### Work a two-stage engineering inference problem\n\nAn assembly is produced under one of two operating modes. Mode H occurs with probability 0.25 and has independent component failure probabilities 0.2 each. Mode L occurs with probability 0.75 and has independent failure probabilities 0.02 each. Two components are inspected. We want the probability that exactly one fails and the posterior probability of H given that observation.\n\nUnder H, exactly one fails with probability \\(2(0.2)(0.8)=0.32\\). Under L it is \\(2(0.02)(0.98)=0.0392\\). These are conditional probabilities within each mode; the factor two counts which component failed. The total probability of the observation is \\(0.25(0.32)+0.75(0.0392)=0.1094\\). The posterior probability of H is \\(0.08/0.1094=400/547\\), about 0.7313.\n\nNow consider the probability of both failures before observing either. The total probability is \\(0.25(0.2^2)+0.75(0.02^2)=0.0103\\). The marginal failure probability of either is \\(0.25(0.2)+0.75(0.02)=0.065\\). Its square is 0.004225, much smaller than 0.0103. Conditional independence does not survive the mixture.\n\n### A general proof of dependence in this model\n\nLet the hidden mode determine a random failure rate R. Given R, the two Bernoulli failures are independent with common rate R. By total probability, \\(P(A)=P(B)=E[R]\\) and \\(P(A\\cap B)=E[R^2]\\), where expectations here are finite weighted averages over modes. Their difference from the independent product is \\(E[R^2]-(E[R])^2=\\operatorname{Var}(R)\\). This is nonnegative, and strictly positive unless the rate is constant almost surely.\n\nThis proof anticipates Chapter 6: the variance of a latent parameter becomes a quantitative measure of the dependence induced by the mixture. It also explains why plugging an average defect rate into an independent binomial model can underestimate the probability of simultaneous failures.\n\n### Check each assumption before applying a formula\n\nFirst identify the hidden hypothesis and the observed event. Next model the observation conditional on each hypothesis. Only multiply conditional likelihoods when the model supplies the necessary conditional independence. Sum across the disjoint hypotheses to obtain the evidence probability. Finally normalize to get a posterior. If the problem asks for dependence, compare the actual joint probability with the product of the actual marginals rather than relying on a verbal description of the experiment.\n\nFor a proof question, justify each equality by an event partition, a conditional definition or a specified independence assumption. The computational result and the logical reasoning should tell the same story.\n",
    "explorer": null,
    "checkpoints": [
      {
        "question": "In the two-mode example, why is P(both fail) larger than the square of the marginal failure probability?",
        "choices": [
          "The hidden mode varies, producing positive variance of the conditional failure rate.",
          "All failures are mutually exclusive.",
          "Conditional independence implies marginal independence."
        ],
        "correct": 0,
        "feedback": [
          "Correct: the difference is Var(R).",
          "Both failures can occur.",
          "The common hidden mode can induce marginal dependence."
        ]
      }
    ]
  }
];
export const sessions=data.map(s=>({...L('tutor-'+s.id,s.section,'Concept',s.title,s.body,'Guided tutoring · suggested course coverage'),explorer:s.explorer,checkpoints:s.checkpoints}));
