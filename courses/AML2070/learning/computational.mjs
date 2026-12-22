// Original academic tutoring content, UI-independent.
export const computationalChapters=[
  {
    "id": "aml2070-measurement",
    "title": "Biomechanical data acquisition and analysis",
    "source": "Ethier & Simmons §§2.5,10.3; Uchida & Delp ch. 7 companion chapter listings and OpenSim examples at https://learn.holomotion.tech/lectures/x/Lectures.htm and https://learn.holomotion.tech/display/OpenSim/Examples%2Band%2BTutorials.htm ; original estimation and signal-processing lessons.",
    "status": "substantial-draft-review-pending",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "From an experimental question to a data model"
      },
      {
        "kind": "text",
        "type": "Learning objectives",
        "value": "Explain measurement and calibration, derive linear least squares, assess parameter identifiability, differentiate sampled trajectories with noise awareness, transform local to laboratory frames, and distinguish uncertainty from model inadequacy."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "In biomechanics, raw measurements rarely correspond directly to the desired physical property. A displacement sensor reports an electrical or optical signal; a force transducer reports a calibrated load; a camera records image coordinates; a pressure transducer reports an indication relative to its reference. The experimenter combines geometry, calibration and physical laws to infer stress, strain, material coefficients, joint moments or flow resistance. This inference is an inverse problem."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The full chain is physical system → sensor → raw observations → calibration → coordinate and unit conversion → processing → mechanical inference → model checking. Preserve raw measurements, timestamps and metadata. A processed graph alone cannot reveal whether a unit conversion or sign error occurred earlier."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For a synthetic uniaxial test, inputs are reference gauge length L0, reference area A0, force F and extension ΔL. Outputs ε=ΔL/L0 and nominal stress s=F/A0 require both geometry measurements. If the force transducer has an offset or the machine itself deforms, recorded displacement and force need not be specimen deformation and true applied force. An engineering analysis should identify these effects before fitting a constitutive model."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Calibration and least squares"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Suppose a sensor obeys y=a+b x, where x is reference input and y measured output. The intercept represents zero offset and slope represents sensitivity. For n data pairs with equal weight and negligible error in x, choose a,b to minimize J=Σ[y_i−a−b x_i]². Differentiate with respect to both coefficients:"
      },
      {
        "kind": "math",
        "value": "\\partial_a J=-2\\sum_i(y_i-a-bx_i)=0,\\qquad\n\\partial_b J=-2\\sum_i x_i(y_i-a-bx_i)=0"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The first equation gives a=ȳ−b x̄. Substitute into the second and write centered variables:"
      },
      {
        "kind": "math",
        "value": "b=\\frac{\\sum_i(x_i-\\bar x)(y_i-\\bar y)}{\\sum_i(x_i-\\bar x)^2},\n\\qquad a=\\bar y-b\\bar x"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "If the x_i are not all identical, the denominator is positive and the least-squares solution is unique. If all x_i are identical, slope and offset cannot be estimated independently. This is an identifiability problem, not a calculator failure."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "Synthetic strain values [0,.01,.02,.03] and nominal stresses [1,11,20,32] kPa. Means are .015 and 16 kPa. Centered numerator is .51 kPa; denominator .0005, giving E=1020 kPa=1.02 MPa. Intercept=16−1020(.015)=.7 kPa. Residuals are [.3,.1,−1.1,.7] kPa; their sum is zero up to rounding, as required by the fitted intercept. The offset may be sensor bias or preload; the fit alone cannot decide."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "If a model through the origin is physically justified and the zero has been calibrated, minimize Σ(s_i−Eε_i)² with a=0. The estimate changes to E=Σ ε_i s_i/Σ ε_i². Do not force zero merely to obtain a visually neat line. Conversely, an unconstrained intercept can hide an incorrect reference state. Inspect residuals against input and time: systematic curvature suggests nonlinearity; drift suggests a changing experiment; increasing spread may motivate weighted least squares."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Uncertainty and parameter estimation"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Suppose independent input uncertainties are small and represented by standard uncertainties. For nominal stress s=F/A, differentiate: ∂s/∂F=1/A, ∂s/∂A=−F/A². Linearized propagation gives:"
      },
      {
        "kind": "math",
        "value": "u_s^2\\approx (u_F/A)^2+(F u_A/A^2)^2"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For nonzero F,A divide by s² to obtain relative uncertainty squared equal to the sum of relative input uncertainty squares. If inputs correlate, add the covariance term 2(∂s/∂F)(∂s/∂A)cov(F,A). The approximation assumes small errors and the stated probability interpretation; systematic calibration bias must not be treated as independent random scatter without justification."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "Synthetic F=.8 N, A=4 mm², u_F=.02 N, u_A=.10 mm². Nominal stress=.2 MPa. Relative standard uncertainty≈√[(.02/.8)²+(.10/4)²]=.03536. Therefore u_s≈.00707 MPa=7.07 kPa. The result does not include model bias from nonuniform loading."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A parameter such as viscosity in an SLS may be correlated with the relaxation modulus and time constant. For data s(t_i) after a known ideal strain step, one can fit s_model(t)=ε0(E∞+E1 exp(−t/τ)). At a fixed τ the model is linear in E∞ and E1, but τ is nonlinear. One educational algorithm searches positive τ values, solves the two-coefficient least-squares problem for each, rejects or constrains negative moduli according to the model, and selects the smallest residual. It must report the search bounds, time sampling and fitting residuals. A unique numerical minimum does not guarantee that the model mechanism is correct."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Suppose the experiment records only times much shorter than τ. Expand exp(−t/τ)≈1−t/τ. The observed stress then mostly identifies E∞+E1 and the ratio E1/τ, not all three parameters separately. This illustrates why sampling both early and late times is necessary to distinguish instantaneous and equilibrium stiffness."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Motion measurement and coordinate transformations"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Optical motion capture estimates marker trajectories, whereas inertial sensors measure quantities related to acceleration and angular velocity in sensor frames. Both require calibration and assumptions. Skin-mounted markers can move relative to the underlying segment; a rigid-segment reconstruction is therefore approximate. Data from force plates and motion sensors must be synchronized in a common coordinate frame."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For a rigid local frame with orthonormal rotation matrix R and translation r0, map a point x_local to the laboratory by x_lab=R x_local+r0. Because RᵀR=I, the inverse is x_local=Rᵀ(x_lab−r0). A force vector is rotated without translating: F_lab=R F_local. A moment must also account for the change of reference point when its origin moves."
      },
      {
        "kind": "math",
        "value": "\\mathbf x_{\\rm lab}=\\mathbf R\\mathbf x_{\\rm loc}+\\mathbf r_0,\\qquad\n\\mathbf F_{\\rm lab}=\\mathbf R\\mathbf F_{\\rm loc}"
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "A local planar point (.1,.2) m is transformed by a +90° rotation and translation (.5,.3) m. The rotated point is (−.2,.1), so laboratory position is (.3,.4) m. A local force (10,0) N becomes (0,10) N; adding the position translation to force would be dimensionally meaningless."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For planar segment orientation, use atan2 as in Chapter 11. When angles cross the ±π branch cut, unwrap them before taking derivatives; otherwise a smooth motion may appear to jump by 2π. In 3D one must define local axes and rotation conventions; rotations cannot be treated as independent scalar angles without specifying the sequence."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Sampling, differentiation and filtering"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "If positions x_i are uniformly sampled at times t_i=t0+iΔt, central differences approximate velocity and acceleration. Taylor-expand x(t±Δt) about t and subtract or add:"
      },
      {
        "kind": "math",
        "value": "\\dot x_i\\approx\\frac{x_{i+1}-x_{i-1}}{2\\Delta t},\\qquad\n\\ddot x_i\\approx\\frac{x_{i+1}-2x_i+x_{i-1}}{\\Delta t^2}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The leading truncation errors are order Δt² for sufficiently smooth functions. Boundary samples need different formulas or should be omitted. Irregular sampling requires an appropriately nonuniform formula or fitted trajectory; these equal-spacing formulas do not apply directly."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Noise amplification is a fundamental difficulty. If independent position noise has variance σ_x² at each sample, the variance of central-difference acceleration noise is (1²+(-2)²+1²)σ_x²/Δt⁴=6σ_x²/Δt⁴. Thus halving Δt, while keeping the position noise scale unchanged, multiplies acceleration noise standard deviation by four. Finer sampling reduces truncation error but can amplify numerical differentiation noise."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "For Δt=.02 s and positions .100,.104,.109 m at three consecutive samples, midpoint velocity=(.109−.100)/.04=.225 m/s; acceleration=(.109−.208+.100)/.0004=2.5 m/s². A .001 m position-noise standard deviation would produce an acceleration-noise scale √6×.001/.0004≈6.12 m/s² under the independent-noise model. The acceleration estimate is consequently sensitive to measurement noise."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A moving-average or low-pass filter can suppress high-frequency noise, but it also alters genuine rapid variations and may introduce phase shift. The sampling rate must be sufficient relative to the signal bandwidth; a discrete sample sequence cannot distinguish certain frequencies separated by integer multiples of its sampling frequency. For example, sin(2π(f+f_s)t_n)=sin(2πf t_n) at t_n=n/f_s. This establishes aliasing directly. A digital filter after sampling cannot uniquely recover information already aliased; anti-aliasing before sampling matters."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Document the filter type, cutoff or window, sampling frequency and whether processing is causal or offline. Applying different filters to force and motion data may cause inconsistent inverse-dynamics estimates. A numerically smooth plot is not automatically a physically correct one."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Data interpretation and model checking"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A high coefficient of determination does not prove a model is mechanically valid. Validate against independent loading histories, check limiting cases, plot residuals, and compare inferred parameters across experiments. Keep units in every column; don't silently infer that a bare number is a millimeter rather than a meter. Reject malformed or nonfinite values in analysis tools. Distinguish measured, derived and synthetic data in metadata."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "An educational local analysis workspace can accept time and displacement, stress and strain, or pressure and flow pairs, then estimate slopes, display residuals and compute derived quantities. The user should choose the variables and units, specify whether an intercept is fitted, and see the equations and assumptions. It should not label its outputs as clinical measurements or infer diagnosis."
      },
      {
        "kind": "text",
        "type": "Exploration specification",
        "value": "Show a measurement-to-inference flowchart, calibration scatter and residual plots, and a synthetic trajectory with adjustable noise and differentiation. Include controls for sampling interval and filtering, with actual derivative and noise scale as a reference. Use local synthetic CSV and original analysis equations. UI implementation is assigned to the central chat."
      }
    ],
    "sections": [
      [
        0,
        "From an experimental question to a data model"
      ],
      [
        5,
        "Calibration and least squares"
      ],
      [
        13,
        "Uncertainty and parameter estimation"
      ],
      [
        20,
        "Motion measurement and coordinate transformations"
      ],
      [
        26,
        "Sampling, differentiation and filtering"
      ],
      [
        34,
        "Data interpretation and model checking"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-measurement-f1",
        "chapterId": "aml2070-measurement",
        "name": "Nominal stress uncertainty",
        "tex": "u_s^2\\approx (u_F/A)^2+(Fu_A/A^2)^2",
        "variables": "F,A inputs and independent standard uncertainties",
        "units": "Pa²",
        "conditions": "Small errors, independent inputs",
        "example": "Example u_s=7.07 kPa",
        "significance": "Propagated uncertainty"
      },
      {
        "id": "aml2070-measurement-f2",
        "chapterId": "aml2070-measurement",
        "name": "OLS slope",
        "tex": "b=\\frac{\\sum(x_i-\\bar x)(y_i-\\bar y)}{\\sum(x_i-\\bar x)^2}",
        "variables": "Paired x,y; nonconstant x",
        "units": "output/input units",
        "conditions": "Equal-weight linear fit, negligible x errors",
        "example": "Synthetic stress fit 1.02 MPa",
        "significance": "Parameter estimate"
      },
      {
        "id": "aml2070-measurement-f3",
        "chapterId": "aml2070-measurement",
        "name": "OLS intercept",
        "tex": "a=\\bar y-b\\bar x",
        "variables": "Means and fitted slope",
        "units": "output units",
        "conditions": "Linear fit with free intercept",
        "example": "Example .7 kPa",
        "significance": "Offset"
      },
      {
        "id": "aml2070-measurement-f4",
        "chapterId": "aml2070-measurement",
        "name": "Through-origin slope",
        "tex": "b=\\sum_i x_i y_i/\\sum_i x_i^2",
        "variables": "Nonzero input variation/values",
        "units": "output/input",
        "conditions": "Zero intercept justified",
        "example": "Ideal elastic samples from calibrated zero",
        "significance": "Constrained model"
      },
      {
        "id": "aml2070-measurement-f5",
        "chapterId": "aml2070-measurement",
        "name": "Rigid point transform",
        "tex": "\\mathbf x_{\\rm lab}=\\mathbf R\\mathbf x_{\\rm loc}+\\mathbf r_0",
        "variables": "R orthonormal rotation,r0 origin",
        "units": "m",
        "conditions": "Rigid frame",
        "example": "90° rotates (.1,.2) to (−.2,.1)",
        "significance": "Coordinate consistency"
      },
      {
        "id": "aml2070-measurement-f6",
        "chapterId": "aml2070-measurement",
        "name": "Central velocity",
        "tex": "\\dot x_i\\approx(x_{i+1}-x_{i-1})/(2\\Delta t)",
        "variables": "Uniform time samples",
        "units": "m/s",
        "conditions": "Smooth trajectory, interior point",
        "example": "Example .225 m/s",
        "significance": "Numerical derivative"
      },
      {
        "id": "aml2070-measurement-f7",
        "chapterId": "aml2070-measurement",
        "name": "Central acceleration",
        "tex": "\\ddot x_i\\approx(x_{i+1}-2x_i+x_{i-1})/\\Delta t^2",
        "variables": "Uniform position samples",
        "units": "m/s²",
        "conditions": "Smooth trajectory, interior point",
        "example": "Example 2.5 m/s²",
        "significance": "Dynamic input"
      },
      {
        "id": "aml2070-measurement-f8",
        "chapterId": "aml2070-measurement",
        "name": "Acceleration noise",
        "tex": "u_{\\ddot x}=\\sqrt6\\,\\sigma_x/\\Delta t^2",
        "variables": "Independent equal position-noise SD",
        "units": "m/s²",
        "conditions": "Central difference, independent noise",
        "example": "1 mm, .02 s:6.12 m/s²",
        "significance": "Noise amplification"
      }
    ],
    "practice": [
      {
        "id": "aml2070-measurement-q1",
        "chapterId": "aml2070-measurement",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 14,
        "question": "Derive OLS slope and intercept by minimizing residual sum of squares.",
        "hint": "Set two derivatives to zero.",
        "answer": "First normal equation gives a=ȳ−b x̄. Substitution into second yields b=Σ(x−x̄)(y−ȳ)/Σ(x−x̄)². Nonconstant x ensures unique minimum."
      },
      {
        "id": "aml2070-measurement-q2",
        "chapterId": "aml2070-measurement",
        "type": "Proof",
        "difficulty": "Advanced",
        "marks": 7,
        "minutes": 12,
        "question": "Prove central-difference acceleration amplifies independent position noise with variance 6σ²/Δt⁴.",
        "hint": "Apply variance to linear combination.",
        "answer": "Coefficient vector [1,−2,1]/Δt². Independence cancels covariance; sum squared coefficients=6/Δt⁴."
      },
      {
        "id": "aml2070-measurement-q3",
        "chapterId": "aml2070-measurement",
        "type": "Numerical",
        "difficulty": "Intermediate",
        "marks": 6,
        "minutes": 10,
        "question": "A synthetic specimen F=1 N,A=5 mm² with independent uncertainties .01 N and .10 mm². Compute nominal stress and uncertainty.",
        "hint": "Use relative propagation.",
        "answer": "Stress=.2 MPa; relative SD=√(.01²+.02²)=.02236; u_s=.00447 MPa=4.47 kPa."
      },
      {
        "id": "aml2070-measurement-q4",
        "chapterId": "aml2070-measurement",
        "type": "Data interpretation",
        "difficulty": "Advanced",
        "marks": 6,
        "minutes": 10,
        "question": "A relaxation dataset ends at t=.05τ. Can E∞, E1 and τ be robustly identified from it?",
        "hint": "Expand exponential for small t/τ.",
        "answer": "The curve primarily constrains E∞+E1 and E1/τ; separate parameters may be poorly identifiable. Extend the experiment and assess uncertainty."
      },
      {
        "id": "aml2070-measurement-q5",
        "chapterId": "aml2070-measurement",
        "type": "Conceptual",
        "difficulty": "Advanced",
        "marks": 5,
        "minutes": 8,
        "question": "Why cannot post-sampling digital filtering uniquely reverse aliasing?",
        "hint": "Compare two sinusoids at t_n=n/f_s.",
        "answer": "Frequencies f and f+f_s give identical discrete samples. Lost distinction cannot be reconstructed without additional assumptions."
      }
    ],
    "shortNotes": "Retain raw data and units. Calibration is an inverse problem; least squares normal equations require input variation. Uncertainty propagation is conditional. Points translate and rotate; forces rotate. Numerical derivatives amplify noise; filtering and anti-aliasing must be documented. Validate models independently.",
    "visualPlan": "Measurement chain, calibration/residual plot, coordinate transformation and noisy trajectory derivative exploration."
  },
  {
    "id": "aml2070-inverse",
    "title": "Inverse kinematics and inverse dynamics",
    "source": "Ethier & Simmons §10.3; Uchida & Delp chs. 7–8, official companion listing https://learn.holomotion.tech/lectures/x/Lectures.htm and OpenSim tutorials https://learn.holomotion.tech/display/OpenSim/Examples%2Band%2BTutorials.htm. Original planar derivations.",
    "status": "substantial-draft-review-pending",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "Forward and inverse questions"
      },
      {
        "kind": "text",
        "type": "Learning objectives",
        "value": "Formulate forward and inverse kinematics, derive planar Jacobian and singularity conditions, compute segment inertia and center of pressure, derive inverse dynamics with Newton–Euler balance, and distinguish net moments from individual muscle forces."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "In forward kinematics, joint coordinates are known and you compute the location of markers or endpoints. In inverse kinematics, measured locations are given and you infer the coordinates that best reproduce them. In forward dynamics, forces and a mechanical model generate motion; in inverse dynamics, observed motion and external forces determine the net moments and reactions required by that model. These are distinct inverse problems."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A joint coordinate need not be directly measured: markers may be noisy and an articulated body has constraints. A model-based reconstruction can minimize the difference between observed and predicted marker positions, subject to joint definitions and bounds. The result depends on model geometry, weights and sensor uncertainty."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Two-link planar kinematics"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Take a planar chain with proximal origin, lengths L1,L2, angle q1 from the global x-axis and relative angle q2 of the second link from the first. Endpoint coordinates follow by adding two vectors:"
      },
      {
        "kind": "math",
        "value": "x=L_1\\cos q_1+L_2\\cos(q_1+q_2),\\qquad\ny=L_1\\sin q_1+L_2\\sin(q_1+q_2)"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Square and add. The cross terms combine by the angle-difference identity:"
      },
      {
        "kind": "math",
        "value": "x^2+y^2=L_1^2+L_2^2+2L_1L_2\\cos q_2"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Thus cos q2=(x²+y²−L1²−L2²)/(2L1L2). Reachability requires this value between −1 and 1, equivalent to |L1−L2|≤√(x²+y²)≤L1+L2. Generally there are two solutions q2=± arccos(c). For each, choose q1 by subtracting the internal link orientation offset from the angle of the endpoint:"
      },
      {
        "kind": "math",
        "value": "q_1=\\operatorname{atan2}(y,x)-\\operatorname{atan2}(L_2\\sin q_2,L_1+L_2\\cos q_2)"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The degenerate case x=y=0 and equal links has additional orientation ambiguity. A valid solution also needs anatomical or model-specific joint constraints; the mathematical branches need not both be feasible."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "L1=L2=.3 m, endpoint (.3,.3) m gives c=(.18−.18)/.18=0. One solution q2=90°, q1=45°−45°=0°. The other q2=−90°, q1=90°. Substituting either pair into forward kinematics produces the same endpoint. This demonstrates why a single point cannot resolve all joint configurations."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Velocity Jacobian and singularity"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Differentiate endpoint coordinates with respect to q1,q2. The endpoint velocity is J(q) q̇:"
      },
      {
        "kind": "math",
        "value": "\\mathbf J=\\begin{bmatrix}\n-L_1\\sin q_1-L_2\\sin(q_1+q_2)&-L_2\\sin(q_1+q_2)\\\\\nL_1\\cos q_1+L_2\\cos(q_1+q_2)&L_2\\cos(q_1+q_2)\n\\end{bmatrix}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Calculate the determinant by expansion. The terms containing only L2 cancel; the remaining L1L2 term reduces to sin[(q1+q2)−q1]=sin q2. Hence det J=L1L2 sin q2. At a fully extended or folded configuration sin q2=0, the Jacobian loses rank. Not every instantaneous endpoint velocity is achievable by finite joint velocities there, and inversion becomes noise-sensitive near singularity."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For more markers and unknown coordinates, formulate weighted least squares:"
      },
      {
        "kind": "math",
        "value": "\\min_q \\sum_i w_i\\|\\mathbf x_i^{\\rm obs}-\\mathbf x_i(q)\\|^2"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Linearizing around q0 gives residual r(q0+Δq)≈r(q0)−JΔq. Solve the local weighted least-squares problem and iterate. A damping term λ||Δq||² with λ>0 can regularize an ill-conditioned update; it trades exact data fit for smaller increments. Neither a small residual nor convergence guarantees unique or correct anatomy."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Segment inertial properties and external measurements"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Inverse dynamics requires each segment mass m, center of mass location and moment of inertia. If a segment is approximated as a uniform slender rod of length L, I_G=mL²/12 about its center. More generally I_G=m k_G², where k_G is radius of gyration. The parallel-axis theorem I_O=I_G+m d² follows from integrating squared distance to O: write r_O=r_G+d, expand, and note that the first moment about G is zero. Anthropometric tables or measured geometry supply approximate properties; uncertainty propagates into net joint moments."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A force plate measures a force and moment referenced to a known origin. Consider a planar laboratory x-horizontal, z-up coordinate system, and define positive moment about the y-axis via the usual cross product. For a resultant force F=(F_x,0,F_z) applied at r=(x,0,z_s) relative to plate origin, moment component M_y=z_s F_x−x F_z. If free y-moment is negligible in this planar representation, solve:"
      },
      {
        "kind": "math",
        "value": "x_{\\rm COP}=\\frac{z_s F_x-M_y}{F_z}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "If the plate origin is on the contact plane z_s=0, x_COP=−M_y/F_z. Other axis and moment conventions change the sign. The denominator means COP becomes poorly conditioned when F_z is near zero; do not report meaningful COP during noncontact."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "Synthetic z_s=0,F_z=500 N and M_y=−40 N m give x_COP=.08 m. If F_z=5 N and moment uncertainty=.2 N m, the induced position uncertainty scale is .04 m instead of .0004 m at 500 N. Contact thresholds and conventions must be stated."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Newton–Euler inverse dynamics of one segment"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Isolate a rigid planar segment with proximal reaction F_p, distal reaction F_d, and any other measured external force F_e. Let upward y be vertical in this section, weight vector W=(0,−mg), center of mass G, angular acceleration α and positive out-of-plane moment counterclockwise. Translational balance is:"
      },
      {
        "kind": "math",
        "value": "\\mathbf F_p+\\mathbf F_d+\\mathbf F_e+\\mathbf W=m\\mathbf a_G"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Take moments about G. Let positions relative to G be r_p,r_d,r_e, and let net proximal and distal moments on this segment be M_p,M_d. Weight acts at G and has no moment there. Thus"
      },
      {
        "kind": "math",
        "value": "M_p+M_d+(\\mathbf r_p\\times\\mathbf F_p)_z+\n(\\mathbf r_d\\times\\mathbf F_d)_z+\n(\\mathbf r_e\\times\\mathbf F_e)_z=I_G\\alpha"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "When distal forces and moments are known, solve first for F_p from translation, then M_p from rotation. The solved proximal reaction on one segment becomes the equal-and-opposite distal reaction on its neighbor. This enables distal-to-proximal recursion. It is important to use consistent axes, moments on the correct segment, and measured external load application points."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "A synthetic uniform horizontal segment of mass 2 kg and length .4 m has center G midway, proximal point r_p=(−.2,0) m, distal point r_d=(.2,0) m. It is static, and an upward measured distal force F_d=(0,30) N acts at its end. No distal moment or other force. Weight=(0,−19.62) N. Translation gives F_p=(0,−10.38) N. About G, proximal-force moment is (−.2)(−10.38)=2.076 N m; distal-force moment=.2×30=6 N m. Therefore M_p=−8.076 N m (clockwise). Check directly about proximal joint: distal force produces 12 N m, weight produces −3.924 N m, and M_p cancels the remaining 8.076 N m."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Now let center acceleration be (0,1) m/s² and α=3 rad/s² while positions and measured distal force are the same at that instant. Translation gives F_p=(0,2−30+19.62)=(0,−8.38) N. I_G=2(.4²)/12=.026667 kg m², so required net moment about G=0.08 N m. Force moments sum to 1.676+6=7.676 N m. Hence M_p=.08−7.676=−7.596 N m. A static formula would miss both acceleration contributions."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Joint power and dynamic consistency"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For a relative joint coordinate q with net generalized moment τ, power transfer associated with that coordinate is τq̇. Units N m × rad/s reduce to W. Under a consistent sign convention, positive power means net moment acts in the direction of angular velocity, negative means opposite. It does not uniquely identify which muscle generates or absorbs power, nor the metabolic cost."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "In multibody coordinates, equations can be expressed M(q)q̈+h(q,q̇)=τ+J_e(q)ᵀF_e. The matrix M is a mass matrix and h contains gravity and velocity-dependent terms. External generalized force J_eᵀF_e follows from virtual work: δx=J_eδq and δW=F_eᵀJ_eδq. Thus generalized forces are J_eᵀF_e. In inverse dynamics q,q̇,q̈ and external force are known; evaluate τ. In forward dynamics solve for q̈ given forces and initial conditions."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Residual forces and moments can arise when measured kinematics, forces and model inertial properties are not dynamically consistent. They should be reported and investigated, not silently absorbed into a fictitious muscle force. Causes include synchronization, soft-tissue marker movement, acceleration noise, contact assignment and incomplete model forces."
      },
      {
        "kind": "text",
        "type": "Exam insight",
        "value": "Separate the inverse problems, derive the geometric Jacobian, respect force/moment origin conventions, and use COM-based Newton–Euler equations for moving segments. Inverse dynamics yields a net moment; individual muscle-force estimation is the next chapter."
      },
      {
        "kind": "text",
        "type": "Exploration specification",
        "value": "Draw two linked segments, endpoint and angles; demonstrate two IK branches and singularity. Draw a force plate with moment origin and center-of-pressure lever arm. Provide a stepwise inverse-dynamics free-body explorer with known distal force, then solve proximal reaction and moment. Use synthetic examples and report dynamic residuals."
      }
    ],
    "sections": [
      [
        0,
        "Forward and inverse questions"
      ],
      [
        4,
        "Two-link planar kinematics"
      ],
      [
        13,
        "Velocity Jacobian and singularity"
      ],
      [
        20,
        "Segment inertial properties and external measurements"
      ],
      [
        26,
        "Newton–Euler inverse dynamics of one segment"
      ],
      [
        34,
        "Joint power and dynamic consistency"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-inverse-f1",
        "chapterId": "aml2070-inverse",
        "name": "Two-link endpoint",
        "tex": "x=L_1\\cos q_1+L_2\\cos(q_1+q_2),\\ y=L_1\\sin q_1+L_2\\sin(q_1+q_2)",
        "variables": "Lengths and joint angles",
        "units": "m",
        "conditions": "Planar serial chain",
        "example": "Equal .3 m links, q1=0,q2=90°:(.3,.3)",
        "significance": "Forward geometry"
      },
      {
        "id": "aml2070-inverse-f2",
        "chapterId": "aml2070-inverse",
        "name": "IK cosine",
        "tex": "\\cos q_2=(x^2+y^2-L_1^2-L_2^2)/(2L_1L_2)",
        "variables": "Endpoint and positive link lengths",
        "units": "dimensionless",
        "conditions": "Reachable planar endpoint",
        "example": "Example c=0:±90°",
        "significance": "Inverse branches"
      },
      {
        "id": "aml2070-inverse-f3",
        "chapterId": "aml2070-inverse",
        "name": "Jacobian determinant",
        "tex": "\\det\\mathbf J=L_1L_2\\sin q_2",
        "variables": "J endpoint Jacobian",
        "units": "m² (angles dimensionless)",
        "conditions": "Planar two-link chain",
        "example": "q2=0:singular",
        "significance": "Local invertibility"
      },
      {
        "id": "aml2070-inverse-f4",
        "chapterId": "aml2070-inverse",
        "name": "Parallel-axis theorem",
        "tex": "I_O=I_G+md^2",
        "variables": "m mass,d offset,I moments",
        "units": "kg m²",
        "conditions": "Parallel axes",
        "example": "Uniform rod end I=mL²/3",
        "significance": "Reference-axis inertia"
      },
      {
        "id": "aml2070-inverse-f5",
        "chapterId": "aml2070-inverse",
        "name": "Planar COP",
        "tex": "x_{\\rm COP}=(z_sF_x-M_y)/F_z",
        "variables": "z_s contact height,forces,moment about y",
        "units": "m",
        "conditions": "Specified x,z axes, negligible free y moment, Fz≠0",
        "example": "−40 N m/500 N: .08 m",
        "significance": "Force application point"
      },
      {
        "id": "aml2070-inverse-f6",
        "chapterId": "aml2070-inverse",
        "name": "Linear momentum",
        "tex": "\\sum\\mathbf F=m\\mathbf a_G",
        "variables": "Segment mass and COM acceleration",
        "units": "N",
        "conditions": "Rigid-body translation",
        "example": "m=2,ay=1:2 N net",
        "significance": "Joint reaction"
      },
      {
        "id": "aml2070-inverse-f7",
        "chapterId": "aml2070-inverse",
        "name": "Angular momentum",
        "tex": "\\sum M_G=I_G\\alpha",
        "variables": "Moments about COM, inertia, acceleration",
        "units": "N m",
        "conditions": "Planar rigid segment",
        "example": "I=.026667,α=3:.08 N m",
        "significance": "Net joint moment"
      },
      {
        "id": "aml2070-inverse-f8",
        "chapterId": "aml2070-inverse",
        "name": "Joint power",
        "tex": "P=\\tau\\dot q",
        "variables": "Moment, relative angular velocity",
        "units": "W",
        "conditions": "Consistent generalized coordinate",
        "example": "τ=4,qdot=2:8 W",
        "significance": "Mechanical power"
      },
      {
        "id": "aml2070-inverse-f9",
        "chapterId": "aml2070-inverse",
        "name": "Generalized external force",
        "tex": "\\boldsymbol\\tau_e=\\mathbf J_e^T\\mathbf F_e",
        "variables": "Endpoint Jacobian and force",
        "units": "N m for angular DOF",
        "conditions": "Virtual work",
        "example": "Zero projection yields zero generalized torque",
        "significance": "Maps forces to coordinates"
      }
    ],
    "practice": [
      {
        "id": "aml2070-inverse-q1",
        "chapterId": "aml2070-inverse",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 10,
        "minutes": 16,
        "question": "Derive two-link inverse kinematics and the endpoint reachability interval.",
        "hint": "Square and add forward coordinates.",
        "answer": "r²=L1²+L2²+2L1L2 cos q2. cos q2 must lie in [−1,1], so |L1−L2|≤r≤L1+L2. q2=±acos(c), q1=atan2(y,x)−atan2(L2sin q2,L1+L2cos q2)."
      },
      {
        "id": "aml2070-inverse-q2",
        "chapterId": "aml2070-inverse",
        "type": "Proof",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 12,
        "question": "Derive det J and explain why fully extended chain is singular.",
        "hint": "Expand determinant and simplify sine identity.",
        "answer": "det J=L1L2[sin(q1+q2)cos q1−sin q1cos(q1+q2)]=L1L2 sin q2. At q2=0 or π rank drops."
      },
      {
        "id": "aml2070-inverse-q3",
        "chapterId": "aml2070-inverse",
        "type": "Numerical",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 12,
        "question": "A horizontal segment m=3 kg,L=.5 m is static. Upward distal force 20 N, no distal moment. Find vertical proximal reaction and moment.",
        "hint": "Force equilibrium and moment about proximal point.",
        "answer": "F_p=29.43−20=9.43 N upward. Distal moment 20(.5)=10 N m; weight moment −29.43(.25)=−7.3575 N m. M_p=−2.6425 N m."
      },
      {
        "id": "aml2070-inverse-q4",
        "chapterId": "aml2070-inverse",
        "type": "Numerical",
        "difficulty": "Intermediate",
        "marks": 5,
        "minutes": 8,
        "question": "Plate origin on ground plane, Fz=400 N, My=−24 N m. COP? What if Fz tends to zero?",
        "hint": "Use stated sign convention.",
        "answer": "x=.06 m. Near zero Fz the ratio is ill-conditioned; no meaningful COP during noncontact."
      },
      {
        "id": "aml2070-inverse-q5",
        "chapterId": "aml2070-inverse",
        "type": "Conceptual",
        "difficulty": "Advanced",
        "marks": 6,
        "minutes": 10,
        "question": "Why are acceleration noise and marker coordinate conventions especially important to inverse dynamics?",
        "hint": "Identify dynamic terms.",
        "answer": "Force uses COM acceleration and moment uses angular acceleration; differentiation amplifies noise. Axis/rotation errors propagate into inertial terms and moment signs."
      }
    ],
    "shortNotes": "Forward kinematics maps angles to positions; IK is generally nonunique or constrained. det J=L1L2 sin q2. COP requires nonzero contact force and known origin. Newton–Euler recursion solves net reactions and moments, not muscle forces. Power is τq̇.",
    "visualPlan": "Two-link IK branches, Jacobian singularity, force plate origin/COP, inverse dynamics FBD."
  },
  {
    "id": "aml2070-optimization",
    "title": "Muscle-force estimation and simulation validation",
    "source": "Uchida & Delp chs. 9–12 and optional ch. 13 companion listings https://learn.holomotion.tech/lectures/x/Lectures.htm ; OpenSim tutorials https://learn.holomotion.tech/display/OpenSim/Examples%2Band%2BTutorials.htm . Original constrained optimization and validation lessons.",
    "status": "substantial-draft-review-pending",
    "blocks": [
      {
        "kind": "text",
        "type": "Section",
        "value": "Why inverse dynamics stops before muscle force"
      },
      {
        "kind": "text",
        "type": "Learning objectives",
        "value": "Formulate muscle redundancy as a constrained inverse problem, solve an analytically tractable optimization, interpret active bounds, distinguish static optimization and forward simulation, and verify a model using analytical and independent checks."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The human musculoskeletal system generally has more muscles than degrees of freedom. Inverse dynamics returns a vector of net generalized moments. Each muscle force contributes according to its signed moment arm. Passive structures, joint constraints and any residual actuators may also contribute. If two muscles produce the same joint action, there is usually more than one combination matching a required net moment. Force sharing therefore needs additional information or a modeling criterion."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Let m muscles act on n joint coordinates. Let A(q) be the n×m matrix of signed moment arms, f≥0 the muscle tensile-force vector, and τ_req the required moment after accounting for specified passive contributions. Then"
      },
      {
        "kind": "math",
        "value": "\\mathbf A(q)\\mathbf f=\\boldsymbol\\tau_{\\rm req},\\qquad\n0\\le f_i\\le F_{i,\\max}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "If A has full row rank and m>n, its null space has dimension m−n. For any particular solution f_p, all equality solutions are f=f_p+z where Az=0. Nonnegativity and upper bounds restrict this affine set, and may make it empty. Counting equations alone is insufficient to determine feasibility."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Static optimization and an analytical solution"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A common teaching formulation minimizes a cost representing normalized effort. For example, J=Σ(f_i/F_i,max)². This is a modeling assumption; it does not prove that biological motor control uses that exact objective. Different costs may yield different force-sharing estimates."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For one positive target moment τ>0 and two muscles with positive moment arms r1,r2, first ignore bounds and solve:"
      },
      {
        "kind": "math",
        "value": "\\min_{f_1,f_2}\\left(\\frac{f_1^2}{F_1^2}+\\frac{f_2^2}{F_2^2}\\right),\n\\qquad r_1f_1+r_2f_2=\\tau"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Form Lagrangian L=Σ f_i²/F_i²+λ(r1 f1+r2 f2−τ). Stationarity gives 2 f_i/F_i²+λr_i=0, hence f_i=−λr_iF_i²/2. Substitute into the constraint to eliminate λ:"
      },
      {
        "kind": "math",
        "value": "f_i=\\frac{\\tau r_i F_i^2}{\\sum_j r_j^2F_j^2}"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "The Hessian of the objective is diagonal with positive entries 2/F_i², so the objective is strictly convex for positive F_i. On a nonempty affine constraint set the stationary solution is the unique minimum. Nonnegativity and strength bounds must still be checked; the unconstrained minimum is valid for the bounded problem only when it satisfies those inequalities."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "r1=.04 m,r2=.02 m,F1=200 N,F2=400 N, τ=8 N m. Denominator=.04²(200²)+.02²(400²)=64+64=128. Then f1=8(.04)(40000)/128=100 N and f2=8(.02)(160000)/128=200 N. Each normalized force is .5; moments are 4+4=8 N m. Cost=.25+.25=.5. This is a synthetic model, not measured muscle recruitment."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Suppose the target moment rises to 14 N m. The formula gives f1=175 N,f2=350 N, still feasible. At 17 N m it gives forces exceeding their maxima. In fact the maximum moment with both forces at capacity is .04(200)+.02(400)=16 N m; no feasible bounded solution exists for 17 N m. A solver must report infeasibility instead of quietly exceeding capacity."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Active constraints and co-contraction"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "In the preceding example the two muscles happened to reach their maxima simultaneously because r1F1=r2F2. More generally an unconstrained solution may violate one bound even when a feasible solution exists. Set the violating muscle to its active bound, solve the remaining equality problem, and check the resulting bounds and optimality conditions. For a general quadratic problem a robust constrained solver or active-set method is required."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "r1=.04 m,F1=100 N,r2=.02 m,F2=300 N, required τ=9 N m. Maximum possible moment is 10 N m. Unconstrained normalized-square formula gives denominator=.0016(10000)+.0004(90000)=52; f1≈69.23 N,f2≈311.54 N. Muscle 2 exceeds 300 N. Set f2=300 N; remaining torque 3 N m requires f1=75 N, within capacity. The constrained optimum lies at that upper bound. On the feasible line, the unconstrained quadratic minimum lies outside the feasible interval; the nearest endpoint in that strictly convex one-dimensional cost gives the constrained minimum."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "If the second muscle has a negative moment arm, a positive target may be obtained with an agonist alone. A cost penalizing both forces often predicts no antagonist activity, unless other constraints or objectives encourage co-contraction. Real systems may co-activate for stability, stiffness regulation or other functions. Net joint moment alone cannot reveal that behavior. Electromyography can provide information about activation timing but does not directly measure force without calibration and a physiological model."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For the general equality-constrained problem with positive definite weight matrix W, use J=½ fᵀW f and A f=τ. Stationarity gives Wf+Aᵀλ=0. With full row rank A, A W⁻¹ Aᵀ is positive definite because yᵀA W⁻¹ Aᵀy>0 for nonzero y. Solve for λ and obtain"
      },
      {
        "kind": "math",
        "value": "\\mathbf f=\\mathbf W^{-1}\\mathbf A^T\n(\\mathbf A\\mathbf W^{-1}\\mathbf A^T)^{-1}\\boldsymbol\\tau"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "This is the minimum-weighted-norm equality solution, not an automatic solution of nonnegative/bounded muscle forces. If A lacks full row rank, use appropriate rank-aware methods and check consistency; a simple matrix inverse is invalid."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "From static force sharing to forward simulation"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Static optimization solves an instantaneous force distribution for given kinematics and required net moment. It may not account for activation history, tendon compliance or dynamic constraints between successive frames. A forward simulation instead specifies a model and controls over time, then integrates equations of motion and muscle-state equations."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "For generalized coordinates q and velocities v=q̇:"
      },
      {
        "kind": "math",
        "value": "\\mathbf M(q)\\dot{\\mathbf v}=\n\\mathbf A(q)\\mathbf f(q,\\mathbf v,\\mathbf a,\\ldots)\n+\\mathbf J_e^T\\mathbf F_e-\\mathbf h(q,\\mathbf v),\\qquad\n\\dot{\\mathbf q}=\\mathbf v"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Activation a evolves according to a specified activation model, and tendon/fiber states can evolve as well. Initial state, force–length and velocity relationships, contact model, geometry and inertial parameters are necessary. Forward dynamics predicts motion conditional on these choices; it does not establish the unique movement strategy of a biological subject."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Consider a simple ideal rotational system Iq̈+cq̇+kq=τ(t) with positive I,k and nonnegative damping c. Define mechanical energy E=½Iq̇²+½kq². Differentiate:"
      },
      {
        "kind": "math",
        "value": "\\dot E=I\\dot q\\ddot q+kq\\dot q\n=\\tau\\dot q-c\\dot q^2"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "In the undriven undamped case energy is conserved. In the undriven damped case energy cannot increase. A numerical simulator predicting sustained energy growth without external input in this model fails a useful verification test."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "A first-order forward Euler method updates q_{n+1}=q_n+Δt v_n and v_{n+1}=v_n+Δt a_n. For the undamped unforced oscillator with ω²=k/I, substitute into E_{n+1}. The mixed terms cancel, yielding E_{n+1}=(1+ω²Δt²)E_n. This proves that explicit Euler grows energy at every nonzero time step in this ideal oscillator. Smaller steps slow the drift but do not remove the mechanism. A more suitable integration method and convergence testing are needed."
      },
      {
        "kind": "text",
        "type": "Worked example",
        "value": "I=.1 kg m²,k=4 N m/rad,c=0, τ=0. ω=√40≈6.325 rad/s. For Δt=.01 s, Euler energy factor=1+.004=1.004 per step. Over 100 steps the factor is 1.004^100≈1.49. The numerical increase is not biological energy generation. This is an analytical check on a synthetic solver."
      },
      {
        "kind": "text",
        "type": "Section",
        "value": "Verification, validation and data-driven methods"
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Verification asks whether equations are solved correctly. Validation asks whether the equations and parameters represent the intended system sufficiently well for their stated purpose. A model can pass a numerical convergence test yet disagree with measurements because the constitutive law or geometry is inadequate."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Useful verification checks include dimensional consistency, conservation in ideal limits, comparison against analytical solutions, sign and symmetry checks, nonnegative force constraints, time-step refinement and convergence. For a model fit, assess independent trials, residual structure, sensitivity to parameters and uncertainty. A simulation trained or calibrated on the same data used for evaluation is not an independent validation."
      },
      {
        "kind": "text",
        "type": "Concept",
        "value": "Biomechanics datasets can be analyzed using statistical or machine-learning methods, but an accurate prediction of an observed angle does not guarantee a mechanically admissible force. A data-driven model may be tested against conservation laws, constraints and held-out subjects/trials when appropriate. Split data by independent experimental units to avoid leaking nearly identical adjacent samples across training and test sets. This is supplementary advanced material, not a separately verified AML2070 lecturer topic."
      },
      {
        "kind": "text",
        "type": "Checkpoint",
        "value": "Two muscle-force models yield the same joint moments. Does that make them equally validated? No. Moment balance is a necessary check, but they can differ in activation, joint reactions and energy. Independent data and sensitivity analysis are needed."
      },
      {
        "kind": "text",
        "type": "Exam insight",
        "value": "Always state the optimization objective, force constraints, feasibility and rank. Distinguish static force estimation from time integration, and verification from validation. Do not interpret a simplified computational result as a diagnosis or subject-specific physiological truth."
      },
      {
        "kind": "text",
        "type": "Exploration specification",
        "value": "Plot the feasible region and constant-cost ellipses for two synthetic muscle forces; move a torque target until a capacity bound becomes active or the problem is infeasible. Compare unconstrained and bounded solutions. A second academic exploration should compare oscillator energy under time-step refinement; show the Euler analytical growth factor and a suitable stable alternative. The central UI chat can render these models without external dependencies."
      }
    ],
    "sections": [
      [
        0,
        "Why inverse dynamics stops before muscle force"
      ],
      [
        6,
        "Static optimization and an analytical solution"
      ],
      [
        15,
        "Active constraints and co-contraction"
      ],
      [
        22,
        "From static force sharing to forward simulation"
      ],
      [
        32,
        "Verification, validation and data-driven methods"
      ]
    ],
    "formulas": [
      {
        "id": "aml2070-optimization-f1",
        "chapterId": "aml2070-optimization",
        "name": "Muscle moment balance",
        "tex": "\\mathbf A(q)\\mathbf f=\\boldsymbol\\tau_{\\rm req}",
        "variables": "A signed moment arms,f tensions,τ target",
        "units": "N m",
        "conditions": "Passive moments accounted for; f bounded",
        "example": "Two equal 4 N m contributions give 8 N m",
        "significance": "Force sharing"
      },
      {
        "id": "aml2070-optimization-f2",
        "chapterId": "aml2070-optimization",
        "name": "Normalized effort",
        "tex": "J=\\sum_i(f_i/F_{i,\\max})^2",
        "variables": "f_i force,Fmax positive capacity",
        "units": "dimensionless",
        "conditions": "Chosen static cost, not biological law",
        "example": "Two .5 normalized forces: .5",
        "significance": "Optimization criterion"
      },
      {
        "id": "aml2070-optimization-f3",
        "chapterId": "aml2070-optimization",
        "name": "Single-DOF minimum effort",
        "tex": "f_i=\\frac{\\tau r_i F_i^2}{\\sum_jr_j^2F_j^2}",
        "variables": "τ required moment,r_i arm,F_i force scale",
        "units": "N",
        "conditions": "Equality only; verify bounds",
        "example": "Example 100 N and 200 N",
        "significance": "Analytical force sharing"
      },
      {
        "id": "aml2070-optimization-f4",
        "chapterId": "aml2070-optimization",
        "name": "Weighted equality solution",
        "tex": "\\mathbf f=\\mathbf W^{-1}\\mathbf A^T(\\mathbf A\\mathbf W^{-1}\\mathbf A^T)^{-1}\\boldsymbol\\tau",
        "variables": "W positive definite,A full row rank",
        "units": "N",
        "conditions": "Equality-constrained weighted norm, no active inequality bounds",
        "example": "Check Af=τ and bounds afterward",
        "significance": "Multi-DOF optimization"
      },
      {
        "id": "aml2070-optimization-f5",
        "chapterId": "aml2070-optimization",
        "name": "Rotational energy",
        "tex": "E=\\tfrac12 I\\dot q^2+\\tfrac12 kq^2",
        "variables": "I inertia,k stiffness,q angle",
        "units": "J",
        "conditions": "Linear ideal rotational model",
        "example": "Undriven undamped: constant",
        "significance": "Verification invariant"
      },
      {
        "id": "aml2070-optimization-f6",
        "chapterId": "aml2070-optimization",
        "name": "Energy rate",
        "tex": "\\dot E=\\tau\\dot q-c\\dot q^2",
        "variables": "τ drive moment,c damping",
        "units": "W",
        "conditions": "Linear rotational model",
        "example": "τ=0,c≥0: nonincreasing",
        "significance": "Power and dissipation"
      },
      {
        "id": "aml2070-optimization-f7",
        "chapterId": "aml2070-optimization",
        "name": "Euler energy factor",
        "tex": "E_{n+1}=(1+\\omega^2\\Delta t^2)E_n",
        "variables": "ω=√(k/I),Δt time step",
        "units": "dimensionless factor",
        "conditions": "Explicit Euler, unforced undamped oscillator",
        "example": "ω²=40,dt=.01:factor1.004",
        "significance": "Numerical error check"
      }
    ],
    "practice": [
      {
        "id": "aml2070-optimization-q1",
        "chapterId": "aml2070-optimization",
        "type": "Derivation",
        "difficulty": "Advanced",
        "marks": 10,
        "minutes": 16,
        "question": "Derive the normalized-square optimal sharing formula for one joint and m muscles ignoring bounds.",
        "hint": "Use one Lagrange multiplier.",
        "answer": "Stationarity 2fi/Fi²+λri=0. Insert into Σrifi=τ to solve λ; fi=τriFi²/Σrj²Fj². Strict convexity gives unique equality optimum. Check constraints separately."
      },
      {
        "id": "aml2070-optimization-q2",
        "chapterId": "aml2070-optimization",
        "type": "Modeling",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 14,
        "question": "Two positive moment arms .03,.05 m and capacities 100,100 N. Target 9 N m. Is there a feasible solution?",
        "hint": "Find maximum attainable torque.",
        "answer": "Max=.03(100)+.05(100)=8 N m; no feasible bounded solution for 9."
      },
      {
        "id": "aml2070-optimization-q3",
        "chapterId": "aml2070-optimization",
        "type": "Modeling",
        "difficulty": "Advanced",
        "marks": 8,
        "minutes": 14,
        "question": "Arms .04,.02 m, capacities100,300 N, target9 N m. Find bounded optimal sharing.",
        "hint": "Compute equality optimum then active bound.",
        "answer": "Unconstrained f≈69.23,311.54 N; f2 exceeds bound. Set f2=300 N, f1=75 N. Feasible interval and convex objective imply boundary optimum."
      },
      {
        "id": "aml2070-optimization-q4",
        "chapterId": "aml2070-optimization",
        "type": "Proof",
        "difficulty": "Advanced",
        "marks": 9,
        "minutes": 15,
        "question": "Show explicit Euler increases oscillator energy by factor 1+ω²Δt² per step.",
        "hint": "Substitute q'=q+hv,v'=v−hω²q.",
        "answer": "Expand ½I(v−hω²q)²+½k(q+hv)². Cross terms cancel since k=Iω²; remaining terms equal E+h²ω²E."
      },
      {
        "id": "aml2070-optimization-q5",
        "chapterId": "aml2070-optimization",
        "type": "Conceptual",
        "difficulty": "Advanced",
        "marks": 6,
        "minutes": 10,
        "question": "Distinguish verification from validation and give one example each.",
        "hint": "Numerical correctness versus model adequacy.",
        "answer": "Verify by analytical oscillator solution or convergence; validate by independent observed motion/force data. Passing one does not establish the other."
      }
    ],
    "shortNotes": "Muscle moment balance is underdetermined when redundancy exists; costs and bounds specify a chosen solution. Strict convexity yields unique feasible optimum under suitable constraints. Forward simulation evolves states; static optimization does not. Verify with analytical limits and validate on independent data.",
    "visualPlan": "Feasible force-sharing plane and cost contours, active capacity bound, simulation block diagram and oscillator energy comparison."
  }
];
