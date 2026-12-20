// AML2050 original learning content; stable chapter IDs.
export default {
  "code": "AML2050",
  "theme": {
    "accent": "#2DD4BF",
    "cover": "courses/AML2050/assets/cover.svg"
  },
  "chapters": [
    {
      "id": "aml2050-ode-separable",
      "title": "ODE foundations and separable equations",
      "source": "Uploaded textbook-mapped plan (provisional order); Kreyszig 9e §§1.1,1.3",
      "blocks": [
        {
          "kind": "text",
          "value": "Prerequisites and objectives: differentiation, antiderivatives, chain rule, logarithms and intervals. Learn to classify ODEs, construct initial-value problems, separate variables without losing equilibrium solutions, and determine maximal solution intervals."
        },
        {
          "kind": "text",
          "value": "An ordinary differential equation constrains an unknown function of one independent variable and its derivatives. Its order is the highest derivative present. Linearity requires the unknown function and its derivatives to occur only to the first power, with coefficients depending only on the independent variable. Degree is defined when the equation is polynomial in derivatives."
        },
        {
          "kind": "math",
          "value": "a_n(x)y^{(n)}+\\cdots+a_1(x)y'+a_0(x)y=r(x)"
        },
        {
          "kind": "text",
          "value": "Separation theorem: suppose f and g are continuous and g is nonzero on an interval J containing the initial value y0. Choose antiderivatives F of f and G of 1/g on the relevant intervals. The chain rule gives the following identity along any differentiable solution staying in J."
        },
        {
          "kind": "math",
          "value": "\\frac{d}{dx}G(y(x))=G'(y(x))y'(x)=\\frac{y'(x)}{g(y(x))}=f(x)"
        },
        {
          "kind": "math",
          "value": "G(y(x))-G(y_0)=F(x)-F(x_0)"
        },
        {
          "kind": "text",
          "value": "Conversely, differentiating this implicit relation gives the original equation. Since G' is continuous and nonzero, G is strictly monotone on J and locally invertible. This establishes a local solution and uniqueness within J. At a zero of g, division is invalid: test constant solutions separately. Continuity alone does not guarantee uniqueness at such a zero."
        },
        {
          "kind": "text",
          "value": "Worked example: solve y'=xy² with y(0)=1. Near the initial point y is nonzero. Integrate y^{-2}dy=x dx, then apply the initial condition."
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}-\\frac1y&=\\frac{x^2}{2}+C\\\\-1&=C\\\\y&=\\frac{2}{2-x^2}\\end{aligned}"
        },
        {
          "kind": "text",
          "value": "The maximal interval containing zero is (-√2,√2). Differentiation gives 4x/(2−x²)², equal to xy². The poles are finite-time singularities; the formula on a disconnected interval is not an extension of this initial-value solution."
        },
        {
          "kind": "text",
          "value": "Engineering application: a lumped body with uniform temperature T in a constant ambient temperature Ta obeys Newton cooling under a constant positive rate k. The excess temperature decays exponentially; k has units of inverse time. The lumped assumption is not appropriate for large internal temperature gradients."
        },
        {
          "kind": "math",
          "value": "T'=-k(T-T_a),\\qquad T(t)=T_a+(T_0-T_a)e^{-kt}"
        },
        {
          "kind": "text",
          "value": "Derivation: set z=T−Ta. If z0≠0, integrate z'/z=−k to obtain ln|z|−ln|z0|=−kt. The sign remains that of z0, giving z=z0 exp(−kt). If z0=0, the equilibrium solution is constant. As k tends to zero the temperature remains at T0."
        },
        {
          "kind": "text",
          "value": "Exam trap: dividing by y in y'=y removes the zero solution. A second trap is assuming all implicit solutions are globally single-valued. Always state the domain and verify the initial condition."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Original proof problem: show that a solution of y'=y² with y(0)=a>0 cannot exist on all of the real line.\",\"answer\":\"On the positive branch, (1/y)'=-1. Integration gives 1/y=1/a−x. Hence y=a/(1−ax), which diverges as x approaches 1/a from below. A differentiable real-valued extension through that point is impossible.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Original conceptual problem: find two distinct solutions of y'=2√|y|, y(0)=0 on x≥0.\",\"answer\":\"The constant zero solution and y=x² both satisfy the equation and initial value. The right-hand side is continuous but not locally Lipschitz at zero.\"}"
        },
        {
          "kind": "text",
          "value": "Connection: separation uses a special product structure. The next chapter develops exactness and integrating factors for equations that do not have this structure. Reading map: Kreyszig 9e §§1.1, 1.3 as identified in the uploaded course plan; original explanatory material, not a transcription."
        }
      ],
      "formulas": [
        {
          "id": "aml2050-ode-separable-f1",
          "tex": "\\int_{y_0}^{y}\\frac{dv}{h(v)}=\\int_{x_0}^{x}g(s)\\,ds",
          "variables": "x,y,g,h",
          "units": "model dependent",
          "conditions": "h nonzero along solution",
          "example": "y'=2xy, y(0)=3 gives y=3 exp(x²)."
        }
      ],
      "shortNotes": "Classify order and linearity. For y'=f(x)g(y), first test zeros of g, then integrate dy/g(y)=f(x)dx on a nonzero branch. Apply initial data, verify the solution and identify its maximal interval. Continuity alone does not ensure uniqueness at equilibrium."
    },
    {
      "id": "aml2050-ode-linear",
      "title": "Exact and linear first-order ODEs",
      "source": "Uploaded textbook-mapped plan (provisional order); Kreyszig 9e §§1.4–1.5",
      "blocks": [
        {
          "kind": "text",
          "value": "For M dx+N dy=0, seek F with F_x=M,F_y=N. Equality M_y=N_x guarantees exactness on simply connected domains with continuous derivatives. For y'+py=q multiply by μ so the left side is (μy)'. Bernoulli substitution z=y^(1−n) gives a linear equation on suitable nonzero branches."
        },
        {
          "kind": "math",
          "value": "y=\\mu^{-1}(C+\\int\\mu q\\,dx),\\quad\\mu=e^{\\int p\\,dx}"
        },
        {
          "kind": "text",
          "value": "Example: y'+2y=4 gives y=2+C exp(−2x)."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Is 2xy dx+x²dy exact?\",\"answer\":\"Yes, potential x²y.\"}"
        },
        {
          "kind": "text",
          "value": "Objectives and prerequisites. Use the product rule and partial differentiation to identify exact equations, construct integrating factors, and reduce Bernoulli equations to linear form. An exact differential is the change of a scalar potential; a linear integrating factor makes the left side a product derivative."
        },
        {
          "kind": "text",
          "value": "Exactness theorem. Let M,N have continuous first partial derivatives on an open rectangle. The form M dx+N dy equals dΦ precisely when M_y=N_x. Necessity follows from equality of mixed partials. For sufficiency construct a potential by integrating along two coordinate segments:"
        },
        {
          "kind": "math",
          "value": "\\Phi(x,y)=\\int_{x_0}^{x}M(s,y_0)\\,ds+\\int_{y_0}^{y}N(x,t)\\,dt"
        },
        {
          "kind": "text",
          "value": "Differentiate with respect to y to obtain N(x,y). Differentiate with respect to x: the result is M(x,y0)+∫N_x(x,t)dt=M(x,y0)+∫M_y(x,t)dt=M(x,y). Hence Φ is a potential, and along a solution Φ is constant. A rectangle assumption matters: a closed form on a punctured plane may lack a global potential."
        },
        {
          "kind": "text",
          "value": "Example. (2xy+3)dx+(x²+4y)dy=0. Both cross derivatives equal 2x. Integrating M in x gives Φ=x²y+3x+h(y); matching Φ_y gives h'=4y, so Φ=x²y+3x+2y². For the initial point (1,2), Φ=13. A local graph y(x) exists there because Φ_y=9 is nonzero."
        },
        {
          "kind": "text",
          "value": "Integrating factors. If μ depends only on x, exactness of μM dx+μN dy requires μ M_y=μ' N+μ N_x. Divide by μN only where it is nonzero. If the ratio below depends only on x, the expression provides a nonvanishing integrating factor. The y-only case follows similarly."
        },
        {
          "kind": "math",
          "value": "\\mu(x)=\\exp\\int\\frac{M_y-N_x}{N}\\,dx,\\qquad\\mu(y)=\\exp\\int\\frac{N_x-M_y}{M}\\,dy"
        },
        {
          "kind": "text",
          "value": "Linear equation theorem. For continuous P,Q on interval I, the initial-value problem y'+Py=Q has exactly one solution on I. Multiplying by μ=exp(∫P) gives (μy)'=μQ, because μ'=Pμ. Integrate from x0 to x; this constructs a solution. Any difference of two solutions obeys (μw)'=0 and w(x0)=0, proving uniqueness."
        },
        {
          "kind": "math",
          "value": "y(x)=\\frac{\\mu(x_0)y_0+\\int_{x_0}^x\\mu(s)Q(s)\\,ds}{\\mu(x)}"
        },
        {
          "kind": "text",
          "value": "Worked example. On x>0 solve xy'+2y=x³, y(1)=2. Divide by x; μ=x². Then (x²y)'=x⁴. Integrate: x²y=x⁵/5+C. Initial data give C=9/5. Therefore y=x³/5+9/(5x²). x=0 is a singular point of the normalized equation."
        },
        {
          "kind": "text",
          "value": "Bernoulli reduction. For y'+Py=Q y^n and n≠0,1, on a positive branch put v=y^(1−n). Multiplying the original equation by (1−n)y^(−n) gives a linear ODE for v. Check zero and negative branches separately where real powers permit."
        },
        {
          "kind": "math",
          "value": "v'+(1-n)Pv=(1-n)Q"
        },
        {
          "kind": "text",
          "value": "Example. y'+y=y², y(0)=1/2. With v=1/y, v'−v=−1. Thus v=1+Ce^x and C=1, yielding y=1/(1+e^x). The equilibrium solutions 0 and 1 should also be recognized."
        },
        {
          "kind": "text",
          "value": "Engineering interpretation. In an RC circuit with constant resistance R and capacitance C, charge obeys Rq'+q/C=V(t). The homogeneous transient decays at rate 1/(RC), while the integral term accumulates the effect of the applied voltage. R C has dimensions of time."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Prove that exactness is not sufficient for a global potential on every open connected domain.\",\"answer\":\"On the punctured plane take M=−y/(x²+y²), N=x/(x²+y²). Direct differentiation gives M_y=N_x, yet integrating along the unit circle gives 2π. A global potential would have zero integral on any closed curve by the chain rule, a contradiction.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Solve y'+2y=3e^(−2x), y(0)=4.\",\"answer\":\"μ=e^(2x). Then (μy)'=3, so μy=3x+4 and y=(3x+4)e^(−2x).\"}"
        },
        {
          "kind": "text",
          "value": "Exam method: normalize first, test separability, exactness, linearity and Bernoulli structure. Do not use an integrating-factor ratio across its singularities without checking the original equation. Next: higher-order linear equations use the same linearity principle but need multiple initial conditions."
        }
      ],
      "formulas": [
        {
          "id": "aml2050-ode-linear-f1",
          "tex": "y=\\mu^{-1}(C+\\int\\mu q\\,dx),\\quad\\mu=e^{\\int p\\,dx}",
          "variables": "p,q,μ",
          "units": "p inverse x",
          "conditions": "p,q continuous",
          "example": "y'+2y=4 gives y=2+C exp(−2x)."
        },
        {
          "id": "aml2050-ode-linear-f2",
          "tex": "M_y=N_x",
          "variables": "M,N coefficients of dx,dy",
          "units": "consistent potential units",
          "conditions": "C¹ on rectangle",
          "example": "M=2xy+3,N=x²+4y"
        },
        {
          "id": "aml2050-ode-linear-f3",
          "tex": "\\mu=e^{\\int P\\,dx}",
          "variables": "P normalized coefficient",
          "units": "exponent dimensionless",
          "conditions": "P continuous",
          "example": "P=2/x on x>0 gives x²"
        },
        {
          "id": "aml2050-ode-linear-f4",
          "tex": "v=y^{1-n}",
          "variables": "n Bernoulli exponent",
          "units": "depends on y",
          "conditions": "positive branch; n≠0,1",
          "example": "n=2 gives v=1/y"
        }
      ],
      "shortNotes": "Exact: M_y=N_x on a rectangle implies Φ constant. Integrating factor ratios must depend on one variable. Linear: μ=e^(∫P), (μy)'=μQ. Bernoulli: v=y^(1−n) on an admissible nonzero branch. Check singular points, initial values and lost equilibria."
    },
    {
      "id": "aml2050-ode-higher",
      "title": "Higher-order linear ODEs",
      "source": "Uploaded textbook-mapped plan (provisional order); Kreyszig 9e §§2.1–2.2,2.7,2.10,3.1–3.3",
      "blocks": [
        {
          "kind": "text",
          "value": "Substitute exp(rx) into a constant coefficient equation to find characteristic roots. Repeated roots of multiplicity m yield x^j exp(rx) for j=0,…,m−1. Complex roots yield sine/cosine pairs. Add a particular solution for forcing; use undetermined coefficients or variation of parameters."
        },
        {
          "kind": "math",
          "value": "y_p=-y_1\\int y_2g/W\\,dx+y_2\\int y_1g/W\\,dx"
        },
        {
          "kind": "text",
          "value": "Example: y''−y=0 gives A exp(x)+B exp(−x)."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Solve y''+4y=0.\",\"answer\":\"A cos(2x)+B sin(2x).\"}"
        },
        {
          "kind": "text",
          "value": "Prerequisites: first-order linear ODEs, complex numbers, determinants. Objectives: construct fundamental solutions, apply initial conditions, and find forced responses. Linearity is the reason the complementary solution can be added to any particular solution."
        },
        {
          "kind": "math",
          "value": "L[y]=a_n y^{(n)}+\\cdots+a_0y,\\qquad L[e^{rx}]=P(r)e^{rx}"
        },
        {
          "kind": "text",
          "value": "Characteristic polynomial proof. Repeated differentiation of e^(rx) multiplies it by r each time, so P(r)=0 is sufficient for an exponential solution. For a root r of multiplicity m, differentiate the identity L[e^(rx)]=P(r)e^(rx) with respect to r up to order m−1. All terms on the right vanish at r, giving x^j e^(rx), j=0,…,m−1. Conjugate complex roots produce real sine and cosine combinations. These exponential-polynomial functions are linearly independent (for example, by applying the factors D−r to isolate each root family); the n-dimensional solution space follows from existence and uniqueness for normalized continuous linear ODEs with n initial conditions."
        },
        {
          "kind": "math",
          "value": "r=\\alpha\\pm i\\beta\\quad\\Rightarrow\\quad e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x)"
        },
        {
          "kind": "text",
          "value": "Example. y''−4y'+4y=0, y(0)=1,y'(0)=3. P(r)=(r−2)², so y=(C1+C2x)e^(2x). At zero C1=1 and 2C1+C2=3, hence y=(1+x)e^(2x)."
        },
        {
          "kind": "text",
          "value": "Nonhomogeneous equation. If L[y_p]=f and L[y_h]=0, linearity gives L[y_p+y_h]=f. Conversely, subtract y_p from any solution to obtain a homogeneous solution. For polynomial/exponential/trigonometric forcing, try a matching finite-dimensional family. If the trial overlaps a root of multiplicity m, multiply by x^m."
        },
        {
          "kind": "text",
          "value": "Resonant example. y''+y=cos x. The naive cosine trial is homogeneous. Try y_p=A x sin x. Its first derivative is A(sin x+x cos x), second A(2cos x−x sin x). Therefore L[y_p]=2A cos x, giving A=1/2."
        },
        {
          "kind": "text",
          "value": "Variation of parameters. Normalize y''+p y'+q y=g. Let y1,y2 be independent homogeneous solutions. Set y=u1 y1+u2 y2 and impose u1'y1+u2'y2=0. Substituting into the ODE yields u1'y1'+u2'y2'=g. Solve this two-by-two system by Cramer's rule."
        },
        {
          "kind": "math",
          "value": "W=y_1y_2'-y_1'y_2,\\qquad u_1'=-\\frac{y_2g}{W},\\quad u_2'=\\frac{y_1g}{W}"
        },
        {
          "kind": "text",
          "value": "Abel identity. Differentiate W: W'=y1 y2''−y1'' y2. Substitute the homogeneous equation, cancel q terms, and obtain W'=−pW. Hence W(x)=W(x0)e^(−∫p); if W is nonzero at one point it is nonzero throughout the interval."
        },
        {
          "kind": "text",
          "value": "Worked example. y''+y=sec x on (−π/2,π/2). Take y1=cos x,y2=sin x,W=1. Then u1'=−tan x and u2'=1, giving u1=ln cos x,u2=x. A particular solution is cos x ln cos x+x sin x. The homogeneous constants absorb integration constants."
        },
        {
          "kind": "text",
          "value": "Mechanical model (supporting application). A mass m>0, damping c≥0 and spring stiffness k>0 satisfy Newton's law m x''+c x'+kx=F(t). With no forcing the roots are (−c±√(c²−4mk))/(2m). Negative real parts imply decaying motion for c>0; the discriminant distinguishes underdamping, critical damping and overdamping. Energy E=m(x')²/2+kx²/2 obeys E'=−c(x')² when F=0."
        },
        {
          "kind": "math",
          "value": "E' = x'(mx''+kx)=-c(x')^2"
        },
        {
          "kind": "text",
          "value": "Higher-order example. y'''−y'=0 gives roots −1,0,1; y=C1+C2 e^x+C3 e^(−x). Initial data y(0)=0,y'(0)=2,y''(0)=0 imply C1=0,C2=1,C3=−1. Thus y=2 sinh x."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Prove that the sum of two solutions of L[y]=g need not solve the same equation.\",\"answer\":\"Linearity yields L[y1+y2]=2g. Unless g vanishes identically, this differs from g. An affine combination with coefficients summing to one does solve the equation.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Solve y''−y=e^x with y(0)=y'(0)=0.\",\"answer\":\"Resonance requires y_p=(x/2)e^x since L[xe^x]=2e^x. General solution Ae^x+Be^(−x)+(x/2)e^x. Initial data give A+B=0 and A−B+1/2=0, hence A=−1/4,B=1/4.\"}"
        },
        {
          "kind": "text",
          "value": "Exam checks: normalize before variation of parameters; use all initial conditions; multiply resonant trial by the correct power; do not assume real roots. Oscillation and forcing are illustrative applications unless specifically prescribed."
        }
      ],
      "formulas": [
        {
          "id": "aml2050-ode-higher-f1",
          "tex": "y_p=-y_1\\int y_2g/W\\,dx+y_2\\int y_1g/W\\,dx",
          "variables": "y₁,y₂ fundamental pair; W Wronskian; g forcing",
          "units": "model dependent",
          "conditions": "normalized second order equation, W nonzero",
          "example": "y''−y=0 gives A exp(x)+B exp(−x)."
        },
        {
          "id": "aml2050-ode-higher-f2",
          "tex": "P(r)=\\sum_{j=0}^n a_jr^j=0",
          "variables": "r modal rate",
          "units": "r inverse independent-variable unit",
          "conditions": "constant coefficients",
          "example": "r²−4r+4=0"
        },
        {
          "id": "aml2050-ode-higher-f3",
          "tex": "W'= -pW",
          "variables": "W Wronskian, p normalized coefficient",
          "units": "depends on solution units",
          "conditions": "homogeneous second-order normalized equation",
          "example": "p=0 gives constant W"
        },
        {
          "id": "aml2050-ode-higher-f4",
          "tex": "u_1'=-y_2g/W,\\quad u_2'=y_1g/W",
          "variables": "g forcing, y1,y2 fundamental modes",
          "units": "depends on normalization",
          "conditions": "W≠0",
          "example": "g=sec x, W=1"
        }
      ],
      "shortNotes": "Characteristic roots generate exponential-polynomial modes. Complex pairs give sine/cosine. Particular + homogeneous solves forcing. Resonance requires multiplying trial by x^m. Variation of parameters uses nonzero Wronskian; Abel W'=-pW. Mechanical energy decreases for positive damping."
    },
    {
      "id": "aml2050-prob-events",
      "title": "Counting and probability axioms",
      "source": "Uploaded textbook-mapped plan (provisional order); Ross 10e Chs.1–2",
      "blocks": [
        {
          "kind": "text",
          "value": "Events are subsets of a sample space. Probability is normalized, nonnegative and countably additive on disjoint events. Partition the union into disjoint pieces to derive inclusion-exclusion. Count unordered selections by dividing ordered selections by factorial."
        },
        {
          "kind": "math",
          "value": "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)"
        },
        {
          "kind": "text",
          "value": "Example: Probabilities .4,.5 and intersection .2 give union .7."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Unordered pairs from six objects?\",\"answer\":\"15.\"}"
        }
      ],
      "formulas": [
        {
          "id": "aml2050-prob-events-f1",
          "tex": "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)",
          "variables": "A,B events",
          "units": "dimensionless",
          "conditions": "any events",
          "example": "Probabilities .4,.5 and intersection .2 give union .7."
        }
      ],
      "shortNotes": "Events are subsets of a sample space. Probability is normalized, nonnegative and countably additive on disjoint events. Probabilities .4,.5 and intersection .2 give union .7."
    },
    {
      "id": "aml2050-prob-conditional",
      "title": "Conditional probability and independence",
      "source": "Uploaded textbook-mapped plan (provisional order); Ross 10e Ch.3",
      "blocks": [
        {
          "kind": "text",
          "value": "Conditioning restricts the sample space and renormalizes probability. Sum intersections over a partition to obtain total probability; divide to obtain Bayes' rule. Independence means the intersection probability equals the product."
        },
        {
          "kind": "math",
          "value": "P(A_i\\mid B)=\\frac{P(B\\mid A_i)P(A_i)}{\\sum_jP(B\\mid A_j)P(A_j)}"
        },
        {
          "kind": "text",
          "value": "Example: Two equally likely boxes have red fractions .2,.8; observing red gives posterior .8 for second."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Can disjoint positive-probability events be independent?\",\"answer\":\"No.\"}"
        }
      ],
      "formulas": [
        {
          "id": "aml2050-prob-conditional-f1",
          "tex": "P(A_i\\mid B)=\\frac{P(B\\mid A_i)P(A_i)}{\\sum_jP(B\\mid A_j)P(A_j)}",
          "variables": "A_i partition, B evidence",
          "units": "dimensionless",
          "conditions": "positive conditioning probabilities",
          "example": "Two equally likely boxes have red fractions .2,.8; observing red gives posterior .8 for second."
        }
      ],
      "shortNotes": "Conditioning restricts the sample space and renormalizes probability. Sum intersections over a partition to obtain total probability; divide to obtain Bayes' rule. Two equally likely boxes have red fractions .2,.8; observing red gives posterior .8 for second."
    },
    {
      "id": "aml2050-prob-discrete",
      "title": "Discrete random variables and moments",
      "source": "Uploaded textbook-mapped plan (provisional order); Ross 10e Ch.4",
      "blocks": [
        {
          "kind": "text",
          "value": "A PMF assigns masses summing to one. A CDF accumulates mass at or below x. Expectation is a weighted sum. Expanding squared deviation yields the variance identity. Bernoulli counts one trial, binomial counts independent equal-probability trials, Poisson models counts."
        },
        {
          "kind": "math",
          "value": "\\operatorname{Var}(X)=E[X^2]-E[X]^2"
        },
        {
          "kind": "text",
          "value": "Example: Fair Bernoulli has variance 1/4."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Mean of Binomial(10,.3)?\",\"answer\":\"3.\"}"
        }
      ],
      "formulas": [
        {
          "id": "aml2050-prob-discrete-f1",
          "tex": "\\operatorname{Var}(X)=E[X^2]-E[X]^2",
          "variables": "X random variable",
          "units": "X squared",
          "conditions": "finite second moment",
          "example": "Fair Bernoulli has variance 1/4."
        }
      ],
      "shortNotes": "A PMF assigns masses summing to one. A CDF accumulates mass at or below x. Fair Bernoulli has variance 1/4."
    },
    {
      "id": "aml2050-prob-continuous",
      "title": "Continuous random variables",
      "source": "Uploaded textbook-mapped plan (provisional order); Ross 10e Ch.5",
      "blocks": [
        {
          "kind": "text",
          "value": "Density integrates to one; probability is area, not height. CDF integrates density from minus infinity. Uniform density is constant on a bounded interval, normal density symmetric, exponential waiting time has constant hazard. Joint distributions require instructor confirmation."
        },
        {
          "kind": "math",
          "value": "P(a<X<b)=\\int_a^b f_X(x)\\,dx"
        },
        {
          "kind": "text",
          "value": "Example: Uniform(0,4): P(1<X<3)=1/2."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Can density exceed one?\",\"answer\":\"Yes.\"}"
        }
      ],
      "formulas": [
        {
          "id": "aml2050-prob-continuous-f1",
          "tex": "P(a<X<b)=\\int_a^b f_X(x)\\,dx",
          "variables": "f_X density, a,b bounds",
          "units": "density inverse X",
          "conditions": "absolutely continuous X",
          "example": "Uniform(0,4): P(1<X<3)=1/2."
        }
      ],
      "shortNotes": "Density integrates to one; probability is area, not height. CDF integrates density from minus infinity. Uniform(0,4): P(1<X<3)=1/2."
    },
    {
      "id": "aml2050-conservation",
      "title": "Conservation-law modelling",
      "source": "Uploaded textbook-mapped plan (provisional order); Kreyszig 9e §§9.4,9.7–9.8; Strauss 2e §§1.1,1.3–1.4",
      "blocks": [
        {
          "kind": "text",
          "value": "Partial derivatives hold other coordinates fixed. Divergence measures outward flux per volume. Accumulation equals negative outward flux plus generation. Apply the divergence theorem on a fixed volume and localize to derive the balance. A lumped model may yield an ODE. Specific laws await lecture confirmation."
        },
        {
          "kind": "math",
          "value": "\\partial_t\\rho+\\nabla\\cdot J=s"
        },
        {
          "kind": "text",
          "value": "Example: Zero divergence and zero source imply constant density in time."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Sign of outward flux in accumulation?\",\"answer\":\"Negative.\"}"
        }
      ],
      "formulas": [
        {
          "id": "aml2050-conservation-f1",
          "tex": "\\partial_t\\rho+\\nabla\\cdot J=s",
          "variables": "ρ density,J flux,s source",
          "units": "density/time",
          "conditions": "smooth fields, fixed volume",
          "example": "Zero divergence and zero source imply constant density in time."
        }
      ],
      "shortNotes": "Partial derivatives hold other coordinates fixed. Divergence measures outward flux per volume. Zero divergence and zero source imply constant density in time."
    },
    {
      "id": "aml2050-pde-models",
      "title": "Wave, diffusion and classification",
      "source": "Uploaded textbook-mapped plan (provisional order); Strauss 2e §§1.6,2.1,2.3",
      "blocks": [
        {
          "kind": "text",
          "value": "For A u_xx+2B u_xy+C u_yy classify by B²−AC: positive hyperbolic, zero parabolic, negative elliptic for nonzero principal part. Flux J=−D grad u gives diffusion for constant D. A taut string with small slopes has transverse force proportional to curvature, giving the wave equation."
        },
        {
          "kind": "math",
          "value": "u_t=D u_{xx},\\quad u_{tt}=c^2u_{xx}"
        },
        {
          "kind": "text",
          "value": "Example: A diffusion sine mode decays exponentially."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Classify Laplace equation.\",\"answer\":\"Elliptic.\"}"
        }
      ],
      "formulas": [
        {
          "id": "aml2050-pde-models-f1",
          "tex": "u_t=D u_{xx},\\quad u_{tt}=c^2u_{xx}",
          "variables": "D diffusivity,c speed",
          "units": "D length²/time; c length/time",
          "conditions": "constant coefficients",
          "example": "A diffusion sine mode decays exponentially."
        }
      ],
      "shortNotes": "For A u_xx+2B u_xy+C u_yy classify by B²−AC: positive hyperbolic, zero parabolic, negative elliptic for nonzero principal part. Flux J=−D grad u gives diffusion for constant D. A diffusion sine mode decays exponentially."
    },
    {
      "id": "aml2050-pde-boundaries",
      "title": "Boundary conditions and Laplace equation",
      "source": "Uploaded textbook-mapped plan (provisional order); Strauss 2e §§1.4,6.1",
      "blocks": [
        {
          "kind": "text",
          "value": "Initial conditions specify starting state; Dirichlet fixes boundary values and Neumann fixes normal derivatives. Steady source-free constant diffusivity yields Laplace equation. Maximum principle implies uniqueness for Dirichlet data by applying it to the difference of two solutions."
        },
        {
          "kind": "math",
          "value": "\\nabla^2u=0"
        },
        {
          "kind": "text",
          "value": "Example: On [0,L], u(0)=0,u(L)=1 gives u=x/L."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Why is pure Neumann data not unique?\",\"answer\":\"An additive constant leaves derivatives unchanged.\"}"
        }
      ],
      "formulas": [
        {
          "id": "aml2050-pde-boundaries-f1",
          "tex": "\\nabla^2u=0",
          "variables": "u scalar field",
          "units": "u/length²",
          "conditions": "steady source-free constant diffusivity",
          "example": "On [0,L], u(0)=0,u(L)=1 gives u=x/L."
        }
      ],
      "shortNotes": "Initial conditions specify starting state; Dirichlet fixes boundary values and Neumann fixes normal derivatives. Steady source-free constant diffusivity yields Laplace equation. On [0,L], u(0)=0,u(L)=1 gives u=x/L."
    },
    {
      "id": "aml2050-separation",
      "title": "Separation of variables",
      "source": "Uploaded textbook-mapped plan (provisional order); Strauss 2e §§4.1–4.2; Kreyszig 9e §12.3",
      "blocks": [
        {
          "kind": "text",
          "value": "Set u=XT in heat equation. Divide to obtain T'/(DT)=X''/X=−λ. Zero endpoint values yield eigenvalues (nπ/L)² and sine modes. Time factors decay exponentially. Superpose modes and project initial data onto the sine basis. Insulated endpoints use cosine modes including the constant mode."
        },
        {
          "kind": "math",
          "value": "u(x,t)=\\sum_{n=1}^\\infty b_n\\sin(n\\pi x/L)e^{-D(n\\pi/L)^2t}"
        },
        {
          "kind": "diagram",
          "value": "courses/AML2050/assets/heat-mode.svg"
        },
        {
          "kind": "text",
          "value": "Example: Initial sin(πx/L) gives only n=1."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Which decays faster, n=1 or n=2?\",\"answer\":\"n=2, four times the rate.\"}"
        }
      ],
      "formulas": [
        {
          "id": "aml2050-separation-f1",
          "tex": "u(x,t)=\\sum_{n=1}^\\infty b_n\\sin(n\\pi x/L)e^{-D(n\\pi/L)^2t}",
          "variables": "D,L,b_n mode amplitudes",
          "units": "u units",
          "conditions": "zero Dirichlet endpoints, suitable initial data",
          "example": "Initial sin(πx/L) gives only n=1."
        }
      ],
      "shortNotes": "Set u=XT in heat equation. Divide to obtain T'/(DT)=X''/X=−λ. Initial sin(πx/L) gives only n=1."
    },
    {
      "id": "aml2050-fourier-series",
      "title": "Fourier series and orthogonality",
      "source": "Uploaded textbook-mapped plan (provisional order); Strauss 2e §§5.1–5.3; Kreyszig 9e §§11.1–11.3",
      "blocks": [
        {
          "kind": "text",
          "value": "Multiply the expansion by a basis function and integrate to isolate its coefficient. Even functions have zero sine coefficients; odd functions have zero cosine coefficients and mean. Half-range expansions extend evenly or oddly. Piecewise smooth periodic functions converge at jumps to the midpoint of limits."
        },
        {
          "kind": "math",
          "value": "b_n=\\frac1L\\int_{-L}^L f(x)\\sin(n\\pi x/L)\\,dx"
        },
        {
          "kind": "text",
          "value": "Example: f=sin(πx/L) has b₁=1."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Which coefficients vanish for even f?\",\"answer\":\"Sine coefficients.\"}"
        }
      ],
      "formulas": [
        {
          "id": "aml2050-fourier-series-f1",
          "tex": "b_n=\\frac1L\\int_{-L}^L f(x)\\sin(n\\pi x/L)\\,dx",
          "variables": "L half period,n mode",
          "units": "f units",
          "conditions": "integrable f",
          "example": "f=sin(πx/L) has b₁=1."
        }
      ],
      "shortNotes": "Multiply the expansion by a basis function and integrate to isolate its coefficient. Even functions have zero sine coefficients; odd functions have zero cosine coefficients and mean. f=sin(πx/L) has b₁=1."
    },
    {
      "id": "aml2050-fourier-transform",
      "title": "Fourier transforms",
      "source": "Uploaded textbook-mapped plan (provisional order); Kreyszig 9e §§11.7–11.10; Strauss 2e §12.3",
      "blocks": [
        {
          "kind": "text",
          "value": "Continuous frequencies replace discrete periodic modes. Use negative exponential forward and 1/(2π) inverse convention. Integration by parts gives derivative multiplier ik if boundary terms vanish. Heat evolution reduces to a time ODE for each frequency."
        },
        {
          "kind": "math",
          "value": "\\hat f(k)=\\int_{\\mathbb R}f(x)e^{-ikx}\\,dx,\\quad\\widehat{f'}=ik\\hat f"
        },
        {
          "kind": "text",
          "value": "Example: Heat evolution multiplies initial transform by exp(−Dk²t)."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Multiplier for f''?\",\"answer\":\"−k².\"}"
        }
      ],
      "formulas": [
        {
          "id": "aml2050-fourier-transform-f1",
          "tex": "\\hat f(k)=\\int_{\\mathbb R}f(x)e^{-ikx}\\,dx,\\quad\\widehat{f'}=ik\\hat f",
          "variables": "k angular frequency",
          "units": "k inverse length",
          "conditions": "integrability and decay for derivative rule",
          "example": "Heat evolution multiplies initial transform by exp(−Dk²t)."
        }
      ],
      "shortNotes": "Continuous frequencies replace discrete periodic modes. Use negative exponential forward and 1/(2π) inverse convention. Heat evolution multiplies initial transform by exp(−Dk²t)."
    },
    {
      "id": "aml2050-laplace-transform",
      "title": "Laplace transforms",
      "source": "Uploaded textbook-mapped plan (provisional order); Kreyszig 9e §§6.1–6.5,12.11; Strauss 2e §12.5",
      "blocks": [
        {
          "kind": "text",
          "value": "Exponential weighting gives a transform for piecewise continuous functions of exponential order sufficiently far right. Integration by parts gives derivative rule including initial value. Solve transformed ODE algebraically and invert. Delay multiplies by exp(−as); convolution becomes multiplication under suitable conditions."
        },
        {
          "kind": "math",
          "value": "\\mathcal L\\{f'\\}=sF(s)-f(0^+),\\quad F(s)=\\int_0^\\infty e^{-st}f(t)\\,dt"
        },
        {
          "kind": "text",
          "value": "Example: y'+2y=0,y(0)=3 gives Y=3/(s+2)."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Transform of 1?\",\"answer\":\"1/s for Re(s)>0.\"}"
        }
      ],
      "formulas": [
        {
          "id": "aml2050-laplace-transform-f1",
          "tex": "\\mathcal L\\{f'\\}=sF(s)-f(0^+),\\quad F(s)=\\int_0^\\infty e^{-st}f(t)\\,dt",
          "variables": "s complex frequency,F transform",
          "units": "s inverse time",
          "conditions": "sufficient regularity and exponential order",
          "example": "y'+2y=0,y(0)=3 gives Y=3/(s+2)."
        }
      ],
      "shortNotes": "Exponential weighting gives a transform for piecewise continuous functions of exponential order sufficiently far right. Integration by parts gives derivative rule including initial value. y'+2y=0,y(0)=3 gives Y=3/(s+2)."
    }
  ]
};
