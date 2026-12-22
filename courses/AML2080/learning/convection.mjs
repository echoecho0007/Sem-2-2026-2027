export default [
  [
    "Fluid balances",
    "Fluid at a stationary, impermeable wall has zero velocity. Why does a fan cool it? Faster flow brings cooler fluid closer to the wall, steepening the temperature gradient through which molecular conduction acts. Define h using this gradient. It depends on location and on the reference fluid temperature.",
    "Consider steady two-dimensional incompressible flow over a plate. The difference of mass fluxes across dx dy gives uₓ+vᵧ=0. Dividing the streamwise force balance by mass gives material acceleration equal to pressure force plus viscous diffusion. When the layer is thin, transverse derivatives dominate diffusion. Divide the sensible energy balance by ρcp and neglect dissipation.",
    "Boundary layer momentum|u u_x+v u_y=-p_x/\\rho+\\nu u_{yy}|u,v velocity along x and normal y, p pressure, ρ density, ν kinematic viscosity|m/s²|Steady thin laminar layer, constant properties, negligible body force|For uniform external speed, pₓ=0. Wall shear remains μuᵧ at the wall.",
    "Energy and wall closure|uT_x+vT_y=\\alpha T_{yy},\\quad h_x=\\frac{-k T_y(x,0)}{T_s-T_\\infty}|α fluid diffusivity, k fluid conductivity, Ts wall, T∞ free stream, u,v velocity|K/s and W/(m² K)|Isothermal plate, laminar, negligible pressure work and viscous heating|A gradient −2000 K/m with k=0.03 and 20 K excess gives h=3 W/(m² K).",
    "At y=0 set u=v=0 and prescribe Ts or flux. Far away match u to U and T to T∞. At the leading edge specify incoming conditions. A turbulent mean balance includes correlations of fluctuating velocities and temperatures. Simply substituting means into laminar equations discards this transport.",
    "For hₓ=12/√x with x in metres and SI output, integrate from 0 to 4 m. The integral is 24√4=48 W/(m K). Divide by length for mean h=12 W/(m² K). The trailing edge gives only 6. For width 1 m and 10 K excess the rate is 480 W.",
    "Why is h generally largest near a fresh leading edge?|The thermal layer starts thin. A given temperature difference occurs over a small distance, producing a large gradient and flux.|Sketch the normal temperature profile.",
    "Compute h if a 0.6 m² isothermal plate loses 90 W by convection with a 15 K excess.|Divide 90 W by 0.6×15 m² K to get 10 W/(m² K). Subtract other modes first if given total power.|Use the area mean.",
    "Prove that averaging h alone can fail for a nonuniform wall.|Let two equal patches have h=1,3 and excesses 3,1 in SI. The mean flux is (3+3)/2=3 W/m² but the product of means is 4. Integrate hΔT locally.|Construct anticorrelated patches."
  ],
  [
    "Similarity",
    "A model plate one tenth the size can reproduce a full-scale profile if geometry, boundary conditions and the dimensionless equations match. Comparing dimensional speeds alone misses the relative influence of diffusion.",
    "Scale x with L, y with δ and u with U. Continuity sets v of order Uδ/L. Both acceleration terms are then order U²/L. Balancing νU/δ² gives δ/L of order Re⁻¹ᐟ². In the energy equation scaled with L in both directions, the diffusion coefficient becomes 1/Pe. The wall gradient of normalized temperature gives Nu.",
    "Transport ratios|Re=UL/\\nu,\\quad Pr=\\nu/\\alpha,\\quad Pe=Re\\,Pr|U speed, L length, ν momentum and α thermal diffusivity|dimensionless|Same speed and length in Re and Pe|At Re=10⁴ and Pr=7, Pe=70000.",
    "Wall transfer|Nu=hL/k,\\quad St=h/(\\rho c_p U)=Nu/Pe|h film coefficient, k fluid conductivity, L length, ρcp fluid heat capacity per volume, U speed|dimensionless|Consistent reference length and velocity|Nu=50 at Pe=10000 gives St=0.005.",
    "At high Pr the temperature layer lies within the nearly linear part of the velocity profile. Insert u≈UδT/δ into u/L≈α/δT² and use δ²≈νL/U. This gives δT/δ≈Pr⁻¹ᐟ³. For very low Pr the outer velocity is more appropriate and the exponent changes. Do not extend a scaling argument across regimes.",
    "At Pr≈1 and negligible pressure gradient the momentum and energy equations have matching normalized profiles for suitable boundary conditions. This gives St≈Cf/2 where Cf=2τw/(ρU²). With Cf=0.004 and ρcpU=12000 W/(m² K), h≈24 W/(m² K). Turbulent use needs comparable eddy diffusivities.",
    "Why does Nu use fluid conductivity while Bi uses solid conductivity?|Nu compares fluid wall transfer with diffusion through fluid. Bi tests the solid’s ability to redistribute heat internally.|Name the medium in each resistance.",
    "For air with ν=1.5×10⁻⁵ m²/s at 3 m/s over 0.5 m find Re and δ scale.|Re=100000. L/√Re≈1.58 mm. This is a scale, not the 99% thickness with its numerical prefactor.|Balance inertia and viscosity.",
    "How must model speed and h change for 1:5 scale in the same fluid with matched Re and Nu?|UL is constant so speed rises fivefold. hL/k is constant so h also rises fivefold. At equal temperature difference area falls by 25, giving one fifth of the heat rate.|Keep properties fixed."
  ],
  [
    "Flow over bodies",
    "Fluid approaching a flat plate keeps moving along it. Flow around a cylinder decelerates near the front, accelerates around the sides and may separate behind it. Wake mixing and curvature explain why the same Reynolds number cannot justify using one formula for both shapes.",
    "For an isothermal plate, Nuₓ=hₓx/k. Laminar similarity gives hₓ proportional to x⁻¹ᐟ². Integrating this power law doubles the local end value. For a turbulent law proportional to x⁻¹ᐟ⁵ the factor is 5/4. Split the integral at transition to avoid counting a turbulent leading section twice.",
    "Laminar plate|Nu_x=0.332 Re_x^{1/2}Pr^{1/3},\\quad\\overline{Nu}_L=0.664 Re_L^{1/2}Pr^{1/3}|Re based on x or full length L, Pr fluid ratio, Nu dimensionless conductance|dimensionless|Smooth isothermal plate, zero pressure gradient, Pr≥0.6 in ordinary fluids, nominal Re below 5×10⁵, film properties|At ReL=10⁴ and Pr=1, mean Nu=66.4.",
    "Mixed plate|\\overline{Nu}_L=(0.037 Re_L^{0.8}-871)Pr^{1/3}|ReL full-length Reynolds number, Pr Prandtl number|dimensionless|Transition at 5×10⁵, up to about 10⁷, 0.6≤Pr≤60, isothermal, film properties|At Re=10⁶ and Pr=1, mean Nu≈1464. Omit 871 for a turbulent start.",
    "Cylinder crossflow uses Churchill–Bernstein below in the formula list. For a sphere use Whitaker with free-stream properties except wall viscosity. Do not apply a cylinder correlation to a tube carrying the fluid internally. In each case recover h=k Nu/D and multiply by the actual wetted surface, not projected area.",
    "Air at film conditions k=0.028 W/(m K), ν=1.6×10⁻⁵ m²/s and Pr=0.70 passes a 0.4 m plate at 4 m/s. Re=100000, mean Nu≈186.4 and h≈13.05 W/(m² K). A 0.5 m width at 25 K excess loses about 65.3 W on one side.",
    "Which length governs crossflow around a long cylinder, diameter or span?|Diameter sets cross-stream development. Span enters area πD times span and can introduce end effects.|Separate Nu from area.",
    "A sphere has mean Nu=20, D=0.04 m, k=0.03 W/(m K). Find h and rate for ΔT=30 K.|h=20×0.03/0.04=15 W/(m² K). Q=15π(0.04)²×30=2.26 W.|Use sphere area.",
    "Recover the mixed-flow subtraction constant.|Subtract the laminar contribution from the turbulent-start integral up to transition. At Rec=500000 the difference 0.037 Rec^0.8−0.664√Rec≈871. Subtract this from the full turbulent integral before multiplying by Pr^(1/3).|Split at the transition point."
  ],
  [
    "Duct flow",
    "Imagine catching all the outlet fluid in an insulated mixer. Its final temperature defines Tb. Faster streamlines carry more energy, so for constant properties Tb=∫uT dA/∫u dA. Mean speed is ∫u dA/A. A fully developed velocity profile can coexist with a changing bulk temperature.",
    "A differential slice gains q″P dx and its enthalpy rises by ṁcp dTb. Uniform flux gives a straight line. For fixed Ts, replace q″ by h(Ts−Tb) and separate the remaining temperature difference. The wall and fluid approach each other without crossing.",
    "Bulk balance|\\dot m c_p\\frac{dT_b}{dx}=P q_s'',\\quad\\frac{T_s-T_b}{T_s-T_i}=e^{-hPx/(\\dot m c_p)}|P heated perimeter, ṁ flow, cp specific heat, x distance, Ti inlet, Ts surface, h film coefficient|W/m and dimensionless|Steady single phase, constant cp, exponential requires fixed Ts and h|hPx=ṁcp leaves 36.8% of the inlet difference.",
    "Tube Nusselt numbers|Nu_D=3.66\\ (T_s\\ \\mathrm{fixed}),\\quad Nu_D=4.36\\ (q_s''\\ \\mathrm{fixed})|NuD=hD/k, D diameter, k fluid conductivity|dimensionless|Circular tube, fully developed laminar velocity and thermal profiles, constant properties, negligible axial conduction|Water with k=0.6 in 20 mm tube at fixed flux gives h=130.8 W/(m² K).",
    "For laminar entry estimate Lh/D≈0.05 Re and Lt/D≈0.05 Re Pr. Re below about 2300 suggests laminar flow. Between about 2300 and 4000 transition depends on disturbances. Above this, verify the turbulent correlation’s own lower bound. For ducts use Dh=4A/Pwetted. Fully developed laminar constants still depend on shape.",
    "Take a tube with D=0.02 m, Re=1000 and Pr=5. Lh≈1 m while Lt≈5 m. A station at 2 m has developed velocity but an evolving thermal profile. Applying 3.66 there would discard entrance enhancement.",
    "Does thermally developed imply dTb/dx=0?|No. The normalized profile (Ts−T)/(Ts−Tb) is invariant. The bulk energy continues increasing under heating.|Normalize first.",
    "A 2 m tube of diameter 10 mm receives 2000 W/m². If ṁcp=20 W/K, find the rise.|Heated area πDL=0.06283 m². Power is 125.66 W and rise is 6.28 K.|Use lateral area.",
    "Prove that wall and bulk slopes coincide under uniform flux in fully developed constant-property flow.|Fully developed Nu fixes h. Then Ts−Tb=q″/h is constant. Differentiate to obtain equal slopes q″P/(ṁcp).|Use the constant driving difference."
  ],
  [
    "Buoyant flow",
    "Warm fluid rises when its density is lower than that of the surrounding fluid. Subtract ambient hydrostatic pressure from vertical momentum. Approximate ρ∞−ρ by ρ∞β(T−T∞) in gravity alone. This Boussinesq model requires small relative density variation and weak property changes.",
    "Balance U²/L with gβΔT to estimate a buoyancy velocity. Squaring its Reynolds number gives Gr. Thermal diffusion adds Pr, producing Ra. With an imposed flow the ratio Gr/Re² compares buoyant to forced acceleration. Values near unity warn that neither mechanism alone may suffice.",
    "Buoyancy groups|Gr_L=\\frac{g\\beta\\lvert\\Delta T\\rvert L^3}{\\nu^2},\\quad Ra_L=Gr_L Pr|g gravity, β expansion coefficient, L characteristic length, ν kinematic viscosity, Pr diffusivity ratio|dimensionless|Boussinesq fluid, properties near film temperature, ideal gas β≈1/Tfilm in K⁻¹|Doubling L at fixed conditions multiplies Ra by eight.",
    "Vertical plate|\\overline{Nu}_L=\\left[0.825+\\frac{0.387Ra_L^{1/6}}{(1+(0.492/Pr)^{9/16})^{8/27}}\\right]^2|RaL based on height, Pr fluid property ratio, NuL=hL/k|dimensionless|Churchill–Chu, isolated isothermal vertical surface, film properties, conventional range about 0.1–10¹²|At Ra=10⁶ and Pr=1, mean Nu≈17.2.",
    "A hot upward face destabilizes the fluid above. A hot downward face stabilizes it. For a horizontal plate use L=A/perimeter. For a moderate inclination from vertical a laminar attached layer can use projected gravity g cos θ where justified. Cylinders and spheres use diameter. In a sealed horizontal layer heated below, conduction dominates below Ra based on gap ≈1708 for wide rigid isothermal plates. Heating from above stabilizes the layer.",
    "Air at 300 K has β≈1/300 K⁻¹. With ΔT=12 K, L=0.1 m, ν=1.6×10⁻⁵ and α=2.2×10⁻⁵ m²/s, Ra≈1.11×10⁶. This lies below the usual vertical transition scale near 10⁹. Use a vertical plate law only if the orientation matches.",
    "Why can a sealed cavity transfer heat by convection without net mass entering?|Internal recirculation transports enthalpy. The net boundary mass flow is zero but internal advective flux can be nonzero.|Trace a closed streamline.",
    "If Nu=C Ra^(1/4), how does h change when ΔT rises sixteenfold?|At fixed properties and size Ra increases sixteenfold. Nu and h double. Flux increases by 32.|Include the extra driving temperature in flux.",
    "Show why a turbulent one-third power law can give length-independent h.|Insert Ra=gβΔT L³/(να) into h=kC Ra^(1/3)/L. Length cancels. This only applies within the fitted regime.|Expand the length exponent."
  ]
];
