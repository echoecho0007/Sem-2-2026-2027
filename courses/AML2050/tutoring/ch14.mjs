import {lesson as L} from '../book/author.mjs';
const data=[
  {
    "id": "laplace-weight",
    "section": 4,
    "title": "Session 1 · Why Laplace transforms are adapted to initial-value problems",
    "body": "\n### Fourier and Laplace answer different questions\n\nThe Fourier transform analyzes a profile over the whole real line with oscillatory weights. Engineering time histories often begin at a designated instant t=0. They may include exponential growth, which is not absolutely integrable over time. The unilateral Laplace transform combines a causal domain with an exponential weight:\n\n$$\nF(s)=\\int_0^\\infty e^{-st}f(t)\\,dt.\n$$\n\nWrite s=σ+iω. The real part σ controls exponential damping and the imaginary part ω supplies oscillation. A sufficiently large positive σ can make an otherwise growing time function integrable.\n\nIf f is piecewise continuous on every finite interval and satisfies \\(|f(t)|\\le Me^{at}\\) for sufficiently large t, then for σ>a the integrand is bounded in magnitude by \\(Me^{-(\\sigma-a)t}\\). The latter has a finite tail integral. This proves a sufficient existence condition. It is not necessary in every possible case; the central requirement is convergence of the defining integral.\n\n### An algebraic expression is not the same as its region of convergence\n\nFor \\(f(t)=e^{at}\\), integration gives \\(F(s)=1/(s-a)\\) only when \\(\\operatorname{Re}s>a\\). The rational expression can be evaluated at other complex points, but those values are not obtained by the original convergent integral. Keep the convergence half-plane in mind, particularly when using transform rules that shift s.\n\nThe weight explorer shows \\(e^{at}\\), the damping factor \\(e^{-\\sigma t}\\), and their product. When σ>a the product decays. When σ=a the product stays one and its infinite integral diverges. When σ<a it grows. The live truncated integral up to T can be finite in all three cases, so increasing T helps distinguish convergence from finite-window evaluation.\n\n### Derive essential transform pairs\n\nFor the constant one, integration gives 1/s for positive real part. Integration by parts applied to \\(t^n\\) gives the recurrence \\(F_n=(n/s)F_{n-1}\\), hence\n\n$$\n\\mathcal L\\{t^n\\}=\\frac{n!}{s^{n+1}}.\n$$\n\nMultiplying the original function by \\(e^{at}\\) replaces s with s−a in the integral, so \\(t^ne^{at}\\) transforms to \\(n!/(s-a)^{n+1}\\). This gives a clear interpretation of repeated poles: higher pole powers correspond to time polynomials multiplying exponential modes.\n\nSine and cosine pairs follow from combining the two complex exponential integrals. They are \\(\\omega/(s^2+\\omega^2)\\) and \\(s/(s^2+\\omega^2)\\), respectively. A shifted quadratic denominator \\((s+a)^2+\\omega^2\\) represents an exponential factor \\(e^{-at}\\); rewrite the numerator relative to s+a before inversion.\n\nFor example, \\((3s+1)/[(s+2)^2+9]\\) has numerator \\(3(s+2)-5\\). Therefore its inverse is \\(e^{-2t}[3\\cos3t-(5/3)\\sin3t]\\). Check the sine numerator factor: dividing by a denominator with frequency three requires the coefficient −5/3, not −5.\n\n### Units and interpretation\n\nThe transform parameter has inverse-time units, and the transform has units of the original function times time. This is one reason the derivative theorem must include initial-value corrections with matching dimensions. The next session derives them explicitly rather than treating them as terms to memorize.\n",
    "explorer": "laplaceWeight",
    "checkpoints": [
      {
        "question": "For the unilateral transform of e²ᵗ, what is the convergence half-plane?",
        "choices": [
          "Re(s)>2.",
          "Re(s)<2.",
          "Every complex s except 2."
        ],
        "correct": 0,
        "feedback": [
          "Correct: the weighted integrand must decay.",
          "In that region it grows.",
          "Algebraic continuation is not the defining integral."
        ]
      }
    ]
  },
  {
    "id": "initial-corrections",
    "section": 10,
    "title": "Session 2 · Transform derivatives and keep every initial datum",
    "body": "\n### The boundary term is the crucial difference\n\nStart with \\(\\mathcal L\\{y'\\}=\\int_0^\\infty e^{-st}y'(t)dt\\). Integrate by parts under sufficient smoothness and growth bounds:\n\n$$\n\\mathcal L\\{y'\\}=[e^{-st}y(t)]_0^\\infty+sY(s)\n=sY(s)-y(0^+).\n$$\n\nThe endpoint at infinity vanishes in the relevant half-plane. The endpoint at zero does not generally vanish. It stores the initial condition in the algebraic equation.\n\nApply the rule a second time:\n\n$$\n\\mathcal L\\{y''\\}=s^2Y-sy(0^+)-y'(0^+).\n$$\n\nMore generally, the nth derivative produces \\(s^nY-\\sum_{j=0}^{n-1}s^{n-1-j}y^{(j)}(0^+)\\). One initial datum appears for each derivative order. Forgetting one datum changes the physical initial-value problem.\n\n### Solve a second-order IVP in full\n\nConsider \\(y''+3y'+2y=4\\) with y(0)=0 and y′(0)=1. Transform the left side to \\((s^2+3s+2)Y-1\\). The right side is 4/s, so\n\n$$\nY=\\frac{s+4}{s(s+1)(s+2)}.\n$$\n\nDecompose into A/s+B/(s+1)+C/(s+2). Multiplying by the denominator and evaluating at s=0,−1,−2 gives A=2, B=−3, C=1. Hence\n\n$$\ny(t)=2-3e^{-t}+e^{-2t}.\n$$\n\nVerify y(0)=0 and y′(0)=3−2=1. Substitution gives a constant four because the exponential terms solve the homogeneous equation. The long-time limit is two, also the equilibrium obtained by setting derivatives to zero. These are independent checks of the partial fractions.\n\n### Repeated poles require a complete decomposition\n\nTake \\(Y=1/[s(s+2)^2]\\). Write A/s+B/(s+2)+C/(s+2)². Evaluating the cleared identity at zero gives A=1/4; at −2 gives C=−1/2. Matching the highest-degree coefficient gives B=−1/4. The inverse is\n\n$$\ny(t)=\\frac14-\\frac14e^{-2t}-\\frac12te^{-2t}.\n$$\n\nThe extra t is required because the pole at −2 is repeated. The initial value is zero and the first derivative also vanishes, consistent with Y decaying like 1/s³ at large positive s.\n\n### Initial and final value theorems have hypotheses\n\nFor suitable functions, \\(y(0^+)=\\lim_{s\\to+\\infty}sY(s)\\). A final-value theorem relates the long-time limit to \\(\\lim_{s\\to0^+}sY(s)\\) when the required stability conditions hold; for rational transforms a common sufficient condition is that all poles of sY lie strictly in the left half-plane. These checks are not universal substitutions.\n\nFor sin t, Y=1/(s²+1), and the algebraic limit of sY at zero is zero. The time function does not converge at all. Its imaginary-axis poles violate the usual sufficient condition. Always examine poles and the actual time-domain behavior before asserting a final value.\n\nThe transform method makes linear IVPs algebraic, but it does not remove the need to check the domain, the initial conditions and the forcing. A rational formula with correct-looking poles can still have incorrect coefficients.\n",
    "explorer": null,
    "checkpoints": [
      {
        "question": "What is the Laplace transform of y″ when y(0)=2 and y′(0)=3?",
        "choices": [
          "s²Y−2s−3.",
          "s²Y−2−3s.",
          "s²Y."
        ],
        "correct": 0,
        "feedback": [
          "Correct: initial derivative powers descend in order.",
          "The powers attach to the wrong initial data.",
          "That assumes both initial values are zero."
        ]
      }
    ]
  },
  {
    "id": "switching-response",
    "section": 22,
    "title": "Session 3 · Model switching and convolution without losing causality",
    "body": "\n### A delay is not an exponential multiplication in time\n\nDefine H(t−a) to be zero before a and one after a, with its single switching-point value irrelevant for the ordinary integral. For a delayed waveform \\(H(t-a)f(t-a)\\), substitute r=t−a in the transform:\n\n$$\n\\mathcal L\\{H(t-a)f(t-a)\\}=e^{-as}F(s).\n$$\n\nThis is the time-delay rule. It differs from the earlier s-shift \\(e^{at}f(t)\\leftrightarrow F(s-a)\\). One changes the starting time; the other changes the exponential envelope.\n\nFor example, a ramp that begins at t=3 and rises with slope two is \\(2H(t-3)(t-3)\\), with transform \\(2e^{-3s}/s^2\\). The expression \\(2tH(t-3)\\) would instead jump to six at the switching instant and would have an additional term \\(6e^{-3s}/s\\). Always rewrite the entire shifted waveform relative to its own starting time before applying the theorem.\n\n### Causal convolution reconstructs system memory\n\nFor \\(y'+py=g(t)\\) and zero initial state, transformation gives \\(Y=G/(s+p)\\). The product corresponds to the causal convolution\n\n$$\ny(t)=\\int_0^t e^{-p(t-r)}g(r)\\,dr.\n$$\n\nThe upper limit t excludes future forcing. The proof of the Laplace convolution theorem uses the triangular integration domain \\(0\\le r\\le t<\\infty\\). Switch integration order and set q=t−r, obtaining the product of the individual transforms. This argument requires absolute convergence in a common half-plane.\n\nThe response kernel \\(e^{-pt}\\) is the same one encountered in the integrating-factor method. Laplace transformation does not create a new physical mechanism; it reveals the same solution structure through algebraic multiplication.\n\n### A rectangular forcing and its residual tail\n\nConsider \\(y'+py=A[H(t-a)-H(t-b)]\\), p>0, b>a≥0, with y(0)=0. The unit-step response from time zero is \\((1-e^{-pt})/p\\). Linearity and delay give\n\n$$\ny(t)=\\frac A p\\{H(t-a)[1-e^{-p(t-a)}]\n-H(t-b)[1-e^{-p(t-b)}]\\}.\n$$\n\nBefore a the state is zero. Between a and b it rises toward A/p for positive A. At b the forcing turns off, but the state is continuous and generally nonzero. After b it decays exponentially from its value at b. A finite step forcing can change the derivative abruptly but cannot create an instantaneous jump in a regular first-order state.\n\nThe pulse-response explorer lets you vary p, amplitude, start time and duration. It also handles p=0 by using the correct limiting ramp rather than dividing by zero. In that limit the state accumulates the forcing and retains its final value after the pulse, because there is no decay mechanism.\n\n### A supplementary ideal impulse\n\nA short input of fixed area J whose duration tends to zero can be modeled by an impulse in the generalized sense. Integrating \\(y'+py=J\\delta(t-a)\\) across the switching instant yields a state jump of J, while the regular decay integral vanishes over the shrinking interval. Its transform contribution is \\(Je^{-as}\\). This is different from a bounded step, which produces no instantaneous state jump. The ideal impulse is a mathematical limiting model; ordinary Dirac delta theory goes beyond the elementary integral rules.\n\nIn an exam, draw the piecewise forcing first. Identify every on/off switch, derive the base response, then delay the entire response and include the step factors. Verify continuity or the appropriate jump conditions at each switching time. Never allow a delayed contribution to appear before it is activated.\n",
    "explorer": "pulseResponse",
    "checkpoints": [
      {
        "question": "After a bounded rectangular input switches off in y′+py=g, what happens to the state for p>0?",
        "choices": [
          "It generally decays from its current value.",
          "It must instantly reset to zero.",
          "It always continues increasing linearly."
        ],
        "correct": 0,
        "feedback": [
          "Correct: the system retains its state and follows homogeneous decay.",
          "A bounded input switch does not reset a continuous state.",
          "After switch-off there is no forcing."
        ]
      }
    ]
  },
  {
    "id": "laplace-halfline",
    "section": 27,
    "title": "Session 4 · Solve a boundary-driven PDE by transforming time",
    "body": "\n### Choose a transform that simplifies the data\n\nConsider the heat equation on x>0 with zero initial field and a prescribed boundary temperature B(t) at x=0. A whole-line Fourier transform in x would not naturally encode the one-sided boundary. Instead take a Laplace transform in t, denoting the result by U(x,s). For the constant positive diffusivity α,\n\n$$\n\\alpha U_{xx}-sU=0,\\qquad U(0,s)=\\mathcal L\\{B\\}(s).\n$$\n\nFor positive real s the spatial ODE has a growing and a decaying exponential. Boundedness at infinity removes the growing term. Thus\n\n$$\nU(x,s)=\\mathcal L\\{B\\}(s)e^{-x\\sqrt{s/\\alpha}}.\n$$\n\nIn the complex half-plane one chooses the square-root branch with positive real part. For the elementary derivation, positive real s is sufficient to identify the bounded spatial solution.\n\n### A unit-step boundary and the similarity variable\n\nFor B(t)=1 after zero, the transformed field is \\(e^{-x\\sqrt{s/\\alpha}}/s\\). Its inverse is\n\n$$\nu(x,t)=\\operatorname{erfc}\\left(\\frac{x}{2\\sqrt{\\alpha t}}\\right),\n\\qquad\n\\operatorname{erfc}(z)=\\frac2{\\sqrt\\pi}\\int_z^\\infty e^{-r^2}dr.\n$$\n\nInstead of trusting a transform table alone, verify the candidate independently through similarity reduction. Set η=x/(2√(αt)) and u=w(η). Then \\(\\eta_t=-\\eta/(2t)\\) and \\(\\eta_x=1/(2\\sqrt{\\alpha t})\\). Substitution gives \\(w''+2\\eta w'=0\\). Hence \\(w'=Ce^{-\\eta^2}\\). Integrating with w(0)=1 and w(∞)=0 yields the complementary error function above.\n\nAt x=0 and t>0 the value is one. At every fixed x>0, it approaches zero as t decreases to zero. For fixed positive t it decays as x tends to infinity. The initial and boundary values conflict at the single corner (0,0); no continuous extension to that corner can satisfy both. The solution instead satisfies the interior initial limit and positive-time boundary data.\n\n### Delay the entire heat response\n\nIf the boundary switches from zero to A at time a, multiply the transformed field by \\(Ae^{-as}\\). The time-domain result is zero before a and\n\n$$\nu(x,t)=A\\operatorname{erfc}\\left(\\frac{x}{2\\sqrt{\\alpha(t-a)}}\\right)\n$$\n\nfor t>a. The penetration distance grows with the square root of elapsed time after the switch, not time since the original clock began. The explorer displays this delayed boundary heating profile. Its error function is evaluated using an offline approximation; the underlying formula is exact. At the switching instant the interior remains zero and the boundary is treated using the right-hand limit, explicitly distinguishing the corner.\n\n### What changes with a nonzero initial profile?\n\nIf u(x,0)=f(x), the time derivative transforms to sU−f, so the spatial equation becomes \\(\\alpha U_{xx}-sU=-f(x)\\). The initial profile is now a spatial source in the transformed ODE. Neglecting this term would discard the initial data. On a bounded interval, both boundary conditions must be enforced; a decaying exponential alone generally does not suffice.\n\nThis completes the connection between every major course theme. Conservation establishes the governing PDE. Boundary and initial data identify the actual problem. Separation or integral transforms reduce it to ODEs. Fourier coefficients or inverse transforms reconstruct the solution. Rigorous verification checks all of those steps instead of judging correctness by the appearance of the final formula.\n",
    "explorer": "delayedHeat",
    "checkpoints": [
      {
        "question": "In the Laplace-transformed heat equation, what term appears if the initial field is f(x)?",
        "choices": [
          "−f(x) on the right of αUₓₓ−sU.",
          "No initial term.",
          "A second time derivative."
        ],
        "correct": 0,
        "feedback": [
          "Correct: L{uₜ}=sU−f.",
          "That would assume a zero initial field.",
          "The heat equation remains first order in time."
        ]
      }
    ]
  }
];
export const sessions=data.map(s=>({...L('tutor-'+s.id,s.section,'Concept',s.title,s.body,'Guided tutoring · suggested course coverage'),explorer:s.explorer,checkpoints:s.checkpoints}));
