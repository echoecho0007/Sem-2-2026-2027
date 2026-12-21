import {lesson as L} from '../book/author.mjs';
const data=[
  {
    "id": "inventory-first",
    "section": 0,
    "title": "Session 1 · Start with an inventory, not a differential equation",
    "body": "\n### What is actually conserved?\n\nImagine watching water flow through a transparent pipe. At a fixed location, the water present now is not necessarily the same water present a second later. Yet the mass in a chosen portion of the pipe can remain constant if exactly as much enters as leaves. Conservation is a statement about the accounting of a quantity, not a statement that the quantity at every point remains unchanged.\n\nChoose a region, called a control volume. Let Q(t) be the total amount of the quantity inside it. Over a short time interval, changes in Q can arise from transport across the boundary or production within the region. In the differential limit,\n\n$$\nQ'(t)=I(t)-O(t)+S(t),\n$$\n\nwhere I and O are inward and outward rates and S is net production. For mass, a chemical reaction may redistribute mass between species but cannot create total mass in the classical mechanics model. A balance for one chemical species, however, can include a production or consumption term.\n\nEvery term must have units of amount per time. If Q is measured in kilograms, multiplying a volume flow rate in cubic meters per second by a concentration in kilograms per cubic meter gives a mass flow rate. Subtracting a concentration directly from a mass flow rate is dimensionally meaningless.\n\n### Lumped models and their hidden assumptions\n\nA tank of fixed volume V is fed and drained at equal volume rate r. The incoming liquid contains concentration \\(c_{\\mathrm{in}}\\). If the tank is perfectly mixed, the outgoing concentration equals \\(M(t)/V\\), where M is the solute inventory. The balance is\n\n$$\nM'=rc_{\\mathrm{in}}-\\frac rV M.\n$$\n\nThe fixed volume follows from equality of inflow and outflow; the expression for outgoing concentration follows from the mixing assumption. Conservation alone does not imply perfect mixing. If concentration varies substantially with position, a spatial field is needed rather than a single inventory variable.\n\nThe equilibrium amount is \\(Vc_{\\mathrm{in}}\\). The difference from equilibrium decays at rate r/V. The time constant V/r has time units and measures how long the tank takes to exchange a substantial fraction of its contents. At one time constant the initial excess has been multiplied by e⁻¹. Doubling the flow rate while retaining volume and inlet concentration leaves the equilibrium unchanged but halves the time constant.\n\n### A worked example\n\nA 60 L tank contains 30 g of solute and is supplied at 3 L/min with concentration 2 g/L. Equal outflow maintains the volume. The mass equation is \\(M'=6-M/20\\). Its equilibrium is 120 g and the initial excess is −90 g. Thus\n\n$$\nM(t)=120-90e^{-t/20}\\ \\mathrm{g}.\n$$\n\nThe initial derivative is 4.5 g/min, exactly the difference between the entering 6 g/min and exiting 1.5 g/min. The long-time concentration is 2 g/L. When will concentration first reach 1.5 g/L? This corresponds to M=90 g, so \\(e^{-t/20}=1/3\\), giving \\(t=20\\ln3\\) minutes.\n\nUse the tank explorer to change the volume, rate, inlet concentration and initial concentration. First predict the equilibrium and initial sign of the rate, then examine the curve. If the rate is zero, there is no exchange and the initial concentration remains unchanged; the usual equilibrium interpretation no longer determines the final state.\n",
    "explorer": "tankBalance",
    "checkpoints": [
      {
        "question": "What extra assumption allows a tank's outgoing concentration to be written as M/V?",
        "choices": [
          "The tank is perfectly mixed.",
          "The mass balance always implies uniform concentration.",
          "The initial concentration is zero."
        ],
        "correct": 0,
        "feedback": [
          "Correct: mixing is a closure assumption.",
          "Conservation alone does not determine the local outlet concentration.",
          "Initial concentration does not establish mixing."
        ]
      }
    ]
  },
  {
    "id": "flux-orientation",
    "section": 4,
    "title": "Session 2 · See flux, gradient and divergence geometrically",
    "body": "\n### Distinguish three quantities\n\nA scalar density u tells us how much is present per unit length or volume. Its gradient tells us how it changes spatially. A vector flux J tells us the rate of transport through a surface of unit area. These are different objects. For example, a density can be positive everywhere while a flux points left in one region and right in another.\n\nIn two dimensions the directional derivative of a differentiable density in a unit direction n is \\(\\nabla u\\cdot n\\). The maximum over directions equals \\(|\\nabla u|\\), attained along the gradient unless the gradient is zero. This follows from the Cauchy–Schwarz inequality. But a diffusive flux typically points opposite the gradient: transport is directed from higher toward lower concentration. The sign appears in the constitutive law, not in the definition of the gradient.\n\nFor a boundary element with outward unit normal n, \\(J\\cdot n\\) is outward transport per area. A negative dot product means inward transport. Tangential flow has zero normal component even if its magnitude is large. At the left end of a one-dimensional interval, n=−1; at the right end, n=+1. Thus the same right-directed flux contributes opposite signs to the inventory balance.\n\n### Divergence measures a local net outward rate\n\nTake a small rectangle centered near (x,y) with side lengths dx and dy. Its outward x-directed flux is approximately\n\n$$\n[J_x(x+dx,y)-J_x(x,y)]\\,dy.\n$$\n\nThe analogous y-directed contribution is \\([J_y(x,y+dy)-J_y(x,y)]dx\\). Divide by the rectangle area and take the small-side limit. The result is \\(\\partial_xJ_x+\\partial_yJ_y=\\nabla\\cdot J\\). The divergence is therefore a scalar local rate per volume in a three-dimensional model, or per area in a two-dimensional area-density model.\n\nConsider \\(J=(ax,by)\\). Its divergence is a+b. On a rectangle centered at the origin with half-width L and half-height H, the total outward flux is \\(4LH(a+b)\\). Derive it by integrating the normal flux on the four faces, or by integrating the constant divergence over the area. If a=1 and b=−1, the horizontal outflow exactly balances vertical inflow. The field is not zero, but the divergence vanishes.\n\n### Use the vector field explorer\n\nThe arrows show the direction of the flux for independently adjustable a and b. The signed fluxes through the four faces are calculated from the same field. Vary a and b while keeping their sum zero; transport patterns change while total outward flux stays zero. A divergence-free field can redistribute a quantity without changing its local density when the balance has no source.\n\nFor a useful proof exercise, let \\(J=(y,-x)\\). Its divergence is zero, and its vectors are tangent to circles centered at the origin because \\(J\\cdot(x,y)=0\\). Therefore no flux crosses any such circular boundary. For a square, individual face fluxes can be positive or negative along portions of each face, but the integrated outward flux still vanishes. The divergence theorem captures the total regardless of the shape of the enclosing surface.\n",
    "explorer": "fluxField",
    "checkpoints": [
      {
        "question": "A nonzero vector field has zero divergence. Which conclusion is justified?",
        "choices": [
          "The field is zero everywhere.",
          "There is no net local source of flux; transport can still occur.",
          "Every boundary face has zero normal flux."
        ],
        "correct": 1,
        "feedback": [
          "A constant nonzero field is a counterexample.",
          "Correct: divergence concerns net outward transport.",
          "Individual inward and outward contributions may cancel."
        ]
      }
    ]
  },
  {
    "id": "localization-proof",
    "section": 8,
    "title": "Session 3 · Derive the local PDE from an arbitrary control volume",
    "body": "\n### Why the integral statement comes first\n\nLet u(x,t) be an amount per unit length, j(x,t) a signed transport rate toward increasing x, and s(x,t) a net source per unit length per time. Fix any interval [a,b] in the spatial domain. Its inventory is the integral of u. Conservation gives\n\n$$\n\\frac d{dt}\\int_a^b u(x,t)\\,dx\n=j(a,t)-j(b,t)+\\int_a^b s(x,t)\\,dx.\n$$\n\nThe left endpoint term is positive because a positive right-directed flux enters there. The right endpoint term is negative because the same direction exits there. This sign convention does not require the actual flux to be positive; negative values automatically reverse the contribution.\n\nAssume the fields are sufficiently regular, so differentiation under the integral and the fundamental theorem of calculus are valid. Then\n\n$$\n\\int_a^b (u_t+j_x-s)\\,dx=0.\n$$\n\nBecause the control volume is arbitrary, the integral vanishes on every subinterval, not just the whole physical domain.\n\n### The localization lemma\n\nSuppose a continuous function h has zero integral on every subinterval of an open interval. If h(x₀)>0 at some point, continuity gives a small interval around that point on which h remains positive. The integral on that interval would be strictly positive, contradicting the assumption. The negative case follows by applying the same argument to −h. Therefore h vanishes everywhere. Applying this lemma gives\n\n$$\nu_t+j_x=s.\n$$\n\nIt is not valid to conclude an integrand is identically zero merely because its integral on one fixed interval is zero. The arbitrariness of the subregion is essential. If the fields are discontinuous, the integral balance can remain meaningful even when a classical pointwise derivative does not exist; weak solutions are an advanced extension.\n\nIn several dimensions, the divergence theorem converts the outward surface flux into the volume integral of divergence. With a fixed control volume, the same localization principle yields \\(u_t+\\nabla\\cdot J=s\\). The sign is the same in every dimension.\n\n### A worked balance with variable cross-section\n\nLet A(x)>0 be the cross-section of a narrow channel, and let c be the amount per volume, uniform across each cross-section. The amount per length is Ac. If j is flux per area, the total flux through a section is Aj. A volumetric source s contributes As per length. For fixed A,\n\n$$\nA(x)c_t+\\partial_x(A(x)j)=A(x)s.\n$$\n\nIf j=−D c_x, with constant diffusivity D, divide by A and expand:\n\n$$\nc_t=Dc_{xx}+D\\frac{A'}A c_x+s.\n$$\n\nThe extra derivative term reflects the variation in cross-sectional area. It is not an additional chemical source. If you wrote \\(c_t=Dc_{xx}+s\\) automatically, you would miss part of the conservation geometry.\n\nFor A=1+x and c=x² at a given instant on x>0 with D=1 and s=0, the rate is \\(2+2x/(1+x)\\). At x=1 it is 3, whereas the naive second derivative is 2. The correct equation may be verified by calculating the total flux at the two endpoints and comparing it with the integrated storage rate.\n",
    "explorer": null,
    "checkpoints": [
      {
        "question": "Why must the integral balance hold on every subinterval to derive a pointwise PDE?",
        "choices": [
          "A single zero integral can contain cancelling positive and negative errors.",
          "The entire interval always has zero length.",
          "Differentiation cannot be performed on an integral."
        ],
        "correct": 0,
        "feedback": [
          "Correct: localization needs arbitrary subregions.",
          "An ordinary control volume has positive size.",
          "Differentiation is valid under the stated regularity assumptions."
        ]
      }
    ]
  },
  {
    "id": "closure-and-scales",
    "section": 14,
    "title": "Session 4 · Close the balance and identify the governing scales",
    "body": "\n### Conservation does not specify a transport mechanism\n\nThe local balance \\(u_t+j_x=s\\) contains both u and j. A model becomes closed when a relation determines j in terms of u or other known quantities. Advection uses \\(j=vu\\), whereas ordinary diffusion uses \\(j=-D u_x\\). Reaction changes the local inventory through s. Each closure is a physical assumption.\n\nFor spatially uniform constant velocity v and no source, the equation becomes \\(u_t+vu_x=0\\). Its solution for initial profile f is \\(u(x,t)=f(x-vt)\\), verified by the chain rule. The profile translates at speed v without changing its shape. If the velocity varies with x, the conservative form instead contains \\((vu)_x=vu_x+v_xu\\). Dropping the velocity-gradient term loses the effect of compression and expansion.\n\nWith positive constant D and no advection, the balance gives \\(u_t=D u_{xx}\\). Unlike advection, diffusion smooths spatial variations. A concentration peak with negative curvature decreases at that instant, while a trough with positive curvature increases. If D varies spatially, retain \\((D u_x)_x\\), not merely \\(D u_{xx}\\).\n\n### Relate material properties to an evolution equation\n\nFor heat conduction in a stationary material, let T denote temperature, ρ mass density, cₚ specific heat, and κ conductivity. The energy stored per volume changes at rate \\(\\rho c_pT_t\\), and the conductive flux is \\(-\\kappa\\nabla T\\). With volumetric generation q,\n\n$$\n\\rho c_p T_t=\\nabla\\cdot(\\kappa\\nabla T)+q.\n$$\n\nFor constant properties, thermal diffusivity is \\(\\alpha=\\kappa/(\\rho c_p)\\). Its units are length squared per time. Conductivity alone does not determine how rapidly temperature changes because storage capacity matters too.\n\nSuppose a characteristic length is L. Diffusion over that length has a time scale \\(L^2/D\\), whereas transport at speed v has scale \\(L/|v|\\). Their ratio \\( |v|L/D\\) is a dimensionless measure of relative advection and diffusion (the Péclet number, supplementary). Large values indicate fast advection relative to diffusion on that chosen scale; small values indicate the opposite. This is a scaling interpretation, not a universal numerical threshold for a particular device.\n\n### Translate a physical balance into mathematics independently\n\nA thin string with small transverse slopes provides a momentum balance rather than a scalar mass balance. The vertical tension at an endpoint is approximately \\(T_0u_x\\), while acceleration is \\(u_{tt}\\). For uniform tension and mass per unit length μ, Newton's law gives \\(\\mu u_{tt}=T_0u_{xx}\\), so the wave speed is \\(\\sqrt{T_0/\\mu}\\). The second time derivative appears because the balanced quantity is momentum, not displacement inventory.\n\nA heat model instead relates the change of thermal energy to net flux and therefore contains a first time derivative. Both equations use a second spatial derivative, but their time evolution differs fundamentally. Chapter 9 will demonstrate that distinction using exact solutions.\n\nBefore solving any model, write the inventory, identify its units, identify the signed boundary flux, state the source, specify the closure, and only then simplify. A familiar PDE is the endpoint of this reasoning, not its starting assumption.\n",
    "explorer": null,
    "checkpoints": [
      {
        "question": "If diffusivity D(x) varies with position, which expression follows from the diffusive flux −D(x)uₓ?",
        "choices": [
          "D uₓₓ only.",
          "(D uₓ)ₓ.",
          "Dₓ alone."
        ],
        "correct": 1,
        "feedback": [
          "This omits the derivative of D.",
          "Correct: take the divergence of the entire flux.",
          "The concentration gradient must also appear."
        ]
      }
    ]
  }
];
export const sessions=data.map(s=>({...L('tutor-'+s.id,s.section,'Concept',s.title,s.body,'Guided tutoring · suggested course coverage'),explorer:s.explorer,checkpoints:s.checkpoints}));
