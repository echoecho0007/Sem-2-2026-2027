import {lesson as L} from '../book/author.mjs';
const data=[
  {
    "id": "separation-spectrum",
    "section": 5,
    "title": "Session 1 · Boundary conditions create a discrete spectrum",
    "body": "\n### Think of a separated solution as one independent motion\n\nA string fixed at both ends cannot vibrate in an arbitrary pure sinusoidal spatial shape. At every time the displacement must vanish at the endpoints. This restricts its allowed spatial wavelengths. The same restriction appears in a heated rod with fixed zero temperature deviation at both ends, although its time evolution is entirely different.\n\nFor the heat equation \\(u_t=\\alpha u_{xx}\\) on \\(0<x<L\\), seek a nonzero product \\(u=X(x)T(t)\\). Substituting gives \\(XT'=\\alpha X''T\\). Where the product is nonzero, divide to obtain \\(T'/(\\alpha T)=X''/X\\). The left side depends only on time, the right only on position. Varying one variable while holding the other fixed proves that their common value is a constant. Denote it by \\(-\\lambda\\). The separated equations are\n\n$$\n-X''=\\lambda X,\\qquad T'=-\\alpha\\lambda T.\n$$\n\nThis sign convention is convenient because the fixed-end spatial eigenvalues will be positive. The eigenvalue is not a freely adjustable integration constant after boundary conditions are imposed. A nontrivial spatial solution must satisfy both homogeneous endpoint conditions.\n\n### Examine every sign of the eigenvalue\n\nFor fixed zero endpoints, \\(X(0)=X(L)=0\\). If \\(\\lambda=0\\), the spatial solution is linear. Both endpoints force both coefficients to zero, so no nonzero mode exists. If \\(\\lambda=-\\mu^2<0\\), with μ positive, the spatial solution is a combination of sinh and cosh. The first endpoint eliminates the cosh term; the second forces the remaining coefficient to zero because sinh(μL) is nonzero.\n\nFor \\(\\lambda=k^2>0\\), the general solution is \\(A\\cos kx+B\\sin kx\\). The first endpoint gives A=0. To retain B nonzero, \\(\\sin kL=0\\), so \\(k=n\\pi/L\\) with positive integer n. The spatial eigenfunctions and eigenvalues are therefore\n\n$$\nX_n(x)=\\sin(n\\pi x/L),\\qquad \\lambda_n=(n\\pi/L)^2.\n$$\n\nThe first mode spans the entire interval with one half-wave. Mode n has n half-waves and n−1 interior nodes. Its wavelength is \\(2L/n\\). Larger n means finer spatial variation and greater curvature.\n\n### A second proof excludes negative eigenvalues\n\nMultiply the spatial equation by X and integrate over the rod. Integration by parts, using zero endpoint values, gives\n\n$$\n\\lambda\\int_0^L X^2\\,dx=\\int_0^L (X')^2\\,dx.\n$$\n\nFor a nonzero real X the denominator is strictly positive. The numerator cannot vanish unless X is constant; zero endpoints would then make X identically zero. Thus λ is strictly positive. This energy proof is useful in exams because it excludes the zero and negative cases without explicitly solving each ODE. The direct sign analysis still explains which functional shapes were eliminated.\n\n### Change the boundary and change the spectrum\n\nWith insulated ends \\(X'(0)=X'(L)=0\\), the constant mode is now allowed: λ=0 and X=1. The positive modes are \\(\\cos(n\\pi x/L)\\). For one fixed and one insulated endpoint, \\(X(0)=0\\), \\(X'(L)=0\\), the sine remains, but \\(\\cos kL=0\\), giving \\(k=(n-\\tfrac12)\\pi/L\\) for n≥1. These eigenvalues are not the same as those of two fixed endpoints.\n\nUse the spectrum explorer to switch among these three boundary types, change the length and select a mode. Check which endpoints have zero value and which have zero slope. The constant insulated mode has zero curvature and does not decay under heat evolution. The explorer numbers its modes from zero for insulation and from one for the other cases; changing boundary type changes the interpretation of mode zero.\n\nA common error is to impose a boundary condition on the time factor rather than on the spatial factor. If the time factor were identically zero the entire solution would be trivial. Nontrivial product modes must instead satisfy the spatial endpoint restrictions.\n",
    "explorer": "boundarySpectrum",
    "checkpoints": [
      {
        "question": "Why is λ=0 excluded for two fixed zero ends but allowed for two insulated ends?",
        "choices": [
          "A nonzero constant satisfies zero derivatives but not zero values.",
          "Heat equations never admit zero eigenvalues.",
          "The sign of diffusivity changes."
        ],
        "correct": 0,
        "feedback": [
          "Correct: the boundary conditions determine the admissible constant mode.",
          "Insulation admits a constant spatial mode.",
          "The spatial eigenproblem changes, not the diffusivity."
        ]
      }
    ]
  },
  {
    "id": "projection-orthogonality",
    "section": 10,
    "title": "Session 2 · Orthogonality isolates independent amplitudes",
    "body": "\n### A continuous analogue of resolving a vector into components\n\nIn elementary linear algebra, the component of a vector along an orthogonal basis direction is obtained by taking a dot product and dividing by the squared norm. For functions on an interval the integral of their product serves as a dot product. The Fourier coefficient is exactly the corresponding projection.\n\nLet X_m and X_n satisfy \\(-X_m''=\\lambda_mX_m\\), \\(-X_n''=\\lambda_nX_n\\) with the same homogeneous fixed-end conditions. Multiply the first equation by X_n, the second by X_m and subtract. Integrating gives\n\n$$\n(\\lambda_m-\\lambda_n)\\int_0^L X_mX_n\\,dx\n=[X_mX_n'-X_m'X_n]_0^L.\n$$\n\nThe endpoint expression vanishes because both functions vanish there. Distinct eigenvalues therefore imply zero integral of their product. The same cancellation holds when both satisfy homogeneous Neumann conditions, or the same homogeneous separated Robin condition at each end. This derivation explains why orthogonality belongs to the boundary-value operator, not merely to familiar sine identities.\n\nFor sine modes the squared norm is L/2, as follows from \\(\\sin^2\\theta=(1-\\cos2\\theta)/2\\). If the initial profile f has a suitable expansion, multiplying it by the mth sine and integrating yields\n\n$$\nb_m=\\frac2L\\int_0^Lf(x)\\sin(m\\pi x/L)\\,dx.\n$$\n\nThis coefficient formula follows from orthogonality. The existence of an expansion converging to f in a specified sense is a separate theorem about completeness. Orthogonal functions alone do not automatically span every possible profile; for the sine and cosine families on an interval, the relevant completeness theorem is standard and is cited here.\n\n### Work an initial profile with infinitely many modes\n\nLet L=π and \\(f(x)=x(\\pi-x)\\). It vanishes at both ends. Compute the sine coefficients by integrating twice by parts. Because f vanishes at both endpoints, the first boundary term is zero. The second integration produces a sine boundary term, also zero. The remaining integral is\n\n$$\nb_n=-\\frac2{\\pi n^2}\\int_0^\\pi f''(x)\\sin nx\\,dx\n=\\frac4{\\pi n^3}[1-(-1)^n].\n$$\n\nOnly odd modes appear, with amplitudes \\(8/(\\pi n^3)\\). The symmetry \\(f(\\pi-x)=f(x)\\) explains the disappearance of even modes: reflection multiplies the nth sine by \\((-1)^{n+1}\\). An even n would make the projection integral equal its negative.\n\nFor the heat equation the solution becomes\n\n$$\nu(x,t)=\\sum_{n=1}^\\infty b_ne^{-\\alpha n^2t}\\sin nx.\n$$\n\nThe coefficients decay cubically, and at positive time the exponential suppresses higher modes even more strongly. The series can be differentiated termwise on intervals bounded away from t=0, because exponential decay dominates every fixed polynomial power of n. At time zero the sine series reconstructs the original continuous compatible profile.\n\n### Read the decomposition rather than merely the final sum\n\nUse the reconstruction explorer to display the first N odd modes of the parabolic profile and their heat evolution. At t=0 increasing N improves the approximation in mean-square error. At positive time the first few modes dominate. The live mean-square residual for the retained expansion is obtained from the omitted squared coefficient energy; it is not a pointwise maximum error.\n\nThe crucial distinction is that the coefficients b_n are determined by the initial data, whereas the eigenvalues are determined by the spatial operator and boundaries. Changing the initial profile does not change the allowed eigenvalues. Changing the boundary conditions does.\n",
    "explorer": "modalReconstruction",
    "checkpoints": [
      {
        "question": "What determines the coefficients bₙ in a heat eigenfunction expansion?",
        "choices": [
          "The projection of the initial profile onto each spatial eigenfunction.",
          "Only the rod's length.",
          "The diffusivity alone."
        ],
        "correct": 0,
        "feedback": [
          "Correct: initial data determine amplitudes; boundaries determine the spectrum.",
          "Length determines wavenumbers, not all amplitudes.",
          "Diffusivity determines time decay."
        ]
      }
    ]
  },
  {
    "id": "modal-dynamics",
    "section": 16,
    "title": "Session 3 · Evolve the same spatial basis using different time laws",
    "body": "\n### Heat and wave evolution share spatial modes\n\nWith fixed endpoints, both heat and wave problems use the sine family. Write \\(u(x,t)=\\sum_n a_n(t)X_n(x)\\). Substituting into the heat equation and projecting onto the nth mode gives \\(a_n'=-\\alpha\\lambda_na_n\\). For the wave equation \\(u_{tt}=c^2u_{xx}\\), the same procedure gives \\(a_n''+c^2\\lambda_na_n=0\\).\n\nThe heat mode requires one initial number \\(b_n=a_n(0)\\). The wave mode requires both initial displacement and velocity projections, \\(b_n=a_n(0)\\) and \\(d_n=a_n'(0)\\). For positive eigenvalues,\n\n$$\na_n(t)=b_n\\cos(c\\sqrt{\\lambda_n}t)\n+\\frac{d_n}{c\\sqrt{\\lambda_n}}\\sin(c\\sqrt{\\lambda_n}t)\n$$\n\nfor the wave equation. The factor multiplying d_n has time units. It ensures that the derivative at t=0 is d_n. Omitting that factor is a common error.\n\nFor insulated wave endpoints, the zero eigenvalue must be treated separately. Its modal equation is \\(a_0''=0\\), so its solution is a linear function of time, not a formula containing division by zero. Physically the uniform displacement mode can translate at constant velocity because the string's curvature is zero. For insulated heat endpoints the zero mode is constant in time, representing conserved mean temperature.\n\n### Worked comparison\n\nOn \\(0<x<\\pi\\), consider zero fixed endpoints and initial displacement \\(f=2\\sin x-\\sin3x\\). For heat diffusivity 1/2,\n\n$$\nu_H=2e^{-t/2}\\sin x-e^{-9t/2}\\sin3x.\n$$\n\nFor wave speed 2 and initial velocity \\(g=6\\sin3x\\),\n\n$$\nu_W=2\\cos2t\\sin x+\n[-\\cos6t+\\sin6t]\\sin3x.\n$$\n\nDifferentiate the wave expression at zero: the first time derivative vanishes; the third-mode sine time term gives 6 sin3x. Both solutions match the initial displacement, but only the wave has a second specified initial datum. The wave's modes exchange kinetic and elastic energy; the heat modes lose quadratic energy according to their decay rates.\n\n### Forced modes and the connection to Chapter 2\n\nFor a heat equation with source \\(u_t=\\alpha u_{xx}+s(x,t)\\), expand the source in the same basis with coefficients s_n(t). The modal ODE becomes \\(a_n'+\\alpha\\lambda_na_n=s_n(t)\\). Its exact integrating-factor solution is\n\n$$\na_n(t)=b_ne^{-\\alpha\\lambda_nt}\n+\\int_0^t e^{-\\alpha\\lambda_n(t-r)}s_n(r)\\,dr.\n$$\n\nThus the PDE reduces to the first-order linear response studied earlier. The source need not share the initial profile's modes; it may excite entirely different modes. For a constant source coefficient q and positive λ, the corresponding steady amplitude is \\(q/(\\alpha\\lambda)\\). High spatial frequencies are attenuated more strongly.\n\nFor a zero eigenvalue, the forced heat equation instead gives \\(a_0(t)=b_0+\\int_0^t s_0(r)dr\\). Insulated boundaries do not remove an injected mean source. A steady state cannot exist under persistent nonzero mean generation unless some other balance mechanism removes that inventory.\n\nBefore applying modal formulas, identify whether the zero mode exists and whether the initial velocity or source has a component in it. Treat it explicitly.\n",
    "explorer": null,
    "checkpoints": [
      {
        "question": "For an insulated wave problem, how does a nonzero mean initial velocity evolve?",
        "choices": [
          "The zero spatial mode moves linearly in time.",
          "It oscillates with infinite frequency.",
          "It decays exponentially."
        ],
        "correct": 0,
        "feedback": [
          "Correct: its temporal equation is a₀″=0.",
          "The zero mode has zero frequency.",
          "There is no damping in the ideal wave equation."
        ]
      }
    ]
  },
  {
    "id": "boundary-lift",
    "section": 21,
    "title": "Session 4 · Lift inhomogeneous boundaries and justify the solution",
    "body": "\n### Why the homogeneous basis cannot reproduce nonzero boundary data\n\nEvery fixed-end sine mode vanishes at both ends. Therefore any finite sine sum also vanishes there. If the rod's endpoint temperatures are nonzero, simply expanding its temperature in those modes cannot enforce the actual boundary values in a classical solution continuous up to the boundary. The remedy is to subtract a function that carries the prescribed boundary data.\n\nFor a rod with constant boundary values A and B, choose \\(S(x)=A+(B-A)x/L\\). It has S″=0 and satisfies both endpoint values. Write \\(u=S+v\\). Then v solves the homogeneous heat problem with initial profile f−S. This is called a boundary lift.\n\nSuppose L=π, A=10, B=20, and \\(f(x)=10+10x/\\pi+3\\sin2x\\). The lifted initial profile is \\(3\\sin2x\\). For diffusivity α,\n\n$$\nu(x,t)=10+10x/\\pi+3e^{-4\\alpha t}\\sin2x.\n$$\n\nThe steady line survives as time grows while the transient mode decays. Verify both endpoints, the initial condition and the PDE separately. It is not enough to verify only the separated mode.\n\n### Time-dependent lifting creates a source\n\nLet the boundary values be A(t), B(t). Choose \\(S(x,t)=A(t)+(B(t)-A(t))x/L\\), which still has zero spatial second derivative. Substituting u=S+v into the heat equation gives\n\n$$\nv_t=\\alpha v_{xx}-S_t.\n$$\n\nThe time derivative of the lift appears as a forcing term. For more general lifts the source is \\(\\alpha S_{xx}-S_t\\). This explains why simply subtracting time-dependent boundary values and then solving a homogeneous equation is generally wrong.\n\n### What does it mean to solve an infinite series?\n\nA formal expansion does not automatically establish a classical solution. Three distinct checks are needed. First, the series must converge to a well-defined field in the required region. Second, differentiating termwise must be justified at points where the PDE is to hold. Third, the initial and boundary traces must have the required limits.\n\nHeat evolution helps because for every fixed positive time the coefficients acquire Gaussian-like decay in n. Wave evolution does not provide that smoothing; the regularity of the initial data determines which classical derivatives exist. Thus the same Fourier coefficients may yield a smooth heat solution at positive time and only a lower-regularity wave solution.\n\nIf initial and boundary values disagree at a corner, no function continuous on the entire closed space-time rectangle can satisfy both exactly there. One can still seek a solution satisfying interior initial limits and boundary values for positive time. State the interpretation rather than pretending the mismatch is absent.\n\n### Examination method\n\nWrite the PDE and domain, classify the endpoint conditions, lift nonhomogeneous data if necessary, solve the spatial eigenproblem including all sign cases, compute initial coefficients, solve the temporal modal equations, reconstruct the series, then verify data and convergence where applicable. The workflow is consistent across heat, wave and Laplace problems, even though the temporal or second spatial factors differ.\n",
    "explorer": null,
    "checkpoints": [
      {
        "question": "A time-dependent linear boundary lift S has Sₓₓ=0. What equation does v=u−S satisfy for heat evolution?",
        "choices": [
          "vₜ=αvₓₓ−Sₜ.",
          "vₜ=αvₓₓ with no source.",
          "vₜ=−αvₓₓ."
        ],
        "correct": 0,
        "feedback": [
          "Correct: subtract the time derivative of the lift.",
          "The time derivative does not disappear.",
          "The diffusion sign remains positive."
        ]
      }
    ]
  }
];
export const sessions=data.map(s=>({...L('tutor-'+s.id,s.section,'Concept',s.title,s.body,'Guided tutoring · suggested course coverage'),explorer:s.explorer,checkpoints:s.checkpoints}));
