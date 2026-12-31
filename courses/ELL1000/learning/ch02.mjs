// Original course content; structured shared-renderer module.
export default {
  "id": "ell1000-dc",
  "title": "DC network analysis",
  "source": "Hughes 10th ed., §§3.1–3.4, 4.1–4.11. Original exposition and examples; graph theory and controlled-source treatment are supporting depth.",
  "status": "authored-draft-review-pending",
  "objectives": [
    "Identify network topology and apply conservation laws with consistent signs.",
    "Solve DC resistor networks using nodal, mesh, superposition and equivalent-port methods.",
    "Derive and assess voltage loading, star–delta transformations and maximum power."
  ],
  "sections": [
    [
      0,
      "Topology, series and parallel"
    ],
    [
      13,
      "Kirchhoff laws and independent equations"
    ],
    [
      22,
      "Nodal and mesh methods"
    ],
    [
      39,
      "Superposition"
    ],
    [
      44,
      "Thévenin, Norton and port models"
    ],
    [
      52,
      "Star–delta and maximum power"
    ]
  ],
  "topics": [
    {
      "id": "ell1000-dc-t1",
      "title": "Topology, series and parallel",
      "blockStart": 0
    },
    {
      "id": "ell1000-dc-t2",
      "title": "Kirchhoff laws and independent equations",
      "blockStart": 13
    },
    {
      "id": "ell1000-dc-t3",
      "title": "Nodal and mesh methods",
      "blockStart": 22
    },
    {
      "id": "ell1000-dc-t4",
      "title": "Superposition",
      "blockStart": 39
    },
    {
      "id": "ell1000-dc-t5",
      "title": "Thévenin, Norton and port models",
      "blockStart": 44
    },
    {
      "id": "ell1000-dc-t6",
      "title": "Star–delta and maximum power",
      "blockStart": 52
    }
  ],
  "blocks": [
    {
      "kind": "text",
      "type": "Section",
      "value": "Topology, series and parallel"
    },
    {
      "kind": "text",
      "type": "Motivation",
      "value": "A circuit diagram represents connectivity, not physical placement. Instead of tracking each charge carrier, we solve for voltages and currents constrained by connectivity and element laws. Prerequisites: Ohm’s law, signed power, linear equations. Examples and tools here are ideal virtual models, not procedures involving energized equipment."
    },
    {
      "kind": "text",
      "type": "Definitions",
      "value": "A node is a collection of terminals joined by ideal wire. A branch joins two nodes and carries one oriented current. A path follows connected branches; a loop closes on itself; a mesh encloses no other loop in a planar drawing. A reference node defines zero potential. Crossing conductors are not automatically connected. Label the nodes before reducing a network."
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/dc-topology.svg"
    },
    {
      "kind": "text",
      "type": "Derivation",
      "value": "Two resistors are in series only if the shared node permits no third current path. Their common current I yields a sum of voltage drops I R₁+I R₂, hence a terminal equivalent resistance R₁+R₂. By induction the result holds for any series chain. The drop across an individual member is proportional to its resistance."
    },
    {
      "kind": "math",
      "value": "R_s=\\sum_kR_k,\\qquad v_k=v_s\\frac{R_k}{R_s}"
    },
    {
      "kind": "text",
      "type": "Derivation",
      "value": "Parallel elements connect to the same two nodes. Their voltages are identical under consistent polarity; the total current sums the branch currents: I=V/R₁+V/R₂. Conductance G=1/R is measured in siemens. The equivalent is smaller than either positive finite constituent because an extra conducting path increases current at a fixed voltage."
    },
    {
      "kind": "math",
      "value": "G_p=\\sum_kG_k,\\qquad R_p=\\left(\\sum_kR_k^{-1}\\right)^{-1},\\quad i_k=i_pG_k/G_p"
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "A 6 V ideal source supplies 1 kΩ in series with a parallel pair of 2 kΩ and 3 kΩ. The parallel resistance is 6/5=1.2 kΩ, total 2.2 kΩ. Current=6/2.2=2.727 mA. Parallel voltage=3.273 V and branch currents 1.636 and 1.091 mA. Their sum returns 2.727 mA. This is a first independent check."
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/dc-divider.svg"
    },
    {
      "kind": "text",
      "type": "Loading intuition",
      "value": "A voltage divider with source V_s and series resistors R₁,R₂ gives unloaded output V_sR₂/(R₁+R₂). A finite measurement load R_L across R₂ is not an independent series arm: it changes the lower resistance to R_b=R₂∥R_L. For finite positive resistors R_b<R₂, so output decreases. A sensor or input impedance can therefore change the very signal it observes. In the limit R_L→∞ recover the unloaded result; R_L→0 gives zero output in the ideal model."
    },
    {
      "kind": "math",
      "value": "R_b=\\frac{R_2R_L}{R_2+R_L},\\qquad v_o=V_s\\frac{R_b}{R_1+R_b}"
    },
    {
      "kind": "text",
      "type": "Interactive model",
      "value": "The shared graph explorer plots output voltage against load R_L in kΩ, with a slider for R₁ in kΩ. V_s=5 V and R₂=2 kΩ. Increasing R_L tends toward the unloaded voltage; increasing R₁ decreases the response. The zero-load point denotes a mathematical short-port limit only. Assumptions: ideal source, positive resistive components, DC."
    },
    {
      "kind": "text",
      "type": "Section",
      "value": "Kirchhoff laws and independent equations"
    },
    {
      "kind": "text",
      "type": "KCL from charge conservation",
      "value": "Enclose a node in a control volume. Define outward currents positive, so charge conservation gives dQ_node/dt=−Σi_out. An ideal lumped node stores negligible charge; significant storage is represented explicitly by a capacitor or distributed model. The algebraic sum of outward currents therefore vanishes. A current entering the node is negative under this convention."
    },
    {
      "kind": "math",
      "value": "\\sum_{b\\;\\mathrm{out}}i_b=0"
    },
    {
      "kind": "text",
      "type": "KVL from node differences",
      "value": "Write v_ab=V_a−V_b. Going around a closed loop a→b→c→a yields (V_a−V_b)+(V_b−V_c)+(V_c−V_a)=0. Potential changes telescope; use a consistent traversal sign. A physical loop subject to time-varying magnetic flux need not have zero electric-field circulation; induced EMF must be represented appropriately in its lumped element relations."
    },
    {
      "kind": "math",
      "value": "\\sum_{\\mathrm{loop}}\\Delta V=0"
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/dc-kirchhoff.svg"
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "A node receives 2 mA, sends 5 mA, and has a third current i defined outward. KCL: −2+5+i=0; i=−3 mA, so it actually enters. In a model loop with a 6 V source and series 1 and 2 kΩ resistances, choose current along the source rise: KVL gives 6−i(1+2)=0 with i in mA, hence 2 mA. Reversing traversal negates the entire equation."
    },
    {
      "kind": "text",
      "type": "Independent equations — supporting depth",
      "value": "For a connected graph of N nodes and B branches, adding all node KCL equations gives zero identically because each current enters and leaves once. One can select N−1 independent node equations: take a spanning tree, whose leaf-node equations cannot be reproduced by combinations of remaining tree-node equations except the global sum. Each of the B−N+1 non-tree branches closes a fundamental loop with the tree. These loops are independent because each contains its own non-tree branch, and every loop is a combination of them. Thus B independent topology constraints are available for 2B branch variables; the remaining B equations are element laws. A count alone does not guarantee a solution if ideal sources contradict each other."
    },
    {
      "kind": "math",
      "value": "n_{\\rm KCL}=N-1,\\qquad n_{\\rm KVL}=B-N+1"
    },
    {
      "kind": "text",
      "type": "Section",
      "value": "Nodal and mesh methods"
    },
    {
      "kind": "text",
      "type": "Method selection",
      "value": "Nodal analysis uses unknown node potentials with a reference fixed at zero; it is particularly efficient for current sources and parallel branches. Mesh analysis uses circulating currents in planar loops and is useful with voltage sources. These are two coordinate descriptions of the same constraints."
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/dc-two-node.svg"
    },
    {
      "kind": "text",
      "type": "Nodal derivation",
      "value": "Let I_k be net independent current injected into node k. Every outward resistor current toward j is G_kj(v_k−v_j). KCL sets their sum to I_k. Collect unknowns: diagonal matrix entries sum conductances incident on the node; off-diagonal entries are negative conductances between unknown nodes. Neighbors with prescribed potentials contribute to the right-hand side."
    },
    {
      "kind": "math",
      "value": "\\left(\\sum_jG_{kj}\\right)v_k-\\sum_{j\\ \\rm unknown}G_{kj}v_j=I_k+\\sum_{j\\ \\rm known}G_{kj}v_j"
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "Nodes a,b have resistors to reference of 2 and 4 kΩ, and 2 kΩ between them. Independent injections are +3 mA at a and −1 mA at b. With conductance in mS, write:"
    },
    {
      "kind": "math",
      "value": "\\begin{bmatrix}1&-0.5\\\\-0.5&0.75\\end{bmatrix}\\begin{bmatrix}v_a\\\\v_b\\end{bmatrix}=\\begin{bmatrix}3\\\\-1\\end{bmatrix}"
    },
    {
      "kind": "text",
      "type": "Solution and checks",
      "value": "First v_a=3+0.5v_b; substitute into the second to get −1.5+0.5v_b=−1. Thus v_b=1 V, v_a=3.5 V. Current a→reference=1.75 mA, a→b=1.25 mA, b→reference=0.25 mA. KCL gives 3 mA at a and −1 mA at b. Powers: 6.125+3.125+0.25=9.5 mW; source delivery=3×3.5−1×1=9.5 mW."
    },
    {
      "kind": "text",
      "type": "Uniqueness — supporting proof",
      "value": "For a graph with positive resistances and a resistive path from every unknown node to a fixed node, the quadratic form of the grounded conductance matrix is a sum of nonnegative squared voltage differences. If it is zero, all differences along paths to the fixed nodes must vanish. Since perturbations at fixed nodes are zero, every unknown perturbation is zero. Thus G is positive definite and invertible. A floating resistive subnetwork may instead have an arbitrary common voltage and a singular matrix."
    },
    {
      "kind": "math",
      "value": "x^TGx=\\sum_{\\{i,j\\}\\ \\rm unknown}G_{ij}(x_i-x_j)^2+\\sum_{i,0\\ \\rm fixed}G_{i0}x_i^2>0\\quad(x\\ne0)"
    },
    {
      "kind": "text",
      "type": "Supernode",
      "value": "An ideal voltage source between two unknown nodes does not specify its current via Ohm’s law. Enclose both nodes as one supernode and write KCL for external branches; add the fixed voltage-difference equation. Example: 2 kΩ from a to reference, 3 kΩ from b to reference, v_a−v_b=2 V, and 1 mA net injection into the pair. KCL gives v_a/2+v_b/3=1. Substitute v_a=v_b+2 to get (1/2+1/3)v_b=0, hence v_b=0, v_a=2 V."
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/dc-mesh.svg"
    },
    {
      "kind": "text",
      "type": "Mesh derivation",
      "value": "Assign clockwise currents I₁,I₂ to the two meshes. Their directions through the shared resistor oppose, hence the branch current in mesh-1 direction is I₁−I₂. With left-only R₁, right-only R₂, shared R_s and net source rises E₁,E₂, KVL gives:"
    },
    {
      "kind": "math",
      "value": "\\begin{bmatrix}R_1+R_s&-R_s\\\\-R_s&R_2+R_s\\end{bmatrix}\\begin{bmatrix}I_1\\\\I_2\\end{bmatrix}=\\begin{bmatrix}E_1\\\\E_2\\end{bmatrix}"
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "R₁=1 kΩ, R₂=2 kΩ, R_s=1 kΩ, E₁=5 V, E₂=0. Then 2I₁−I₂=5 and −I₁+3I₂=0, giving I₁=3 mA, I₂=1 mA. Shared current is 2 mA; total resistor power=9+2+4=15 mW, matching 5×3 mW."
    },
    {
      "kind": "text",
      "type": "Supermesh",
      "value": "With an ideal current source in a shared branch, exclude that unknown voltage from the outer-loop KVL equation and include its imposed mesh-current difference. For the previous exclusive resistances, let the shared branch impose I₁−I₂=2 mA and outer net rise=5 V. Then I₁+2I₂=5 together with the current constraint gives I₁=3 mA and I₂=1 mA. The current-source terminal voltage is generally not zero; find it through a separate loop equation."
    },
    {
      "kind": "text",
      "type": "Computational connection",
      "value": "A local grounded nodal solver in models.mjs accepts positive resistances, known node voltages and independent current injections. It constructs G and the right-hand side, solves with pivoted elimination, then returns voltages and residuals. It rejects floating and invalid networks; ideal voltage sources between unknowns require an extended formulation. UI integration beyond the shared graph explorer remains pending."
    },
    {
      "kind": "text",
      "type": "Section",
      "value": "Superposition"
    },
    {
      "kind": "text",
      "type": "Linearity proof",
      "value": "For a fixed invertible linear equation system Mx=b, if b=b₁+b₂ the solution M⁻¹b=M⁻¹b₁+M⁻¹b₂. Hence responses add with sign. Dependent sources must remain in M; independent sources contribute to b. Suppressing an independent ideal voltage source means imposing zero voltage in the symbolic model; suppressing an independent ideal current source means imposing zero current. These are mathematical operations, never actions on energized equipment."
    },
    {
      "kind": "math",
      "value": "x(\\alpha b_1+\\beta b_2)=\\alpha x(b_1)+\\beta x(b_2)"
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "A node connects to known +6 V through 3 kΩ, reference through 6 kΩ and +1 mA injected current. Source-voltage excitation alone: (v−6)/3+v/6=0, so v=4 V. Current excitation alone: v/3+v/6=1, so v=2 V. Combined v=6 V. Direct KCL confirms (6−6)/3+6/6=1. The 3 kΩ branch current is zero because individual contributions cancel."
    },
    {
      "kind": "text",
      "type": "Power is not linear",
      "value": "Separate powers in 6 kΩ are 16/6 and 4/6 mW. Combined power is 36/6=6 mW, not 20/6 mW; the cross term 2v₁v₂/R is missing from the sum. First superpose voltage or current; then calculate power."
    },
    {
      "kind": "text",
      "type": "Section",
      "value": "Thévenin, Norton and port models"
    },
    {
      "kind": "text",
      "type": "Port intuition",
      "value": "Only voltage v and outward delivered current i are visible from a two-terminal network. A linear network with fixed internal independent sources has an affine port relation, provided it admits a finite voltage-versus-current representation. Its equivalent reproduces terminal behavior, but not internal current, dissipation or the behavior of a third terminal."
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/dc-equivalents.svg"
    },
    {
      "kind": "text",
      "type": "Proof",
      "value": "Treat delivered port current as an additional excitation. At i=0 the response is V_oc. When independent internal sources are set to zero, the slope relating voltage to entering current is R_th. Since delivered current is opposite to entering current, superposition gives v=V_oc−R_th i. Solving for i gives the Norton current form. For finite nonzero R_th, evaluate the mathematical zero-voltage port limit i=I_sc; then I_sc=V_oc/R_th."
    },
    {
      "kind": "math",
      "value": "v=V_{\\rm th}-R_{\\rm th}i,\\qquad i=I_N-v/R_N,\\qquad I_N=V_{\\rm th}/R_{\\rm th},\\quad R_N=R_{\\rm th}"
    },
    {
      "kind": "text",
      "type": "Calculation methods",
      "value": "Compute open-port voltage with load removed in the model. Determine resistance with independent sources suppressed, or use the terminal slope from a symbolic test excitation with dependent sources retained. V_oc/I_sc is only useful when defined. With dependent sources, both values might vanish; active circuits may have negative incremental resistance. Ideal voltage/current-source limits need special handling."
    },
    {
      "kind": "text",
      "type": "Worked example",
      "value": "A 9 V source drives 3 kΩ series with 6 kΩ; port is across the 6 kΩ. Open voltage=6 V. Suppress ideal independent voltage constraint: the arms are in parallel, giving R_th=2 kΩ. I_N=3 mA. Virtual R_L=4 kΩ produces i=1 mA and v=4 V. Direct reduction R₂∥R_L=2.4 kΩ gives 9×2.4/5.4=4 V. Both approaches agree."
    },
    {
      "kind": "text",
      "type": "Controlled-source case",
      "value": "A port contains a 2 kΩ resistor in parallel with a controlled branch drawing 0.5 mS × v. For a symbolic test voltage v, entering current=(0.5+0.5)mS × v, so R_th=1 kΩ. Both unloaded voltage and zero-voltage current without independent sources vanish. Discarding the controlled branch would incorrectly give 2 kΩ."
    },
    {
      "kind": "text",
      "type": "Section",
      "value": "Star–delta and maximum power"
    },
    {
      "kind": "text",
      "type": "Three-terminal equivalence",
      "value": "A bridge may have no directly reducible pair. A star has arms R_a,R_b,R_c joining terminals to an internal node, and a delta has arms R_ab,R_bc,R_ca across the three pairs. Transform one into the other while preserving the external linear three-terminal behavior."
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/dc-star-delta.svg"
    },
    {
      "kind": "text",
      "type": "Derivation",
      "value": "With terminal c externally open, star resistance seen a–b is R_a+R_b, while delta gives R_ab∥(R_ca+R_bc). Let S be the sum of delta sides. Equate all three open-pair resistances, then add equations ab and ca and subtract bc to isolate 2R_a; simplify to obtain the following expressions. The three pair measurements determine the symmetric three-terminal response up to a reference."
    },
    {
      "kind": "math",
      "value": "S=R_{ab}+R_{bc}+R_{ca},\\quad R_a=\\frac{R_{ab}R_{ca}}{S},\\quad R_b=\\frac{R_{ab}R_{bc}}{S},\\quad R_c=\\frac{R_{bc}R_{ca}}{S}"
    },
    {
      "kind": "text",
      "type": "Inverse",
      "value": "Define Q=R_aR_b+R_bR_c+R_cR_a. Substituting the star formulas yields Q=R_ab R_bc R_ca/S. Dividing by R_c recovers R_ab, and cyclic permutations recover the others. Equal delta arms R become equal star arms R/3."
    },
    {
      "kind": "math",
      "value": "R_{ab}=Q/R_c,\\quad R_{bc}=Q/R_a,\\quad R_{ca}=Q/R_b"
    },
    {
      "kind": "text",
      "type": "Example",
      "value": "Delta 3,6,9 kΩ for ab,bc,ca has S=18 kΩ. Star a=1.5,b=1,c=3 kΩ. Pair ab: 2.5 kΩ equals 3∥15; bc: 4 kΩ equals 6∥12; ca:4.5 kΩ equals 9∥9."
    },
    {
      "kind": "text",
      "type": "Maximum power derivation",
      "value": "Fix a linear Thévenin port with positive R_th and nonzero V_th. For a positive resistive load R_L, current is V_th/(R_th+R_L). The resulting load power tends to zero both at R_L→0 and R_L→∞. Differentiate with respect to load resistance, holding source equivalent fixed."
    },
    {
      "kind": "math",
      "value": "P_L=\\frac{V_{th}^2R_L}{(R_{th}+R_L)^2},\\qquad \\frac{dP_L}{dR_L}=\\frac{V_{th}^2(R_{th}-R_L)}{(R_{th}+R_L)^3}"
    },
    {
      "kind": "text",
      "type": "Global optimum",
      "value": "Derivative is positive below R_th and negative above R_th. Thus the unique maximum is R_L=R_th. An independent proof uses (R_th+R_L)²≥4R_th R_L from the square of their difference. Equality occurs only at matching. The following normalized function reveals a symmetry between load ratios x and 1/x."
    },
    {
      "kind": "math",
      "value": "P_{\\max}=\\frac{V_{th}^2}{4R_{th}},\\quad \\frac{P_L}{P_{\\max}}=\\frac{4x}{(1+x)^2},\\quad x=R_L/R_{th}"
    },
    {
      "kind": "diagram",
      "value": "courses/ELL1000/assets/dc-power-match.svg"
    },
    {
      "kind": "text",
      "type": "Efficiency is different",
      "value": "For a literal series source model, efficiency relative to ideal internal source output is R_L/(R_L+R_th), which is 50% at matching. At larger loads efficiency is higher but delivered power eventually decreases. A general port equivalent preserves terminal response only, so its internal loss is not necessarily the real network loss."
    },
    {
      "kind": "text",
      "type": "Example",
      "value": "6 V and R_th=2 kΩ yield 4.5 mW maximum. At R_L=8 kΩ, i=0.6 mA, P_L=2.88 mW and equivalent series efficiency=80%. In a real network source and component constraints also matter; this mathematical exercise is not hardware-loading guidance."
    },
    {
      "kind": "text",
      "type": "Revision",
      "value": "Label nodes and references. Reduce genuine series/parallel branches only. Write conservation equations and check independent residuals. Combine signed responses before calculating power. Determine port slope with controlled relations retained. Distinguish maximum power from efficiency and check V²/kΩ=mW."
    }
  ],
  "formulas": [
    {
      "id": "ell1000-dc-series",
      "name": "Series resistance",
      "tex": "R_s=\\sum R_k",
      "variables": "R_k: individual resistance",
      "units": "Ω",
      "conditions": "Same branch current; no side connection",
      "example": "2+3 kΩ=5 kΩ",
      "significance": "Terminal law",
      "limitations": "Same branch current; no side connection",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t1"
    },
    {
      "id": "ell1000-dc-parallel",
      "name": "Parallel resistance",
      "tex": "R_p=(\\sum R_k^{-1})^{-1}",
      "variables": "R_k: parallel branches",
      "units": "Ω",
      "conditions": "Same two nodes; finite positive resistors",
      "example": "2∥3 kΩ=1.2 kΩ",
      "significance": "Conductances add",
      "limitations": "Same two nodes; finite positive resistors",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t1"
    },
    {
      "id": "ell1000-dc-voltage-divider",
      "name": "Voltage divider",
      "tex": "v_k=v_sR_k/\\sum R_j",
      "variables": "v_s: total voltage; R_k: series resistor",
      "units": "V, Ω",
      "conditions": "Unloaded series path",
      "example": "6 V × 2/3=4 V",
      "significance": "Voltage allocated by R",
      "limitations": "Unloaded series path",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t1"
    },
    {
      "id": "ell1000-dc-current-divider",
      "name": "Current divider",
      "tex": "i_k=i_pG_k/\\sum G_j",
      "variables": "i_p: total current; G_k: conductance",
      "units": "A, S",
      "conditions": "Parallel branches",
      "example": "3 mA into 1∥2 kΩ →2 mA in 1 kΩ",
      "significance": "Current allocated by G",
      "limitations": "Parallel branches",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t1"
    },
    {
      "id": "ell1000-dc-loading",
      "name": "Loaded divider",
      "tex": "v_o=V_s\\frac{R_2\\parallel R_L}{R_1+(R_2\\parallel R_L)}",
      "variables": "R₁,R₂ divider; \\(R_{L}\\) load; V_s source",
      "units": "V, Ω",
      "conditions": "Ideal source and resistive load",
      "example": "5 V; all resistors 2 kΩ →5/3 V",
      "significance": "Loading error",
      "limitations": "Ideal source and resistive load",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t1"
    },
    {
      "id": "ell1000-dc-kcl",
      "name": "Kirchhoff current law",
      "tex": "\\sum i_{\\rm out}=0",
      "variables": "i_out: outward signed current",
      "units": "A",
      "conditions": "Ideal lumped node; storage modeled",
      "example": "−2+5−3=0 mA",
      "significance": "Charge continuity",
      "limitations": "Ideal lumped node; storage modeled",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t2"
    },
    {
      "id": "ell1000-dc-kvl",
      "name": "Kirchhoff voltage law",
      "tex": "\\sum_{\\rm loop}\\Delta V=0",
      "variables": "ΔV: signed potential change",
      "units": "V",
      "conditions": "Lumped model with induced EMFs represented",
      "example": "6−2−4=0",
      "significance": "Potential consistency",
      "limitations": "Lumped model with induced EMFs represented",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t2"
    },
    {
      "id": "ell1000-dc-count",
      "name": "Topology equation count",
      "tex": "N-1,\\quad B-N+1",
      "variables": "N nodes; B branches",
      "units": "dimensionless",
      "conditions": "Connected network",
      "example": "N=4, B=6 →3 each",
      "significance": "Select independent equations",
      "limitations": "Connected network",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t2"
    },
    {
      "id": "ell1000-dc-node",
      "name": "Nodal equation",
      "tex": "\\sum_j(v_k-v_j)/R_{kj}=I_k",
      "variables": "I_k: net injected current",
      "units": "V, Ω, A",
      "conditions": "Resistor branches; known source nodes",
      "example": "(v−5)/2+v/3=0 →3 V",
      "significance": "KCL in potential coordinates",
      "limitations": "Resistor branches; known source nodes",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t3"
    },
    {
      "id": "ell1000-dc-mesh",
      "name": "Two-mesh matrix equations",
      "tex": "(R_1+R_s)I_1-R_sI_2=E_1,\\quad(R_2+R_s)I_2-R_sI_1=E_2",
      "variables": "R₁,R₂ exclusive; R_s shared; E net rises",
      "units": "Ω, A, V",
      "conditions": "Planar graph, clockwise references",
      "example": "1,2,1 kΩ and 5,0 V →3,1 mA",
      "significance": "KVL in loop coordinates",
      "limitations": "Planar graph, clockwise references",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t3"
    },
    {
      "id": "ell1000-dc-superposition",
      "name": "Superposition",
      "tex": "x=\\sum_kx_k",
      "variables": "x: signed voltage/current; x_k: response to source k",
      "units": "V or A",
      "conditions": "Linear fixed network; dependent sources retained",
      "example": "4+2=6 V",
      "significance": "Split independent excitations",
      "limitations": "Linear fixed network; dependent sources retained",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t4"
    },
    {
      "id": "ell1000-dc-thevenin",
      "name": "Thévenin relation",
      "tex": "v=V_{oc}-R_{th}i",
      "variables": "i: delivered current; V_oc: unloaded voltage",
      "units": "V, Ω, A",
      "conditions": "Linear two-terminal network with finite slope",
      "example": "6−2×1=4 V (kΩ,mA)",
      "significance": "Affine port",
      "limitations": "Linear two-terminal network with finite slope",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t5"
    },
    {
      "id": "ell1000-dc-norton",
      "name": "Norton conversion",
      "tex": "I_N=V_{th}/R_{th},\\quad R_N=R_{th}",
      "variables": "\\(I_{N}\\): source current; \\(R_{th}\\): slope resistance",
      "units": "A, Ω",
      "conditions": "Finite nonzero \\(R_{th}\\)",
      "example": "6 V/2 kΩ=3 mA",
      "significance": "Equivalent parallel form",
      "limitations": "Finite nonzero \\(R_{th}\\)",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t5"
    },
    {
      "id": "ell1000-dc-test",
      "name": "Test-source resistance",
      "tex": "R_{th}=v_{test}/i_{test}",
      "variables": "i_test: current entering positive terminal",
      "units": "Ω",
      "conditions": "Independent excitations zero; dependent relations retained",
      "example": "1 V/1 mA=1 kΩ",
      "significance": "Port slope",
      "limitations": "Independent excitations zero; dependent relations retained",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t5"
    },
    {
      "id": "ell1000-dc-delta-star",
      "name": "Delta to star",
      "tex": "R_a=R_{ab}R_{ca}/S,\\quad R_b=R_{ab}R_{bc}/S,\\quad R_c=R_{bc}R_{ca}/S",
      "variables": "S: sum of delta arms",
      "units": "Ω",
      "conditions": "Finite positive resistances",
      "example": "Equal 3 Ω delta →1 Ω star",
      "significance": "Three-terminal equivalence",
      "limitations": "Finite positive resistances",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t6"
    },
    {
      "id": "ell1000-dc-star-delta",
      "name": "Star to delta",
      "tex": "R_{ab}=Q/R_c,\\quad R_{bc}=Q/R_a,\\quad R_{ca}=Q/R_b",
      "variables": "Q=sum of pairwise products of star arms",
      "units": "Ω",
      "conditions": "Finite positive arms",
      "example": "Equal 1 Ω star →3 Ω delta",
      "significance": "Inverse",
      "limitations": "Finite positive arms",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t6"
    },
    {
      "id": "ell1000-dc-max-power",
      "name": "Maximum resistive load power",
      "tex": "R_L=R_{th},\\quad P_{\\max}=V_{th}^2/(4R_{th})",
      "variables": "\\(R_{th}\\)>0 fixed; \\(V_{th}\\) nonzero",
      "units": "Ω, W, V",
      "conditions": "Linear DC port; unconstrained positive load",
      "example": "6 V, 2 kΩ →4.5 mW",
      "significance": "Optimization",
      "limitations": "Linear DC port; unconstrained positive load",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t6"
    },
    {
      "id": "ell1000-dc-efficiency",
      "name": "Equivalent series efficiency",
      "tex": "\\eta=R_L/(R_L+R_{th})",
      "variables": "\\(R_{L}\\) load; \\(R_{th}\\) actual series loss",
      "units": "dimensionless",
      "conditions": "Literal series model, nonzero current",
      "example": "8/(8+2)=0.8",
      "significance": "Power/efficiency distinction",
      "limitations": "Literal series model, nonzero current",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t6"
    }
  ],
  "practice": [
    {
      "id": "ell1000-dc-q-load",
      "type": "Numerical",
      "difficulty": "Intermediate",
      "marks": 5,
      "question": "A 5 V divider has R₁=1 kΩ, R₂=4 kΩ and a 4 kΩ load. Find unloaded and loaded voltages and percentage decrease.",
      "hint": "Reduce R₂ with the load first.",
      "answer": "Unloaded=4 V. Loaded lower arm=2 kΩ; output=10/3 V. Decrease=(4−10/3)/4=16.67%.",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t1",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-dc-q-connectivity",
      "type": "Conceptual",
      "difficulty": "Foundational",
      "marks": 3,
      "question": "Two resistors share a node also connected to a current source. Must they be in series?",
      "hint": "Use KCL at that node.",
      "answer": "No. A third branch can contribute current; equality is not enforced by topology.",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t1",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-dc-q-graph",
      "type": "Proof",
      "difficulty": "Advanced",
      "marks": 6,
      "question": "Show that one KCL equation is redundant; find equation counts for 5 nodes and 8 branches.",
      "hint": "Sum oriented node equations.",
      "answer": "Every branch occurs with opposite signs at its two nodes. Their sum vanishes identically. A spanning tree proves N−1 independent equations; there are 4 independent KCL and 4 fundamental KVL equations.",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t2",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-dc-q-opposing",
      "type": "Numerical",
      "difficulty": "Foundational",
      "marks": 3,
      "question": "Opposing 9 and 3 V sources are in a loop containing 2 and 1 kΩ. Find signed current oriented with the 9 V source.",
      "hint": "Net rise is 9−3.",
      "answer": "i=6/3=2 mA; drops 4 and 2 V.",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t2",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-dc-q-node",
      "type": "Numerical",
      "difficulty": "Intermediate",
      "marks": 6,
      "question": "Node x connects to +6 V through 2 kΩ, reference through 3 kΩ, with 1 mA injected. Find voltage and branch currents.",
      "hint": "Outward resistor sum equals injection.",
      "answer": "(x−6)/2+x/3=1; x=4.8 V. From +6 V toward x:0.6 mA; x→reference:1.6 mA; 0.6+1=1.6.",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t3",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-dc-q-supernode",
      "type": "Numerical",
      "difficulty": "Advanced",
      "marks": 7,
      "question": "Nodes a,b to reference through 1 and 2 kΩ, v_a−v_b=3 V, 6 mA injection at a. Find potentials and source current a→b.",
      "hint": "Use supernode KCL.",
      "answer": "v_a+v_b/2=6; v_a=v_b+3. Thus v_b=2 V, v_a=5 V. At a 6−5=1 mA flows a→b.",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t3",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-dc-q-mesh",
      "type": "Numerical",
      "difficulty": "Intermediate",
      "marks": 6,
      "question": "Exclusive resistances 2 and 3 kΩ, shared 1 kΩ; clockwise source rises 7 and 1 V. Find mesh and shared currents.",
      "hint": "3I₁−I₂=7; −I₁+4I₂=1.",
      "answer": "I₁=29/11 mA, I₂=10/11 mA; shared left direction=19/11 mA.",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t3",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-dc-q-super",
      "type": "Derivation",
      "difficulty": "Intermediate",
      "marks": 5,
      "question": "Two sources individually generate 2 V and −5 V across 1 kΩ. Find combined voltage and power; compare separate powers.",
      "hint": "Add signed voltage before squaring.",
      "answer": "v=−3 V, p=9 mW. Separate powers=4+25=29 mW. Cross term=−20 mW.",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t4",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-dc-q-equivalent",
      "type": "Numerical",
      "difficulty": "Intermediate",
      "marks": 6,
      "question": "An 8 V source with 2 kΩ series arm feeds 6 kΩ shunt. Derive both equivalents across shunt and find voltage with 1.5 kΩ load.",
      "hint": "Open divider then parallel arms.",
      "answer": "V_th=6 V; R_th=1.5 kΩ; I_N=4 mA. R_L=R_th gives v=3 V and i=2 mA.",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t5",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-dc-q-controlled",
      "type": "Conceptual",
      "difficulty": "Advanced",
      "marks": 5,
      "question": "Why may V_oc/I_sc fail for a source-free network containing dependent sources?",
      "hint": "Consider both values.",
      "answer": "They may both vanish, giving 0/0. Keep controlled relations and determine the terminal slope with a symbolic test excitation.",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t5",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-dc-q-delta",
      "type": "Numerical",
      "difficulty": "Intermediate",
      "marks": 5,
      "question": "Star arms a=2,b=3,c=6 kΩ. Find delta and verify pair ab with c open.",
      "hint": "Q=ab+bc+ca.",
      "answer": "Q=36 kΩ². Delta ab=6,bc=18,ca=12 kΩ. ab=6∥30=5 kΩ, matching 2+3.",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t6",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-dc-q-max-power",
      "type": "Proof",
      "difficulty": "Advanced",
      "marks": 7,
      "question": "Derive maximum load power without calculus; find two load ratios giving 75% of maximum.",
      "hint": "Use (1+x)²≥4x, solve 4x/(1+x)²=3/4.",
      "answer": "Bound P/Pmax≤1 at x=1. Rearrange to 3x²−10x+3=0, roots 1/3 and 3.",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t6",
      "provenance": "original; suggested marks"
    },
    {
      "id": "ell1000-dc-q-integrated",
      "type": "Integrated numerical",
      "difficulty": "Advanced",
      "marks": 8,
      "question": "A 10 V source drives 2 kΩ upper and 3 kΩ lower divider. Find maximizing load, output voltage, power and actual original-source efficiency.",
      "hint": "Find port equivalent, then actual input current at matching.",
      "answer": "V_th=6 V, R_th=1.2 kΩ. R_L=1.2 kΩ, v=3 V, P_L=7.5 mW. Source current=(10−3)/2=3.5 mA; input=35 mW, original efficiency=21.43%, not 50%.",
      "chapterId": "ell1000-dc",
      "topicId": "ell1000-dc-t6",
      "provenance": "original; suggested marks"
    }
  ],
  "tutorials": [
    "ell1000-dc-q-load",
    "ell1000-dc-q-graph",
    "ell1000-dc-q-node",
    "ell1000-dc-q-supernode",
    "ell1000-dc-q-mesh",
    "ell1000-dc-q-super",
    "ell1000-dc-q-equivalent",
    "ell1000-dc-q-delta",
    "ell1000-dc-q-max-power",
    "ell1000-dc-q-integrated"
  ],
  "shortNotes": "Series R add; parallel G add. KCL conserves charge, KVL enforces node-potential consistency. Nodal Gv=I; mesh shared drops R(I₁−I₂). Supernode/supermesh constraints. Superpose signed voltages/currents, never power. Thévenin v=V_oc−R_th i; Norton I_N=V_th/R_th. Star–delta preserves three-terminal behavior. Matching R_L=R_th maximizes resistive load power, not efficiency."
};
