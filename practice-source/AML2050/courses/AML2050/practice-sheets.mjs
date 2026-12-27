// AML2050 Practice Sheets — All 14 Chapters
// 168 questions total (12 per chapter)
// Difficulty: 1–2 = Foundational [F], 3 = Advanced [A], 4 = Challenging [C], 5 = Exceptional [X]
// LaTeX math uses standard notation rendered by the app's math service.
// Source: Kreyszig 9e (ODEs, Fourier, Laplace), Ross 10e (Probability), Strauss 2e (PDEs).

export default {
  "code": "AML2050",
  "generatedAt": "2026-12-27",
  "pdfAsset": "courses/AML2050/assets/practice-sheets.pdf",
  "practiceSheets": [

    // ================================================================
    // Chapter 1 — ODE Foundations and Separable Equations
    // ================================================================
    {
      "chapterId": "aml2050-ode-separable",
      "chapterTitle": "ODE Foundations and Separable Equations",
      "reference": "Kreyszig 9e, §§1.1, 1.3",
      "questions": [
        {
          "id": "aml2050-ps-1-1", "difficulty": 2, "difficultyLabel": "Foundational",
          "source": "Kreyszig §1.1, Problems 1–8, p. 8",
          "title": "Classification of Differential Equations",
          "statement": "For each ODE state: (i) order, (ii) linear or nonlinear, (iii) if nonlinear, the offending term.",
          "parts": [
            "y'' + x^2 y' - e^x y = \\cos x",
            "(dy/dx)^2 + 4y = \\sin x",
            "y\\,y'' - (y')^2 = 0",
            "[1+(y')^2]^{3/2} = R\\,y''",
            "y''' + e^y y' = x^2"
          ],
          "answerHint": "(a) 2nd, linear. (b) 1st, nonlinear [(y')²]. (c) 2nd, nonlinear [yy'']. (d) 2nd, nonlinear. (e) 3rd, nonlinear [e^y]."
        },
        {
          "id": "aml2050-ps-1-2", "difficulty": 2, "difficultyLabel": "Foundational",
          "source": "Kreyszig §1.1, Examples 1 & 6, pp. 5, 8",
          "title": "Verification and Geometric Application",
          "statement": "Show that y = c/x satisfies xy' + y = 0. Find the curve through (1,1) with slope −y/x at every point.",
          "parts": [
            "Show y = c/x satisfies xy' + y = 0 for every c ≠ 0, x ≠ 0. Find the particular solution through (3, −2).",
            "Find the curve through (1,1) whose slope at every point equals −y/x.",
            "Explain why no member of the family y = c/x passes through the origin."
          ],
          "answerHint": "(a) y = −6/x. (b) y = 1/x (rectangular hyperbola). (c) y = c/x → ∞ at x = 0."
        },
        {
          "id": "aml2050-ps-1-3", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §1.3, Problem 7, p. 18",
          "title": "Separable ODE — Trigonometric",
          "statement": "Find the general solution of y'\\sin(mx) = y\\cos(mx), m ≠ 0. Verify by back-substitution.",
          "parts": [],
          "answerHint": "y = c[sin(mx)]^{1/m}."
        },
        {
          "id": "aml2050-ps-1-4", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §1.3, Problem 8, p. 18",
          "title": "Separable ODE — Partial Fractions",
          "statement": "Solve xy' = 4y² + y, then apply the initial condition y(1) = 1/5.",
          "parts": [
            "Find the general solution using partial fractions.",
            "Solve with y(1) = 1/5.",
            "Find the vertical asymptote and maximal domain."
          ],
          "answerHint": "(a) y = cx/(1−4cx). (b) y = x/(9−4x). (c) Asymptote x = 9/4."
        },
        {
          "id": "aml2050-ps-1-5", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §1.3, Problem 13, p. 18",
          "title": "RL Circuit — Exponential Decay",
          "statement": "Solve L dI/dt + RI = 0, I(0) = I₀. Find time constant τ and half-life t₁/₂.",
          "parts": ["Solve for I(t).", "Find τ = L/R and t₁/₂.", "Sketch I(t) labelling I₀, τ, t₁/₂."],
          "answerHint": "I(t) = I₀ e^{−t/τ}; τ = L/R; t₁/₂ = τ ln 2.",
          "hasDiagram": true
        },
        {
          "id": "aml2050-ps-1-6", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §1.3, Problem 11, p. 18",
          "title": "Gaussian Decay",
          "statement": "Solve dr/dt = −2t r, r(0) = r₀ > 0. Find r(t) and when r = r₀/e.",
          "parts": ["Find r(t).", "Find t with r(t) = r₀/e.", "Show r(t) > 0 for all finite t.", "Compare long-term decay with RL circuit."],
          "answerHint": "r(t) = r₀ e^{−t²}. r = r₀/e when t = 1."
        },
        {
          "id": "aml2050-ps-1-7", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §1.3, Example 5, pp. 14–15",
          "title": "Newton's Law of Cooling",
          "statement": "Thermometer at 20°C placed in 70°C room reads 32°C after 1 min. Find T(t) and when T = 60°C.",
          "parts": ["Formulate the ODE and solve.", "Determine when T = 60°C.", "Sketch T(t)."],
          "answerHint": "k ≈ −0.274 min⁻¹; T(t) = 70 − 50e^{kt}; t ≈ 5.86 min.",
          "hasDiagram": true
        },
        {
          "id": "aml2050-ps-1-8", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §1.3, Example 2, pp. 13–14",
          "title": "Radiocarbon Dating",
          "statement": "¹⁴C has half-life 5730 yr. Ötzi the Iceman has 52.5% of original ¹⁴C. When did he live?",
          "parts": ["Derive and solve the decay ODE.", "Estimate when Ötzi lived.", "Find age of bone with 30% ¹⁴C.", "Fraction remaining after 10 000 yr."],
          "answerHint": "(b) ≈ 5255 yr ago. (c) ≈ 9953 yr. (d) ≈ 29.85%."
        },
        {
          "id": "aml2050-ps-1-9", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §1.3, Example 5 (Torricelli), pp. 15–16",
          "title": "Torricelli's Law",
          "statement": "Water drains through hole of area A_H in cylindrical tank A_T. Outflow: v = 0.600√(2gh). Find draining time for A_T = 2 m², A_H = 10⁻³ m², H = 4 m.",
          "parts": ["Derive the ODE.", "Solve for h(t).", "Compute draining time numerically."],
          "answerHint": "h(t) = (√H − kt/2)²; draining time ≈ 3012 s ≈ 50.2 min.",
          "hasDiagram": true
        },
        {
          "id": "aml2050-ps-1-10", "difficulty": 4, "difficultyLabel": "Challenging",
          "source": "Kreyszig §1.5, Example 5; §1.3",
          "title": "Equilibrium Analysis and Phase Line",
          "statement": "For y' = y² − 1: find equilibria, classify stability, solve by separation, find solutions for y(0) = 0, 2, −2, state maximal intervals.",
          "parts": ["Find equilibria.", "Build phase line and classify.", "Solve by separation.", "Particular solutions for y(0) = 0, 2, −2.", "Maximal intervals of existence."],
          "answerHint": "y = ±1; y = −1 stable, y = +1 unstable. y(0)=0: y = −tanh x (all ℝ). y(0)=2: domain x < ½ ln 3.",
          "hasDiagram": true
        },
        {
          "id": "aml2050-ps-1-11", "difficulty": 4, "difficultyLabel": "Challenging",
          "source": "Kreyszig §1.3, Problem 4; Example 6, p. 17",
          "title": "Reduction to Separable Form",
          "statement": "Solve y' = (y+x)² via substitution v = y+x. Find particular solution y(0) = 0 and its maximal domain.",
          "parts": ["Show v = y+x gives v' = v² + 1.", "Solve for v(x); write y(x).", "Apply y(0) = 0.", "Verify."],
          "answerHint": "y = tan(x+C) − x. For y(0) = 0: y = tan x − x on (−π/2, π/2)."
        },
        {
          "id": "aml2050-ps-1-12", "difficulty": 5, "difficultyLabel": "Exceptional",
          "source": "Kreyszig §1.3, Problems 29–30, pp. 17–18",
          "title": "Escape Velocity",
          "statement": "Projectile launched from Earth with speed v₀. Gravity: F = −mgR²/(R+y)². Find escape velocity and max height for v₀ = 8 km/s.",
          "parts": ["Write first-order ODE for v(y).", "Integrate to get v² = v₀² − 2gRy/(R+y).", "Show v_esc = √(2gR) ≈ 11.2 km/s.", "Find y_max for v₀ = 8 km/s.", "Compare with flat-Earth estimate."],
          "answerHint": "v_esc ≈ 11.2 km/s. y_max ≈ 6690 km. Flat-Earth: 3265 km (error ≈ 51%).",
          "hasDiagram": true
        }
      ]
    },

    // ================================================================
    // Chapter 2 — Exact and Linear First-Order ODEs
    // ================================================================
    {
      "chapterId": "aml2050-ode-linear",
      "chapterTitle": "Exact and Linear First-Order ODEs",
      "reference": "Kreyszig 9e, §§1.4–1.5",
      "questions": [
        {
          "id": "aml2050-ps-2-1", "difficulty": 2, "difficultyLabel": "Foundational",
          "source": "Kreyszig §1.4, Problems 1–11, p. 25",
          "title": "Test for Exactness",
          "statement": "Test each equation for exactness. If exact, solve.",
          "parts": [
            "(2xy+3)dx + (x²−4y)dy = 0",
            "(y²−x²)dx + 2xy dy = 0",
            "cos(x+y)dx + (3y²+2y+cos(x+y))dy = 0"
          ],
          "answerHint": "(a) Exact; u = x²y+3x−2y²=c. (b) Not exact. (c) Exact; u = sin(x+y)+y³+y²=c."
        },
        {
          "id": "aml2050-ps-2-2", "difficulty": 2, "difficultyLabel": "Foundational",
          "source": "Kreyszig §1.4, Example 4, p. 23",
          "title": "Integrating Factor by Inspection",
          "statement": "Show −y dx + x dy = 0 is not exact. Find integrating factors F = 1/x² and F = 1/y². Solve and reconcile.",
          "parts": ["Verify non-exactness.", "Show F = 1/x² works. Solve.", "Show F = 1/y² also works.", "Verify both give the same general solution."],
          "answerHint": "Solution: y = cx."
        },
        {
          "id": "aml2050-ps-2-3", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §1.4, Theorem 1, p. 24",
          "title": "Integrating Factor via Formula",
          "statement": "For (y²+2y)dx − x dy = 0: find F(x) via (M_y−N_x)/N and solve.",
          "parts": ["Compute (M_y−N_x)/N; show it depends only on x.", "Find F(x).", "Solve the resulting exact equation."],
          "answerHint": "F = x; solution: x²y + xy² = c (verify)."
        },
        {
          "id": "aml2050-ps-2-4", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §1.5, pp. 27–29",
          "title": "Linear ODE — Integrating Factor Method",
          "statement": "Solve: (a) y' − y = e^{2x}, (b) y' + (2/x)y = 4x (x>0), (c) y' cos x + y sin x = cos²x.",
          "parts": ["y' − y = e^{2x}", "y' + (2/x)y = 4x, x>0", "y' cos x + y sin x = cos²x"],
          "answerHint": "(a) y = e^{2x} + ce^x. (b) y = x² + c/x². (c) y = (sin x + c)/cos x."
        },
        {
          "id": "aml2050-ps-2-5", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §1.5",
          "title": "IVP with Linear ODE",
          "statement": "Solve the IVP y' + y tan x = sin(2x), y(0) = 1. Write as y = A cos²x + B cos x sin x; find A, B.",
          "parts": [],
          "answerHint": "A = 1, B = −2 (verify by substitution)."
        },
        {
          "id": "aml2050-ps-2-6", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §1.5, Example 3, p. 29",
          "title": "Hormone Level Model",
          "statement": "y' + Ky = A + B cos(πt/12). Find general solution, identify steady-state periodic response, and solve for K=A=B=1.",
          "parts": ["Solve for general solution.", "Identify steady-state response.", "For K=A=B=1: find y(t) and sketch one period."],
          "answerHint": "Homogeneous: ce^{−Kt}. Particular: A/K + B·(K cos(πt/12)+(π/12)sin(πt/12))/(K²+(π/12)²)."
        },
        {
          "id": "aml2050-ps-2-7", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §1.5, pp. 30–31",
          "title": "Bernoulli Equation",
          "statement": "Solve: (a) y' + y = y², (b) y' − y = e^x y³ with y(0) = −1, (c) y' − y/x = x²y² (x>0).",
          "parts": ["y' + y = y²", "y' − y = e^x y³, y(0) = −1", "y' − y/x = x²y², x>0"],
          "answerHint": "(a) y = 1/(1+ce^x). (b) u = 1/y²; solve linear ODE. (c) u = 1/y; u' + u/x = −x²."
        },
        {
          "id": "aml2050-ps-2-8", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §1.5, Example 4, pp. 30–31",
          "title": "Logistic Equation",
          "statement": "Solve y' = Ay − By² (A,B>0). Show equilibria at y=0 (unstable) and y=A/B (stable). Solve for A=2, B=0.5, y(0)=1.",
          "parts": ["Write as Bernoulli; solve for y(t).", "Show stability of equilibria.", "Solve for A=2, B=0.5, y(0)=1; find time when y = ¾(A/B).", "Sketch."],
          "answerHint": "y(t) = (A/B)/(1+(A/(By₀)−1)e^{−At}). For A=2,B=0.5: A/B=4; y→4 as t→∞.",
          "hasDiagram": true
        },
        {
          "id": "aml2050-ps-2-9", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §1.5, Problem 27; §1.3 Example 4",
          "title": "Mixing Problem",
          "statement": "Tank: 100 L, 20 kg salt. Pure water in at 5 L/min; mixed out at 5 L/min. Find Q(t) and when Q = 5 kg.",
          "parts": ["Write ODE for Q(t).", "Solve and find when Q = 5 kg.", "Find lim_{t→∞} Q(t) and explain."],
          "answerHint": "Q(t) = 20e^{−t/20}. Q=5 at t = 20 ln 4 ≈ 27.7 min. Q → 0."
        },
        {
          "id": "aml2050-ps-2-10", "difficulty": 4, "difficultyLabel": "Challenging",
          "source": "Kreyszig §1.4, Example 2, p. 21",
          "title": "Exact ODE — IVP",
          "statement": "Solve (cos y sinh x + 1)dx − sin y cosh x dy = 0, y(0) = 2.",
          "parts": ["Verify exactness.", "Find the potential u(x,y).", "Apply y(0)=2 to get particular implicit solution."],
          "answerHint": "u = cos y cosh x + x = c; at y(0)=2: c = cos 2 · 1 + 0 ≈ 0.358."
        },
        {
          "id": "aml2050-ps-2-11", "difficulty": 4, "difficultyLabel": "Challenging",
          "source": "Kreyszig §1.4, Theorems 1–2, pp. 24–25",
          "title": "Integrating Factor — Both Theorems",
          "statement": "For (x²y²+2y)dx − x dy = 0: find F(x) and F*(y). Solve using the simpler one.",
          "parts": ["Compute (M_y−N_x)/N; find F(x).", "Compute (M_y−N_x)/(−M); find F*(y).", "Solve."],
          "answerHint": "F(x) = 1/x²; solution: xy² + 2y/x = c (implicit)."
        },
        {
          "id": "aml2050-ps-2-12", "difficulty": 5, "difficultyLabel": "Exceptional",
          "source": "Kreyszig §1.5, Problem 25, p. 33",
          "title": "Investment Growth with Continuous Compounding",
          "statement": "Account grows at rate r with deposits k/unit-time. Find balance y(t). For r=5%/yr, k=$2000/yr, y₀=$10 000: find y(30). Find k* for y(30)=$1 000 000.",
          "parts": ["Write and solve the linear ODE.", "Compute y(30) for given values.", "Find k* for y(30) = $1 000 000.", "Growth rate relative to deposits for large t."],
          "answerHint": "y(t) = e^{rt}(y₀ + k/r) − k/r. y(30) ≈ $108 929. k* ≈ $27 547/yr."
        }
      ]
    },

    // ================================================================
    // Chapter 3 — Higher-Order Linear ODEs
    // ================================================================
    {
      "chapterId": "aml2050-ode-higher",
      "chapterTitle": "Higher-Order Linear ODEs",
      "reference": "Kreyszig 9e, §§2.1–2.2, 2.4, 2.7–2.8, 2.10, 3.1–3.3",
      "questions": [
        {
          "id": "aml2050-ps-3-1", "difficulty": 2, "difficultyLabel": "Foundational",
          "source": "Kreyszig §2.6, pp. 73–76",
          "title": "Wronskian and Linear Independence",
          "statement": "Compute Wronskians of {e^x, e^{−x}} and {e^x, xe^x}. Show x² and x² ln x are independent on (0,∞). Can two independent solutions share a zero?",
          "parts": ["Wronskians of {e^x,e^{−x}} and {e^x,xe^x}.", "Linear independence of x², x² ln x on (0,∞).", "Can two independent solutions share a zero? Prove."],
          "answerHint": "W(e^x,e^{−x}) = −2 ≠ 0. W(e^x,xe^x) = e^{2x} ≠ 0. Abel's theorem: W either always zero or never zero; two independent solutions cannot share a zero (at a shared zero, W=0, contradiction)."
        },
        {
          "id": "aml2050-ps-3-2", "difficulty": 2, "difficultyLabel": "Foundational",
          "source": "Kreyszig §2.2, pp. 53–58",
          "title": "Characteristic Equation — Distinct Real Roots",
          "statement": "Solve: (a) y'' − 5y' + 6y = 0, (b) y'' + y' − 12y = 0 with y(0)=4, y'(0)=1, (c) 4y'' − 4y' + y = 0.",
          "parts": ["y'' − 5y' + 6y = 0", "y'' + y' − 12y = 0, y(0)=4, y'(0)=1", "4y'' − 4y' + y = 0"],
          "answerHint": "(a) y = Ae^{2x}+Be^{3x}. (b) Roots: 3,−4; apply ICs. (c) Repeated root r = 1/2; y = (A+Bx)e^{x/2}."
        },
        {
          "id": "aml2050-ps-3-3", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §2.2, pp. 53–58",
          "title": "Repeated and Complex Roots",
          "statement": "Solve: (a) y''+6y'+9y=0, (b) y''+4y=0, (c) y''−2y'+5y=0 with y(0)=1, y'(0)=1.",
          "parts": ["y''+6y'+9y=0", "y''+4y=0", "y''−2y'+5y=0, y(0)=1, y'(0)=1"],
          "answerHint": "(a) y=(A+Bx)e^{−3x}. (b) y=A cos 2x+B sin 2x. (c) Roots 1±2i; y=e^x(cos 2x + 0·sin 2x); apply ICs."
        },
        {
          "id": "aml2050-ps-3-4", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §2.5, pp. 69–72",
          "title": "Euler–Cauchy Equation",
          "statement": "Solve: (a) x²y''+xy'−y=0, (b) x²y''+xy'+y=0, (c) x²y''−3xy'+4y=0, y(1)=0, y'(1)=1.",
          "parts": ["x²y'' + xy' − y = 0 (x>0)", "x²y'' + xy' + y = 0 (complex exponents)", "x²y'' − 3xy' + 4y = 0, y(1)=0, y'(1)=1"],
          "answerHint": "(a) y = Ax + B/x. (b) y = cos(ln x)+B sin(ln x). (c) Repeated root m=2; y = x²(A+B ln x); ICs give A=0, B=1."
        },
        {
          "id": "aml2050-ps-3-5", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §2.7, pp. 80–87",
          "title": "Undetermined Coefficients",
          "statement": "Find general solutions: (a) y''−4y = 3e^{3x}, (b) y''+4y = cos(2x), (c) y''+2y'+y = 2xe^{−x}.",
          "parts": ["y'' − 4y = 3e^{3x}", "y'' + 4y = cos(2x) [resonance]", "y'' + 2y' + y = 2xe^{−x}"],
          "answerHint": "(a) y_p = e^{3x}/5. (b) y_p = (x/4)sin(2x) [resonance]. (c) y_p = x²e^{−x}."
        },
        {
          "id": "aml2050-ps-3-6", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §2.10, pp. 101–105",
          "title": "Variation of Parameters",
          "statement": "Find particular solutions: (a) y''−y = e^x/(1+e^x), (b) y''+y = sec x, 0<x<π/2.",
          "parts": ["y'' − y = e^x/(1+e^x)", "y'' + y = sec x, 0 < x < π/2"],
          "answerHint": "(a) y_p = ½e^x ln(1+e^x) − ½e^x. (b) y_p = x sin x + cos x ln|cos x|."
        },
        {
          "id": "aml2050-ps-3-7", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §2.4, pp. 61–68",
          "title": "Free Oscillations — Mass-Spring",
          "statement": "Mass m=1 kg, spring k=4 N/m: y''+4y=0, y(0)=1, y'(0)=−1. Find amplitude, frequency, period. Sketch two full cycles.",
          "parts": ["Solve for y(t).", "Find amplitude, angular frequency ω₀, period.", "Sketch two cycles."],
          "answerHint": "y = cos 2t − ½ sin 2t. Amplitude = √(1+¼) = √5/2. ω₀=2, T=π.",
          "hasDiagram": true
        },
        {
          "id": "aml2050-ps-3-8", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §2.4, pp. 61–68",
          "title": "Damped Oscillations",
          "statement": "y''+cy'+4y=0. Find critical damping. For c=1,2,4,6 classify. For c=1, y(0)=2, y'(0)=0: solve.",
          "parts": ["Find c_cr.", "Classify c=1,2,4,6.", "For c=1: solve IVP and find first zero crossing."],
          "answerHint": "c_cr = 2√4 = 4. c=1: underdamped; c=4: critical; c=6: overdamped."
        },
        {
          "id": "aml2050-ps-3-9", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Kreyszig §2.8, pp. 88–96",
          "title": "Forced Oscillations and Resonance",
          "statement": "Solve y''+9y = 10cos(ωt) for: (a) ω=1 (non-resonant), (b) ω=3 (resonant). Sketch both.",
          "parts": ["ω=1: find general solution.", "ω=3 (resonance): solve; show amplitude grows.", "Sketch both solutions."],
          "answerHint": "(a) y_p = 10cos t/8. (b) y_p = (10t/6)sin(3t) [linear growth].",
          "hasDiagram": true
        },
        {
          "id": "aml2050-ps-3-10", "difficulty": 4, "difficultyLabel": "Challenging",
          "source": "Kreyszig §§3.1–3.3, pp. 107–118",
          "title": "Third-Order Constant-Coefficient ODE",
          "statement": "Solve: (a) y'''−3y''+3y'−y=0, (b) y'''+y''−y'−y=0, (c) y'''−y' = e^x using variation of parameters.",
          "parts": ["y''' − 3y'' + 3y' − y = 0", "y''' + y'' − y' − y = 0", "y''' − y' = e^x"],
          "answerHint": "(a) Triple root r=1; y = (A+Bx+Cx²)e^x. (b) Roots: 1,−1,−1; y = Ae^x+(B+Cx)e^{−x}."
        },
        {
          "id": "aml2050-ps-3-11", "difficulty": 4, "difficultyLabel": "Challenging",
          "source": "Kreyszig §3.1, pp. 107–113",
          "title": "IVP — Fourth-Order ODE",
          "statement": "Solve y^{(4)}−5y''+4y=0, y(0)=y'(0)=y''(0)=y'''(0)=1.",
          "parts": ["Find all characteristic roots.", "Write general solution.", "Apply four initial conditions."],
          "answerHint": "Roots: ±1, ±2. y = Ae^x+Be^{−x}+Ce^{2x}+De^{−2x}. Apply ICs to find A,B,C,D."
        },
        {
          "id": "aml2050-ps-3-12", "difficulty": 5, "difficultyLabel": "Exceptional",
          "source": "Kreyszig §2.8, pp. 88–96 (beats)",
          "title": "Beats Phenomenon",
          "statement": "Solve y''+16y = 10cos(3.9t), y(0)=0, y'(0)=0. Show beat phenomenon: y = A(t)cos(ω̄t). Find beat frequency and period.",
          "parts": ["Find complete solution.", "Write as A(t)cos(ω̄t) for envelope A(t) and carrier ω̄.", "Find beat frequency and period.", "Sketch schematically."],
          "answerHint": "ω̄ = (4+3.9)/2 = 3.95; beat frequency = (4−3.9)/2 = 0.05; beat period = 2π/0.05 ≈ 125.7.",
          "hasDiagram": true
        }
      ]
    },

    // ================================================================
    // Chapter 4 — Counting and Probability Axioms
    // ================================================================
    {
      "chapterId": "aml2050-prob-events",
      "chapterTitle": "Counting and Probability Axioms",
      "reference": "Ross 10e, Chapters 1–2",
      "questions": [
        {
          "id": "aml2050-ps-4-1", "difficulty": 2, "difficultyLabel": "Foundational",
          "source": "Ross §§1.1–1.3, pp. 2–12",
          "title": "Counting Principle",
          "statement": "Licence plates (3 letters, 4 digits, no repetition within type). Committee of 4 from 6M+5W with ≥2W. 5M+5W in a row, no two men adjacent.",
          "parts": ["Count 7-character plates with 3 letters (no repeat) + 4 digits (no repeat).", "Count committees with ≥2 women.", "Count row arrangements with no adjacent men."],
          "answerHint": "(a) P(26,3)×P(10,4). (b) ∑_{k=2}^{4}C(5,k)C(6,4−k) = 215. (c) 5!×P(6,5) = 86 400."
        },
        {
          "id": "aml2050-ps-4-2", "difficulty": 2, "difficultyLabel": "Foundational",
          "source": "Ross §1.3, pp. 7–11",
          "title": "Permutations",
          "statement": "Arrangements of 8 books (3 must stay together). Arrangements of letters in MISSISSIPPI. Circular seatings of n people.",
          "parts": ["8 books, 3 must remain together.", "Arrangements of MISSISSIPPI.", "Distinct cyclic orders of n people."],
          "answerHint": "(a) 3!×6! = 4320. (b) 11!/(4!4!2!) = 34 650. (c) (n−1)!."
        },
        {
          "id": "aml2050-ps-4-3", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §1.4, pp. 13–21",
          "title": "Combinations and Binomial Coefficients",
          "statement": "Prove C(n,k) = C(n−1,k−1)+C(n−1,k) combinatorially. Count 5-card hands with exactly 3 aces. Find coefficient of x³y⁴ in (x+y)⁷.",
          "parts": ["Prove Pascal's identity combinatorially.", "5-card hands with exactly 3 aces.", "Coefficient of x³y⁴ in (x+y)⁷."],
          "answerHint": "(b) C(4,3)×C(48,2) = 4×1128 = 4512. (c) C(7,3) = 35."
        },
        {
          "id": "aml2050-ps-4-4", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §1.5, pp. 22–26",
          "title": "Multinomial Coefficients",
          "statement": "Divide 12 objects into groups of 3,4,5. Count T/F answer sheets with exactly 5T and ≥10T. Find coefficient of x²y²z³ in (x+y+z)⁷.",
          "parts": ["12 objects into groups 3,4,5.", "12 T/F questions: exactly 5T; at least 10T.", "Coefficient of x²y²z³ in (x+y+z)⁷."],
          "answerHint": "(a) 12!/(3!4!5!) = 27 720. (b) C(12,5)=792; C(12,10)+C(12,11)+C(12,12)=79. (c) 7!/(2!2!3!) = 210."
        },
        {
          "id": "aml2050-ps-4-5", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §§2.1–2.3, pp. 28–40",
          "title": "Sample Spaces and Events",
          "statement": "Two dice rolled. A={sum=7}, B={at least one die shows 4}. Find P(A), P(B), P(A∩B), P(A∪B). Are A,B mutually exclusive?",
          "parts": ["Describe |S| = 36.", "Find P(A), P(B), P(A∩B).", "Compute P(A∪B); are A,B mutually exclusive?"],
          "answerHint": "P(A)=6/36=1/6; P(B)=11/36; P(A∩B)=2/36; P(A∪B)=15/36. Not mutually exclusive."
        },
        {
          "id": "aml2050-ps-4-6", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §2.4, pp. 40–48",
          "title": "Inclusion-Exclusion",
          "statement": "P(A)=0.5, P(B)=0.4, P(C)=0.3, P(A∩B)=0.2, P(A∩C)=0.15, P(B∩C)=0.1, P(A∩B∩C)=0.05. Find P(A∪B∪C) and P(Aᶜ∩Bᶜ∩Cᶜ).",
          "parts": ["Compute P(A∪B∪C).", "Compute P(Aᶜ∩Bᶜ∩Cᶜ).", "Verify axioms."],
          "answerHint": "P(A∪B∪C) = 0.5+0.4+0.3−0.2−0.15−0.1+0.05 = 0.80. P(complement) = 0.20."
        },
        {
          "id": "aml2050-ps-4-7", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §2.5, pp. 48–54",
          "title": "Equally Likely Outcomes",
          "statement": "Box: 4 red, 6 blue, 5 green balls. Three drawn without replacement. Find P(all same colour), P(all different colours), P(at least one red).",
          "parts": ["P(all same colour).", "P(all different colours).", "P(at least one red)."],
          "answerHint": "(a) [C(4,3)+C(6,3)+C(5,3)]/C(15,3) = 34/455. (b) 4·6·5·6/C(15,3) [careful counting]. (c) 1−C(11,3)/C(15,3)."
        },
        {
          "id": "aml2050-ps-4-8", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross, Chapter 2",
          "title": "Card Game Probabilities",
          "statement": "5-card deal from standard deck. Find P(full house), P(flush), P(at least one ace).",
          "parts": ["P(full house).", "P(flush).", "P(at least one ace)."],
          "answerHint": "(a) 13·C(4,3)·12·C(4,2)/C(52,5). (b) 4·C(13,5)/C(52,5). (c) 1−C(48,5)/C(52,5)."
        },
        {
          "id": "aml2050-ps-4-9", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross, Chapter 1 introductory problem",
          "title": "Antenna Reliability",
          "statement": "5 antennas in a line, 2 defective. Signal passes if no two consecutive defectives. Find P(functional). Generalise for n antennas with m defective.",
          "parts": ["Enumerate all 10 configurations, count functional.", "Compute P(functional).", "Generalise."],
          "answerHint": "Functional configurations: 6 out of 10. P = 6/10 = 3/5."
        },
        {
          "id": "aml2050-ps-4-10", "difficulty": 4, "difficultyLabel": "Challenging",
          "source": "Ross, Chapter 2",
          "title": "Birthday Problem",
          "statement": "Find P(≥2 people share birthday) for n people. Find smallest n with P>0.5. Compute P(23).",
          "parts": ["Find formula for p(n).", "Find minimum n with p(n) > 0.5.", "Compute p(23) to 4 decimal places.", "Explain why threshold is surprisingly small."],
          "answerHint": "p(n) = 1 − 365!/((365−n)!·365^n). Minimum n = 23. p(23) ≈ 0.5073."
        },
        {
          "id": "aml2050-ps-4-11", "difficulty": 4, "difficultyLabel": "Challenging",
          "source": "Ross §1.6, pp. 26–29",
          "title": "Integer Solutions of Equations",
          "statement": "Non-negative integer solutions of x₁+x₂+x₃=10. Solutions with x_i≥2. Distributing 20 identical apples among 5 children, each ≥1.",
          "parts": ["Non-negative solutions of x₁+x₂+x₃=10.", "Solutions with x_i ≥ 2.", "20 apples, 5 children, each child ≥ 1."],
          "answerHint": "(a) C(12,2)=66. (b) Set y_i=x_i−2: C(6+2,2)=C(8,2)=28. (c) C(14,4)=1001."
        },
        {
          "id": "aml2050-ps-4-12", "difficulty": 5, "difficultyLabel": "Exceptional",
          "source": "Ross, Chapters 1–2",
          "title": "Probabilistic Proof of Combinatorial Identity",
          "statement": "Prove P(A∪B)=1−(1−p)(1−q) from independence. Prove ∑C(n,k)p^k(1−p)^{n−k}=1. Prove Vandermonde's identity combinatorially.",
          "parts": ["P(A∪B) = 1−(1−p)(1−q) from independence.", "∑_{k=0}^n C(n,k)p^k(1−p)^{n−k} = 1 via binomial theorem.", "Vandermonde: C(m+n,r) = ∑_{k=0}^r C(m,k)C(n,r−k)."],
          "answerHint": "(b) = (p+(1−p))^n = 1. (c) Count r-subsets of m+n elements by choosing k from first m, r−k from last n."
        }
      ]
    },

    // ================================================================
    // Chapter 5 — Conditional Probability and Independence
    // ================================================================
    {
      "chapterId": "aml2050-prob-conditional",
      "chapterTitle": "Conditional Probability and Independence",
      "reference": "Ross 10e, Chapter 3",
      "questions": [
        {
          "id": "aml2050-ps-5-1", "difficulty": 2, "difficultyLabel": "Foundational",
          "source": "Ross §3.1, pp. 67–75",
          "title": "Conditional Probability — Basic",
          "statement": "Card drawn at random. Given it is a face card (J,Q,K), find: P(king), P(heart), P(red king).",
          "parts": ["P(king | face card)", "P(heart | face card)", "P(red king | face card)"],
          "answerHint": "(a) 4/12 = 1/3. (b) 3/12 = 1/4. (c) 2/12 = 1/6."
        },
        {
          "id": "aml2050-ps-5-2", "difficulty": 2, "difficultyLabel": "Foundational",
          "source": "Ross §3.1",
          "title": "Multiplication Rule",
          "statement": "Urn: 5 red, 7 blue. Two drawn without replacement. Find P(both red), P(first red second blue).",
          "parts": ["P(both red).", "P(first red, second blue).", "Verify total probability = 1."],
          "answerHint": "(a) 5/12 × 4/11 = 20/132 ≈ 0.152. (b) 5/12 × 7/11 = 35/132."
        },
        {
          "id": "aml2050-ps-5-3", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §3.3, pp. 79–85",
          "title": "Total Probability",
          "statement": "Factory A: 60% output, 3% defect; Factory B: 40% output, 5% defect. Find P(defective) and P(from A | defective).",
          "parts": ["P(defective).", "P(from A | defective) via Bayes."],
          "answerHint": "(a) 0.6×0.03 + 0.4×0.05 = 0.038. (b) 0.018/0.038 ≈ 0.474."
        },
        {
          "id": "aml2050-ps-5-4", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §3.3",
          "title": "Bayes' Theorem — Medical Test",
          "statement": "Disease: 1% prevalence. Test: 95% sensitivity, 90% specificity. Find P(positive) and P(disease | positive). Discuss clinical relevance.",
          "parts": ["P(test positive).", "P(disease | positive).", "Clinical discussion."],
          "answerHint": "(a) 0.01×0.95+0.99×0.10 = 0.1085. (b) 0.0095/0.1085 ≈ 0.0876."
        },
        {
          "id": "aml2050-ps-5-5", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §3.3",
          "title": "Bayes' Theorem — Multiple Hypotheses",
          "statement": "Three boxes: Box 1 (2G,1S), Box 2 (1G,2S), Box 3 (3S). Box chosen uniformly, coin drawn gold. Find P(gold) and posterior for each box.",
          "parts": ["P(gold coin).", "Given gold, P(each box chosen).", "Given two gold draws from same box, update again."],
          "answerHint": "(a) ⅓·⅔+⅓·⅓+⅓·0 = 1/3. (b) P(B1|G)=2/3, P(B2|G)=1/3, P(B3|G)=0."
        },
        {
          "id": "aml2050-ps-5-6", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §3.4, pp. 86–95",
          "title": "Independence",
          "statement": "Events A,B with P(A)=P(B)=1/2. Determine independence for: (a) fair coin twice A={H1}, B={H2}, (b) P(A∩B)=1/3, (c) A,B mutually exclusive.",
          "parts": ["A={first head}, B={second head} from two coin tosses.", "P(A)=P(B)=1/2, P(A∩B)=1/3.", "A,B mutually exclusive."],
          "answerHint": "(a) Independent: P(A∩B)=1/4=P(A)P(B). (b) Not independent: 1/3≠1/4. (c) Not independent: P(A∩B)=0≠1/4."
        },
        {
          "id": "aml2050-ps-5-7", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §3.4",
          "title": "Pairwise vs. Mutual Independence",
          "statement": "Uniform on {1,2,3,4}. A={1,2}, B={1,3}, C={1,4}. Show pairwise independent but not mutually independent.",
          "parts": ["Show A,B pairwise independent (and similarly A,C and B,C).", "Show A,B,C not mutually independent."],
          "answerHint": "P(A∩B)=1/4=P(A)P(B) ✓. But P(A∩B∩C)=1/4 ≠ P(A)P(B)P(C)=1/8 ✗."
        },
        {
          "id": "aml2050-ps-5-8", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §3.4",
          "title": "Sequential Trials — Geometric",
          "statement": "Die rolled until 6 appears. P(first 6 on k-th roll). P(takes more than 3). Given >3 rolls, P(>6 rolls).",
          "parts": ["P(first 6 on k-th roll).", "P(more than 3 rolls).", "P(>6 | >3) using memorylessness."],
          "answerHint": "(a) (5/6)^{k-1}·(1/6). (b) (5/6)³ ≈ 0.579. (c) P(>6|>3) = P(>3) = (5/6)³ ≈ 0.579 [memoryless]."
        },
        {
          "id": "aml2050-ps-5-9", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross, Chapter 3",
          "title": "Reliability Analysis",
          "statement": "3 components in series, each fails with p=0.1. Find system reliability. Two such subsystems in parallel. Series length to get reliability <0.5.",
          "parts": ["Series reliability.", "Two-series-subsystem in parallel.", "Series length for reliability < 0.5."],
          "answerHint": "(a) 0.9³ = 0.729. (b) 1−(1−0.729)² ≈ 0.927. (c) 0.9^n < 0.5 → n ≥ 7."
        },
        {
          "id": "aml2050-ps-5-10", "difficulty": 4, "difficultyLabel": "Challenging",
          "source": "Ross, Chapter 3",
          "title": "Prosecutor's Fallacy",
          "statement": "Database: 1M people. P(false match)=10⁻⁶. One match found. Find P(guilty | match). Explain prosecutor's fallacy. Prior guilt probability 10⁻³: recompute.",
          "parts": ["P(guilty | match) with prior 1/10⁶.", "Explain P(match|innocent) ≠ P(innocent|match).", "With prior 10⁻³: recompute P(guilty|match)."],
          "answerHint": "(a) ≈ 1/2. (c) With prior 10⁻³: posterior ≈ 1000·10⁻³/(1000·10⁻³+1) ≈ 0.5 (Bayes)."
        },
        {
          "id": "aml2050-ps-5-11", "difficulty": 4, "difficultyLabel": "Challenging",
          "source": "Ross §3.3",
          "title": "Genetic Inheritance",
          "statement": "Parent is carrier Aa (prob 2/3) or AA (prob 1/3). Each child of carrier×recessive has 1/2 chance of recessive trait. After n dominant children, update P(carrier). Find n for <5%.",
          "parts": ["Update P(carrier) after 3 dominant children.", "Generalise to n children.", "Find n for P(carrier) < 5%."],
          "answerHint": "P(carrier after n) = 2^{1-n}/(2^{1-n}+1). Below 5% when n ≥ 5 (P ≈ 0.040)."
        },
        {
          "id": "aml2050-ps-5-12", "difficulty": 5, "difficultyLabel": "Exceptional",
          "source": "Ross, Chapter 3",
          "title": "Monty Hall Problem",
          "statement": "3 doors, 1 car. After choosing door 1, host opens a losing door. Find P(win|switch) and P(win|stay). Generalise to n doors. Show uniform host gives no advantage.",
          "parts": ["Compute P(win|switch) and P(win|stay) rigorously.", "Generalise to n doors (host opens n−2 losing doors).", "Uniform host: show no advantage from switching."],
          "answerHint": "P(win|switch) = 2/3; P(win|stay) = 1/3. With n doors: P(win|switch) = (n−1)/n · 1/(n−2) = 1/(n−2)... actually (n−1)/(n(n−2))×(n−2) = (n−1)/n."
        }
      ]
    },

    // ================================================================
    // Chapter 6 — Discrete Random Variables and Moments
    // ================================================================
    {
      "chapterId": "aml2050-prob-discrete",
      "chapterTitle": "Discrete Random Variables and Moments",
      "reference": "Ross 10e, Chapter 4",
      "questions": [
        {
          "id": "aml2050-ps-6-1", "difficulty": 2, "difficultyLabel": "Foundational",
          "source": "Ross §§4.1–4.2, pp. 113–122",
          "title": "PMF and CDF",
          "statement": "X has PMF p(k) = ck² for k = 1,2,3. Find c, CDF F(x), P(X≥2), P(X≤1.5).",
          "parts": ["Find c.", "Compute CDF F(x) for all x.", "Find P(X≥2) and P(X≤1.5)."],
          "answerHint": "c = 1/14. F(1)=1/14, F(2)=5/14, F(3)=1. P(X≥2)=13/14."
        },
        {
          "id": "aml2050-ps-6-2", "difficulty": 2, "difficultyLabel": "Foundational",
          "source": "Ross §§4.3–4.4, pp. 122–132",
          "title": "Expected Value and Variance",
          "statement": "X takes values −2,−1,0,1,2 with equal probability 1/5. Find E[X], Var(X). Let Y=3X+1; find E[Y], Var(Y).",
          "parts": ["Compute E[X] and E[X²].", "Compute Var(X) = E[X²]−(E[X])².", "Find E[Y] and Var(Y)."],
          "answerHint": "E[X]=0; E[X²]=2; Var(X)=2. E[Y]=1; Var(Y)=9·2=18."
        },
        {
          "id": "aml2050-ps-6-3", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §4.6, pp. 134–140",
          "title": "Binomial Distribution",
          "statement": "Fair coin, 10 tosses. Find P(X=5), P(X≥8), P(3≤X≤7), E[X], Var(X), P(X≥1).",
          "parts": ["P(X=5), P(X≥8), P(3≤X≤7).", "E[X] and Var(X).", "P(X≥1)."],
          "answerHint": "P(X=5)=252/1024≈0.246. E[X]=5; Var(X)=2.5. P(X≥1)=1−(1/2)^{10}≈0.999."
        },
        {
          "id": "aml2050-ps-6-4", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §4.7, pp. 141–151",
          "title": "Poisson Distribution",
          "statement": "Calls arrive at λ=4/hr. Find P(X=6) in 1 hr. P(fewer than 3 calls in 30 min). Prove E[X]=Var(X)=λ.",
          "parts": ["P(X=6) with λ=4.", "P(X<3) with λ=2 (30 min).", "Prove E[X]=Var(X)=λ."],
          "answerHint": "(a) e^{−4}·4⁶/6! ≈ 0.1042. (b) e^{−2}(1+2+2) = 5e^{−2} ≈ 0.677."
        },
        {
          "id": "aml2050-ps-6-5", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §4.8, pp. 152–158",
          "title": "Geometric Distribution and Memorylessness",
          "statement": "X~Geom(p). Prove E[X]=1/p by series. Prove memoryless property. For p=0.2, find P(X>5).",
          "parts": ["Prove E[X]=1/p.", "Prove P(X>m+n|X>m)=P(X>n).", "P(X>5) for p=0.2."],
          "answerHint": "P(X>5) = (0.8)^5 = 0.3277."
        },
        {
          "id": "aml2050-ps-6-6", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §4.7",
          "title": "Poisson Approximation to Binomial",
          "statement": "n=1000, p=0.003, λ=3. Compute exact P(X=0,1) via binomial and approximate via Poisson. Compare.",
          "parts": ["Exact P(X=0) and P(X=1) via binomial.", "Poisson approximation with λ=3.", "When is approximation most accurate?"],
          "answerHint": "P(X=0)=(0.997)^{1000}≈e^{−3}≈0.0498. Poisson: e^{−3}=0.0498. Excellent agreement."
        },
        {
          "id": "aml2050-ps-6-7", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §4.8",
          "title": "Hypergeometric Distribution",
          "statement": "Lot: 20 items, 4 defective. Sample of 5. Write PMF of X=number defective. Compute P(X=0,1,2). Find E[X].",
          "parts": ["Write hypergeometric PMF.", "Compute P(X=0), P(X=1), P(X=2).", "E[X] = nK/N."],
          "answerHint": "E[X] = 5×4/20 = 1. P(X=0)=C(16,5)/C(20,5)≈0.282."
        },
        {
          "id": "aml2050-ps-6-8", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §4.3",
          "title": "Functions of Discrete Random Variables",
          "statement": "X~B(4,0.5). Find PMF of Y=X². Compute E[Y] directly. Verify via E[X²]=Var(X)+(E[X])².",
          "parts": ["Find PMF of Y=X².", "Compute E[Y] from PMF.", "Verify using Var formula."],
          "answerHint": "E[X²]=Var(X)+μ²=1+4=5. E[Y]=5."
        },
        {
          "id": "aml2050-ps-6-9", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §§4.3–4.4",
          "title": "Probability Generating Functions",
          "statement": "PGF G(z)=E[z^X]. Show G(z)=(q+pz)^n for X~B(n,p). Derive E[X]=G'(1) and Var(X). Find E[X(X−1)].",
          "parts": ["Show G(z)=(q+pz)^n.", "Derive E[X]=G'(1) and Var formula.", "Find E[X(X−1)]=G''(1)."],
          "answerHint": "G''(1) = n(n−1)p². E[X(X−1)] = n(n−1)p²."
        },
        {
          "id": "aml2050-ps-6-10", "difficulty": 4, "difficultyLabel": "Challenging",
          "source": "Ross §4.4",
          "title": "Markov's and Chebyshev's Inequalities",
          "statement": "State and prove Markov's inequality P(X≥a)≤μ/a. Prove Chebyshev's: P(|X−μ|≥kσ)≤1/k². For X~Pois(4): compare Chebyshev bound with exact P(|X−4|≥4).",
          "parts": ["State and prove Markov's inequality.", "State and prove Chebyshev's inequality.", "Numerical comparison for X~Pois(4)."],
          "answerHint": "Chebyshev bound: P(|X−4|≥4)≤1/4²=1/16=0.0625. Exact: P(X=0)+P(X≥8)=e^{−4}(1+∑...)."
        },
        {
          "id": "aml2050-ps-6-11", "difficulty": 4, "difficultyLabel": "Challenging",
          "source": "Ross §4.8",
          "title": "Negative Binomial Distribution",
          "statement": "X = trials until r-th success. Verify PMF. Show E[X]=r/p. For r=3, p=0.4: compute P(X=5) and E[X].",
          "parts": ["Verify PMF sums to 1.", "Show E[X]=r/p using X=G₁+⋯+G_r.", "For r=3,p=0.4: P(X=5) and E[X]."],
          "answerHint": "E[X]=3/0.4=7.5. P(X=5)=C(4,2)·(0.4)³·(0.6)² = 6·0.064·0.36 ≈ 0.138."
        },
        {
          "id": "aml2050-ps-6-12", "difficulty": 5, "difficultyLabel": "Exceptional",
          "source": "Ross, Chapter 6 (introductory)",
          "title": "Joint Discrete Distribution",
          "statement": "Joint PMF p(i,j)=c(i+j) for i=1,2, j=1,2,3. Find c, marginals, independence, E[XY], Cov(X,Y).",
          "parts": ["Find c.", "Find marginal PMFs p_X, p_Y.", "Are X,Y independent?", "Compute E[XY], E[X]E[Y], Cov(X,Y)."],
          "answerHint": "∑p(i,j)=c·(2+3+4+3+4+5)=21c=1; c=1/21. X,Y not independent (p(1,1)≠p_X(1)p_Y(1))."
        }
      ]
    },

    // ================================================================
    // Chapter 7 — Continuous Random Variables
    // ================================================================
    {
      "chapterId": "aml2050-prob-continuous",
      "chapterTitle": "Continuous Random Variables",
      "reference": "Ross 10e, Chapter 5",
      "questions": [
        {
          "id": "aml2050-ps-7-1", "difficulty": 2, "difficultyLabel": "Foundational",
          "source": "Ross §§5.1–5.2, pp. 196–204",
          "title": "PDF Verification and CDF",
          "statement": "f(x) = cx² for 0≤x≤2, 0 otherwise. Find c, CDF F(x), P(1≤X≤1.5), P(X>1).",
          "parts": ["Find c.", "Find CDF F(x).", "P(1≤X≤1.5) and P(X>1)."],
          "answerHint": "c=3/8. F(x)=x³/8. P(1≤X≤1.5)=(1.5³−1)/8=1.375/8≈0.172. P(X>1)=7/8."
        },
        {
          "id": "aml2050-ps-7-2", "difficulty": 2, "difficultyLabel": "Foundational",
          "source": "Ross §5.3, pp. 204–208",
          "title": "Uniform Distribution",
          "statement": "X~U(a,b). Derive E[X]=(a+b)/2 and Var(X)=(b−a)²/12. For X~U(0,1): P(|X−0.5|<0.2). For X~U(0,10): P(X<3|X<6).",
          "parts": ["Derive E[X] and Var(X) from PDF.", "P(|X−0.5|<0.2) for X~U(0,1).", "P(X<3|X<6) for X~U(0,10)."],
          "answerHint": "(b) P(0.3<X<0.7)=0.4. (c) P(X<3∩X<6)/P(X<6) = 0.3/0.6 = 0.5."
        },
        {
          "id": "aml2050-ps-7-3", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §5.4, pp. 208–221",
          "title": "Normal Distribution",
          "statement": "X~N(70,100). Find P(60<X<80) and x₀ with P(X>x₀)=0.025. Prove E[X]=μ.",
          "parts": ["P(60<X<80) via Z-table.", "Find x₀ with P(X>x₀)=0.025.", "Prove E[X]=μ from PDF definition."],
          "answerHint": "(a) P(−1<Z<1)≈0.683. (b) x₀=μ+1.96σ=59.8 (for μ=50,σ=5)."
        },
        {
          "id": "aml2050-ps-7-4", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §5.5, pp. 222–229",
          "title": "Exponential Distribution and Memorylessness",
          "statement": "X~Exp(λ). Derive E[X]=1/λ and Var(X). Prove memoryless property. For λ=0.01: P(X>150).",
          "parts": ["Derive E[X]=1/λ and Var=1/λ².", "Prove P(X>s+t|X>s)=P(X>t).", "P(T>150) for λ=0.01."],
          "answerHint": "P(T>150)=e^{−1.5}≈0.223."
        },
        {
          "id": "aml2050-ps-7-5", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §5.6, pp. 229–234",
          "title": "Gamma Distribution",
          "statement": "Gamma(α,λ): verify ∫f=1, derive E[X]=α/λ and Var=α/λ². Show Gamma(1,λ)=Exp(λ).",
          "parts": ["Verify PDF integrates to 1.", "Show E[X]=α/λ, Var=α/λ².", "Show Gamma(1,λ)=Exp(λ)."],
          "answerHint": "Gamma(1,λ): f(x)=λe^{−λx}=Exp(λ) density ✓."
        },
        {
          "id": "aml2050-ps-7-6", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §5.7, pp. 234–244",
          "title": "Transformation of Random Variables",
          "statement": "X~U(0,1). Find PDF of Y=−ln X. Find PDF of W=X². Find PDF of V=√X.",
          "parts": ["PDF of Y = −ln X.", "PDF of W = X².", "PDF of V = √X."],
          "answerHint": "(a) Y~Exp(1): f_Y(y)=e^{−y}, y>0. (b) f_W(w)=1/(2√w), 0<w<1. (c) f_V(v)=2v, 0<v<1."
        },
        {
          "id": "aml2050-ps-7-7", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §5.4",
          "title": "Normal Approximation to Binomial",
          "statement": "X~B(100,0.4). Find E[X], Var(X). Approximate P(X≤45) and P(35≤X≤50) with continuity correction.",
          "parts": ["E[X] and Var(X).", "P(X≤45) with normal approximation and continuity correction.", "P(35≤X≤50) similarly."],
          "answerHint": "μ=40, σ²=24, σ≈4.9. P(X≤45)≈P(Z≤1.12)≈0.869."
        },
        {
          "id": "aml2050-ps-7-8", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §§5.1–5.2",
          "title": "Expected Value from PDF",
          "statement": "f(x)=xe^{−x} for x>0. Verify ∫f=1. Compute E[X], E[X²], Var(X).",
          "parts": ["Verify f integrates to 1.", "Compute E[X] and E[X²] by integration.", "Compute Var(X) and standard deviation."],
          "answerHint": "E[X]=2 (Gamma(2,1)). E[X²]=6. Var=2. σ=√2."
        },
        {
          "id": "aml2050-ps-7-9", "difficulty": 3, "difficultyLabel": "Advanced",
          "source": "Ross §5.5",
          "title": "Reliability Engineering",
          "statement": "Device lifetime T~Exp(0.01) hr. Find R(t), MTTF. Three independent devices: P(all survive 100 hr), P(at least one fails in 100 hr).",
          "parts": ["R(t) = P(T>t) and MTTF.", "P(all three survive 100 hr).", "P(at least one fails within 100 hr)."],
          "answerHint": "R(t)=e^{−0.01t}; MTTF=100 hr. P(all)=e^{−3}≈0.050. P(at least 1 fails)=1−e^{−3}≈0.950."
        },
        {
          "id": "aml2050-ps-7-10", "difficulty": 4, "difficultyLabel": "Challenging",
          "source": "Ross §5.5",
          "title": "Hazard Rate Function",
          "statement": "Hazard rate h(t)=f(t)/(1−F(t)). Show R(t)=exp[−∫₀ᵗ h]. For Weibull h=λβt^{β-1}: find f,F. For β=2,λ=0.1: find P(T>2).",
          "parts": ["Show R(t) = exp[−∫₀ᵗ h(s)ds].", "For h=λβt^{β-1}: find f(t) and F(t).", "P(T>2) with β=2, λ=0.1."],
          "answerHint": "R(t)=e^{−λt^β}. P(T>2)=e^{−0.1·4}=e^{−0.4}≈0.670."
        },
        {
          "id": "aml2050-ps-7-11", "difficulty": 4, "difficultyLabel": "Challenging",
          "source": "Ross, Chapter 6 (introductory)",
          "title": "Joint Continuous Distribution",
          "statement": "f(x,y)=2e^{−x−2y}, x,y>0. Verify, find marginals, check independence, find P(X<Y).",
          "parts": ["Verify ∫∫f=1.", "Marginal PDFs f_X, f_Y.", "Are X,Y independent?", "P(X<Y)."],
          "answerHint": "f_X=e^{−x}, f_Y=2e^{−2y}; joint=product; independent. P(X<Y)=∫₀^∞∫₀^y 2e^{−x−2y}dx dy = 1/3."
        },
        {
          "id": "aml2050-ps-7-12", "difficulty": 5, "difficultyLabel": "Exceptional",
          "source": "Ross §6.6",
          "title": "Order Statistics",
          "statement": "X₁,...,X_n i.i.d. U(0,1). Find CDF of X_{(k)}, its PDF, E[X_{(k)}]. For n=3: find PDF and E of median X_{(2)}.",
          "parts": ["CDF F_{(k)}(x) using binomial.", "PDF of X_{(k)}.", "E[X_{(k)}].", "For n=3: PDF and E of median."],
          "answerHint": "E[X_{(k)}]=k/(n+1). Median n=3: E[X_{(2)}]=2/4=1/2. f_{(2)}(x)=6x(1−x)."
        }
      ]
    },

    // ================================================================
    // Chapters 8–14: Store question titles and brief answerHints only
    // (Full statements are in the PDF)
    // ================================================================

    {
      "chapterId": "aml2050-conservation",
      "chapterTitle": "Conservation-Law Modelling",
      "reference": "Kreyszig 9e, §§9.4, 9.7–9.8; Strauss 2e, §§1.1, 1.3–1.4",
      "questions": [
        { "id": "aml2050-ps-8-1", "difficulty": 2, "difficultyLabel": "Foundational", "source": "Kreyszig §9.7", "title": "Gradient and Directional Derivative", "statement": "For f = x²+2y²+3z²: compute ∇f at P=(1,1,1), directional derivative in u=(1,2,2)/3, and direction of maximum increase.", "parts": [], "answerHint": "∇f=(2,4,6). Dir. deriv. = 28/9. Max direction: (2,4,6)/√56." },
        { "id": "aml2050-ps-8-2", "difficulty": 2, "difficultyLabel": "Foundational", "source": "Kreyszig §9.8; Strauss §1.3", "title": "Divergence and Flux", "statement": "F=(x²,y²,z²). Compute ∇·F. Interpret ∇·F>0. Write continuity equation for ρv.", "parts": [], "answerHint": "∇·F = 2x+2y+2z." },
        { "id": "aml2050-ps-8-3", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §1.3; Kreyszig §§9.8, 10.7", "title": "Continuity Equation", "statement": "Derive ∂_t ρ + ∇·(ρv) = 0 from mass balance. Show incompressible case gives ∇·v=0.", "parts": [], "answerHint": "Apply divergence theorem to mass in V, localise." },
        { "id": "aml2050-ps-8-4", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §§1.3, 2.3; Kreyszig §12.5", "title": "Heat Equation Derivation", "statement": "From Fourier's law q=−κ∇T, derive ρc_p T_t = κ∇²T + Q. In 1D: T_t = αT_xx.", "parts": [], "answerHint": "Energy balance: ∂_t(ρc_pT) = −∇·q+Q = κ∇²T+Q." },
        { "id": "aml2050-ps-8-5", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §2.1; Kreyszig §12.2", "title": "Wave Equation Derivation", "statement": "Taut string: derive u_tt = c²u_xx where c²=T₀/ρ from Newton's law on a string element.", "parts": [], "answerHint": "Net force ≈ T₀ u_xx Δx = ρΔx u_tt." },
        { "id": "aml2050-ps-8-6", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §1.6; Kreyszig §12.1", "title": "Classification of Second-Order PDEs", "statement": "Classify: Laplace, heat, wave equations. Classify u_xx+xu_yy=0 at x>0,0,<0. Find discriminant for 3u_xx+4u_xy+u_yy=0.", "parts": [], "answerHint": "Laplace: elliptic. Heat: parabolic. Wave: hyperbolic. 3u_xx+4u_xy+u_yy: Δ=4−3=1>0 hyperbolic." },
        { "id": "aml2050-ps-8-7", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §§1.1, 1.3", "title": "Traffic Flow Conservation", "statement": "Traffic: ρ_t+q_x=0 with q=v_max ρ(1−ρ/ρ_max). Show characteristics travel at c(ρ)=q'(ρ).", "parts": [], "answerHint": "c(ρ)=v_max(1−2ρ/ρ_max)." },
        { "id": "aml2050-ps-8-8", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §6.1; Kreyszig §12.10", "title": "Laplace Equation as Steady State", "statement": "Show steady-state heat equation is ∇²T=0. Solve T''=0 on [0,L] with T(0)=T_a, T(L)=T_b.", "parts": [], "answerHint": "T(x) = T_a + (T_b−T_a)x/L (linear)." },
        { "id": "aml2050-ps-8-9", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §2.1", "title": "Elasticity — 1D Bar", "statement": "Bar with E, ρ: derive u_tt = (E/ρ)u_xx. For steel: compute wave speed. Compare with air.", "parts": [], "answerHint": "c=√(E/ρ)=√(200e9/7800)≈5063 m/s ≫ 340 m/s." },
        { "id": "aml2050-ps-8-10", "difficulty": 4, "difficultyLabel": "Challenging", "source": "Strauss §1.3", "title": "Nonlinear Conservation — Burgers' Equation", "statement": "u_t+uu_x=0. Show characteristics are lines x=x₀+u₀t. For u(x,0)=1−x on [0,2]: find shock time.", "parts": [], "answerHint": "Shock forms when characteristics first cross; for u₀=1−x: shock at t=1." },
        { "id": "aml2050-ps-8-11", "difficulty": 4, "difficultyLabel": "Challenging", "source": "Strauss §6.1", "title": "Poisson Equation with Source", "statement": "−u''=f on [0,1], u(0)=u(1)=0. Solve for f=1 and f=π²sin(πx). Prove uniqueness.", "parts": [], "answerHint": "f=1: u=x(1−x)/2. f=π²sin(πx): u=sin(πx)." },
        { "id": "aml2050-ps-8-12", "difficulty": 5, "difficultyLabel": "Exceptional", "source": "Kreyszig §§12.7–12.8; Strauss", "title": "Rectangular Membrane — 2D Wave", "statement": "u_tt=c²(u_xx+u_yy) on [0,a]×[0,b], zero BCs. Find eigenfrequencies ω_mn. For a=b=c=1: five lowest frequencies.", "parts": [], "answerHint": "ω_mn=cπ√(m²/a²+n²/b²). Lowest: (1,1),(1,2),(2,1),(2,2),(1,3) or (3,1)." }
      ]
    },

    {
      "chapterId": "aml2050-pde-models",
      "chapterTitle": "Wave, Diffusion and Classification",
      "reference": "Strauss 2e, §§1.6, 2.1–2.5; Kreyszig 9e, §§12.1–12.4",
      "questions": [
        { "id": "aml2050-ps-9-1", "difficulty": 2, "difficultyLabel": "Foundational", "source": "Strauss §1.6; Kreyszig §12.1", "title": "Classification of PDEs", "statement": "Classify: u_xx+u_yy=0, u_t=3u_xx, u_tt=9u_xx, u_xx+2u_xy+u_yy=0, u_xx−xu_yy=0.", "parts": [], "answerHint": "Laplace: elliptic. Heat: parabolic. Wave (c²=9): hyperbolic. Last: Δ=1−1=0 parabolic. x-dependent: type changes at x=0." },
        { "id": "aml2050-ps-9-2", "difficulty": 2, "difficultyLabel": "Foundational", "source": "Strauss §2.1; Kreyszig §12.4", "title": "D'Alembert's Solution", "statement": "u_tt=c²u_xx with ICs φ(x) and ψ(x). Solve for: (a) φ=sin x, ψ=0. (b) φ=0, ψ=1. (c) φ=e^{−x²}, ψ=0.", "parts": [], "answerHint": "(a) u=½[sin(x+ct)+sin(x−ct)]=sin x cos(ct). (b) u=t." },
        { "id": "aml2050-ps-9-3", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §2.1", "title": "Domain of Dependence and Causality", "statement": "u_tt=4u_xx. Domain of dependence of (3,2). Range of influence of [0,1]. Sketch characteristics.", "parts": [], "answerHint": "c=2; domain of dependence at (3,2): [3−4,3+4]=[-1,7] on t=0 axis.", "hasDiagram": true },
        { "id": "aml2050-ps-9-4", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §2.4; Kreyszig §12.6", "title": "Heat Kernel Verification", "statement": "Φ=(4παt)^{−½}e^{−x²/(4αt)}. Verify Φ_t=αΦ_xx. Show ∫Φ dx=1. Explain Φ→δ(x) as t→0⁺.", "parts": [], "answerHint": "Differentiate directly. ∫Φ dx=1 by Gaussian integral." },
        { "id": "aml2050-ps-9-5", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §2.4", "title": "Heat Equation on Whole Line", "statement": "u_t=αu_xx, u(x,0)=e^{−|x|}. Write solution as convolution, evaluate in closed form, find u(0,t).", "parts": [], "answerHint": "u(0,t) = e^{αt}erfc(√(αt)) → 0 as t→∞." },
        { "id": "aml2050-ps-9-6", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §2.2", "title": "Energy Method — Wave Equation", "statement": "E(t)=½∫₀^L(u_t²+c²u_x²)dx. Show dE/dt=0. Prove uniqueness. Interpret terms.", "parts": [], "answerHint": "dE/dt = [c²u_x u_t]₀^L = 0 (Dirichlet BCs). Kinetic + potential energy conserved." },
        { "id": "aml2050-ps-9-7", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §§2.1, 4.1; Kreyszig §12.3", "title": "Wave Equation — Finite String", "statement": "u_tt=u_xx on [0,π], u=0 at ends, u(x,0)=sin x+½sin(2x), u_t(x,0)=0.", "parts": [], "answerHint": "u = sin x cos t + ½ sin(2x)cos(2t)." },
        { "id": "aml2050-ps-9-8", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §§2.3, 4.1; Kreyszig §12.5", "title": "Heat Equation — Decay of Modes", "statement": "u_t=u_xx on [0,π], Dirichlet, u(x,0)=x(π−x). Which modes decay fastest? Compute b₁,b₂,b₃.", "parts": [], "answerHint": "b_n=8/((nπ)³) for n odd, 0 for n even. n=1 slowest decay (rate 1), n=2 four times faster." },
        { "id": "aml2050-ps-9-9", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §5.5; Kreyszig §12.3", "title": "Nonhomogeneous Wave Equation", "statement": "u_tt−u_xx=sin x cos t on [0,π], zero BCs, zero ICs. Expand in eigenfunctions.", "parts": [], "answerHint": "n=1 gives resonance: T₁''−T₁=−sin t → T₁=½t sin t (growing)." },
        { "id": "aml2050-ps-9-10", "difficulty": 4, "difficultyLabel": "Challenging", "source": "Strauss §1.6", "title": "Canonical Form — Hyperbolic PDE", "statement": "u_xx−4u_xy+3u_yy=0. Find characteristics, introduce ξ,η, reduce to u_{ξη}=0. Solve.", "parts": [], "answerHint": "Characteristics: y=x+c₁, y=3x+c₂. ξ=y−x, η=y−3x. u_{ξη}=0 → u=F(ξ)+G(η)." },
        { "id": "aml2050-ps-9-11", "difficulty": 4, "difficultyLabel": "Challenging", "source": "Strauss §2.4", "title": "Diffusion on Semi-Infinite Domain", "statement": "u_t=αu_xx, x>0, u(0,t)=T₀, u(x,0)=0. Use η=x/(2√(αt)) to reduce to ODE. Solve.", "parts": [], "answerHint": "u(x,t) = T₀ erfc(x/(2√(αt)))." },
        { "id": "aml2050-ps-9-12", "difficulty": 5, "difficultyLabel": "Exceptional", "source": "Strauss §§2.1, 2.3", "title": "Finite vs. Infinite Propagation Speed", "statement": "Compare wave equation (finite speed) and heat equation (infinite speed). Show compact support IC→zero outside light cone for wave; heat equation: u>0 everywhere instantly.", "parts": [], "answerHint": "Wave: D'Alembert. Heat: Gaussian kernel is strictly positive for all x, t>0." }
      ]
    },

    {
      "chapterId": "aml2050-pde-boundaries",
      "chapterTitle": "Boundary Conditions and Laplace Equation",
      "reference": "Strauss 2e, §§1.4–1.5, 6.1; Kreyszig 9e, §12.10",
      "questions": [
        { "id": "aml2050-ps-10-1", "difficulty": 2, "difficultyLabel": "Foundational", "source": "Strauss §1.4; Kreyszig §12.3", "title": "Types of BCs for 1D Laplace", "statement": "u''=0 on [0,1]. Solve: (a) Dirichlet u(0)=1,u(1)=3. (b) Neumann u'(0)=0,u'(1)=2. (c) Robin u(0)=0,u'(1)+u(1)=1.", "parts": [], "answerHint": "(a) u=1+2x. (b) u=2x+C (not unique; C arbitrary). (c) u=x/2." },
        { "id": "aml2050-ps-10-2", "difficulty": 2, "difficultyLabel": "Foundational", "source": "Strauss §6.1", "title": "Maximum Principle", "statement": "State maximum principle for harmonic functions. Use it to prove uniqueness for Dirichlet problem. Give counterexample for u_t=u_xx.", "parts": [], "answerHint": "If u−v harmonic with u−v=0 on boundary, max principle forces u−v=0 inside." },
        { "id": "aml2050-ps-10-3", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §6.2; Kreyszig §12.10", "title": "Laplace on Rectangle", "statement": "u_xx+u_yy=0 on [0,a]×[0,b], u(x,0)=sin(πx/a), u(x,b)=0, u=0 on sides. Find u(x,y).", "parts": [], "answerHint": "u = sinh[π(b−y)/a]sin(πx/a)/sinh(πb/a)." },
        { "id": "aml2050-ps-10-4", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §6.1", "title": "Mean Value Property", "statement": "Verify mean value for u=x²−y² (is it harmonic?). Show u=x²+y² fails. State interior maximum consequence.", "parts": [], "answerHint": "u=x²−y²: Δu=2−2=0 ✓ harmonic. u=x²+y²: Δu=4≠0 ✗." },
        { "id": "aml2050-ps-10-5", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §§1.4–1.5", "title": "Neumann Problem Solvability", "statement": "For −∇²u=f with Neumann BCs: derive compatibility condition ∫f=∫g. Physical interpretation. 1D case.", "parts": [], "answerHint": "∫Ω ∇²u dV = ∮∂Ω ∂_n u dS; so −∫f = ∮g must hold." },
        { "id": "aml2050-ps-10-6", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §1.5", "title": "Well-Posedness Analysis", "statement": "Show Dirichlet problem for Laplace is well-posed. Pure Neumann is not unique. Backwards heat equation is ill-posed.", "parts": [], "answerHint": "Backwards heat: modes ∝e^{n²t} grow without bound → ill-posed." },
        { "id": "aml2050-ps-10-7", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §7.1 (preview)", "title": "Green's Function for Poisson Equation", "statement": "−u''=f on [0,1], u(0)=u(1)=0. Find G(x;ξ)=min(x,ξ)(1−max(x,ξ)). For f=x: find u(x).", "parts": [], "answerHint": "u(x)=x(1−x²)/6." },
        { "id": "aml2050-ps-10-8", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Kreyszig §12.10; Strauss §6.3", "title": "Laplace in Polar Coordinates", "statement": "Separate Δu=0 in polar: u=R(r)Θ(θ). Solve for periodic Θ. For disc r≤1 with u(1,θ)=cos(2θ): find u.", "parts": [], "answerHint": "u(r,θ)=r²cos(2θ)." },
        { "id": "aml2050-ps-10-9", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §6.1", "title": "Comparison Principle", "statement": "For −u''=f on [0,1]: if f≥0 show u≥0. If f₁≤f₂ show u₁≤u₂. Apply for f=sin(πx).", "parts": [], "answerHint": "u = sin(πx)/π². Since f≥0 in [0,1], u≥0 ✓." },
        { "id": "aml2050-ps-10-10", "difficulty": 4, "difficultyLabel": "Challenging", "source": "Strauss §§1.4, 4.3", "title": "Robin BCs — Convective Cooling", "statement": "Rod u''=0 with u(0)=T₀ and −κu_x(L)=h(u(L)−T_∞). Solve. Show u(L)→T_∞ as h→∞.", "parts": [], "answerHint": "u = T₀ + (T_∞−T₀)hx/(κ+hL)/(h/(κ+hL)). As h→∞: u(L)→T_∞." },
        { "id": "aml2050-ps-10-11", "difficulty": 4, "difficultyLabel": "Challenging", "source": "Strauss §7.1; Kreyszig §10.5", "title": "Green's Identity", "statement": "Prove Green's first identity. Derive second identity. Use with v=1 to relate ∫∇²u to boundary.", "parts": [], "answerHint": "Green 1st: ∫v∇²u = ∮v∂_n u − ∫∇u·∇v. Set v=1: ∫∇²u=∮∂_n u." },
        { "id": "aml2050-ps-10-12", "difficulty": 5, "difficultyLabel": "Exceptional", "source": "Strauss §6.3", "title": "Exterior Dirichlet Problem — Kelvin Transform", "statement": "Show Kelvin transform maps harmonic to harmonic in 2D. Use to solve exterior Laplace: u=0 at ∞, u(1,θ)=f(θ). For f=cos θ: find u(r,θ).", "parts": [], "answerHint": "u(r,θ) = cos θ/r (exterior; decays at ∞)." }
      ]
    },

    {
      "chapterId": "aml2050-separation",
      "chapterTitle": "Separation of Variables",
      "reference": "Strauss 2e, §§4.1–4.3; Kreyszig 9e, §12.3",
      "questions": [
        { "id": "aml2050-ps-11-1", "difficulty": 2, "difficultyLabel": "Foundational", "source": "Strauss §4.1; Kreyszig §12.5", "title": "Heat Equation — Dirichlet BCs", "statement": "u_t=αu_xx on [0,L], u=0 at ends. Separate variables, find eigenvalues, write general solution.", "parts": [], "answerHint": "u = ∑b_n sin(nπx/L)e^{−α(nπ/L)²t}, b_n = (2/L)∫f(x)sin(nπx/L)dx." },
        { "id": "aml2050-ps-11-2", "difficulty": 2, "difficultyLabel": "Foundational", "source": "Strauss §4.2; Kreyszig §12.5", "title": "Heat Equation — Neumann BCs", "statement": "u_t=u_xx on [0,π], u_x=0 at ends, u(x,0)=cos x+2cos(3x). Find solution and long-term behaviour.", "parts": [], "answerHint": "u = e^{−t}cos x + 2e^{−9t}cos(3x). As t→∞: u→a₀/2 (mean)." },
        { "id": "aml2050-ps-11-3", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §§4.1, 4.4", "title": "Heat Equation — Non-zero BCs", "statement": "u_t=u_xx on [0,1], u(0,t)=0, u(1,t)=1, u(x,0)=0. Subtract steady state; solve.", "parts": [], "answerHint": "u(x,t)=x+∑b_n sin(nπx)e^{−n²π²t}; b_n=−2/(nπ). As t→∞: u→x." },
        { "id": "aml2050-ps-11-4", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §4.1; Kreyszig §12.3", "title": "Wave Equation — Vibrating String", "statement": "u_tt=c²u_xx on [0,L], zero ends, u(x,0)=sin(3πx/L), u_t(x,0)=0.", "parts": [], "answerHint": "Only n=3 mode excited: u=sin(3πx/L)cos(3πct/L).", "hasDiagram": true },
        { "id": "aml2050-ps-11-5", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §4.1; Kreyszig §12.3", "title": "Wave Equation — Plucked String", "statement": "String plucked at midpoint to height h (triangular IC), u_t(x,0)=0. Compute Fourier coefficients. Which modes absent?", "parts": [], "answerHint": "b_n=8h/(n²π²)sin(nπ/2); even n: b_n=0. All even modes absent (node at midpoint)." },
        { "id": "aml2050-ps-11-6", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §§5.4–5.5", "title": "Heat Equation with Source", "statement": "u_t=u_xx+sin(πx) on [0,1], zero BCs, zero IC. Expand in eigenfunctions; find steady state.", "parts": [], "answerHint": "Steady state: u_∞=sin(πx)/π². Transient decays exponentially." },
        { "id": "aml2050-ps-11-7", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §5.3; Kreyszig §11.5", "title": "Sturm-Liouville — Mixed BCs", "statement": "−X''=λX on [0,1], X(0)=0, X'(1)=0. Find eigenvalues, eigenfunctions, orthogonality. Expand f=x.", "parts": [], "answerHint": "λ_n=((2n−1)π/2)², X_n=sin((2n−1)πx/2)." },
        { "id": "aml2050-ps-11-8", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §4.1; Kreyszig §12.5", "title": "Heat Equation — Step Initial Data", "statement": "u_t=u_xx on [0,π], Dirichlet, u(x,0)=1 for π/4<x<3π/4, 0 otherwise. Compute b_n.", "parts": [], "answerHint": "b_n=(2/(nπ))[cos(nπ/4)−cos(3nπ/4)]. Non-zero when n≢0 (mod 4)." },
        { "id": "aml2050-ps-11-9", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §4.1", "title": "Wave Equation — Struck String", "statement": "u_tt=u_xx on [0,π], zero ends, u(x,0)=0, u_t(x,0)=1. Find u(x,t). Show it is bounded.", "parts": [], "answerHint": "u = ∑(4/(n²π))(1−cos(nπ/2))sin(nx)sin(nt)/n... bounded since ∑1/n² converges." },
        { "id": "aml2050-ps-11-10", "difficulty": 4, "difficultyLabel": "Challenging", "source": "Kreyszig §12.8; Strauss", "title": "2D Heat Equation on Rectangle", "statement": "u_t=α(u_xx+u_yy) on [0,a]×[0,b], zero BCs, u(x,y,0)=sin(πx/a)sin(πy/b). Find explicit solution.", "parts": [], "answerHint": "u = sin(πx/a)sin(πy/b)exp[−α π²(1/a²+1/b²)t]." },
        { "id": "aml2050-ps-11-11", "difficulty": 4, "difficultyLabel": "Challenging", "source": "Strauss §5.5", "title": "Nonhomogeneous Heat — Duhamel's Principle", "statement": "u_t−u_xx=e^{−t}sin(2x) on [0,π], zero BCs, zero IC. Solve; find dominant term for large t.", "parts": [], "answerHint": "n=2 coefficient: T₂'+4T₂=e^{−t}; T₂=(e^{−t}−e^{−4t})/3. For large t: u≈(e^{−t}/3)sin(2x)." },
        { "id": "aml2050-ps-11-12", "difficulty": 5, "difficultyLabel": "Exceptional", "source": "Strauss §5.3; Kreyszig §11.1", "title": "Periodic BCs — Fourier Basis", "statement": "−X''=λX on [−π,π] with periodic BCs. Find all eigenvalues and eigenfunctions. Relate to Fourier series.", "parts": [], "answerHint": "λ=0: X=1. λ=n²: X=cos(nx),sin(nx). These are exactly the Fourier basis functions." }
      ]
    },

    {
      "chapterId": "aml2050-fourier-series",
      "chapterTitle": "Fourier Series and Orthogonality",
      "reference": "Strauss 2e, §§5.1–5.3; Kreyszig 9e, §§11.1–11.3",
      "questions": [
        { "id": "aml2050-ps-12-1", "difficulty": 2, "difficultyLabel": "Foundational", "source": "Kreyszig §11.1; Strauss §5.1", "title": "Fourier Series of Square Wave", "statement": "f(x)=−1 for −π<x<0, +1 for 0<x<π. Find all coefficients. Convergence at x=0. Sum ∑1/(2k+1)².", "parts": [], "answerHint": "b_n=4/(nπ) n odd, 0 even. At x=0: sum=0 (midpoint). Parseval: ∑1/(2k+1)²=π²/8." },
        { "id": "aml2050-ps-12-2", "difficulty": 2, "difficultyLabel": "Foundational", "source": "Kreyszig §11.1; Strauss §5.1", "title": "Fourier Series of |x|", "statement": "f(x)=|x| on [−π,π]. Compute a₀, a_n, b_n. Use Parseval for ∑1/n⁴.", "parts": [], "answerHint": "a₀=π; a_n=−4/(πn²) n odd. b_n=0 (even function). Parseval gives ∑1/(n⁴) for odd n." },
        { "id": "aml2050-ps-12-3", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Kreyszig §11.1; Strauss §5.2", "title": "Fourier Series of x²", "statement": "Compute Fourier series of x² on (−π,π). Evaluate at x=π to get ∑(−1)^{n+1}/n²=π²/12. At x=0 to get ∑1/n²=π²/6.", "parts": [], "answerHint": "a₀=2π²/3; a_n=4(−1)^n/n². At x=0: π²/3−2∑4/n²·(1+... yields ∑1/n²=π²/6." },
        { "id": "aml2050-ps-12-4", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Kreyszig §11.3; Strauss §5.2", "title": "Half-Range Expansions of f=x", "statement": "For f=x on [0,π]: compute half-range cosine series and half-range sine series. Sketch both extended functions.", "parts": [], "answerHint": "Cosine: π/2−(4/π)∑cos((2k+1)x)/(2k+1)². Sine: 2∑(−1)^{n+1}sin(nx)/n.", "hasDiagram": true },
        { "id": "aml2050-ps-12-5", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §5.3; Kreyszig §11.1", "title": "Parseval's Identity — Applications", "statement": "Apply Parseval to f=x on (−π,π) to get ∑1/n²=π²/6. Apply to square wave to get ∑1/(2k+1)²=π²/8. Compute energy of f=sin²x.", "parts": [], "answerHint": "Energy of sin²x: ∫_{−π}^π sin⁴x dx/π = ∫sin⁴x dx/(2π)... compute directly: 3π/4." },
        { "id": "aml2050-ps-12-6", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §5.3; Kreyszig §11.1", "title": "Orthonormal Basis and Generalised Fourier Series", "statement": "φ_n=√(2/L)sin(nπx/L) on [0,L]. Verify orthonormality. Compute c_n for f=x(L−x). Show Bessel's inequality.", "parts": [], "answerHint": "c_n = (2/L)∫x(L−x)sin(nπx/L)dx = 4L²/(n³π³)(1−(−1)^n) [n odd]." },
        { "id": "aml2050-ps-12-7", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Kreyszig §11.1; Strauss §5.1", "title": "Fourier Series Convergence — Leibniz Formula", "statement": "f=x on (−π,π) → 2∑(−1)^{n+1}sin(nx)/n. At x=π/2: derive π/4=1−1/3+1/5−⋯. Explain Gibbs at x=π.", "parts": [], "answerHint": "At x=π/2: f=π/2; series = 2(1−0+⋯) = π/2. Leibniz: π/4=1−1/3+…" },
        { "id": "aml2050-ps-12-8", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Strauss §§4.2, 5.1–5.3", "title": "Cosine Series → Heat Equation", "statement": "Use cosine expansion of x to solve u_t=u_xx with Neumann BCs and u(x,0)=x on [0,π]. Find u(x,t) and limit.", "parts": [], "answerHint": "u(x,t)=π/2−(4/π)∑e^{−(2k+1)²t}cos((2k+1)x)/(2k+1)². As t→∞: u→π/2 (mean)." },
        { "id": "aml2050-ps-12-9", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Kreyszig §11.1; Strauss §5.1", "title": "Complex Form of Fourier Series", "statement": "Write f~∑c_n e^{inx}. Relate c_n to a_n,b_n. Compute c_n for f=e^{ax} on (−π,π).", "parts": [], "answerHint": "c_n=(1/2π)∫_{−π}^π e^{ax}e^{−inx}dx = (−1)^n sinh(aπ)/(π(a−in))." },
        { "id": "aml2050-ps-12-10", "difficulty": 4, "difficultyLabel": "Challenging", "source": "Kreyszig §11.1; Strauss §5.1", "title": "Gibbs Phenomenon", "statement": "Square wave S_N(x): show max near x=0⁺ at x_N=π/(2N+1). Show overshoot → (2/π)∫₀^π (sin t/t)dt ≈ 1.179 (≈9% over 1).", "parts": [], "answerHint": "S_N(x_N)→(2/π)Si(π) ≈ 1.179. Overshoot ≈ 9% regardless of N." },
        { "id": "aml2050-ps-12-11", "difficulty": 4, "difficultyLabel": "Challenging", "source": "Strauss §5.1; Kreyszig §11.1", "title": "Decay Rate of Fourier Coefficients", "statement": "Show: if f∈C^k (periodic), then |a_n|,|b_n|=O(1/n^k). Prove for k=1 by parts. Generalise. Consequence for entire functions.", "parts": [], "answerHint": "Integrate by parts once: na_n = (1/π)∫f'(x)sin(nx)dx. Repeat k times → n^k a_n bounded." },
        { "id": "aml2050-ps-12-12", "difficulty": 5, "difficultyLabel": "Exceptional", "source": "Strauss §5.3 (advanced)", "title": "Isoperimetric Inequality via Fourier Series", "statement": "Smooth closed planar curve length L, area A. Using Fourier series and Parseval: prove A ≤ L²/(4π).", "parts": [], "answerHint": "Write x(s),y(s) as Fourier series. L²=4π²∑n²(|aₙ|²+|bₙ|²). A=π∑n(aₙbₙ'−bₙaₙ'). Cauchy-Schwarz gives 4πA≤L²." }
      ]
    },

    {
      "chapterId": "aml2050-fourier-transform",
      "chapterTitle": "Fourier Transforms",
      "reference": "Kreyszig 9e, §§11.7–11.10; Strauss 2e, §12.3",
      "questions": [
        { "id": "aml2050-ps-13-1", "difficulty": 2, "difficultyLabel": "Foundational", "source": "Kreyszig §11.7; Strauss §12.3", "title": "Fourier Transform from Definition", "statement": "Compute F̂(ω)=∫f(x)e^{−iωx}dx for: (a) e^{−a|x|}, (b) 1_{[−1,1]}, (c) e^{−x²/2}.", "parts": [], "answerHint": "(a) 2a/(a²+ω²). (b) 2sin ω/ω. (c) √(2π)e^{−ω²/2}." },
        { "id": "aml2050-ps-13-2", "difficulty": 2, "difficultyLabel": "Foundational", "source": "Kreyszig §11.9", "title": "Derivative and Shift Rules", "statement": "FT(f')=iωF̂. FT(f(·−a))=e^{−iaω}F̂. Find: (a) FT((d/dx)e^{−|x|}), (b) FT(e^{−|x−3|}), (c) FT(f'').", "parts": [], "answerHint": "(a) iω·2/(1+ω²). (b) e^{−3iω}·2/(1+ω²). (c) (iω)²F̂=−ω²F̂." },
        { "id": "aml2050-ps-13-3", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Kreyszig §12.6; Strauss §12.3", "title": "Heat Equation via Fourier Transform", "statement": "u_t=αu_xx, −∞<x<∞. Take FT in x, solve ODE in t, invert to get u=f*Φ.", "parts": [], "answerHint": "û(ω,t)=f̂(ω)e^{−αω²t}. Inverse: u=f*Φ with Φ=(4παt)^{−1/2}e^{−x²/(4αt)}." },
        { "id": "aml2050-ps-13-4", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Kreyszig §11.9; Strauss §12.3", "title": "Convolution Theorem", "statement": "Prove FT(f*g)=F̂·Ĝ. Compute (f*g)(x) for f=g=e^{−|x|} via transforms. Find FT of h=∫_{−∞}^x e^{−|t|}dt.", "parts": [], "answerHint": "(f*g): F̂²=4/(1+ω²)². Inverse: (f*g)=(1+|x|)e^{−|x|}." },
        { "id": "aml2050-ps-13-5", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Kreyszig §11.9; Strauss §12.3", "title": "Parseval's Identity — Fourier Transform", "statement": "∫|f|²=(1/2π)∫|F̂|². Use FT of e^{−a|x|} to evaluate ∫dω/(a²+ω²)². Use Gaussian for ∫e^{−ω²}dω.", "parts": [], "answerHint": "∫dω/(a²+ω²)²=π/(2a³). ∫e^{−ω²}dω=√π." },
        { "id": "aml2050-ps-13-6", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Kreyszig §11.8", "title": "Fourier Sine and Cosine Transforms", "statement": "For f=e^{−ax}, x>0: compute F_s[f] and F_c[f]. Use cosine transform to solve u_t=u_xx with Neumann BC u_x(0,t)=0.", "parts": [], "answerHint": "F_s[e^{−ax}]=√(2/π)·ω/(a²+ω²). F_c[e^{−ax}]=√(2/π)·a/(a²+ω²)." },
        { "id": "aml2050-ps-13-7", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Kreyszig §12.6; Strauss §12.3", "title": "Laplace Equation on Half-Plane", "statement": "u_xx+u_yy=0, y>0, u(x,0)=f(x), u→0 as y→∞. Show û(ω,y)=f̂(ω)e^{−|ω|y}. Derive Poisson integral.", "parts": [], "answerHint": "u = (y/π)∫f(s)/((x−s)²+y²)ds (Poisson integral formula)." },
        { "id": "aml2050-ps-13-8", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Kreyszig §11.9", "title": "Uncertainty Principle", "statement": "State Heisenberg inequality. Show Gaussian achieves equality. Interpret in quantum mechanics.", "parts": [], "answerHint": "Gaussian: (Δx)²=σ², (Δω)²=1/(4σ²); (Δx)(Δω)=1/2 (minimum uncertainty)." },
        { "id": "aml2050-ps-13-9", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Kreyszig §§11.7, 11.9", "title": "Convolution with Exponentials", "statement": "f=e^{−|x|}, g=e^{−2|x|}. Compute F̂,Ĝ. FT of (f*g). Invert.", "parts": [], "answerHint": "F̂=2/(1+ω²), Ĝ=4/(4+ω²). FT(f*g)=8/((1+ω²)(4+ω²)). Partial fractions to invert." },
        { "id": "aml2050-ps-13-10", "difficulty": 4, "difficultyLabel": "Challenging", "source": "Kreyszig §11.9", "title": "Power Spectrum", "statement": "For Ornstein-Uhlenbeck autocorrelation R(τ)=e^{−|τ|}: find power spectrum S(ω). What does shape indicate?", "parts": [], "answerHint": "S(ω)=FT(R)=2/(1+ω²) (Lorentzian). Low-frequency dominated; correlation time ∼1." },
        { "id": "aml2050-ps-13-11", "difficulty": 4, "difficultyLabel": "Challenging", "source": "Kreyszig §§11.9–11.10", "title": "Fourier Transform Method for ODE", "statement": "u''−a²u=f(x) on ℝ. Take FT; solve for û. Identify Green's function G(x)=−e^{−a|x|}/(2a). Verify.", "parts": [], "answerHint": "(−ω²−a²)û=f̂; û=−f̂/(ω²+a²). G=−e^{−a|x|}/(2a); FT(G)=−1/(ω²+a²) ✓." },
        { "id": "aml2050-ps-13-12", "difficulty": 5, "difficultyLabel": "Exceptional", "source": "Kreyszig §11.10", "title": "Sampling Theorem", "statement": "Bandlimited f with bandwidth B: state Nyquist theorem. Prove aliasing below Nyquist rate. For f=sinc(2πBt): state Nyquist rate and interpolation formula.", "parts": [], "answerHint": "Nyquist rate = 2B samples/second. f(t)=∑f(n/(2B))sinc(2πB(t−n/(2B))). Aliasing: frequencies above B fold back." }
      ]
    },

    {
      "chapterId": "aml2050-laplace-transform",
      "chapterTitle": "Laplace Transforms",
      "reference": "Kreyszig 9e, §§6.1–6.5, 12.11; Strauss 2e, §12.5",
      "questions": [
        { "id": "aml2050-ps-14-1", "difficulty": 2, "difficultyLabel": "Foundational", "source": "Kreyszig §6.1, pp. 221–226", "title": "Laplace Transform from Definition", "statement": "Compute L{f}(s)=∫₀^∞ f(t)e^{−st}dt directly for: (a) f=1, (b) f=e^{at}, (c) f=sin(ωt). State regions of convergence.", "parts": [], "answerHint": "(a) 1/s, s>0. (b) 1/(s−a), s>a. (c) ω/(s²+ω²)." },
        { "id": "aml2050-ps-14-2", "difficulty": 2, "difficultyLabel": "Foundational", "source": "Kreyszig §6.2, pp. 227–233", "title": "Transform of Derivatives and IVPs", "statement": "Using L{f'}=sF−f(0): solve (a) y'+2y=0, y(0)=3. (b) y''−y=0, y(0)=0,y'(0)=1. (c) y''+ω²y=0, y(0)=1,y'(0)=0.", "parts": [], "answerHint": "(a) Y=3/(s+2); y=3e^{−2t}. (b) Y=1/(s²−1); y=sinh t. (c) Y=s/(s²+ω²); y=cos(ωt)." },
        { "id": "aml2050-ps-14-3", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Kreyszig §§6.1–6.4", "title": "Partial Fraction Inversion", "statement": "Find f(t)=L⁻¹{F(s)} for: (a) (3s+1)/(s²−s−2), (b) s/((s²+1)(s²+4)), (c) 1/(s³(s+1)).", "parts": [], "answerHint": "(a) Roots 2,−1; f=⅓(e^{2t}+... partial fractions). (b) f=⅓sin t−⅙sin(2t). (c) ∫∫∫ inverse terms." },
        { "id": "aml2050-ps-14-4", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Kreyszig §6.2; §2.8", "title": "Second-Order IVP with Forcing", "statement": "Solve: (a) y''+y=cos(2t), y(0)=0,y'(0)=1. (b) y''+y=cos t (resonance), y(0)=0,y'(0)=0.", "parts": [], "answerHint": "(a) Y=1/(s²+1)+s/((s²+1)(s²+4)); y=... (b) Resonance: y_p=(t/2)sin t." },
        { "id": "aml2050-ps-14-5", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Kreyszig §6.3, pp. 233–240", "title": "Unit Step Function and t-Shifting", "statement": "Find L{u(t−2)(t−2)²}. Solve y''+y=u(t−π), y(0)=y'(0)=0.", "parts": [], "answerHint": "L{u(t−2)(t−2)²}=2e^{−2s}/s³. Solution: y=u(t−π)(1−cos(t−π))." },
        { "id": "aml2050-ps-14-6", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Kreyszig §6.4, pp. 241–247", "title": "Dirac Delta and Impulse Response", "statement": "Solve y''+4y=δ(t−π), y(0)=y'(0)=0. Find impulse response of y''+2y'+5y=δ(t). Why does h(t) characterise the system?", "parts": [], "answerHint": "y=u(t−π)sin(2(t−π))/2. h(t)=½e^{−t}sin(2t)." },
        { "id": "aml2050-ps-14-7", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Kreyszig §6.5, pp. 248–253", "title": "Convolution Theorem — Laplace", "statement": "Find L⁻¹{1/(s(s+1)²)} via convolution. Solve y+∫₀ᵗ y(τ)sin(t−τ)dτ=t.", "parts": [], "answerHint": "L⁻¹: use L⁻¹{1/s}=1 and L⁻¹{1/(s+1)²}=te^{−t}; convolve. Integral eq: Y=1/s/(1+1/(s²+1))." },
        { "id": "aml2050-ps-14-8", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Kreyszig §6.1 (s-shifting)", "title": "s-Shifting and Exponential Modulation", "statement": "Compute L{e^{−3t}cos(2t)} and L{te^{at}}. Solve y''+2y'+5y=e^{−t}sin(2t), y(0)=0,y'(0)=1.", "parts": [], "answerHint": "L{e^{−3t}cos(2t)}=(s+3)/((s+3)²+4). L{te^{at}}=1/(s−a)²." },
        { "id": "aml2050-ps-14-9", "difficulty": 3, "difficultyLabel": "Advanced", "source": "Kreyszig §6.2", "title": "RLC Circuit Analysis", "statement": "L=1H, R=5Ω, C=1/6F, E(t)=e^{−t}u(t), q(0)=0,q'(0)=0. Find Q(s), partial fractions, q(t) and i(t).", "parts": [], "answerHint": "LQ s²+RQs+Q/C=1/(s+1); denominator (s+2)(s+3); Q=A/(s+1)+B/(s+2)+C/(s+3)." },
        { "id": "aml2050-ps-14-10", "difficulty": 4, "difficultyLabel": "Challenging", "source": "Kreyszig §6.7, pp. 258–263", "title": "System of ODEs via Laplace", "statement": "Solve x'=x+y, y'=4x−2y, x(0)=1, y(0)=0.", "parts": [], "answerHint": "Eigenvalues from det=0: s²+s−6=(s+3)(s−2). x(t)=⅕(2e^{2t}+3e^{−3t}); y(t)=⅘(e^{2t}−e^{−3t})." },
        { "id": "aml2050-ps-14-11", "difficulty": 4, "difficultyLabel": "Challenging", "source": "Kreyszig §6.5", "title": "Volterra Integral Equation", "statement": "y(t)+∫₀ᵗ K(t−τ)y(τ)dτ=f(t). For K=1, f=t: find Y(s), invert, verify.", "parts": [], "answerHint": "Y(1+1/s)=1/s²; Y=1/(s(s+1))=1/s−1/(s+1); y=1−e^{−t}... verify: y+∫y dτ=1−e^{−t}+(e^{−t}+t−1)=t ✓." },
        { "id": "aml2050-ps-14-12", "difficulty": 5, "difficultyLabel": "Exceptional", "source": "Kreyszig §12.11; Strauss §12.5", "title": "Heat Equation via Laplace Transform", "statement": "u_t=αu_xx, x>0, u(x,0)=0, u(0,t)=T₀. Take Laplace in t; solve ODE in x; invert using L⁻¹{e^{−x√(s/α)}/s}=erfc(x/(2√(αt))).", "parts": [], "answerHint": "U_xx−(s/α)U=0; U=T₀/s·e^{−x√(s/α)}; u=T₀ erfc(x/(2√(αt))). Matches similarity solution ✓." }
      ]
    }

  ]
};
