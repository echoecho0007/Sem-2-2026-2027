import {lesson as L,exercise as Q} from './author.mjs';
export const lessons=[
L('differential-form',0,'Concept','Two complementary ways to solve a first-order equation',String.raw`
A separable equation offers a direct route from a rate to an integral. But many equations that arise naturally in engineering do not factor into a product. One example is a state driven by an external input while simultaneously losing some of its stored quantity. Another is a constraint on a path in a plane. The former is naturally handled by an integrating factor for a linear equation, and the latter by identifying a scalar potential whose value stays constant along a solution. These methods look different but share an idea: convert the equation into the derivative of a single expression that can be integrated directly.

Consider the differential form \(M(x,y)\,dx+N(x,y)\,dy\). Along a differentiable path parameterized by \(t\), its rate of accumulation is \(M(x(t),y(t))x'(t)+N(x(t),y(t))y'(t)\). If a scalar function \(\Phi\) has partial derivatives \(M,N\), the chain rule identifies this rate as the derivative of the scalar along the path. Therefore a zero differential form describes a path on which the potential is constant.

$$
\frac{d}{dt}\Phi(x(t),y(t))
=\Phi_xx'(t)+\Phi_yy'(t)=0.
$$

When the independent variable is x and \(N\ne0\), the slope of the level curve is \(-M/N\). Where \(N=0\) the curve may have a vertical tangent or a singular point. The implicit equation may still be meaningful, but it need not describe a differentiable graph of y as a function of x at that location. This geometric viewpoint avoids the mistaken assumption that an implicit solution always has a global explicit expression.

A normalized linear equation instead describes a single unknown as a function of one independent variable. Its defining feature is that the derivative and the unknown occur linearly. The coefficients and forcing may vary in the independent variable. The task is to make the left-hand side an exact derivative of a product. The resulting solution is explicit as an integral, even if the integral has no elementary antiderivative.

This chapter develops both ideas, shows why the necessary assumptions matter, and gives a method-selection framework. First test the original domain, then recognize the structure, then solve and verify. A mechanically correct procedure applied outside its valid region can produce an invalid answer.
`),
L('exactness-rigorous',4,'Theorem','Local and global exactness: what the cross-partial test actually proves',String.raw`
Let M and N have continuous first partial derivatives on an open rectangle. If there is a twice continuously differentiable potential with these as its first derivatives, then equality of mixed partials makes \(M_y=N_x\) necessary. The sufficiency direction is the important one. Choose a reference point \((a,b)\) inside the rectangle and construct a potential by traversing first horizontally and then vertically.

$$
\Phi(x,y)=\int_a^x M(s,b)\,ds+\int_b^y N(x,t)\,dt.
$$

The derivative with respect to y is N by the fundamental theorem of calculus. For the derivative with respect to x, differentiate the second integral under its sign; continuity of the partial derivative justifies the operation. Now use the assumed equality of cross partials.

$$
\begin{aligned}
\Phi_x&=M(x,b)+\int_b^yN_x(x,t)\,dt\\
&=M(x,b)+\int_b^yM_y(x,t)\,dt=M(x,y).
\end{aligned}
$$

Thus the form is exact on the rectangle. This construction also supplies an algorithm. Integrate one coefficient with respect to its associated variable, allowing the integration constant to depend on the other variable. Match the remaining partial derivative to determine that function. Do not replace the unknown function by an ordinary scalar constant too early: the other variable was held fixed in the first integration.

### Why the domain assumption matters

The construction above uses horizontal and vertical paths lying entirely within the domain. On a more general simply connected open domain, a closed continuously differentiable form also admits a potential under the usual hypotheses; this is a standard extension of the local result. On an open domain with holes, local exactness may not produce a single-valued global potential. The punctured-plane angle form is a standard illustration: the cross partials agree away from the origin, but integrating around a full circle yields a nonzero circulation. A genuine single-valued potential would have zero change after returning to the starting point.

For an examination problem, distinguish the requested conclusion. To prove exactness on a rectangle, the construction is sufficient. To prove global path independence on a general domain, state the needed topological assumption. To show a counterexample, exhibit a closed loop with nonzero integral rather than merely stating that a hole exists. A hole can permit failure but does not force every closed form to fail.

### Constant-potential solutions

Once the potential has been found, differentiate \(\Phi(x,y(x))=C\) to recover the original differential form. The implicit-function theorem gives a differentiable local graph where the y-partial is nonzero. If it vanishes, inspect the geometry and original equation rather than dividing blindly. These conditions connect the formal exactness theorem with the actual solution interval.
`),
L('integrating-factor-derivation',9,'Derivation','Designing an integrating factor by enforcing exactness',String.raw`
Multiplying an equation by a nonvanishing scalar function does not change its zero set on the stated domain. The multiplier can therefore be chosen to improve the algebraic structure. For a differential form, exactness of the multiplied coefficients requires equality of their cross partials. Expanding the products yields a first-order equation for the multiplier itself.

$$
(\mu M)_y=(\mu N)_x
\quad\Longleftrightarrow\quad
M\mu_y-N\mu_x=\mu(N_x-M_y).
$$

Solving this equation for an arbitrary two-variable multiplier is itself a problem in partial differential equations. The introductory method therefore searches for a multiplier depending on a single variable. If \(\mu=\mu(x)\), the y-derivative of the multiplier vanishes, giving an equation for its logarithmic derivative. If the resulting ratio depends only on x, integration supplies a multiplier.

$$
\frac{\mu'(x)}{\mu(x)}=\frac{M_y-N_x}{N}.
$$

Similarly, when \(\mu=\mu(y)\), the required ratio is \((N_x-M_y)/M\). These expressions are derived, not memorized sign conventions. Always start from equality of the multiplied cross partials if uncertain about the sign.

There are two important restrictions. First, the ratio is derived by division, so it must be considered on a domain where the denominator is nonzero or where a removable singularity has been explicitly resolved. Second, the selected integrating factor must not vanish on the working domain. Multiplication by zero would introduce new points at which the multiplied equation vanishes regardless of the original equation. An exponential of a finite real integral automatically avoids that problem.

### Normalization can change the multiplier

Suppose an equation is first divided by a nonzero coefficient to place it in normal form. The integrating factor of the normalized equation need not equal the integrating factor of the original differential form. Their product relationship reflects the preliminary normalization. The final solution sets agree on the domain where all multiplying and dividing factors are nonzero. This distinction is useful for avoiding apparent contradictions when solving the same problem by two methods.

If neither one-variable ratio qualifies, the equation may still have a more general integrating factor. Failure of this elementary test is not a proof that no integrating factor exists. In an introductory examination, look for another recognizable structure such as separability or linearity before attempting more general methods.
`),
L('linear-structure',11,'Theorem','The integrating factor as a fundamental solution',String.raw`
Normalize a first-order linear equation to \(y'+P(x)y=Q(x)\) on an interval on which the leading coefficient is nonzero and the normalized coefficients are continuous. We seek a positive function \(\mu\) for which the left side after multiplication equals the derivative of a product. The product rule imposes \(\mu'=P\mu\). A convenient normalization sets the multiplier equal to one at the initial point.

$$
\mu(x)=\exp\left(\int_{x_0}^xP(s)\,ds\right),\qquad
(\mu y)'=\mu Q.
$$

Integrating produces a solution with the initial value already included.

$$
y(x)=e^{-\int_{x_0}^x P(s)\,ds}y_0+
\int_{x_0}^x e^{-\int_t^x P(s)\,ds}Q(t)\,dt.
$$

The first term is the response to the initial state in the absence of forcing. The second is the accumulated response to the external input. The exponential between t and x measures how much of the input at t survives until the observation point. This representation is particularly useful in engineering because it distinguishes initial transients from driven behavior.

The derivation proves existence on the interval: the right side is differentiable by the product rule and fundamental theorem of calculus, satisfies the initial value, and solves the equation. It also proves uniqueness. If two solutions agree initially, subtract their equations. The product of their difference with the nonzero multiplier is constant and initially zero. Their difference must vanish throughout the interval. Unlike a general nonlinear first-order equation, a normalized linear equation with continuous coefficients has a solution throughout the stated coefficient interval.

### Stability and forcing

For constant positive P, the homogeneous response decays exponentially forward in time; for negative P it grows. If Q is constant, the equilibrium is Q/P when P is nonzero. Subtract the equilibrium to recover a simple homogeneous transient. If Q varies, a steady constant need not exist; the integral term retains the entire input history. When P is time dependent, the cumulative integral determines attenuation rather than its final value alone.

A useful limiting check is P approaching zero for constant coefficients. The solution should approach the direct integral of the forcing. An expression containing division by P may look singular, but its limit can be finite. Such checks catch errors in exponential signs and normalization.

The same mathematical form reappears in a heat-equation modal coefficient and in first-order circuit responses. Later chapters will recover the constant-coefficient formula via Laplace transforms. That is a different derivation of the same solution, not a different physical law.
`),
L('bernoulli-transform',14,'Derivation','Bernoulli equations: linearity hidden by a change of variable',String.raw`
A Bernoulli equation contains one nonlinear power of the unknown in addition to a linear derivative and linear term. It has the form \(y'+Py=Qy^n\). For \(n=0\) or \(n=1\) the equation is already linear. Otherwise, on a branch where powers and division are well defined, multiply by \((1-n)y^{-n}\). The chain rule identifies the derivative of a new variable.

$$
v=y^{1-n},\qquad v'+(1-n)Pv=(1-n)Q.
$$

This is an ordinary linear equation for v. Solve it with the transformed initial value, then invert the substitution on the original admissible branch. The transformation is useful because its derivative includes exactly the factor that removes the nonlinear power on the right side. There is no general permission to apply it at y=0; if zero is a solution of the original equation, retain it separately. For noninteger powers, real negative branches may be undefined or require a separate interpretation.

A transformed linear solution can cross a value at which inversion fails. For example, with \(n=2\), the new variable is the reciprocal of the original. A zero of the new variable indicates that the original solution becomes unbounded. The transformed equation may be perfectly regular across this value, while the original equation is not. Hence an interval of existence for v is not automatically an interval of existence for y.

### Choosing among methods

Start by checking whether the equation already separates. If it has a differential-form presentation with an evident potential, test exactness. If it is linear after normalization, the integrating factor is guaranteed on a regular coefficient interval. If it has a Bernoulli power, try the power substitution. A problem can admit several methods. Select the one with the least unnecessary algebra, but use an independent check by substitution whenever possible.

For written examinations, show the derivation of the multiplier or substitution instead of writing only the final formula. A method-selection explanation demonstrates that the procedure is applicable and can reveal a domain restriction that would otherwise be missed.
`),
L('example-exact-polynomial',8,'Worked example','Construct a polynomial potential',String.raw`Problem: Solve \((3x^2+2y)\,dx+(2x+4y)\,dy=0\) through \((0,1)\).

Cross partials are both two, so the form is exact on the plane. Integrate M in x and match the y-partial.

$$
\Phi=x^3+2xy+h(y),\quad h'(y)=4y,\quad \Phi=x^3+2xy+2y^2.
$$

The initial value gives \(\Phi=2\). Differentiation of the implicit result returns the original equation. At the initial point, N equals four, so it defines a local differentiable graph. The implicit result is preferable to selecting a quadratic branch everywhere without checking its discriminant. This example demonstrates the function-of-y integration constant.`),
L('example-trig-potential',8,'Worked example','Recognize an exact trigonometric differential',String.raw`Problem: Solve \((y\cos x+1)\,dx+\sin x\,dy=0\) through \((\pi/2,2)\).

The cross partials are both cosine x. Notice that the differential of \(y\sin x\) supplies both terms involving y. The potential is \(y\sin x+x\). Hence

$$
y(x)=\frac{2+\pi/2-x}{\sin x},\qquad 0<x<\pi.
$$

At the initial point the numerator is two, and the denominator is one. Differentiating the implicit form verifies the original equation. At each endpoint of this interval, sine vanishes while the numerator does not, so the graph cannot extend there as a finite solution. Exactness alone does not remove singularities of the explicit graph.`),
L('example-topology',4,'Worked example','A closed form without a global potential',String.raw`Problem: Test the form \((-y\,dx+x\,dy)/(x^2+y^2)\) on the plane with its origin removed.

The cross partial derivatives agree wherever the denominator is nonzero, so the form is locally exact. Parameterize the unit circle by \(x=\cos t,y=\sin t\), \(0\le t\le2\pi\). The pullback of the differential form is \(dt\).

$$
\oint\frac{-y\,dx+x\,dy}{x^2+y^2}=2\pi.
$$

A global potential would give the integral of its derivative over a closed path, which is zero. This contradiction proves global non-exactness. The result is not a failure of mixed-partial calculus; it is a failure of the domain hypothesis required for the global conclusion.`),
L('example-xfactor',9,'Worked example','An x-dependent factor with a regular interval',String.raw`Problem: Solve \(2y\,dx+x\,dy=0\) through \((1,3)\) on x positive.

The cross-partial difference is one, divided by N=x. The multiplier is therefore x. Multiplication gives \(2xy\,dx+x^2\,dy=d(x^2y)\).

$$
x^2y=3,\qquad y=3x^{-2}.
$$

The normalized linear equation is \(y'+(2/x)y=0\), whose factor is \(x^2\), not x. Both approaches agree because dividing by x precedes the normalized multiplier. Direct substitution gives \(2y+xy'=0\). The maximal interval in the specified domain is the positive half-line.`),
L('example-yfactor',9,'Worked example','Find a y-dependent factor',String.raw`Problem: Solve \(y\,dx+3x\,dy=0\) on y positive through \((2,1)\).

Here \((N_x-M_y)/M=2/y\), so choose \(\mu=y^2\). The multiplied form is \(y^3\,dx+3xy^2\,dy=d(xy^3)\). The initial value determines the constant.

$$
xy^3=2,\qquad y=(2/x)^{1/3},\quad x>0.
$$

The chosen multiplier is nonzero on y positive. The original equation also has the constant solution y=0, which is not in that domain. The solution through the specified point remains positive and cannot pass through x=0 as a finite graph. This example shows why the ratio for a y-factor uses the opposite cross-partial difference.`),
L('example-linear-variable',11,'Worked example','Linear equation with a variable coefficient',String.raw`Problem: Solve \(y'+2xy=2x\), with \(y(0)=4\).

The multiplier is \(e^{x^2}\). The right side after multiplication is the derivative of that multiplier, so the integral is immediate.

$$
(e^{x^2}y)'=2xe^{x^2},\qquad y=1+3e^{-x^2}.
$$

The initial value is four. Differentiation gives \(-6xe^{-x^2}\); adding \(2xy\) leaves \(2x\), as required. This is a constant particular solution plus a homogeneous transient. The coefficient P changes sign at zero, but the cumulative integral from zero is nonnegative in either direction. The formula is defined for every real x.`),
L('example-linear-nonconstant',11,'Worked example','Forcing with a non-elementary integral',String.raw`Problem: Solve \(y'+2xy=1,\ y(0)=0\).

Again the multiplier is \(e^{x^2}\), but the multiplied right side has no elementary antiderivative. The definite-integral representation is the natural exact answer.

$$
y(x)=e^{-x^2}\int_0^x e^{t^2}\,dt.
$$

Differentiate using the fundamental theorem of calculus: the derivative is one minus \(2xy\). The initial condition follows from the zero integral. Both coefficient functions are continuous on the real line, so the solution exists globally. An exact solution need not be expressible using elementary functions; replacing the integral by an unjustified approximation would be less accurate, not more complete.`),
L('example-bernoulli-square',14,'Worked example','Reciprocal substitution with finite-time escape',String.raw`Problem: Solve \(y'+y=y^2\), \(y(0)=2\).

On the positive branch set \(v=1/y\); then \(v'-v=-1\), with \(v(0)=1/2\). The linear solution is \(v=1-e^t/2\). Therefore

$$
y(t)=\frac1{1-e^t/2},\qquad t<\ln2.
$$

At zero the denominator is one half, and differentiation verifies \(y'=y^2-y\). The reciprocal crosses zero at \(\ln2\), so the original positive solution blows up there. The linear transformed solution exists globally, but inversion does not. Check the original equilibria zero and one separately.`),
L('example-bernoulli-root',14,'Worked example','Square-root substitution on a positive branch',String.raw`Problem: Solve \(y'+2y=2\sqrt y\) through \(y(0)=4\) on the positive branch.

Put \(v=\sqrt y\). The chain rule gives \(2vv'+2v^2=2v\). Divide by the positive v and solve \(v'+v=1\), \(v(0)=2\).

$$
v=1+e^{-t},\qquad y=(1+e^{-t})^2.
$$

The transformed state remains positive for all real time, so inversion is valid everywhere. The original derivative is \(-2e^{-t}(1+e^{-t})\), and the equation holds. A zero solution also exists but was excluded during division. The positive initial condition identifies the branch unambiguously.`),
L('example-rc',14,'Worked example','RC circuit: step forcing and transient',String.raw`Problem: A capacitor of capacitance C charges through a resistance R from a constant supply V. Initially the charge is zero. Use \(Rq'+q/C=V\).

Normalize by R and identify the equilibrium charge CV. The homogeneous transient decays with characteristic time RC.

$$
q(t)=CV(1-e^{-t/(RC)}),\qquad i(t)=q'(t)=\frac VR e^{-t/(RC)}.
$$

At zero the capacitor is uncharged, and the initial current equals V/R. As time increases the charge approaches CV and the current approaches zero. Substitution verifies Kirchhoff's equation. RC has units of time, making the exponent dimensionless. This is the same mathematical model as first-order relaxation with a nonzero target.`)
];
export const exercises=[
Q('exact-test','Conceptual','Foundation',3,'Test \\( (2x+y)dx+(x+4y)dy=0\\) for exactness.','Compare cross partials.','Both equal one; exact on the plane.'),
Q('potential','Numerical','Foundation',4,'Find a potential for \\(M=2xy,N=x^2+3y^2\\).','Integrate M in x.','\\(\\Phi=x^2y+y^3+C\\).'),
Q('initial-level','Numerical','Intermediate',4,'Solve \\(2x dx+2y dy=0\\) through (1,2).','Find the potential and level.','\\(x^2+y^2=5\\); choose the positive branch near the initial point.'),
Q('nonexact','Conceptual','Foundation',3,'Is \\(y dx+2x dy=0\\) exact?','Compare derivatives 1 and 2.','No, on any open rectangle the cross partials differ.'),
Q('necessary','Proof','Intermediate',5,'Prove necessity of the cross-partial condition for a C² potential.','Apply equality of mixed partials.','Since M=Φₓ and N=Φᵧ, Mᵧ=Φₓᵧ=Φᵧₓ=Nₓ.'),
Q('sufficient','Proof','Advanced',6,'Prove sufficiency on an open rectangle by constructing a potential.','Integrate along two coordinate segments.','Define \\(\\Phi=\\int_a^xM(s,b)ds+\\int_b^yN(x,t)dt\\). Differentiate both variables and substitute Mᵧ=Nₓ.'),
Q('circle','Proof','Advanced',5,'Why does nonzero circulation on a closed curve rule out a global potential?','Integrate the derivative of a scalar along the path.','A scalar potential has equal values at the same start and end point, so the closed integral must be zero.'),
Q('xfactor','Derivation','Intermediate',5,'Derive the ratio for a multiplier depending only on x.','Expand equality of multiplied cross partials.','\\(\\mu M_y=\\mu'N+\\mu N_x\\); hence \\(\\mu'/\\mu=(M_y-N_x)/N\\).'),
Q('yfactor','Derivation','Intermediate',5,'Derive the ratio for a multiplier depending only on y.','Keep the derivative of μ on the y-side.','\\(\\mu'M+\\mu M_y=\\mu N_x\\); hence \\(\\mu'/\\mu=(N_x-M_y)/M\\).'),
Q('factor','Numerical','Intermediate',4,'Find an x-dependent factor for \\(3y dx+x dy=0\\), x>0.','The ratio is 2/x.','\\(\\mu=x^2\\); potential \\(x^3y\\).'),
Q('linear','Numerical','Foundation',4,'Solve \\(y'+3y=6,\\ y(0)=1\\).','Equilibrium plus transient.','\\(y=2-e^{-3x}\\).'),
Q('linear-x','Numerical','Intermediate',5,'Solve \\(xy'+y=x^2,\\ y(1)=2,\\ x>0\\).','Recognize (xy)′.','\\(xy=x^3/3+5/3\\), so \\(y=x^2/3+5/(3x)\\).'),
Q('linear-integral','Numerical','Advanced',5,'Give an exact integral solution of \\(y'-xy=\\cos x,\\ y(0)=1\\).','Use an integrating factor.','\\(y=e^{x^2/2}(1+\\int_0^x e^{-t^2/2}\\cos t\\,dt)\\).'),
Q('uniqueness','Proof','Intermediate',5,'Prove uniqueness of the normalized linear IVP on a continuous-coefficient interval.','Subtract two solutions and multiply by μ.','The difference satisfies (μw)′=0; its zero initial value forces w=0.'),
Q('linear-stability','Conceptual','Intermediate',4,'For \\(y'+Py=Q\\) with constant P<0, do differences between solutions decay forward?','Use the homogeneous difference.','No: differences grow as \\(e^{-P(x-x_0)}\\).'),
Q('bernoulli','Derivation','Intermediate',5,'Derive the Bernoulli substitution equation for n≠0,1.','Differentiate \\(y^{1-n}\\).','\\(v'+(1-n)Pv=(1-n)Q\\) on an admissible nonzero branch.'),
Q('bernoulli-ivp','Numerical','Advanced',6,'Solve \\(y'+2y=2y^2,\\ y(0)=1/2\\).','Use v=1/y.','\\(v'-2v=-2\\), v(0)=2, so \\(v=1+e^{2t}\\), \\(y=(1+e^{2t})^{-1}\\).'),
Q('branch','Conceptual','Intermediate',4,'What can happen when v=1/y reaches zero?','Consider the inverse map.','The original state becomes unbounded; the transformed solution can remain regular.'),
Q('rc','Engineering application','Intermediate',5,'For an initially uncharged RC circuit with constant V, find the charge at t=RC.','Use the relaxation formula.','\\(q=CV(1-e^{-1})\\).'),
Q('method','Conceptual','Advanced',4,'Why might the integrating factor of a differential form differ from the normalized linear integrating factor?','Account for the normalization multiplier.','Normalizing divides the original form by a nonzero leading coefficient, so the final product of multipliers, not the last factor alone, is comparable.')
];
