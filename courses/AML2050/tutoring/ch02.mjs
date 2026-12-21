import {lesson as L} from '../book/author.mjs';
const data=[
  {
    "id": "path-independence",
    "section": 4,
    "title": "Session 1 · Exactness is path independence, not just a derivative test",
    "explorer": "exactPath",
    "body": "\n### Begin with the geometry\n\nA differential form \\(M\\,dx+N\\,dy\\) assigns a small scalar change to a small displacement in the plane. At a point, the coefficients M and N describe how strongly horizontal and vertical motion contribute. If the form is the differential of a scalar potential, then the accumulated change along any path depends only on the endpoints. In this situation the shape of the path is irrelevant to its total integral, even though the instantaneous contributions may differ along different paths.\n\nFor example, take \\(\\Phi=x^2+xy+y^2\\). Its derivatives are \\(M=2x+y\\) and \\(N=x+2y\\). Move from the origin to \\((a,b)\\) first horizontally and then vertically. The first integral is \\(a^2\\), because y is zero. Along the vertical segment x=a, the integral of \\(a+2y\\) from zero to b is \\(ab+b^2\\). Their sum is \\(\\Phi(a,b)-\\Phi(0,0)=a^2+ab+b^2\\).\n\nReverse the order. The first vertical contribution is \\(b^2\\); the horizontal contribution at y=b is \\(a^2+ab\\). The individual contributions differ but the total is identical. This is the meaning of path independence. It is stronger than saying two partial derivatives happen to be equal at a particular point.\n\n### Watch what happens when exactness fails\n\nModify N to \\(N=(1+\\delta)x+2y\\) while retaining \\(M=2x+y\\). Now \\(M_y=1\\) but \\(N_x=1+\\delta\\). On a rectangle the cross-partial condition fails when delta is nonzero. Evaluate the same two paths:\n\n$$\n\\begin{aligned}\nI_{xy}&=a^2+(1+\\delta)ab+b^2,\\\\\nI_{yx}&=a^2+ab+b^2,\\\\\nI_{xy}-I_{yx}&=\\delta ab.\n\\end{aligned}\n$$\n\nThe difference is the circulation around the oriented rectangle formed by following the first path and returning along the second. By Green's theorem this difference also equals the integral of \\(N_x-M_y=\\delta\\) over the oriented rectangle, namely \\(\\delta ab\\). This is not an additional assumption in the simple calculation above: it explains how the local cross-partial mismatch accumulates over an area.\n\nTry the path explorer. When delta is zero, both curves of accumulated integral finish at the same value. Change delta while holding both endpoint coordinates nonzero. Their endpoint values separate. If either coordinate is zero, the rectangle has zero area and both paths agree even for a nonexact form. Therefore agreement along one special pair of paths is not enough to establish global exactness.\n\n### The proof you should be able to reproduce\n\nFor continuously differentiable M and N on an open rectangle, suppose \\(M_y=N_x\\) everywhere. Choose a reference point \\((a,b)\\). Define the potential by a path that first moves horizontally along y=b and then vertically at the final x:\n\n$$\n\\Phi(x,y)=\\int_a^x M(r,b)\\,dr+\\int_b^y N(x,s)\\,ds.\n$$\n\nDifferentiating with respect to y immediately gives N. Differentiating with respect to x, use the cross-partial hypothesis under the integral:\n\n$$\n\\Phi_x=M(x,b)+\\int_b^yN_x(x,s)\\,ds\n=M(x,b)+\\int_b^y M_y(x,s)\\,ds=M(x,y).\n$$\n\nThe last step is the fundamental theorem of calculus. The domain matters: both coordinate paths must remain in the rectangle. On more complicated simply connected domains a standard extension uses path integrals and the vanishing circulation condition. On a punctured plane the conclusion can fail globally even when the local cross-partial test holds everywhere in the domain.\n\n### How to solve a first-order exact equation\n\nThe original equation \\(M+Ny'=0\\) means that the derivative of \\(\\Phi(x,y(x))\\) is zero. Thus each solution lies on a potential level set. The implicit function theorem gives a differentiable local graph if \\(\\Phi_y=N\\ne0\\) at the point of interest. At a vertical tangent it may be impossible to describe the entire curve as a differentiable single-valued y(x), even though the level set remains geometrically meaningful.\n\nAs a worked problem, solve \\((2xy+3)\\,dx+(x^2+4y)\\,dy=0\\) through \\((1,1)\\). The cross partials are both 2x. Integrating M in x gives \\(x^2y+3x+h(y)\\). Its y derivative is \\(x^2+h'(y)\\); matching N yields \\(h'=4y\\), so \\(h=2y^2\\) up to a constant. The initial point gives the level value 6:\n\n$$\nx^2y+3x+2y^2=6.\n$$\n\nAt the initial point N=5, so the local graph exists. Solving the quadratic for y is optional unless an explicit graph is requested. If it is requested, the branch must agree with the initial point and remain in a region where the radicand and denominator are valid. Verification by implicit differentiation is usually shorter than differentiating the square-root expression.\n\n### An examination trap\n\nIntegrating M with respect to x and writing only a scalar integration constant can lose the y-dependent contribution. The correct intermediate form is a function of y, because the integration treated y as fixed. Matching the second coefficient determines that function. This is the exact-equation analogue of retaining a constant solution before dividing a separable equation.\n",
    "checkpoints": [
      {
        "question": "If one rectangular path pair agrees when δ≠0 because b=0, what does this establish?",
        "choices": [
          "The form is exact everywhere.",
          "Only that this degenerate pair has equal integrals.",
          "The cross partials must be equal."
        ],
        "correct": 1,
        "feedback": [
          "One pair cannot prove path independence.",
          "Correct: the oriented rectangle has zero area.",
          "The derivative mismatch is still δ."
        ]
      },
      {
        "question": "Why does integrating M in x leave an unknown function h(y)?",
        "choices": [
          "Because y was held fixed during integration.",
          "Because exactness always requires a quadratic.",
          "Because h must vanish at the initial point."
        ],
        "correct": 0,
        "feedback": [
          "Correct. Every function of y has zero x-partial derivative.",
          "The potential need not be quadratic.",
          "Initial data fix the final level, not h in isolation."
        ]
      }
    ]
  },
  {
    "id": "factor-construction",
    "section": 9,
    "title": "Session 2 · Design the integrating factor from the product rule",
    "explorer": null,
    "body": "\n### Think of the multiplier as a design problem\n\nA differential equation is not always exact as written. Instead of hoping to integrate it, ask whether multiplying its coefficients by a suitable nonzero function can make them the partial derivatives of one scalar potential. Multiplication is allowed only on a domain where the multiplier never vanishes, because otherwise it can introduce new solutions that did not satisfy the original equation.\n\nSuppose the multiplier depends only on x. For the multiplied form to be exact,\n\n$$\n\\mu M_y=\\mu' N+\\mu N_x.\n$$\n\nRearranging gives \\(\\mu'/\\mu=(M_y-N_x)/N\\) wherever the denominator is nonzero. The right side must depend only on x for this ansatz to work. If it does, integrate it and exponentiate. If it depends on y as well, this particular test does not determine a suitable multiplier. It does not rule out a multiplier depending on both variables.\n\nFor a y-dependent factor, the derivative of the multiplier appears on the other side of the exactness equation. Thus \\(\\mu'/\\mu=(N_x-M_y)/M\\). Notice how the sign changes. Instead of memorizing two nearly identical formulas, derive each from the product rule. This takes one line in an examination and makes sign errors easier to catch.\n\n### Work through a nonexact form completely\n\nTake \\(M=y(1+x)\\) and \\(N=x\\) on x>0. Then \\(M_y=1+x\\), \\(N_x=1\\), and the ratio \\((M_y-N_x)/N=1\\). The factor is \\(e^x\\). Multiplying produces \\(e^x y(1+x)\\,dx+x e^x\\,dy\\). Since \\((xe^x)'=e^x(1+x)\\), the form is exactly the differential of \\(xe^x y\\). Thus\n\n$$\nxe^x y=C,\\qquad y=\\frac{Ce^{-x}}x.\n$$\n\nIf y(1)=2, then \\(C=2e\\), giving \\(y=2e^{1-x}/x\\) on x>0. Differentiation of \\(xe^xy\\) verifies the original equation. We also see the linear normal form \\(y'+(1+1/x)y=0\\). Its integrating factor is \\(xe^x\\), rather than \\(e^x\\), because normalizing the original equation involved division by x. The two multipliers correspond to two different starting forms.\n\n### Linear equations: the multiplier is guaranteed\n\nFor \\(y'+P(x)y=Q(x)\\) with P and Q continuous on a connected interval, the integrating factor exists because \\(\\mu'=P\\mu\\) has the explicit nonzero solution \\(\\mu=e^{\\int P}\\). Multiplication gives \\((\\mu y)'=\\mu Q\\). If the lower integration limit is the initial point x₀, then \\(\\mu(x_0)=1\\). Integrating directly from x₀ preserves the initial data:\n\n$$\ny(x)=\\frac{y_0+\\int_{x_0}^{x}\\mu(r)Q(r)\\,dr}{\\mu(x)}.\n$$\n\nThis construction simultaneously proves existence and uniqueness on the regular coefficient interval. Existence follows by differentiation. For uniqueness, let w be the difference of two solutions with the same initial value. Then \\((\\mu w)'=0\\), and its initial value is zero. Consequently w=0 everywhere.\n\nThis proof is stronger than finding a particular algebraic solution because it tells you that no second solution with the same data was missed. The guarantee depends on the normalized coefficients being continuous on the interval. A zero leading coefficient in the original equation may restrict the interval. Dividing by that coefficient and then claiming validity at its zeros is not justified.\n\n### A non-elementary integral is a valid solution\n\nSolve \\(y'+2xy=\\cos x,\\ y(0)=0\\). The multiplier is \\(e^{x^2}\\). The resulting definite integral is\n\n$$\ny(x)=e^{-x^2}\\int_0^x e^{r^2}\\cos r\\,dr.\n$$\n\nDo not invent an elementary antiderivative. Differentiate the expression using the product rule and the fundamental theorem of calculus; the result is \\(-2xy+\\cos x\\), which proves the equation. The initial integral is zero, so the data hold. The coefficients are continuous for all real x, hence the solution exists on the entire real line. A formula written as a definite integral can be an exact answer, not a numerical approximation.\n\nThe next session examines how the formula separates a system's memory of its initial state from the influence of forcing. That interpretation becomes central when the same integrating-factor method is applied to PDE modal amplitudes.\n",
    "checkpoints": [
      {
        "question": "Why do the form multiplier and the normalized linear multiplier differ in the example?",
        "choices": [
          "The linear method is incorrect.",
          "The original form was divided by x before applying the linear factor.",
          "All integrating factors must be unique."
        ],
        "correct": 1,
        "feedback": [
          "Both methods produce the same solution.",
          "Correct: include the preliminary normalization when comparing multipliers.",
          "Nonzero constant multiples of a valid factor also work."
        ]
      }
    ]
  },
  {
    "id": "forcing-memory",
    "section": 11,
    "title": "Session 3 · Understand initial transients, forcing and stability",
    "explorer": "linearResponse",
    "body": "\n### Split the solution into physically meaningful contributions\n\nA constant-coefficient equation \\(y'+p y=q\\) describes a state whose evolution combines a constant forcing q and a term proportional to its current value. When p is positive, the proportional term acts as negative feedback. If p is negative, it acts as positive feedback. The sign is important: writing an equation in normal form makes the distinction explicit.\n\nFor nonzero p, the equilibrium is \\(q/p\\). Subtract it and the remaining state obeys a homogeneous exponential equation. Hence\n\n$$\ny(t)=y_0e^{-pt}+\\frac{q}{p}(1-e^{-pt}).\n$$\n\nThe first term is the response to the initial state when the forcing is zero. The second is the response to forcing with zero initial state. Their sum is the total response. This splitting follows from linearity and is sometimes called zero-input and zero-state decomposition. The second term is not generally constant; it builds up from zero.\n\nWhen p=0, direct integration gives \\(y=y_0+qt\\). The apparently singular fraction in the p≠0 formula has a finite limit: \\(1-e^{-pt}=pt+O(p^2)\\) for fixed t. Dividing by p gives t in the limit. This is a mathematical example of a removable parameter singularity. The solution does not suddenly cease to exist when p crosses zero; the formula must simply use the correct limiting expression.\n\n### Use the explorer to test predictions\n\nSet p=1 and q=2. The equilibrium is two. Change the initial state to −1, then to 4. Both trajectories approach two from opposite sides. Their difference is an exponential transient. Now set p=0 and q=2. The slope becomes constant, so the state follows a line. Change p to −1. The state-dependent feedback now amplifies deviations from the equilibrium rather than attenuating them. The explorer reports the three contributions at the final plotted time.\n\nTo prove the stability statement for p>0, take any two solutions with the same forcing and subtract. Their difference satisfies \\(w'=-pw\\), giving \\(w(t)=w(0)e^{-pt}\\). Since p is positive, the difference tends to zero as time increases. For p<0 and nonzero initial difference, its magnitude grows. This reasoning does not require the forcing to be constant: as long as the coefficient p is constant and both solutions receive the same forcing function, their difference evolves homogeneously.\n\n### A general forcing is an accumulated history\n\nFor \\(y'+p y=q(t)\\), integrating from zero gives\n\n$$\ny(t)=e^{-pt}y_0+\\int_0^t e^{-p(t-r)}q(r)\\,dr.\n$$\n\nAn input arriving at time r contributes an amount weighted by the response factor \\(e^{-p(t-r)}\\). For positive p, older contributions are attenuated more strongly. This integral is the causal convolution of the forcing with the impulse-response kernel, though the name is not necessary to solve the ODE. Chapter 14 returns to this same expression through Laplace transforms.\n\nConsider q(t)=t and p=1 with y(0)=0. The integral is \\(e^{-t}\\int_0^t r e^r\\,dr\\). Integration by parts gives \\(\\int r e^rdr=(r-1)e^r+C\\), and hence\n\n$$\ny=t-1+e^{-t}.\n$$\n\nIt begins at zero, its derivative is \\(1-e^{-t}\\), and the sum y′+y is t. At large time, the state follows the ramp but lags by approximately one unit. This is qualitatively different from constant forcing, which approaches a constant equilibrium. A stable homogeneous response does not imply that every forced response remains bounded; the forcing itself may grow.\n\n### Engineering interpretation\n\nAn ideal RC circuit obeys \\(RC V_c'+V_c=V_s(t)\\). Divide by RC, giving p=1/(RC) and q(t)=V_s(t)/(RC). The time constant RC governs memory of initial capacitor voltage. Under a constant supply the capacitor approaches the supply voltage. Under a changing supply it generally cannot follow instantaneously because its state is constrained by the differential equation.\n\nThe key lesson is that the integrating factor is not only an algebraic trick. It exposes a system's response structure: homogeneous evolution carries initial conditions; the integral accumulates externally driven effects. This exact same structure reappears in the higher-order ODE and PDE units.\n",
    "checkpoints": [
      {
        "question": "What is the correct limit of q(1−e⁻ᵖᵗ)/p as p tends to zero?",
        "choices": [
          "Zero.",
          "qt.",
          "Infinity."
        ],
        "correct": 1,
        "feedback": [
          "The numerator and denominator both tend to zero; use the first-order expansion.",
          "Correct. This matches direct integration at p=0.",
          "The first-order factor p cancels."
        ]
      },
      {
        "question": "Does a positive p guarantee a bounded response to every forcing q(t)?",
        "choices": [
          "Yes.",
          "No, because the forcing may grow.",
          "Only when the initial value is zero."
        ],
        "correct": 1,
        "feedback": [
          "The homogeneous transient decays, but forcing can dominate.",
          "Correct: for example q(t)=t gives an unbounded ramp response.",
          "Zero initial data does not prevent unbounded forcing response."
        ]
      }
    ]
  },
  {
    "id": "bernoulli-method",
    "section": 14,
    "title": "Session 4 · Recognize hidden linearity and verify the branch",
    "explorer": null,
    "body": "\n### Learn the substitution by asking what derivative is needed\n\nA Bernoulli equation has the structure \\(y'+P(x)y=Q(x)y^n\\). For n=0 or n=1 it is already linear. For other n, the challenge is to eliminate the nonlinear power by introducing a new dependent variable. Divide by \\(y^n\\) only where this is defined and nonzero. The term \\(y^{-n}y'\\) is proportional to the derivative of \\(y^{1-n}\\). The substitution \\(v=y^{1-n}\\) therefore transforms the equation to\n\n$$\nv'+(1-n)Pv=(1-n)Q.\n$$\n\nThe transformed equation is linear. It is tempting to solve it and immediately apply an inverse power to obtain y, but the original domain and the transformed range must be checked. For a reciprocal substitution, v=0 is not invertible. For a square root, v must be nonnegative. The linear equation can have solutions in regions that do not correspond to the original branch.\n\n### A worked example with a finite branch endpoint\n\nSolve \\(y'+y=y^3,\\ y(0)=2\\). On the positive branch take \\(v=y^{-2}\\). The transformed equation is \\(v'-2v=-2\\), with \\(v(0)=1/4\\). Solving yields \\(v=1-\\tfrac34e^{2t}\\). The positive inverse branch is\n\n$$\ny(t)=\\left(1-\\frac34e^{2t}\\right)^{-1/2},\n\\qquad t<\\frac12\\ln(4/3).\n$$\n\nAt t=0 the denominator inside the square root is one quarter, so y=2. The formula diverges as t approaches the finite upper endpoint. The transformed v is defined on all real t but changes sign after that time, making the positive real inverse impossible. The original equation also has equilibria y=0 and y=±1. They do not satisfy the given initial value, but a general solution discussion should retain them.\n\n### Know when another method is simpler\n\nSome Bernoulli equations also separate when the coefficients are constant. The previous example is separable because \\(y'=y(y^2-1)\\). Solving through the substitution may be more efficient than decomposing a rational function into partial fractions. In other cases the separable route is faster. Recognizing more than one method is not a mistake; choose the method that preserves the domain and minimizes algebra.\n\nTo select a first-order method, ask these questions in order. Is the right side a product of functions of separate variables? Can the differential form be integrated as a potential? After normalization, is the equation linear in the unknown? Does it have a single Bernoulli power? If none applies, the equation may require a different technique. Do not pretend an elementary integration method is universal.\n\nBefore moving to Chapter 3, be prepared to prove exactness on a rectangle, derive an integrating-factor condition, establish uniqueness for a regular linear IVP, derive the Bernoulli substitution, and state the valid interval of a solved equation. These are the conceptual and proof-based skills that survive changes in the numerical coefficients of an examination problem.\n",
    "checkpoints": [
      {
        "question": "What happens if v=y⁻² becomes zero in the positive-branch example?",
        "choices": [
          "The original solution becomes zero.",
          "The inverse becomes unbounded; the branch ends.",
          "The original solution is unaffected."
        ],
        "correct": 1,
        "feedback": [
          "The inverse of a vanishing positive v diverges.",
          "Correct: the transformed solution is regular but its inverse is not.",
          "The substitution must remain invertible."
        ]
      }
    ]
  }
];
export const sessions=data.map(s=>({...L('tutor-'+s.id,s.section,'Concept',s.title,s.body,'Guided tutoring · suggested course coverage'),explorer:s.explorer,checkpoints:s.checkpoints}));
