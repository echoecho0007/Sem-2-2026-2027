export default [
  [
    "Diffusion",
    "A metal handle can feel colder than wood at the same temperature because the contact cools skin faster. Conductivity k sets flux for a given gradient. Volumetric heat capacity ρc sets the energy needed to change a unit volume by one degree. Their ratio α controls how fast a disturbance spreads.",
    "Take a stationary slice of area A and width dx. The net conductive input is −A dx ∂q″/∂x. Add generation g A dx and equate to ρc A dx ∂T/∂t. Substitute Fourier’s law on every face. In radial shells the face area varies as rⁿ, so divide the difference of area-weighted rates by the shell volume before taking the limit.",
    "Energy equation| \\rho c T_t=\\nabla\\cdot(k\\nabla T)+g|ρ density, c specific heat, g volumetric power, T temperature, t time|W/m³|Stationary isotropic solid, no work or phase change|At zero flux divergence, g=6000 W/m³ and ρc=3 MJ/m³ K give 0.002 K/s.",
    "Radial diffusion|T_t=\\alpha r^{-n}(r^n T_r)_r+g/(\\rho c),\\quad\\alpha=k/(\\rho c)|r distance, n geometry exponent, α diffusivity|K/s|Constant properties, only radial variation|Use n=0 for a slab, 1 for a cylinder and 2 for a sphere.",
    "Specify T throughout initially. At each boundary prescribe temperature, outward flux −k∂T/∂n, or convection −k∂T/∂n=h(Ts−T∞). The outward normal reverses at a left face. At a smooth centre impose zero slope. For variable k, differentiating kTₓ produces a second term kₓTₓ.",
    "A 2 cm slab has k=4 W/(m K), ρc=2 MJ/(m³ K). Then α=2×10⁻⁶ m²/s. The diffusion scale L²/α is 200 s. Doubling thickness takes four times as long at equal dimensionless time.",
    "Why can a steady insulated body with positive uniform generation have no solution?|Integrate the balance. All surface fluxes vanish while the volume integral of generation is positive. Energy must accumulate.|Use the entire body.",
    "For constant k, g=800 W/m³ and k=4 W/(m K), find steady slab curvature.|kT″+g=0 gives −200 K/m². Positive generation bends the profile downward.|Check the sign of g.",
    "Derive the extra term for k=k₀(1+bT) in one dimension.|Differentiate the product kTₓ. The result is kTₓₓ+k₀b(Tₓ)². Dividing by k alone misses the gradient-squared term.|Apply both product and chain rules."
  ],
  [
    "Thermal paths",
    "A common heat rate passes through layers in series because an interface cannot store energy at steady state. Parallel paths share a temperature drop. Draw nodes at fluid temperatures and on both sides of imperfect contacts.",
    "Integrate dT=−Q dr/(kA) along the path. Constant area gives a straight temperature profile. With A=2πrL, integration produces a logarithm. With A=4πr² it produces a reciprocal radius. The rate stays constant even when flux decreases.",
    "Wall and contact|R=L/(kA)+R_c''/A+1/(hA)|L thickness, A area, k conductivity, h film coefficient, Rc″ area-specific contact resistance|K/W|One wall, one contact and one film in series|For A=1 m², L/k=0.1, Rc″=0.01 and h=10 in SI, R=0.21 K/W.",
    "Radial shells|R_c=\\frac{\\ln(r_o/r_i)}{2\\pi kL},\\quad R_s=\\frac{1/r_i-1/r_o}{4\\pi k}|ri,ro radii, L cylinder length, k conductivity|K/W|Steady source-free uniform shell with negligible end losses|Doubling radius at k=1 and L=1 gives cylinder R=0.1103 K/W.",
    "Insulation adds conduction resistance but increases outer area. Differentiate cylinder resistance plus 1/(2πrhL) with respect to r. Its minimum is at k/h. A sphere gives 2k/h. Below that radius added insulation can increase loss at fixed inner temperature and h.",
    "Two layers with area 2 m² have L/k values 0.1 and 0.3 m² K/W. A 40 K drop drives 40/0.2=200 W. Starting at 80°C, the interface is 80−200×0.05=70°C. The second drop is 30 K, closing the balance.",
    "Why can temperature jump at a contact while heat rate remains continuous?|Microscopic gaps give finite thermal resistance. A steady interface has no storage so the same rate crosses the jump Q Rc.|Balance an interface.",
    "A wire has radius 2 mm, insulation k=0.12 and h=20 in SI. Where is heat loss largest?|The cylindrical critical radius is 0.12/20=6 mm. Insulation thickness there is 4 mm.|Distinguish radius from thickness.",
    "Prove that equal-thickness layers in parallel have an area-weighted conductivity.|Sum Qi=ki Ai ΔT/L. Equate to keq A ΔT/L to get keq=Σki Ai/A for isothermal ends and no lateral coupling.|Identify the common driving difference."
  ],
  [
    "Heat sources",
    "A wire heated electrically must reject the power generated throughout its volume. There is no preferred direction at the centre, so the gradient vanishes there even though the temperature is highest.",
    "Integrate (rⁿT′)′=−grⁿ/k from zero to r. Regularity or symmetry removes the integration constant. Thus −kT′=gr/(n+1). Integrating inward from R gives a parabola. Use n=0 for a half-wall, 1 for a long cylinder and 2 for a sphere.",
    "Generated profile|T(r)-T_s=\\frac{g(R^2-r^2)}{2k(n+1)}|g volumetric heating, R radius or half-thickness, k conductivity, n geometry index|K|Uniform generation and k, symmetric cooling|A cylinder with g=10⁶, R=0.01 and k=5 in SI rises 5 K above its surface at centre.",
    "Surface rise|T_s-T_\\infty=\\frac{gR}{(n+1)h}|h film conductance per area, g heating, R size, n geometry index|K|All generated heat removed by uniform convection|The same cylinder at h=1000 W/(m² K) has a 5 K film drop.",
    "Check the surface rate independently using gV=hA(Ts−T∞). As h tends to infinity the film drop vanishes. The interior drop persists. Unequal wall cooling moves the maximum away from the midplane.",
    "For a sphere of radius 30 mm with g=3×10⁵ W/m³, k=3 W/(m K) and h=150 W/(m² K), the film rise is 20 K and the centre rise above the surface is 15 K. With air at 25°C the peak is 60°C.",
    "Does a zero centre gradient imply zero generation?|No. The gradient measures flux. Its spatial variation carries the local source away.|Compare slope and curvature.",
    "Find the surface flux of a 20 mm radius sphere generating 90 kW/m³.|gV/A=gR/3=600 W/m² outward.|Divide volume by area.",
    "Find the maximum location for a slab from 0 to L with fixed T₀ and TL and g>0.|Integrating gives T=T₀+(TL−T₀)x/L+gx(L−x)/(2k). Set slope to zero for x=L/2+k(TL−T₀)/(gL). If outside, choose the hotter boundary.|Keep the linear integration term."
  ],
  [
    "Fins",
    "A fin draws heat through a small base and exposes a larger perimeter to air. A long tip approaches ambient temperature and contributes little additional cooling. Check that h(Ac/P)/k is small so the cross-section is nearly isothermal.",
    "For a slice, axial input minus output equals hP dx θ, where θ=T−T∞. Substitution of −kAc θ′ gives θ″=m²θ. Write the solution in cosh and sinh of m(L−x). An insulated tip eliminates the sinh term. Fix the remaining coefficient at the base and differentiate there.",
    "Insulated tip|\\frac{\\theta}{\\theta_b}=\\frac{\\cosh[m(L-x)]}{\\cosh(mL)},\\quad m^2=\\frac{hP}{kA_c}|P perimeter, Ac section area, k conductivity, h film coefficient, L length, x distance|dimensionless ratio|Uniform straight fin, constant properties and ambient|At mL=1 the tip retains 1/cosh(1)=0.648 of the base excess.",
    "Fin rate and efficiency|Q_f=mkA_c\\theta_b\\tanh(mL),\\quad\\eta_f=\\frac{\\tanh(mL)}{mL}|m inverse length, θb base excess, Ac area, k conductivity, L length|W and dimensionless|Adiabatic tip, active area PL|At mL=2 efficiency is 0.482.",
    "For a convecting tip use −kAc θ′(L)=ht At θ(L). An infinite fin retains only exp(−mx). Effectiveness Qf/(hAc θb) compares the fin to its footprint. For total exposed area At including all fin sides Af, overall efficiency is 1−(Af/At)(1−ηf).",
    "Let m=20 m⁻¹, L=0.05 m, kAc=0.02 W m/K and base excess 50 K. The infinite-fin rate is 20 W. The actual rate is 20 tanh(1)=15.23 W. Doubling length raises this to 19.28 W.",
    "Can efficiency fall while heat rate rises?|Yes. Added area near the cold tip adds little heat compared with an ideal isothermal extension. The ideal denominator grows faster.|Compare tanh z and z.",
    "Find overall efficiency when 80% of exposed area is fin area and ηf=0.75.|1−0.8×0.25=0.80. Bare area operates at base temperature.|Weight each area.",
    "Show that an insulated-tip fin can never exceed its isothermal heat rate.|For z≥0, d(z−tanh z)/dz=tanh²z≥0 and the difference starts at zero. Hence tanh z/z≤1 for positive z.|Differentiate the difference."
  ],
  [
    "Lumped response",
    "A small conducting bead can equilibrate internally much faster than its surface loses heat. Compare internal resistance Lc/(kA) with film resistance 1/(hA). Use exposed area only, including both faces of a freely suspended sheet.",
    "First-law storage gives ρcV dT/dt=P−hA(T−T∞). For constant power P shift the origin to Teq=T∞+P/(hA). Separating d(T−Teq)/(T−Teq)=−dt/τ gives an exponential equally valid for heating or cooling.",
    "Uniformity test|Bi=hL_c/k,\\quad L_c=V/A|h film coefficient, k solid conductivity, V volume, A exposed area|dimensionless Bi|Bi below about 0.1 is a common screening criterion|A sphere of radius 6 mm at h=50 and k=10 has Bi=0.01.",
    "Relaxation|T=T_{eq}+(T_i-T_{eq})e^{-t/\\tau},\\quad\\tau=\\rho c V/(hA)|Ti initial, Teq equilibrium, t time, ρcV heat capacity, hA conductance|K, s|Lumped constant properties and linear heat loss|After 3τ only 4.98% of the original departure remains.",
    "Radiation adds εσA(T⁴−Tsur⁴) to the loss. A constant time scale then needs a justified linearization over a small range. A small Bi does not make this nonlinear term disappear.",
    "A bead has heat capacity 12 J/K and film conductance 0.4 W/K. Cooling from 100°C in 20°C air to 40°C leaves one quarter of the excess. Hence t=30 ln 4=41.6 s. The energy lost is 12×60=720 J.",
    "Why can higher h invalidate a lumped estimate?|It lowers external resistance, so internal gradients become significant. Bi grows even as the predicted time constant falls.|Compare the two resistances.",
    "For P=10 W, hA=2 W/K and ambient 295 K, find equilibrium.|Loss equals power, so Teq=295+10/2=300 K.|Set storage to zero.",
    "Derive the relation between Bi, Fo and the decay exponent.|Using Fo=αt/Lc² and α=k/(ρc), Bi Fo=ht/(ρcLc)=hAt/(ρcV)=t/τ. Both numbers must use the same length.|Insert V/A."
  ],
  [
    "Spatial transients",
    "A thick slab cools at its surfaces first. Normalize excess by the initial excess to form u, put X=x/L with L the half-thickness, and Fo=αt/L². For convection use Bi=hL/k. The centre is symmetric and the surface loses heat.",
    "Substitute u=Y(X)G(Fo) in uFo=uXX. Each side of G′/G=Y″/Y must equal a constant −λ². Symmetry selects cosine. The surface condition −Y′(1)=Bi Y(1) fixes the roots. Orthogonal projection of the uniform initial value onto each cosine fixes its amplitude.",
    "Wall eigenvalues|\\lambda_j\\tan\\lambda_j=Bi,\\quad C_j=\\frac{4\\sin\\lambda_j}{2\\lambda_j+\\sin(2\\lambda_j)}|λj positive roots, Cj modal weights, Bi based on half-width|dimensionless|Symmetric convective slab, uniform initial temperature|Bi=π/4 gives first root π/4 and C₁≈1.100.",
    "Wall series|u=\\sum_{j=1}^\\infty C_j\\cos(\\lambda_j X)e^{-\\lambda_j^2 Fo}|u normalized excess, X position, Fo Fourier number|dimensionless|Constant properties, identical films on both faces|At Bi=π/4 and Fo=1 the first centre term is about 0.594.",
    "For a long cylinder use J₀(λX) with λJ₁(λ)=Bi J₀(λ). A sphere uses sin(λX)/(λX) with 1−λ cot λ=Bi. Use radius for L and weight projection integrals by X or X² respectively. A first term often suffices past Fo≈0.2. Check the next term, especially near early times.",
    "For the wall at Bi=π/4 and Fo=1, initial 120°C and ambient 20°C, the centre is about 79.4°C. Multiply the excess by cos(π/4) at the surface to get about 62°C. The cooler surface is consistent with outward heat flow.",
    "Why can the first term predict u greater than one near t=0?|Its coefficient can exceed unity. The omitted higher modes enforce the initial condition.|Inspect C₁.",
    "With L=10 mm, α=10⁻⁶ m²/s and t=50 s, calculate Fo.|Fo=10⁻⁶×50/0.01²=0.5. A first-term check is reasonable.|Convert mm first.",
    "Recover lumped cooling for small slab Bi.|For small λ, tan λ≈λ so λ₁²≈Bi. Then C₁→1 and cos(λ₁X)→1. The slow mode becomes exp(−Bi Fo).|Expand the smallest root."
  ],
  [
    "Surface steps",
    "A short heating pulse cannot appreciably affect the rear face of a thick block. On x≥0 take Ti initially and impose Ts at x=0. Use u=(T−Ti)/(Ts−Ti). There is no fixed depth, so x and √(αt) must appear together.",
    "With η=x/(2√(αt)), substitution into Tt=αTxx gives u″+2ηu′=0. Integrate once to get u′ proportional to exp(−η²). Enforce u(0)=1 and u(∞)=0 by normalizing the Gaussian tail.",
    "Step response|u=\\operatorname{erfc}(\\eta),\\quad\\eta=\\frac{x}{2\\sqrt{\\alpha t}}|x depth, t elapsed time, α diffusivity, u fractional change|dimensionless|Constant surface temperature, uniform semi-infinite solid|At η=1 the temperature change is 15.73% of the surface step.",
    "Step flux|q_s''=\\frac{k(T_s-T_i)}{\\sqrt{\\pi\\alpha t}}|k conductivity, Ts surface, Ti initial, α diffusivity, t time|W/m²|Imposed step, positive inward, t>0|Quadrupling time halves surface flux.",
    "A constant inward flux instead gives surface rise 2q″√(αt/π)/k. With convection, define H=h√(αt)/k. The change scaled by T∞−Ti is erfc(η)−exp(2ηH+H²)erfc(η+H). These conditions cannot all be prescribed together.",
    "At α=10⁻⁶ m²/s and t=100 s, η=1 at 20 mm. A 60 K step gives 9.44 K there. At 40 mm, erfc(2)≈0.00468 so the change is only 0.28 K. Choose penetration by a tolerance.",
    "Does the infinite initial step flux imply infinite energy input?|No. Integrating t to the power −1/2 gives 2√t, finite over any finite interval starting at zero.|Integrate the singularity.",
    "When does η=1 reach 6 mm if α=10⁻⁶ m²/s?|t=x²/(4α)=9 s.|Solve for t before substituting.",
    "Derive total absorbed energy per area from a temperature step.|Integrate the surface flux from zero to t. Energy per area is 2k(Ts−Ti)√(t/(πα)). Differentiation restores the flux.|Keep the time dependence."
  ]
];
