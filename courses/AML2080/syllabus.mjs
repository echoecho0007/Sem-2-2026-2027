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
  "instructorStatus": "User-reported semester assignment; not independently verified. Catalogue screenshot dated 2025-06-16 displays Anupam Dewan.",
  "lectureSlotCandidate": "E",
  "timetableStatus": "User-reported E; existing shell suggests Tue/Wed/Fri 10:00–10:50, not verified for this semester; do not override.",
  "evaluation": null,
  "attendanceRequirement": null,
  "source": "https://curriculum.iitd.ac.in/coursesbyau.php?au=AM",
  "theme": {
    "accent": "#e4773f"
  },
  "contentStatus": "Initial academic development; not release-ready"
};
export const syllabus=[
  {
    "id": "aml2080-foundations",
    "title": "Heat transfer foundations and energy balances",
    "scope": "A",
    "reading": "Incropera 7e §§1.1–1.5; Holman 10e §§1-1–1-6",
    "order": 1,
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
    "artifactPlan": "Mode comparison, control-volume schematic; heat-flux parameter explorer",
    "status": "authored-draft-review-pending",
    "dependsOn": []
  },
  {
    "id": "aml2080-diffusion",
    "title": "Fourier law and heat diffusion",
    "scope": "B",
    "reading": "I 7e §§2.1–2.4; H 10e §§1-1–1-2, 2-2",
    "order": 2,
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
    "artifactPlan": "Differential element; diffusion-mode plot",
    "status": "not-authored",
    "dependsOn": [
      "aml2080-foundations"
    ]
  },
  {
    "id": "aml2080-steady",
    "title": "Steady one-dimensional conduction",
    "scope": "B",
    "reading": "I §§3.1–3.4 (except porous media); H §§2-2–2-6, 2-11",
    "order": 3,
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
    "artifactPlan": "Layer resistance diagram and radial profile explorer",
    "status": "not-authored",
    "dependsOn": [
      "aml2080-diffusion"
    ]
  },
  {
    "id": "aml2080-generation",
    "title": "Internal heat generation",
    "scope": "B",
    "reading": "I §§3.5.1–3.5.4; H §§2-7–2-8",
    "order": 4,
    "topics": [
      {
        "id": "aml2080-generation-t1",
        "title": "Plane wall and radial generation"
      },
      {
        "id": "aml2080-generation-t2",
        "title": "Symmetry, maximum temperature, convection boundary"
      }
    ],
    "artifactPlan": "Parabolic profile and center-temperature explorer",
    "status": "not-authored",
    "dependsOn": [
      "aml2080-steady"
    ]
  },
  {
    "id": "aml2080-fins",
    "title": "Extended surfaces and fin performance",
    "scope": "B",
    "reading": "I §§3.6.1–3.6.5; H §2-10",
    "order": 5,
    "topics": [
      {
        "id": "aml2080-fins-t1",
        "title": "Fin equation and tip conditions"
      },
      {
        "id": "aml2080-fins-t2",
        "title": "Efficiency, effectiveness, overall surface efficiency"
      }
    ],
    "artifactPlan": "Fin temperature curve and efficiency",
    "status": "not-authored",
    "dependsOn": [
      "aml2080-generation"
    ]
  },
  {
    "id": "aml2080-lumped",
    "title": "Lumped capacitance",
    "scope": "C",
    "reading": "I §§5.1–5.3; H §4-2",
    "order": 6,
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
    "artifactPlan": "Cooling curves and validity",
    "status": "not-authored",
    "dependsOn": [
      "aml2080-fins"
    ]
  },
  {
    "id": "aml2080-transient",
    "title": "Spatially varying transient conduction",
    "scope": "C",
    "reading": "I §§5.4–5.6; H §4-4",
    "order": 7,
    "topics": [
      {
        "id": "aml2080-transient-t1",
        "title": "Separation of variables; eigenvalues"
      },
      {
        "id": "aml2080-transient-t2",
        "title": "Plane wall, cylinder, sphere; Fourier number; one-term approximation"
      }
    ],
    "artifactPlan": "Transient temperature profiles",
    "status": "not-authored",
    "dependsOn": [
      "aml2080-lumped"
    ]
  },
  {
    "id": "aml2080-semi-infinite",
    "title": "Semi-infinite solids",
    "scope": "C",
    "reading": "I §§5.7–5.8; H §4-3",
    "order": 8,
    "topics": [
      {
        "id": "aml2080-semi-infinite-t1",
        "title": "Similarity variable and error function"
      },
      {
        "id": "aml2080-semi-infinite-t2",
        "title": "Surface temperature, flux, convection conditions; penetration depth"
      }
    ],
    "artifactPlan": "Thermal penetration explorer",
    "status": "not-authored",
    "dependsOn": [
      "aml2080-transient"
    ]
  },
  {
    "id": "aml2080-convection",
    "title": "Convection conservation equations",
    "scope": "D",
    "reading": "I §§6.1–6.4, App E; H §§5-2–5-6",
    "order": 9,
    "topics": [
      {
        "id": "aml2080-convection-t1",
        "title": "Continuity, momentum and energy"
      },
      {
        "id": "aml2080-convection-t2",
        "title": "Wall flux; local and mean h; boundary layers; laminar and turbulent regimes"
      }
    ],
    "artifactPlan": "Boundary-layer sketch and local/mean h",
    "status": "not-authored",
    "dependsOn": [
      "aml2080-semi-infinite"
    ]
  },
  {
    "id": "aml2080-scaling",
    "title": "Scaling, similarity and boundary layers",
    "scope": "D",
    "reading": "I §§6.5–6.7; H §§5-4–5-9",
    "order": 10,
    "topics": [
      {
        "id": "aml2080-scaling-t1",
        "title": "Boundary layer scaling; normalized equations"
      },
      {
        "id": "aml2080-scaling-t2",
        "title": "Re, Pr, Pe, Nu, Stanton; Reynolds analogy and limits"
      }
    ],
    "artifactPlan": "Relative velocity/thermal boundary layer thickness",
    "status": "not-authored",
    "dependsOn": [
      "aml2080-convection"
    ]
  },
  {
    "id": "aml2080-external",
    "title": "External forced convection",
    "scope": "E",
    "reading": "I §§7.1–7.5; H §§5-4–5-9, 6-3",
    "order": 11,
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
    "artifactPlan": "Local versus average Nusselt number",
    "status": "not-authored",
    "dependsOn": [
      "aml2080-scaling"
    ]
  },
  {
    "id": "aml2080-internal",
    "title": "Internal forced convection",
    "scope": "E",
    "reading": "I §§8.1–8.6; H §§5-10–5-11, 6-2",
    "order": 12,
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
    "artifactPlan": "Bulk temperature profile",
    "status": "not-authored",
    "dependsOn": [
      "aml2080-external"
    ]
  },
  {
    "id": "aml2080-natural",
    "title": "Free convection",
    "scope": "D,E",
    "reading": "I §§9.1–9.6, 9.8; H §§7-1–7-11",
    "order": 13,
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
    "artifactPlan": "Buoyancy layer and Ra sensitivity",
    "status": "not-authored",
    "dependsOn": [
      "aml2080-internal"
    ]
  },
  {
    "id": "aml2080-lmtd",
    "title": "Heat exchanger types and LMTD",
    "scope": "F",
    "reading": "I §§11.1–11.3; H §§10-1–10-5",
    "order": 14,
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
    "artifactPlan": "Temperature profiles",
    "status": "not-authored",
    "dependsOn": [
      "aml2080-natural"
    ]
  },
  {
    "id": "aml2080-ntu",
    "title": "Effectiveness–NTU method",
    "scope": "F",
    "reading": "I §§11.4–11.5; H §10-6",
    "order": 15,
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
    "artifactPlan": "Effectiveness vs NTU",
    "status": "not-authored",
    "dependsOn": [
      "aml2080-lmtd"
    ]
  },
  {
    "id": "aml2080-radiation",
    "title": "Radiation properties and laws",
    "scope": "G",
    "reading": "I §§12.1–12.8; H §§8-1–8-3",
    "order": 16,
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
    "artifactPlan": "Blackbody spectrum and flux",
    "status": "not-authored",
    "dependsOn": [
      "aml2080-ntu"
    ]
  },
  {
    "id": "aml2080-view-factors",
    "title": "View factors and enclosure geometry",
    "scope": "G",
    "reading": "I §§13.1–13.2; H §§8-4–8-5",
    "order": 17,
    "topics": [
      {
        "id": "aml2080-view-factors-t1",
        "title": "View-factor integral; reciprocity; summation"
      },
      {
        "id": "aml2080-view-factors-t2",
        "title": "Blackbody enclosure exchange"
      }
    ],
    "artifactPlan": "Geometric view factor",
    "status": "not-authored",
    "dependsOn": [
      "aml2080-radiation"
    ]
  },
  {
    "id": "aml2080-rad-networks",
    "title": "Diffuse-gray radiation networks",
    "scope": "G",
    "reading": "I §§13.3–13.5; H §§8-6–8-8",
    "order": 18,
    "topics": [
      {
        "id": "aml2080-rad-networks-t1",
        "title": "Radiosity/irradiation; surface/space resistance"
      },
      {
        "id": "aml2080-rad-networks-t2",
        "title": "Two- and three-surface enclosure; reradiating surfaces; conservation"
      }
    ],
    "artifactPlan": "Three-surface network solver",
    "status": "not-authored",
    "dependsOn": [
      "aml2080-view-factors"
    ]
  },
  {
    "id": "aml2080-gas-radiation",
    "title": "Gas radiation and participating media",
    "scope": "G",
    "reading": "H §§8-9–8-10; I §§13.6.1–13.6.2",
    "order": 19,
    "topics": [
      {
        "id": "aml2080-gas-radiation-t1",
        "title": "Absorption, emission and optical thickness"
      },
      {
        "id": "aml2080-gas-radiation-t2",
        "title": "Gas emissivity and path length; gas/surface exchange; limits"
      }
    ],
    "artifactPlan": "Beer–Lambert transmission",
    "status": "not-authored",
    "dependsOn": [
      "aml2080-rad-networks"
    ]
  }
];
