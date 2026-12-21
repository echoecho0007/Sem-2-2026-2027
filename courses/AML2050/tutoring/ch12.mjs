import {lesson as L} from '../book/author.mjs';
const data=[
  {
    "id": "fourier-projection",
    "section": 4,
    "title": "Session 1 · Construct Fourier coefficients as the best approximation",
    "body": "\n### Start with a finite-dimensional question\n\nGiven a periodic function f on \\([-L,L]\\), ask which combination of a constant and the first N sine and cosine harmonics comes closest to f in squared-integral error. This question does not require assuming that an infinite Fourier series converges pointwise. It is a well-defined finite optimization problem.\n\nDefine the real inner product \\(\\langle f,g\\rangle=\\int_{-L}^L fg\\,dx\\). The constant has squared norm 2L; every positive sine and cosine mode has squared norm L. Distinct modes are orthogonal, as follows from the product-to-sum formulas and integration over one full period. In particular, a sine times a cosine is odd on the symmetric interval.\n\nChoose \\(S_N=a_0/2+\\sum_{n=1}^N(a_n\\cos k_nx+b_n\\sin k_nx)\\), with \\(k_n=n\\pi/L\\). Set the residual orthogonal to each basis direction. This gives\n\n$$\na_n=\\frac1L\\int_{-L}^Lf(x)\\cos(k_nx)\\,dx,\\quad\nb_n=\\frac1L\\int_{-L}^Lf(x)\\sin(k_nx)\\,dx\n$$\n\nwith the same integral formula for a₀ using cos0=1. The factor a₀/2 is needed because the constant basis has twice the norm of each positive harmonic.\n\nFor any other polynomial p in the same span, \\(f-p=(f-S_N)+(S_N-p)\\). The two terms are orthogonal. Therefore\n\n$$\n\\|f-p\\|_2^2=\\|f-S_N\\|_2^2+\\|S_N-p\\|_2^2.\n$$\n\nThe second term is nonnegative, with equality only when p=S_N in the squared-integral norm. This proves the optimality of Fourier partial sums. It does not claim that S_N minimizes maximum pointwise error. Near a jump, the best squared-integral approximation can still overshoot.\n\n### A finite coefficient calculation\n\nTake \\(f(x)=2+3\\cos x-4\\sin2x\\) with period 2π. Orthogonality gives a₀=4, a₁=3, b₂=−4 and every other coefficient zero. The normalized mean square is\n\n$$\n\\frac1{2\\pi}\\int_{-\\pi}^{\\pi}f^2dx=4+\\frac92+\\frac{16}2=16.5.\n$$\n\nKeeping only the constant and first harmonic leaves squared normalized error 8. This is the energy in the discarded second sine. The result is independent of the signs of the coefficients because cross terms integrate to zero.\n\nWhen an exam asks for the first few Fourier coefficients, do not integrate unnecessarily if the function is already expressed as harmonics in the correct period convention. Read the coefficients directly and justify them by orthogonality.\n\n### Parseval and the missing hypothesis\n\nFor every finite N, the retained normalized energy is at most the total normalized energy. This is Bessel's inequality. Equality in the infinite limit requires completeness of the trigonometric system in the squared-integrable function space. With that standard theorem, the residual norm tends to zero and Parseval's identity follows. The theorem is not a consequence of orthogonality alone; an orthogonal family containing only one sine would plainly fail to represent every function.\n\nThis distinction is central in mathematical reasoning: coefficient formulas are projections, approximation optimality is finite-dimensional, and completeness justifies reconstruction in the norm. Pointwise convergence requires additional conditions.\n",
    "explorer": null,
    "checkpoints": [
      {
        "question": "What does a Fourier partial sum minimize among trigonometric polynomials of the same degree?",
        "choices": [
          "The squared-integral error.",
          "Every pointwise error simultaneously.",
          "Always the maximum absolute error."
        ],
        "correct": 0,
        "feedback": [
          "Correct: orthogonal projection gives the Pythagorean identity.",
          "No polynomial need be best at each point.",
          "That is a different approximation criterion."
        ]
      }
    ]
  },
  {
    "id": "gibbs-resolution",
    "section": 12,
    "title": "Session 2 · Understand convergence by watching the jump region",
    "body": "\n### The square wave exposes three notions of convergence\n\nConsider a period-2π function equal to +1 on (0,π) and −1 on (−π,0). It is odd, so every cosine coefficient and the mean vanish. For the sine terms,\n\n$$\nb_n=\\frac2\\pi\\int_0^\\pi\\sin nx\\,dx\n=\\frac{2[1-(-1)^n]}{n\\pi}.\n$$\n\nOnly odd n contribute. Define S_M using the first M odd harmonics. The partial sum is\n\n$$\nS_M(x)=\\frac4\\pi\\sum_{j=0}^{M-1}\\frac{\\sin((2j+1)x)}{2j+1}.\n$$\n\nAt x=0 every term is zero, so every partial sum takes the midpoint of the jump. The same holds at the period boundaries. Assigning any other value to the original function at those isolated points does not affect the integrals defining the coefficients.\n\nFor piecewise smooth periodic functions with finite one-sided limits, the standard pointwise convergence theorem gives the average of the two one-sided limits. We cite the theorem; it requires hypotheses beyond the finite projection calculation. Uniform convergence is impossible on an interval containing the jump because a uniform limit of continuous functions is continuous.\n\n### Why the first overshoot persists\n\nDifferentiate the finite sum. The derivative involves a finite cosine sum, which can be evaluated by summing a geometric series of complex exponentials:\n\n$$\nS_M'(x)=\\frac4\\pi\\sum_{j=0}^{M-1}\\cos((2j+1)x)\n=\\frac2\\pi\\frac{\\sin(2Mx)}{\\sin x}.\n$$\n\nOn the positive side near zero, the first maximum occurs at \\(x=\\pi/(2M)\\). Integrating the derivative from zero and substituting \\(v=2Mx\\) shows\n\n$$\nS_M(\\pi/(2M))=\n\\frac2\\pi\\int_0^\\pi\n\\frac{\\sin v}{2M\\sin(v/(2M))}\\,dv.\n$$\n\nAs M grows, the denominator tends to v. The integrand is bounded on this interval using the small-angle behavior of sine, so the limit is \\((2/\\pi)\\int_0^\\pi(\\sin v)/v\\,dv\\), approximately 1.17898. The overshoot above +1 is about 0.17898, or 8.949 percent of the full jump of size two. The maximum moves toward the jump but its relative height persists.\n\nThis is not a contradiction of pointwise convergence at a fixed nonzero x: the location of the maximum changes with M. Nor does it contradict mean-square convergence: the region where the large error occurs narrows.\n\n### Explore and quantify it\n\nThe Gibbs explorer displays the square wave and its finite Fourier sum, plus a magnified plot near zero. Move the harmonic slider from a small M to a large one. The readout reports the first maximum and normalized squared error using Parseval. The normalized mean-square error equals \\(1-(8/\\pi^2)\\sum_{j=0}^{M-1}(2j+1)^{-2}\\). It decreases even while the jump overshoot remains visible.\n\nIn an examination, distinguish the limiting value at a discontinuity from the nearby overshoot. They are different mathematical statements. The value at the jump is the midpoint; the first maximum close to it can exceed both neighboring levels.\n",
    "explorer": "gibbsZoom",
    "checkpoints": [
      {
        "question": "Why does Gibbs overshoot not contradict convergence at each fixed continuity point?",
        "choices": [
          "The location of the overshoot approaches the discontinuity as harmonic count increases.",
          "The partial sums are discontinuous.",
          "The overshoot vanishes identically after enough harmonics."
        ],
        "correct": 0,
        "feedback": [
          "Correct: the moving maximum is not a fixed continuity point.",
          "Finite trigonometric sums are continuous.",
          "The relative overshoot persists in the limit."
        ]
      }
    ]
  },
  {
    "id": "half-range-choice",
    "section": 23,
    "title": "Session 3 · The extension is part of the mathematical problem",
    "body": "\n### One function, two legitimate expansions\n\nSuppose f is defined only on (0,L). To form a full periodic Fourier series, we must choose how to extend it to negative x. An odd extension gives a sine-only expansion; an even extension gives a cosine-only expansion. Both can reconstruct the original values inside (0,L), but they differ outside and can behave differently at the endpoints.\n\nFor a sine expansion,\n\n$$\nb_n=\\frac2L\\int_0^L f(x)\\sin(n\\pi x/L)\\,dx.\n$$\n\nFor a cosine expansion,\n\n$$\na_n=\\frac2L\\int_0^L f(x)\\cos(n\\pi x/L)\\,dx.\n$$\n\nThe cosine representation includes the mean term a₀/2. Sine modes satisfy fixed zero endpoint values; cosine modes satisfy zero endpoint derivatives. The basis is chosen by the boundary-value problem, not by whichever integral looks easiest.\n\n### Calculate both expansions for the same ramp\n\nLet f(x)=x on (0,π). The odd extension is a sawtooth with a jump at the periodic endpoints. Integration by parts gives\n\n$$\nb_n=\\frac{2(-1)^{n+1}}n.\n$$\n\nThe even extension is the triangular profile |x|. Its cosine mean is π/2, and its positive cosine coefficients are\n\n$$\na_n=\\frac2\\pi\\frac{(-1)^n-1}{n^2}.\n$$\n\nThe cosine coefficients decay as inverse square along odd harmonics, whereas the sine coefficients decay as inverse first power. The distinction originates in endpoint regularity. The sawtooth has a jump in value, while the triangle is continuous with jumps in slope.\n\nUse the extension explorer to compare the odd and even periodic extensions and their reconstructions. On the positive interval both approximate the ramp. At x=π, the sine sum is always zero because every sine vanishes there; its periodic limit is the average of the jump. The cosine representation converges to π at that endpoint because its even periodic extension is continuous there.\n\n### Connect smoothness to coefficient decay\n\nFor a periodic differentiable function, integration by parts in the complex Fourier coefficient gives \\(c_n(f')=ik_nc_n(f)\\), provided the endpoint term cancels. Thus one integrable periodic derivative gives a bound proportional to 1/|n| for the original coefficients. Additional regular derivatives with matching endpoint values can give further powers. When the function itself has a jump, the boundary term need not vanish, and a slower decay may result.\n\nIf the coefficient magnitudes are absolutely summable, the trigonometric series converges uniformly by the Weierstrass M-test, since every sine and cosine has magnitude at most one. The triangular coefficients meet this condition. The sawtooth coefficients are not absolutely summable; the pointwise convergence theorem remains relevant but uniform convergence across its jump cannot hold.\n\n### Application to a PDE\n\nA heat rod initially described by the ramp x can use sine modes under zero fixed endpoints, with a corner incompatibility at the right. For insulated endpoints it uses cosine modes, with a derivative incompatibility at the initial instant. The resulting positive-time solutions satisfy their respective boundary conditions, but the limits of derivatives and values near the corners must be interpreted carefully. The choice of extension is a convenient expression of the spatial boundary operator.\n",
    "explorer": "halfRangeRamp",
    "checkpoints": [
      {
        "question": "Which extension of f(x)=x on (0,π) has faster coefficient decay?",
        "choices": [
          "The even triangular extension, because its values are continuous across period boundaries.",
          "The odd sawtooth, because all sine coefficients are zero.",
          "Both have identical coefficient magnitudes."
        ],
        "correct": 0,
        "feedback": [
          "Correct: the cosine coefficients decay as 1/n² along odd n.",
          "The sine coefficients are nonzero.",
          "The boundary regularity differs."
        ]
      }
    ]
  },
  {
    "id": "complex-phase",
    "section": 27,
    "title": "Session 4 · Complex coefficients reveal phase and lead to the Fourier integral",
    "body": "\n### Replace two real coordinates by one complex coordinate\n\nEuler's identity writes cosine and sine as combinations of \\(e^{ikx}\\) and \\(e^{-ikx}\\). On a period of length 2L, define\n\n$$\nc_n=\\frac1{2L}\\int_{-L}^Lf(x)e^{-ik_nx}\\,dx,\\qquad k_n=n\\pi/L.\n$$\n\nThe representation uses all integer indices. For real f, conjugate symmetry \\(c_{-n}=\\overline{c_n}\\) ensures the reconstruction is real. Positive and negative coefficients combine to give real sine and cosine amplitudes; specifically \\(c_n=(a_n-ib_n)/2\\) for n>0, and \\(c_0=a_0/2\\).\n\nThe complex inner product uses conjugation of the test function. Without the negative exponential in the coefficient integral, the projection would select the opposite index. This is why the sign convention is a mathematical choice with consequences for translation and differentiation.\n\n### A translation changes phase, not spectral energy\n\nFor g(x)=f(x−a), substitute r=x−a in the coefficient integral. Periodicity permits shifting the integration interval by a full-period equivalence. The result is \\(d_n=e^{-ik_na}c_n\\). The multiplier has magnitude one, so every coefficient's magnitude remains the same. But the phase changes with n, altering how the harmonics align in the reconstructed signal.\n\nFor example, \\(f(x)=\\cos x+\\cos2x\\) and \\(g(x)=f(x-\\pi/3)\\) have the same coefficient magnitudes. The shifted first harmonic has phase −π/3, and the second −2π/3. Their relative alignment is crucial: a list of magnitudes alone does not identify the original position of the waveform.\n\n### Derive a numerical sum from Parseval\n\nFor the period-2π ramp f=x, the sine coefficients are \\(2(-1)^{n+1}/n\\). Its normalized mean square is \\(\\pi^2/3\\). Parseval gives\n\n$$\n\\frac{\\pi^2}{3}=\\frac12\\sum_{n=1}^{\\infty}\\frac4{n^2},\n\\qquad \\sum_{n=1}^\\infty\\frac1{n^2}=\\frac{\\pi^2}{6}.\n$$\n\nThe argument uses squared-integral convergence; the discontinuity at the periodic boundary does not obstruct this identity. This is an example where a Fourier expansion solves a numerical series problem without requiring pointwise evaluation at a jump.\n\n### Prepare for a nonperiodic function\n\nIncrease the period while retaining a localized profile near the origin. The frequency spacing \\( \\Delta k=\\pi/L\\) shrinks. The complex Fourier coefficient is approximately the product of the continuous spectral value and \\(\\Delta k/(2\\pi)\\). The reconstruction sum then resembles a Riemann sum. This motivates the Fourier integral of Chapter 13, where frequency is continuous rather than discrete.\n\nThe limiting argument is not automatic for arbitrary functions. The next chapter states appropriate integrability conditions and keeps the forward and inverse normalization conventions explicit. For now, the key idea is that the series represents periodic geometry while the transform represents an unbounded spatial or temporal domain.\n",
    "explorer": null,
    "checkpoints": [
      {
        "question": "If a periodic function is translated, what happens to its complex Fourier coefficient magnitudes?",
        "choices": [
          "They remain unchanged; the phases change.",
          "They all become zero.",
          "They scale by the translation distance."
        ],
        "correct": 0,
        "feedback": [
          "Correct: multiplication by a unit complex phase preserves magnitude.",
          "A translation does not remove the modes.",
          "Translation is not a scaling."
        ]
      }
    ]
  }
];
export const sessions=data.map(s=>({...L('tutor-'+s.id,s.section,'Concept',s.title,s.body,'Guided tutoring · suggested course coverage'),explorer:s.explorer,checkpoints:s.checkpoints}));
