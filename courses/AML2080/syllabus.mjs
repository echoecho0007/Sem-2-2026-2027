export const metadata={
  "code": "AML2080",
  "title": "Heat Transfer",
  "department": "Applied Mechanics",
  "semester": "II 2026–2027",
  "credits": 3,
  "ltp": [
    3,
    0,
    0
  ],
  "components": [
    "LEC"
  ],
  "prerequisites": [
    "AML1050",
    "AML2020"
  ],
  "instructor": null,
  "instructorCandidate": "Narsing Kumar Jha",
  "instructorStatus": "Registration screenshot lists Narsing Kumar Jha (Waiting), slot E. Final assignment unconfirmed. Catalogue screenshot dated 2025-06-16 displays Anupam Dewan.",
  "lectureSlotCandidate": "E",
  "timetableStatus": "Registration screenshot E; existing shell suggests Tue/Wed/Fri 10:00–10:50, not verified for this semester; do not override.",
  "evaluation": null,
  "attendanceRequirement": null,
  "source": "https://curriculum.iitd.ac.in/coursesbyau.php?au=AM",
  "theme": {
    "accent": "#e4773f"
  },
  "contentStatus": "14 modules authored, review pending"
};
export const syllabus=[
  {
    "id": "aml2080-foundations",
    "order": 1,
    "title": "Heat-transfer language and energy balance",
    "objective": "Modes of transfer; rate equations; thermal resistance idea; heat transfer versus thermodynamics; first-law energy balance and problem setup.",
    "check": "Be able to identify the dominant mode(s), draw a thermal system, define the control volume and write a consistent energy balance.",
    "scope": "A",
    "reading": "Incropera 1.1–1.5 · Holman 1-1 to 1-6",
    "topics": [
      {
        "id": "aml2080-foundations-t1",
        "title": "Heat, temperature and flux"
      },
      {
        "id": "aml2080-foundations-t2",
        "title": "Conduction, convection, radiation"
      },
      {
        "id": "aml2080-foundations-t3",
        "title": "First-law control volume; steady and transient balances; dimensional consistency"
      }
    ],
    "dependsOn": [],
    "units": [
      "aml2080-foundations"
    ],
    "artifactPlan": [
      "Mode comparison, control-volume schematic; heat-flux parameter explorer"
    ],
    "status": "authored-draft-review-pending"
  },
  {
    "id": "aml2080-diffusion",
    "order": 2,
    "title": "Fourier’s law and the conduction equation",
    "objective": "Thermal conductivity; Fourier’s law; heat diffusion equation; boundary and initial conditions.",
    "check": "Explain each term in the diffusion equation and select boundary conditions for a physical wall.",
    "scope": "B",
    "reading": "Incropera 2.1–2.4 · Holman 1-1, 1-2; selected Ch. 2 examples",
    "topics": [
      {
        "id": "aml2080-diffusion-t1",
        "title": "Conductivity and diffusivity"
      },
      {
        "id": "aml2080-diffusion-t2",
        "title": "Differential energy conservation; variable k; Cartesian, cylindrical and spherical forms"
      },
      {
        "id": "aml2080-diffusion-t3",
        "title": "Dirichlet, Neumann, Robin and initial conditions"
      }
    ],
    "dependsOn": [
      "aml2080-foundations"
    ],
    "units": [
      "aml2080-diffusion"
    ],
    "artifactPlan": [
      "Differential element; diffusion-mode plot"
    ],
    "status": "authored-draft-review-pending"
  },
  {
    "id": "aml2080-steady",
    "order": 3,
    "title": "One-dimensional steady conduction",
    "objective": "Plane walls; thermal resistance; composite walls; contact resistance; cylinders and spheres; critical insulation thickness.",
    "check": "Convert a layered wall or radial system into a resistance network and calculate heat rate and interface temperatures.",
    "scope": "B",
    "reading": "Incropera 3.1–3.4 · Holman 2-2 to 2-6, 2-9 and 2-11",
    "topics": [
      {
        "id": "aml2080-steady-t1",
        "title": "Plane wall"
      },
      {
        "id": "aml2080-steady-t2",
        "title": "Composite and contact resistance"
      },
      {
        "id": "aml2080-steady-t3",
        "title": "Cylinder and sphere; critical insulation"
      }
    ],
    "dependsOn": [
      "aml2080-diffusion"
    ],
    "units": [
      "aml2080-steady"
    ],
    "artifactPlan": [
      "Layer resistance diagram and radial profile explorer"
    ],
    "status": "authored-draft-review-pending"
  },
  {
    "id": "aml2080-generation",
    "order": 4,
    "title": "Heat generation and fins",
    "objective": "Uniform heat generation in plane/radial systems; fin equation; uniform and nonuniform fins; fin effectiveness and efficiency.",
    "check": "Choose the correct heat-generation solution and distinguish fin efficiency from fin effectiveness.",
    "scope": "B",
    "reading": "Incropera 3.5–3.6 · Holman 2-7, 2-8 and 2-10",
    "topics": [
      {
        "id": "aml2080-generation-t1",
        "title": "Plane wall and radial generation"
      },
      {
        "id": "aml2080-generation-t2",
        "title": "Symmetry, maximum temperature, convection boundary"
      },
      {
        "id": "aml2080-fins-t1",
        "title": "Uniform and nonuniform fin equations and tip conditions"
      },
      {
        "id": "aml2080-fins-t2",
        "title": "Efficiency, effectiveness, overall surface efficiency"
      }
    ],
    "dependsOn": [
      "aml2080-steady"
    ],
    "units": [
      "aml2080-generation",
      "aml2080-fins"
    ],
    "artifactPlan": [
      "Parabolic profile and center-temperature explorer",
      "Fin temperature curve and efficiency"
    ],
    "status": "authored-draft-review-pending"
  },
  {
    "id": "aml2080-lumped",
    "order": 5,
    "title": "Transient conduction I: lumped model",
    "objective": "Lumped-capacitance method; Biot-number validity; time response; energy transfer.",
    "check": "Check the lumped assumption before using the model and explain the physical meaning of the Biot number.",
    "scope": "C",
    "reading": "Incropera 5.1–5.3 · Holman 4-2",
    "topics": [
      {
        "id": "aml2080-lumped-t1",
        "title": "Biot criterion, thermal time constant"
      },
      {
        "id": "aml2080-lumped-t2",
        "title": "Cooling/heating, generation, radiation limitations"
      }
    ],
    "dependsOn": [
      "aml2080-generation"
    ],
    "units": [
      "aml2080-lumped"
    ],
    "artifactPlan": [
      "Cooling curves and validity"
    ],
    "status": "authored-draft-review-pending"
  },
  {
    "id": "aml2080-transient",
    "order": 6,
    "title": "Transient conduction II: spatial effects and semi-infinite wall",
    "objective": "One-dimensional plane-wall and radial transients; convection boundary conditions; semi-infinite solid; constant-temperature/heat-flux surface cases.",
    "check": "Select lumped versus spatially varying analysis and identify when a semi-infinite approximation is appropriate.",
    "scope": "C",
    "reading": "Incropera 5.4–5.8 · Holman 4-3 and 4-4",
    "topics": [
      {
        "id": "aml2080-transient-t1",
        "title": "Separation of variables; eigenvalues"
      },
      {
        "id": "aml2080-transient-t2",
        "title": "Plane wall, cylinder, sphere; Fourier number; one-term approximation"
      },
      {
        "id": "aml2080-semi-infinite-t1",
        "title": "Similarity variable and error function"
      },
      {
        "id": "aml2080-semi-infinite-t2",
        "title": "Surface temperature, flux, convection conditions; penetration depth"
      }
    ],
    "dependsOn": [
      "aml2080-lumped"
    ],
    "units": [
      "aml2080-transient",
      "aml2080-semi-infinite"
    ],
    "artifactPlan": [
      "Transient temperature profiles",
      "Thermal penetration explorer"
    ],
    "status": "authored-draft-review-pending"
  },
  {
    "id": "aml2080-convection",
    "order": 7,
    "title": "Convection fundamentals and scaling",
    "objective": "Convection coefficient; velocity/thermal boundary layers; laminar/turbulent regimes; mass, momentum and energy equations; similarity and dimensionless parameters.",
    "check": "Explain the origin and physical meaning of Reynolds, Prandtl and Nusselt numbers; outline the conservation equations. Confirm the lecturer’s precise scaling-analysis approach.",
    "scope": "D",
    "reading": "Incropera 6.1–6.7 and 6S.1.1–6S.1.3 · Holman 5-2 to 5-8",
    "topics": [
      {
        "id": "aml2080-convection-t1",
        "title": "Continuity, momentum and energy"
      },
      {
        "id": "aml2080-convection-t2",
        "title": "Wall flux; local and mean h; boundary layers; laminar and turbulent regimes"
      },
      {
        "id": "aml2080-scaling-t1",
        "title": "Boundary layer scaling; normalized equations"
      },
      {
        "id": "aml2080-scaling-t2",
        "title": "Re, Pr, Pe, Nu, Stanton; Reynolds analogy and limits"
      }
    ],
    "dependsOn": [
      "aml2080-transient"
    ],
    "units": [
      "aml2080-convection",
      "aml2080-scaling"
    ],
    "artifactPlan": [
      "Boundary-layer sketch and local/mean h",
      "Relative velocity/thermal boundary layer thickness"
    ],
    "status": "authored-draft-review-pending"
  },
  {
    "id": "aml2080-external",
    "order": 8,
    "title": "External forced convection",
    "objective": "Empirical method; flat plate; laminar/turbulent boundary layers; cylinder cross-flow; sphere; correlation selection.",
    "check": "Select a correlation only after checking geometry, regime, characteristic length and range of validity.",
    "scope": "E",
    "reading": "Incropera 7.1–7.5 · Holman 6-3; Ch. 5 boundary-layer sections",
    "topics": [
      {
        "id": "aml2080-external-t1",
        "title": "Flat plate laminar/turbulent/mixed"
      },
      {
        "id": "aml2080-external-t2",
        "title": "Cylinder and sphere; correlation selection and validity"
      }
    ],
    "dependsOn": [
      "aml2080-convection"
    ],
    "units": [
      "aml2080-external"
    ],
    "artifactPlan": [
      "Local versus average Nusselt number"
    ],
    "status": "authored-draft-review-pending"
  },
  {
    "id": "aml2080-internal",
    "order": 9,
    "title": "Internal forced convection",
    "objective": "Hydrodynamic and thermal development; mean velocity/temperature; energy balance; laminar and turbulent tube correlations.",
    "check": "Distinguish hydrodynamically and thermally developing flow from fully developed flow; use the correct diameter and boundary condition.",
    "scope": "E",
    "reading": "Incropera 8.1–8.6 · Holman 5-10, 5-11 and 6-2",
    "topics": [
      {
        "id": "aml2080-internal-t1",
        "title": "Bulk temperature; entry lengths"
      },
      {
        "id": "aml2080-internal-t2",
        "title": "Constant wall temperature/flux; fully developed laminar Nu"
      },
      {
        "id": "aml2080-internal-t3",
        "title": "Turbulent correlations; noncircular ducts"
      }
    ],
    "dependsOn": [
      "aml2080-external"
    ],
    "units": [
      "aml2080-internal"
    ],
    "artifactPlan": [
      "Bulk temperature profile"
    ],
    "status": "authored-draft-review-pending"
  },
  {
    "id": "aml2080-natural",
    "order": 10,
    "title": "Free convection",
    "objective": "Buoyancy-driven flow; vertical/horizontal/inclined surfaces; cylinders, spheres and enclosures; natural-convection correlations.",
    "check": "Choose the geometry-specific natural-convection correlation and interpret the role of Grashof/Rayleigh and Prandtl numbers.",
    "scope": "D,E",
    "reading": "Incropera 9.1–9.6 and 9.8 · Holman 7-1 to 7-11",
    "topics": [
      {
        "id": "aml2080-natural-t1",
        "title": "Buoyancy and Boussinesq approximation"
      },
      {
        "id": "aml2080-natural-t2",
        "title": "Gr, Ra and free convection scaling"
      },
      {
        "id": "aml2080-natural-t3",
        "title": "External and enclosed laminar/turbulent flows; correlations"
      }
    ],
    "dependsOn": [
      "aml2080-internal"
    ],
    "units": [
      "aml2080-natural"
    ],
    "artifactPlan": [
      "Buoyancy layer and Ra sensitivity"
    ],
    "status": "authored-draft-review-pending"
  },
  {
    "id": "aml2080-lmtd",
    "order": 11,
    "title": "Heat exchangers I: types and LMTD",
    "objective": "Exchanger types; overall heat-transfer coefficient; parallel-flow and counterflow temperature profiles; LMTD.",
    "check": "Draw both temperature profiles and calculate the correct LMTD for parallel and counterflow arrangements.",
    "scope": "F",
    "reading": "Incropera 11.1–11.3 · Holman 10-2 to 10-5",
    "topics": [
      {
        "id": "aml2080-lmtd-t1",
        "title": "Parallel, counter, crossflow and shell/tube types"
      },
      {
        "id": "aml2080-lmtd-t2",
        "title": "Overall U, fouling, capacity rates; energy balance; LMTD and correction"
      }
    ],
    "dependsOn": [
      "aml2080-natural"
    ],
    "units": [
      "aml2080-lmtd"
    ],
    "artifactPlan": [
      "Temperature profiles"
    ],
    "status": "authored-draft-review-pending"
  },
  {
    "id": "aml2080-ntu",
    "order": 12,
    "title": "Heat exchangers II: effectiveness–NTU",
    "objective": "Heat-capacity rates; effectiveness; number of transfer units; configuration relations; method selection.",
    "check": "Choose LMTD when terminal temperatures are known and effectiveness–NTU when outlet temperatures are unknown or design sizing requires it.",
    "scope": "F",
    "reading": "Incropera 11.4–11.6 · Holman 10-6 to 10-9",
    "topics": [
      {
        "id": "aml2080-ntu-t1",
        "title": "Effectiveness, Cmin/Cmax, NTU"
      },
      {
        "id": "aml2080-ntu-t2",
        "title": "Parallel/counterflow derivations and limits; configuration selection"
      }
    ],
    "dependsOn": [
      "aml2080-lmtd"
    ],
    "units": [
      "aml2080-ntu"
    ],
    "artifactPlan": [
      "Effectiveness vs NTU"
    ],
    "status": "authored-draft-review-pending"
  },
  {
    "id": "aml2080-radiation",
    "order": 13,
    "title": "Radiation I: properties and laws",
    "objective": "Radiation quantities; blackbody; Planck/Wien/Stefan–Boltzmann laws; real surface properties; Kirchhoff’s law; grey surface.",
    "check": "Distinguish emissive power, irradiation and radiosity; apply surface-property relations and blackbody/grey-surface assumptions.",
    "scope": "G",
    "reading": "Incropera 12.1–12.8 · Holman 8-1 to 8-3 and 8-6",
    "topics": [
      {
        "id": "aml2080-radiation-t1",
        "title": "Spectral/directional quantities"
      },
      {
        "id": "aml2080-radiation-t2",
        "title": "Planck, Wien, Stefan–Boltzmann"
      },
      {
        "id": "aml2080-radiation-t3",
        "title": "Absorption, reflection, transmission, Kirchhoff and gray/diffuse models"
      }
    ],
    "dependsOn": [
      "aml2080-ntu"
    ],
    "units": [
      "aml2080-radiation"
    ],
    "artifactPlan": [
      "Blackbody spectrum and flux"
    ],
    "status": "authored-draft-review-pending"
  },
  {
    "id": "aml2080-view-factors",
    "order": 14,
    "title": "Radiation II: view factors, networks and gas radiation",
    "objective": "View factors and relations; diffuse-grey enclosure exchange; multi-surface network; participating media and gas emission/absorption.",
    "check": "Set up the three-surface network systematically. Study gas radiation from Holman 8-9, then Incropera 13.6.2.",
    "scope": "G",
    "reading": "Incropera 13.1, 13.3 and 13.6 · Holman 8-4 to 8-10",
    "topics": [
      {
        "id": "aml2080-view-factors-t1",
        "title": "View-factor integral; reciprocity; summation"
      },
      {
        "id": "aml2080-view-factors-t2",
        "title": "Blackbody enclosure exchange"
      },
      {
        "id": "aml2080-rad-networks-t1",
        "title": "Radiosity/irradiation; surface/space resistance"
      },
      {
        "id": "aml2080-rad-networks-t2",
        "title": "Two- and three-surface enclosure; reradiating surfaces; conservation"
      },
      {
        "id": "aml2080-gas-radiation-t1",
        "title": "Absorption, emission and optical thickness"
      },
      {
        "id": "aml2080-gas-radiation-t2",
        "title": "Gas emissivity and path length; gas/surface exchange; limits"
      }
    ],
    "dependsOn": [
      "aml2080-radiation"
    ],
    "units": [
      "aml2080-view-factors",
      "aml2080-rad-networks",
      "aml2080-gas-radiation"
    ],
    "artifactPlan": [
      "Geometric view factor",
      "Three-surface network solver",
      "Beer–Lambert transmission"
    ],
    "status": "authored-draft-review-pending"
  }
];
