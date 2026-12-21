export const tutoringRevision=[{
 title:'ODE mastery · connect Chapters 1–3',
 sections:[
 {title:'Choose a method from the structure',text:String.raw`First identify the highest derivative and the domain. For a first-order equation, test separation \(y'=f(x)g(y)\) and retain zeros of g. For an exact form, test \(M_y=N_x\) on a suitable region and find a potential. If not exact, try a justified integrating factor. For a regular linear equation \(y'+Py=Q\), use \(\mu=e^{\int P}\). For Bernoulli powers, use \(v=y^{1-n}\) on an invertible branch. For higher-order constant coefficients, obtain the characteristic modes with multiplicity, choose a particular-solution method, and impose initial data on the complete solution.`},
 {title:'Proof strategies worth reproducing',text:String.raw`Separation: apply the chain rule to an antiderivative of 1/g and use the inverse function theorem. Exactness: construct a potential using coordinate-path integrals and differentiate. Linear uniqueness: subtract solutions and multiply by the integrating factor. Repeated roots: prove the operator shift identity and apply nilpotence of differentiation on low-degree polynomials. Abel’s identity: differentiate the Wronskian and substitute the homogeneous ODE. Variation of parameters: impose the auxiliary constraint and solve the resulting two-by-two linear system.`},
 {title:'Engineering interpretation and checks',text:String.raw`An absolute constant rate gives a line; a constant fractional rate gives exponential evolution; a state-dependent fractional rate can give saturation. A first-order linear model separates the initial transient from accumulated forcing. A second-order mechanical model requires position and velocity. In an unforced damped oscillator \(\mathcal E'=-c(x')^2\), not necessarily a monotone displacement. Check dimensions, initial data, admissible branch, maximal interval and direct substitution. A finite pole can occur despite a smooth slope field; a forcing can be undefined even when a closed-form candidate is finite nearby.`}
 ],
 challenge:{question:String.raw`Solve \(y'+y=y^2,\ y(0)=2\) in two ways, state the maximal interval, and explain why linearity after substitution does not imply global existence of y.`,hint:'Compare separation with v=1/y; locate the zero of v.',answer:String.raw`Separation gives \(\ln|(y-1)/y|=t+C\), with positive ratio 1/2 initially. Thus \((y-1)/y=e^t/2\). The substitution gives \(v'-v=-1,\ v(0)=1/2\), hence \(v=1-e^t/2\), agreeing with separation. Therefore \(y=(1-e^t/2)^{-1}\) on \((-\infty,\ln2)\). The transformed v exists for all real time but its zero prevents inversion; the original solution diverges at that endpoint.`}
}];

tutoringRevision.push({
  "title": "Probability mastery · connect Chapters 4–6",
  "sections": [
    {
      "title": "Construct the experiment",
      "text": "Start with the elementary outcomes and their weights; only count favorable outcomes divided by total when equiprobability is justified. Derive combinations by dividing ordered selections by the constant number of orderings. Partition by disjoint events, use inclusion–exclusion for overlap, and test sharp intersection bounds before accepting a joint model."
    },
    {
      "title": "Condition, mix and update",
      "text": "For \\(P(B)>0\\), \\(P(A\\mid B)=P(A\\cap B)/P(B)\\). The chain rule works without independence. Total probability sums joint masses over a partition; Bayes divides the selected joint mass by that sum. Check independence by products, not by a verbal claim that experiments are separate. Pairwise independence does not imply mutual independence; conditioning or hidden mixtures can change dependence."
    },
    {
      "title": "Choose a count or waiting law",
      "text": "The binomial law models a fixed number of independent trials at a common success rate; the hypergeometric law describes uniform sampling without replacement; Poisson is a rare-event count model; geometric counts trials through first success. Derive moments using indicators or factorial moments. Expectation is linear without independence, variance generally includes covariance. The mean minimizes squared constant prediction loss."
    }
  ],
  "challenge": {
    "question": "A batch is produced in mode H with probability 1/4, otherwise in mode L. Conditional on mode, two devices fail independently with probabilities 0.2 and 0.02 respectively. Find the count distribution, the posterior of H given one failure, and the variance of the count. Explain why a binomial law using the marginal failure rate is wrong.",
    "hint": "Mix the two conditional binomial laws; calculate E[X] and E[X²] from the mixed masses.",
    "answer": "The masses at 0,1,2 are \\(0.25(0.8)^2+0.75(0.98)^2=0.8803\\), \\(0.25(0.32)+0.75(0.0392)=0.1094\\), and \\(0.25(0.04)+0.75(0.0004)=0.0103\\). They sum to one. Bayes gives \\(0.08/0.1094=400/547\\). The mean is \\(0.1094+2(0.0103)=0.13\\), second moment \\(0.1094+4(0.0103)=0.1506\\), variance \\(0.1506-0.13^2=0.1337\\). The marginal rate is 0.065, but the joint failure probability 0.0103 exceeds \\(0.065^2\\); the common mode induces dependence."
  }
});

tutoringRevision.push({
  "title": "Continuous probability to PDE mastery · Chapters 7–9",
  "sections": [
    {
      "title": "Probability density and transport",
      "text": "An absolutely continuous probability law has nonnegative density of integral one. Interval probabilities are integrals, not density heights. The exponential survival law solves a first-order decay ODE; a Gaussian profile spreads under heat evolution, with variance increasing by \\(2\\alpha t\\). A probability density and a conserved physical density use the same integration logic, though their units and normalization differ."
    },
    {
      "title": "Conservation to governing equations",
      "text": "Write inventory before differentiating. For a fixed volume, outward flux subtracts from inventory, giving \\(u_t+\\nabla\\cdot J=s\\) after localization. A closure such as \\(J=-D\\nabla u\\) gives diffusion. The derivative acts on the entire flux; spatially varying conductivity or cross-section must remain inside the derivative. Momentum balance for a string instead gives \\(u_{tt}=c^2u_{xx}\\)."
    },
    {
      "title": "Classification and proof methods",
      "text": "For principal part \\(Au_{xx}+2Bu_{xy}+Cu_{yy}\\), classify by \\(B^2-AC\\) with nonzero principal matrix. Derive characteristics by the chain rule; use d'Alembert's formula for whole-line waves. Heat modes decay like \\(e^{-\\alpha k^2t}\\); wave modes oscillate. Prove uniqueness by subtracting solutions and deriving a nonnegative energy identity with the correct boundary terms."
    }
  ],
  "challenge": {
    "question": "On \\(0<x<\\pi\\), a field initially equals \\(2\\sin x+\\sin3x\\). Compare the solutions of \\(u_t=2u_{xx}\\) and \\(u_{tt}=4u_{xx}\\) with fixed zero endpoints; the wave has zero initial velocity. Compute the quadratic heat energy and the wave energy, and prove their stated time behavior.",
    "hint": "Evolve each sine separately. Orthogonality removes cross terms in the spatial integrals.",
    "answer": "The heat solution is \\(2e^{-2t}\\sin x+e^{-18t}\\sin3x\\), with quadratic energy \\(E=\\frac\\pi4(4e^{-4t}+e^{-36t})\\). Its derivative is negative and equals \\(-2\\int u_x^2\\). The wave solution is \\(2\\cos2t\\sin x+\\cos6t\\sin3x\\). For \\(c=2\\), its mechanical energy is \\(\\frac12\\int(u_t^2+4u_x^2)=\\pi(4+9)=13\\pi\\); kinetic and elastic terms add using \\(\\sin^2+\\cos^2=1\\). Both satisfy zero endpoints; heat needs one initial profile while wave also matches zero initial velocity. Orthogonality proves the integrals, and the integration-by-parts identities establish the general energy laws."
  }
});

tutoringRevision.push({
  "title": "Boundary and spectral mastery · Chapters 10–12",
  "sections": [
    {
      "title": "Choose the boundary operator",
      "text": "Dirichlet specifies field values, Neumann normal derivatives, Robin a linear combination. Derive outward signs before using a flux law. For Laplace problems, mean-value and energy arguments prove uniqueness under Dirichlet data; pure Neumann requires compatibility and leaves an additive constant."
    },
    {
      "title": "Separate and project",
      "text": "For heat or wave problems, solve \\(-X''=\\lambda X\\) with homogeneous spatial conditions before finding time amplitudes. Check negative, zero and positive eigenvalues. Distinct eigenfunctions are orthogonal by integration by parts; project initial data to obtain coefficients. Heat decays exponentially by eigenvalue; wave oscillates and needs velocity coefficients. Lift nonzero boundary data first."
    },
    {
      "title": "Understand convergence",
      "text": "Fourier coefficients minimize finite squared-integral error; completeness gives convergence in that norm. For piecewise smooth periodic data, pointwise convergence gives the average at jumps. Gibbs overshoot persists locally while the residual norm decreases. Choose sine or cosine half-range expansions using the boundary conditions, and check the regularity of the extension."
    }
  ],
  "challenge": {
    "question": "On \\(0<x<\\pi\\), solve \\(u_t=\\alpha u_{xx}\\) with insulated ends and initial field \\(u(x,0)=x\\). Explain the nonzero steady limit and derive the rate of decay of the first nonconstant term.",
    "hint": "Use the half-range cosine coefficients of the ramp, keeping the constant term.",
    "answer": "The mean coefficient is \\(a_0/2=\\pi/2\\). The remaining coefficients are \\(a_n=2[(-1)^n-1]/(\\pi n^2)\\), so \\(u=\\pi/2-\\frac4\\pi\\sum_{n\\text{ odd}>0}n^{-2}e^{-\\alpha n^2t}\\cos nx\\). Each positive-time derivative vanishes at the endpoints; the initial series converges uniformly to the ramp. Its initial derivative does not satisfy insulation at the corners, so derivative continuity there is not asserted. The constant survives because its eigenvalue is zero and the integral of u is conserved. The leading transient is \\(-4e^{-\\alpha t}\\cos x/\\pi\\); the remaining modes decay at least as fast as \\(e^{-9\\alpha t}\\)."
  }
});

tutoringRevision.push({
  "title": "Integral-transform mastery · Chapters 13–14",
  "sections": [
    {
      "title": "Fourier: space, symmetry and convolution",
      "text": "Use the stated convention \\(F(k)=\\int f(x)e^{-ikx}dx\\), inverse factor \\(1/(2\\pi)\\). A spatial shift changes phase, scaling changes width, and a second derivative multiplies by \\(-k^2\\) if boundary contributions vanish. Convolution corresponds to multiplication; check zero-frequency mass and dimensions. Whole-line heat evolution is Gaussian convolution, while half-line boundaries select odd or even reflection."
    },
    {
      "title": "Laplace: time, initial conditions and causality",
      "text": "The unilateral transform uses \\(e^{-st}\\) on nonnegative time and a suitable convergence half-plane. Integrating by parts produces initial-value corrections. Distinguish s-shifting \\(F(s-a)\\) from time delay \\(e^{-as}F(s)\\). Include every repeated-pole term in partial fractions. Causal convolution integrates only from zero to t, and bounded switched inputs preserve state continuity."
    },
    {
      "title": "Pick the method by the mathematical problem",
      "text": "Finite spatial domains with homogeneous boundary conditions usually favor eigenfunction expansion. Whole-line spatial IVPs favor Fourier transforms. Boundary-driven time evolution may favor Laplace transformation. In each method verify initial data, boundary data, the PDE or ODE and relevant convergence. A formal inverse transform is not itself a complete existence proof."
    }
  ],
  "challenge": {
    "question": "A whole-line heat field has initial normalized Gaussian of variance 2 and diffusivity 3. Find its transform and variance after time t. Separately, solve \\(y'+2y=H(t-1)-H(t-4)\\), y(0)=0, and explain why the response does not vanish immediately at t=4.",
    "hint": "Use the heat spectral multiplier for the first problem and the delayed first-order step response for the second.",
    "answer": "The initial Fourier transform is \\(e^{-k^2}\\), so the evolved transform is \\(e^{-(1+3t)k^2}\\). Inversion gives a normalized Gaussian of variance \\(2+6t\\), mass one. The second problem has \\(Y=(e^{-s}-e^{-4s})/[s(s+2)]\\). Hence \\(y=\\tfrac12H(t-1)(1-e^{-2(t-1)})-\\tfrac12H(t-4)(1-e^{-2(t-4)})\\). At t=4 the state equals \\((1-e^{-6})/2\\); after switch-off it decays as that value times \\(e^{-2(t-4)}\\). The bounded input changes the derivative but does not cause an instantaneous state jump."
  }
});
