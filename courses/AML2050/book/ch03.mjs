import {lesson as L,exercise as Q} from './author.mjs';
export const lessons=[
L('linear-space',0,'Concept','Why higher-order equations require a space of solutions',String.raw`
A first-order equation usually evolves a scalar state from one initial value. Mechanical motion has a different structure: knowing displacement alone does not determine future motion, because velocity also carries information. Newton's law relates force to acceleration, a second derivative. Thus two independent initial measurements are needed to specify the trajectory. More generally, an equation of order n can be rewritten as n coupled first-order equations by introducing the function and its first n−1 derivatives as state variables.

$$
Y=(y,y',\ldots,y^{(n-1)}),\qquad
Y'=(y',y'',\ldots,y^{(n)}).
$$

For a normalized linear equation with continuous coefficients on a connected interval, the standard existence–uniqueness theorem guarantees a unique solution for each vector of initial derivative values. We use this theorem rather than assuming it from the number of integration constants in an informal calculation. For the homogeneous equation, the map sending a solution to its initial state is linear and bijective onto the n-dimensional space of initial states. Hence the homogeneous solution space has dimension n.

The operator is linear because differentiation and multiplication by a prescribed coefficient are linear operations. If two homogeneous solutions are known, every linear combination is a solution. A fundamental set consists of n linearly independent solutions; any other homogeneous solution is a linear combination of them. Independence matters: writing the same exponential twice cannot create a second freely adjustable initial condition.

For a forced equation, the solutions generally form an affine space rather than a vector space. Adding two particular solutions doubles the forcing. Subtracting two solutions eliminates the forcing and leaves a homogeneous solution. Once one particular solution is found, adding the entire homogeneous space gives every solution.

$$
L[y]=g,\quad L[y_p]=g
\quad\Longrightarrow\quad
y=y_p+y_h,\quad L[y_h]=0.
$$

This perspective separates three tasks that students often mix together: find a fundamental homogeneous basis, find one forced response, then impose the initial or boundary conditions on their sum. The number of homogeneous constants is determined by order, not by how complicated the forcing appears. A chosen particular solution may contain terms that overlap the homogeneous basis; such overlap can always be absorbed into the homogeneous constants.

A regular coefficient interval is essential. If the coefficient of the highest derivative vanishes, normalization may produce singularities and the usual dimension theorem may not apply across them. A differential equation that is linear in form is not automatically a regular initial-value problem everywhere.
`),
L('characteristic-method',4,'Derivation','Characteristic roots and their multiplicities',String.raw`
Constant coefficients make exponentials especially useful because differentiating an exponential multiplies it by a constant. If \(L=P(D)\), where \(D\) denotes differentiation, then substituting \(e^{rx}\) produces a scalar polynomial multiplier. The differential problem is reduced to the algebraic problem of finding the zeros of P.

$$
P(D)e^{rx}=P(r)e^{rx},\qquad
P(r)=a_nr^n+\cdots+a_1r+a_0.
$$

A root gives an exponential solution. If all roots are distinct, there are n independent exponential modes over the complex numbers. For a repeated root, the polynomial must be supplemented with polynomial factors in x. To derive these rather than memorize the rule, use the shift identity \(P(D)(e^{rx}v)=e^{rx}P(D+r)v\). If r has multiplicity m, the polynomial \(P(D+r)\) contains a factor \(D^m\), so every polynomial v of degree below m is killed. Consequently \(e^{rx},xe^{rx},\ldots,x^{m-1}e^{rx}\) are solutions.

Their independence across different root families follows by isolating one family with the product of the other root factors. On its polynomial factor the remaining operators have nonzero constant terms and are invertible on the relevant finite-dimensional polynomial space. This argument is given more formally in the supplementary proof. Counting multiplicities yields precisely n functions, the dimension established in the opening section.

### Complex roots and real solutions

For real coefficients, a nonreal root has its complex conjugate as another root. Euler's formula expresses the pair of exponentials in terms of real sine and cosine functions. If the root is \(a+ib\), with positive b, then the corresponding real modes are

$$
e^{ax}\cos bx,\qquad e^{ax}\sin bx.
$$

The real part controls growth or decay of the oscillatory envelope; the imaginary part controls oscillation frequency. A repeated conjugate pair requires polynomial factors multiplying both real modes. Do not count the real and imaginary parts as additional modes beyond the multiplicity count: they are a real representation of the same complex solution space.

For a second-order monic equation the discriminant distinguishes two real roots, a repeated real root and a conjugate pair. The classification concerns the algebraic roots, not whether a forcing is present. Even with a forcing, the same homogeneous characteristic polynomial determines the complementary solution.

### Initial conditions

After constructing the homogeneous basis, substitute initial values of the function and derivatives into the general solution. This produces a linear system for the coefficients. At a regular point the fundamental basis makes the system invertible. If a calculation yields dependent conditions for a regular IVP, either a basis function is missing, the initial conditions have been applied incorrectly, or the chosen functions are not independent.

One helpful check is to calculate the Wronskian at the initial point rather than at a complicated general x. Nonzero determinant there suffices to establish independence for a fundamental set of solutions on the regular interval.
`),
L('particular-methods',9,'Concept','Selecting a particular-solution method and detecting resonance',String.raw`
The method of undetermined coefficients works when the forcing belongs to a finite-dimensional family preserved by differentiation. Polynomials, exponentials and sine–cosine pairs are common examples. Their derivatives remain within a finite span, so applying a constant-coefficient differential operator reduces the unknown coefficients to an algebraic system.

For polynomial forcing, begin with a general polynomial of the same degree, including lower powers because derivatives generate them. For exponential forcing, try a multiple of the exponential. For trigonometric forcing, include both sine and cosine even if only one appears on the right, since differentiation mixes them. Products of these families require the corresponding polynomial times exponential or trigonometric combination.

A trial fails if it overlaps the homogeneous kernel. This is resonance in the algebraic sense: the operator sends the naive trial to zero or to an incomplete range. Multiplying by the appropriate power of x repairs the overlap. If the forcing is \(e^{rx}\) and r is a characteristic root of multiplicity m, use \(x^m e^{rx}\) as the simplest corrected exponential trial. The shifted operator contains \(D^m\), which maps the polynomial \(x^m\) to a nonzero constant. This explains the resonance multiplier.

$$
P(D)(xe^{rx})=P'(r)e^{rx}\quad
\text{when }P(r)=0.
$$

For general forcing that is not preserved by differentiation, undetermined coefficients may not offer a finite algebraic ansatz. Variation of parameters uses the known homogeneous basis to construct an integral solution instead. This broader method can produce integrals that have no elementary antiderivatives. Such integrals are valid exact expressions.

### Resonance versus physical response

A resonant particular solution with a linearly growing envelope often represents an ideal undamped oscillator subjected to indefinitely sustained matching-frequency forcing. Real systems may have damping, finite forcing duration or nonlinear behavior, so their amplitude need not grow without bound. The mathematical solution establishes the prediction of the assumed ideal model. It does not establish that the assumptions remain valid at arbitrarily large amplitude.

Before applying initial conditions, verify the particular solution by evaluating the original operator on it. Then include all homogeneous modes and apply the initial data. This reduces the chance of confusing a particular response with the actual trajectory.
`),
L('wronskian-details',11,'Derivation','Variation of parameters and the Wronskian',String.raw`
For a normalized second-order equation, take two independent homogeneous solutions \(y_1,y_2\). Seek a forced response by allowing the coefficients of their linear combination to vary with the independent variable. Writing \(y_p=u_1y_1+u_2y_2\) introduces two unknown functions for one equation, so choose one auxiliary constraint. The conventional constraint removes terms involving their derivatives from the first derivative of the response.

$$
u_1'y_1+u_2'y_2=0.
$$

Differentiating under this condition gives \(y_p'=u_1y_1'+u_2y_2'\). A second differentiation and substitution eliminate the homogeneous terms. The remaining equation is \(u_1'y_1'+u_2'y_2'=g\). Together with the auxiliary condition, this is a two-by-two linear system whose determinant is the Wronskian.

$$
\begin{pmatrix}y_1&y_2\\y_1'&y_2'\end{pmatrix}
\begin{pmatrix}u_1'\\u_2'\end{pmatrix}
=\begin{pmatrix}0\\g\end{pmatrix},\qquad
W=y_1y_2'-y_1'y_2.
$$

Cramer's rule yields \(u_1'=-y_2g/W\), \(u_2'=y_1g/W\). Integration constants can be omitted when constructing just one particular solution because they would generate homogeneous terms.

### Why division by the Wronskian is justified

For two solutions of \(y''+py'+qy=0\), differentiate the Wronskian. The cross terms cancel, and the equation replaces both second derivatives. This produces \(W'=-pW\). Thus

$$
W(x)=W(x_0)\exp\left(-\int_{x_0}^x p(t)\,dt\right).
$$

If it is nonzero at one point, it remains nonzero on the regular coefficient interval. For a genuine fundamental pair it is nonzero everywhere on that interval. Arbitrary differentiable functions can have more subtle Wronskian behavior; the theorem here uses the fact that both functions solve the same regular linear equation.

For zero initial data at \(x_0\), use definite integrals from \(x_0\) in the parameter functions. Both parameters then vanish at the initial point, and the auxiliary constraint also ensures zero initial derivative. This constructs a forced solution directly with zero initial state. Adding the solution of the homogeneous IVP accounts for any nonzero initial data. The construction anticipates the Green-function and convolution viewpoint used later in the course.
`),
L('oscillation-meaning',15,'Concept','Mechanical oscillations: roots, energy and forced response',String.raw`
A linear mass–spring–damper model follows from balancing the applied force against inertia, restoring force and velocity-dependent resistance. With positive mass m and stiffness k and nonnegative damping c, the equation is \(mx''+cx'+kx=F(t)\). Dividing by m defines the undamped natural angular frequency and the dimensionless damping ratio.

$$
\omega_0=\sqrt{k/m},\qquad
\zeta=\frac{c}{2\sqrt{mk}},\qquad
x''+2\zeta\omega_0x'+\omega_0^2x=F/m.
$$

The roots are \(-\zeta\omega_0\pm\omega_0\sqrt{\zeta^2-1}\). When the ratio is below one, the roots are complex and the response oscillates with a decaying envelope if damping is positive. At one they coincide and a polynomial times exponential appears. Above one, the two roots are real and negative, so the solution is a combination of nonoscillatory decays. These mathematical distinctions correspond to physically different transients, visible in the plotted comparison.

An independent energy argument gives a useful correctness check. Define kinetic plus elastic energy. Differentiate and use the equation of motion.

$$
\mathcal E=\tfrac12m(x')^2+\tfrac12kx^2,\qquad
\mathcal E'=F(t)x'-c(x')^2.
$$

Without external forcing, energy cannot increase when c is nonnegative. The energy need not decay strictly at every instant because velocity can vanish momentarily. When forcing is present, the power supplied depends on both force and velocity; a positive force does not necessarily imply positive supplied power at that instant.

For harmonic forcing, a steady response can be found by a complex exponential trial. The complex amplitude includes both gain and phase. Its denominator is \(k-m\omega^2+ic\omega\). The gain is the reciprocal magnitude of this expression times the forcing amplitude. Near the natural frequency, low damping produces a large response. With strictly positive damping, the steady gain remains finite. The transient needed to satisfy initial data must be added separately.

Oscillations and resonance are useful engineering illustrations of the analytical ODE methods; exact instructor coverage should be checked against lecture materials. The important mathematical lesson is that characteristic roots control the homogeneous dynamics, whereas forcing and initial data select the observed combination of modes.
`),
L('example-distinct-roots',4,'Worked example','Two real roots and an initial state',String.raw`Problem: Solve \(y''+4y'+3y=0,\ y(0)=2,\ y'(0)=0\).

The roots are −1 and −3, hence \(y=Ae^{-t}+Be^{-3t}\). The initial system gives A+B=2 and −A−3B=0. Solving yields A=3, B=−1.

$$
y=3e^{-t}-e^{-3t}.
$$

The two exponentials separately solve the homogeneous equation. Substituting zero verifies both data. The slower mode dominates late time because the faster decay disappears sooner. The initial derivative is zero despite the presence of two decaying modes; their derivative contributions cancel at the initial instant.`),
L('example-repeated',4,'Worked example','A double root is not two copies of one mode',String.raw`Problem: Solve \(y''+6y'+9y=0,\ y(0)=1,\ y'(0)=1\).

The polynomial is \((r+3)^2\), so the two independent functions are \(e^{-3t}\) and \(te^{-3t}\). Write \(y=(A+Bt)e^{-3t}\). Initial displacement gives A=1 and derivative gives B−3A=1.

$$
y=(1+4t)e^{-3t}.
$$

The derivative initially equals one, while the exponential ensures eventual decay. The shift identity verifies the equation because the second derivative of the polynomial factor vanishes. Repeating the first exponential twice would have provided only one independent constant and could not meet both prescribed conditions.`),
L('example-complex',4,'Worked example','Oscillatory modes from complex roots',String.raw`Problem: Solve \(y''+2y'+5y=0,\ y(0)=0,\ y'(0)=4\).

The characteristic roots are −1±2i. Thus the real form is \(e^{-t}(A\cos2t+B\sin2t)\). The first datum gives A=0 and the second gives 2B=4.

$$
y=2e^{-t}\sin2t.
$$

The decay envelope has time constant one, while the oscillation angular frequency is two. The derivative at zero is four, and direct substitution follows from the characteristic-root construction. This example distinguishes the decay rate from oscillation frequency; neither is determined by the magnitude of the complex root alone.`),
L('example-polynomial-forcing',9,'Worked example','Polynomial forcing requires lower-order trial terms',String.raw`Problem: Find a particular solution of \(y''+y=x^2\).

Take \(Ax^2+Bx+C\), since differentiation generates a constant from the quadratic. Substitution gives \(Ax^2+Bx+C+2A=x^2\). Match coefficients A=1, B=0, C=−2.

$$
y_p=x^2-2,\qquad y=A\cos x+B\sin x+x^2-2.
$$

The particular second derivative is two, which cancels the added constant. A trial consisting only of x² would leave an unwanted constant. The general homogeneous constants in the final expression are independent of the coefficients used for the trial and can be renamed to avoid ambiguity.`),
L('example-exponential-resonance',9,'Worked example','Resonance with a repeated characteristic root',String.raw`Problem: Find a particular solution of \(y''-2y'+y=e^x\).

The operator is \((D-1)^2\). The exponential forcing corresponds to a root of multiplicity two. Set \(y=e^xv(x)\), so the shifted operator acts as \(e^xv''\). Choose \(v=x^2/2\).

$$
y_p=\frac{x^2}{2}e^x.
$$

The full solution adds \(e^x(A+Bx)\). Direct use of the shifted operator yields exactly the prescribed forcing. A trial \(Ae^x\) or \(Axe^x\) would be annihilated. The multiplicity rule has therefore been derived by an algebraic operator identity rather than guessed.`),
L('example-trig-forcing',9,'Worked example','Sine forcing with damping mixes phases',String.raw`Problem: Find a particular solution of \(y''+2y'+2y=\cos t\).

Try \(A\cos t+B\sin t\). Its image under the operator has cosine coefficient A+2B and sine coefficient B−2A. Matching gives B=2A and 5A=1.

$$
y_p=\tfrac15\cos t+\tfrac25\sin t.
$$

The result contains a sine term even though the forcing is pure cosine. Differentiating and collecting coefficients confirms one cosine and zero sine. This is the real-variable manifestation of a phase shift in a damped driven system. The homogeneous response still has to be added if initial conditions are specified.`),
L('example-vop',11,'Worked example','Variation of parameters with a nonstandard forcing',String.raw`Problem: Solve \(y''-y=e^{-x}/(1+x^2)\) for one particular solution.

Take \(y_1=e^x,y_2=e^{-x}\), W=−2. Then

$$
u_1'=\frac{e^{-2x}}{2(1+x^2)},\qquad
u_2'=-\frac1{2(1+x^2)}.
$$

Choose definite integrals from zero. The second is \(-\tfrac12\arctan x\); the first can remain a definite integral. The particular solution is

$$
y_p=\frac{e^x}{2}\int_0^x\frac{e^{-2s}}{1+s^2}\,ds-\frac{e^{-x}}2\arctan x.
$$

Both parameters vanish at zero and satisfy the auxiliary constraint; hence the solution has zero initial displacement and derivative. The original equation follows from the derivation of the parameter system.`),
L('example-energy',15,'Worked example','Identify mechanical parameters and damping regime',String.raw`Problem: A linear system has m=2, c=8 and k=8 in consistent units. Classify the unforced response and find the solution from displacement one and velocity zero.

The natural frequency is two and the damping ratio is one. The normalized characteristic polynomial is \((r+2)^2\). The displacement is \(x=(A+Bt)e^{-2t}\). Data give A=1 and B=2.

$$
x=(1+2t)e^{-2t}.
$$

Its derivative is \(-4te^{-2t}\), so it decreases for positive time after initially being stationary. Energy is nonincreasing because the power loss is \(8(x')^2\). This provides an independent physical check on the sign of the damping term.`),
L('example-higher-order',15,'Worked example','A third-order problem with a zero root',String.raw`Problem: Solve \(y'''-4y'=0\) with \(y(0)=1,y'(0)=2,y''(0)=0\).

The roots are 0, 2 and −2, giving \(A+Be^{2x}+Ce^{-2x}\). The derivative conditions give 2B−2C=2 and 4B+4C=0. Therefore B=1/2, C=−1/2, A=1.

$$
y=1+\sinh(2x).
$$

A constant mode is necessary because the polynomial contains a zero root. The three independent initial conditions determine three coefficients. Differentiation shows \(y'''=8\cosh2x=4y'\), and the values at zero match the data.`),
L('example-fourth-order',15,'Worked example','Repeated complex roots in a fourth-order equation',String.raw`Problem: Describe the complete real solution of \(y^{(4)}+2y''+y=0\).

The polynomial is \((r^2+1)^2\), so the conjugate roots ±i each have multiplicity two. The real solution space has four basis functions.

$$
y=(A+Bx)\cos x+(C+Dx)\sin x.
$$

Each function is obtained from an exponential-polynomial family of multiplicity two. The shift identity proves that all are annihilated by the operator; their independence follows from the distinct-root-family argument. Four arbitrary constants match the order. Omitting the x-multiplied modes would give only a two-dimensional subspace.`)
];
export const exercises=[
Q("order","Conceptual","Foundation",3,"How many initial derivative data determine a regular third-order linear IVP?","Count the state variables.","Three: y, y′ and y″ at the initial point."),
Q("superposition","Proof","Foundation",3,"Prove that homogeneous solutions are closed under linear combinations.","Apply linearity.","\\(L[ay_1+by_2]=aL[y_1]+bL[y_2]=0\\)."),
Q("affine","Proof","Intermediate",4,"Show that the difference of two forced solutions is homogeneous.","Subtract their equations.","\\(L[y_1-y_2]=g-g=0\\)."),
Q("distinct","Numerical","Foundation",4,"Solve \\(y''-5y'+6y=0\\).","Factor the characteristic polynomial.","\\(y=Ae^{2x}+Be^{3x}\\)."),
Q("repeat","Numerical","Intermediate",4,"Solve \\(y''+4y'+4y=0\\).","The root −2 has multiplicity two.","\\(y=(A+Bx)e^{-2x}\\)."),
Q("complex","Numerical","Intermediate",4,"Solve \\(y''+6y'+13y=0\\).","Find the conjugate pair.","\\(y=e^{-3x}(A\\cos2x+B\\sin2x)\\)."),
Q("initial","Numerical","Intermediate",5,"Solve \\(y''+9y=0,\\ y(0)=2,\\ y'(0)=3\\).","Apply data to sine and cosine.","\\(y=2\\cos3x+\\sin3x\\)."),
Q("root-proof","Proof","Advanced",6,"Prove that a double root r gives the mode xe^(rx).","Use the shift identity.","\\(P(D)(e^{rx}x)=e^{rx}P(D+r)x=0\\), since the shifted operator contains D²."),
Q("polynomial","Numerical","Intermediate",4,"Find a particular solution of \\(y''+2y=x\\).","Try a linear polynomial.","\\(y_p=x/2\\)."),
Q("exponential","Numerical","Intermediate",4,"Find a particular solution of \\(y''-y=3e^{2x}\\).","Apply the polynomial at r=2.","\\(y_p=e^{2x}\\)."),
Q("resonance","Numerical","Advanced",5,"Find a particular solution of \\(y''-y=2e^x\\).","Multiply the exponential trial by x.","\\(y_p=xe^x\\)."),
Q("trig","Numerical","Intermediate",5,"Find a particular solution of \\(y''+4y=\\sin x\\).","The trial is not resonant.","\\(y_p=\\sin x/3\\)."),
Q("wronskian","Numerical","Foundation",3,"Compute the Wronskian of cos x and sin x.","Expand the two-by-two determinant.","\\(W=\\cos^2x+\\sin^2x=1\\)."),
Q("abel","Proof","Advanced",6,"Derive Abel’s identity for a normalized second-order homogeneous equation.","Differentiate the Wronskian and substitute the ODE.","\\(W'=y_1y_2''-y_1''y_2=-pW\\)."),
Q("vop-constraints","Derivation","Advanced",6,"Derive the two variation-of-parameters constraints.","Choose the auxiliary constraint to simplify y′.","\\(u_1'y_1+u_2'y_2=0\\) and \\(u_1'y_1'+u_2'y_2'=g\\)."),
Q("energy","Proof","Intermediate",5,"Derive the unforced mechanical energy identity.","Differentiate kinetic plus elastic energy.","\\(E'=x'(mx''+kx)=-c(x')^2\\)."),
Q("critical","Engineering application","Intermediate",4,"For m=1,k=9, find the critical damping coefficient.","Set the discriminant to zero.","\\(c=2\\sqrt{mk}=6\\)."),
Q("damping","Conceptual","Intermediate",4,"Why does positive damping give decaying free motion?","Examine real parts of characteristic roots.","For m,k,c>0 both roots have strictly negative real parts, including the real-root cases."),
Q("third","Numerical","Advanced",5,"Solve \\(y'''=0\\) and count the constants.","The root zero has multiplicity three.","\\(y=A+Bx+Cx^2\\), three independent constants."),
Q("fourth","Numerical","Advanced",5,"Find a real basis for \\((D^2+4)^2y=0\\).","Use repeated conjugate roots.","\\(\\cos2x,\\sin2x,x\\cos2x,x\\sin2x\\).")
];
