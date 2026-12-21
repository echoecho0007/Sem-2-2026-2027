import {lesson as L} from '../book/author.mjs';
// These original sessions extend, rather than replace, the existing chapter.
const checkpoint=(question,choices,correct,feedback)=>({question,choices,correct,feedback});
const session=(id,start,title,body,explorer,checkpoints)=>({...L('tutor-'+id,start,'Concept',title,body,'Guided tutoring · suggested course coverage'),explorer,checkpoints});
export const sessions=[
session('local-to-global',0,'Session 1 · How a local rate determines an entire curve',String.raw`
### Start with what you already know

Imagine a quantity y whose value at x=0 is 1. At that instant, suppose we know its derivative is 1. Can we determine y at x=2? No. Knowing the slope at one point determines only a tangent line, not the full curve. The functions \(1+x\), \(1+x+x^2\) and \(e^x\) all share the same value and derivative at zero, yet differ later. We need a rule specifying how the derivative changes as the solution moves through the plane.

Now suppose the rule is \(y'=y\). At the initial point the slope is 1. If the state increases to 2, the slope must become 2. If it increases to 3, the slope must become 3. The curve steepens because the rate depends on the current state. The straight line \(1+x\) cannot obey this changing rule beyond zero: its derivative remains one while its height changes. The function \(e^x\), however, has derivative equal to itself everywhere. This is the first major conceptual distinction: an ODE is a rule for slopes throughout a region, whereas an initial condition supplies a starting point.

### Construct a tiny step and understand its error

If a differentiable solution passes through \((x_0,y_0)\), the derivative definition implies

$$
y(x_0+h)=y_0+h f(x_0,y_0)+o(h).
$$

Here the remainder divided by h tends to zero as h tends to zero. If the solution has a bounded second derivative locally, Taylor's theorem gives an error of order \(h^2\). This motivates an approximate step \(y_{j+1}=y_j+h f(x_j,y_j)\), known as Euler's method. Numerical methods are supplementary to the stated analytical syllabus, but one step is an excellent mental model: use the slope at your current point to make a short prediction, then recompute the slope at the new point. Repeating a finite step is not the same thing as solving exactly.

For \(y'=y,\ y(0)=1\), a step of one gives y(1) approximately 2. Two steps of one half give \(1.5^2=2.25\). Four quarter steps give \(1.25^4\approx2.4414\). The exact value is \(e\approx2.7183\). The approximations are low because the true curve is convex and its tangent lies below it. With n equal steps the predicted endpoint is \((1+1/n)^n\), which tends to e. This is a concrete connection between a familiar limit from calculus and the behavior of a differential equation.

### Read a field before solving

A direction field displays the slope rule at many positions. The short segments are tangent directions, not pieces of a single precomputed trajectory. For \(y'=y\), the slope depends only on height: all points at the same height have parallel segments. At y=0 the segments are horizontal. Above zero they rise; below zero they fall. If the initial state is negative, the exact solution \(-e^x\) decreases as x increases. It is not a positive growth curve just because its rate coefficient is positive. The sign of the state matters.

Compare that with \(y'=x\). Now each vertical column has the same slope. At x=0 every segment is horizontal, but a horizontal line y=c is not a solution over a nontrivial interval: away from zero its derivative is zero and the prescribed slope is nonzero. A zero slope at a point is not the same as an equilibrium solution. For an autonomous equation \(y'=g(y)\), a constant state is an equilibrium exactly when \(g(y_*)=0\).

A curve in a direction field must remain tangent to the prescribed segments. Two curves cannot cross at a regular point if the IVP is locally unique. This geometric observation is useful even when an equation cannot be integrated using elementary functions.

### Try the explorer

Change the rate, initial value and numerical step count. Compare the exact curve against the finite-step approximation. Watch how negative initial values reverse the vertical position of the solution, how a zero initial state remains constant, and how increasing the number of steps improves the endpoint approximation. Then try a negative rate. With y positive the solution decays; with y negative it rises toward zero. The equation controls the sign of the derivative, not a universal visual direction.
`,'euler',[
checkpoint('For y′=x, which statement is correct?',['Every horizontal line is an equilibrium.','All points at x=0 have zero slope, but a constant function is not a solution on an interval.','All points at y=0 have zero slope.'],1,['A constant function has derivative zero even when x is nonzero.','Correct: a zero slope at one position does not make a constant trajectory.','The slope depends on x, not y.']),
checkpoint('Why does the first Euler approximation to e at step size one underestimate it?',['The exact exponential is convex and its tangent lies below it.','The derivative of eˣ is negative.','The initial value was changed.'],0,['Correct: the tangent uses the initial slope rather than the increasing slope.','The exponential derivative is positive.','Both curves use the same initial value.'])
]),
session('separation-proof',3,'Session 2 · Separation is an inverse-function construction',String.raw`
### The reason separation works

Suppose the equation is \(y'=f(x)g(y)\). Many solutions are found by writing \(dy/g(y)=f(x)\,dx\). But the symbols do not literally represent two independent quantities that can be cancelled at will. The rigorous argument uses the chain rule. Choose a connected interval J on which g is continuous and never zero. Let \(G\) be an antiderivative of \(1/g\) there. Along any solution that remains inside J,

$$
(G\circ y)'=G'(y)y'=\frac{f(x)g(y)}{g(y)}=f(x).
$$

Fix an initial point \((x_0,y_0)\) with \(y_0\in J\). Integrating gives the implicit relation

$$
G(y(x))=G(y_0)+\int_{x_0}^{x}f(r)\,dr.
$$

The left-hand function G is strictly monotone on J because its continuous derivative never vanishes and therefore keeps one sign. It is invertible onto its image. The relation defines a differentiable solution wherever the right-hand side belongs to that image, by the inverse function theorem. Differentiating this constructed solution proves the converse: it solves the original equation. This proof tells you exactly where separation is valid, why an implicit relation can become explicit, and why the domain is part of the answer.

### A worked problem with two possible branches

Solve \(y'=x/y,\ y(1)=2\). The right side is undefined when y=0. On the positive branch multiply by y and integrate from the initial point:

$$
\int_2^{y(x)}v\,dv=\int_1^x r\,dr,
\qquad y(x)^2=x^2+3.
$$

The square root must be positive because y(1)=2. Hence \(y=\sqrt{x^2+3}\). Its radicand is strictly positive for every real x, so the maximal solution interval is the real line. Verification: differentiating gives \(y'=x/\sqrt{x^2+3}=x/y\). The negative square root satisfies the differential equation but not the data.

Now change only the initial value to \(y(1)=1/2\). The same calculation yields \(y^2=x^2-3/4\). The initial point lies on the positive x side, so the maximal interval is \((\sqrt3/2,\infty)\). At its left endpoint the state tends to zero, where the original equation is undefined. On the negative x side the same algebraic formula describes another disconnected graph, not an extension of the IVP solution through the gap.

The lesson is not just to choose a sign. When the inverse map is defined only on part of the real line, the initial point selects a connected interval as well as a branch. A correct examination answer states that interval and explains why it cannot be enlarged.

### A zero factor is not a removable inconvenience

Consider \(y'=y(1-y)\). If we divide by \(y(1-y)\), we lose the constant solutions y=0 and y=1. Those must be tested separately. On the interval 0<y<1, decompose

$$
\frac1{y(1-y)}=\frac1y+\frac1{1-y}.
$$

The second antiderivative is \(-\ln|1-y|\), not \(+\ln|1-y|\). Thus \(\ln|y/(1-y)|=x+C\). For an initial state strictly between the equilibria, the ratio is positive, and solving the implicit equation gives \(y=1/(1+A e^{-x})\) with \(A=(1-y_0)/y_0\) for initial x=0. This derivation cannot justify taking a solution through an equilibrium, because the division excluded those points.

### Examination reasoning

A separation problem is fully solved when you can answer four questions: what was divided by; on what connected region was it nonzero; which inverse branch agrees with the data; and how can the final result be verified without using the derivation? Writing just an antiderivative and an arbitrary constant leaves several of these questions unanswered.
`,null,[
checkpoint('For y′=x/y with y(1)=1/2, why is x=√3/2 excluded?',['The solution reaches a state where the original right side is undefined.','The antiderivative of x is undefined there.','All positive square roots are forbidden.'],0,['Correct: the original equation requires y≠0.','The antiderivative is defined everywhere.','The positive branch is required by the initial value.'])
]),
session('existence-interval',7,'Session 3 · Existence, uniqueness and finite-time escape',String.raw`
### Separate three different questions

Existence asks whether at least one solution passes through the initial point. Uniqueness asks whether two different solutions can pass through it. Global existence asks whether a solution can continue over the entire desired interval. Local existence and uniqueness do not automatically give global existence.

A standard sufficient local existence result is Peano's theorem: if \(f(x,y)\) is continuous in a neighborhood of the initial point, there is a local solution of \(y'=f(x,y)\). A standard local uniqueness result, Picard–Lindelöf, additionally requires f to be locally Lipschitz in y (uniformly in x on a suitable rectangle). Continuity of \(f_y\) on a neighborhood is a convenient sufficient condition for this Lipschitz hypothesis by the mean value theorem. These are cited standard theorems here, not proved from scratch; the following argument explains the uniqueness mechanism.

### Why a Lipschitz bound prevents branching

Suppose u and v solve the same IVP on a common small interval and \(f\) has Lipschitz constant L in y. Integrating their equations from the common initial point gives

$$
|u(x)-v(x)|\le L\int_{x_0}^{x}|u(r)-v(r)|\,dr
$$

for x≥x₀. On a subinterval of length h with Lh<1, let M be the maximum of the continuous difference magnitude. Then \(M\le LhM\), forcing M=0. Repeating this argument on overlapping sufficiently small intervals proves that the two solutions agree throughout the connected region of regularity. The backward-time direction follows by integrating toward the left endpoint with absolute values. This elementary estimate illustrates why bounded sensitivity of the slope to the state prevents two solutions from departing from the same initial point.

The theorem's condition is sufficient, not necessary. If a Lipschitz condition fails, we cannot conclude automatically that uniqueness fails. We must examine the equation or construct distinct solutions.

### Continuous slope, multiple trajectories

Consider \(y'=2\sqrt{|y|}\), \(y(0)=0\). The function on the right is continuous at zero but not locally Lipschitz there: for positive y, the ratio \(2\sqrt y/y=2/\sqrt y\) becomes arbitrarily large. For every a≥0, define

$$
y_a(t)=
\begin{cases}
0,&0\le t\le a,\\
(t-a)^2,&t>a.
\end{cases}
$$

The derivatives on the two sides agree at t=a, where both are zero. For t>a, differentiating yields \(2(t-a)\), equal to \(2\sqrt{|y_a|}\). Before a both sides are zero. Hence all these functions solve the same forward IVP. We also have the identically zero solution. The example explicitly demonstrates nonuniqueness instead of trying to infer it from failure of a sufficient condition.

### Smooth dynamics can still have finite-time escape

For \(y'=k y^2\), a nonzero initial state at t=0 gives

$$
-\frac1{y(t)}+\frac1{y_0}=kt,
\qquad y(t)=\frac{y_0}{1-ky_0t}.
$$

If \(ky_0>0\), the pole lies in forward time at \(1/(ky_0)\); the maximal interval is \((-\infty,1/(ky_0))\). If \(ky_0<0\), the pole lies in backward time and the maximal interval is \((1/(ky_0),\infty)\). When either k or y₀ is zero the solution is constant. Although the polynomial slope function is smooth everywhere, the nonzero solution can diverge in finite time. No finite differentiable continuation across the pole is possible.

This is distinct from the earlier equation \(y'=x/y\), where a solution can approach a finite state at a location where the slope law is undefined. In one case the state escapes to infinity; in the other it reaches the boundary of the domain. Both prevent continuation as a solution of the original equation.

### Try the branch explorer

Vary k and y₀ independently. Predict whether the pole lies in the past or future before inspecting the output. The graph shows only the maximal branch containing the initial point; it deliberately does not draw the disconnected rational branch across the pole. Set y₀=0 to see the equilibrium, then make k negative while keeping y₀ positive. Observe that a positive state can decay toward zero without crossing it.

An exam question may ask you to prove maximality rather than merely compute the solution. State the interval explicitly, verify the equation there, and explain why no finite continuous extension across its finite endpoint is possible.
`,'escape',[
checkpoint('Does continuity and smoothness of f everywhere imply a solution exists for all time?',['Yes, because a smooth slope never diverges at finite y.','No; y′=y², y(0)=1 escapes at t=1.','No, because smooth f never guarantees local uniqueness.'],1,['The state itself can become unbounded even when f is smooth at every finite point.','Correct: local regularity is not a global boundedness condition.','A continuously differentiable f is locally Lipschitz in y.']),
checkpoint('If k>0 and y₀<0 in y′=ky², where is the pole?',['Forward in time.','At t=0.','Backward in time.'],2,['The product ky₀ is negative, so its reciprocal is negative.','The initial state is finite and the denominator is one at zero.','Correct. The forward solution approaches zero from below.'])
]),
session('engineering-transfer',10,'Session 4 · Engineering reasoning: choose scales, derive, verify',String.raw`
### Derive before memorizing

A well-mixed thermal model for a body of heat capacity C in a fixed environment has energy loss rate proportional to temperature difference. Write \(C T'=-h(T-T_a)\), where h is the effective heat-transfer conductance. If C and h are positive constants, define \(k=h/C\). Its units are inverse time. With the excess \(z=T-T_a\), the equation is \(z'=-kz\).

The solution \(T(t)=T_a+(T_0-T_a)e^{-kt}\) contains three pieces of physical information: the environment sets the equilibrium, the initial excess determines the signed amplitude, and k determines the relaxation rate. A body colder than the environment has negative excess and its temperature increases toward the environment. The same formula describes both heating and cooling without changing the sign of k.

Suppose the ambient temperature is 20 degrees, the initial temperature is 80 degrees and the temperature after five minutes is 50 degrees. The excess has changed from 60 to 30. Therefore \(e^{-5k}=1/2\), so \(k=\ln2/5\) per minute. When will the temperature reach 27.5 degrees? The target excess is 7.5, one eighth of the original. It requires three halvings, hence 15 minutes. Direct logarithmic solution gives the same result. If the target equals the ambient exactly, the model approaches it asymptotically; it never reaches it at finite time unless the initial excess was zero.

### Use dimensionless variables to see universal behavior

Take \(\theta=(T-T_a)/(T_0-T_a)\) for nonzero initial excess and \(\tau=kt\). The equation becomes \(d\theta/d\tau=-\theta\) with \(\theta(0)=1\). The physical parameters no longer appear in the normalized model. This explains why bodies with different temperatures and time constants can share a universal normalized response. It also separates a model comparison from a choice of units.

Contrast this exponential model with logistic growth \(y'=ry(1-y/K)\). The factor \(1-y/K\) changes the fractional growth rate as the state approaches carrying capacity. Normalize \(z=y/K\) and \(\tau=rt\); then \(dz/d\tau=z(1-z)\). There are two equilibria, zero and one. For 0<z<1 the solution increases; for z>1 it decreases toward one. The sign of the rate on each interval provides the stability picture before integration.

### Determine whether an answer is physically admissible

A mathematical solution may continue outside the time interval over which the original assumptions are valid. A draining vessel can have an algebraic continuation to negative volume, which is physically meaningless. A finite-time singularity of a growth model can indicate that a simplifying closure ceases to hold before the predicted divergence. A constant-ambient thermal law assumes the environment does not appreciably change and that the body's internal temperature is approximately uniform. These are modeling assumptions, not mathematical theorems.

A written solution should therefore distinguish mathematical and physical domains. Start with the balance, define variables and units, give the ODE and data, solve on the valid branch, verify the equation and initial condition, and interpret the result under the stated assumptions.

### Final mastery challenge

Without looking at a formula sheet, explain why a constant fractional loss rate yields an exponential, why a constant absolute loss rate yields a line, and why a state-dependent fractional rate can yield a nonlinear saturation curve. These three models have different differential laws even though each might describe a decreasing or increasing quantity. A graph alone is not enough to identify the law; the derivative relation is the governing assumption.

Before Chapter 2, you should be able to recognize when a first-order equation separates, retain equilibria, select the correct branch and interval, prove the separated formula using the chain rule, and interpret a parameter's units. When the right side cannot be factored, do not force separation. Exactness and linear integrating factors provide new structures for those equations.
`,null,[
checkpoint('A body cools from 80 toward ambient 20; after 5 min it reaches 50. When will it reach 20 exactly in the ideal model?',['At 10 min.','At 15 min.','It approaches 20 asymptotically.'],2,['The exponential excess remains positive at any finite time.','At 15 minutes the temperature is 27.5.','Correct: a nonzero exponential excess does not vanish at finite time.'])
])
];
