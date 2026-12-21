import {lesson as L,exercise as Q} from './author.mjs';
export const lessons=[
L('probability-language',0,'Concept','From uncertainty to a mathematical model',String.raw`
### Experiments, outcomes and information

An experiment is a repeatable procedure whose result is not specified before it is performed. In engineering it may be a reliability test, a sample from a manufacturing process or a measurement made under uncertain conditions. The mathematical sample space is a set containing every possible elementary outcome of the chosen model. Choosing an outcome representation is an important modeling decision: recording only a total can lose information about the process that produced it.

For example, two independent measurements may each return a discrete category. The ordered pair of categories records both measurements. The sum of numerical category labels is a function of the pair, not generally an equally likely outcome space in its own right. Several pairs may yield the same total. Assign probability at the elementary outcome level and then combine masses for the event of interest. Do not simply count the number of possible totals.

An event is a subset of the sample space for which the model defines a probability. On finite spaces every subset can be taken as an event. For general infinite spaces, specify a sigma algebra: a collection containing the entire space and closed under complements and countable unions. This prevents mathematical inconsistencies that would arise from trying to assign ordinary length-like probability to every conceivable subset of a continuum.

The union of two events corresponds to at least one occurring; the intersection means both occur. The complement means the event does not occur. A set difference means one occurs but the other does not. These are precise operations, not informal language alone. Translate statements such as "at most one failure" into set operations before calculating. A diagram showing overlapping regions helps identify the correct disjoint pieces.

### Counting versus probability

Counting answers how many arrangements satisfy a condition. Probability additionally assigns masses to outcomes. If the elementary outcomes are equally likely and finite, each mass is the reciprocal of their total count. In that particular situation, probability equals favorable count divided by total count. If masses differ, counting alone does not determine probabilities. A system with several failure categories can have equally many outcomes in each category and nevertheless have very different category probabilities.

The probability axioms apply regardless of whether a model is uniform. They supply relationships between events without specifying all elementary masses. In applications, the masses may come from symmetry assumptions, measured frequency data or a physical model. The calculation is conditional on those assumptions. Mathematical correctness does not establish that an assumed uniform sample is physically justified.

The central workflow is to choose a sample space, define the event exactly, identify the probability model, and only then select a counting or probability identity. This sequence avoids the most common mistakes in elementary probability.
`),
L('counting-product',4,'Theorem','Counting by stages and correcting overcounting',String.raw`
Suppose a procedure has m choices at the first stage and exactly n choices at the second stage for each first-stage choice. Pair each first-stage outcome with each of its permitted second-stage outcomes. These groups are disjoint because their first components differ, and each group has the same size. The total is mn. Repeating the argument gives a product for any finite sequence of stages with known numbers of choices.

When later choices depend on earlier ones, the counts may vary from branch to branch. Then the correct result is a sum over branches rather than a single naive product. A tree representation makes this distinction visible. If the first stage has alternatives i, each leading to \(n_i\) possible completions, the total is \(\sum_i n_i\). Multiplication is a special case when every branch has the same number of completions.

### Permutations and combinations

If r distinct positions must be filled from n distinguishable objects without replacement, there are n choices for the first, n−1 for the second and so on. The resulting ordered selection count is

$$
P(n,r)=\frac{n!}{(n-r)!}.
$$

An unordered r-element subset has exactly r! orderings, so the ordered selections split into equally sized classes indexed by subsets. Dividing gives the binomial coefficient.

$$
\binom nr=\frac{n!}{r!(n-r)!}.
$$

This quotient is justified because every subset has the same number of orderings. In a problem with repeated objects, the class sizes may differ unless the multiplicities are fixed. For a fixed multiset with multiplicities \(n_1,\ldots,n_k\) summing to n, the number of distinguishable arrangements is \(n!/\prod_i n_i!\). Label the identical objects temporarily and then divide by the number of label permutations that leave each visible arrangement unchanged.

A useful interpretation of the binomial coefficient is selecting positions. To make a binary string with exactly r symbols of one kind, choose which r of n positions contain them. This is the same number of choices as selecting r objects, even though the surface wording differs. Recognizing this shared structure is more reliable than matching formulas to isolated keywords.

### Identities through double counting

To prove an identity combinatorially, identify one finite collection and count it in two ways. Pascal's identity partitions subsets according to whether a chosen distinguished object is included. The sum of all binomial coefficients in a fixed row counts all subsets of an n-element set. Each object has two independent inclusion choices, yielding \(2^n\). These proofs establish identities without manipulating factorial expressions.

Double counting becomes especially valuable when events are overlapping. Partition a collection into mutually exclusive cases, count each once, and add. If direct partitioning is difficult, count all possibilities and subtract a complement. Inclusion–exclusion formalizes correction for overlapping restrictions.
`),
L('axioms-consequences',8,'Theorem','Axioms, disjoint decompositions and useful inequalities',String.raw`
Probability assigns nonnegative numbers to events, assigns one to the entire space, and adds over countable disjoint unions. The countable form matters even if many introductory exercises involve only finite sample spaces. These three requirements produce numerous familiar formulas as theorems.

The empty event has probability zero: disjointly adjoining it to the whole space cannot change the whole-space probability. Every event and its complement partition the space, giving the complement formula. If A is contained in B, the event B splits into A and the portion outside A. Nonnegativity of the latter gives monotonicity. Monotonicity combined with normalization implies every event probability lies between zero and one.

To find a formula for the probability of a union, partition it into A alone, the common portion, and B alone. Adding the separate probabilities of A and B counts the common portion twice, so subtract it once. This reasoning works for any probability measure, not just uniform counting.

$$
P(A\cup B)=P(A)+P(B)-P(A\cap B).
$$

For three events, subtract each pairwise intersection and restore the triple intersection. At an elementary outcome belonging to exactly k events, the inclusion–exclusion coefficient is \(k-\binom{k}{2}+\binom{k}{3}\), which equals one for k=1,2,3. This provides a pointwise justification. In general, the alternating sum counts an outcome of multiplicity k by \(\sum_{j=1}^k(-1)^{j+1}\binom{k}{j}=1\), obtained from the binomial theorem.

### Bounds without independence

The intersection is nonnegative, so the union is no greater than the sum of the individual probabilities. Iteration yields the union bound for finitely many events, and continuity of probability extends it to countable unions. This is valuable in reliability problems where dependence is not known. If several failure modes have known marginal probabilities, their sum gives an upper bound on the probability of at least one failure without requiring an independence model.

Rearranging inclusion–exclusion and using that a union has probability at most one gives a lower bound on the intersection. The upper bound comes from containment.

$$
\max(0,P(A)+P(B)-1)\le P(A\cap B)\le\min(P(A),P(B)).
$$

These limits are a fast check on proposed joint probabilities. For instance, two events of probability 0.9 cannot be disjoint because their intersection must have probability at least 0.8. An intersection larger than either event is impossible. When a problem supplies incompatible marginals and intersection data, the correct answer is that no probability model satisfies those numbers.

### Nested events and limiting arguments

A decreasing sequence of events represents progressively stricter requirements. An increasing sequence represents accumulated opportunities. Countable additivity implies that probabilities converge to the probability of the limiting union or intersection. The disjoint-increment proof is given in the existing supplementary theorem. This result justifies replacing an infinite collection of opportunities by a limit of finite calculations. It also distinguishes a limit of probabilities from the probability of a naive set of outcomes with no defined limiting operation.
`),
L('uniform-models',13,'Concept','Uniform sampling, replacement and reliability counting',String.raw`
Uniform sampling of a fixed-size subset and independent sampling with replacement are different experiments. Without replacement, the successive availability of objects changes. With replacement, the same object can be selected again. Therefore one must decide whether the sample consists of ordered draws or an unordered subset, whether repeated objects are permitted, and whether labels distinguish objects.

A uniform unordered sample of r objects from n has \(\binom nr\) equally likely outcomes. Suppose k of the objects have a property. An outcome containing exactly j property-bearing objects must choose j from those k and r−j from the other n−k. The favorable count is the product of the two binomial coefficients. Dividing by the total gives the sampling-without-replacement formula.

$$
P(J=j)=\frac{\binom kj\binom{n-k}{r-j}}{\binom nr}.
$$

The admissible values of j are those for which both selections are possible: it cannot be negative, exceed the sample size, exceed the number of property-bearing objects, or leave too many required objects of the other type. This distribution is commonly called hypergeometric; the counting argument is useful even if the named distribution is treated as supplementary. The probabilities sum to one because the favorable classes partition all samples by the value of j.

If the draws are with replacement and each draw has the same success probability, ordered success patterns can have equal probability for a fixed success count. That leads to the binomial distribution developed in Chapter 6. Do not substitute one formula for the other merely because both involve binomial coefficients.

### Complements and restrictions

For "at least one", direct counting may require summing many disjoint cases. The complement is often simpler: no event of the specified type occurs. Subtract its probability from one. For "exactly one", the complement is not "none"; it includes both zero and two or more. Read the quantifier carefully.

For arrangements with forbidden positions or overlapping restrictions, a direct count may be difficult because the restrictions interact. Inclusion–exclusion systematically subtracts and restores overlaps. Alternatively, a partition by structural pattern may make the sets disjoint from the outset. Both approaches can be compared as independent verification.

Engineering examples often combine these methods with assumptions about component independence. Counting can establish how many defect patterns are possible, but multiplying the probability of individual component states requires a separate probabilistic assumption. This distinction becomes central in Chapter 5, where conditioning and independence are defined precisely.
`),
L('example-stages',4,'Worked example','A design count with branch-dependent availability',String.raw`Problem: A test fixture offers three sensor types. Types A and B each permit four compatible amplifiers, while type C permits only two. Each compatible sensor–amplifier pair can be used in five enclosure choices. Count configurations.

Partition by sensor type. There are \(4\cdot5\), \(4\cdot5\) and \(2\cdot5\) configurations in the three disjoint branches. Hence the total is 50. A naive product using the maximum four amplifiers would give 60 and include ten incompatible designs.

The count is a sum of products because first-stage alternatives have unequal completion counts. To verify, first count the ten compatible sensor–amplifier pairs, then multiply by the five enclosures. Both approaches agree.`),
L('example-permutation',4,'Worked example','Ordered assignments versus committee selection',String.raw`Problem: From six candidates choose a team of three and designate distinct lead and reviewer roles among the team.

First choose the unordered team in \(\binom63=20\) ways. Within each team choose the lead in three ways and reviewer in two. The total is 120.

Alternatively assign the lead and reviewer from all candidates in \(6\cdot5=30\) ways, then choose the remaining team member from four. Again the total is 120. This is a double-counting argument. Treating the team as a completely ordered list also gives 120 here because the two roles distinguish the first two positions and the third position is unique.`),
L('example-multiset',4,'Worked example','Repeated symbols and fixed multiplicities',String.raw`Problem: Count distinct arrangements of eight status labels containing three A, three B and two C symbols.

Choose three positions for A, then three of the remaining five for B; the final two receive C. Thus

$$
\binom83\binom53=56\cdot10=560.
$$

An independent count labels all eight symbols and divides the 8! permutations by \(3!3!2!\), yielding the same result. Division is valid because every visible string corresponds to exactly that many labelled arrangements. Changing the counts of symbols would change this class size, so the formula applies to the fixed multiplicities in the problem.`),
L('example-constraints',4,'Worked example','Counting nonnegative allocations',String.raw`Problem: Distribute seven identical tokens among three labelled bins, allowing empty bins. The allocation is a triple of nonnegative integers summing to seven.

Represent seven tokens by marks and use two dividers to separate the bins. There are nine positions containing seven marks and two dividers. Choosing divider positions determines exactly one allocation.

$$
N=\binom92=36.
$$

Adjacent dividers or a divider at an endpoint represent empty bins. If each bin had to receive at least one token, allocate one to each first and distribute the remaining four; the answer would be \(\binom62=15\). The method relies on identical tokens and labelled bins.`),
L('example-union',8,'Worked example','Diagnose inconsistent event probabilities',String.raw`Problem: A report claims P(A)=0.7, P(B)=0.8 and P(A∩B)=0.3. Determine whether a model can have these values.

Inclusion–exclusion gives P(A∪B)=0.7+0.8−0.3=1.2, contradicting normalization and monotonicity. Equivalently, the lower bound on the intersection is 0.5, so 0.3 is impossible.

The error cannot be fixed by assuming independence because the reported intersection itself contradicts the axioms. This check is useful before calculating conditional probabilities from supplied data. The correct conclusion is inconsistency, not a probability greater than one.`),
L('example-three-events',8,'Worked example','Three-event inclusion–exclusion',String.raw`Problem: Three error flags have probabilities 0.30, 0.25 and 0.20. Pairwise intersections are 0.10, 0.08 and 0.05, and the triple is 0.03. Find the probability of at least one flag.

Add singles, subtract pairs, restore the triple:

$$
P(A\cup B\cup C)=.75-.23+.03=.55.
$$

The complement, no flag, has probability 0.45. The union bound alone would give at most 0.75, so the known overlaps improve the result. The calculation does not assume that flags are independent. Restoring the triple is necessary because a triple-overlap outcome was counted three times and subtracted three times, leaving zero before the final correction.`),
L('example-sample',13,'Worked example','Exactly two defective units in a uniform sample',String.raw`Problem: A batch contains ten items, of which three are defective. Draw four distinct items uniformly. Find the probability of exactly two defects.

There are \(\binom{10}{4}=210\) samples. Favorable samples choose two from three defective and two from seven sound items. Thus

$$
P(J=2)=\frac{\binom32\binom72}{\binom{10}4}=\frac{63}{210}=0.3.
$$

This is not the binomial probability for four independent trials because drawing without replacement changes the composition. As a check, the counts for zero, one, two and three defects are 35, 105, 63 and 7, summing to 210. The event classes are disjoint and exhaustive.`),
L('example-complement',13,'Worked example','At least one selected component from a category',String.raw`Problem: A shelf has five red and seven blue modules. Choose three distinct modules uniformly. Find the probability of selecting at least one red module.

The complement contains three blue modules and has \(\binom73=35\) outcomes out of \(\binom{12}3=220\). Hence the required probability is \(1-35/220=37/44\).

A direct check adds the counts for one, two and three red modules: \(5\cdot21+10\cdot7+10=185\), giving the same ratio. The complement method avoids three cases. The denominator describes unordered uniform samples, so the numerator must use the same representation.`),
L('example-adjacent',13,'Worked example','Forbidden adjacency by a gap argument',String.raw`Problem: Arrange four identical A labels and three identical B labels in a row so that no two B labels are adjacent.

Place the four A labels first. They create five gaps, including the two ends. A valid arrangement places one B label in each of three distinct gaps. The count is \(\binom53=10\). There are \(\binom73=35\) unrestricted strings, so under a uniform string model the probability is \(2/7\).

The gap argument gives a bijection: every valid string identifies exactly three occupied gaps, and every such choice produces a valid string. Multiplying by 3! would incorrectly distinguish identical B labels.`),
L('example-dice',13,'Worked example','Probability of a total using elementary outcomes',String.raw`Problem: Two fair six-sided dice are rolled. Find the probability that their sum is at least ten.

The ordered outcome space has 36 equiprobable pairs. Sum ten has three pairs, sum eleven has two, and sum twelve has one. These cases are disjoint. The answer is \(6/36=1/6\).

A common incorrect argument counts three favorable sums among eleven possible sums, giving 3/11. The sums are not equally likely, as the corresponding counts show. If the dice were not fair or were dependent, the ordered pairs might also have unequal masses and would need a different model.`)
];
export const exercises=[
Q("sample-space","Conceptual","Foundation",3,"Write an elementary sample space for two binary tests recording both results.","Keep order.","\\(\\{00,01,10,11\\}\\)."),
Q("sets","Conceptual","Foundation",3,"Express exactly one of A and B occurring as a set.","Exclude the overlap.","\\((A\\setminus B)\\cup(B\\setminus A)\\)."),
Q("complement","Proof","Foundation",3,"Derive the complement formula from the axioms.","Partition the full space.","A and its complement are disjoint with union Ω; hence P(Aᶜ)=1−P(A)."),
Q("monotonicity","Proof","Intermediate",4,"Prove monotonicity if A⊆B.","Split B into disjoint pieces.","P(B)=P(A)+P(B\\\\A)≥P(A)."),
Q("product","Numerical","Foundation",3,"A design has 3 independent choices of material and 5 choices of finish. Count designs.","Use the product rule.","15."),
Q("branches","Numerical","Intermediate",4,"Three project types have respectively 2, 4 and 7 allowable teams. Count type–team pairs.","Add disjoint branch counts.","2+4+7=13."),
Q("ordered","Numerical","Foundation",3,"Choose and order 3 distinct objects from 8.","Use the decreasing choices.","8·7·6=336."),
Q("unordered","Numerical","Foundation",3,"Choose 3 objects from 8 without regard to order.","Divide ordered choices by 3!.","\\(\\binom83=56\\)."),
Q("pascal","Proof","Intermediate",4,"Prove \\(\\binom nr=\\binom{n-1}r+\\binom{n-1}{r-1}\\).","Distinguish inclusion of one object.","Partition the r-subsets into those excluding and including the distinguished object."),
Q("subsets","Proof","Intermediate",4,"Prove the sum of all binomial coefficients in row n is 2ⁿ.","Count subsets in two ways.","Group by subset size or choose include/exclude independently for each object."),
Q("multinomial","Numerical","Intermediate",4,"Count strings containing two X, two Y and one Z.","Divide 5! by repeated-label factorials.","5!/(2!2!)=30."),
Q("allocation","Numerical","Intermediate",4,"Count nonnegative integer triples with sum 4.","Use two dividers among six positions.","\\(\\binom62=15\\)."),
Q("union","Numerical","Foundation",3,"If P(A)=0.4,P(B)=0.6,P(A∩B)=0.15, find union.","Subtract overlap.","0.85."),
Q("bounds","Proof","Intermediate",5,"Prove the intersection lower bound P(A)+P(B)−1.","Use union probability ≤1.","Rearrange inclusion–exclusion."),
Q("union-bound","Engineering application","Intermediate",4,"Three failure modes have probabilities 0.02,0.03,0.04, dependence unknown. Bound their union.","Use union bound.","At most 0.09; no independence assumption is required."),
Q("sample","Numerical","Intermediate",5,"From 5 sound and 3 defective objects select 2 without replacement. Find exactly one defect.","Count one from each group.","15/28."),
Q("none","Numerical","Intermediate",4,"In the previous batch, find the probability of no defects.","Both chosen from 5 sound.","10/28=5/14."),
Q("forbidden","Numerical","Advanced",5,"How many permutations of three labels avoid all three matching positions?","Inclusion–exclusion.","3!−3·2!+3·1!−1=2."),
Q("continuity","Proof","Advanced",6,"Prove continuity from below for increasing events.","Use disjoint increments.","Write the union as disjoint successive differences; partial sums are P(Aₙ), so countable additivity proves the limit."),
Q("nonuniform","Conceptual","Advanced",4,"Why cannot one compute a probability by favorable-count ratio for arbitrary finite sample spaces?","Consider unequal elementary masses.","The ratio assumes each elementary outcome has equal mass; otherwise sum the actual probabilities.")
];
