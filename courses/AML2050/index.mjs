// AML2050 original learning content; stable chapter and component identities.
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
          "value": "Prerequisites and objectives: differentiation, antiderivatives, chain rule, logarithms and intervals. Learn to classify ODEs, construct initial-value problems, separate variables without losing equilibrium solutions, and determine maximal solution intervals.",
          "type": "Learning objectives"
        },
        {
          "kind": "text",
          "value": "An ordinary differential equation constrains an unknown function of one independent variable and its derivatives. Its order is the highest derivative present. Linearity requires the unknown function and its derivatives to occur only to the first power, with coefficients depending only on the independent variable. Degree is defined when the equation is polynomial in derivatives.",
          "type": "Definition"
        },
        {
          "kind": "math",
          "value": "a_n(x)y^{(n)}+\\cdots+a_1(x)y'+a_0(x)y=r(x)"
        },
        {
          "kind": "text",
          "value": "Separation theorem: suppose f and g are continuous and g is nonzero on an interval J containing the initial value \\(y_0\\). Choose antiderivatives F of f and G of \\(1/g\\) on the relevant intervals. The chain rule gives the following identity along any differentiable solution staying in J.",
          "type": "Theorem"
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
          "value": "Conversely, differentiating this implicit relation gives the original equation. Since \\(G'\\) is continuous and nonzero, G is strictly monotone on J and locally invertible. This establishes a local solution and uniqueness within J. At a zero of g, division is invalid: test constant solutions separately. Continuity alone does not guarantee uniqueness at such a zero.",
          "type": "Proof"
        },
        {
          "kind": "text",
          "value": "Worked example: solve \\(y'=xy^2\\) with \\(y(0)=1\\). Near the initial point y is nonzero. Integrate \\(y^{-2}\\,dy=x\\,dx\\), then apply the initial condition.",
          "type": "Worked example"
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}-\\frac1y&=\\frac{x^2}{2}+C\\\\-1&=C\\\\y&=\\frac{2}{2-x^2}\\end{aligned}"
        },
        {
          "kind": "text",
          "value": "The maximal interval containing zero is \\((-\\sqrt2,\\sqrt2)\\). Differentiation gives \\(\\frac{4x}{(2-x^2)^2}\\), equal to \\(xy^2\\). The poles are finite-time singularities; the formula on a disconnected interval is not an extension of this initial-value solution.",
          "type": "Important observation"
        },
        {
          "kind": "text",
          "value": "Engineering application: a lumped body with uniform temperature T in a constant ambient temperature \\(T_a\\) obeys Newton cooling under a constant positive rate k. The excess temperature decays exponentially; k has units of inverse time. The lumped assumption is not appropriate for large internal temperature gradients.",
          "type": "Engineering application"
        },
        {
          "kind": "math",
          "value": "T'=-k(T-T_a),\\qquad T(t)=T_a+(T_0-T_a)e^{-kt}"
        },
        {
          "kind": "text",
          "value": "Derivation: set \\(z=T-T_a\\). If \\(z_0\\ne0\\), integrate \\(\\frac{z'}{z}=-k\\) to obtain \\(\\ln|z|-\\ln|z_0|=-kt\\). The sign remains that of z0, giving \\(z=z_0e^{-kt}\\). If \\(z_0=0\\), the equilibrium solution is constant. As k tends to zero the temperature remains at \\(T_0\\).",
          "type": "Derivation"
        },
        {
          "kind": "text",
          "value": "Exam trap: dividing by y in \\(y'=y\\) removes the zero solution. A second trap is assuming all implicit solutions are globally single-valued. Always state the domain and verify the initial condition.",
          "type": "Common mistake"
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
          "value": "Connection: separation uses a special product structure. The next chapter develops exactness and integrating factors for equations that do not have this structure. Reading map: Kreyszig 9e §§1.1, 1.3 as identified in the uploaded course plan; original explanatory material, not a transcription.",
          "type": "Reference"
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
          "value": "For \\(M\\,dx+N\\,dy=0\\), seek F with \\(F_x=M,\\quad F_y=N\\). Equality \\(M_y=N_x\\) guarantees exactness on simply connected domains with continuous derivatives. For \\(y'+py=q\\) multiply by μ so the left side is \\((\\mu y)'\\). Bernoulli substitution \\(z=y^{1-n}\\) gives a linear equation on suitable nonzero branches.",
          "type": "Concept"
        },
        {
          "kind": "math",
          "value": "y=\\mu^{-1}(C+\\int\\mu q\\,dx),\\quad\\mu=e^{\\int p\\,dx}"
        },
        {
          "kind": "text",
          "value": "Example: \\(y'+2y=4\\) gives \\(y=2+Ce^{-2x}\\).",
          "type": "Worked example"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Is 2xy dx+x²dy exact?\",\"answer\":\"Yes, potential x²y.\"}"
        },
        {
          "kind": "text",
          "value": "Objectives and prerequisites. Use the product rule and partial differentiation to identify exact equations, construct integrating factors, and reduce Bernoulli equations to linear form. An exact differential is the change of a scalar potential; a linear integrating factor makes the left side a product derivative.",
          "type": "Learning objectives"
        },
        {
          "kind": "text",
          "value": "Exactness theorem. Let M,N have continuous first partial derivatives on an open rectangle. The form \\(M\\,dx+N\\,dy\\) equals \\(d\\Phi\\) precisely when \\(M_y=N_x\\). Necessity follows from equality of mixed partials. For sufficiency construct a potential by integrating along two coordinate segments:",
          "type": "Theorem"
        },
        {
          "kind": "math",
          "value": "\\Phi(x,y)=\\int_{x_0}^{x}M(s,y_0)\\,ds+\\int_{y_0}^{y}N(x,t)\\,dt"
        },
        {
          "kind": "text",
          "value": "Differentiate with respect to y to obtain \\(N(x,y)\\). Differentiate with respect to x: the result is \\(M(x,y_0)+\\int_{y_0}^{y}N_x(x,t)\\,dt=M(x,y_0)+\\int_{y_0}^{y}M_y(x,t)\\,dt=M(x,y)\\). Hence Φ is a potential, and along a solution Φ is constant. A rectangle assumption matters: a closed form on a punctured plane may lack a global potential.",
          "type": "Proof"
        },
        {
          "kind": "text",
          "value": "Example. \\((2xy+3)\\,dx+(x^2+4y)\\,dy=0\\). Both cross derivatives equal 2x. Integrating M in x gives \\(\\Phi=x^2y+3x+h(y)\\); matching \\(\\Phi_y\\) gives \\(h'=4y\\), so \\(\\Phi=x^2y+3x+2y^2\\). For the initial point (1,2), \\(\\Phi=13\\). A local graph y(x) exists there because \\(\\Phi_y=9\\) is nonzero.",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "Integrating factors. If μ depends only on x, exactness of \\(\\mu M\\,dx+\\mu N\\,dy\\) requires \\(\\mu M_y=\\mu' N+\\mu N_x\\). Divide by \\(\\mu N\\) only where it is nonzero. If the ratio below depends only on x, the expression provides a nonvanishing integrating factor. The y-only case follows similarly.",
          "type": "Derivation"
        },
        {
          "kind": "math",
          "value": "\\mu(x)=\\exp\\int\\frac{M_y-N_x}{N}\\,dx,\\qquad\\mu(y)=\\exp\\int\\frac{N_x-M_y}{M}\\,dy"
        },
        {
          "kind": "text",
          "value": "Linear equation theorem. For continuous P,Q on interval I, the initial-value problem \\(y'+Py=Q\\) has exactly one solution on I. Multiplying by \\(\\mu=\\exp\\!\\left(\\int P\\,dx\\right)\\) gives \\((\\mu y)'=\\mu Q\\), because \\(\\mu'=P\\mu\\). Integrate from \\(x_0\\) to \\(x\\); this constructs a solution. Any difference of two solutions obeys \\((\\mu w)'=0\\) and \\(w(x_0)=0\\), proving uniqueness.",
          "type": "Theorem"
        },
        {
          "kind": "math",
          "value": "y(x)=\\frac{\\mu(x_0)y_0+\\int_{x_0}^x\\mu(s)Q(s)\\,ds}{\\mu(x)}"
        },
        {
          "kind": "text",
          "value": "Worked example. On \\(x>0\\) solve \\(xy'+2y=x^3\\), \\(y(1)=2\\). Divide by x; \\(\\mu=x^2\\). Then \\((x^2y)'=x^4\\). Integrate: \\(x^2y=x^5/5+C\\). Initial data give \\(C=9/5\\). Therefore \\(y=\\frac{x^3}{5}+\\frac{9}{5x^2}\\). \\(x=0\\) is a singular point of the normalized equation.",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "Bernoulli reduction. For \\(y'+Py=Qy^n\\) and \\(n\\ne0,1\\), on a positive branch put \\(v=y^{1-n}\\). Multiplying the original equation by \\((1-n)y^{-n}\\) gives a linear ODE for v. Check zero and negative branches separately where real powers permit.",
          "type": "Derivation"
        },
        {
          "kind": "math",
          "value": "v'+(1-n)Pv=(1-n)Q"
        },
        {
          "kind": "text",
          "value": "Example. \\(y'+y=y^2\\), \\(y(0)=\\frac12\\). With \\(v=1/y\\), \\(v'-v=-1\\). Thus \\(v=1+Ce^x\\) and \\(C=1\\), yielding \\(y=\\frac1{1+e^x}\\). The equilibrium solutions 0 and 1 should also be recognized.",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "Engineering interpretation. In an RC circuit with constant resistance R and capacitance C, charge obeys \\(Rq'+q/C=V(t)\\). The homogeneous transient decays at rate \\(\\frac1{RC}\\), while the integral term accumulates the effect of the applied voltage. R C has dimensions of time.",
          "type": "Engineering application"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Prove that exactness is not sufficient for a global potential on every open connected domain.\",\"answer\":\"On the punctured plane take M=−y/(x²+y²), N=x/(x²+y²). Direct differentiation gives M_y=N_x, yet integrating along the unit circle gives 2π. A global potential would have zero integral on any closed curve by the chain rule, a contradiction.\",\"displayQuestion\":\"Prove that equality of the cross partial derivatives is not sufficient for a global potential on every open connected domain.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Solve y'+2y=3e^(−2x), y(0)=4.\",\"answer\":\"μ=e^(2x). Then (μy)'=3, so μy=3x+4 and y=(3x+4)e^(−2x).\"}"
        },
        {
          "kind": "text",
          "value": "Exam method: normalize first, test separability, exactness, linearity and Bernoulli structure. Do not use an integrating-factor ratio across its singularities without checking the original equation. Next: higher-order linear equations use the same linearity principle but need multiple initial conditions.",
          "type": "Exam tip"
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
          "value": "Substitute \\(e^{rx}\\) into a constant coefficient equation to find characteristic roots. Repeated roots of multiplicity m yield \\(x^je^{rx}\\) for \\(j=0,\\ldots,m-1\\). Complex roots yield sine/cosine pairs. Add a particular solution for forcing; use undetermined coefficients or variation of parameters.",
          "type": "Concept"
        },
        {
          "kind": "math",
          "value": "y_p=-y_1\\int y_2g/W\\,dx+y_2\\int y_1g/W\\,dx"
        },
        {
          "kind": "text",
          "value": "Example: \\(y''-y=0\\) gives \\(Ae^x+Be^{-x}\\).",
          "type": "Worked example"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Solve y''+4y=0.\",\"answer\":\"A cos(2x)+B sin(2x).\"}"
        },
        {
          "kind": "text",
          "value": "Prerequisites: first-order linear ODEs, complex numbers, determinants. Objectives: construct fundamental solutions, apply initial conditions, and find forced responses. Linearity is the reason the complementary solution can be added to any particular solution.",
          "type": "Learning objectives"
        },
        {
          "kind": "math",
          "value": "L[y]=a_n y^{(n)}+\\cdots+a_0y,\\qquad L[e^{rx}]=P(r)e^{rx}"
        },
        {
          "kind": "text",
          "value": "Characteristic polynomial proof. Repeated differentiation of \\(e^{rx}\\) multiplies it by r each time, so \\(P(r)=0\\) is sufficient for an exponential solution. For a root r of multiplicity m, differentiate the identity \\(\\mathcal L[e^{rx}]=P(r)e^{rx}\\) with respect to r up to order m−1. All terms on the right vanish at r, giving \\(x^je^{rx}\\), \\(j=0,\\ldots,m-1\\). Conjugate complex roots produce real sine and cosine combinations. These exponential-polynomial functions are linearly independent (for example, by applying the factors \\(D-r\\) to isolate each root family); the n-dimensional solution space follows from existence and uniqueness for normalized continuous linear ODEs with n initial conditions.",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "r=\\alpha\\pm i\\beta\\quad\\Rightarrow\\quad e^{\\alpha x}(C_1\\cos\\beta x+C_2\\sin\\beta x)"
        },
        {
          "kind": "text",
          "value": "Example. \\(y''-4y'+4y=0\\), \\(y(0)=1,\\ y'(0)=3\\). \\(P(r)=(r-2)^2\\), so \\(y=(C_1+C_2x)e^{2x}\\). At zero \\(C_1=1\\) and \\(2C_1+C_2=3\\), hence \\(y=(1+x)e^{2x}\\).",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "Nonhomogeneous equation. If \\(L[y_p]=f\\) and \\(L[y_h]=0\\), linearity gives \\(L[y_p+y_h]=f\\). Conversely, subtract \\(y_p\\) from any solution to obtain a homogeneous solution. For polynomial/exponential/trigonometric forcing, try a matching finite-dimensional family. If the trial overlaps a root of multiplicity m, multiply by \\(x^m\\).",
          "type": "Theorem"
        },
        {
          "kind": "text",
          "value": "Resonant example. \\(y''+y=\\cos x\\). The naive cosine trial is homogeneous. Try \\(y_p=Ax\\sin x\\). Its first derivative is \\(A(\\sin x+x\\cos x)\\), second \\(A(2\\cos x-x\\sin x)\\). Therefore \\(L[y_p]=2A\\cos x\\), giving \\(A=\\frac12\\).",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "Variation of parameters. Normalize \\(y''+py'+qy=g\\). Let \\(y_1,y_2\\) be independent homogeneous solutions. Set \\(y=u_1y_1+u_2y_2\\) and impose \\(u_1'y_1+u_2'y_2=0\\). Substituting into the ODE yields \\(u_1'y_1'+u_2'y_2'=g\\). Solve this two-by-two system by Cramer's rule.",
          "type": "Derivation"
        },
        {
          "kind": "math",
          "value": "W=y_1y_2'-y_1'y_2,\\qquad u_1'=-\\frac{y_2g}{W},\\quad u_2'=\\frac{y_1g}{W}"
        },
        {
          "kind": "text",
          "value": "Abel identity. Differentiate W: \\(W'=y_1y_2''-y_1''y_2\\). Substitute the homogeneous equation, cancel q terms, and obtain \\(W'=-pW\\). Hence \\(W(x)=W(x_0)e^{-\\int_{x_0}^x p(s)\\,ds}\\); if W is nonzero at one point it is nonzero throughout the interval.",
          "type": "Theorem"
        },
        {
          "kind": "text",
          "value": "Worked example. \\(y''+y=\\sec x\\) on \\((-\\pi/2,\\pi/2)\\). Take \\(y_1=\\cos x,\\ y_2=\\sin x,\\ W=1\\). Then \\(u_1'=-\\tan x\\) and \\(u_2'=1\\), giving \\(u_1=\\ln(\\cos x),\\ u_2=x\\). A particular solution is \\(\\cos x\\ln(\\cos x)+x\\sin x\\). The homogeneous constants absorb integration constants.",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "Mechanical model (supporting application). A mass m>0, damping c≥0 and spring stiffness k>0 satisfy Newton's law \\(mx''+cx'+kx=F(t)\\). With no forcing the roots are \\(\\frac{-c\\pm\\sqrt{c^2-4mk}}{2m}\\). Negative real parts imply decaying motion for c>0; the discriminant distinguishes underdamping, critical damping and overdamping. Energy \\(E=\\frac12m(x')^2+\\frac12kx^2\\) obeys \\(E'=-c(x')^2\\) when F=0.",
          "type": "Engineering application"
        },
        {
          "kind": "math",
          "value": "E' = x'(mx''+kx)=-c(x')^2"
        },
        {
          "kind": "text",
          "value": "Higher-order example. \\(y'''-y'=0\\) gives roots −1,0,1; \\(y=C_1+C_2e^x+C_3e^{-x}\\). Initial data \\(y(0)=0,\\ y'(0)=2,\\ y''(0)=0\\) imply \\(C_1=0,\\ C_2=1,\\ C_3=-1\\). Thus \\(y=2\\sinh x\\).",
          "type": "Worked example"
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
          "value": "Exam checks: normalize before variation of parameters; use all initial conditions; multiply resonant trial by the correct power; do not assume real roots. Oscillation and forcing are illustrative applications unless specifically prescribed.",
          "type": "Exam tip"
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
          "value": "Events are subsets of a sample space. Probability is normalized, nonnegative and countably additive on disjoint events. Partition the union into disjoint pieces to derive inclusion-exclusion. Count unordered selections by dividing ordered selections by factorial.",
          "type": "Concept"
        },
        {
          "kind": "math",
          "value": "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)"
        },
        {
          "kind": "text",
          "value": "Example: Probabilities .4,.5 and intersection .2 give union .7.",
          "type": "Worked example"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Unordered pairs from six objects?\",\"answer\":\"15.\"}"
        },
        {
          "kind": "text",
          "value": "Prerequisites and objectives: elementary set algebra, finite sums and factorials. Construct a sample space before assigning probabilities; distinguish order, replacement and indistinguishable objects. Probability is a measure of events, not necessarily a ratio of counts.",
          "type": "Learning objectives"
        },
        {
          "kind": "text",
          "value": "Counting principle: if each of m first choices permits exactly n second choices, the ordered pairs form m disjoint sets of size n, hence mn possibilities. Repeating proves the product rule. Selecting r distinct objects in order gives \\(n(n-1)\\cdots(n-r+1)\\). Forgetting order partitions the ordered selections into classes of size r!, proving the combination formula.",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "{}^nP_r=\\frac{n!}{(n-r)!},\\qquad {n\\choose r}=\\frac{n!}{r!(n-r)!}"
        },
        {
          "kind": "text",
          "value": "Multinomial coefficient: arrange n distinct labels in n! ways, then identify arrangements differing only by permutations of n_i indistinguishable labels within type i. Each equivalence class has size \\(\\prod_i n_i!\\), so the number of distinct arrangements is \\(\\frac{n!}{\\prod_i n_i!}\\). For example, a sequence of 8 tests containing 3 passes of type A, 2 of type B and 3 of type C has 560 arrangements.",
          "type": "Derivation"
        },
        {
          "kind": "text",
          "value": "Probability space: Ω is the set of outcomes, events belong to a sigma algebra closed under complements and countable unions, and P is nonnegative, normalized at Ω and countably additive on disjoint events. In a finite uniform space each elementary outcome has mass 1/|Ω|, so only in this case may we use favourable count divided by total count.",
          "type": "Definition"
        },
        {
          "kind": "math",
          "value": "P(\\Omega)=1,\\qquad P\\left(\\bigcup_{i=1}^{\\infty} A_i\\right)=\\sum_{i=1}^{\\infty}P(A_i)\\quad(A_i\\cap A_j=\\varnothing,\\ i\\ne j)"
        },
        {
          "kind": "text",
          "value": "Consequences with proofs: Ω is the disjoint union of A and its complement, giving \\(P(A^c)=1-P(A)\\). If \\(A\\subseteq B\\), decompose \\(B=A\\cup(B\\setminus A)\\) to obtain monotonicity. For arbitrary A,B partition their union into \\(A\\setminus B,\\ A\\cap B\\) and \\(B\\setminus A\\); adding the two probabilities counts the intersection twice.",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)"
        },
        {
          "kind": "text",
          "value": "For three events, add individual masses, subtract pairwise intersections and add the triple intersection: an outcome belonging to k events is counted \\(k-\\binom{k}{2}+\\binom{k}{3}=1\\) for k=1,2,3. Dropping intersection corrections yields the union bound. This is useful in engineering reliability without an independence assumption.",
          "type": "Proof"
        },
        {
          "kind": "text",
          "value": "Worked example. A lot contains 12 components, 4 defective and 8 sound. A uniform sample of 3 without replacement contains exactly one defective with probability \\(\\frac{\\binom41\\binom82}{\\binom{12}3}=\\frac{112}{220}=\\frac{28}{55}\\). The event of at least one defect has probability \\(1-\\frac{\\binom83}{\\binom{12}3}=\\frac{41}{55}\\). Do not multiply marginal probabilities as if the draws were independent.",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "Example with unequal outcomes. Two fair dice yield 36 ordered pairs, not 11 equally likely sums. Sum 7 occurs in six ordered pairs and sum 2 in one. Replacing Ω with a coarser set requires carrying the induced masses, not declaring them uniform.",
          "type": "Counterexample"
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
          "value": "Exam checks: state whether outcomes are equally likely, distinguish ordered selections from subsets, use complements for at-least-one events and never assume disjoint means independent. Next: conditional probability changes the reference population.",
          "type": "Exam tip"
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
          "value": "Conditioning restricts the sample space and renormalizes probability. Sum intersections over a partition to obtain total probability; divide to obtain Bayes' rule. Independence means the intersection probability equals the product.",
          "type": "Concept"
        },
        {
          "kind": "math",
          "value": "P(A_i\\mid B)=\\frac{P(B\\mid A_i)P(A_i)}{\\sum_jP(B\\mid A_j)P(A_j)}"
        },
        {
          "kind": "text",
          "value": "Example: Two equally likely boxes have red fractions .2,.8; observing red gives posterior .8 for second.",
          "type": "Worked example"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Can disjoint positive-probability events be independent?\",\"answer\":\"No.\"}"
        },
        {
          "kind": "text",
          "value": "Objectives: update probabilities using information, derive total probability and Bayes' theorem, and distinguish independence from mutual exclusion. Conditional probability rescales the mass on the event being observed.",
          "type": "Learning objectives"
        },
        {
          "kind": "math",
          "value": "P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)},\\qquad P(B)>0"
        },
        {
          "kind": "text",
          "value": "For fixed B of positive probability, this defines a probability measure: nonnegative, Ω has mass one, and disjoint events A_i yield disjoint intersections A_i∩B; countable additivity of P then gives additivity after dividing by P(B). The multiplication rule follows by rearrangement. Repeated application gives the chain rule, provided conditioning events have positive mass.",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "P(A_1\\cap\\cdots\\cap A_n)=P(A_1)\\prod_{k=2}^{n}P(A_k\\mid A_1\\cap\\cdots\\cap A_{k-1})"
        },
        {
          "kind": "text",
          "value": "Total probability theorem: if B_i form a finite or countable partition of Ω with positive probabilities, A is the disjoint union of A∩B_i. Add the masses and apply the multiplication rule. Bayes' formula follows by dividing the joint mass P(A∩B_j) by P(A).",
          "type": "Theorem"
        },
        {
          "kind": "math",
          "value": "P(A)=\\sum_i P(A\\mid B_i)P(B_i),\\qquad P(B_j\\mid A)=\\frac{P(A\\mid B_j)P(B_j)}{\\sum_i P(A\\mid B_i)P(B_i)}"
        },
        {
          "kind": "text",
          "value": "Engineering example: production lines L1 and L2 supply 70% and 30% of parts, with defect rates 1% and 4%. The total defect probability is 0.7×0.01+0.3×0.04=0.019. A defective part came from L2 with conditional probability 0.012/0.019=12/19. This exceeds its prior 0.3 because defect evidence favours L2.",
          "type": "Engineering application"
        },
        {
          "kind": "text",
          "value": "Independence is the factorization \\(P(A\\cap B)=P(A)P(B)\\), valid even when one event has zero probability. When \\(P(B)>0\\) this is equivalent to \\(P(A\\mid B)=P(A)\\). If A and B are independent, A and Bᶜ are independent: subtract \\(P(A\\cap B)\\) from P(A) to get P(A)(1−P(B)). Complementing both gives the remaining case.",
          "type": "Definition"
        },
        {
          "kind": "text",
          "value": "Mutual independence of n events requires factorization for every nonempty subcollection, not just pairs. Counterexample: toss two fair coins. A is first heads, B second heads, C equal faces. Each event has mass 1/2 and each pair intersection mass 1/4. The triple intersection is HH with mass 1/4, not 1/8, so pairwise independence is weaker.",
          "type": "Definition"
        },
        {
          "kind": "text",
          "value": "Conditional independence is dependence relative to information. Two independent fair coin results become dependent given that they are equal: if first is heads, second must be heads. Conversely a common hidden cause can induce marginal dependence even if observations are independent conditional on that cause.",
          "type": "Counterexample"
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
          "value": "Exam strategy: draw a partition tree, multiply along branches, add disjoint branches and normalize only after identifying the conditioning event. Avoid confusing \\(P(A\\mid B)\\) with \\(P(B\\mid A)\\). Next: assign numerical values to outcomes via random variables.",
          "type": "Exam tip"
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
          "value": "A PMF assigns masses summing to one. A CDF accumulates mass at or below x. Expectation is a weighted sum. Expanding squared deviation yields the variance identity. Bernoulli counts one trial, binomial counts independent equal-probability trials, Poisson models counts.",
          "type": "Concept"
        },
        {
          "kind": "math",
          "value": "\\operatorname{Var}(X)=E[X^2]-E[X]^2"
        },
        {
          "kind": "text",
          "value": "Example: Fair Bernoulli has variance 1/4.",
          "type": "Worked example"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Mean of Binomial(10,.3)?\",\"answer\":\"3.\"}"
        },
        {
          "kind": "text",
          "value": "Prerequisites: probability axioms, sums, binomial theorem. A random variable is a measurable real-valued function on Ω. Its distribution records induced probabilities, so distinct outcomes with the same numerical value contribute to the same mass. A discrete variable has countable support.",
          "type": "Definition"
        },
        {
          "kind": "math",
          "value": "p_X(x)=P(X=x),\\quad p_X(x)\\ge0,\\quad \\sum_xp_X(x)=1,\\qquad F_X(t)=\\sum_{x\\le t}p_X(x)"
        },
        {
          "kind": "text",
          "value": "The CDF is nondecreasing, right continuous, tends to zero at −∞ and one at +∞. For a discrete law, its jump at x equals p_X(x), since F(x)−F(x−)=P(X=x). For any a<b, P(a<X≤b)=F(b)−F(a).",
          "type": "Important observation"
        },
        {
          "kind": "text",
          "value": "Expectation is a weighted sum of values, not the most likely value. For an integrable variable, ∑|x|p(x)<∞; then regrouping terms is legitimate. The law of the unconscious statistician follows by collecting outcomes having the same g(x). Linearity follows from linearity of summation over the joint distribution, with no independence needed.",
          "type": "Definition"
        },
        {
          "kind": "math",
          "value": "E[g(X)]=\\sum_x g(x)p_X(x),\\qquad E[aX+bY]=aE[X]+bE[Y]"
        },
        {
          "kind": "text",
          "value": "Variance is the mean squared deviation about μ. Expanding \\((X-\\mu)^2\\) yields \\(E[X^2]-2\\mu E[X]+\\mu^2\\)=E[X²]−μ². This also proves Var(aX+b)=a²Var(X). Variance is zero exactly when X equals its mean almost surely. Units are squared units of X.",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "\\operatorname{Var}(X)=E[X^2]-E[X]^2"
        },
        {
          "kind": "text",
          "value": "Bernoulli law: I=1 on success and zero otherwise. \\(E[I]=p\\) and \\(I^2=I\\), hence \\(\\operatorname{Var}(I)=p(1-p)\\). Binomial law counts successes among n independent Bernoulli trials with common p. Each pattern with k successes has probability p^k(1−p)^(n−k); multiply by the number of patterns. Its mean np follows by summing indicators, and its variance \\(np(1-p)\\) follows because independent indicators have zero covariance.",
          "type": "Derivation"
        },
        {
          "kind": "math",
          "value": "P(X=k)={n\\choose k}p^k(1-p)^{n-k},\\quad k=0,\\ldots,n"
        },
        {
          "kind": "text",
          "value": "Poisson law models nonnegative counts with rate parameter \\(\\lambda>0\\). Normalization follows from the exponential power series. Shifting the index in ∑k \\(e^{-\\lambda}\\)λ^k/k! gives \\(E[X]=\\lambda\\); shifting twice gives E[X(X−1)]=λ². Thus E[X²]=λ²+λ and variance λ. It is the fixed-λ limit of Binomial(n,λ/n): for fixed k, the falling factorial divided by n^k tends to one, and (1−λ/n)^n tends to \\(e^{-\\lambda}\\).",
          "type": "Derivation"
        },
        {
          "kind": "math",
          "value": "P(X=k)=e^{-\\lambda}\\frac{\\lambda^k}{k!},\\quad k=0,1,\\ldots"
        },
        {
          "kind": "text",
          "value": "Worked example. A machine has four independent inspection stages with failure probability 0.1 per stage. The probability of at least two failures is 1−0.9⁴−4(0.1)(0.9³)=0.0523. Mean failures 0.4, variance 0.36. A binomial model requires independent stages and identical failure probabilities.",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "Supporting extensions, only if prescribed: geometric law on 1,2,… gives waiting time until first success, p(1−p)^(k−1). Hypergeometric law samples without replacement, with P(X=k)=C(K,k)C(N−K,n−k)/C(N,n). Unlike binomial trials, draws without replacement are generally dependent.",
          "type": "Supplementary topic"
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
          "value": "Exam checks: normalize masses, do not confuse CDF with PMF, remember linearity needs no independence but variance additivity needs zero covariance. Next: replace sums by integrals for continuous laws.",
          "type": "Exam tip"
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
          "value": "Density integrates to one; probability is area, not height. CDF integrates density from minus infinity. Uniform density is constant on a bounded interval, normal density symmetric, exponential waiting time has constant hazard. Joint distributions require instructor confirmation.",
          "type": "Concept"
        },
        {
          "kind": "math",
          "value": "P(a<X<b)=\\int_a^b f_X(x)\\,dx"
        },
        {
          "kind": "text",
          "value": "Example: Uniform(0,4): P(1<X<3)=1/2.",
          "type": "Worked example"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Can density exceed one?\",\"answer\":\"Yes.\"}"
        },
        {
          "kind": "text",
          "value": "Objectives: distinguish density from probability, derive CDF and moments, use uniform/exponential/normal models. A continuous distribution with density f assigns probability to intervals by integrating f. The probability of an individual value is zero even when its density is positive.",
          "type": "Learning objectives"
        },
        {
          "kind": "math",
          "value": "f_X(x)\\ge0,\\quad\\int_{-\\infty}^{\\infty}f_X(x)\\,dx=1,\\quad F_X(t)=\\int_{-\\infty}^{t}f_X(x)\\,dx"
        },
        {
          "kind": "text",
          "value": "Fundamental theorem of calculus gives \\(F'=f\\) at points where f is continuous (almost everywhere for integrable densities). Density has inverse units of X and may exceed one. The area, not the height, is a probability. CDFs also describe distributions that have no density, so continuity of F alone is not a sufficient density assumption.",
          "type": "Theorem"
        },
        {
          "kind": "math",
          "value": "E[g(X)]=\\int_{-\\infty}^{\\infty}g(x)f_X(x)\\,dx,\\quad \\operatorname{Var}(X)=E[X^2]-E[X]^2"
        },
        {
          "kind": "text",
          "value": "Uniform law on [a,b], b>a: constant density \\(\\frac1{b-a}\\) by normalization. Integrating x gives \\(\\frac{a+b}{2}\\); integrating x² gives (a²+ab+b²)/3; subtract mean squared to obtain \\(\\frac{(b-a)^2}{12}\\). Example: measurement error uniform on [−0.2,0.2] mm has mean zero and standard deviation 0.4/√12 mm.",
          "type": "Derivation"
        },
        {
          "kind": "text",
          "value": "Exponential law with rate λ>0: density \\(\\lambda e^{-\\lambda x}\\) on x≥0. Integrate to obtain survival \\(e^{-\\lambda x}\\). Integration by parts yields E[X]=\\(\\lambda^{-1}\\) and E[X²]=2/λ², hence Var=\\(\\lambda^{-2}\\). Memorylessness follows by dividing survival at s+t by survival at s. This is a constant hazard model, not appropriate for every ageing component.",
          "type": "Derivation"
        },
        {
          "kind": "math",
          "value": "P(X>s+t\\mid X>s)=e^{-\\lambda t}=P(X>t),\\quad s,t\\ge0"
        },
        {
          "kind": "text",
          "value": "Normal law with mean μ and standard deviation \\(\\sigma>0\\) has bell-shaped density. Normalize by substitution z=(x−μ)/σ. To verify the standard Gaussian integral, square I=∫e^(−z²/2)dz, use Tonelli to write a plane integral, and change to polar coordinates: I²=2π∫₀∞r e^(−r²/2)dr=2π. Oddness gives E[Z]=0; integrating z²e^(−z²/2) by parts gives E[Z²]=1.",
          "type": "Derivation"
        },
        {
          "kind": "math",
          "value": "f_X(x)=\\frac{1}{\\sigma\\sqrt{2\\pi}}\\exp\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right),\\qquad P(X\\le x)=\\Phi((x-\\mu)/\\sigma)"
        },
        {
          "kind": "text",
          "value": "Worked example. Let \\(f(x)=cx(2-x)\\) on [0,2], zero otherwise. Integrate x(2−x) to get 4/3, so c=3/4. For 0≤t≤2, F(t)=3t²/4−t³/4. Symmetry about 1 gives mean 1; integrate x²f(x) to get 6/5, so variance 1/5. Check F(0)=0,F(2)=1.",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "Transformation technique (supporting): if Y=g(X) and g is strictly monotone differentiable with nonzero derivative, substitute inverse x=h(y) in the interval probability integral. Reversing limits for decreasing transformations produces the absolute Jacobian. If several inverse branches exist, sum their contributions.",
          "type": "Theorem"
        },
        {
          "kind": "math",
          "value": "f_Y(y)=f_X(h(y))|h'(y)|"
        },
        {
          "kind": "text",
          "value": "Example: X uniform on [−1,1], \\(Y=X^2\\). For 0≤y≤1, \\(P(Y\\le y)=P(-\\sqrt y\\le X\\le\\sqrt y)=\\sqrt y\\), so f_Y(y)=\\(\\frac1{2\\sqrt y}\\) for 0<y<1. The density is unbounded at zero but integrable.",
          "type": "Worked example"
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
          "value": "Exam checks: include support, distinguish rate from scale, standardize normal thresholds and verify normalization before computing moments. Joint continuous distributions are supplementary unless assigned. Next: return to deterministic engineering fields and conservation.",
          "type": "Exam tip"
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
          "value": "Partial derivatives hold other coordinates fixed. Divergence measures outward flux per volume. Accumulation equals negative outward flux plus generation. Apply the divergence theorem on a fixed volume and localize to derive the balance. A lumped model may yield an ODE. Specific laws await lecture confirmation.",
          "type": "Concept"
        },
        {
          "kind": "math",
          "value": "\\partial_t\\rho+\\nabla\\cdot J=s"
        },
        {
          "kind": "text",
          "value": "Example: Zero divergence and zero source imply constant density in time.",
          "type": "Worked example"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Sign of outward flux in accumulation?\",\"answer\":\"Negative.\"}"
        },
        {
          "kind": "text",
          "value": "Prerequisites and goals. Review partial differentiation, the multivariable chain rule, definite integrals, gradient and divergence. Distinguish a field \\(q(x,t)\\) from a lumped quantity \\(Q(t)\\). Derive a differential balance from an integral balance, close it with a constitutive relation and interpret its units. The course plan identifies conservation modelling as core; the particular mass and thermal models below are illustrative, not a claim about the instructor's precise list.",
          "type": "Learning objectives"
        },
        {
          "kind": "text",
          "value": "A scalar field assigns a number to each point, e.g. temperature. A vector field assigns a vector, e.g. velocity or flux. Holding all other variables fixed defines a partial derivative. For a moving point x(t), the chain rule includes both local variation and motion through a spatial gradient.",
          "type": "Definition"
        },
        {
          "kind": "math",
          "value": "\\frac{d}{dt}q(\\mathbf{x}(t),t)=q_t+\\dot{\\mathbf{x}}\\cdot\\nabla q,\\qquad \\nabla\\cdot\\mathbf J=\\sum_{j=1}^d\\frac{\\partial J_j}{\\partial x_j}"
        },
        {
          "kind": "text",
          "value": "Geometric interpretation: the gradient points toward steepest increase (unless zero). The divergence measures net outward flux per unit volume in the infinitesimal limit. A positive divergence can reduce the amount stored locally even when the flux itself is large everywhere. A constant flux has zero divergence.",
          "type": "Geometrical interpretation"
        },
        {
          "kind": "text",
          "value": "One-dimensional derivation. On a fixed interval [a,b], let q be amount per length, J the flow rate directed toward increasing x, and s the source per length per time. Accumulation is influx at a minus outflux at b plus generation in the interval.",
          "type": "Derivation"
        },
        {
          "kind": "math",
          "value": "\\frac{d}{dt}\\int_a^b q(x,t)\\,dx=J(a,t)-J(b,t)+\\int_a^b s(x,t)\\,dx"
        },
        {
          "kind": "text",
          "value": "Assume q_t,J_x,s continuous so differentiation under the integral and the fundamental theorem of calculus apply. Replace \\(J(a)-J(b)\\) by \\(-\\int J_x\\,dx\\). The integral of \\(q_t+J_x-s\\) vanishes on every subinterval. A continuous function with that property must be zero: a strictly positive value would imply a positive integral over a sufficiently small neighborhood, and a negative value gives the opposite contradiction.",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "q_t+J_x=s"
        },
        {
          "kind": "text",
          "value": "Multidimensional version. For a stationary control volume V with piecewise smooth boundary, outward unit normal n, volumetric density q and outward flux vector J, the divergence theorem converts the surface integral to a volume integral. Localizing over arbitrary small volumes proves the PDE for smooth fields. Conversely, integration of the PDE recovers the original balance.",
          "type": "Derivation"
        },
        {
          "kind": "math",
          "value": "\\frac{d}{dt}\\int_V q\\,dV=-\\int_{\\partial V}\\mathbf J\\cdot\\mathbf n\\,dS+\\int_V s\\,dV,\\qquad q_t+\\nabla\\cdot\\mathbf J=s"
        },
        {
          "kind": "text",
          "value": "Conservation versus constitutive law. Conservation specifies bookkeeping but does not necessarily determine J. For material carried by velocity v, \\(J=\\rho v\\). For diffusion of concentration c, Fick's relation is \\(\\mathbf J=-D\\nabla c\\), with D>0. The minus sign means flux is down the concentration gradient. A constitutive relation is a modelling assumption about material behaviour, not a consequence of conservation alone.",
          "type": "Definition"
        },
        {
          "kind": "math",
          "value": "\\rho_t+\\nabla\\cdot(\\rho\\mathbf v)=0,\\qquad c_t=\\nabla\\cdot(D\\nabla c)+s"
        },
        {
          "kind": "text",
          "value": "For constant density ρ>0 the mass equation reduces to \\(\\nabla\\cdot\\mathbf v=0\\). For constant D, diffusion reduces to \\(c_t=D\\Delta c+s\\). If D varies with position, expanding the divergence yields \\(D\\Delta c+\\nabla D\\cdot\\nabla c\\); omitting the second term is an error. Units: c mass/volume, J mass/(area·time), D length²/time, so every term of the PDE has units mass/(volume·time).",
          "type": "Important observation"
        },
        {
          "kind": "text",
          "value": "Worked example: a well-mixed tank of constant volume V receives concentration c_in at flow rate Q and loses mixture at the same rate. Total solute \\(M=Vc\\), so \\(Vc'=Qc_{\\rm in}-Qc\\). Solve by the integrating factor from Chapter 2 to get the response below, for constant c_in and Q>0.",
          "type": "Worked example"
        },
        {
          "kind": "math",
          "value": "c(t)=c_{\\rm in}+(c_0-c_{\\rm in})e^{-Qt/V}"
        },
        {
          "kind": "text",
          "value": "The time scale \\(V/Q\\) has units of time. At t=0 the solution equals c0; as t grows it approaches the inflow concentration. If V=50 L,Q=5 L/min,c0=0,c_in=2 g/L, then c(10)=2(1−e⁻¹) g/L. The well-mixed assumption excludes spatial variation; if it fails, a PDE is more appropriate.",
          "type": "Physical interpretation"
        },
        {
          "kind": "text",
          "value": "Worked example: insulated rod with cross-sectional area A, mass density ρ, specific heat c_p and conductivity k, all positive constants. Heat stored per length is \\(\\rho c_pAT\\), and axial heat rate is \\(-kAT_x\\). With no internal generation, applying the one-dimensional law gives \\(\\rho c_pAT_t-kAT_{xx}=0\\). Cancel A. Thermal diffusivity \\(\\alpha=k/(\\rho c_p)\\) has units m²/s.",
          "type": "Worked example"
        },
        {
          "kind": "math",
          "value": "T_t=\\alpha T_{xx},\\qquad\\alpha=\\frac{k}{\\rho c_p}"
        },
        {
          "kind": "text",
          "value": "Global conservation check. If s=0 and \\(\\mathbf J\\cdot\\mathbf n=0\\) on the entire boundary, the total stored amount is constant. This does not imply that q is constant at each point: diffusion redistributes it. For insulating endpoints \\(T_x=0\\), the mean temperature is conserved.",
          "type": "Important observation"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Prove conservation of the mean of u satisfying u_t=D u_xx on [0,L] with u_x(0,t)=u_x(L,t)=0.\",\"answer\":\"Differentiate ∫₀ᴸu dx and substitute D u_xx. The fundamental theorem gives D[u_x(L,t)−u_x(0,t)]=0. Divide by fixed L.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"A tank has V=20 L, Q=2 L/min, inlet concentration zero, initial concentration 3 g/L. Find its concentration at t=10 min.\",\"answer\":\"The balance gives c'=−(Q/V)c=−0.1c. Integrate to obtain c=3e^(−0.1t). At t=10 it is 3/e g/L.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"If D(x)=1+x², expand c_t=(D c_x)_x.\",\"answer\":\"By the product rule c_t=(1+x²)c_xx+2x c_x. Both terms are required.\"}"
        },
        {
          "kind": "text",
          "value": "Exam checklist: define the control volume and sign convention, state regularity and constitutive assumptions, derive rather than guess the differential equation, check units and supply initial/boundary data. Next: classification and solution behaviour of heat and wave models.",
          "type": "Exam tip"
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
        },
        {
          "id": "aml2050-conservation-f2",
          "tex": "q_t+\\nabla\\cdot\\mathbf J=s",
          "variables": "q density,J flux,s source",
          "units": "q/time",
          "conditions": "smooth fields; fixed control volume",
          "example": "mass continuity J=ρv"
        },
        {
          "id": "aml2050-conservation-f3",
          "tex": "\\mathbf J=-D\\nabla c",
          "variables": "D diffusivity,c concentration",
          "units": "mass/(area·time)",
          "conditions": "Fickian diffusion",
          "example": "D constant gives c_t=DΔc"
        },
        {
          "id": "aml2050-conservation-f4",
          "tex": "c(t)=c_{\\rm in}+(c_0-c_{\\rm in})e^{-Qt/V}",
          "variables": "Q volume flow,V volume",
          "units": "concentration",
          "conditions": "constant volume, well mixed, constant inflow",
          "example": "Q/V=.1 per minute"
        },
        {
          "id": "aml2050-conservation-f5",
          "tex": "\\alpha=k/(\\rho c_p)",
          "variables": "k conductivity,ρ density,c_p specific heat",
          "units": "m²/s",
          "conditions": "constant material properties",
          "example": "heat PDE T_t=αT_xx"
        }
      ],
      "shortNotes": "Accumulation = inflow − outflow + generation. Integral balance localizes to q_t+∇·J=s; smoothness and arbitrary control volumes justify localization. Constitutive laws close the model. For diffusion J=−D∇q; variable D stays inside divergence. Insulated source-free systems conserve total content."
    },
    {
      "id": "aml2050-pde-models",
      "title": "Wave, diffusion and classification",
      "source": "Uploaded textbook-mapped plan (provisional order); Strauss 2e §§1.6,2.1,2.3",
      "blocks": [
        {
          "kind": "text",
          "value": "For A u_xx+2B u_xy+C u_yy classify by \\(B^2-AC\\): positive hyperbolic, zero parabolic, negative elliptic for nonzero principal part. Flux J=−D grad u gives diffusion for constant D. A taut string with small slopes has transverse force proportional to curvature, giving the wave equation.",
          "type": "Concept"
        },
        {
          "kind": "math",
          "value": "u_t=D u_{xx},\\quad u_{tt}=c^2u_{xx}"
        },
        {
          "kind": "text",
          "value": "Example: A diffusion sine mode decays exponentially.",
          "type": "Worked example"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Classify Laplace equation.\",\"answer\":\"Elliptic.\"}"
        },
        {
          "kind": "text",
          "value": "Objectives: identify order, linearity and principal part of a PDE; classify second-order equations in two independent variables; derive wave and diffusion models; explain propagation versus smoothing. A PDE relates partial derivatives of an unknown function of several independent variables. A linear PDE is linear in the unknown and all its derivatives; coefficients may depend on independent variables.",
          "type": "Learning objectives"
        },
        {
          "kind": "math",
          "value": "A u_{xx}+2B u_{xy}+C u_{yy}+\\text{lower-order terms}=f"
        },
        {
          "kind": "text",
          "value": "Classification at a point uses the symmetric principal matrix [[A,B],[B,C]]. Under an invertible coordinate Jacobian its quadratic form transforms by congruence, preserving the numbers of positive, negative and zero eigenvalues. Its determinant is \\(AC-B^2\\). If \\(B^2-AC\\)<0, the two eigenvalues have the same nonzero sign (elliptic); if >0 they have opposite signs (hyperbolic); if =0 and the principal matrix has rank one, parabolic. This convention uses 2B on the mixed derivative; for coefficient B without 2 use \\(B^2-4AC\\).",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "\\Delta_{\\rm type}=B^2-AC"
        },
        {
          "kind": "text",
          "value": "Examples: \\(u_{xx}+u_{yy}=0\\) is elliptic. \\(u_{tt}-c^2u_{xx}=0\\) with c>0 is hyperbolic. \\(u_t-\\alpha u_{xx}=0\\) with α>0 is parabolic because its principal matrix in (x,t) has rank one. The first-order time derivative matters for evolution, but not for second-order classification.",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "Wave model derivation. Let u(x,t) be small transverse displacement of a taut string, linear density μ>0, tension T>0, nearly constant, and small slope. For an interval [a,b], vertical force is approximately \\(Tu_x(b)-Tu_x(a)\\). Its momentum rate is \\(\\int_a^b\\mu u_{tt}\\,dx\\). Localize the balance as in Chapter 8. This linear approximation neglects changes in tension and higher-order slopes.",
          "type": "Derivation"
        },
        {
          "kind": "math",
          "value": "\\mu u_{tt}=T u_{xx},\\qquad c=\\sqrt{T/\\mu}"
        },
        {
          "kind": "text",
          "value": "The speed c has units length/time. A traveling profile \\(F(x-ct)\\) satisfies \\(u_{tt}=c^2F''\\) and \\(u_{xx}=F''\\), so it solves the wave equation for any twice differentiable F. A second profile \\(G(x+ct)\\) travels in the opposite direction. For a general C² solution on the full plane, set \\(\\xi=x-ct,\\ \\eta=x+ct\\). Chain rule gives \\(u_{tt}-c^2u_{xx}=-4c^2u_{\\xi\\eta}\\). Thus \\(u_{\\xi\\eta}=0\\) implies \\(u=F(\\xi)+G(\\eta)\\).",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "u(x,t)=F(x-ct)+G(x+ct)"
        },
        {
          "kind": "text",
          "value": "On the whole line with displacement f and velocity g at t=0, \\(F+G=f\\) and \\(-cF'+cG'=g\\). Differentiate the first and solve for F',G', then integrate. Constants cancel, giving d'Alembert's formula.",
          "type": "Derivation"
        },
        {
          "kind": "math",
          "value": "u(x,t)=\\tfrac12[f(x-ct)+f(x+ct)]+\\frac1{2c}\\int_{x-ct}^{x+ct}g(s)\\,ds"
        },
        {
          "kind": "text",
          "value": "Worked example. If \\(f(x)=e^{-x^2},\\ g=0\\), the initial bump splits into two half-amplitude bumps moving at ±c. The displacement at (x,t) depends only on the initial interval [x−ct,x+ct], exhibiting finite propagation speed.",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "Heat model. Chapter 8 derived \\(u_t=\\alpha u_{xx}\\) from a diffusive flux. A Fourier mode cos(kx) evolves as \\(e^{-\\alpha k^2t}\\cos(kx)\\): substitute the product, obtaining temporal rate \\(-\\alpha k^2\\). Large spatial frequencies decay faster. Unlike the wave model, diffusion is first order in time and dissipates spatial variation.",
          "type": "Physical interpretation"
        },
        {
          "kind": "math",
          "value": "u(x,t)=e^{-\\alpha k^2t}\\cos(kx)"
        },
        {
          "kind": "text",
          "value": "Energy proof for heat. For smooth u on [0,L] with either zero endpoint values or zero endpoint derivatives, differentiate \\(E=\\frac12\\int_0^L u^2\\,dx\\), substitute \\(u_t=\\alpha u_{xx}\\), integrate by parts. Boundary term \\(\\alpha[uu_x]_0^L\\) vanishes, leaving a nonpositive derivative.",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "\\frac{d}{dt}\\frac12\\int_0^L u^2\\,dx=-\\alpha\\int_0^L u_x^2\\,dx\\le0"
        },
        {
          "kind": "text",
          "value": "Wave energy proof. Multiply u_tt=c²u_xx by u_t and integrate. Integrating the spatial derivative by parts gives the boundary flux \\(c^2[u_tu_x]_0^L\\) and cancels the derivative of the strain energy. For fixed zero endpoints u_t=0 there; for free endpoints u_x=0. In either case the total normalized energy stays constant.",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "\\frac{d}{dt}\\frac12\\int_0^L(u_t^2+c^2u_x^2)\\,dx=c^2[u_tu_x]_0^L"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Classify u_xx+4u_xy+3u_yy=0.\",\"answer\":\"A=1,B=2,C=3, hence B²−AC=1>0: hyperbolic.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Solve the whole-line wave equation with f(x)=x²,g(x)=0.\",\"answer\":\"Use d'Alembert: ((x−ct)²+(x+ct)²)/2=x²+c²t². Directly u_tt=2c² and c²u_xx=2c².\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"For a heat mode of wavenumber 2k, compare its decay time with the mode of wavenumber k.\",\"answer\":\"Decay time 1/(αk²); doubling k multiplies decay rate by four and reduces decay time by a factor of four.\"}"
        },
        {
          "kind": "text",
          "value": "Exam checks: do not confuse wave speed c with diffusivity α. Specify whether a formula assumes a whole line or bounded interval. In a bounded domain boundary data affect reflected waves and admissible modes. Next: boundary conditions and harmonic steady states.",
          "type": "Exam tip"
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
        },
        {
          "id": "aml2050-pde-models-f2",
          "tex": "B^2-AC",
          "variables": "A,2B,C principal coefficients",
          "units": "consistent after coordinate scaling",
          "conditions": "nonzero principal part",
          "example": "1,4,3 gives hyperbolic"
        },
        {
          "id": "aml2050-pde-models-f3",
          "tex": "c=\\sqrt{T/\\mu}",
          "variables": "T tension,μ linear density",
          "units": "m/s",
          "conditions": "small-slope string, constant tension",
          "example": "T=100 N,μ=1 kg/m gives 10 m/s"
        },
        {
          "id": "aml2050-pde-models-f4",
          "tex": "u=\\frac{f(x-ct)+f(x+ct)}2+\\frac1{2c}\\int_{x-ct}^{x+ct}g(s)\\,ds",
          "variables": "f displacement,g initial velocity",
          "units": "u units",
          "conditions": "whole line, classical data",
          "example": "f=x²,g=0 gives x²+c²t²"
        },
        {
          "id": "aml2050-pde-models-f5",
          "tex": "E'=-\\alpha\\int_0^L u_x^2dx",
          "variables": "E=half squared L² norm",
          "units": "E/time",
          "conditions": "heat, homogeneous Dirichlet or Neumann",
          "example": "steady constant mode has E'=0"
        }
      ],
      "shortNotes": "Classification uses B²−AC for coefficient 2B; positive hyperbolic, negative elliptic, zero rank-one parabolic. Wave equation has left/right traveling profiles and conserved energy under zero flux. Heat equation attenuates frequencies as e^(−αk²t) and dissipates squared norm."
    },
    {
      "id": "aml2050-pde-boundaries",
      "title": "Boundary conditions and Laplace equation",
      "source": "Uploaded textbook-mapped plan (provisional order); Strauss 2e §§1.4,6.1",
      "blocks": [
        {
          "kind": "text",
          "value": "Initial conditions specify starting state; Dirichlet fixes boundary values and Neumann fixes normal derivatives. Steady source-free constant diffusivity yields Laplace equation. Maximum principle implies uniqueness for Dirichlet data by applying it to the difference of two solutions.",
          "type": "Concept"
        },
        {
          "kind": "math",
          "value": "\\nabla^2u=0"
        },
        {
          "kind": "text",
          "value": "Example: On [0,L], u(0)=0,u(L)=1 gives u=x/L.",
          "type": "Worked example"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Why is pure Neumann data not unique?\",\"answer\":\"An additive constant leaves derivatives unchanged.\"}"
        },
        {
          "kind": "text",
          "value": "Prerequisites and goals. Understand spatial boundaries versus initial time, types of prescribed data and well-posedness. Solve simple harmonic problems and prove uniqueness by energy or maximum principles. An initial condition specifies a state at the starting time; a boundary condition specifies behaviour at the spatial edge.",
          "type": "Learning objectives"
        },
        {
          "kind": "text",
          "value": "Dirichlet prescribes u; Neumann prescribes outward normal derivative \\(\\partial u/\\partial n\\) (a specified physical flux may differ by a material factor and sign); Robin prescribes a linear combination \\(au+b\\partial_nu\\). At the left endpoint of [0,L] the outward normal derivative is \\(-u_x\\), at the right it is \\(+u_x\\). Robin is supplementary unless assigned.",
          "type": "Definition"
        },
        {
          "kind": "math",
          "value": "u=g,\\qquad \\partial_n u=h,\\qquad a u+b\\partial_nu=r"
        },
        {
          "kind": "text",
          "value": "Heat evolution requires one initial temperature field and suitable spatial data; wave evolution requires initial displacement and velocity. A classical solution also needs compatibility where initial and boundary surfaces meet, e.g. \\(f(0)=g_{\\rm left}(0)\\) for prescribed boundary temperature. Well-posedness means existence, uniqueness and continuous dependence on data; specifying many conditions does not automatically ensure any of these.",
          "type": "Important observation"
        },
        {
          "kind": "text",
          "value": "A steady source-free heat field with constant conductivity obeys Laplace's equation. A function u with continuous second derivatives is harmonic if \\(\\Delta u=0\\). With a source the equation becomes Poisson's equation with a sign determined by the model.",
          "type": "Definition"
        },
        {
          "kind": "math",
          "value": "\\Delta u=u_{xx}+u_{yy}=0"
        },
        {
          "kind": "text",
          "value": "Example. \\(u=x^2-y^2\\) is harmonic: second derivatives 2 and −2 sum to zero. \\(u=x^2+y^2\\) is not, since its Laplacian is 4. A harmonic field need not be linear, but a harmonic function of one spatial variable must be affine.",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "One-dimensional steady rod. Solve \\(u''=0\\) on [0,L],\\(u(0)=A,\\ u(L)=B\\). Integrate twice: \\(u=Cx+D\\), then D=A,\\(C=(B-A)/L\\). The profile is linear and its flux is constant; this is the long-time equilibrium for a source-free rod held at those endpoint temperatures.",
          "type": "Worked example"
        },
        {
          "kind": "math",
          "value": "u(x)=A+(B-A)x/L"
        },
        {
          "kind": "text",
          "value": "Green's first identity. Apply the divergence theorem to \\(v\\nabla w\\) and use \\(\\nabla\\cdot(v\\nabla w)=\\nabla v\\cdot\\nabla w+v\\Delta w\\). For sufficiently smooth functions on a bounded domain Ω with smooth enough boundary this yields:",
          "type": "Theorem"
        },
        {
          "kind": "math",
          "value": "\\int_\\Omega(v\\Delta w+\\nabla v\\cdot\\nabla w)\\,dV=\\int_{\\partial\\Omega}v\\partial_nw\\,dS"
        },
        {
          "kind": "text",
          "value": "Uniqueness theorem for the Dirichlet problem. Suppose u1,u2 solve the same Poisson equation and boundary values on a connected bounded domain. Their difference w is harmonic and zero on the boundary. Set v=w in Green's identity. The left side reduces to \\(\\int_\\Omega|\\nabla w|^2\\,dV\\) and the right side vanishes. Thus \\(\\nabla w=0\\) everywhere by continuity, so w is constant on the connected domain, and its zero boundary value gives w=0.",
          "type": "Proof"
        },
        {
          "kind": "text",
          "value": "Neumann problem. The same identity for a difference with ∂_n w=0 gives w constant, but the constant is not fixed by the derivative data. Existence for \\(\\Delta u=f,\\ \\partial_nu=h\\) requires ∫Ω f=∫∂Ω h by the divergence theorem. This is a necessary compatibility condition; with suitable standard regularity it is also sufficient. Fix the mean to remove the additive ambiguity.",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "\\int_\\Omega f\\,dV=\\int_{\\partial\\Omega}h\\,dS"
        },
        {
          "kind": "text",
          "value": "Weak maximum principle for harmonic functions. On a bounded domain with u continuous on closure and C² inside, consider \\(v=u+\\varepsilon|x|^2\\), ε>0. Its Laplacian is \\(2d\\varepsilon>0\\). At an interior maximum its Hessian would be negative semidefinite, implying Laplacian ≤0, contradiction. Hence v attains its maximum on the boundary. Let ε→0 to conclude max u is bounded by max boundary u. Apply the argument to −u for the minimum. This also proves Dirichlet uniqueness.",
          "type": "Proof"
        },
        {
          "kind": "text",
          "value": "Worked example in a disk: boundary data \\(u(R,\\theta)=R^2\\cos2\\theta\\). The polynomial \\(x^2-y^2=r^2\\cos2\\theta\\) is harmonic and matches those values. The uniqueness theorem establishes that it is the solution without needing a general polar-coordinate expansion.",
          "type": "Worked example"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Can u''=1 on [0,1] satisfy u'(0)=u'(1)=0?\",\"answer\":\"No. Integration gives u'(1)−u'(0)=∫₀¹1 dx=1, contradicting the specified difference zero.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Prove uniqueness of the heat equation with identical initial data and homogeneous difference boundary values.\",\"answer\":\"Difference w solves w_t=αw_xx with zero initial and boundary data. Its squared norm energy satisfies E'≤0 and E(0)=0. Since E≥0, E=0 at all times; continuity gives w=0.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Find the steady temperature between endpoints 20 and 80 degrees at distance 3 m.\",\"answer\":\"u''=0; u=20+20x with x in metres. At midpoint x=1.5, u=50 degrees.\"}"
        },
        {
          "kind": "text",
          "value": "Exam checklist: state normal orientation, check compatibility and distinguish uniqueness from existence. A pure Neumann problem needs a reference level to be unique. Next: obtain explicit PDE solutions via spatial eigenfunctions.",
          "type": "Exam tip"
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
        },
        {
          "id": "aml2050-pde-boundaries-f2",
          "tex": "\\Delta u=0",
          "variables": "u scalar harmonic field",
          "units": "u/length²",
          "conditions": "C² field, source-free constant coefficient equilibrium",
          "example": "x²−y²"
        },
        {
          "id": "aml2050-pde-boundaries-f3",
          "tex": "\\int_\\Omega|\\nabla w|^2=\\int_{\\partial\\Omega}w\\partial_n w-\\int_\\Omega w\\Delta w",
          "variables": "w smooth scalar field",
          "units": "depends on dimension",
          "conditions": "Green identity regularity",
          "example": "zero Dirichlet harmonic w implies w=0"
        },
        {
          "id": "aml2050-pde-boundaries-f4",
          "tex": "\\int_\\Omega f=\\int_{\\partial\\Omega}h",
          "variables": "f Laplacian source,h outward derivative",
          "units": "u·length^(d−2)",
          "conditions": "pure Neumann compatibility",
          "example": "u''=1 with both derivatives zero impossible"
        }
      ],
      "shortNotes": "Dirichlet fixes values, Neumann fixes normal derivative, Robin mixes them. Laplace equation describes source-free steady fields. Green identity proves Dirichlet uniqueness and Neumann uniqueness up to constants. Neumann compatibility equates total source and normal flux. Maximum principle bounds harmonic values by boundary extrema."
    },
    {
      "id": "aml2050-separation",
      "title": "Separation of variables",
      "source": "Uploaded textbook-mapped plan (provisional order); Strauss 2e §§4.1–4.2; Kreyszig 9e §12.3",
      "blocks": [
        {
          "kind": "text",
          "value": "Set \\(u=XT\\) in heat equation. Divide to obtain T'/(DT)=X''/X=−λ. Zero endpoint values yield eigenvalues (nπ/L)² and sine modes. Time factors decay exponentially. Superpose modes and project initial data onto the sine basis. Insulated endpoints use cosine modes including the constant mode.",
          "type": "Concept"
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
          "value": "Example: Initial sin(πx/L) gives only n=1.",
          "type": "Worked example"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Which decays faster, n=1 or n=2?\",\"answer\":\"n=2, four times the rate.\"}"
        },
        {
          "kind": "text",
          "value": "Objectives and prerequisites. Use linear homogeneous PDEs, ODE eigenvalue problems, trigonometric orthogonality and initial/boundary data. Separation works because a product makes each side of a rearranged PDE depend on a different variable; superposition builds more general solutions. It is not a claim that every solution is a single product.",
          "type": "Learning objectives"
        },
        {
          "kind": "text",
          "value": "Dirichlet heat problem on 0<x<L: \\(u_t=\\alpha u_{xx}\\), \\(u(0,t)=u(L,t)=0\\), \\(u(x,0)=f(x)\\), α>0. Try u=X(x)T(t). Substitute \\(XT'=\\alpha X''T\\). On nonzero parts divide by αXT. The left side depends only on t and the right only on x, so both equal a constant, written −λ. The resulting ODEs extend through zeros by continuity.",
          "type": "Derivation"
        },
        {
          "kind": "math",
          "value": "\\frac{T'}{\\alpha T}=\\frac{X''}{X}=-\\lambda,\\quad X''+\\lambda X=0,\\quad T'+\\alpha\\lambda T=0"
        },
        {
          "kind": "text",
          "value": "Eigenvalue proof. For a nontrivial X with zero endpoints, multiply \\(-X''=\\lambda X\\) by X and integrate by parts. The boundary term vanishes, so \\(\\lambda\\int_0^L X^2\\,dx=\\int_0^L(X')^2\\,dx>0\\); zero derivative everywhere would make X constant and then zero. Hence λ>0. Solving \\(X=A\\cos(\\sqrt\\lambda x)+B\\sin(\\sqrt\\lambda x)\\), the first endpoint forces A=0, and the second requires \\(\\sqrt\\lambda L=n\\pi\\) for positive integers n.",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "\\lambda_n=(n\\pi/L)^2,\\qquad X_n(x)=\\sin(n\\pi x/L),\\qquad T_n(t)=e^{-\\alpha\\lambda_nt}"
        },
        {
          "kind": "text",
          "value": "Orthogonality proof. For distinct eigenvalues multiply the equation for X_n by X_m and the equation for X_m by X_n, subtract, and integrate. The left boundary expression \\([X_mX_n'-X_nX_m']_0^L\\) vanishes under homogeneous Dirichlet conditions. Thus \\((\\lambda_n-\\lambda_m)\\int_0^L X_nX_m\\,dx=0\\). For the same n, integration of sin² gives L/2.",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "\\int_0^L X_nX_m\\,dx=\\frac L2\\delta_{nm}"
        },
        {
          "kind": "text",
          "value": "Expand f in the sine basis. For regular initial data and t>0, the exponential factors give rapid convergence and justify termwise differentiation on intervals away from t=0. The initial series converges in L² for square-integrable f; pointwise recovery requires appropriate regularity. Completeness of the sine basis is a Fourier theorem, not a consequence of orthogonality alone.",
          "type": "Theorem"
        },
        {
          "kind": "math",
          "value": "u(x,t)=\\sum_{n=1}^\\infty b_n e^{-\\alpha(n\\pi/L)^2t}\\sin(n\\pi x/L),\\quad b_n=\\frac2L\\int_0^L f(x)\\sin(n\\pi x/L)\\,dx"
        },
        {
          "kind": "text",
          "value": "Worked example. Let \\(f(x)=3\\sin(\\pi x/L)-2\\sin(3\\pi x/L)\\). Orthogonality makes \\(b_1=3,\\ b_3=-2\\) and every other coefficient zero. The solution is 3e^(−απ²t/L²)sin(πx/L)−2e^(−9απ²t/L²)sin(3πx/L). The third mode decays nine times faster.",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "Harder example. Let \\(f(x)=x(L-x)\\). Set \\(k=n\\pi/L\\). Integrate ∫x(L−x)sin(kx) twice by parts: the first boundary term vanishes; the second boundary term contains sin(kL)=sin0=0. The remaining integral is (2/k²)∫sin(kx)dx=2(1−(−1)^n)/k³. Therefore \\(b_n=\\frac{4L^2(1-(-1)^n)}{n^3\\pi^3}\\). Only odd modes survive, consistent with symmetry about L/2.",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "Neumann case. For \\(X'(0)=X'(L)=0\\), the same energy argument gives \\(\\lambda\\ge0\\). At \\(\\lambda=0\\), X is constant and T is constant. Positive eigenvalues are (nπ/L)² with cosine eigenfunctions. The constant coefficient is the mean f_bar=∫f/L, not twice the mean. Every nonconstant mode decays, leaving f_bar, consistent with conservation.",
          "type": "Derivation"
        },
        {
          "kind": "math",
          "value": "u=\\bar f+\\sum_{n=1}^\\infty a_ne^{-\\alpha(n\\pi/L)^2t}\\cos(n\\pi x/L),\\qquad a_n=\\frac2L\\int_0^L f(x)\\cos(n\\pi x/L)\\,dx"
        },
        {
          "kind": "text",
          "value": "Wave equation with fixed endpoints. Spatial eigenfunctions are identical but time satisfies \\(T''+c^2\\lambda T=0\\). Given displacement f and velocity g, project both onto the sine basis; the coefficient of sin(ω_n t) equals the velocity coefficient divided by ω_n, not simply the velocity coefficient.",
          "type": "Derivation"
        },
        {
          "kind": "math",
          "value": "u=\\sum_{n=1}^\\infty\\left[b_n\\cos(\\omega_nt)+\\frac{d_n}{\\omega_n}\\sin(\\omega_nt)\\right]\\sin(n\\pi x/L),\\quad \\omega_n=cn\\pi/L"
        },
        {
          "kind": "text",
          "value": "Here b_n=(2/L)∫f sin(nπx/L) and d_n=(2/L)∫g sin(nπx/L). Example: f=0,g=V sin(2πx/L) gives u=(V/ω₂)sin(ω₂t)sin(2πx/L), satisfying both initial conditions.",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "Nonhomogeneous boundary trick. For constant endpoint temperatures A,B subtract the steady profile \\(U=A+(B-A)x/L\\). Then v=u−U obeys homogeneous boundaries and the heat equation with initial f−U. For time-dependent lifting a source term generally appears; do not simply discard it. Robin eigenvalues are an optional extension and generally solve a transcendental equation rather than nπ/L.",
          "type": "Important observation"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Prove that distinct Neumann eigenfunctions are orthogonal.\",\"answer\":\"Repeat the subtraction argument for −X''=λX. Both endpoint derivatives vanish, so the boundary Wronskian vanishes and distinct λ imply zero inner product.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"For f(x)=1 on (0,L) with zero Dirichlet endpoints for t>0, find b_n.\",\"answer\":\"Integrate sin: b_n=2(1−(−1)^n)/(nπ). Initial data are incompatible at the endpoints in the classical continuous sense, but the sine series represents the interior/L² initial field.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Find the fixed-end wave solution for f=sin(πx/L),g=0.\",\"answer\":\"Only n=1 is excited; u=cos(cπt/L)sin(πx/L).\"}"
        },
        {
          "kind": "text",
          "value": "Exam sequence: separate, solve all sign cases of the eigenvalue, normalize, project initial data, check boundary conditions and convergence. Next: derive Fourier projection systematically.",
          "type": "Exam tip"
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
        },
        {
          "id": "aml2050-separation-f2",
          "tex": "\\lambda_n=(n\\pi/L)^2",
          "variables": "n positive integer,L interval length",
          "units": "1/length²",
          "conditions": "homogeneous Dirichlet",
          "example": "n=2,L=1 gives 4π²"
        },
        {
          "id": "aml2050-separation-f3",
          "tex": "b_n=\\frac2L\\int_0^L f(x)\\sin(n\\pi x/L)dx",
          "variables": "f initial field",
          "units": "f units",
          "conditions": "sine projection",
          "example": "f=sin(πx/L) gives b1=1"
        },
        {
          "id": "aml2050-separation-f4",
          "tex": "T_n=e^{-\\alpha\\lambda_nt}",
          "variables": "α diffusivity,λ eigenvalue",
          "units": "dimensionless factor",
          "conditions": "heat equation",
          "example": "third mode decays 9× first"
        },
        {
          "id": "aml2050-separation-f5",
          "tex": "\\omega_n=cn\\pi/L",
          "variables": "c wave speed",
          "units": "rad/time",
          "conditions": "fixed-end string",
          "example": "n=1 fundamental"
        }
      ],
      "shortNotes": "Separate into X''+λX=0 and a temporal ODE. Dirichlet eigenvalues (nπ/L)², sine modes; Neumann cosine modes plus constant. Orthogonality by integrated Wronskian. Heat modes decay exponentially; wave modes oscillate. For nonzero constant boundaries subtract steady state first."
    },
    {
      "id": "aml2050-fourier-series",
      "title": "Fourier series and orthogonality",
      "source": "Uploaded textbook-mapped plan (provisional order); Strauss 2e §§5.1–5.3; Kreyszig 9e §§11.1–11.3",
      "blocks": [
        {
          "kind": "text",
          "value": "Multiply the expansion by a basis function and integrate to isolate its coefficient. Even functions have zero sine coefficients; odd functions have zero cosine coefficients and mean. Half-range expansions extend evenly or oddly. Piecewise smooth periodic functions converge at jumps to the midpoint of limits.",
          "type": "Concept"
        },
        {
          "kind": "math",
          "value": "b_n=\\frac1L\\int_{-L}^L f(x)\\sin(n\\pi x/L)\\,dx"
        },
        {
          "kind": "text",
          "value": "Example: f=sin(πx/L) has b₁=1.",
          "type": "Worked example"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Which coefficients vanish for even f?\",\"answer\":\"Sine coefficients.\"}"
        },
        {
          "kind": "text",
          "value": "Prerequisites and objectives. Review definite integration, trigonometric identities, complex exponentials and inner products. Learn to compute coefficients for arbitrary periods, exploit parity, use half-range expansions, and distinguish pointwise and mean-square convergence. Fourier series represent a periodic field by spatial or temporal harmonics. They are the natural coordinate system for many linear PDEs.",
          "type": "Learning objectives"
        },
        {
          "kind": "text",
          "value": "Inner product and orthogonality. For real functions on \\([-L,L]\\) define the inner product as the integral of their product. The squared norm is the inner product with itself. Orthogonal functions have zero inner product, which means their projections do not interfere. Use product-to-sum identities to show that sines and cosines of distinct integer frequencies are orthogonal.",
          "type": "Definition"
        },
        {
          "kind": "math",
          "value": "\\langle f,g\\rangle=\\int_{-L}^{L}f(x)g(x)\\,dx,\\qquad \\|f\\|_2^2=\\langle f,f\\rangle"
        },
        {
          "kind": "math",
          "value": "\\int_{-L}^{L}\\cos\\frac{n\\pi x}{L}\\cos\\frac{m\\pi x}{L}\\,dx=L\\delta_{nm},\\quad n,m\\ge1"
        },
        {
          "kind": "text",
          "value": "Proof: the product is half the sum of cosines at frequencies n−m and n+m. Every nonzero integer frequency integrates to zero over a full period; when n=m, the zero-frequency term contributes L. Sine products follow from the difference identity, while sine-cosine products integrate to zero by odd parity. The constant function has squared norm \\(2L\\), not L.",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "f(x)\\sim\\frac{a_0}{2}+\\sum_{n=1}^{\\infty}\\left[a_n\\cos\\frac{n\\pi x}{L}+b_n\\sin\\frac{n\\pi x}{L}\\right]"
        },
        {
          "kind": "math",
          "value": "a_n=\\frac1L\\int_{-L}^{L}f(x)\\cos\\frac{n\\pi x}{L}\\,dx,\\qquad b_n=\\frac1L\\int_{-L}^{L}f(x)\\sin\\frac{n\\pi x}{L}\\,dx"
        },
        {
          "kind": "text",
          "value": "Coefficient derivation. If a finite trigonometric polynomial equals f, take its inner product with the nth cosine and use orthogonality: every term vanishes except the coefficient \\(a_n\\) times L. The sine coefficient follows similarly. Taking the inner product with 1 gives \\(a_0/2\\) times \\(2L\\). For arbitrary square-integrable f these same formulas define orthogonal projections onto finite-dimensional subspaces.",
          "type": "Derivation"
        },
        {
          "kind": "text",
          "value": "Least-squares theorem. Let S_N be the truncation using these coefficients. For any trigonometric polynomial P of degree at most N, \\(f-S_N\\) is orthogonal to \\(S_N-P\\). Expand the norm of their sum. The cross term vanishes, giving a Pythagorean identity and proving that S_N uniquely minimizes the squared approximation error among those polynomials, up to equality almost everywhere.",
          "type": "Theorem"
        },
        {
          "kind": "math",
          "value": "\\|f-P\\|_2^2=\\|f-S_N\\|_2^2+\\|S_N-P\\|_2^2"
        },
        {
          "kind": "text",
          "value": "Completeness theorem (standard Fourier result): the trigonometric system is complete in \\(L^2[-L,L]\\), so S_N converges to f in squared norm. Orthogonality alone does not prove completeness. Taking P=0 in the projection identity and passing to the limit gives Parseval's identity. Before the limit the corresponding inequality is Bessel's inequality.",
          "type": "Theorem"
        },
        {
          "kind": "math",
          "value": "\\frac1L\\int_{-L}^{L}|f(x)|^2dx=\\frac{a_0^2}{2}+\\sum_{n=1}^\\infty(a_n^2+b_n^2)"
        },
        {
          "kind": "text",
          "value": "Pointwise convergence theorem (stated). For a periodic piecewise C¹ function with finitely many pieces and finite one-sided limits, its Fourier series converges to the average of the left and right limits. At a continuity point this equals f(x). At a jump it need not equal the assigned point value. Periodic endpoint limits are taken from the neighboring periods. Near jumps, finite sums display Gibbs oscillations: the overshoot does not disappear in height even though its region narrows.",
          "type": "Theorem"
        },
        {
          "kind": "text",
          "value": "Symmetry. If f is even, all sine coefficients vanish because the integrand is odd; cosine integrals reduce to twice the integral over [0,L]. If f is odd, a0 and all cosine coefficients vanish by the same argument. Even and odd are properties of the periodic extension, not just of a fragment of the graph.",
          "type": "Important observation"
        },
        {
          "kind": "text",
          "value": "Worked example: sawtooth f(x)=x on (-L,L), extended periodically. Oddness eliminates all \\(a_n\\). Integrate x sin(nπx/L) by parts: its antiderivative is −x cos(kx)/k+sin(kx)/k² with k=nπ/L. Evaluate at 0,L and multiply by 2/L.",
          "type": "Worked example"
        },
        {
          "kind": "math",
          "value": "b_n=\\frac{2L(-1)^{n+1}}{n\\pi},\\qquad x\\sim\\frac{2L}{\\pi}\\sum_{n=1}^\\infty\\frac{(-1)^{n+1}}{n}\\sin\\frac{n\\pi x}{L}"
        },
        {
          "kind": "text",
          "value": "At x=L the left limit L and right limit −L average to zero, matching every sine term. Parseval yields (1/L)∫x²dx=\\(2L\\)²/3 on the left and 4L²/π² times \\(\\sum_{n=1}^\\infty1/n^2\\) on the right, proving the reciprocal-square sum \\(\\pi^2/6\\) given the completeness theorem.",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "Worked example: \\(f(x)=|x|\\) on \\([-L,L]\\). Evenness gives \\(b_n\\)=0. The constant term is L/2. Twice integrating x cos(kx) or using its antiderivative \\(\\frac{x\\sin(kx)}k+\\frac{\\cos(kx)}{k^2}\\) gives \\(a_n=\\frac{2L((-1)^n-1)}{n^2\\pi^2}\\). Therefore only odd cosine modes occur.",
          "type": "Worked example"
        },
        {
          "kind": "math",
          "value": "|x|=\\frac L2-\\frac{4L}{\\pi^2}\\sum_{\\substack{n\\ge1\\\\n\\ \\mathrm{odd}}}\\frac{\\cos(n\\pi x/L)}{n^2}"
        },
        {
          "kind": "text",
          "value": "Half-range expansions. Given f only on (0,L), extend it oddly to use a sine series, or evenly to use a cosine series. Both represent the same interior function but their extensions differ. The sine basis is suited to zero-value boundaries; the cosine basis to zero-normal-derivative boundaries. The constant term for the cosine expansion is the mean.",
          "type": "Definition"
        },
        {
          "kind": "math",
          "value": "f(x)\\sim\\sum_{n=1}^\\infty b_n\\sin(n\\pi x/L),\\quad b_n=\\frac2L\\int_0^L f(x)\\sin(n\\pi x/L)\\,dx"
        },
        {
          "kind": "math",
          "value": "f(x)\\sim\\bar f+\\sum_{n=1}^\\infty a_n\\cos(n\\pi x/L),\\quad a_n=\\frac2L\\int_0^L f(x)\\cos(n\\pi x/L)\\,dx"
        },
        {
          "kind": "text",
          "value": "Example: f=1 on (0,L). Odd extension gives \\(b_n\\)=2(1−(−1)^n)/(nπ). Even extension gives only the mean 1. This difference is important for heat flow: a rod with fixed zero endpoint temperatures loses heat, whereas an insulated rod with constant initial temperature remains constant.",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "Complex notation. Euler's formula rewrites the real basis as exponentials. The inner product for complex functions uses the conjugate of its second argument. Integration gives orthogonality of \\(e^{in\\pi x/L}\\) with squared norm \\(2L\\). For real f, \\(c_{-n}\\) is the complex conjugate of c_n, ensuring a real reconstruction.",
          "type": "Definition"
        },
        {
          "kind": "math",
          "value": "c_n=\\frac1{2L}\\int_{-L}^{L}f(x)e^{-in\\pi x/L}\\,dx,\\qquad f\\sim\\sum_{n\\in\\mathbb Z}c_ne^{in\\pi x/L}"
        },
        {
          "kind": "text",
          "value": "Engineering interpretation. The fundamental angular frequency is π/L for a variable measured over a period \\(2L\\); nth harmonics are integer multiples. For a temporal signal, frequency is measured in inverse time. For a spatial profile, wavenumber is measured in inverse length. Smooth functions usually have faster coefficient decay than functions with jumps; integration by parts makes this connection precise when boundary terms cancel.",
          "type": "Engineering application"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Find the Fourier series of f(x)=cos(3πx/L)+2sin(πx/L).\",\"answer\":\"Orthogonality immediately gives a3=1,b1=2 and every other coefficient zero. No integration is needed.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Prove that the error of the degree-N Fourier projection cannot increase as N grows.\",\"answer\":\"The space of degree-N polynomials is contained in the space of degree-(N+1) polynomials. Since each projection minimizes squared error in its own space, the minimum over the larger space is at most the smaller-space minimum. Equivalently the added orthogonal modes subtract nonnegative squared coefficient contributions.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Find the half-range cosine series constant term for f(x)=x² on (0,L).\",\"answer\":\"The constant is (1/L)∫₀ᴸx²dx=L²/3. In full-series notation a0=2L²/3.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"What value does the periodic sawtooth series converge to at x=L?\",\"answer\":\"Zero, the average of L and −L. A chosen value f(L)=L does not change the integral coefficients.\"}"
        },
        {
          "kind": "text",
          "value": "Exam checklist: identify period and symmetry; include the factor 1/2 on a0; check the normalization interval; distinguish pointwise convergence from L² convergence; account for periodic endpoint jumps. Next: continuous frequency representations on the whole line.",
          "type": "Exam tip"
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
        },
        {
          "id": "aml2050-fourier-series-f2",
          "tex": "a_n=\\frac1L\\int_{-L}^L f(x)\\cos(n\\pi x/L)\\,dx",
          "variables": "f field,L half period,n harmonic",
          "units": "f units",
          "conditions": "integrable periodic f",
          "example": "even f removes b_n"
        },
        {
          "id": "aml2050-fourier-series-f3",
          "tex": "b_n=\\frac1L\\int_{-L}^L f(x)\\sin(n\\pi x/L)\\,dx",
          "variables": "f,L,n",
          "units": "f units",
          "conditions": "integrable periodic f",
          "example": "f=x gives 2L(−1)^(n+1)/(nπ)"
        },
        {
          "id": "aml2050-fourier-series-f4",
          "tex": "\\frac1L\\|f\\|_2^2=\\frac{a_0^2}2+\\sum_{n\\ge1}(a_n^2+b_n^2)",
          "variables": "a_n,b_n Fourier coefficients",
          "units": "f units squared",
          "conditions": "real square-integrable f",
          "example": "sawtooth proves sum 1/n²=π²/6"
        },
        {
          "id": "aml2050-fourier-series-f5",
          "tex": "c_n=\\frac1{2L}\\int_{-L}^{L}f(x)e^{-in\\pi x/L}dx",
          "variables": "c_n complex mode coefficient",
          "units": "f units",
          "conditions": "integrable periodic f",
          "example": "f=cos(πx/L) has c±1=1/2"
        }
      ],
      "shortNotes": "Fourier coefficients are orthogonal projections with normalizations L for nonconstant real modes and 2L for the constant. Parity eliminates half the coefficients. Half-range sine/cosine extensions match different boundary conditions. Parseval relates squared norm to squared coefficients. Under piecewise C¹ regularity, jump values converge to midpoint limits."
    },
    {
      "id": "aml2050-fourier-transform",
      "title": "Fourier transforms",
      "source": "Uploaded textbook-mapped plan (provisional order); Kreyszig 9e §§11.7–11.10; Strauss 2e §12.3",
      "blocks": [
        {
          "kind": "text",
          "value": "Continuous frequencies replace discrete periodic modes. Use negative exponential forward and 1/(2π) inverse convention. Integration by parts gives derivative multiplier ik if boundary terms vanish. Heat evolution reduces to a time ODE for each frequency.",
          "type": "Concept"
        },
        {
          "kind": "math",
          "value": "\\hat f(k)=\\int_{\\mathbb R}f(x)e^{-ikx}\\,dx,\\quad\\widehat{f'}=ik\\hat f"
        },
        {
          "kind": "text",
          "value": "Example: Heat evolution multiplies initial transform by exp(−Dk²t).",
          "type": "Worked example"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Multiplier for f''?\",\"answer\":\"−k².\"}"
        },
        {
          "kind": "text",
          "value": "Prerequisites and objectives. Use complex exponentials, improper integrals, Gaussian integrals and Fourier series. Understand how the discrete harmonic index becomes a continuous wavenumber, derive transform properties, and apply the transform to constant-coefficient PDEs on the whole line. Fix one convention throughout; alternative conventions relocate factors of 2π.",
          "type": "Learning objectives"
        },
        {
          "kind": "math",
          "value": "\\widehat f(k)=\\int_{-\\infty}^\\infty f(x)e^{-ikx}\\,dx,\\qquad f(x)=\\frac1{2\\pi}\\int_{-\\infty}^\\infty\\widehat f(k)e^{ikx}\\,dk"
        },
        {
          "kind": "text",
          "value": "The first integral exists absolutely for \\(f\\in L^1\\). The inverse formula holds, for example, when f and its transform are integrable, at continuity points of f (taking a suitable representative); it also has extensions in L² and distributions. Do not assume every oscillatory integral exists absolutely. The transform has units of f times length when x is a length and k has inverse-length units.",
          "type": "Theorem"
        },
        {
          "kind": "text",
          "value": "Connection to Fourier series. On [-L,L] use complex coefficients \\(c_n=\\frac1{2L}\\int_{-L}^L f(x)e^{-ik_nx}\\,dx\\) with \\(k_n=n\\pi/L\\). Frequency spacing \\(\\Delta k=\\pi/L\\). Then c_n=(\\(\\Delta k/(2\\pi)\\)) times the truncated transform at k_n. Formally the series reconstruction becomes a Riemann sum for the inverse integral as L grows. This motivates the transform but a rigorous limit requires regularity and convergence control.",
          "type": "Derivation"
        },
        {
          "kind": "text",
          "value": "Linearity follows directly from linearity of integration. Translation: substitute y=x−a in the transform of f(x−a), separating \\(e^{-ika}\\). Modulation: multiplication by e^(ik0x) combines exponents and translates the spectrum. Scaling: substitute y=ax; when a<0 the limits reverse, producing the absolute value.",
          "type": "Derivation"
        },
        {
          "kind": "math",
          "value": "\\mathcal F[f(x-a)]=e^{-ika}\\widehat f(k),\\quad \\mathcal F[e^{ik_0x}f(x)]=\\widehat f(k-k_0),\\quad \\mathcal F[f(ax)]=\\frac1{|a|}\\widehat f(k/a)"
        },
        {
          "kind": "text",
          "value": "Derivative theorem. If f is continuously differentiable, f and f' integrable and boundary values tend to zero, integrate by parts. The endpoint term \\([f(x)e^{-ikx}]_{-\\infty}^{\\infty}\\) vanishes, leaving ik times the original transform. Repetition gives higher derivatives when the analogous conditions hold. Differentiation in k instead inserts −ix under the integral, justified if xf is integrable.",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "\\mathcal F[f^{(n)}]=(ik)^n\\widehat f,\\qquad \\mathcal F[xf]=i\\frac{d\\widehat f}{dk}"
        },
        {
          "kind": "text",
          "value": "Convolution theorem. Define (f*g)(x)=∫f(y)g(x−y)dy. For f,g in L¹, the double absolute integral is at most ||f||₁||g||₁, so Fubini permits exchanging integrals. Substitute z=x−y in the inner integral; the exponential factors into e^(−iky)e^(−ikz), leaving the product of the individual transforms.",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "(f*g)(x)=\\int_{\\mathbb R}f(y)g(x-y)\\,dy,\\qquad\\widehat{f*g}=\\widehat f\\,\\widehat g"
        },
        {
          "kind": "text",
          "value": "Worked example: rectangular pulse f=1 for |x|≤a, zero elsewhere, a>0. Integrate e^(−ikx) from −a to a to obtain \\(2\\sin(ak)/k\\) when k≠0. At zero the transform equals 2a by direct integration or the limit sin z/z→1. A narrower pulse has a wider spectrum: its first zero lies at π/a.",
          "type": "Worked example"
        },
        {
          "kind": "math",
          "value": "\\widehat f(k)=\\begin{cases}2\\sin(ak)/k,&k\\ne0\\\\2a,&k=0.\\end{cases}"
        },
        {
          "kind": "text",
          "value": "Worked example: Gaussian \\(f=e^{-ax^2}\\), a>0. Let G(k) denote its transform. Since \\(f'=-2axf\\) and the derivative theorem gives \\(ikG=-2aiG'\\), it follows that \\(G'=-kG/(2a)\\). Solve this separable ODE: \\(G=G(0)e^{-k^2/(4a)}\\). The Gaussian integral gives \\(G(0)=\\sqrt{\\pi/a}\\). This proof avoids complex contour integration.",
          "type": "Worked example"
        },
        {
          "kind": "math",
          "value": "\\mathcal F[e^{-ax^2}](k)=\\sqrt{\\pi/a}\\,e^{-k^2/(4a)}"
        },
        {
          "kind": "text",
          "value": "Sine and cosine transforms. For f on [0,∞), let C(k)=∫₀∞ f(x)cos(kx)dx and S(k)=∫₀∞ f(x)sin(kx)dx. The full transform of the even extension is 2C(k); that of the odd extension is −2iS(k). Substitute these into full inversion and use parity to obtain the half-line inverse formulas when inversion conditions hold.",
          "type": "Definition"
        },
        {
          "kind": "math",
          "value": "f(x)=\\frac2\\pi\\int_0^\\infty C(k)\\cos(kx)\\,dk,\\qquad f(x)=\\frac2\\pi\\int_0^\\infty S(k)\\sin(kx)\\,dk"
        },
        {
          "kind": "text",
          "value": "Example: f(x)=e^(−ax) on x≥0 with a>0. Integrate e^(−(a+ik)x) to obtain 1/(a+ik)=(a−ik)/(a²+k²). Its real part gives C=a/(a²+k²) and negative imaginary part gives S=k/(a²+k²).",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "Heat equation on the whole line. For \\(u_t=\\alpha u_{xx}\\), α>0, with sufficiently regular decaying fields, take a spatial transform. Differentiating under the integral in t and applying the second-derivative property converts the PDE into an independent ODE for each k. The initial transform is f_hat.",
          "type": "Derivation"
        },
        {
          "kind": "math",
          "value": "\\partial_t\\widehat u=-\\alpha k^2\\widehat u,\\qquad \\widehat u(k,t)=e^{-\\alpha k^2t}\\widehat f(k)"
        },
        {
          "kind": "text",
          "value": "Invert the Gaussian multiplier using the Gaussian transform computed above. The inverse kernel K_t is normalized to integral one. The convolution theorem gives the physical-space solution. For t>0 the kernel is positive everywhere, spreads on length scale \\(\\sqrt{\\alpha t}\\), and smooths the initial profile. For bounded continuous f, convergence to f as t approaches zero follows from approximate-identity reasoning: split the convolution into a small neighborhood where continuity controls the difference and its complement whose Gaussian mass tends to zero.",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "K_t(x)=\\frac{1}{\\sqrt{4\\pi\\alpha t}}e^{-x^2/(4\\alpha t)},\\qquad u(x,t)=\\int_{\\mathbb R}K_t(x-y)f(y)\\,dy"
        },
        {
          "kind": "text",
          "value": "If f is nonnegative and integrable, Tonelli and normalization show ∫u(x,t)dx=∫f(x)dx. More generally the same holds for integrable signed data by Fubini. Diffusion conserves total content while damping high frequencies. This connects the transform method to conservation laws and the bounded-domain modal solution.",
          "type": "Physical interpretation"
        },
        {
          "kind": "text",
          "value": "Parseval/Plancherel theorem (standard result): for square-integrable functions the transform extends by density and preserves the L² inner product up to 2π under this convention. For sufficiently regular integrable f,g with integrable transforms, insert the inversion of g into the inner product and use Fubini to derive the identity directly.",
          "type": "Theorem"
        },
        {
          "kind": "math",
          "value": "\\int_{\\mathbb R}|f(x)|^2dx=\\frac1{2\\pi}\\int_{\\mathbb R}|\\widehat f(k)|^2dk"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Derive the transform of f(x)=e^(−a|x|), a>0.\",\"answer\":\"Evenness gives 2∫₀∞e^(−ax)cos(kx)dx=2a/(a²+k²). Its value at k=0 equals the total area 2/a.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"If f has transform F(k), find the transform of f(2x−3).\",\"answer\":\"Write f(2(x−3/2)); scaling gives (1/2)F(k/2), followed by translation factor e^(−3ik/2).\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Solve the whole-line heat equation with f=e^(−ax²), a>0.\",\"answer\":\"The transformed initial Gaussian is √(π/a)e^(−k²/(4a)). Multiply by e^(−αk²t) and compare with a Gaussian transform; inversion yields u=(1+4aαt)^(-1/2)exp(−ax²/(1+4aαt)).\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Why does the heat kernel integrate to one?\",\"answer\":\"Substitute z=x/√(4αt). The prefactor reduces the integral to (1/√π)∫e^(−z²)dz=1.\"}"
        },
        {
          "kind": "text",
          "value": "Exam checks: state transform convention, verify decay assumptions, track factors of 2π, use absolute scale factors, and distinguish finite-domain discrete modes from whole-line continuous frequencies. Next: Laplace transforms incorporate initial conditions in time.",
          "type": "Exam tip"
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
        },
        {
          "id": "aml2050-fourier-transform-f2",
          "tex": "\\widehat f(k)=\\int_{\\mathbb R}f(x)e^{-ikx}dx",
          "variables": "k angular wavenumber",
          "units": "f·length",
          "conditions": "f in L¹",
          "example": "rectangular pulse gives 2sin(ak)/k"
        },
        {
          "id": "aml2050-fourier-transform-f3",
          "tex": "\\widehat{f'}=ik\\widehat f",
          "variables": "f derivative,k wavenumber",
          "units": "f units if x length",
          "conditions": "integrable derivatives, vanishing boundary term",
          "example": "f'' transforms to −k²F"
        },
        {
          "id": "aml2050-fourier-transform-f4",
          "tex": "\\widehat{f*g}=\\widehat f\\widehat g",
          "variables": "f,g integrable functions",
          "units": "product transform units",
          "conditions": "L¹ convolution theorem",
          "example": "heat kernel times initial transform"
        },
        {
          "id": "aml2050-fourier-transform-f5",
          "tex": "\\mathcal F[e^{-ax^2}]=\\sqrt{\\pi/a}e^{-k^2/(4a)}",
          "variables": "a positive Gaussian width parameter",
          "units": "length",
          "conditions": "a>0",
          "example": "a=1 gives √πe^(−k²/4)"
        },
        {
          "id": "aml2050-fourier-transform-f6",
          "tex": "K_t(x)=\\frac{e^{-x^2/(4\\alpha t)}}{\\sqrt{4\\pi\\alpha t}}",
          "variables": "α diffusivity,t elapsed time",
          "units": "1/length",
          "conditions": "whole-line heat equation, t>0",
          "example": "integral of K_t equals 1"
        }
      ],
      "shortNotes": "Full transform F(k)=∫f e^(−ikx), inverse has 1/(2π). Translation multiplies by phase; scaling gives 1/|a|; derivatives multiply by ik; convolution becomes multiplication. Gaussian transform yields normalized whole-line heat kernel. Sine/cosine transforms correspond to odd/even extensions."
    },
    {
      "id": "aml2050-laplace-transform",
      "title": "Laplace transforms",
      "source": "Uploaded textbook-mapped plan (provisional order); Kreyszig 9e §§6.1–6.5,12.11; Strauss 2e §12.5",
      "blocks": [
        {
          "kind": "text",
          "value": "Exponential weighting gives a transform for piecewise continuous functions of exponential order sufficiently far right. Integration by parts gives derivative rule including initial value. Solve transformed ODE algebraically and invert. Delay multiplies by exp(−as); convolution becomes multiplication under suitable conditions.",
          "type": "Concept"
        },
        {
          "kind": "math",
          "value": "\\mathcal L\\{f'\\}=sF(s)-f(0^+),\\quad F(s)=\\int_0^\\infty e^{-st}f(t)\\,dt"
        },
        {
          "kind": "text",
          "value": "Example: y'+2y=0,y(0)=3 gives Y=3/(s+2).",
          "type": "Worked example"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Transform of 1?\",\"answer\":\"1/s for Re(s)>0.\"}"
        },
        {
          "kind": "text",
          "value": "Prerequisites and objectives. Review improper integrals, integration by parts, partial fractions, ODE initial-value problems and complex exponentials. Learn existence conditions, transform pairs, derivative and integral properties, shifts, convolution and applications to ODEs and PDEs. The one-sided Laplace transform is particularly useful for causal time evolution with initial data at t=0.",
          "type": "Learning objectives"
        },
        {
          "kind": "math",
          "value": "F(s)=\\mathcal L[f](s)=\\int_0^\\infty e^{-st}f(t)\\,dt"
        },
        {
          "kind": "text",
          "value": "Existence theorem. If f is piecewise continuous on every finite interval and of exponential order a, meaning \\(|f(t)|\\le Me^{at}\\) beyond some T, then the integral converges absolutely when \\(\\operatorname{Re}s>a\\). Proof: the finite initial interval is integrable; the absolute tail is bounded by \\(M\\int_T^\\infty e^{-(\\operatorname{Re}s-a)t}\\,dt\\), which is finite. These conditions are sufficient, not necessary. A transform formula and its region of convergence belong together.",
          "type": "Theorem"
        },
        {
          "kind": "text",
          "value": "Linearity follows from integration. For b real, integration of exp(−(s−b)t) gives \\(\\mathcal L[e^{bt}]=1/(s-b)\\) when \\(\\operatorname{Re}s>b\\). For nonnegative integer n, integrate \\(t^ne^{-st}\\) by parts with \\(\\operatorname{Re}s>0\\); boundary terms vanish for n>0 and the result is n/s times the transform of t^(n−1). Starting with 1/s proves the factorial formula inductively.",
          "type": "Derivation"
        },
        {
          "kind": "math",
          "value": "\\mathcal L[t^n]=\\frac{n!}{s^{n+1}},\\quad \\mathcal L[\\cos bt]=\\frac{s}{s^2+b^2},\\quad \\mathcal L[\\sin bt]=\\frac{b}{s^2+b^2}"
        },
        {
          "kind": "text",
          "value": "The sine and cosine formulas follow from Euler's formula and exponential transforms, or from two integrations by parts. The s variable has units inverse time; F has units f times time. Shifts in s must preserve dimensional consistency.",
          "type": "Derivation"
        },
        {
          "kind": "text",
          "value": "Derivative theorem. Integrate \\(\\int_0^\\infty e^{-st}f'(t)\\,dt\\) by parts. Assuming suitable differentiability, integrability and vanishing exponential-weighted boundary term at infinity, the endpoint at zero contributes \\(-f(0^+)\\), and the remaining integral equals \\(sF\\). Induct to obtain higher derivatives.",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "\\mathcal L[f']=sF-f(0+),\\qquad \\mathcal L[f^{(n)}]=s^nF-\\sum_{j=0}^{n-1}s^{n-1-j}f^{(j)}(0+)"
        },
        {
          "kind": "text",
          "value": "Integral theorem. Set \\(g(t)=\\int_0^t f(\\tau)\\,d\\tau\\) so \\(g'=f\\) and g(0)=0. The derivative theorem gives \\(F=sG\\). Thus integrating in time corresponds to division by s, in the common convergence half-plane.",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "\\mathcal L\\left[\\int_0^t f(\\tau)d\\tau\\right]=F(s)/s"
        },
        {
          "kind": "text",
          "value": "First shifting theorem: multiplication by e^(at) replaces s by s−a directly in the defining integral. Second shifting theorem: the unit step \\(H(t-a)\\) is zero before a and one afterward (the value at the jump does not affect an ordinary integral). Substitute τ=t−a into the transform of the delayed signal.",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "\\mathcal L[e^{at}f(t)]=F(s-a),\\qquad \\mathcal L[H(t-a)f(t-a)]=e^{-as}F(s),\\quad a\\ge0"
        },
        {
          "kind": "text",
          "value": "Multiplication by t. Differentiating the transform with respect to s under the integral gives \\(F'(s)=-\\mathcal L[tf(t)]\\). Higher powers follow by iteration in a region where dominated convergence applies.",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "\\mathcal L[t^nf(t)]=(-1)^nF^{(n)}(s)"
        },
        {
          "kind": "text",
          "value": "Inversion by partial fractions. For a proper rational transform, factor the denominator, write terms for each repeated or irreducible factor, solve for coefficients and use known pairs. Complete the square for complex-conjugate roots. If numerator degree is not smaller than denominator degree, polynomial division is needed; polynomial terms can correspond to distributions rather than ordinary functions.",
          "type": "Important observation"
        },
        {
          "kind": "text",
          "value": "Example. Invert 1/((s+1)(s+3)). Partial fractions give (1/2)/(s+1)−(1/2)/(s+3). Thus f(t)=(e^(−t)−e^(−3t))/2. Verify by transforming back; both exponentials share convergence for Re(s)>−1.",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "ODE worked example. Solve \\(y''+3y'+2y=1\\) with y(0)=0,y'(0)=0. The derivative formulas yield \\((s^2+3s+2)Y=1/s\\). Factor and decompose: Y=1/(2s)−1/(s+1)+1/(2(s+2)). Inversion gives \\(y=\\tfrac12-e^{-t}+\\tfrac12e^{-2t}\\). Check y(0)=0, y'(0)=0 and steady value 1/2.",
          "type": "Worked example"
        },
        {
          "kind": "math",
          "value": "Y(s)=\\frac1{s(s+1)(s+2)}=\\frac1{2s}-\\frac1{s+1}+\\frac1{2(s+2)}"
        },
        {
          "kind": "text",
          "value": "Delayed forcing example. Solve \\(y'+2y=H(t-3)\\),y(0)=0. In transform space \\((s+2)Y=e^{-3s}/s\\). Since 1/[s(s+2)]=(1/2)(1/s−1/(s+2)), the delay theorem yields \\(y=\\tfrac12H(t-3)(1-e^{-2(t-3)})\\). The response is zero before forcing starts and tends to one half afterward.",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "Impulse (supporting generalized-function model). The Dirac delta at a>0 is not an ordinary density function. It is defined by its action on smooth test functions, giving their value at a. Formally pairing with the exponential kernel yields \\(\\mathcal L[\\delta(t-a)]=e^{-as}\\). A unit impulse in y'+by=δ(t−a) produces a unit jump in y, obtained by integrating across a; the bounded by term contributes zero in the shrinking interval. Away from a the solution satisfies the homogeneous ODE.",
          "type": "Supplementary topic"
        },
        {
          "kind": "text",
          "value": "Convolution theorem. For suitable piecewise continuous exponentially bounded functions, define causal convolution as ∫₀ᵗf(τ)g(t−τ)dτ. On a common absolute-convergence half-plane, change variables v=t−τ in the double integral over 0≤τ≤t. This region becomes τ,v≥0 and Fubini separates the factors e^(−sτ) and e^(−sv).",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "\\mathcal L[f*g]=F(s)G(s),\\qquad (f*g)(t)=\\int_0^t f(\\tau)g(t-\\tau)\\,d\\tau"
        },
        {
          "kind": "text",
          "value": "Example. Invert 1/[s(s²+ω²)] for ω>0. This is the product of transforms of 1 and sin(ωt)/ω. Convolution gives ∫₀ᵗsin(ωτ)/ω dτ=(1−cos(ωt))/ω². The same result follows from partial fractions, providing an independent check.",
          "type": "Worked example"
        },
        {
          "kind": "text",
          "value": "PDE application: heat equation on x>0 with \\(u_t=\\alpha u_{xx}\\), u(x,0)=0, boundary u(0,t)=1 for t>0 and bounded transformed solution as x→∞. Transform in t, not x. For real s>0, the transformed ODE is \\(\\alpha U_{xx}=sU\\), with \\(U(0,s)=1/s\\). Its two exponential solutions have rates ±√(s/α); boundedness eliminates the growing solution.",
          "type": "Derivation"
        },
        {
          "kind": "math",
          "value": "U(x,s)=\\frac1s e^{-x\\sqrt{s/\\alpha}}"
        },
        {
          "kind": "text",
          "value": "Recover u using the complementary error function erfc(z)=(2/√π)∫_z∞e^(−r²)dr. The candidate \\(u=\\operatorname{erfc}(x/(2\\sqrt{\\alpha t}))\\) solves the PDE: let \\(\\eta=x/(2\\sqrt{\\alpha t})\\), so \\(\\eta_t=-\\eta/(2t)\\), \\(\\eta_x=1/(2\\sqrt{\\alpha t})\\); differentiation gives u_t=ηe^(−η²)/(√π t), αu_xx=ηe^(−η²)/(√π t). At x=0 it is one, for fixed x>0 it tends to zero as t→0, and as x→∞ it tends to zero. Taking its time transform satisfies the bounded transformed boundary-value problem just solved, confirming the inverse without a transform table.",
          "type": "Proof"
        },
        {
          "kind": "math",
          "value": "u(x,t)=\\operatorname{erfc}\\left(\\frac{x}{2\\sqrt{\\alpha t}}\\right)"
        },
        {
          "kind": "text",
          "value": "The corner (0,0) has incompatible limiting boundary and initial values; this model is interpreted for x>0,t>0, not as a function continuous at that corner. Heat penetrates over length scale √(αt), consistent with Chapter 13. The Fourier method diagonalizes spatial derivatives on the whole line; Laplace in time instead incorporates initial conditions and leaves a spatial ODE.",
          "type": "Important observation"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Solve y'+y=t, y(0)=2 using Laplace transforms.\",\"answer\":\"(s+1)Y=1/s²+2. Partial fractions yield Y=−1/s+1/s²+3/(s+1). Invert: y=t−1+3e^(−t).\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Derive the transform of t sin(bt).\",\"answer\":\"Differentiate b/(s²+b²) with respect to s and negate. The result is 2bs/(s²+b²)².\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Find the inverse of e^(−2s)/(s+4)².\",\"answer\":\"Since L[t e^(−4t)]=1/(s+4)², apply delay: H(t−2)(t−2)e^(−4(t−2)).\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Prove that convolution with 1 integrates a function.\",\"answer\":\"By definition (1*f)(t)=∫₀ᵗf(t−τ)dτ. Substitute v=t−τ to obtain ∫₀ᵗf(v)dv, whose transform is F/s.\"}"
        },
        {
          "kind": "text",
          "value": "Final exam checklist: identify the convergence region, keep initial-value terms, distinguish shifting s from delaying t, respect the unit step in delayed inverses, and check transformed PDE boundary conditions. Integrated revision: use direct ODE methods for simple equations, modal expansions for bounded linear PDEs, Fourier transforms for spatially unbounded problems and Laplace transforms for initial-value and causal forcing problems.",
          "type": "Exam tip"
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
        },
        {
          "id": "aml2050-laplace-transform-f2",
          "tex": "\\mathcal L[f](s)=\\int_0^\\infty e^{-st}f(t)dt",
          "variables": "s complex inverse-time variable",
          "units": "f·time",
          "conditions": "piecewise continuous exponential order a; Re(s)>a",
          "example": "L[1]=1/s"
        },
        {
          "id": "aml2050-laplace-transform-f3",
          "tex": "\\mathcal L[f']=sF-f(0+)",
          "variables": "F transform, f(0+) initial value",
          "units": "f units",
          "conditions": "regular f, weighted boundary term vanishes",
          "example": "L[(e^t)']=s/(s−1)−1"
        },
        {
          "id": "aml2050-laplace-transform-f4",
          "tex": "\\mathcal L[t^n]=n!/s^{n+1}",
          "variables": "n nonnegative integer",
          "units": "time^(n+1)",
          "conditions": "Re(s)>0",
          "example": "L[t²]=2/s³"
        },
        {
          "id": "aml2050-laplace-transform-f5",
          "tex": "\\mathcal L[H(t-a)f(t-a)]=e^{-as}F(s)",
          "variables": "a nonnegative delay",
          "units": "f·time",
          "conditions": "causal shift",
          "example": "L[H(t−3)]=e^(−3s)/s"
        },
        {
          "id": "aml2050-laplace-transform-f6",
          "tex": "\\mathcal L[f*g]=FG",
          "variables": "causal convolution",
          "units": "product transform units",
          "conditions": "common absolute-convergence region",
          "example": "L[∫₀ᵗ f]=F/s"
        },
        {
          "id": "aml2050-laplace-transform-f7",
          "tex": "U(x,s)=s^{-1}e^{-x\\sqrt{s/\\alpha}}",
          "variables": "α diffusivity,x distance,s Laplace variable",
          "units": "u·time for unit boundary",
          "conditions": "half-line heat, zero initial, unit step boundary",
          "example": "inverse is erfc(x/(2√(αt)))"
        }
      ],
      "shortNotes": "Laplace L[f]=∫₀∞e^(−st)f dt converges in a suitable right half-plane. Derivatives become powers of s minus initial data; time integration divides by s. Exponential multiplication shifts s; delayed signals multiply by e^(−as) and require a unit step in time. Partial fractions and convolution invert rational products. Transform in t converts the half-line heat PDE to a spatial ODE."
    }
  ]
};
