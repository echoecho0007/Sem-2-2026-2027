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
        },
        {
          "kind": "text",
          "value": "Prerequisites and objectives: elementary set algebra, finite sums and factorials. Construct a sample space before assigning probabilities; distinguish order, replacement and indistinguishable objects. Probability is a measure of events, not necessarily a ratio of counts."
        },
        {
          "kind": "text",
          "value": "Counting principle: if each of m first choices permits exactly n second choices, the ordered pairs form m disjoint sets of size n, hence mn possibilities. Repeating proves the product rule. Selecting r distinct objects in order gives n(n−1)…(n−r+1). Forgetting order partitions the ordered selections into classes of size r!, proving the combination formula."
        },
        {
          "kind": "math",
          "value": "{}^nP_r=\\frac{n!}{(n-r)!},\\qquad {n\\choose r}=\\frac{n!}{r!(n-r)!}"
        },
        {
          "kind": "text",
          "value": "Multinomial coefficient: arrange n distinct labels in n! ways, then identify arrangements differing only by permutations of n_i indistinguishable labels within type i. Each equivalence class has size ∏n_i!, so the number of distinct arrangements is n!/∏n_i!. For example, a sequence of 8 tests containing 3 passes of type A, 2 of type B and 3 of type C has 560 arrangements."
        },
        {
          "kind": "text",
          "value": "Probability space: Ω is the set of outcomes, events belong to a sigma algebra closed under complements and countable unions, and P is nonnegative, normalized at Ω and countably additive on disjoint events. In a finite uniform space each elementary outcome has mass 1/|Ω|, so only in this case may we use favourable count divided by total count."
        },
        {
          "kind": "math",
          "value": "P(\\Omega)=1,\\qquad P\\left(\\bigcup_{i=1}^{\\infty} A_i\\right)=\\sum_{i=1}^{\\infty}P(A_i)\\quad(A_i\\cap A_j=\\varnothing,\\ i\\ne j)"
        },
        {
          "kind": "text",
          "value": "Consequences with proofs: Ω is the disjoint union of A and its complement, giving P(Aᶜ)=1−P(A). If A⊆B, decompose B=A∪(B\\A) to obtain monotonicity. For arbitrary A,B partition their union into A\\B, A∩B and B\\A; adding the two probabilities counts the intersection twice."
        },
        {
          "kind": "math",
          "value": "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)"
        },
        {
          "kind": "text",
          "value": "For three events, add individual masses, subtract pairwise intersections and add the triple intersection: an outcome belonging to k events is counted k−C(k,2)+C(k,3)=1 for k=1,2,3. Dropping intersection corrections yields the union bound. This is useful in engineering reliability without an independence assumption."
        },
        {
          "kind": "text",
          "value": "Worked example. A lot contains 12 components, 4 defective and 8 sound. A uniform sample of 3 without replacement contains exactly one defective with probability C(4,1)C(8,2)/C(12,3)=112/220=28/55. The event of at least one defect has probability 1−C(8,3)/C(12,3)=41/55. Do not multiply marginal probabilities as if the draws were independent."
        },
        {
          "kind": "text",
          "value": "Example with unequal outcomes. Two fair dice yield 36 ordered pairs, not 11 equally likely sums. Sum 7 occurs in six ordered pairs and sum 2 in one. Replacing Ω with a coarser set requires carrying the induced masses, not declaring them uniform."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Prove Pascal's identity C(n,r)=C(n−1,r)+C(n−1,r−1).\",\"answer\":\"Partition r-subsets according to whether they contain one distinguished object. Those excluding it choose r of the remaining n−1; those including it choose r−1. The classes are disjoint and exhaustive.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Five independently manufactured positions may be labelled A or B. How many binary strings have exactly two A labels?\",\"answer\":\"Choose the two positions of A: C(5,2)=10. Independence is irrelevant to this count; it matters when assigning probabilities.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Prove P(A∩B)≥P(A)+P(B)−1.\",\"answer\":\"The addition formula gives P(A∩B)=P(A)+P(B)−P(A∪B). Since P(A∪B)≤1, the bound follows.\"}"
        },
        {
          "kind": "text",
          "value": "Exam checks: state whether outcomes are equally likely, distinguish ordered selections from subsets, use complements for at-least-one events and never assume disjoint means independent. Next: conditional probability changes the reference population."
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
        },
        {
          "id": "aml2050-prob-events-f2",
          "tex": "{n\\choose r}=\\frac{n!}{r!(n-r)!}",
          "variables": "n population size,r subset size",
          "units": "dimensionless count",
          "conditions": "integer 0≤r≤n",
          "example": "C(12,3)=220"
        },
        {
          "id": "aml2050-prob-events-f3",
          "tex": "P(A^c)=1-P(A)",
          "variables": "A event",
          "units": "dimensionless",
          "conditions": "probability space",
          "example": "P(A)=0.2 gives 0.8"
        },
        {
          "id": "aml2050-prob-events-f4",
          "tex": "P(A\\cup B)\\le P(A)+P(B)",
          "variables": "A,B events",
          "units": "dimensionless",
          "conditions": "no independence required",
          "example": "failure modes each 0.01 give union ≤0.02"
        }
      ],
      "shortNotes": "Product rule counts sequential choices; combinations divide ordered selections by r!. Multinomial counts divide by repeated-label factorials. Probability axioms yield complements, monotonicity, inclusion–exclusion and union bound. Uniform counting requires equiprobable elementary outcomes."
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
        },
        {
          "kind": "text",
          "value": "Objectives: update probabilities using information, derive total probability and Bayes' theorem, and distinguish independence from mutual exclusion. Conditional probability rescales the mass on the event being observed."
        },
        {
          "kind": "math",
          "value": "P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)},\\qquad P(B)>0"
        },
        {
          "kind": "text",
          "value": "For fixed B of positive probability, this defines a probability measure: nonnegative, Ω has mass one, and disjoint events A_i yield disjoint intersections A_i∩B; countable additivity of P then gives additivity after dividing by P(B). The multiplication rule follows by rearrangement. Repeated application gives the chain rule, provided conditioning events have positive mass."
        },
        {
          "kind": "math",
          "value": "P(A_1\\cap\\cdots\\cap A_n)=P(A_1)\\prod_{k=2}^{n}P(A_k\\mid A_1\\cap\\cdots\\cap A_{k-1})"
        },
        {
          "kind": "text",
          "value": "Total probability theorem: if B_i form a finite or countable partition of Ω with positive probabilities, A is the disjoint union of A∩B_i. Add the masses and apply the multiplication rule. Bayes' formula follows by dividing the joint mass P(A∩B_j) by P(A)."
        },
        {
          "kind": "math",
          "value": "P(A)=\\sum_i P(A\\mid B_i)P(B_i),\\qquad P(B_j\\mid A)=\\frac{P(A\\mid B_j)P(B_j)}{\\sum_i P(A\\mid B_i)P(B_i)}"
        },
        {
          "kind": "text",
          "value": "Engineering example: production lines L1 and L2 supply 70% and 30% of parts, with defect rates 1% and 4%. The total defect probability is 0.7×0.01+0.3×0.04=0.019. A defective part came from L2 with conditional probability 0.012/0.019=12/19. This exceeds its prior 0.3 because defect evidence favours L2."
        },
        {
          "kind": "text",
          "value": "Independence is the factorization P(A∩B)=P(A)P(B), valid even when one event has zero probability. When P(B)>0 this is equivalent to P(A|B)=P(A). If A and B are independent, A and Bᶜ are independent: subtract P(A∩B) from P(A) to get P(A)(1−P(B)). Complementing both gives the remaining case."
        },
        {
          "kind": "text",
          "value": "Mutual independence of n events requires factorization for every nonempty subcollection, not just pairs. Counterexample: toss two fair coins. A is first heads, B second heads, C equal faces. Each event has mass 1/2 and each pair intersection mass 1/4. The triple intersection is HH with mass 1/4, not 1/8, so pairwise independence is weaker."
        },
        {
          "kind": "text",
          "value": "Conditional independence is dependence relative to information. Two independent fair coin results become dependent given that they are equal: if first is heads, second must be heads. Conversely a common hidden cause can induce marginal dependence even if observations are independent conditional on that cause."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"A bag has 3 red and 2 blue balls. Draw two without replacement. Find P(first red | second red).\",\"answer\":\"P(both red)=(3/5)(2/4)=3/10. By symmetry P(second red)=3/5. Divide to get 1/2.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Show that disjoint events with positive probabilities cannot be independent.\",\"answer\":\"Disjointness gives intersection probability zero, whereas the product of their strictly positive probabilities is positive.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Two sensors have independent false-alarm probabilities 0.02 and 0.03. Find probability of at least one false alarm.\",\"answer\":\"Complement both alarms absent: 1−0.98×0.97=0.0494. Independence is the reason the complement probabilities multiply.\"}"
        },
        {
          "kind": "text",
          "value": "Exam strategy: draw a partition tree, multiply along branches, add disjoint branches and normalize only after identifying the conditioning event. Avoid confusing P(A|B) with P(B|A). Next: assign numerical values to outcomes via random variables."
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
        },
        {
          "id": "aml2050-prob-conditional-f2",
          "tex": "P(A\\mid B)=P(A\\cap B)/P(B)",
          "variables": "A,B events",
          "units": "dimensionless",
          "conditions": "P(B)>0",
          "example": "3/10 divided by 3/5 gives 1/2"
        },
        {
          "id": "aml2050-prob-conditional-f3",
          "tex": "P(B_j\\mid A)=\\frac{P(A\\mid B_j)P(B_j)}{\\sum_iP(A\\mid B_i)P(B_i)}",
          "variables": "B_i partition, A evidence",
          "units": "dimensionless",
          "conditions": "P(A)>0",
          "example": "defective part from L2:12/19"
        },
        {
          "id": "aml2050-prob-conditional-f4",
          "tex": "P(A\\cap B)=P(A)P(B)",
          "variables": "independent events",
          "units": "dimensionless",
          "conditions": "independence assumed or verified",
          "example": "two independent coin heads:1/4"
        }
      ],
      "shortNotes": "Conditional probability restricts and normalizes a measure. Chain rule multiplies successive conditionals. Total probability sums over a partition; Bayes reverses conditioning. Independence is factorization, not disjointness; pairwise is weaker than mutual."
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
        },
        {
          "kind": "text",
          "value": "Prerequisites: probability axioms, sums, binomial theorem. A random variable is a measurable real-valued function on Ω. Its distribution records induced probabilities, so distinct outcomes with the same numerical value contribute to the same mass. A discrete variable has countable support."
        },
        {
          "kind": "math",
          "value": "p_X(x)=P(X=x),\\quad p_X(x)\\ge0,\\quad \\sum_xp_X(x)=1,\\qquad F_X(t)=\\sum_{x\\le t}p_X(x)"
        },
        {
          "kind": "text",
          "value": "The CDF is nondecreasing, right continuous, tends to zero at −∞ and one at +∞. For a discrete law, its jump at x equals p_X(x), since F(x)−F(x−)=P(X=x). For any a<b, P(a<X≤b)=F(b)−F(a)."
        },
        {
          "kind": "text",
          "value": "Expectation is a weighted sum of values, not the most likely value. For an integrable variable, ∑|x|p(x)<∞; then regrouping terms is legitimate. The law of the unconscious statistician follows by collecting outcomes having the same g(x). Linearity follows from linearity of summation over the joint distribution, with no independence needed."
        },
        {
          "kind": "math",
          "value": "E[g(X)]=\\sum_x g(x)p_X(x),\\qquad E[aX+bY]=aE[X]+bE[Y]"
        },
        {
          "kind": "text",
          "value": "Variance is the mean squared deviation about μ. Expanding (X−μ)² yields E[X²]−2μE[X]+μ²=E[X²]−μ². This also proves Var(aX+b)=a²Var(X). Variance is zero exactly when X equals its mean almost surely. Units are squared units of X."
        },
        {
          "kind": "math",
          "value": "\\operatorname{Var}(X)=E[X^2]-E[X]^2"
        },
        {
          "kind": "text",
          "value": "Bernoulli law: I=1 on success and zero otherwise. E[I]=p and I²=I, hence Var(I)=p(1−p). Binomial law counts successes among n independent Bernoulli trials with common p. Each pattern with k successes has probability p^k(1−p)^(n−k); multiply by the number of patterns. Its mean np follows by summing indicators, and its variance np(1−p) follows because independent indicators have zero covariance."
        },
        {
          "kind": "math",
          "value": "P(X=k)={n\\choose k}p^k(1-p)^{n-k},\\quad k=0,\\ldots,n"
        },
        {
          "kind": "text",
          "value": "Poisson law models nonnegative counts with rate parameter λ>0. Normalization follows from the exponential power series. Shifting the index in ∑k e^(−λ)λ^k/k! gives E[X]=λ; shifting twice gives E[X(X−1)]=λ². Thus E[X²]=λ²+λ and variance λ. It is the fixed-λ limit of Binomial(n,λ/n): for fixed k, the falling factorial divided by n^k tends to one, and (1−λ/n)^n tends to e^(−λ)."
        },
        {
          "kind": "math",
          "value": "P(X=k)=e^{-\\lambda}\\frac{\\lambda^k}{k!},\\quad k=0,1,\\ldots"
        },
        {
          "kind": "text",
          "value": "Worked example. A machine has four independent inspection stages with failure probability 0.1 per stage. The probability of at least two failures is 1−0.9⁴−4(0.1)(0.9³)=0.0523. Mean failures 0.4, variance 0.36. A binomial model requires independent stages and identical failure probabilities."
        },
        {
          "kind": "text",
          "value": "Supporting extensions, only if prescribed: geometric law on 1,2,… gives waiting time until first success, p(1−p)^(k−1). Hypergeometric law samples without replacement, with P(X=k)=C(K,k)C(N−K,n−k)/C(N,n). Unlike binomial trials, draws without replacement are generally dependent."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"A variable has masses P(X=−1)=1/4,P(X=0)=1/2,P(X=3)=1/4. Compute mean and variance.\",\"answer\":\"Mean −1/4+3/4=1/2. Second moment 1/4+9/4=5/2. Variance 5/2−1/4=9/4.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Prove that E[(X−a)²] is minimized over real a at a=E[X].\",\"answer\":\"Write X−a=(X−μ)+(μ−a). Expand and take expectation. The cross term vanishes, leaving Var(X)+(μ−a)², minimized uniquely at μ.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"For Poisson λ=2, find P(X≤1).\",\"answer\":\"P(0)+P(1)=e^(−2)(1+2)=3e^(−2).\"}"
        },
        {
          "kind": "text",
          "value": "Exam checks: normalize masses, do not confuse CDF with PMF, remember linearity needs no independence but variance additivity needs zero covariance. Next: replace sums by integrals for continuous laws."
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
        },
        {
          "id": "aml2050-prob-discrete-f2",
          "tex": "E[X]=\\sum_x xp_X(x)",
          "variables": "x support,p_X mass",
          "units": "units of X",
          "conditions": "absolute integrability",
          "example": "masses 1/4,1/2,1/4 at −1,0,3 give 1/2"
        },
        {
          "id": "aml2050-prob-discrete-f3",
          "tex": "\\operatorname{Var}(X)=E[X^2]-\\mu^2",
          "variables": "μ mean",
          "units": "X units squared",
          "conditions": "finite second moment",
          "example": "Bernoulli variance p(1−p)"
        },
        {
          "id": "aml2050-prob-discrete-f4",
          "tex": "P(X=k)={n\\choose k}p^k(1-p)^{n-k}",
          "variables": "n trials,p success chance,k count",
          "units": "dimensionless",
          "conditions": "independent equal-p trials",
          "example": "n=4,p=.1,k=0 gives .6561"
        },
        {
          "id": "aml2050-prob-discrete-f5",
          "tex": "P(X=k)=e^{-\\lambda}\\lambda^k/k!",
          "variables": "λ mean count",
          "units": "dimensionless",
          "conditions": "Poisson model",
          "example": "λ=2,k=1 gives 2e⁻²"
        }
      ],
      "shortNotes": "PMF masses sum to one; CDF jumps equal masses. E[g(X)] is a weighted sum. Variance E[X²]−μ². Bernoulli mean p, variance p(1−p); binomial np,np(1−p); Poisson λ,λ. Geometric/hypergeometric are supplementary unless assigned."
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
        },
        {
          "kind": "text",
          "value": "Objectives: distinguish density from probability, derive CDF and moments, use uniform/exponential/normal models. A continuous distribution with density f assigns probability to intervals by integrating f. The probability of an individual value is zero even when its density is positive."
        },
        {
          "kind": "math",
          "value": "f_X(x)\\ge0,\\quad\\int_{-\\infty}^{\\infty}f_X(x)\\,dx=1,\\quad F_X(t)=\\int_{-\\infty}^{t}f_X(x)\\,dx"
        },
        {
          "kind": "text",
          "value": "Fundamental theorem of calculus gives F'=f at points where f is continuous (almost everywhere for integrable densities). Density has inverse units of X and may exceed one. The area, not the height, is a probability. CDFs also describe distributions that have no density, so continuity of F alone is not a sufficient density assumption."
        },
        {
          "kind": "math",
          "value": "E[g(X)]=\\int_{-\\infty}^{\\infty}g(x)f_X(x)\\,dx,\\quad \\operatorname{Var}(X)=E[X^2]-E[X]^2"
        },
        {
          "kind": "text",
          "value": "Uniform law on [a,b], b>a: constant density 1/(b−a) by normalization. Integrating x gives (a+b)/2; integrating x² gives (a²+ab+b²)/3; subtract mean squared to obtain (b−a)²/12. Example: measurement error uniform on [−0.2,0.2] mm has mean zero and standard deviation 0.4/√12 mm."
        },
        {
          "kind": "text",
          "value": "Exponential law with rate λ>0: density λe^(−λx) on x≥0. Integrate to obtain survival e^(−λx). Integration by parts yields E[X]=1/λ and E[X²]=2/λ², hence Var=1/λ². Memorylessness follows by dividing survival at s+t by survival at s. This is a constant hazard model, not appropriate for every ageing component."
        },
        {
          "kind": "math",
          "value": "P(X>s+t\\mid X>s)=e^{-\\lambda t}=P(X>t),\\quad s,t\\ge0"
        },
        {
          "kind": "text",
          "value": "Normal law with mean μ and standard deviation σ>0 has bell-shaped density. Normalize by substitution z=(x−μ)/σ. To verify the standard Gaussian integral, square I=∫e^(−z²/2)dz, use Tonelli to write a plane integral, and change to polar coordinates: I²=2π∫₀∞r e^(−r²/2)dr=2π. Oddness gives E[Z]=0; integrating z²e^(−z²/2) by parts gives E[Z²]=1."
        },
        {
          "kind": "math",
          "value": "f_X(x)=\\frac{1}{\\sigma\\sqrt{2\\pi}}\\exp\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right),\\qquad P(X\\le x)=\\Phi((x-\\mu)/\\sigma)"
        },
        {
          "kind": "text",
          "value": "Worked example. Let f(x)=c x(2−x) on [0,2], zero otherwise. Integrate x(2−x) to get 4/3, so c=3/4. For 0≤t≤2, F(t)=3t²/4−t³/4. Symmetry about 1 gives mean 1; integrate x²f(x) to get 6/5, so variance 1/5. Check F(0)=0,F(2)=1."
        },
        {
          "kind": "text",
          "value": "Transformation technique (supporting): if Y=g(X) and g is strictly monotone differentiable with nonzero derivative, substitute inverse x=h(y) in the interval probability integral. Reversing limits for decreasing transformations produces the absolute Jacobian. If several inverse branches exist, sum their contributions."
        },
        {
          "kind": "math",
          "value": "f_Y(y)=f_X(h(y))|h'(y)|"
        },
        {
          "kind": "text",
          "value": "Example: X uniform on [−1,1], Y=X². For 0≤y≤1, P(Y≤y)=P(−√y≤X≤√y)=√y, so f_Y(y)=1/(2√y) for 0<y<1. The density is unbounded at zero but integrable."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"A lifetime has exponential mean 100 hours. Find the probability of surviving an additional 50 hours given survival to 80 hours.\",\"answer\":\"λ=0.01 per hour. Memorylessness yields e^(−0.5), about 0.6065.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"If X is normal with μ=10,σ=2, express P(8<X<14) using Φ.\",\"answer\":\"Standardize endpoints −1 and 2; result Φ(2)−Φ(−1).\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Prove that the density of a uniform law on [0,1/4] can exceed one without violating probability axioms.\",\"answer\":\"The density equals 4 on an interval of length 1/4. Its total integral is 1 and every event probability is a nonnegative area bounded by 1.\"}"
        },
        {
          "kind": "text",
          "value": "Exam checks: include support, distinguish rate from scale, standardize normal thresholds and verify normalization before computing moments. Joint continuous distributions are supplementary unless assigned. Next: return to deterministic engineering fields and conservation."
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
        },
        {
          "id": "aml2050-prob-continuous-f2",
          "tex": "P(a<X\\le b)=\\int_a^b f_X(x)\\,dx",
          "variables": "a,b endpoints,f density",
          "units": "dimensionless probability",
          "conditions": "absolutely continuous law",
          "example": "uniform [0,2], interval [0,1] gives 1/2"
        },
        {
          "id": "aml2050-prob-continuous-f3",
          "tex": "E[X]=(a+b)/2,\\quad \\operatorname{Var}(X)=(b-a)^2/12",
          "variables": "a,b uniform endpoints",
          "units": "X units, X² units",
          "conditions": "b>a",
          "example": "[0,2] mean 1, variance 1/3"
        },
        {
          "id": "aml2050-prob-continuous-f4",
          "tex": "E[X]=1/\\lambda,\\quad \\operatorname{Var}(X)=1/\\lambda^2",
          "variables": "λ exponential rate",
          "units": "time,time² if λ inverse time",
          "conditions": "λ>0",
          "example": "λ=.01/h mean 100h"
        },
        {
          "id": "aml2050-prob-continuous-f5",
          "tex": "Z=(X-\\mu)/\\sigma",
          "variables": "μ mean, σ standard deviation",
          "units": "dimensionless",
          "conditions": "normal X,σ>0",
          "example": "X=14,μ=10,σ=2 gives Z=2"
        }
      ],
      "shortNotes": "Density is probability per unit x; interval probability is area. CDF is its integral. Uniform mean midpoint and variance width²/12. Exponential survival e^(−λt), mean 1/λ; normal standardize by σ. Transform via CDF or inverse Jacobian with all branches."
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
