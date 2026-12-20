// Original introductory content; provisional textbook-mapped sequence.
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
          "value": "Order is the highest derivative; linearity requires coefficients independent of the unknown. Separate y'=g(x)h(y) by dividing by h on nonzero intervals. Integrate and apply initial data. Check equilibrium solutions separately."
        },
        {
          "kind": "math",
          "value": "\\int_{y_0}^{y}\\frac{dv}{h(v)}=\\int_{x_0}^{x}g(s)\\,ds"
        },
        {
          "kind": "text",
          "value": "Example: y'=2xy, y(0)=3 gives y=3 exp(x²)."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Why check h(y)=0?\",\"answer\":\"Division can lose equilibrium solutions.\"}"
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
      "shortNotes": "Order is the highest derivative; linearity requires coefficients independent of the unknown. Separate y'=g(x)h(y) by dividing by h on nonzero intervals. y'=2xy, y(0)=3 gives y=3 exp(x²)."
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
        }
      ],
      "shortNotes": "For M dx+N dy=0, seek F with F_x=M,F_y=N. Equality M_y=N_x guarantees exactness on simply connected domains with continuous derivatives. y'+2y=4 gives y=2+C exp(−2x)."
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
        }
      ],
      "shortNotes": "Substitute exp(rx) into a constant coefficient equation to find characteristic roots. Repeated roots of multiplicity m yield x^j exp(rx) for j=0,…,m−1. y''−y=0 gives A exp(x)+B exp(−x)."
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
