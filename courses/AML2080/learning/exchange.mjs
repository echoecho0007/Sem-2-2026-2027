export default [
  [
    "Terminal differences",
    "Two streams exchange heat through a wall. In parallel flow they enter together and approach a common limit. In counterflow the cold outlet can exceed the hot outlet because they occur at different ends. Crossflow turns one stream across the other. Shell baffles and multiple tube passes change local temperature differences.",
    "Set Ch=ṁh cph and Cc=ṁc cpc. Insulation gives Q=Ch(Thi−Tho)=Cc(Tco−Tci). For incremental rate dQ=UΔT dA, hot temperature falls by dQ/Ch. Along the hot direction cold temperature changes by +dQ/Cc in parallel and −dQ/Cc in counterflow. Hence dΔT=−K dQ with K=1/Ch±1/Cc. Integrate dΔT/ΔT=−KU dA, then eliminate K using ΔT₁−ΔT₂=KQ.",
    "Logarithmic mean|\\Delta T_{lm}=\\frac{\\Delta T_1-\\Delta T_2}{\\ln(\\Delta T_1/\\Delta T_2)},\\quad Q=UAF\\Delta T_{lm}|ΔT1,2 local end differences, U overall coefficient, A reference area, F correction|K and W|Constant U and capacities, no loss, F=1 for true parallel or counterflow|For 60 and 30 K the mean is 43.28 K.",
    "Overall resistance|\\frac1{UA}=\\frac1{h_i A_i}+\\frac{R_{fi}''}{A_i}+R_w+\\frac{R_{fo}''}{A_o}+\\frac1{h_o A_o}|h film coefficients, A areas, Rf″ fouling per area basis, Rw wall resistance, i/o inside/outside|K/W|Steady series path, negligible axial conduction, no fins|A clean resistance 0.002 K/W plus fouling 0.0005 K/W gives UA=400 W/K.",
    "Pair temperatures at the same physical end. Equal positive differences give that common difference by continuity. A nonpositive end difference requires revisiting feasibility. For multipass geometry use its correction chart with the counterflow reference. A single U value always carries an area basis.",
    "Hot water cools from 100 to 60°C while cold water warms from 20 to 50°C in counterflow. The gaps are 50 and 40 K so ΔTlm=44.81 K. At Ch=1500 W/K the duty is 60 kW, requiring Cc=2000 W/K. With U=500 W/(m² K), A=2.68 m².",
    "Why can Ui and Uo differ for the same clean tube?|They refer to different areas. UiAi=UoAo because the same total resistance governs both.|Compare conductances.",
    "For parallel flow from 90 and 20°C to 60 and 40°C find the mean gap.|End gaps are 70 and 20 K. The mean is 50/ln(3.5)=39.91 K.|Pair both inlets.",
    "Prove that the log mean lies between the positive terminal differences.|For a>b>0 apply the mean value theorem to ln x. There is ξ between b and a with (ln a−ln b)/(a−b)=1/ξ. Invert.|Use the derivative of the logarithm."
  ],
  [
    "Exchanger rating",
    "When the outlets are unknown, start with the stream that would change temperature most for each watt transferred. This smaller heat-capacity rate limits the maximum duty. Define Qmax=Cmin(Thi−Tci), effectiveness ε=Q/Qmax, capacity ratio Cr=Cmin/Cmax and NTU=UA/Cmin.",
    "For parallel flow the integrated gap ratio is exp[−NTU(1+Cr)]. Express the outlet gap as inlet gap minus Q(1/Ch+1/Cc). Dividing by inlet gap gives 1−ε(1+Cr). For counterflow take Ch=Cmin. The two gaps divided by the inlet span are 1−εCr and 1−ε. Their ratio (outlet-hot end over inlet-hot end) is exp[−NTU(1−Cr)]. Solve the linear equation for ε. Reversing which stream is smaller yields the same expression.",
    "Parallel effectiveness|\\epsilon_p=\\frac{1-e^{-N(1+C_r)}}{1+C_r}|N=UA/Cmin, Cr capacity ratio, ε fraction of maximum duty|dimensionless|Single-pass parallel, constant properties, insulated|At N=1 and Cr=1, ε=0.4323.",
    "Counterflow effectiveness|\\epsilon_c=\\frac{1-e^{-N(1-C_r)}}{1-C_r e^{-N(1-C_r)}}|N number of transfer units, Cr smaller/larger capacity rate|dimensionless|Ideal counterflow, Cr<1, use N/(1+N) at equality|At N=2 and Cr=0.5, ε≈0.7746.",
    "At small NTU both curves start with slope one. At large NTU parallel saturates at 1/(1+Cr), counterflow approaches one. At Cr→0 one stream is effectively isothermal. Both formulas reduce to 1−exp(−NTU). Crossflow requires its own relation and a specification of stream mixing.",
    "For counterflow with Ch=1 kW/K, Cc=2 kW/K, UA=2 kW/K and inlets 100 and 20°C, Qmax=80 kW. Thus Q=61.97 kW. The outlets are 38.03 and 50.98°C. End gaps 49.02 and 18.03 K remain positive. This is a feasible outlet crossover.",
    "Can parallel flow attain ε=0.8 with Cr=0.5?|No. Even infinite area gives 1/1.5=0.667. Increasing UA cannot exceed that bound.|Take the large-area limit.",
    "Equal capacities 2 kW/K, counterflow and ε=0.75. Find UA.|Invert ε=N/(1+N) to get N=3. UA=6 kW/K.|Use the equal-capacity limit.",
    "Derive the counterflow limit as Cr approaches unity.|Put d=1−Cr. Expand exp(−Nd)=1−Nd+O(d²). The numerator is Nd and the denominator (1+N)d to leading order. Divide by d.|Expand both numerator and denominator."
  ],
  [
    "Thermal spectra",
    "A hot element glows while a room-temperature wall emits invisible infrared radiation. Both emit energy. Intensity Iλ is power per projected area, solid angle and wavelength. Integrate Iλ cos θ over the outward hemisphere. For diffuse emission the azimuth integral is 2π and the polar integral of sin θ cos θ is 1/2. Hence Eλ=πIλ.",
    "Planck’s distribution describes a blackbody at equilibrium. Substitute x=hc/(λkBT) when integrating over wavelength. The factor λ⁻⁵ dλ produces T⁴ times a dimensionless integral, yielding Stefan–Boltzmann. To locate the wavelength peak differentiate the logarithm of Eλ at fixed T. The positive interior solution of 5(1−exp(−x))=x is x≈4.965.",
    "Planck spectrum|E_{\\lambda,b}=\\frac{2\\pi h c^2}{\\lambda^5[\\exp(hc/(\\lambda k_B T))-1]}|h Planck constant, c light speed, kB Boltzmann constant, λ wavelength in m, T kelvin|W/m³ per metre of wavelength|Blackbody in vacuum, hemispherical emission|Multiply the per-metre value by 10⁻⁶ to express per micrometre.",
    "Peak and total|\\lambda_{\\max}T=2898\\,\\mu\\mathrm m\\,\\mathrm K,\\quad E_b=\\sigma T^4|λmax spectral peak, σ=5.670374419×10⁻⁸ W/(m² K⁴), T absolute|µm K and W/m²|Wavelength spectrum and hemispherical total for blackbody|At 300 K the peak is 9.66 µm and Eb≈459.3 W/m².",
    "Irradiation G arrives. Radiosity J leaves through emission and reflection for an opaque body. Absorptance, reflectance and transmittance sum to unity at each wavelength. Kirchhoff equates matched directional spectral emissivity and absorptivity at equilibrium. Different spectral weightings prevent equating total solar absorptance and long-wave emissivity in general. Grey means wavelength-independent. Diffuse means direction-independent intensity.",
    "An opaque coating has solar absorptance 0.2 and long-wave emissivity 0.85. Under 800 W/m² solar flux it absorbs 160 W/m². At 330 K facing 300 K surroundings its net long-wave loss is about 181.2 W/m². The surface needs roughly 21 W/m² from another mode for equilibrium.",
    "Does a diffuse surface emit equal power into equal solid angles at 0° and 60°?|No. Intensity is equal but projected area carries cos θ. The beam at 60° carries half the power.|Include the projection.",
    "What happens to the peak wavelength and emitted power when absolute temperature doubles?|Wien halves peak wavelength. Stefan–Boltzmann multiplies total blackbody power by 16.|Use absolute temperature.",
    "Derive the net flux of an opaque diffuse grey surface under irradiation G.|J=εσT⁴+(1−ε)G by reflection and emission. Subtract incident G to obtain ε(σT⁴−G). A reflective surface can have high J even if cold.|Separate emission from reflection."
  ],
  [
    "Geometric exchange",
    "A small sphere inside a large hollow sphere sees only the shell. The shell sees both the small sphere and itself. This asymmetry is geometric. A view factor counts the fraction of diffuse radiation leaving one surface that reaches another directly.",
    "An element dAj subtends cos θj dAj/s² at dAi. Multiply by the emitter projection cos θi and divide by π for diffuse emission. Integrate over mutually visible pairs and divide by Ai. Exchanging labels leaves the double integral unchanged. All outgoing rays terminate somewhere in a closed enclosure.",
    "View integral|F_{ij}=\\frac1{A_i}\\iint\\frac{V_{ij}\\cos\\theta_i\\cos\\theta_j}{\\pi s^2}\\,dA_j\\,dA_i|A area, V visibility indicator, s separation, θ angles from facing normals|dimensionless|Diffuse emission, straight unobstructed rays where V=1, transparent gap|At grazing incidence the local contribution vanishes.",
    "Closure and reciprocity|A_i F_{ij}=A_j F_{ji},\\qquad\\sum_j F_{ij}=1|Ai area, Fij fraction from i to j|m² and dimensionless|Complete enclosure, include self-view for concave faces|If A₂=4A₁ and F₁₂=1, F₂₁=0.25.",
    "For black surfaces reflection vanishes. Subtract the two directional rates and use reciprocity to get Qij=AiFij σ(Ti⁴−Tj⁴). With grey surfaces replace blackbody potentials in the space exchange by radiosities. Include an opening as a separate boundary.",
    "A sphere of radius 0.1 m sits inside a concentric shell of radius 0.3 m. The outer-to-inner factor is 1/9 by the area ratio. The remainder 8/9 is shell self-view. Treating both self-factors as zero would violate reciprocity.",
    "Which surfaces have zero self-view?|Plane and convex radiating faces cannot see themselves directly. Concave faces can.|Trace a straight ray.",
    "For three equal flat faces in a closed triangular duct neglecting ends, find F₁₂.|With no self-view and symmetry, the two remaining fractions each equal 1/2.|Use closure.",
    "Recover F₁₂ for three flat surfaces of areas A₁,A₂,A₃ closing an enclosure.|Let Xij=AiFij=Xji. The three row sums give X12+X13=A1, X12+X23=A2, X13+X23=A3. Add the first two and subtract the third. F12=(A1+A2−A3)/(2A1).|Use exchange areas as unknowns."
  ],
  [
    "Enclosure networks",
    "Photons may reflect several times before absorption. Assign a radiosity node Ji to each isothermal diffuse grey opaque surface. The incident flux is Gi=ΣFij Jj by reciprocity, assuming each radiosity is uniform.",
    "Use Ji=εi Ebi+(1−εi)Gi. Eliminating Gi from Qi=Ai(Ji−Gi) produces a surface resistance. Substituting the view-factor sum instead gives branches between radiosity nodes. Equate both rates at every node. For ε=1 prescribe Ji=Ebi directly to avoid division by zero.",
    "Surface and space|R_i=\\frac{1-\\epsilon_i}{A_i\\epsilon_i},\\quad R_{ij}=\\frac1{A_i F_{ij}}|A area, ε emissivity, F geometric fraction, R radiative resistance|m⁻²|Uniform diffuse grey nodes, nonparticipating gap, omit invisible branches|A=2 m², ε=0.8 gives surface R=0.125 m⁻².",
    "Node balance|Q_i=A_i(J_i-G_i)=\\sum_j A_i F_{ij}(J_i-J_j)|Q outward power, J radiosity, G irradiation, A area, F view factor|W|Closed enclosure, uniform radiosity, including reflected flux|J=500, G=400 W/m² and A=2 m² give 200 W outward.",
    "For two surfaces sum both surface resistances and the single space resistance. For three, solve the simultaneous equations. At a reradiating insulated node Q₃=0, so J₃ is the conductance-weighted mean of neighbouring radiosities. Its temperature follows from J₃=σT₃⁴ for nonzero emissivity.",
    "Take three equal 1 m² faces with mutual F=1/2. Faces 1 and 2 are black with emissions 800 and 200 W/m². Face 3 reradiates, so J₃=500 W/m². Q₁=0.5(800−200)+0.5(800−500)=450 W. Q₂=−450 W. The third face carries no net power yet changes the duty.",
    "Why is the network resistance measured in inverse square metres?|The potential is power per area. Dividing a flux difference by inverse area gives watts.|Inspect dimensions.",
    "Two large plates have ε₁=ε₂=0.5 and blackbody potential difference 900 W/m². Find flux.|The per-area denominator is 1/ε₁+1/ε₂−1=3. Net flux is 300 W/m².|Include the space term once.",
    "Prove overall conservation for a closed radiosity network.|Sum all Qi. Every ordered pair AiFij(Ji−Jj) cancels its reverse by reciprocity. Self terms vanish, so ΣQi=0.|Pair opposite branches."
  ],
  [
    "Participating gas",
    "A transparent gap leaves ray intensity unchanged. Water vapour and carbon dioxide absorb and emit in spectral bands. The geometric distance now matters even along a ray of fixed direction. Scattering would redirect energy and requires additional terms.",
    "Across ds a fraction κλ ds is absorbed. In local thermodynamic equilibrium emission adds κλ Ibλ ds. Hence dIλ/ds=κλ(Ibλ−Iλ). For an isothermal medium separate variables in Iλ−Ibλ. Integration yields exponential attenuation of the departure from equilibrium.",
    "Optical depth|\\tau_\\lambda=\\int_0^L\\kappa_\\lambda\\,ds,\\quad {\\cal T}_\\lambda=e^{-\\tau_\\lambda}|κ spectral absorption coefficient in m⁻¹, s path coordinate, L length, T script transmission|dimensionless|No scattering, attenuation of incident component|κ=0.4 m⁻¹ over 5 m gives optical depth 2 and transmission 0.1353.",
    "Ray solution|I_{\\lambda,o}=I_{\\lambda,i}e^{-\\tau_\\lambda}+I_{\\lambda,b}(T_g)(1-e^{-\\tau_\\lambda})|I incident, outgoing and blackbody spectral intensities, Tg gas temperature, τ optical depth|W/(m² sr m) per wavelength|Isothermal gas, local thermodynamic equilibrium, no scattering|If incident and blackbody intensities agree, outgoing intensity is unchanged.",
    "For small optical depth, emitted fraction is approximately τ. An optically thick ray approaches gas blackbody intensity. For a black wall facing an isothermal gas volume in a black enclosure at wall temperature, net gas-to-wall flux can be represented by σ(εg Tg⁴−αg Tw⁴) with appropriate averaged properties. Gas charts require species partial pressure, temperature, effective beam length and overlap corrections. A single ray is not a hemispherical gas emissivity.",
    "At optical depth ln 2 the transmission is one half. For incident intensity 100 and gas blackbody intensity 300 in matching units, outgoing intensity is 50+150=200. A second identical layer gives 250. Doubling length therefore does not double emission.",
    "Why can a thicker gas produce little extra emission?|At high optical depth radiation from farther away is absorbed before it exits. The source contribution approaches the blackbody intensity.|Take the infinite-depth limit.",
    "A cold absorbing layer transmits 25% over 2 m. Estimate κ.|κ=−ln(0.25)/2=0.693 m⁻¹ if the medium is uniform and scattering negligible.|Take logs of transmission.",
    "Show that swapping two emitting layers changes the outgoing intensity.|Let transmissions be a,b and source intensities A,B. The first order gives abI+b(1−a)A+(1−b)B. The reverse gives abI+a(1−b)B+(1−a)A. Their difference is (1−a)(1−b)(B−A).|Apply the ray solution twice."
  ]
];
