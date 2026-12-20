import {lesson as L,exercise as Q} from './author.mjs';
export const lessons=[
L('model-language',0,'Concept','From an engineering observation to a differential equation',String.raw`
### What a differential equation specifies

Suppose an engineer measures the amount of energy stored in a component. Measuring it at one instant tells us its current state but not what will happen next. A constitutive model describes the mechanisms that make the state change; a balance describes how the mechanisms combine. A differential equation records the instantaneous consequence of these assumptions. Its unknown is a function, rather than an isolated number. Solving means finding a whole trajectory compatible with the model.

For a scalar state, write the independent variable as \(x\) or \(t\) and the unknown as \(y(x)\). The derivative compares nearby values of the same unknown function. For a time model, the derivative has state units divided by time units. For a spatial model, it has state units divided by length units. This distinction determines which constants are physically meaningful. A numerical coefficient of three is not dimensionless merely because its units were omitted in a problem.

### Order, degree and linearity

The order is the highest derivative that occurs in the original equation. Degree refers to the polynomial degree in the highest derivative when the equation is expressed as a polynomial in derivatives. It is not defined for every expression. An equation involving a sine of a derivative, for example, is not polynomial in that derivative. Squaring or clearing radicals can change the solution set; a classification obtained from a transformed equation should retain any required sign or domain constraints.

Linearity is a property of how the unknown function occurs. In a scalar linear ordinary differential equation, coefficients may depend on the independent variable but not on the unknown or its derivatives. The operator is additive and homogeneous. An equation can be linear and nevertheless have variable coefficients. Conversely, an equation can look simple and be nonlinear, such as a derivative equal to the square of the unknown.

$$
a_n(x)y^{(n)}+\cdots+a_1(x)y'+a_0(x)y=f(x).
$$

The right side is the forcing. When it vanishes, the equation is homogeneous in the linear-operator sense. Do not confuse this with the classification of a first-order equation as separable or with functions homogeneous under scaling. These are different uses of the same word.

### Solution, interval and data

A solution is a differentiable function of the required order satisfying the equation at every point in its domain. An implicit relation can describe a family of solutions, but only locally where it actually defines a graph and permits differentiation. A graph that passes through a singular point of the normalized equation must be tested in the original equation. A maximal solution interval is the largest connected interval containing the initial point on which the solution exists in the specified domain.

Initial conditions choose one trajectory from a family. The statement of an initial-value problem includes the equation, the initial location and the initial state. Without enough independent conditions, one normally obtains a family rather than a unique curve. For first-order equations one initial value is typical; later chapters explain why higher-order equations need more.

A solution should satisfy three tests: substitute into the original equation, verify every prescribed datum and state the interval. A solution formula is not complete if it is undefined at the initial point. It is equally incomplete if it silently discards a constant solution during algebraic manipulation.

The central question of this chapter is therefore not simply how to integrate. It is how to recognize a solvable structure while preserving the domain and the information carried by the initial data. The next sections establish that discipline before introducing physical applications.
`),
L('geometric-slope',0,'Concept','Slope fields, equilibrium and qualitative reasoning',String.raw`
A first-order equation in normal form assigns a slope to every admissible point of the plane. At a point \((x,y)\), a short line segment with that slope represents the tangent direction that any solution through the point must follow. A direction field is a collection of these segments. It does not itself choose a solution, but it makes the local geometric constraint visible. The field can be understood without integrating the equation.

For an autonomous equation the slope depends only on the state. Every horizontal row of the field has the same slope at each horizontal position. A state at which the slope is zero gives an equilibrium, provided it is in the domain. A nonautonomous equation may have curves along which the slope is zero without those curves themselves being solutions: a changing curve generally has nonzero derivative.

$$
y'=g(y),\qquad g(y_*)=0\implies y(x)\equiv y_*.
$$

Consider a restoring mechanism near an equilibrium. If the derivative is positive immediately below the equilibrium and negative immediately above, trajectories tend toward it in forward time, assuming the field is regular and the nearby solution persists. If these signs reverse, trajectories move away. This sign argument gives a qualitative stability conclusion without an explicit formula. Stability in this elementary sense concerns nearby initial states, not merely whether a single curve happens to approach a number.

If two distinct solution graphs cross at a point where local uniqueness holds, their common point would define the same initial-value problem. This contradicts local uniqueness. Crossing can occur where the required uniqueness hypotheses fail. In particular, a continuous right side with an unbounded derivative with respect to the unknown may permit multiple solutions through an equilibrium. Thus a drawing of a slope field is useful, but a theorem about regularity supplies the justification for the non-crossing property.

Read the slope-field figure in this section by asking which rows point upward and which downward. The horizontal equilibrium separates branches. A curve passing above it cannot cross it while uniqueness holds. This observation will explain why logarithmic solutions naturally preserve their initial sign.

A useful mental check is to evaluate the right side at several candidate points before looking for an antiderivative. If the resulting slopes disagree with the shape of a proposed solution, an algebraic sign has probably been lost. Direction fields also reveal whether an apparent singularity belongs to the model or merely to a chosen algebraic representation.
`),
L('separation-logic',3,'Derivation','Separation as a chain-rule argument, not symbolic cancellation',String.raw`
Suppose the right side factors into a function of the independent variable and a function of the state. On an interval where the state factor does not vanish, divide by that factor. The notation of separating differentials is convenient, but the rigorous operation is composition with an antiderivative. If \(G'(v)=1/g(v)\), the chain rule gives the identity below along a differentiable solution.

$$
\frac{d}{dx}G(y(x))=G'(y(x))y'(x)=f(x).
$$

Integrate from the initial location to the current location. Definite integrals make the initial condition part of the equation instead of a separate calculation. The antiderivative on the left is strictly monotone on a connected interval where its derivative never vanishes and remains continuous. Consequently, it has an inverse onto its image; this produces a local graph whenever the right side remains inside that image.

$$
G(y(x))-G(y_0)=\int_{x_0}^{x}f(s)\,ds.
$$

### The domain is part of the derivation

The state factor may have zeros or may fail to be defined. Split the state axis into intervals separated by these points. On the branch containing the initial state, the separated formula is valid until the independent variable leaves its domain or the right side reaches the boundary of the inverse image. This procedure explains why an integration constant cannot repair division by zero. A zero of the state factor gives a constant solution if the original equation is defined there. Test it before dividing.

The familiar logarithm requires absolute values when integrating a reciprocal state. On an interval on which the sign is already fixed, its sign can later be restored from initial data. A logarithmic equality does not automatically establish a positive unknown. Exponentiating yields an equality of magnitudes; the choice of sign is additional branch information.

### Local versus global existence

Suppose a positive solution of a separable equation reaches a finite state boundary in finite time. Even if the separated integral still has a formal expression, its inverse may stop being a valid real function. If the state goes to infinity in finite time, the initial-value solution cannot be extended through that time as a finite differentiable graph. If it reaches a zero of the state factor, the continuation question depends on regularity. With locally Lipschitz dynamics an equilibrium cannot be reached and then left in finite time by a distinct trajectory through the same point. Without Lipschitz regularity, waiting-time solutions may exist.

This perspective clarifies how to answer proof problems: start from the chain rule, work on a branch, infer monotonicity or invertibility, and then verify the result. It also explains why a candidate formula may describe several disconnected intervals. Only the interval containing the specified initial point belongs to the initial-value problem.

### Method selection

Attempt separation only when the equation can genuinely be written in product form on a stated domain. If a sum of terms depends jointly on both variables, arbitrary rearrangement may not be legitimate. The next chapter develops exact equations and integrating factors precisely because separation is not universal. A good examination answer names the recognized structure, states the branch conditions and then performs the calculation.
`),
L('time-scale-models',10,'Concept','Time scales, nondimensionalization and model limitations',String.raw`
A first-order physical model is often easier to interpret after choosing natural scales. Suppose a measured quantity approaches a reference value because its rate of change is proportional to the difference. The proportionality constant has units of inverse time. Its reciprocal is a characteristic time: after one such time an exponential transient has decreased to a fraction of its initial value that is independent of the original units.

For Newton cooling, set the excess temperature equal to the body temperature minus the fixed ambient temperature. The equation for the excess has negative feedback. If the body is hotter than the ambient environment, its derivative is negative; if cooler, positive. The equilibrium is therefore stable from either side. The excess is multiplied by an exponential factor, whereas the absolute temperature is not generally exponential because it has a nonzero reference offset.

$$
z=T-T_a,\quad z'=-kz,\quad
\frac{z(t)}{z(0)}=e^{-kt}.
$$

For a dimensionless time \(\tau=kt\), the normalized trajectory becomes the universal function \(e^{-\tau}\). This separates the shape of a response from its physical time scale. Two systems with different cooling coefficients look different in seconds but coincide when plotted in appropriately scaled time. The same reasoning appears later in electrical transients, diffusion modes and Laplace transform responses.

Nondimensionalization is also a diagnostic. Each term of a physical equation must have compatible units. In the logistic model, the factor \(1-y/K\) is dimensionless because carrying capacity and state share the same units. The growth coefficient then has reciprocal time units. In a nonlinear model such as \(y'=cy^2\), the coefficient has reciprocal state-time units. Treating these parameters as interchangeable is dimensionally incorrect.

### What the model leaves out

Lumped models describe a state that is sufficiently uniform within the modeled system. A body with substantial internal temperature gradients cannot generally be represented by one temperature. It instead needs a spatial temperature field and a partial differential equation. The conservation law may remain valid, but the chosen approximation changes. This is the connection between the present ODE chapter and conservation-law modeling in Chapter 8.

Fitting a curve does not by itself establish a physical law. A measured rate can vary with temperature, time or material properties. Predictions beyond the region used to identify parameters should be treated cautiously. A mathematical finite-time singularity may signal genuine idealized behavior or the breakdown of the assumptions used to derive the model. The mathematics determines what follows from the stated equations, not whether those equations describe every physical regime.
`),
L('example-constant-rate',0,'Worked example','Constant rate and dimensional interpretation',String.raw`Problem: A scalar reservoir loses 3 units per hour, starts with 12 units, and cannot contain a negative amount. Construct the solution and identify the physical interval.

The derivative is specified directly, so integrate with respect to time. The initial condition fixes the additive constant.

$$
y'=-3,\quad y(0)=12,\qquad y(t)=12-3t.
$$

Differentiating returns the specified rate. The mathematical formula is defined for all real time, but the physical model is meaningful only from the initial instant until exhaustion, at four hours. Beyond that time the assumed constant removal rate is inconsistent with nonnegative storage. This distinction between a mathematical domain and a physically admissible domain is a recurring feature of engineering modeling.`),
L('example-classify',0,'Worked example','Classify an implicit equation before normalizing',String.raw`Problem: Determine order and linearity of \(x^2y'+3xy=4\) and explain why \(x=0\) is special.

The highest derivative is first order. The coefficients depend only on the independent variable, so the equation is linear. On either half-line it can be normalized by division by \(x^2\). At zero the original equation would require zero to equal four, which is impossible. Therefore no solution graph satisfies the original equation at zero, regardless of the integration constant in a normalized solution.

The point of this classification is to distinguish a coefficient singularity from nonlinearity. The equation is linear but cannot be solved as a regular initial-value problem across zero. If an initial condition is prescribed at a positive point, choose an interval contained in the positive half-line. The method for actually finding the solution is developed in Chapter 2.`),
L('example-separated-polynomial',3,'Worked example','Separate a product with a nonconstant coefficient',String.raw`Problem: Solve \(y'=3x^2y\), with \(y(1)=-2\). The state factor vanishes at zero; the initial state is negative, so work on the negative branch.

$$
\ln|y|-\ln 2=x^3-1,\qquad y=-2e^{x^3-1}.
$$

The derivative is \(3x^2\) times the same expression, so substitution verifies the equation. At one the exponential equals one, giving the required initial value. The formula is finite for every real independent variable, hence the maximal interval is the real line. The constant solution zero is another solution of the original equation but not of this initial-value problem. The minus sign comes from the branch information, not the arbitrary logarithmic integration constant alone.`),
L('example-square-root',3,'Worked example','Implicit solution and an admissible branch',String.raw`Problem: Solve \(y'=x/y\), \(y(0)=-3\). The original right side requires \(y\ne0\). Multiply by the state on its negative branch and integrate.

$$
\frac{y^2-9}{2}=\frac{x^2}{2},\qquad y=-\sqrt{x^2+9}.
$$

The positive root is not compatible with the data. Differentiating the negative root gives \(-x/\sqrt{x^2+9}=x/y\). The radicand is always positive, and the selected graph never reaches zero, so the maximal interval is all real numbers. An implicit relation of the form \(y^2=x^2+9\) represents two graphs; specifying the data selects one. This example is a direct illustration of why algebraic inversion must retain the sign information.`),
L('example-singular-coefficient',7,'Worked example','Independent-variable singularity',String.raw`Problem: Solve \(y'=y/x\), \(y(2)=5\). The equation is defined only where the independent variable is nonzero. Separate on the nonzero state branch containing five, integrate between two and the current positive value, and obtain

$$
\ln\frac{|y|}{5}=\ln\frac{x}{2},\qquad y=\frac52x,\quad x>0.
$$

Although the final linear expression itself exists at zero, the original normalized differential equation does not. It therefore cannot be a solution on an interval crossing zero. The maximal interval of the stated problem is the positive half-line. This is different from the equation \(xy'=y\), which is defined at zero but ceases to be a regular normal-form equation there. Always identify the domain of the problem as written.`),
L('example-finite-escape',7,'Worked example','Finite-time escape and maximal interval',String.raw`Problem: Solve \(y'=y^3\) with \(y(0)=2\), then determine whether it exists for all positive time.

On the positive branch, integrate the reciprocal cube:

$$
-\frac1{2y^2}+\frac18=t,\qquad
y(t)=\frac{2}{\sqrt{1-8t}}.
$$

Differentiating gives \(8(1-8t)^{-3/2}\), which is the cube of the solution. The formula diverges as time increases to one eighth, while it remains positive and finite at every earlier finite time. Its maximal real interval containing zero is \((-\infty,1/8)\). A smooth extension through the endpoint would require a finite limiting value and is impossible. This example demonstrates that smooth autonomous dynamics do not imply global existence.`),
L('example-nonunique',3,'Worked example','Waiting-time solutions and nonuniqueness',String.raw`Problem: Show that \(y'=3|y|^{2/3}\) with zero initial value need not have a unique forward solution.

For any \(a\ge0\), keep the solution zero until \(a\), then follow the cubic branch.

$$
y_a(t)=\begin{cases}0,&0\le t\le a,\\(t-a)^3,&t>a.\end{cases}
$$

At the joining time both one-sided derivatives are zero, so the function is differentiable. For later time its derivative is \(3(t-a)^2\), equal to the right side. All members satisfy the same initial value. The state factor is continuous but not locally Lipschitz at zero. Separation on a nonzero branch alone would omit the waiting interval. This constructs a counterexample rather than merely quoting a theorem.`),
L('example-cooling-parameter',10,'Worked example','Infer a time constant from a measured ratio',String.raw`Problem: A lumped component starts at 90 degrees in a constant 30-degree environment. After ten minutes its temperature is 60 degrees. Under Newton cooling, find the predicted temperature at twenty minutes.

The excess initially equals sixty degrees and falls to thirty degrees after ten minutes, so the measured multiplier is one half. The same model predicts the same multiplier over the next equal time interval.

$$
e^{-10k}=\frac12,\quad k=\frac{\ln2}{10}\ {\rm min}^{-1},
\qquad T(20)=30+60\left(\frac12\right)^2=45.
$$

The derivative is negative while the excess is positive, agreeing with physical expectations. The calculation would not remain valid for a changing ambient temperature or a coefficient depending strongly on temperature. The measured half-time is a property of the assumed exponential law.`),
L('example-logistic-time',10,'Worked example','Find the time to reach a fraction of carrying capacity',String.raw`Problem: For \(y'=r y(1-y/K)\), positive constants \(r,K\), and \(y(0)=K/4\), find the first time the state reaches \(K/2\).

Separate on the interval between the equilibria. The ratio of the state to its unused capacity satisfies an exponential law. Initially this ratio is one third; at the target it is one.

$$
\frac{y}{K-y}=\frac13e^{rt},\qquad t_*=\frac{\ln3}{r}.
$$

The time is positive and has correct units. Substitution into the logistic formula gives exactly half the carrying capacity. The solution approaches the upper equilibrium asymptotically, not at a finite time. The odds-like ratio converts a nonlinear growth law into a simple exponential relation; later, probability uses a different but algebraically similar ratio.`),
L('example-variable-rate',10,'Worked example','Time-dependent first-order decay',String.raw`Problem: An amount satisfies \(m'=-2tm\), \(m(0)=m_0>0\). Determine when it falls to half its original value.

Separate the variables and integrate the time-dependent rate, not merely its value at the final instant.

$$
m(t)=m_0e^{-t^2},\qquad t_{1/2}=\sqrt{\ln 2}.
$$

The derivative equals \(-2tm(t)\). For nonnegative time the amount decreases monotonically, and the half-time is unique. Unlike constant-rate exponential decay, successive equal-duration intervals do not produce equal ratios. The cumulative integral of the rate determines the multiplier. This observation leads directly to the integrating-factor formula for general time-dependent linear coefficients in the next chapter.`)
];
export const exercises=[
Q('classify-1','Conceptual','Foundation',3,'Classify \\(y''+x y'+y=0\\) by order and linearity.','Look at the highest derivative and coefficient dependence.','Second-order, linear, homogeneous with variable coefficient.'),
Q('classify-2','Conceptual','Foundation',3,'Is \\(y'=x+y^2\\) linear or separable as written?','Check dependence on the unknown and product factorization.','Nonlinear; the sum does not generally factor into separate functions of x and y.'),
Q('degree','Conceptual','Intermediate',4,'Explain why the degree of \\(\\sin(y'')=x\\) is not defined in the polynomial sense.','The derivative is inside a nonpolynomial function.','Order two; the equation is not polynomial in its derivatives, so polynomial degree is undefined.'),
Q('verify','Proof','Foundation',3,'Verify that \\(y=Ce^{2x}\\) satisfies \\(y'=2y\\) for every real constant C.','Differentiate directly.','Its derivative is \\(2Ce^{2x}=2y\\), including C=0.'),
Q('constant-sol','Conceptual','Foundation',3,'Find every constant solution of \\(y'=(y-1)(y+2)\\).','Set the right side to zero.','The equilibria are y=1 and y=−2.'),
Q('field-sign','Conceptual','Intermediate',4,'For \\(y'=y(2-y)\\), classify the signs of the derivative on the three intervals separated by 0 and 2.','Test one state in each interval.','Negative for y<0, positive for 0<y<2, negative for y>2. The upper equilibrium attracts nearby trajectories.'),
Q('linear-separate','Numerical','Foundation',4,'Solve \\(y'=2xy,\\ y(0)=3\\).','Integrate the logarithmic derivative.','\\(y=3e^{x^2}\\) for all real x.'),
Q('negative-separate','Numerical','Foundation',4,'Solve \\(y'=-y,\\ y(1)=-4\\).','Preserve the negative branch.','\\(y=-4e^{-(x-1)}\\), all real x.'),
Q('root-branch','Numerical','Intermediate',4,'Solve \\(y'=2x/y,\\ y(0)=1\\).','Integrate \\(yy'=2x\\).','\\(y=\\sqrt{1+2x^2}\\), all real x.'),
Q('singular-x','Numerical','Intermediate',5,'Solve \\(y'=2y/x,\\ y(-1)=3\\) and state its interval.','Use the negative x half-line.','\\(y=3x^2\\) on \\((-\\infty,0)\\); zero is not in the normal-form domain.'),
Q('escape','Numerical','Advanced',5,'Solve \\(y'=y^2,\\ y(0)=-2\\) and find the maximal interval.','Use the reciprocal state.','\\(y=-2/(1+2t)\\) on \\((-1/2,\\infty)\\); the pole is backward in time.'),
Q('equilibrium-loss','Proof','Intermediate',4,'Explain why dividing \\(y'=y(y-3)\\) by y(y−3) can lose two solutions.','Test the zeros before separation.','y=0 and y=3 satisfy the original equation identically but are outside the domain of the divided equation.'),
Q('unique-cross','Proof','Advanced',5,'Under local uniqueness, prove two distinct solutions cannot intersect at an interior regular point.','Use their shared value as initial data.','Both solve the same IVP at the intersection. Local uniqueness makes them equal near that point; continuation yields equality on the connected common interval.'),
Q('waiting','Proof','Advanced',6,'Construct infinitely many forward solutions of \\(y'=2\\sqrt{|y|}\\), \\(y(0)=0\\).','Join a constant piece to a square.','For each a≥0 take zero until a and \\((t-a)^2\\) afterward; both derivatives match at a and satisfy the equation.'),
Q('implicit','Derivation','Intermediate',5,'Derive the separated integral relation for \\(y'=f(x)g(y)\\) on a nonzero branch.','Apply the chain rule to an antiderivative of 1/g.','\\(\\frac{d}{dx}G(y(x))=f(x)\\), so \\(G(y)-G(y_0)=\\int_{x_0}^xf(s)ds\\).'),
Q('units','Engineering application','Foundation',3,'If y is measured in kilograms and t in seconds, what units must k have in \\(y'=-ky\\)?','Match derivative units.','Inverse seconds, because ky must have kilograms per second.'),
Q('cooling','Engineering application','Intermediate',5,'A body has excess temperature 40 degrees and time constant five minutes. Find the excess after ten minutes.','Normalize by the initial excess.','\\(40e^{-2}\\) degrees, about 5.41 degrees.'),
Q('doubling','Engineering application','Intermediate',4,'A population grows at constant fractional rate and doubles in six hours. Find its rate.','Use the exponential multiplier.','\\(r=\\ln2/6\\) per hour.'),
Q('logistic','Numerical','Advanced',6,'For \\(y'=y(1-y/10)\\), \\(y(0)=2\\), find the time to reach 8.','Use y/(10−y).','The ratio starts at 1/4 and reaches 4, so \\(t=\\ln16\\).'),
Q('model-limit','Conceptual','Advanced',4,'Why can a single-temperature cooling ODE fail for a large object even if energy conservation remains valid?','Distinguish balance from spatial uniformity.','The lumped approximation neglects internal gradients. A temperature field and a transport law are needed to resolve spatial variation.')
];
