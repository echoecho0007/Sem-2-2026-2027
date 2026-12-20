// Original structured lessons; stable IDs; reference headings verified against uploaded textbook contents.
export const enrichment = [
  [
    {
      "id": "ode-uniqueness",
      "section": 3,
      "type": "Proof",
      "title": "Local uniqueness and the interval of existence",
      "scope": "Supporting theorem · Kreyszig 9e §1.7",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "For \\(y'=f(x,y),\\ y(x_0)=y_0\\), continuity of \\(f\\) near the initial point gives local existence (Peano's theorem, stated). Local Lipschitz continuity in \\(y\\) additionally gives local uniqueness (Picard–Lindelöf). A continuous partial derivative \\(f_y\\) on a rectangle is sufficient for the Lipschitz bound. To see why, let two solutions satisfy the same initial value and remain in that rectangle."
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}y_j(x)&=y_0+\\int_{x_0}^{x} f(t,y_j(t))\\,dt\\\\ |y_1(x)-y_2(x)|&\\le L\\int_{\\min(x,x_0)}^{\\max(x,x_0)}|y_1(t)-y_2(t)|\\,dt.\\end{aligned}"
        },
        {
          "kind": "text",
          "value": "On a sufficiently short common interval of radius \\(h\\), the supremum of the difference is bounded by \\(Lh\\) times itself. Choose \\(Lh<1\\); then the supremum is zero. This proves uniqueness locally, assuming existence. Continuation extends uniqueness wherever both solutions remain in the regular domain. Local existence does not imply global existence: a solution may become unbounded or reach a singular point."
        }
      ]
    },
    {
      "id": "ode-logistic",
      "section": 7,
      "type": "Worked example",
      "title": "Nonlinear separable model with two equilibria",
      "scope": "Illustrative supporting application",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "Solve \\(y'=2y(1-y/5),\\ y(0)=1\\). The equilibria are 0 and 5. On the branch \\(0<y<5\\), separate and use partial fractions."
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}\\frac{dy}{y(1-y/5)}&=2\\,dx\\\\ \\left(\\frac1y+\\frac1{5-y}\\right)dy&=2\\,dx\\\\ \\ln\\frac{y}{5-y}&=2x+C\\\\ \\frac{y}{5-y}&=\\frac14e^{2x}\\\\ y(x)&=\\frac5{1+4e^{-2x}}.\\end{aligned}"
        },
        {
          "kind": "text",
          "value": "Verification: with \\(z=4e^{-2x}\\), both the derivative and the right-hand side are \\(10z/(1+z)^2\\). The denominator never vanishes on the real line. As \\(x\\to+\\infty\\), the solution approaches 5; as \\(x\\to-\\infty\\), it approaches 0. The signs of the slope on either side identify 5 as a stable equilibrium. Check constant solutions before dividing; the separated calculation does not generate them."
        }
      ]
    }
  ],
  [
    {
      "id": "exact-factor",
      "section": 9,
      "type": "Worked example",
      "title": "An integrating factor that repairs non-exactness",
      "scope": "Core · Kreyszig 9e §1.4",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "Consider \\(y\\,dx+2x\\,dy=0\\) on \\(x>0\\), with \\(y(1)=2\\). Here \\(M=y\\) and \\(N=2x\\). The cross partials are 1 and 2, so the original form is not exact. Construct an integrating factor depending only on \\(x\\)."
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}\\frac{M_y-N_x}{N}&=-\\frac1{2x}\\\\ \\mu(x)&=e^{-\\frac12\\ln x}=x^{-1/2}\\\\ \\mu M&=yx^{-1/2},\\quad\\mu N=2\\sqrt x\\\\ \\Phi(x,y)&=2y\\sqrt x+h(y).\\end{aligned}"
        },
        {
          "kind": "text",
          "value": "Matching \\(\\Phi_y\\) gives \\(h'=0\\). Initial data yield \\(2y\\sqrt x=4\\), hence \\(y=2/\\sqrt x\\), on \\(x>0\\). Verify using \\(y+2xy'=0\\). Alternatively normalize and solve as a linear homogeneous equation or separate on nonzero branches. All three methods agree. Normalization itself multiplies the equation, so the integrating factor of the normalized linear ODE differs from the factor of the original differential form."
        }
      ]
    },
    {
      "id": "linear-dependence",
      "section": 11,
      "type": "Proof",
      "title": "Continuous dependence on initial data",
      "scope": "Core · Kreyszig 9e §1.5",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "Let \\(y_a,y_b\\) solve the same first-order linear equation with initial values \\(a,b\\) at \\(x_0\\). Their difference satisfies \\(w'+Pw=0\\). Multiply by the integrating factor to obtain"
        },
        {
          "kind": "math",
          "value": "y_a(x)-y_b(x)=(a-b)\\exp\\!\\left[-\\int_{x_0}^x P(t)\\,dt\\right]."
        },
        {
          "kind": "text",
          "value": "This proves uniqueness when \\(a=b\\). If \\(|P|\\le M\\) on a compact interval, the difference is bounded by \\(|a-b|e^{M|x-x_0|}\\). If \\(P>0\\) is constant, initial differences decay forward in time; if \\(P<0\\) they grow. The external forcing cancels out of the difference. This is why stability of a linear forced model is determined by its homogeneous dynamics."
        }
      ]
    }
  ],
  [
    {
      "id": "ode-basis",
      "section": 4,
      "type": "Proof",
      "title": "Independence of exponential-polynomial families",
      "scope": "Core · Kreyszig 9e §§2.1–2.2, 3.1–3.2",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "Write the operator as \\(P(D)\\), \\(D=d/dx\\). For a root \\(r\\) of multiplicity \\(m\\), the functions \\(e^{rx},xe^{rx},\\ldots,x^{m-1}e^{rx}\\) are annihilated by \\((D-r)^m\\), because"
        },
        {
          "kind": "math",
          "value": "(D-r)(e^{rx}v)=e^{rx}v',\\qquad (D-r)^m(e^{rx}v)=e^{rx}v^{(m)}."
        },
        {
          "kind": "text",
          "value": "For independence, suppose a sum of such families for distinct roots vanishes. Apply the product of factors belonging to every other root. Each of those families is killed. On the remaining family \\(e^{rx}v\\), a factor \\(D-s\\) acts on the polynomial as \\(D+(r-s)\\), an invertible map on polynomials of degree below \\(m\\): in the monomial basis its matrix is triangular with nonzero diagonal. Therefore the remaining polynomial vanishes. Repeat for each root. The total number of independent solutions equals the order, which is the dimension by the standard linear existence–uniqueness theorem. For real coefficients, conjugate roots yield a real sine–cosine basis."
        }
      ]
    },
    {
      "id": "ode-resonance-ivp",
      "section": 9,
      "type": "Worked example",
      "title": "Resonant forced response with initial conditions",
      "scope": "Supporting application · Kreyszig 9e §2.8",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "Solve \\(y''+9y=6\\sin3t,\\ y(0)=y'(0)=0\\). The forcing frequency equals the natural frequency. A naive sine or cosine trial lies in the kernel of the homogeneous operator. Multiply a trial by \\(t\\)."
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}y_h&=C_1\\cos3t+C_2\\sin3t\\\\y_p&=At\\cos3t\\\\y_p''+9y_p&=-6A\\sin3t\\\\A&=-1,\\quad C_1=0,\\quad C_2=\\tfrac13\\\\\\boxed{y(t)}&=\\tfrac13\\sin3t-t\\cos3t.\\end{aligned}"
        },
        {
          "kind": "text",
          "value": "Direct differentiation verifies the forcing and both initial conditions. The ideal undamped model exhibits a linearly growing envelope. Real damping and finite forcing duration limit that idealization. Do not confuse the particular solution with the initial-value solution."
        }
      ]
    }
  ],
  [
    {
      "id": "prob-nested",
      "section": 8,
      "type": "Proof",
      "title": "Continuity of probability on nested events",
      "scope": "Supporting result · Ross 10e §2.6",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "If \\(A_1\\subseteq A_2\\subseteq\\cdots\\), define disjoint increments \\(B_1=A_1\\) and \\(B_n=A_n\\setminus A_{n-1}\\). Their union is \\(A=\\bigcup_{n\\ge1}A_n\\). Countable additivity proves"
        },
        {
          "kind": "math",
          "value": "P(A)=\\sum_{n=1}^\\infty P(B_n)=\\lim_{N\\to\\infty}P(A_N)."
        },
        {
          "kind": "text",
          "value": "For decreasing events apply the increasing result to their complements, using total probability one. This distinguishes countably additive probability from purely finite counting. For example, if a component survives each finite time with probability tending to zero, the decreasing event of surviving forever has probability zero."
        }
      ]
    },
    {
      "id": "prob-derangements",
      "section": 13,
      "type": "Worked example",
      "title": "Inclusion–exclusion for forbidden positions",
      "scope": "Supporting counting technique · Ross 10e §§1.2–1.5, 2.4",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "Assign four distinct components to four labelled slots, avoiding each designated slot. Fixing any specified set of \\(k\\) components leaves \\((4-k)!\\) possible arrangements. Apply inclusion–exclusion."
        },
        {
          "kind": "math",
          "value": "N=4!-\\binom41 3!+\\binom42 2!-\\binom43 1!+\\binom44 0!=9."
        },
        {
          "kind": "text",
          "value": "A uniform assignment has success probability \\(9/24=3/8\\). Independent check: the only possible cycle types without fixed points are two disjoint swaps (three possibilities) and a four-cycle (six). Simply subtracting the four single-event counts overcorrects because arrangements can violate more than one restriction."
        }
      ]
    }
  ],
  [
    {
      "id": "conditional-bayes-fault",
      "section": 8,
      "type": "Worked example",
      "title": "Bayesian fault identification",
      "scope": "Core · Ross 10e §§3.2–3.3",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "Two production machines supply 60% and 40% of a batch. Defect rates are 1% and 5%. Select a component from the combined batch and observe a defect. Let \\(M_i\\) denote its source and \\(D\\) the observation. The law of total probability weights each source likelihood by its prior share."
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}P(D)&=0.6(0.01)+0.4(0.05)=0.026\\\\P(M_2\\mid D)&=\\frac{0.4(0.05)}{0.026}=\\frac{10}{13}\\\\P(M_1\\mid D)&=\\frac3{13}.\\end{aligned}"
        },
        {
          "kind": "text",
          "value": "The posterior probabilities sum to one. Machine 2 supplies fewer parts but is the more likely origin after observing a defect. The reverse conditional \\(P(D\\mid M_2)=0.05\\) is not the posterior. If both likelihoods were equal, the posterior would equal the prior."
        }
      ]
    },
    {
      "id": "conditional-independence",
      "section": 11,
      "type": "Counterexample",
      "title": "Pairwise versus mutual independence",
      "scope": "Core · Ross 10e §3.4",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "For two independent fair coin flips, let \\(A\\) be heads on the first, \\(B\\) heads on the second, and \\(C\\) equality of the two outcomes. Each has probability \\(1/2\\). Each pairwise intersection consists of one of the four equally likely outcomes."
        },
        {
          "kind": "math",
          "value": "P(A\\cap B)=P(A\\cap C)=P(B\\cap C)=\\tfrac14,\\qquad P(A\\cap B\\cap C)=\\tfrac14\\ne\\tfrac18."
        },
        {
          "kind": "text",
          "value": "Thus every pair is independent, but the three events are not mutually independent. Given \\(C\\), the flips agree, so \\(P(A\\cap B\\mid C)=1/2\\) while the product of the conditional marginals is \\(1/4\\). Conditioning changes the measure and may change dependence."
        }
      ]
    }
  ],
  [
    {
      "id": "discrete-variance-sum",
      "section": 7,
      "type": "Proof",
      "title": "Variance addition requires uncorrelated terms",
      "scope": "Supporting calculation · Ross 10e §§4.5, 4.9",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "For square-integrable random variables expand the square of the centered sum."
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}\\operatorname{Cov}(X,Y)&=E[(X-EX)(Y-EY)]\\\\ \\operatorname{Var}(X+Y)&=\\operatorname{Var}(X)+\\operatorname{Var}(Y)+2\\operatorname{Cov}(X,Y).\\end{aligned}"
        },
        {
          "kind": "text",
          "value": "Independence gives zero covariance because the expectation of the product factorizes. The converse fails: if \\(X\\) is uniform on \\(\\{-1,0,1\\}\\) and \\(Y=X^2\\), symmetry gives \\(E[X]=E[X^3]=0\\), hence zero covariance, yet \\(Y\\) is determined by \\(X\\). For independent Bernoulli indicators, their variances add to \\(np(1-p)\\). Linearity of expectation does not require independence; variance addition generally does require zero covariance."
        }
      ]
    },
    {
      "id": "poisson-limit",
      "section": 13,
      "type": "Derivation",
      "title": "Rare-event limit of binomial probabilities",
      "scope": "Supporting result · Ross 10e §4.7",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "Let \\(X_n\\sim\\operatorname{Binomial}(n,\\lambda/n)\\) for fixed \\(\\lambda>0\\). For fixed nonnegative integer \\(k\\), expand the mass into factors with simple limits."
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}P(X_n=k)&=\\binom nk(\\lambda/n)^k(1-\\lambda/n)^{n-k}\\\\&=\\frac{\\lambda^k}{k!}\\prod_{j=0}^{k-1}(1-j/n)(1-\\lambda/n)^n(1-\\lambda/n)^{-k}\\\\&\\longrightarrow e^{-\\lambda}\\frac{\\lambda^k}{k!}.\\end{aligned}"
        },
        {
          "kind": "text",
          "value": "The finite product and final fixed-power factor tend to one; the middle exponential tends to \\(e^{-\\lambda}\\). The limiting masses sum to one. For 100 independent parts with defect probability 0.02, the exact zero-defect probability is \\(0.98^{100}\\) and its Poisson approximation is \\(e^{-2}\\). Do not apply this limit to arbitrary dependent counts."
        }
      ]
    }
  ],
  [
    {
      "id": "continuous-moments",
      "section": 8,
      "type": "Derivation",
      "title": "Exponential moments and dimensions",
      "scope": "Core · Ross 10e §5.5",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "The exponential density is \\(\\lambda e^{-\\lambda x}\\) for \\(x\\ge0\\). Integrate by parts, using the vanishing endpoint products and the elementary exponential integral."
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}E[X]&=[-xe^{-\\lambda x}]_0^\\infty+\\int_0^\\infty e^{-\\lambda x}\\,dx=\\frac1\\lambda\\\\ E[X^2]&=[-x^2e^{-\\lambda x}]_0^\\infty+2\\int_0^\\infty xe^{-\\lambda x}\\,dx=\\frac2{\\lambda^2}\\\\ \\operatorname{Var}(X)&=\\frac1{\\lambda^2}.\\end{aligned}"
        },
        {
          "kind": "text",
          "value": "The rate has reciprocal units to the measured variable; mean has the original units and variance squared units. Doubling the rate halves the mean and quarters the variance. The exponential survival function also yields a constant hazard rate: density divided by survival is \\(\\lambda\\)."
        }
      ]
    },
    {
      "id": "continuous-nonmonotone",
      "section": 13,
      "type": "Worked example",
      "title": "Transformation with two inverse branches",
      "scope": "Supporting method · Ross 10e §5.7",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "Let \\(X\\) be uniform on \\([-2,1]\\), and \\(Y=X^2\\). Start with the CDF to avoid missing branches. For \\(0\\le y\\le1\\), the interval \\([-\\sqrt y,\\sqrt y]\\) lies within the support and has length \\(2\\sqrt y\\). For \\(1<y\\le4\\), intersect it with the support to obtain \\([-\\sqrt y,1]\\). Divide lengths by three."
        },
        {
          "kind": "math",
          "value": "F_Y(y)=\\begin{cases}0,&y<0\\\\2\\sqrt y/3,&0\\le y\\le1\\\\(1+\\sqrt y)/3,&1<y\\le4\\\\1,&y>4.\\end{cases}"
        },
        {
          "kind": "math",
          "value": "f_Y(y)=\\begin{cases}1/(3\\sqrt y),&0<y<1\\\\1/(6\\sqrt y),&1<y<4\\\\0,&\\text{otherwise}.\\end{cases}"
        },
        {
          "kind": "text",
          "value": "The density integrates to \\(2/3+1/3=1\\); its singularity at zero is integrable. Values assigned at isolated points do not affect continuous probabilities. A single inverse branch would undercount the mass for \\(y<1\\)."
        }
      ]
    }
  ],
  [
    {
      "id": "balance-varying-area",
      "section": 8,
      "type": "Derivation",
      "title": "Conservation in a variable-area channel",
      "scope": "Core modelling · original example",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "A stationary channel has positive area \\(A(x)\\), concentration \\(c(x,t)\\) uniform across each section, axial velocity \\(v\\), diffusivity \\(D>0\\) and volumetric source \\(r\\). Stored amount per unit axial length is \\(Ac\\), not \\(c\\). Total axial flux combines advection and diffusion."
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}J&=A(vc-Dc_x)\\\\ \\frac{d}{dt}\\int_a^b Ac\\,dx&=J(a,t)-J(b,t)+\\int_a^b Ar\\,dx\\\\ (Ac)_t+\\partial_x[A(vc-Dc_x)]&=Ar.\\end{aligned}"
        },
        {
          "kind": "text",
          "value": "When \\(A,v,D\\) are constant, divide by \\(A\\) to obtain \\(c_t+vc_x=Dc_{xx}+r\\). If they vary, preserve the divergence form until applying the product rule. Flux \\(J\\) has units mass/time; every term of the local equation has units mass/(length·time). Boundary values or fluxes must be supplied separately."
        }
      ]
    },
    {
      "id": "balance-momentum",
      "section": 14,
      "type": "Engineering application",
      "title": "Momentum balance for an elastic bar",
      "scope": "Illustrative mechanical model · Strauss 2e §1.3",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "A slender bar of area \\(A\\) and mass density \\(\\rho\\) has axial displacement \\(u(x,t)\\). Assume small strain, linear elasticity \\(\\sigma=Eu_x\\), Young's modulus \\(E>0\\), and external body-force density \\(b\\). The momentum rate equals the difference of end forces plus the integrated body force."
        },
        {
          "kind": "math",
          "value": "\\rho A u_{tt}=(A\\sigma)_x+Ab,\\qquad \\rho u_{tt}=E u_{xx}+b\\quad\\text{(constant }A,E\\text{)}."
        },
        {
          "kind": "text",
          "value": "Momentum balance is a conservation statement; the stress–strain relation is the constitutive law. With \\(b=0\\), the wave speed is \\(\\sqrt{E/\\rho}\\), which has units length/time. If \\(E\\) varies with position, the stress derivative includes \\(E_xu_x\\). Dropping it changes the physical model."
        }
      ]
    }
  ],
  [
    {
      "id": "pde-characteristics",
      "section": 4,
      "type": "Worked example",
      "title": "Characteristic coordinates for a hyperbolic PDE",
      "scope": "Supporting method · Strauss 2e §1.6",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "Consider \\(u_{xx}+4u_{xy}+3u_{yy}=0\\). The discriminant is \\(4-3=1>0\\). Its constant-coefficient principal operator factors as"
        },
        {
          "kind": "math",
          "value": "(\\partial_x+\\partial_y)(\\partial_x+3\\partial_y)u=0."
        },
        {
          "kind": "text",
          "value": "Let \\(\\xi=y-x,\\ \\eta=y-3x\\). The Jacobian determinant is 2. Writing \\(u(x,y)=U(\\xi,\\eta)\\), the chain rule gives \\(\\partial_x=-\\partial_\\xi-3\\partial_\\eta\\) and \\(\\partial_y=\\partial_\\xi+\\partial_\\eta\\). The first factor is \\(-2\\partial_\\eta\\) and the second \\(2\\partial_\\xi\\)."
        },
        {
          "kind": "math",
          "value": "-4U_{\\xi\\eta}=0\\quad\\Longrightarrow\\quad u(x,y)=F(y-x)+G(y-3x)."
        },
        {
          "kind": "text",
          "value": "This is the local general twice-differentiable solution. Variable coefficients need greater care because derivatives also act on coordinate-dependent coefficients. The two characteristic directions are the geometric signature of hyperbolicity."
        }
      ]
    },
    {
      "id": "pde-wave-uniqueness",
      "section": 16,
      "type": "Proof",
      "title": "Uniqueness of fixed-end wave evolution",
      "scope": "Core supporting result · Strauss 2e §§2.1–2.2",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "Let \\(w\\) be the difference of two smooth wave solutions with the same fixed-end boundary values, initial displacement and velocity. Then \\(w\\) has homogeneous data. The energy is nonnegative and initially zero."
        },
        {
          "kind": "math",
          "value": "E(t)=\\frac12\\int_0^L(w_t^2+c^2w_x^2)\\,dx,\\qquad E'(t)=c^2[w_tw_x]_0^L=0."
        },
        {
          "kind": "text",
          "value": "Since \\(w=0\\) identically on the endpoints, \\(w_t=0\\) there. The energy stays zero, so both \\(w_t,w_x\\) vanish everywhere by continuity and nonnegativity. The constant difference is zero by the initial or boundary data. This proves uniqueness, not existence. Both initial displacement and velocity are needed because both contribute to initial energy."
        }
      ]
    }
  ],
  [
    {
      "id": "harmonic-rectangle",
      "section": 13,
      "type": "Worked example",
      "title": "Steady harmonic field in a rectangle",
      "scope": "Core PDE application · Strauss 2e §6.2",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "Solve \\(u_{xx}+u_{yy}=0\\) on \\(0<x<L,\\ 0<y<H\\), zero on the bottom and both vertical sides, and \\(u(x,H)=T_0\\sin(\\pi x/L)\\). Set \\(k=\\pi/L\\). The side boundaries suggest a sine factor."
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}u&=\\sin(kx)Y(y)\\\\Y''-k^2Y&=0\\\\Y(y)&=A\\sinh(ky)+B\\cosh(ky)\\\\Y(0)=0&\\Rightarrow B=0,\\quad Y(H)=T_0\\Rightarrow A=\\frac{T_0}{\\sinh(kH)}.\\end{aligned}"
        },
        {
          "kind": "math",
          "value": "\\boxed{u(x,y)=T_0\\sin\\frac{\\pi x}{L}\\frac{\\sinh(\\pi y/L)}{\\sinh(\\pi H/L)}}"
        },
        {
          "kind": "text",
          "value": "Verify the four edges and the PDE: the two second derivatives are \\(-k^2u\\) and \\(+k^2u\\). Dirichlet uniqueness establishes this as the only classical solution. General top data can be expanded in a sine series; high-frequency modes decay faster away from the top boundary."
        }
      ]
    },
    {
      "id": "harmonic-mean-value",
      "section": 18,
      "type": "Proof",
      "title": "Mean value property on a disk",
      "scope": "Supporting result · Strauss 2e §6.1",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "Let \\(u\\) be harmonic on a neighborhood of the closed disk of radius \\(r\\) centered at \\(x_0\\). Define \\(M(r)=(2\\pi)^{-1}\\int_0^{2\\pi}u(x_0+r e_\\theta)\\,d\\theta\\). Differentiate; radial derivative is the outward normal derivative and arclength is \\(r\\,d\\theta\\)."
        },
        {
          "kind": "math",
          "value": "M'(r)=\\frac1{2\\pi r}\\int_{\\partial B_r}\\partial_n u\\,ds=\\frac1{2\\pi r}\\int_{B_r}\\Delta u\\,dA=0."
        },
        {
          "kind": "text",
          "value": "The average is independent of radius. By continuity its limit as \\(r\\to0\\) is \\(u(x_0)\\), proving the circular mean value property. An interior maximum must then propagate to every sufficiently small surrounding circle. Connectedness gives the strong maximum principle. This argument requires harmonicity, not a general nonzero Poisson source."
        }
      ]
    }
  ],
  [
    {
      "id": "mixed-eigenvalues",
      "section": 16,
      "type": "Worked example",
      "title": "Mixed endpoints yield half-integer modes",
      "scope": "Supporting boundary example · Strauss 2e §§4.1–4.3",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "Solve \\(-X''=\\lambda X\\) with \\(X(0)=0\\) and \\(X'(L)=0\\). Integration by parts gives \\(\\lambda\\int X^2=\\int(X')^2>0\\) for a nontrivial eigenfunction, so only positive eigenvalues are possible."
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}X(x)&=B\\sin(\\sqrt\\lambda x)\\\\X'(L)&=B\\sqrt\\lambda\\cos(\\sqrt\\lambda L)=0\\\\\\lambda_n&=((n+\\tfrac12)\\pi/L)^2,\\qquad n=0,1,\\ldots.\\end{aligned}"
        },
        {
          "kind": "text",
          "value": "The squared norm of each sine mode is \\(L/2\\), since its double-frequency endpoint phase has zero sine. Orthogonality follows from the Wronskian argument. Heat solutions are sums of these modes with factors \\(e^{-\\alpha\\lambda_n t}\\). Derive eigenvalues from the actual boundary conditions; they need not be integer squares."
        }
      ]
    },
    {
      "id": "modal-forcing",
      "section": 21,
      "type": "Derivation",
      "title": "Modal equations with distributed sources",
      "scope": "Supporting extension · Strauss 2e §§3.3, 5.6",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "For \\(u_t-\\alpha u_{xx}=q(x,t)\\) with zero endpoint values, expand \\(u=\\sum b_n(t)X_n(x)\\) and project onto the sine eigenfunctions. Sufficient regularity justifies differentiation and integration."
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}b_n'+\\alpha\\lambda_n b_n&=q_n(t)\\\\q_n(t)&=\\frac2L\\int_0^Lq(x,t)X_n(x)\\,dx\\\\b_n(t)&=e^{-\\alpha\\lambda_nt}b_n(0)+\\int_0^te^{-\\alpha\\lambda_n(t-\\tau)}q_n(\\tau)\\,d\\tau.\\end{aligned}"
        },
        {
          "kind": "text",
          "value": "This is the linear integrating-factor solution from Chapter 2. Initial modes decay; the integral accumulates source response. For constant \\(q_n\\), the coefficient approaches \\(q_n/(\\alpha\\lambda_n)\\), consistent with steady Poisson balance. This connects conservation, Fourier projections and ODE methods."
        }
      ]
    }
  ],
  [
    {
      "id": "fourier-decay",
      "section": 12,
      "type": "Proof",
      "title": "Smoothness and Fourier coefficient decay",
      "scope": "Supporting result · Kreyszig 9e §§11.1–11.6; Strauss 2e §5.4",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "Let \\(f\\) be continuously differentiable and \\(2L\\)-periodic. For \\(n\\ne0\\), integrate its complex Fourier coefficient by parts. The boundary term vanishes because endpoint values agree and both exponential factors are \\((-1)^n\\)."
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}c_n(f)&=\\frac1{2L}\\int_{-L}^L f(x)e^{-ik_nx}\\,dx\\\\&=\\frac{c_n(f')}{ik_n},\\qquad k_n=n\\pi/L.\\end{aligned}"
        },
        {
          "kind": "text",
          "value": "Therefore \\(|c_n(f)|\\le\\|f'\\|_1/(2L|k_n|)\\). If \\(f\\) is twice continuously differentiable and \\(f'\\) is periodic, repeat to get a \\(1/n^2\\) bound. Absolute and uniform convergence follow by comparison with the reciprocal-square series and the Weierstrass M-test; completeness identifies the limit with the continuous function. Endpoint jumps leave a nonzero boundary term and can slow decay."
        }
      ]
    },
    {
      "id": "fourier-square",
      "section": 17,
      "type": "Worked example",
      "title": "Square wave and Parseval check",
      "scope": "Core Fourier calculation",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "Let \\(f=1\\) on \\(0<x<\\pi\\) and \\(f=-1\\) on \\(-\\pi<x<0\\), extended periodically. Odd parity eliminates all cosine coefficients."
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}b_n&=\\frac2\\pi\\int_0^\\pi\\sin(nx)\\,dx=\\frac{2(1-(-1)^n)}{\\pi n}\\\\f(x)&\\sim\\frac4\\pi\\sum_{j=0}^\\infty\\frac{\\sin((2j+1)x)}{2j+1}.\\end{aligned}"
        },
        {
          "kind": "text",
          "value": "At each jump the series converges to zero. Parseval gives \\(2=(16/\\pi^2)\\sum_{j\\ge0}(2j+1)^{-2}\\), hence the sum of positive odd reciprocal squares is \\(\\pi^2/8\\). The interactive plot uses this finite partial sum; more harmonics improve mean-square approximation while the local Gibbs overshoot persists."
        }
      ]
    }
  ],
  [
    {
      "id": "fourier-gaussian-heat",
      "section": 21,
      "type": "Worked example",
      "title": "Diffusion of a normalized Gaussian",
      "scope": "Core transform application · Strauss 2e §12.3; Kreyszig 9e §12.6",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "Let \\(u_t=\\alpha u_{xx}\\) on the whole line, and \\(f(x)=M(2\\pi\\sigma_0^2)^{-1/2}e^{-x^2/(2\\sigma_0^2)}\\), where \\(M,\\sigma_0>0\\). Its Fourier transform is \\(Me^{-\\sigma_0^2k^2/2}\\). Multiplication by the heat multiplier combines quadratic exponents."
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}\\widehat u(k,t)&=M\\exp[-(\\sigma_0^2+2\\alpha t)k^2/2]\\\\\\sigma_t^2&=\\sigma_0^2+2\\alpha t\\\\u(x,t)&=\\frac{M}{\\sqrt{2\\pi\\sigma_t^2}}\\exp\\!\\left(-\\frac{x^2}{2\\sigma_t^2}\\right).\\end{aligned}"
        },
        {
          "kind": "text",
          "value": "The integral remains \\(M\\); variance grows linearly and the peak decreases as \\(1/\\sigma_t\\). At \\(t=0\\), recover the initial Gaussian. An alternative derivation substitutes a Gaussian with time-dependent width into the PDE and compares powers of \\(x\\); the transform method needs no ansatz and extends to arbitrary integrable initial profiles."
        }
      ]
    },
    {
      "id": "fourier-phase",
      "section": 14,
      "type": "Important observation",
      "title": "Magnitude does not determine spatial location",
      "scope": "Core interpretation",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "A real even pulse centered at zero has a real even Fourier transform. Moving it by \\(a\\) multiplies the transform by \\(e^{-ika}\\), whose magnitude is one."
        },
        {
          "kind": "math",
          "value": "\\left|\\widehat{f(\\cdot-a)}(k)\\right|=|\\widehat f(k)|."
        },
        {
          "kind": "text",
          "value": "Magnitude alone cannot recover location: phase carries translation information. If \\(f\\) is real, conjugating the defining integral gives \\(\\widehat f(-k)=\\overline{\\widehat f(k)}\\), ensuring real inverse reconstruction. A transform of a real even function should have zero imaginary part; this is a quick correctness check."
        }
      ]
    }
  ],
  [
    {
      "id": "laplace-repeated-poles",
      "section": 18,
      "type": "Worked example",
      "title": "Repeated poles and inverse verification",
      "scope": "Core · Kreyszig 9e §§6.1–6.4",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "Invert \\(F(s)=(2s+5)/[(s+1)^2(s+3)]\\). Include both powers of the repeated factor. Multiply by the denominator and evaluate at \\(s=-1,-3\\); compare the quadratic coefficient."
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}F(s)&=\\frac A{s+1}+\\frac B{(s+1)^2}+\\frac C{s+3}\\\\2s+5&=A(s+1)(s+3)+B(s+3)+C(s+1)^2\\\\3&=2B,\\qquad -1=4C,\\qquad A+C=0.\\end{aligned}"
        },
        {
          "kind": "math",
          "value": "\\boxed{f(t)=\\tfrac14e^{-t}+\\tfrac32te^{-t}-\\tfrac14e^{-3t}}"
        },
        {
          "kind": "text",
          "value": "The common convergence half-plane is \\(\\operatorname{Re}s>-1\\). Verify by transforming each term and recombining the fractions. A repeated pole introduces a polynomial times an exponential, paralleling repeated roots in Chapter 3."
        }
      ]
    },
    {
      "id": "laplace-impulse-response",
      "section": 22,
      "type": "Derivation",
      "title": "Causal response of a first-order system",
      "scope": "Core application · Kreyszig 9e §§6.2, 6.5",
      "kind": "component",
      "blocks": [
        {
          "kind": "text",
          "value": "For \\(y'+ay=f(t)\\), \\(a>0,\\ y(0)=y_0\\), transform in time and separate the initial-value contribution from the forcing."
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}(s+a)Y&=F+y_0\\\\Y&=\\frac{y_0}{s+a}+\\frac{F}{s+a}\\\\y(t)&=y_0e^{-at}+\\int_0^te^{-a(t-\\tau)}f(\\tau)\\,d\\tau.\\end{aligned}"
        },
        {
          "kind": "text",
          "value": "The causal kernel \\(e^{-at}H(t)\\) is the unit impulse response in the distributional model. Differentiate the integral by Leibniz's rule: its derivative is \\(f(t)\\) minus \\(a\\) times itself. This verifies the original equation independently. For constant input \\(F_0\\), the solution tends to \\(F_0/a\\); for zero input it decays. The same expression appears in integrating factors and modal heat equations."
        }
      ]
    }
  ]
];
