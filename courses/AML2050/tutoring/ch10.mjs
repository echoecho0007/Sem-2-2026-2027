import {lesson as L} from '../book/author.mjs';
const data=[
  {
    "id": "boundary-choice",
    "section": 4,
    "title": "Session 1 · A boundary condition describes a physical interaction",
    "body": "\n### The same equation can describe different experiments\n\nConsider a rod held at steady temperature with no internal heat generation and constant conductivity. Its temperature satisfies \\(T''=0\\), so \\(T=A+Bx\\). This equation by itself does not determine either constant. The physical interaction at the ends supplies the missing information.\n\nIf the left end is held at 20°C and the right at 80°C, the two temperatures determine the line. If instead the right end is perfectly insulated, no heat crosses it, so \\(T'(L)=0\\). With the same left temperature, the steady field is constant 20°C. Both solutions satisfy the identical differential equation. The boundary conditions select different physical problems.\n\nA Dirichlet condition specifies the value of the field. A Neumann condition specifies its outward normal derivative. A Robin condition specifies a linear combination of the field and its normal derivative. The outward normal is important: at x=0 it points toward negative x, so the normal derivative is \\(-T'(0)\\); at x=L it is \\(T'(L)\\).\n\n### Derive a convective boundary rather than memorizing its sign\n\nLet κ be positive conductivity and h a nonnegative heat-transfer coefficient. On an exposed surface, the outward conductive flux is \\(-\\kappa\\partial_n T\\). A simplified cooling model says the outward heat flux is \\(h(T-T_\\infty)\\). Equating these gives\n\n$$\n\\kappa\\partial_n T+hT=hT_\\infty.\n$$\n\nThe units of both terms are heat flow per area. At the right endpoint the normal derivative is positive x-directed, so the condition is \\(-\\kappa T'(L)=h(T(L)-T_\\infty)\\). If the surface is hotter than its surroundings, its outward heat flux is positive, and T′ must be negative there. At the left endpoint the derivative sign reverses.\n\nWhen h=0, the boundary is insulated. As h becomes very large, a bounded flux requires the surface temperature to approach the environmental temperature. For finite h the surface need not have the same temperature as the environment: a nonzero temperature difference drives the convective heat loss.\n\n### Work a complete steady rod problem\n\nA rod has length L, constant conductivity κ, fixed left temperature T₀, and right-end convection into ambient T∞. Since T″=0, write \\(T=T_0+Bx\\). Substitute the right boundary condition:\n\n$$\n-\\kappa B=h(T_0+BL-T_\\infty).\n$$\n\nSolving for B yields\n\n$$\nT(x)=T_0-\\frac{h(T_0-T_\\infty)}{\\kappa+hL}x.\n$$\n\nFor T₀=80°C, T∞=20°C, L=2 m, κ=4 W/(m K) and h=2 W/(m² K), the slope is −15 K/m and the right temperature is 50°C. The outward right flux is 60 W/m², also given by h times the right temperature excess. The flux at the left is −60 W/m², so net outward flux is zero as steady conservation requires.\n\nUse the boundary explorer. Increase h from zero; observe the change from a flat insulated profile toward a line reaching ambient temperature. Increase conductivity at fixed h; the internal gradient becomes smaller because the same type of boundary exchange is supplied with less temperature difference across the rod. The live readout compares both ways of calculating the outward flux.\n\nFor exam problems, label the outward normal on a sketch before substituting the boundary law. Most sign mistakes in mixed conditions occur before the algebra begins.\n",
    "explorer": "robinRod",
    "checkpoints": [
      {
        "question": "At the left endpoint of a rod, what is the outward normal derivative?",
        "choices": [
          "T′(0)",
          "−T′(0)",
          "Always zero."
        ],
        "correct": 1,
        "feedback": [
          "The outward direction at the left is negative x.",
          "Correct: the normal points out of the domain.",
          "Zero is a particular boundary condition, not a geometric identity."
        ]
      }
    ]
  },
  {
    "id": "harmonic-mean",
    "section": 8,
    "title": "Session 2 · Understand harmonic fields through averages",
    "body": "\n### Curvature balance does not mean the field is flat\n\nA harmonic function satisfies \\(\\Delta u=0\\). In two dimensions this is \\(u_{xx}+u_{yy}=0\\). The two curvatures can be nonzero and cancel. For example \\(u=x^2-y^2\\) has positive curvature in the x direction and negative curvature in y. Its graph is a saddle, and its value at the center is not an isolated maximum or minimum.\n\nWhy should such a local derivative condition constrain values on an entire boundary? The key is an averaging property. Fix an interior point and use polar coordinates around it. For a circle of radius r contained in the domain, define\n\n$$\nM(r)=\\frac1{2\\pi}\\int_0^{2\\pi}u(r,\\theta)\\,d\\theta.\n$$\n\nAssume sufficient smoothness to differentiate under the integral. Multiply the derivative by \\(2\\pi r\\):\n\n$$\n2\\pi rM'(r)=\\int_{\\partial B_r}\\partial_nu\\,ds\n=\\int_{B_r}\\Delta u\\,dA.\n$$\n\nThe first equality uses arc length r dθ and the radial outward normal; the second is the divergence theorem. Harmonicity makes the last integral zero. Thus M(r) is constant. As r decreases to zero, continuity makes the average approach the center value. We have proved that every such circle has mean equal to the value at its center.\n\n### Turn the average into a maximum principle\n\nSuppose a harmonic function on a connected domain attains its global maximum at an interior point. Every sufficiently small circle around that point has the maximum as its average, and no value on that circle can exceed it. If any point were strictly below the maximum, continuity would create an arc below it, decreasing the average. Hence every point on every small circle equals the maximum; the entire neighborhood is constant.\n\nThe set where the maximum is attained is therefore open in the domain. It is also closed relative to the domain by continuity. A nonempty subset that is both open and closed in a connected domain must be the entire domain. Thus a nonconstant harmonic function cannot attain its global maximum in the interior. Apply the same argument to −u for the minimum. On a bounded domain with a continuous extension to the closure, the extreme values are attained on the boundary.\n\nThis proof is stronger than examining the signs of second derivatives at a possible maximum. At an interior maximum the Laplacian may equal zero even for a nonharmonic function, for instance a negative fourth power at its origin. The average property supplies the missing global reasoning.\n\n### A useful calculation without solving the PDE\n\nSuppose a disk has boundary temperature \\(u(1,\\theta)=30+5\\cos\\theta+8\\cos3\\theta\\). The center temperature is 30 because the nonconstant harmonics have zero circular mean. A candidate entire field is \\(30+5r\\cos\\theta+8r^3\\cos3\\theta\\). Each term is harmonic, as direct substitution in the polar Laplacian shows. The center follows from the averaging theorem even before we construct this field.\n\nIf two harmonic fields have boundary values differing by at most ε, their difference is harmonic and bounded in absolute value by ε on the boundary. The maximum and minimum principles give the same bound inside. This proves a stability statement for the Dirichlet problem, assuming the solutions exist. A proof of stability or uniqueness is not itself an existence proof.\n\nFor a Poisson equation with nonzero source, the harmonic mean property does not apply directly. A uniformly heated rod with fixed cold ends can have an interior maximum. The governing equation, not merely the shape of the domain, determines whether the harmonic maximum principle applies.\n",
    "explorer": null,
    "checkpoints": [
      {
        "question": "Why is the second-derivative test at a maximum not by itself a proof of the strong maximum principle?",
        "choices": [
          "A smooth function can have zero second derivatives at a strict maximum.",
          "Harmonic functions have no derivatives.",
          "Every harmonic function is linear."
        ],
        "correct": 0,
        "feedback": [
          "Correct: the averaging argument supplies the stronger conclusion.",
          "Harmonic functions in the classical setting are twice differentiable.",
          "Harmonic saddles provide counterexamples."
        ]
      }
    ]
  },
  {
    "id": "green-compatibility",
    "section": 13,
    "title": "Session 3 · Use energy and compatibility before solving",
    "body": "\n### Green's first identity is integration by parts in space\n\nLet u and v be smooth functions on a bounded connected region with sufficiently regular boundary. Expand the divergence of \\(v\\nabla u\\):\n\n$$\n\\nabla\\cdot(v\\nabla u)=\\nabla v\\cdot\\nabla u+v\\Delta u.\n$$\n\nIntegrate and apply the divergence theorem:\n\n$$\n\\int_\\Omega v\\Delta u\\,dV\n=\\int_{\\partial\\Omega}v\\partial_nu\\,dA\n-\\int_\\Omega\\nabla v\\cdot\\nabla u\\,dV.\n$$\n\nThis identity connects interior curvature, boundary exchange and gradient energy. Its usefulness comes from choosing v=u, which turns the interior gradient product into a nonnegative square.\n\nSuppose u₁ and u₂ satisfy the same Poisson equation and the same fixed boundary values. Let w=u₁−u₂. Then \\(\\Delta w=0\\) and w=0 on the boundary. Set both functions in Green's identity to w. The boundary term is zero, so \\(\\int_\\Omega|\\nabla w|^2=0\\). Continuity implies the gradient vanishes throughout the region. Connectedness makes w constant; its zero boundary value makes the constant zero. Thus the solution is unique.\n\nFor a pure Neumann problem, the difference has \\(\\partial_nw=0\\), again giving zero gradient. But now the constant is not fixed. Adding a constant to any solution changes neither the Laplacian nor its normal derivatives. To obtain uniqueness one must prescribe an additional normalization such as the mean.\n\n### Compatibility is about existence\n\nIntegrate \\(\\Delta u=f\\) over the domain and apply the divergence theorem. If \\(\\partial_nu=g\\) is prescribed everywhere on the boundary, any solution must satisfy\n\n$$\n\\int_\\Omega f\\,dV=\\int_{\\partial\\Omega}g\\,dA.\n$$\n\nThis is a necessary compatibility condition. It is independent of the unknown additive constant. If the condition fails, no solution can satisfy all the data, regardless of how sophisticated a solution method is.\n\nConsider \\(u''=2\\) on [0,3] with outward derivatives −1 and 7. Their sum is six, equal to the integrated source. The left derivative condition gives u′(0)=1; integrating gives \\(u=x^2+x+C\\). The right derivative is seven as required. To fix the mean at zero, compute the mean of x²+x as \\(3+1.5=4.5\\); therefore C=−4.5. If the right outward derivative were six instead, the data would be incompatible and no solution would exist.\n\n### A Robin uniqueness result\n\nSuppose the difference satisfies \\(\\partial_nw+\\beta w=0\\) on the boundary, where β≥0. Substitution into Green's identity gives\n\n$$\n0=-\\int_\\Omega|\\nabla w|^2\\,dV\n-\\int_{\\partial\\Omega}\\beta w^2\\,dA.\n$$\n\nBoth integrals are nonnegative before their minus signs, so both vanish. The first makes w constant, and if β is positive on a boundary portion of positive measure, the second forces the constant to be zero. This proves uniqueness for this class of Robin problems. When β is identically zero, we recover the pure Neumann ambiguity. Negative β is not covered by this argument.\n\nThe energy method is a supporting extension of the introductory harmonic-function topic; the exact instructor emphasis should be checked. Its central examination skill is transferable: subtract two candidate solutions, obtain homogeneous data, find a nonnegative quantity forced to vanish, and identify any remaining constant freedom.\n",
    "explorer": null,
    "checkpoints": [
      {
        "question": "A pure Neumann Poisson problem violates the integral compatibility condition. What follows?",
        "choices": [
          "It has infinitely many solutions differing by constants.",
          "No classical solution can satisfy the stated data.",
          "Adding an arbitrary constant restores compatibility."
        ],
        "correct": 1,
        "feedback": [
          "The constant ambiguity applies only if a solution exists.",
          "Correct: every solution must satisfy the integrated equation.",
          "Constants do not change either the Laplacian or normal derivative."
        ]
      }
    ]
  },
  {
    "id": "rectangle-penetration",
    "section": 18,
    "title": "Session 4 · A harmonic field filters fine boundary details",
    "body": "\n### Build a rectangular solution one mode at a time\n\nConsider the rectangle \\(0<x<L,\\ 0<y<H\\). Its bottom and vertical sides are held at zero; the top is prescribed a sine-shaped profile. We need a harmonic field satisfying all four boundaries, not just a function with zero Laplacian.\n\nSeek a product \\(X(x)Y(y)\\). The equation gives \\(X''Y+XY''=0\\). Where the product is nonzero, separate the ratios and set \\(X''/X=-k^2\\), \\(Y''/Y=k^2\\). The zero side conditions select \\(X=\\sin(n\\pi x/L)\\), with positive integer n. The bottom value zero selects \\(Y\\) proportional to sinh(ky). Normalize it to one at y=H. For a top amplitude A,\n\n$$\nu(x,y)=A\\sin\\left(\\frac{n\\pi x}{L}\\right)\n\\frac{\\sinh(n\\pi y/L)}{\\sinh(n\\pi H/L)}.\n$$\n\nDirect verification is essential. Twice differentiating in x yields −k²u; twice in y gives +k²u. Thus the Laplacian is zero. The sine vanishes on the side walls, the sinh vanishes on the bottom, and the ratio is one on the top. The earlier Dirichlet uniqueness proof establishes that no second regular solution with the same data can differ from this one.\n\n### Read the heatmap\n\nThe explorer displays the actual analytic field using a colored spatial grid. Set n=1 and observe the broad region influenced by the top. Increase n while keeping the same boundary amplitude. Alternating positive and negative boundary regions become narrower, and the disturbance penetrates less deeply. The second plot shows the normalized vertical factor. Color encodes signed temperature deviation; it is not an arbitrary decorative gradient.\n\nAt a fixed y<H and large n, the ratio of hyperbolic sines behaves approximately as \\(e^{-n\\pi(H-y)/L}\\). Therefore small spatial wavelengths in the boundary data are strongly attenuated in the interior. This resembles diffusion smoothing of high frequencies, but here the attenuation is spatial and the problem is steady.\n\nFor L=π and H=1, compare n=1 and n=4 at mid-height. The factors are \\(\\sinh(0.5)/\\sinh1\\approx0.4434\\) and \\(\\sinh2/\\sinh4\\approx0.1329\\). The boundary amplitudes are identical, yet the higher mode has much smaller interior amplitude.\n\n### Generalize by superposition\n\nIf the top profile is a finite sine sum, add the corresponding harmonic fields. Each term obeys the homogeneous sides and bottom, and linearity preserves the PDE. For a general suitable top function f, Fourier sine expansion provides coefficients\n\n$$\nb_n=\\frac2L\\int_0^L f(x)\\sin(n\\pi x/L)\\,dx.\n$$\n\nThe corresponding series of harmonic fields is the natural candidate solution. Infinite series require convergence and termwise differentiation justification; these are developed in Chapters 11–12. Boundary data that disagree at corners can prevent a solution continuous on the entire closed rectangle, even when an interior solution with appropriate side limits exists.\n\nThe method reveals a major principle of analytical PDEs: the boundaries determine allowable spatial modes, and the prescribed data determine their amplitudes. That is exactly the structure of the time-dependent separation method in the next chapter.\n",
    "explorer": "harmonicPlate",
    "checkpoints": [
      {
        "question": "Why does a top boundary with larger harmonic number penetrate less deeply into a rectangle?",
        "choices": [
          "The normalized sinh factor decays approximately exponentially with distance times wavenumber.",
          "Higher modes violate the Laplace equation.",
          "The top amplitude was automatically reduced."
        ],
        "correct": 0,
        "feedback": [
          "Correct: higher spatial wavenumbers decay faster away from the driven boundary.",
          "Every separated mode satisfies the Laplace equation.",
          "The top normalization keeps the amplitude unchanged."
        ]
      }
    ]
  }
];
export const sessions=data.map(s=>({...L('tutor-'+s.id,s.section,'Concept',s.title,s.body,'Guided tutoring · suggested course coverage'),explorer:s.explorer,checkpoints:s.checkpoints}));
