import {lesson as L,exercise as Q} from './author.mjs';
export const lessons=[
L('information-model',0,'Concept','How new information changes the probability space',String.raw`
A probability model describes uncertainty before a particular piece of evidence is known. Once evidence is observed, some elementary outcomes are ruled out and others remain possible. Conditional probability is the rule for assigning a new probability measure to those surviving outcomes. It is not merely a formula with two event letters: it represents a change of reference population.

Suppose a population of components includes a subset that passed a screening test. To ask what fraction of the passed components have another property, restrict attention to the passed subset and divide the mass of the desired overlap by the mass of that subset. The denominator is no longer the original entire population. In a finite uniform model this is visible as a ratio of counts within the restricted sample. The same reasoning works for unequal probabilities by replacing counts with probability masses.

$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)},\qquad P(B)>0.
$$

The condition \(P(B)>0\) is essential. If the conditioning event has zero probability, the elementary ratio is undefined; advanced theory may define conditional distributions through additional structure, but division by zero is not a valid elementary calculation. A statement about the event being possible in a set-theoretic sense does not guarantee that it has positive probability.

### The conditional measure satisfies the axioms

For a fixed event B of positive mass, the new measure \(P_B(A)=P(A\cap B)/P(B)\) is nonnegative and assigns one to the full space. If events are disjoint, their intersections with B are also disjoint; countable additivity of P therefore gives countable additivity of the conditional measure. This proves that the usual complement, union and monotonicity rules apply after conditioning as well.

For example, \(P(A^c\mid B)=1-P(A\mid B)\) is a complement within the conditional probability model. It is not generally equal to \(1-P(A)\), because the reference mass has changed. The event B itself has conditional probability one, and any event disjoint from B has conditional probability zero.

A good problem-solving habit is to label the evidence explicitly before calculating. Write the event being asked about on the left of the conditioning bar and the observed evidence on the right. The direction matters. Reversing these positions can produce entirely different results, as the Bayes section will show.
`),
L('chain-and-trees',4,'Derivation','The multiplication rule and sequential probability trees',String.raw`
Rearranging the defining ratio gives the multiplication rule. For two events, the mass of their intersection equals the mass of the first event multiplied by the probability of the second given the first. Either event can be chosen first, provided the conditioning probability is positive.

$$
P(A\cap B)=P(A)P(B\mid A)=P(B)P(A\mid B).
$$

For three events, first combine A and B, then condition on their intersection. Continuing gives a chain rule for a finite sequence. When a prefix has zero probability, any longer intersection contained within it also has zero probability; conditional probabilities on that prefix need not be assigned by the elementary formula.

$$
P(A_1\cap\cdots\cap A_n)=P(A_1)\prod_{j=2}^n
P(A_j\mid A_1\cap\cdots\cap A_{j-1}).
$$

A probability tree visualizes the chain rule. Each path represents a sequential intersection. Edge labels are conditional probabilities given the earlier history. Multiplying the edge probabilities gives the path mass. Outgoing edge labels at each reachable node sum to one when they partition the next possibilities. Adding masses of disjoint terminal paths computes a union.

The tree is particularly valuable for sampling without replacement. After a selected object is removed, the population composition changes. The second-stage probabilities must be computed from the new composition, not copied from the first stage. For replacement sampling under independent draws, the composition stays the same, and the conditional probabilities can remain equal to the original probabilities.

### Order of observing versus order of drawing

When a problem asks about the first draw given information about the second draw, do not assume that the first draw happened later just because the conditioning evidence is written second. The conditional probability expresses information, not a reversal of physical time. Use a joint probability and the marginal mass of the evidence. Often exchangeability of ordered draws without replacement provides a shortcut, but it must be justified by symmetry.

For example, in a uniform ordered sample without replacement, the probability that a particular position contains a red item equals the original red proportion. Nevertheless, the conditional probability of red at that position given red at another position is generally different. Equal marginal probabilities are not evidence of independence.

These distinctions prepare for Bayes' theorem. One can calculate the probability of evidence by summing the contributions of different possible causes. Once the evidence is known, each contribution can be normalized to obtain a posterior probability.
`),
L('bayes-partition',8,'Theorem','Total probability and Bayes as weighted normalization',String.raw`
Let \(H_1,\ldots,H_m\) form a partition: the events are mutually exclusive and their union is the whole space. Assume each relevant hypothesis has positive prior mass. The evidence event E can be decomposed into the disjoint events \(E\cap H_j\). Applying additivity and the multiplication rule gives the law of total probability.

$$
P(E)=\sum_{j=1}^m P(E\mid H_j)P(H_j).
$$

Each term is a joint contribution. The probability of evidence is a weighted average of its likelihood under the hypotheses, with prior probabilities as weights. In particular it lies between the smallest and largest likelihood when the priors sum to one. This provides a quick arithmetic check.

If the evidence has positive mass, conditioning on it gives

$$
P(H_i\mid E)=
\frac{P(E\mid H_i)P(H_i)}{\sum_jP(E\mid H_j)P(H_j)}.
$$

The numerator is the joint contribution associated with the chosen hypothesis. The denominator is the sum of all possible contributions. Thus the posterior probabilities over a partition sum to one. Bayes' theorem is not an extra probability axiom; it follows directly from conditional probability and disjoint additivity.

### Prior, likelihood and posterior

The prior describes the model before the evidence. The likelihood is the probability of observing that evidence under a specified hypothesis. The posterior describes the model after observing the evidence. A high likelihood under one hypothesis does not by itself imply a high posterior: the prior and the likelihoods of competing hypotheses also matter.

For two hypotheses H and its complement, divide the two posterior expressions. The common evidence denominator cancels. The result is the odds form, valid when the relevant probabilities and denominator are positive.

$$
\frac{P(H\mid E)}{P(H^c\mid E)}
=\frac{P(E\mid H)}{P(E\mid H^c)}
\frac{P(H)}{P(H^c)}.
$$

The likelihood ratio multiplies prior odds. If the ratio exceeds one, evidence favors H relative to its complement; if below one it favors the complement. When the likelihoods are equal, the evidence is uninformative about that binary distinction. The posterior equals the prior.

### Multiple pieces of evidence

For two evidence events E and F, the likelihood of their intersection under a hypothesis is \(P(E\cap F\mid H)\). The chain rule can factor this into \(P(E\mid H)P(F\mid E,H)\). Only if the evidence events are conditionally independent given the hypothesis may one replace the second factor by \(P(F\mid H)\). This distinction matters when sensors share a common cause or repeated observations are correlated.

Sequential updating and direct conditioning on the joint evidence must agree if the same joint model is used consistently. Updating twice while treating correlated evidence as independent can count the same information twice and overstate the posterior certainty. The equations identify exactly which assumption would be required to multiply likelihoods.
`),
L('independence-meaning',11,'Definition','Independence, mutual independence and conditional independence',String.raw`
Two events are independent when their joint probability equals the product of their marginal probabilities. This definition applies even when one has zero probability; the conditional-ratio interpretation requires positive denominators. If both events have positive mass, factorization is equivalent to learning one event leaving the probability of the other unchanged.

$$
A\text{ and }B\text{ independent}
\iff P(A\cap B)=P(A)P(B).
$$

Disjointness is a completely different property. Disjoint events cannot occur together. If both have positive mass, the intersection is zero while the product is positive, so they cannot be independent. Independence permits overlap and typically requires overlap of a precisely determined mass.

Independence also extends to complements. If A and B factorize, then subtract the intersection mass from P(A) to obtain \(P(A\cap B^c)=P(A)(1-P(B))\). Repeating this argument proves independence of either or both complemented events. This property is especially useful when calculating reliability through the probability of no failure.

### More than two events

Pairwise independence means every pair satisfies the two-event condition. Mutual independence requires factorization for every nonempty subcollection, not only pairs and not merely the full intersection. For three events, this includes all three pairwise factorizations and the triple factorization. The fair-coin equality example in this chapter shows that all pairwise checks can succeed while the triple fails.

For mutually independent events, their complements are also mutually independent. To see the principle, split an intersection involving a complemented event into the difference between the intersection without that event and the intersection with it. Factorization of both terms gives the product including the complement probability. Apply this repeatedly for several complements.

### Conditioning can alter independence

Independence is relative to a probability measure. After conditioning on an event, the measure changes. Two events that were independent may become dependent, or dependent events may become independent inside a restricted model. Conditional independence given H means that the conditional intersection factors into the two conditional marginals, under the measure conditioned on H.

$$
P(A\cap B\mid H)=P(A\mid H)P(B\mid H).
$$

A common-cause example illustrates the difference. Sensors may behave independently conditional on a known environmental state, but both become more likely to activate in one state than another. When the environment is unknown, averaging over it can produce marginal dependence. The law of total probability computes that joint mixture; it does not justify multiplying the marginal probabilities.

When solving a problem, identify which independence assumption was actually supplied. Distinguish independent trials, independent events, independent conditional evidence, and pairwise independence. Do not infer independence from different labels, from lack of obvious physical contact or from the fact that two probabilities happen to be equal.
`),
L('example-restriction',4,'Worked example','Restrict a finite sample space',String.raw`Problem: Choose one integer uniformly from 1 through 12. Given that it is even, find the probability that it is divisible by three.

The evidence set contains six numbers: 2,4,6,8,10,12. Its intersection with divisibility by three contains 6 and 12. The conditional probability is \(2/6=1/3\).

The unconditional divisibility-by-three probability is \(4/12=1/3\), so the two events happen to be independent in this model. Verify by noting that their intersection has mass \(2/12=(1/2)(1/3)\). The conditional computation uses the six surviving outcomes, not all twelve.`),
L('example-without-replacement',4,'Worked example','Sequential sampling without replacement',String.raw`Problem: A box contains four sound and two defective components. Draw two without replacement. Find the probability that the first is sound and the second defective.

The first sound probability is 4/6. Given that result, five components remain, including both defects. Thus the second conditional probability is 2/5.

$$
P(S_1\cap D_2)=\frac46\frac25=\frac4{15}.
$$

An ordered-pair count gives eight favorable pairs out of 30, agreeing. Multiplying 4/6 by the original defect proportion 2/6 would ignore the changed composition. The events are not independent, even though every position has the same original marginal distribution.`),
L('example-reverse-time',4,'Worked example','Earlier draw conditioned on later evidence',String.raw`Problem: In the same six-component model, condition on the second draw being defective. Find the probability the first is sound.

The joint mass calculated previously is 4/15. The second draw is marginally defective with probability 2/6 by symmetry of ordered pairs. Therefore \(P(S_1\mid D_2)=(4/15)/(1/3)=4/5\).

Given a specified defective item in the second position, the first is uniform among the other five items, four of which are sound. This independent argument verifies the result. Conditioning on later information does not require physically reversing the draws.`),
L('example-total-probability',8,'Worked example','Evidence probability in a mixture of environments',String.raw`Problem: A device operates in a normal environment with probability 0.8 and a stressed environment with probability 0.2. Its failure probabilities are 0.01 and 0.08 respectively. Find overall failure probability.

The environments are disjoint and exhaustive. Weight each conditional failure probability by its environment's mass.

$$
P(F)=0.8(0.01)+0.2(0.08)=0.024.
$$

The answer lies between 0.01 and 0.08, as a weighted average must. It is closer to the normal-condition probability because that environment is more common. Simply averaging the two failure rates would assume equal environment probabilities and would produce the wrong result.`),
L('example-bayes-rare',8,'Worked example','A rare fault and a sensitive diagnostic flag',String.raw`Problem: A fault occurs in one percent of units. A flag detects 95 percent of faulty units and falsely flags five percent of sound units. Find fault probability given a flag.

The joint mass of fault and flag is 0.0095. The joint mass of sound and flag is \(0.99(0.05)=0.0495\). Normalize the faulty contribution.

$$
P(F\mid +)=\frac{0.0095}{0.0095+0.0495}=\frac{19}{118}\approx0.161.
$$

Although the detection likelihood is high, false flags from the much larger sound population dominate. The posterior is not 95 percent. The result is a mathematical example of base-rate effects, not a claim about any real diagnostic system.`),
L('example-odds',8,'Worked example','Update prior odds using a likelihood ratio',String.raw`Problem: A hypothesis has prior probability 0.2. Observed evidence is three times as likely under it as under its complement. Find posterior.

Prior odds are \(0.2/0.8=1/4\). Multiply by three to get posterior odds 3/4. Convert odds o to probability o/(1+o), giving 3/7.

The result exceeds the prior, as evidence favors the hypothesis. It remains below one half because the evidence ratio of three does not overcome the initial odds of one to four. The odds formulation avoids needing the two separate likelihood values when their ratio is known.`),
L('example-complement-independence',11,'Worked example','Compute reliability using independent complements',String.raw`Problem: Two independent components fail with probabilities 0.1 and 0.2. Find the probability that at least one fails and the probability exactly one fails.

No failure has probability \(0.9(0.8)=0.72\) by independence of complements. Thus at least one failure has probability 0.28. Exactly one failure is the union of the disjoint patterns failure–success and success–failure.

$$
P(\text{exactly one})=.1(.8)+.9(.2)=.26.
$$

Both failures have probability 0.02, and adding this to 0.26 verifies the union probability. These calculations require the independence assumption; without it the joint failure mass is unknown.`),
L('example-pairwise',11,'Worked example','A triple condition that defeats pairwise checks',String.raw`Problem: Let X and Y be independent fair binary variables. Set Z equal to their sum modulo two. Show the three events X=0, Y=0 and Z=0 are pairwise but not mutually independent.

Each event has probability one half. Every pair forces exactly one of the four equally likely input pairs, so its joint probability is one quarter. The triple also forces the pair (0,0), giving mass one quarter instead of the product one eighth.

Therefore all pairwise products work, but mutual independence fails. The third variable is determined by the first two, even though it is individually independent of either one. This counterexample is important whenever a derivation multiplies three or more marginal probabilities.`),
L('example-mixture-dependence',11,'Worked example','Conditional independence does not imply marginal independence',String.raw`Problem: Choose one of two environments equally likely. In the first, two alarms independently activate with probability 0.1 each. In the second, each independently activates with probability 0.9. Are the alarms marginally independent?

Each marginal is \(0.5(0.1)+0.5(0.9)=0.5\). The joint activation probability is

$$
P(A\cap B)=0.5(0.1)^2+0.5(0.9)^2=0.41.
$$

The product of marginals is 0.25, so marginal independence fails. The common environment creates dependence when it is unobserved. The alarms are conditionally independent within either environment, allowing the products inside the weighted sum, but the sum itself does not factor.`),
L('example-sequential-update',8,'Worked example','Two independent observations given a hypothesis',String.raw`Problem: Prior fault probability is 0.1. Two test flags are conditionally independent given fault status. Each has positive likelihood 0.8 under fault and 0.2 under no fault. Find fault posterior after two positive flags.

The joint likelihoods are 0.64 and 0.04. Weight by priors, yielding 0.064 and 0.036. Thus

$$
P(F\mid ++)=\frac{0.064}{0.1}=0.64.
$$

Sequential odds updating gives prior odds 1/9 multiplied by 4 twice, or 16/9, which converts to 16/25=0.64. This verifies the direct result. If the flags were duplicates of the same measurement, multiplying their likelihoods would be unjustified.`)
];
export const exercises=[
Q("conditional","Numerical","Foundation",3,"If P(A∩B)=0.12 and P(B)=0.3, find P(A|B).","Divide by the evidence mass.","0.4."),
Q("zero","Conceptual","Foundation",3,"Why is the elementary conditional ratio undefined for P(B)=0?","Inspect the denominator.","The ratio divides by zero; additional theory is needed for zero-probability conditioning."),
Q("complement","Proof","Intermediate",4,"Prove P(Aᶜ|B)=1−P(A|B) for P(B)>0.","Partition B.","The disjoint intersections with A and its complement sum to B; divide by P(B)."),
Q("chain","Derivation","Intermediate",5,"Derive the three-event multiplication rule.","Apply the two-event rule twice.","P(A∩B∩C)=P(A)P(B|A)P(C|A∩B), whenever denominators are positive."),
Q("draw","Numerical","Intermediate",4,"A bag has 5 blue and 3 green balls. Draw two without replacement. Find P(blue then green).","Update the composition.","(5/8)(3/7)=15/56."),
Q("draw-reverse","Numerical","Intermediate",4,"For the same bag, find P(first blue | second green).","Condition on the later position.","(15/56)/(3/8)=5/7."),
Q("replacement","Numerical","Foundation",4,"Draw two balls independently with replacement from the same bag. Find P(both green).","The composition is restored.","(3/8)^2=9/64."),
Q("total","Numerical","Intermediate",4,"A process uses route A with probability .3, B otherwise. Failure rates are .1 and .02. Find overall failure.","Weight conditional rates.",".3·.1+.7·.02=.044."),
Q("bayes","Numerical","Intermediate",5,"Using the previous data, find P(route A | failure).","Normalize A’s joint contribution.",".03/.044=15/22."),
Q("partition","Proof","Intermediate",5,"Prove total probability for a finite partition.","Intersect each partition event with the evidence.","The evidence is the disjoint union of these intersections; use additivity and multiplication."),
Q("odds","Numerical","Intermediate",4,"Prior odds are 1:5; evidence likelihood ratio is 10. Find posterior probability.","Multiply odds, then normalize.","Posterior odds 2:1, probability 2/3."),
Q("uninformative","Conceptual","Intermediate",4,"When does evidence leave a binary prior unchanged?","Compare likelihoods.","If both hypotheses assign the same positive likelihood to the evidence, posterior equals prior."),
Q("disjoint","Proof","Foundation",3,"Prove disjoint events with positive probabilities cannot be independent.","Compare zero intersection with a positive product.","Disjointness gives zero joint mass, but the product of positive marginals is positive."),
Q("complement-independent","Proof","Intermediate",5,"If A,B independent, prove A,Bᶜ independent.","Subtract P(A∩B) from P(A).","P(A∩Bᶜ)=P(A)−P(A)P(B)=P(A)P(Bᶜ)."),
Q("independent-union","Numerical","Foundation",4,"Independent events have probabilities .3 and .4. Find their union.","Subtract the product.",".3+.4−.12=.58."),
Q("conditional-independence","Conceptual","Advanced",4,"Does conditional independence given H imply ordinary independence?","Consider a mixture over H.","No; a shared unobserved cause may correlate the marginal events."),
Q("pairwise","Proof","Advanced",6,"Give a pairwise but not mutually independent triple.","Use two fair bits and their parity.","X=0,Y=0,Z=0 with Z=X⊕Y has pairwise joint masses 1/4 and triple mass 1/4≠1/8."),
Q("all-independent","Numerical","Intermediate",4,"Three mutually independent components work with probability .9 each. Find probability all work.","Use mutual independence.",".9³=.729."),
Q("parallel","Engineering application","Intermediate",4,"Two independent components fail with probability .05 each. A parallel system fails only if both fail. Find system failure probability.","Both failure events must occur.",".05²=.0025."),
Q("repeated-evidence","Proof","Advanced",5,"Show why sequential Bayes updating equals conditioning on joint evidence when the same joint model is used.","Apply the chain rule to the numerator and denominator.","P(H|E,F)=P(F|H,E)P(H|E)/P(F|E)=P(H∩E∩F)/P(E∩F).")
];
