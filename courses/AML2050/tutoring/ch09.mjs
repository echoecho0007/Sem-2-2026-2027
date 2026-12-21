import {lesson as L} from '../book/author.mjs';
const data=[
  {
    "id": "principal-symbol",
    "section": 4,
    "title": "Session 1 · Classify a PDE by its principal directions",
    "body": "\n### Why the highest derivatives govern the classification\n\nA linear second-order PDE in two variables has principal part \\(Au_{xx}+2Bu_{xy}+Cu_{yy}\\). The coefficients form the symmetric matrix with rows (A,B) and (B,C). Under an orthogonal change of coordinates this matrix can be diagonalized, giving two principal directions. The second-order coefficients in those directions are its eigenvalues.\n\nThe eigenvalue product is \\(AC-B^2\\). If the product is positive, both are nonzero and have the same sign; the principal part is elliptic. If the product is negative, the signs differ; it is hyperbolic. If the product is zero and the matrix is nonzero, the principal part has rank one and is parabolic. A zero matrix means the equation is not genuinely second order at that point.\n\nThe mixed coefficient convention matters: if the equation has \\(Bu_{xy}\\) rather than \\(2Bu_{xy}\\), the familiar discriminant becomes \\(B^2-4AC\\). Do not apply a memorized formula without matching the notation.\n\n### Derive characteristic slopes\n\nLet a new coordinate be \\(\\xi=\\phi(x,y)\\). Applying the chain rule twice, the coefficient of \\(u_{\\xi\\xi}\\) in the transformed principal part is\n\n$$\nA\\phi_x^2+2B\\phi_x\\phi_y+C\\phi_y^2.\n$$\n\nA characteristic curve \\(\\phi=\\mathrm{constant}\\) makes this coefficient zero. For a curve y(x), its normal is proportional to \\((-y',1)\\). Substitution gives\n\n$$\nA(y')^2-2By'+C=0.\n$$\n\nWhen A is nonzero, the discriminant identifies two real slopes, a repeated slope, or no real slopes. A vertical characteristic needs an alternative parametrization when the slope expression is not finite. The classification by the matrix remains valid regardless of that parametrization.\n\nFor \\(u_{xx}+2bu_{xy}+u_{yy}=0\\), the eigenvectors point along the two diagonals and the eigenvalues are 1+b and 1−b. At b=0 both are one; at b=1 one is zero; beyond one they have opposite signs. This family illustrates the change in principal type without requiring three unrelated equations.\n\n### Worked canonical form\n\nConsider \\(u_{xx}+4u_{xy}+u_{yy}=0\\). Use rotated coordinates \\(\\xi=(x+y)/\\sqrt2\\), \\(\\eta=(x-y)/\\sqrt2\\). The chain rule gives \\(u_{xx}+u_{yy}=U_{\\xi\\xi}+U_{\\eta\\eta}\\) and \\(u_{xy}=(U_{\\xi\\xi}-U_{\\eta\\eta})/2\\). Therefore the equation becomes \\(3U_{\\xi\\xi}-U_{\\eta\\eta}=0\\), a hyperbolic form. A subsequent coordinate scaling can put its principal coefficients into equal magnitude.\n\nClassification is a local property of the principal coefficients. Variable-coefficient equations may change type across the domain, and lower-order terms affect the behavior and solution without changing the second-order classification. The usual engineering examples in this unit have fixed type.\n",
    "explorer": null,
    "checkpoints": [
      {
        "question": "For A=C=1 and B=2 in the 2B convention, what is the principal type?",
        "choices": [
          "Elliptic.",
          "Parabolic.",
          "Hyperbolic."
        ],
        "correct": 2,
        "feedback": [
          "The determinant is negative.",
          "The determinant is not zero.",
          "Correct: B²−AC=3>0."
        ]
      }
    ]
  },
  {
    "id": "wave-cone",
    "section": 9,
    "title": "Session 2 · Follow information along the characteristic cone",
    "body": "\n### Derive traveling waves rather than guess them\n\nFor the ideal whole-line equation \\(u_{tt}=c^2u_{xx}\\), introduce \\(\\xi=x-ct\\), \\(\\eta=x+ct\\). These coordinates remain constant along lines moving right and left at speed c. The chain rule gives\n\n$$\n\\partial_t=-c\\partial_\\xi+c\\partial_\\eta,\\qquad\n\\partial_x=\\partial_\\xi+\\partial_\\eta.\n$$\n\nSubtract the two squared operators. The pure second derivatives cancel, leaving \\(-4c^2U_{\\xi\\eta}=0\\). Thus \\(U_\\xi\\) depends only on ξ, and integrating gives \\(U=F(\\xi)+G(\\eta)\\). Each component moves without changing its shape.\n\nThe initial displacement f and velocity g satisfy \\(F+G=f\\) and \\(-cF'+cG'=g\\) at time zero. Differentiate the displacement relation, solve the two linear equations for F′ and G′, and integrate. The arbitrary integration constants cancel in the sum, yielding\n\n$$\nu(x,t)=\\frac{f(x-ct)+f(x+ct)}2+\n\\frac1{2c}\\int_{x-ct}^{x+ct}g(r)\\,dr.\n$$\n\nThis is d'Alembert's formula for sufficiently regular whole-line data. Check the initial displacement by setting t=0. For the velocity, the derivative of the two translated f terms cancels at zero, while differentiation of the integral gives \\([g(x+ct)+g(x-ct)]/2\\). At zero it equals g(x).\n\n### Domain of dependence\n\nAt the observation point (x,t), the initial displacement matters at the two characteristic feet x±ct. Initial velocity matters throughout the interval between them. Nothing outside that interval affects the formula. Consequently a disturbance with compact support spreads no faster than c in this ideal equation.\n\nUse a smooth compact pulse \\(f(x)=(1-(x/a)^2)^3\\) for |x|≤a and zero outside, with initial velocity zero. Its first and second derivatives match zero at the endpoints, so it is sufficiently regular for the classical formula. The wave separates into two half-amplitude translated copies. When ct>a they no longer overlap; each retains the original width. Their combined support lies inside [−a−ct,a+ct].\n\nThe wave explorer changes c, t and a. A second plot shows the backward characteristic interval for the selected observation location. Predict where the two pulses will be before moving time. If the backward interval misses the original pulse entirely, the value at that observation point is zero. If it intersects the pulse but both feet lie outside it, the value may still be zero for zero initial velocity. This illustrates why the integral term and the endpoint terms have different roles.\n\n### Worked problem with nonzero initial velocity\n\nLet f=0 and let \\(g(x)=G\\) be constant on the whole line. The integral has length 2ct, so u=Gt. Every point moves with the same vertical velocity; no curvature and no acceleration occur. With \\(g=\\cos x\\) and c=2, the integral gives \\(u=\\cos x\\sin(2t)/2\\). Differentiating at t=0 recovers cos x. The factor 1/2 converts the velocity amplitude into displacement amplitude.\n\nThe whole-line formula does not automatically satisfy fixed-end conditions on a finite string. Those constraints require reflections or eigenfunction expansions, developed in Chapter 11.\n",
    "explorer": "waveCone",
    "checkpoints": [
      {
        "question": "For the whole-line wave equation with zero initial velocity, which initial displacement values determine u(x,t)?",
        "choices": [
          "The values at x−ct and x+ct.",
          "The average over the entire real line.",
          "Only f(x)."
        ],
        "correct": 0,
        "feedback": [
          "Correct: the integral term vanishes when initial velocity is zero.",
          "Finite propagation excludes remote initial data.",
          "The characteristic feet move with time."
        ]
      }
    ]
  },
  {
    "id": "heat-smoothing",
    "section": 16,
    "title": "Session 3 · Diffusion smooths because curvature drives change",
    "body": "\n### Compare the heat and wave equations using the same initial shape\n\nTake an initial sinusoidal temperature variation \\(\\cos(kx)\\). In the heat equation \\(u_t=\\alpha u_{xx}\\), use a scalar amplitude A(t) times that shape. Substitution gives \\(A'=-\\alpha k^2A\\). For unit initial amplitude, the solution is\n\n$$\nu(x,t)=e^{-\\alpha k^2t}\\cos(kx).\n$$\n\nFor the wave equation with the same displacement and zero velocity, the amplitude satisfies \\(A''+c^2k^2A=0\\), giving \\(\\cos(ckt)\\). The heat amplitude decays monotonically; the wave amplitude oscillates. The spatial mode is identical, but the governing time derivative changes the entire response.\n\nA mixture of long and short wavelengths is particularly instructive. Suppose a periodic heat field starts at \\(\\cos x+\\tfrac12\\cos4x\\). Its later profile is \\(e^{-\\alpha t}\\cos x+\\tfrac12e^{-16\\alpha t}\\cos4x\\). The ratio of high-frequency to low-frequency amplitudes is \\(\\tfrac12e^{-15\\alpha t}\\). Short wavelengths disappear much faster, which is the mathematical meaning of smoothing. The heat explorer displays these two components and their total as time or diffusivity changes.\n\n### A rigorous energy identity\n\nOn an interval with homogeneous fixed-temperature or insulated boundaries, set\n\n$$\nE(t)=\\frac12\\int_0^L u(x,t)^2\\,dx.\n$$\n\nDifferentiate under the integral, substitute the PDE and integrate by parts:\n\n$$\nE'=\\alpha[u u_x]_0^L-\\alpha\\int_0^L u_x^2\\,dx\n=-\\alpha\\int_0^L u_x^2\\,dx\\le0.\n$$\n\nThe last equality uses the boundary condition. This is not the same as conservation of total heat. Under insulation, the integral of u remains constant but its squared norm can decrease as the profile becomes more uniform.\n\nSuppose two classical solutions share the same initial and boundary data. Their difference solves the homogeneous problem with zero initial state. Its nonnegative energy starts at zero and cannot increase, so it remains zero. Continuity implies the difference vanishes everywhere. This proves uniqueness within the stated regularity class. It does not construct a solution or establish existence.\n\n### Backward heat is a different mathematical problem\n\nForward evolution multiplies the kth Fourier mode by \\(e^{-\\alpha k^2t}\\). Recovering its earlier amplitude would require multiplication by \\(e^{\\alpha k^2t}\\). Take a high-frequency error of size \\(e^{-\\alpha k^2T}\\) in final data. Its initial reconstructed amplitude is one, even as the final error tends to zero with k. Thus reconstruction is not continuous in the ordinary norm. This demonstrates instability of the backward problem, rather than merely the difficulty of doing numerical arithmetic.\n\nThe heat equation's smoothing is so strong that it hides high-frequency information. Forward diffusion is physically reasonable, while naively reversing it amplifies tiny measurement errors. This distinction is an important reason to understand well-posedness before applying a formal inverse method.\n",
    "explorer": "heatModes",
    "checkpoints": [
      {
        "question": "Which quantity is nonincreasing for homogeneous insulated heat evolution?",
        "choices": [
          "Every pointwise temperature.",
          "The squared integral norm of temperature.",
          "The total heat necessarily decreases."
        ],
        "correct": 1,
        "feedback": [
          "A cold point may warm while the profile smooths.",
          "Correct: integration by parts gives nonpositive energy derivative.",
          "Insulation conserves the integral of temperature in the constant-property model."
        ]
      }
    ]
  },
  {
    "id": "energy-comparison",
    "section": 13,
    "title": "Session 4 · Compare propagation, energy and initial data",
    "body": "\n### Why wave energy is conserved in the ideal model\n\nLet u solve the ideal wave equation on [0,L]. Define the scaled mechanical energy\n\n$$\n\\mathcal E(t)=\\frac12\\int_0^L(u_t^2+c^2u_x^2)\\,dx.\n$$\n\nThe first term is kinetic, the second elastic, up to a common physical mass factor. Differentiation and substitution give \\(\\mathcal E'=\\int(c^2u_tu_{xx}+c^2u_xu_{xt})dx\\). Integrating the first term by parts cancels the second interior term, leaving\n\n$$\n\\mathcal E'=c^2[u_tu_x]_0^L.\n$$\n\nFixed endpoint displacement gives u_t=0 there; free homogeneous derivative conditions give u_x=0 there. Under either set of conditions energy is constant. With nonhomogeneous boundaries the remaining boundary term describes energy supplied or removed through the endpoints. It must not be silently discarded.\n\nThis energy identity proves uniqueness by subtracting two solutions. With identical initial displacement and velocity, the difference energy starts at zero. Then both derivatives vanish, so the difference is constant; zero initial displacement fixes that constant to zero. The argument works for free endpoints as well, where a constant spatial mode is allowed.\n\n### Three equations, three kinds of data\n\nA wave equation is second order in time and typically needs initial displacement and velocity. Heat evolution is first order in time and typically needs one initial temperature. Laplace's equation is a steady spatial problem and has no initial time condition. Each still needs appropriate spatial boundary conditions on a bounded domain. The number and type of data follow from the mathematical problem and physical constraints, not from the number of symbols in its formula.\n\nThe ideal whole-line wave has finite propagation speed. Classical heat evolution has infinite mathematical propagation speed: the Gaussian heat kernel is positive at every finite spatial position for positive time. A nonnegative compact initial profile therefore yields positive temperature at all positions immediately in the ideal model. The effect can be extremely small far away, and the ideal continuum equation is not a claim about microscopic transport speeds.\n\n### A proof-oriented synthesis\n\nFor a wave mode \\(u=\\sin x\\cos ct\\) on [0,π], kinetic energy is \\(c^2\\pi\\sin^2(ct)/4\\), elastic energy is \\(c^2\\pi\\cos^2(ct)/4\\), and the total is \\(c^2\\pi/4\\). At a quarter period all energy is kinetic. For the heat mode \\(u=e^{-\\alpha t}\\sin x\\), the quadratic energy is \\(\\pi e^{-2\\alpha t}/4\\), decreasing strictly unless the mode is zero. The different energy identities agree with these explicit calculations.\n\nAn examination question may give a proposed solution and ask whether it is physically and mathematically admissible. Check the PDE, initial data, boundary conditions, and energy behavior separately. A function satisfying the PDE alone is not necessarily the answer to the given problem. Energy can rule out impossible behavior even without solving the equation explicitly.\n",
    "explorer": null,
    "checkpoints": [
      {
        "question": "Why does the wave uniqueness proof require zero initial displacement as well as zero energy?",
        "choices": [
          "Zero energy forces derivatives to vanish, but an undetermined constant may remain.",
          "Energy always forces u to be exactly zero without any data.",
          "The wave equation has no spatial derivative."
        ],
        "correct": 0,
        "feedback": [
          "Correct: the initial displacement fixes the constant.",
          "A nonzero constant field has zero derivative energy.",
          "The elastic energy contains uₓ."
        ]
      }
    ]
  }
];
export const sessions=data.map(s=>({...L('tutor-'+s.id,s.section,'Concept',s.title,s.body,'Guided tutoring · suggested course coverage'),explorer:s.explorer,checkpoints:s.checkpoints}));
