import {lesson as L} from '../book/author.mjs';
const data=[
  {
    "id": "state-space",
    "section": 0,
    "title": "Session 1 · Why position alone is not enough",
    "explorer": null,
    "body": "\n### Begin with a physical prediction\n\nImagine a mass at the equilibrium position of a spring. If it is stationary, it can stay there. If it is passing through equilibrium with a nonzero velocity, it continues moving. The displacement is identical in both situations but the future is different. A first-order scalar model of displacement alone cannot distinguish them; acceleration is governed by force and velocity carries additional state information.\n\nFor an equation of order n, a regular initial state consists of \\(y,y',\\ldots,y^{(n-1)}\\) at one point. Introduce these quantities as new dependent variables. For a second-order equation \\(y''=F(t,y,y')\\), set \\(z=y'\\). The original equation becomes the coupled first-order system\n\n$$\ny'=z,\\qquad z'=F(t,y,z).\n$$\n\nThe first equation is a kinematic identity and the second specifies acceleration. Under the standard local existence and uniqueness hypotheses for this system, the initial pair determines a local trajectory. If the equation is linear with continuous normalized coefficients on an interval, the corresponding linear-system theorem guarantees a unique solution throughout that interval. We cite that theorem rather than trying to infer uniqueness merely from a count of integration constants.\n\n### Why the homogeneous solution space has dimension n\n\nConsider the regular linear homogeneous operator\n\n$$\nL[y]=y^{(n)}+a_{n-1}(t)y^{(n-1)}+\\cdots+a_0(t)y.\n$$\n\nIts homogeneous solution set is closed under addition and multiplication by scalars because L is linear. Fix an initial point \\(t_0\\). Map each solution to its vector of n initial derivatives. The map is linear. It is injective because the zero initial vector determines only the zero solution. It is surjective because the existence theorem supplies a solution for every initial vector. A linear bijection with \\(\\mathbb R^n\\) proves that the solution space has dimension n.\n\nThis argument explains the phrase fundamental set: n independent homogeneous solutions span the full solution space. It is not enough to find n formulas that happen to satisfy the equation; they must be independent. For a double characteristic root, two copies of the same exponential cannot span a two-dimensional space.\n\nThe forced equation \\(L[y]=g\\) behaves differently. If g is nonzero, the zero function is not a solution. Pick one particular solution \\(y_p\\). Every other solution differs from it by a homogeneous solution because \\(L[y-y_p]=g-g=0\\). Conversely adding any homogeneous solution to \\(y_p\\) preserves the forcing. The solution set is therefore a translated vector space. This is why the standard strategy is complementary solution plus one particular solution, followed by initial data.\n\n### A worked example: count the modes before solving\n\nFor \\(y''-4y=0\\), the candidate solutions \\(e^{2t},e^{-2t}\\) have initial-state vectors (1,2) and (1,−2). Their determinant is −4, so these vectors form a basis of the two-dimensional initial-state space. Hence the two solutions form a fundamental pair. If the data are \\(y(0)=3\\), \\(y'(0)=2\\), the coefficients solve \\(A+B=3\\), \\(2A-2B=2\\). Thus A=2, B=1 and \\(y=2e^{2t}+e^{-2t}\\).\n\nNotice that an exponentially growing mode and a decaying mode can coexist in one linear solution. The sign of the initial derivative alone does not determine eventual stability. The characteristic roots determine what modes are available; the initial state determines how much of each is present. If the growing coefficient were zero, the trajectory would decay despite the presence of a positive characteristic root in the operator.\n",
    "checkpoints": [
      {
        "question": "Why are two copies of e⁻ᵗ insufficient for a second-order double root?",
        "choices": [
          "They are not independent, so they cannot represent arbitrary pairs of initial data.",
          "A double root always gives complex solutions.",
          "Exponentials never solve repeated-root equations."
        ],
        "correct": 0,
        "feedback": [
          "Correct: a fundamental pair must span two independent initial-state directions.",
          "Repeated roots can be real.",
          "Exponentials do solve the equation; a second independent mode is needed."
        ]
      }
    ]
  },
  {
    "id": "roots-resonance",
    "section": 4,
    "title": "Session 2 · Construct every characteristic mode and understand resonance",
    "explorer": null,
    "body": "\n### Derive the repeated-root rule\n\nWrite a constant-coefficient operator as \\(P(D)\\), with D the differentiation operator. A basic identity is \\(D(e^{rt}v)=e^{rt}(D+r)v\\). Repeated application proves the polynomial identity\n\n$$\nP(D)(e^{rt}v)=e^{rt}P(D+r)v.\n$$\n\nIf r is a root of multiplicity m, then \\(P(z+r)=z^mQ(z)\\) with \\(Q(0)\\ne0\\). Every polynomial v of degree below m is annihilated by \\(D^m\\). Constant-coefficient differential operators commute, so \\(P(D+r)v=0\\). This constructs the m modes \\(e^{rt},te^{rt},\\ldots,t^{m-1}e^{rt}\\).\n\nWhy are modes from different roots independent? Work over the complex numbers. Suppose a linear combination of exponential-polynomial root families is identically zero. To isolate one family with root r, apply the product of all other root factors with their multiplicities. Those factors annihilate every other family. On the selected family, they act, after factoring out \\(e^{rt}\\), as a polynomial in D whose constant term is nonzero. On the finite-dimensional space of polynomials of degree below m, D is nilpotent; an operator with nonzero constant term is invertible there by a finite geometric-series inverse. Therefore the selected polynomial must vanish. Repeating the argument for each root proves independence. The total multiplicity equals the order, so the modes span.\n\nFor real coefficients the nonreal roots occur in conjugate pairs. Pairing their exponential-polynomial modes and taking real and imaginary parts yields real basis functions. For example, a double pair \\(r=-1\\pm2i\\) gives \\(e^{-t}\\cos2t,e^{-t}\\sin2t,te^{-t}\\cos2t,te^{-t}\\sin2t\\). This is four real modes, not eight.\n\n### Recognize resonance from the operator rather than memorize a correction\n\nForcing of the form \\(e^{rt}\\) suggests a particular solution \\(Ae^{rt}\\). If P(r) is nonzero, the operator maps this trial to \\(AP(r)e^{rt}\\), so A can be chosen by division. But if r is a root, the trial lies in the homogeneous kernel and produces zero forcing. A larger coefficient cannot repair a zero operator output.\n\nUse the shift identity again. If r has multiplicity m, choose \\(v=At^m\\). The shifted polynomial operator has the form \\(D^m Q(D)\\). Applying D^m to \\(At^m\\) yields \\(Am!\\); the remaining Q(D) multiplies this constant by Q(0). Therefore\n\n$$\nP(D)(At^m e^{rt})=A m! Q(0)e^{rt}.\n$$\n\nChoosing \\(A=1/(m!Q(0))\\) gives a particular solution for unit exponential forcing. The power of t is precisely the root multiplicity, not an arbitrary trick. When forcing includes a polynomial times an exponential, the analogous trial includes a polynomial of the appropriate degree and the same resonance factor.\n\n### Worked example: compare resonant and nonresonant forcing\n\nConsider \\(y''+y=e^{2t}\\). The characteristic polynomial evaluated at 2 is 5. Thus the particular solution is \\(e^{2t}/5\\). For \\(y''+y=\\cos t\\), the trial \\(A\\cos t+B\\sin t\\) is entirely homogeneous and cannot work. Try \\(At\\sin t\\). Its first derivative is \\(A\\sin t+At\\cos t\\), and its second derivative is \\(2A\\cos t-At\\sin t\\). Adding y leaves \\(2A\\cos t\\), so A=1/2.\n\nThe resonant result \\(y_p=\\tfrac12t\\sin t\\) has a linearly growing envelope. This reflects the ideal undamped model under persistent exactly matched forcing. It does not say that every real oscillator grows indefinitely: damping and nonlinear effects change the physical response. The mathematical reason for the factor t is the overlap of the input frequency with the homogeneous kernel.\n\nWhen writing a solution for nonzero initial values, add both independent homogeneous modes to the particular solution and impose the initial data on the total. Initial data imposed only on the complementary part would be wrong unless the chosen particular solution happens to have zero relevant initial derivatives.\n",
    "checkpoints": [
      {
        "question": "For P(D)=(D−2)² and forcing e²ᵗ, which trial has the right multiplicity?",
        "choices": [
          "Ae²ᵗ",
          "At e²ᵗ",
          "At² e²ᵗ"
        ],
        "correct": 2,
        "feedback": [
          "The trial lies in the kernel.",
          "This is still a homogeneous mode.",
          "Correct: the repeated root requires a factor t²."
        ]
      },
      {
        "question": "Why are the real and imaginary parts of a complex mode solutions for real coefficients?",
        "choices": [
          "Linearity over real numbers makes the real and imaginary parts of L[y]=0 vanish separately.",
          "Complex roots never occur in real equations.",
          "Every arbitrary complex function solves a real ODE."
        ],
        "correct": 0,
        "feedback": [
          "Correct: take real and imaginary parts of the equation.",
          "They occur in conjugate pairs.",
          "Only solutions of the given equation have this property."
        ]
      }
    ]
  },
  {
    "id": "wronskian-forcing",
    "section": 11,
    "title": "Session 3 · Construct a forced response from a known homogeneous basis",
    "explorer": null,
    "body": "\n### Variation of parameters is a change of basis with time-dependent coefficients\n\nSuppose \\(y_1,y_2\\) are independent homogeneous solutions of \\(y''+p(t)y'+q(t)y=g(t)\\). A constant combination of them can produce only zero forcing. Allow their coefficients to vary: \\(y=u_1y_1+u_2y_2\\). This introduces two unknown coefficient functions, so choose one auxiliary condition to simplify the calculation:\n\n$$\nu_1'y_1+u_2'y_2=0.\n$$\n\nThe first derivative then has no coefficient-derivative terms: \\(y'=u_1y_1'+u_2y_2'\\). Differentiating once more and substituting into the ODE cancels every term involving the homogeneous equations. The remaining equation is \\(u_1'y_1'+u_2'y_2'=g\\). These two equations form a linear system for the two coefficient derivatives.\n\n$$\n\\begin{pmatrix}y_1&y_2\\\\y_1'&y_2'\\end{pmatrix}\n\\begin{pmatrix}u_1'\\\\u_2'\\end{pmatrix}\n=\\begin{pmatrix}0\\\\g\\end{pmatrix}.\n$$\n\nIts determinant is the Wronskian \\(W=y_1y_2'-y_1'y_2\\). Inverting the matrix gives \\(u_1'=-y_2g/W\\), \\(u_2'=y_1g/W\\). The negative sign belongs to the first coefficient because of the cofactor pattern of the matrix inverse. Deriving this system is more reliable than trying to remember the two integrals.\n\n### Why can we divide by W?\n\nDifferentiate the Wronskian and substitute the homogeneous equation into both second derivatives:\n\n$$\nW'=y_1y_2''-y_1''y_2=-pW.\n$$\n\nHence \\(W(t)=W(t_0)e^{-\\int_{t_0}^{t}p(r)\\,dr}\\). If the initial-state vectors are independent, W is nonzero at \\(t_0\\); it remains nonzero on the regular coefficient interval. This justifies division by W throughout the interval. For arbitrary differentiable functions, rather than solutions of the same regular linear ODE, a Wronskian that vanishes at one point need not establish dependence. Abel's identity is the structural reason the test is so strong here.\n\nUsing definite integrals from the initial point yields a particular solution with zero initial displacement and velocity. The coefficient functions start at zero, and the auxiliary condition ensures that the first derivative does also. Thus we can interpret the resulting expression as the response to forcing alone and add the homogeneous response for the prescribed initial state.\n\n### Worked problem with a forcing outside the simple trial family\n\nSolve \\(y''+y=\\tan t\\) on an interval containing zero but excluding the poles at \\(\\pm\\pi/2\\), with zero initial conditions. Choose \\(y_1=\\cos t,y_2=\\sin t\\), W=1. Then\n\n$$\nu_1'=-\\sin t\\tan t=-\\frac{\\sin^2t}{\\cos t},\n\\qquad u_2'=\\cos t\\tan t=\\sin t.\n$$\n\nUse \\(\\sin^2t=1-\\cos^2t\\), giving \\(u_1'=\\cos t-\\sec t\\). Integrating from zero,\n\n$$\nu_1=\\sin t-\\ln(\\sec t+\\tan t),\\qquad u_2=1-\\cos t.\n$$\n\nOn \\((-\\pi/2,\\pi/2)\\), the logarithm's argument is positive. Substitution into \\(u_1\\cos t+u_2\\sin t\\) simplifies to\n\n$$\ny(t)=\\sin t-\\cos t\\ln(\\sec t+\\tan t).\n$$\n\nAt zero, the logarithm is zero and y=0. Differentiating gives \\(y'=\\sin t\\ln(\\sec t+\\tan t)\\), also zero initially. Differentiating again and adding y leaves \\(\\sin t\\sec t=\\tan t\\). Thus both the original equation and data are verified. The forcing is undefined at the interval endpoints, so the regular problem cannot be extended through those points as stated.\n\n### The connection with integral response\n\nFor \\(y''+\\omega^2 y=g(t)\\), with zero initial state, the basis cosine and sine gives the particularly useful formula\n\n$$\ny(t)=\\frac1\\omega\\int_0^t\\sin(\\omega(t-r))g(r)\\,dr.\n$$\n\nOne can derive it directly from the parameter integrals by combining the sine and cosine terms with a trigonometric identity. The argument t−r means that forcing applied at an earlier time r contributes according to the elapsed time since that input. Chapter 14 recovers the identical kernel through Laplace transformation. Different techniques reveal the same underlying linear response structure.\n",
    "checkpoints": [
      {
        "question": "Why is the Wronskian nonzero throughout a regular interval for a fundamental pair?",
        "choices": [
          "It is always numerically equal to one.",
          "Abel's identity multiplies its initial nonzero value by a nonzero exponential.",
          "The two functions never have zeros."
        ],
        "correct": 1,
        "feedback": [
          "Wronskians can vary with time.",
          "Correct: this uses the common homogeneous ODE and continuous coefficient p.",
          "Independent solutions may vanish at individual points."
        ]
      }
    ]
  },
  {
    "id": "oscillator-physics",
    "section": 15,
    "title": "Session 4 · Damping regimes, energy and forced frequency response",
    "explorer": "freeOscillator",
    "body": "\n### Derive the equation from force balance\n\nLet x be displacement from equilibrium, m positive mass, k positive spring stiffness and c nonnegative viscous damping. The restoring force is −kx, the viscous force is −c x′, and an external force is F(t). Newton's law gives \\(mx''=F-cx'-kx\\). Introduce \\(\\omega_0=\\sqrt{k/m}\\) and \\(\\zeta=c/(2\\sqrt{mk})\\). The normalized free equation is\n\n$$\nx''+2\\zeta\\omega_0x'+\\omega_0^2x=0.\n$$\n\nThe angular frequency \\(\\omega_0\\) has inverse-time units, while zeta is dimensionless. The discriminant determines the character of the roots, not merely their magnitude.\n\nFor \\(0\\le\\zeta<1\\), define \\(\\omega_d=\\omega_0\\sqrt{1-\\zeta^2}\\). The roots are \\(-\\zeta\\omega_0\\pm i\\omega_d\\), and the free displacement is an exponentially weighted sinusoid. Applying \\(x(0)=x_0,x'(0)=v_0\\) gives\n\n$$\nx(t)=e^{-\\zeta\\omega_0t}\n\\left[x_0\\cos\\omega_dt+\n\\frac{v_0+\\zeta\\omega_0x_0}{\\omega_d}\\sin\\omega_dt\\right].\n$$\n\nFor \\(\\zeta=1\\), the roots coincide. The solution is \\(x=e^{-\\omega_0t}[x_0+(v_0+\\omega_0x_0)t]\\). For \\(\\zeta>1\\), define \\(r_{\\pm}=-\\zeta\\omega_0\\pm\\omega_0\\sqrt{\\zeta^2-1}\\). Both roots are negative; solve the two initial-condition equations to obtain their amplitudes. The critical formula is also the continuous limit of the underdamped expression, because \\(\\sin(\\omega_dt)/\\omega_d\\to t\\) as the damped frequency tends to zero.\n\nThe free oscillator explorer lets you change frequency, damping, displacement and velocity independently. Compare the oscillatory and nonoscillatory regimes. Notice that a sufficiently large initial velocity can produce an overshoot even in a critically damped or overdamped trajectory. Nonoscillatory means that the response is built from real exponential modes; it is not a promise that every initial-condition trajectory is monotone.\n\n### Use energy as an independent check\n\nDefine the mechanical energy \\(\\mathcal E=\\tfrac12m(x')^2+\\tfrac12kx^2\\). Differentiate and use the equation of motion:\n\n$$\n\\mathcal E'=x'(mx''+kx)=F(t)x'-c(x')^2.\n$$\n\nWithout forcing, energy is nonincreasing and is constant when c=0. Damping does not necessarily make displacement magnitude decrease at every instant; kinetic and potential energy exchange, and displacement can pass through zero and later increase in magnitude. The energy law applies to their sum. In the explorer we use mass one and stiffness \\(\\omega_0^2\\), so the displayed energy is in the model's consistent normalized units.\n\nAn ideal undamped oscillator can maintain motion indefinitely. With positive damping and positive stiffness, all homogeneous roots have negative real part; the free motion tends to zero. Excessive damping may lead to a slower long-time transient because one real root approaches zero as damping increases. This is why more damping is not synonymous with faster settling in every regime.\n",
    "checkpoints": [
      {
        "question": "At a zero crossing of an undamped oscillation, is the total energy zero?",
        "choices": [
          "Yes, displacement is zero.",
          "No, energy may be entirely kinetic.",
          "Only if the spring stiffness is positive."
        ],
        "correct": 1,
        "feedback": [
          "The velocity may be nonzero.",
          "Correct: energy is the sum of kinetic and elastic parts.",
          "Positive stiffness alone says nothing about velocity at a crossing."
        ]
      }
    ]
  },
  {
    "id": "forced-frequency",
    "section": 15,
    "title": "Session 5 · Why resonance peaks depend on damping",
    "explorer": "forcedFrequency",
    "body": "\n### Derive the steady response\n\nTake \\(F(t)=F_0\\cos\\omega t\\), with positive damping. Use the complex forcing \\(F_0e^{i\\omega t}\\) and solve for a complex response \\(Xe^{i\\omega t}\\). Substitution gives\n\n$$\n(k-m\\omega^2+ic\\omega)X=F_0.\n$$\n\nThe actual steady displacement is the real part. Its amplitude is \\(|X|=F_0/\\sqrt{(k-m\\omega^2)^2+(c\\omega)^2}\\) and its phase lag is the argument of the complex denominator. Normalize by the static displacement scale \\(F_0/k\\), and set \\(r=\\omega/\\omega_0\\). The gain becomes\n\n$$\nG(r)=\\frac1{\\sqrt{(1-r^2)^2+(2\\zeta r)^2}}.\n$$\n\nThe phase lag is \\(\\operatorname{atan2}(2\\zeta r,1-r^2)\\). At low frequency the spring responds almost statically, with gain close to one and small lag. At high frequency inertia dominates, the gain tends to zero, and the phase approaches pi. At r=1 and positive damping the gain is \\(1/(2\\zeta)\\) and the phase lag is pi/2.\n\n### Locate the amplitude maximum instead of assuming it occurs at r=1\n\nMaximizing the gain is equivalent to minimizing its positive squared denominator \\(D(r)=(1-r^2)^2+4\\zeta^2r^2\\). Differentiate:\n\n$$\nD'(r)=4r(r^2+2\\zeta^2-1).\n$$\n\nA positive stationary frequency exists only if \\(\\zeta<1/\\sqrt2\\). It occurs at \\(r_*=\\sqrt{1-2\\zeta^2}\\). For damping at least \\(1/\\sqrt2\\), D is nondecreasing on the nonnegative frequency axis and the largest gain is the static gain at zero. Thus the peak of displacement amplitude, when it exists, is generally slightly below the undamped natural frequency. Other response quantities such as velocity have different peak conditions.\n\nUse the frequency-response explorer to change damping and the selected drive frequency. Compare the live gain and phase lag with the peak location. Low damping gives a tall narrow peak; stronger damping broadens and lowers the peak until the positive-frequency maximum disappears. The lab intentionally requires positive damping. At exactly zero damping and exact resonance, the steady harmonic trial is invalid and the time-domain solution develops the secular term derived earlier.\n\nThis result is an engineering extension of the analytical ODE methods. Instructor-specific coverage of frequency-response calculations should be confirmed with lecture material. The mathematical skills remain relevant: use a complex trial, extract real response, distinguish transient from steady part, and verify limiting cases.\n",
    "checkpoints": [
      {
        "question": "For ζ≥1/√2, where is the largest normalized displacement gain?",
        "choices": [
          "At r=1 for every ζ.",
          "At r=0; no positive-frequency displacement peak exists.",
          "At r→∞."
        ],
        "correct": 1,
        "feedback": [
          "The peak shifts and eventually disappears.",
          "Correct: the squared denominator is nondecreasing on r≥0.",
          "Inertia suppresses the high-frequency displacement."
        ]
      }
    ]
  }
];
export const sessions=data.map(s=>({...L('tutor-'+s.id,s.section,'Concept',s.title,s.body,'Guided tutoring · suggested course coverage'),explorer:s.explorer,checkpoints:s.checkpoints}));
