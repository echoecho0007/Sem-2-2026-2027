import {lesson as L} from '../book/author.mjs';
const data=[
  {
    "id": "continuous-spectrum",
    "section": 4,
    "title": "Session 1 · From discrete harmonics to a continuous spectrum",
    "body": "\n### What changes when the domain has no periodic boundary?\n\nA Fourier series assumes that a profile repeats after some chosen period. This is ideal for a periodic load or for a reflected extension of a finite-interval problem. But imagine a localized temperature pulse on an indefinitely long rod. Repeating it every few meters would describe a different physical experiment. We want a representation that uses waves without creating artificial repeated copies of the original pulse.\n\nLet a profile f be restricted to a period of length 2L. Its complex series uses wavenumbers \\(k_n=n\\pi/L\\), with spacing \\(\\Delta k=\\pi/L\\). The coefficient integral can be written\n\n$$\nc_n=\\frac{\\Delta k}{2\\pi}\\int_{-L}^L f(x)e^{-ik_nx}\\,dx.\n$$\n\nIf f decays sufficiently at infinity, the integral approaches a whole-line integral as L increases. The sum of terms then resembles a Riemann sum: a spectral value times a frequency spacing. This motivates the forward and inverse pair\n\n$$\nF(k)=\\int_{\\mathbb R}f(x)e^{-ikx}\\,dx,\\qquad\nf(x)=\\frac1{2\\pi}\\int_{\\mathbb R}F(k)e^{ikx}\\,dk.\n$$\n\nThe limiting argument is a motivation, not a complete convergence proof. The whole-line interval grows at the same time as the frequency grid changes, so a rigorous inversion theorem needs hypotheses. One sufficient classical setting is f and F both absolutely integrable, with reconstruction at continuity points. Square-integrable transforms can be defined more generally through norm limits.\n\n### Why the transform has units different from the original field\n\nIf x has length units, k has inverse-length units, so kx is dimensionless. The forward integral has units of f times length. The inverse integral multiplies by a reciprocal-length measure, recovering the units of f. The factor \\(1/(2\\pi)\\) belongs to this angular-wavenumber convention. A convention using cycles per length instead has exponent \\(e^{-2\\pi i\\nu x}\\) and a different normalization. Neither convention is wrong, but they must not be mixed.\n\nAt k=0 the transform equals the total integral of f. This provides a useful check for any calculation: if f represents normalized mass density, F(0)=1. If f is an odd integrable profile, F(0)=0 by cancellation.\n\n### Understand width and spectral resolution\n\nFor the pulse equal to one on [−a,a] and zero elsewhere, direct integration gives \\(F(k)=2\\sin(ak)/k\\) for nonzero k and \\(F(0)=2a\\). The first positive zero is π/a. Doubling the physical width halves the spectral zero spacing. The normalized shape \\(F(k)/F(0)=\\sin(ak)/(ak)\\) reveals the reciprocal width relation without the changing total area.\n\nThe width explorer shows both the original rectangular profile and the normalized spectrum. Change its center and observe the real and imaginary transform components. A shift changes their phase pattern but preserves the magnitude of the spectrum. Thus even a perfect measurement of spectral magnitude need not identify the location of the pulse.\n\nSharp edges create slowly decaying oscillatory spectral tails. A smooth Gaussian has much faster decay. This is a quantitative version of the relation between regularity and Fourier coefficient decay studied in Chapter 12.\n",
    "explorer": "pulseSpectrum",
    "checkpoints": [
      {
        "question": "What happens to the first positive spectral zero when the rectangular pulse width doubles?",
        "choices": [
          "It moves to half its original wavenumber.",
          "It doubles.",
          "It stays fixed."
        ],
        "correct": 0,
        "feedback": [
          "Correct: the first zero is π/a.",
          "Spatial and spectral widths change reciprocally.",
          "The zero spacing depends on pulse width."
        ]
      }
    ]
  },
  {
    "id": "transform-algebra",
    "section": 8,
    "title": "Session 2 · Derive transform properties instead of memorizing signs",
    "body": "\n### Translation and modulation act in opposite domains\n\nLet g(x)=f(x−a). In the forward integral put r=x−a. The result is\n\n$$\nG(k)=e^{-ika}F(k).\n$$\n\nBecause the complex exponential has modulus one, the magnitudes agree at every k. Multiplying the original profile by a carrier \\(e^{ibx}\\), however, changes the exponent from −ikx to −i(k−b)x and yields \\(G(k)=F(k-b)\\). Translation in position changes spectral phase; modulation in position translates the spectrum.\n\nScaling also follows from substitution. For nonzero real a,\n\n$$\n\\mathcal F\\{f(ax)\\}(k)=\\frac1{|a|}F(k/a).\n$$\n\nThe absolute value is essential for negative scaling, because the integration limits reverse. If the scaled profile must remain a normalized density, multiply f(ax) by |a| to preserve area. Then the transform is simply F(k/a).\n\nFor a worked example, take \\(f(x)=e^{-x^2}\\), whose transform is \\(\\sqrt\\pi e^{-k^2/4}\\). Define \\(g(x)=2e^{-4(x-3)^2}\\). First scale f by two, then normalize the area factor, and finally translate by three. The result is\n\n$$\nG(k)=\\sqrt\\pi e^{-k^2/16}e^{-3ik}.\n$$\n\nAt zero its value is \\(\\sqrt\\pi\\), matching the integral of the original Gaussian. The imaginary part is generally nonzero because g is not even about the origin.\n\n### Differentiation becomes multiplication\n\nIntegrate by parts:\n\n$$\n\\mathcal F\\{f'\\}(k)\n=[f(x)e^{-ikx}]_{-\\infty}^{\\infty}+ikF(k).\n$$\n\nWhen the endpoint term vanishes and the integrals exist, \\(f'\\leftrightarrow ikF\\). Repeating gives \\(f''\\leftrightarrow-k^2F\\). The minus sign is the reason positive diffusivity produces spectral decay.\n\nDifferentiation in the frequency variable follows by differentiating under the integral. If xf is integrable, \\(F'(k)=\\mathcal F\\{-ixf\\}\\), hence \\(\\mathcal F\\{xf\\}=iF'\\). For f Gaussian, \\(f'=-2xf\\), so \\(ikF=-2iF'\\). Solving this first-order ODE gives \\(F(k)=F(0)e^{-k^2/4}\\); evaluating F(0) with the Gaussian integral proves the transform pair.\n\n### Do not drop a boundary contribution at a discontinuity\n\nThe rectangle is constant inside and zero outside. Its ordinary derivative is zero wherever defined, yet ik times its transform is not zero. The apparent contradiction comes from ignoring its jumps. An integration-by-parts calculation must split at discontinuities and retain the internal endpoint contributions. Distributional derivatives include impulses at those edges, but elementary calculations can avoid advanced distribution theory by explicitly preserving the jump terms.\n\nSimilarly, on a half-line a sine or cosine transform of the second derivative produces boundary terms. With \\(F_s(k)=\\int_0^\\infty f(x)\\sin kx\\,dx\\), integrating twice by parts yields \\(k f(0)-k^2F_s(k)\\). For the cosine transform it gives \\(-f'(0)-k^2F_c(k)\\), assuming decay at infinity. The sine transform therefore matches homogeneous fixed-value data and the cosine transform matches homogeneous insulated data.\n\nWhen solving a PDE, choose the transform domain first and then derive the appropriate derivative property. The whole-line rule cannot simply be applied to a finite interval without checking boundary terms.\n",
    "explorer": null,
    "checkpoints": [
      {
        "question": "Which factor represents a spatial second derivative under the stated Fourier convention?",
        "choices": [
          "−k²",
          "k²",
          "−ik"
        ],
        "correct": 0,
        "feedback": [
          "Correct: (ik)²=−k².",
          "This sign would produce the wrong heat evolution.",
          "That is not the second derivative multiplier."
        ]
      }
    ]
  },
  {
    "id": "convolution-geometry",
    "section": 18,
    "title": "Session 3 · Convolution adds shifted responses",
    "body": "\n### Build the integral from an engineering picture\n\nSuppose a localized input at position r produces a response profile g(x−r) at observation position x. If the source has density f(r), linear superposition suggests adding the response contributions from all positions. This yields\n\n$$\n(f*g)(x)=\\int_{\\mathbb R}f(r)g(x-r)\\,dr.\n$$\n\nThe result at x is a weighted sum over a range of input positions, not a pointwise product f(x)g(x). Convolution arises from a model that is both linear and translation-invariant; the same kernel shifted to r describes the response to an input at r.\n\nTo prove its transform property for absolutely integrable f and g, substitute the integral into the Fourier transform. The double integral of the absolute product is finite because it factors into the product of the two absolute integrals. Fubini's theorem therefore permits switching the integrations. With q=x−r, the exponential becomes \\(e^{-ikr}e^{-ikq}\\), giving\n\n$$\n\\mathcal F(f*g)(k)\n=\\int f(r)e^{-ikr}dr\\int g(q)e^{-ikq}dq=F(k)G(k).\n$$\n\nThis is a structural proof, not a new transform table entry. It explains why a difficult spatial integral can become a simple spectral product.\n\n### Calculate a convolution geometrically\n\nLet f and g be indicator functions of [−a,a] and [−b,b]. For a fixed x, the product under the integral is one exactly when r lies in both [−a,a] and [x−b,x+b]. Therefore convolution equals the overlap length\n\n$$\n\\max(0,\\min(a,x+b)-\\max(-a,x-b)).\n$$\n\nIf a=b=1, the result is the triangle \\(2-|x|\\) for |x|≤2, zero outside. If a and b differ, the shape has a flat top of height \\(2\\min(a,b)\\) for |x|≤|a−b|. Its support ends at |x|=a+b. This is visible directly from the two sliding intervals.\n\nThe area of the convolution equals the product of the original areas, \\(4ab\\). That follows by integrating the overlap formula or by evaluating the spectral product at zero. If both original functions are divided by their areas to become probability densities, their convolution has unit area and describes the sum of independent uniform random variables.\n\nUse the convolution explorer to vary the two widths and shift x. The first plot shows the two intervals and their overlap at that selected shift; the second gives the complete convolution function. Predict the flat-top length and support before inspecting the graph. This is a geometric calculation of an integral, not an approximation produced by numerical quadrature.\n\n### A warning about commutativity and boundaries\n\nOn the whole line convolution is commutative by substituting q=x−r. It also has suitable associativity under integrability assumptions. On a finite spatial region with nontranslation-invariant boundaries, however, the response kernel may depend independently on x and r rather than only on x−r. In that case a more general Green-function integral is needed. Do not assume every linear PDE solution is an ordinary whole-line convolution.\n",
    "explorer": "convolutionOverlap",
    "checkpoints": [
      {
        "question": "Convolving two indicator functions supported on [−1,1] gives what value at x=0?",
        "choices": [
          "2",
          "1",
          "4"
        ],
        "correct": 0,
        "feedback": [
          "Correct: the two intervals coincide and have overlap length two.",
          "The integral measures overlap length, not height alone.",
          "Four is the total area of the convolution."
        ]
      }
    ]
  },
  {
    "id": "heat-kernel-spectrum",
    "section": 21,
    "title": "Session 4 · Solve the heat equation through its spectral decay",
    "body": "\n### Transform only the unbounded spatial variable\n\nFor \\(u_t=\\alpha u_{xx}\\), α>0, on the whole line, transform in x and retain t as a parameter. With sufficient regularity,\n\n$$\n\\widehat u_t(k,t)=-\\alpha k^2\\widehat u(k,t).\n$$\n\nEvery continuous wavenumber now satisfies an independent scalar ODE. The solution is \\(\\widehat u(k,t)=e^{-\\alpha k^2t}\\widehat f(k)\\). The zero-frequency component stays fixed, representing conservation of the integral. Every nonzero frequency is attenuated, with large |k| attenuated more rapidly.\n\nThe inverse transform of \\(e^{-\\alpha k^2t}\\) is\n\n$$\nK_t(x)=\\frac1{\\sqrt{4\\pi\\alpha t}}e^{-x^2/(4\\alpha t)}.\n$$\n\nThis follows from the Gaussian transform pair with the inverse normalization. The convolution theorem gives \\(u(x,t)=(K_t*f)(x)\\). The kernel is nonnegative and has integral one, so it forms a spatial weighted average of the initial profile. For bounded continuous f the average approaches f at every continuity point as t tends to zero, because the kernel concentrates near zero while retaining its total mass.\n\n### A solved Gaussian initial-value problem\n\nTake a normalized Gaussian with mean m and variance \\(s_0^2\\) as the initial field. Its transform is \\(e^{-ikm}e^{-s_0^2k^2/2}\\). Multiplying by the heat factor gives \\(e^{-ikm}e^{-(s_0^2+2\\alpha t)k^2/2}\\). Inverting,\n\n$$\nu(x,t)=\\frac{\\exp[-(x-m)^2/(2(s_0^2+2\\alpha t))]}{\\sqrt{2\\pi(s_0^2+2\\alpha t)}}.\n$$\n\nThe mean remains m, the mass stays one, and the variance grows linearly. This is the same law obtained by convolving independent Gaussian densities whose variances add. The spatial width grows like the square root of time; it does not expand linearly with time as the support of an ideal wave does.\n\nThe diffusion explorer displays the initial and current density, and the corresponding spectra. Change diffusivity, time and initial width. Observe how mass conservation fixes the zero-frequency value while spreading in position causes contraction in frequency. The center is fixed at zero for this experiment, so the transforms are real and positive.\n\n### Derive a conservation check without evaluating the solution\n\nIntegrate the heat equation over the whole line for a sufficiently decaying solution. The right side becomes \\(\\alpha[u_x]_{-\\infty}^{\\infty}=0\\). Thus total integral is constant. This agrees with the spectral argument at k=0 and the unit mass of the heat kernel. Three independent viewpoints therefore produce the same conservation law.\n\nFor squared-integrable fields, Plancherel's theorem gives \\(\\int|u|^2=(2\\pi)^{-1}\\int|\\widehat u|^2\\) with our convention. The spectral heat multiplier never exceeds one, proving nonincrease of the squared norm. Under suitable regularity this agrees with the direct integration-by-parts energy identity of Chapter 9.\n\n### Choose the appropriate method for the domain\n\nFor a finite rod, boundary conditions select discrete eigenfunctions; for a whole-line initial-value problem, Fourier transformation supplies continuous modes. For a half-line with zero boundary value, an odd extension and sine transform respect the boundary. For insulation, use an even extension and cosine transform. In all cases diffusion damps high spatial frequencies. The algebra changes because the domain and boundary conditions change, not because the underlying physical law is different.\n",
    "explorer": "gaussianHeat",
    "checkpoints": [
      {
        "question": "What is the variance after time t of a normalized Gaussian under heat diffusivity α?",
        "choices": [
          "Initial variance + 2αt.",
          "Initial variance multiplied by t.",
          "Initial variance − 2αt."
        ],
        "correct": 0,
        "feedback": [
          "Correct: the heat kernel has variance 2αt.",
          "The variances add through convolution.",
          "Forward diffusion spreads rather than concentrates."
        ]
      }
    ]
  }
];
export const sessions=data.map(s=>({...L('tutor-'+s.id,s.section,'Concept',s.title,s.body,'Guided tutoring · suggested course coverage'),explorer:s.explorer,checkpoints:s.checkpoints}));
