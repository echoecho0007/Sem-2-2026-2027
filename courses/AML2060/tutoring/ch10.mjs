import {chapter} from './author.mjs';
export default chapter("design",
"Holman 7e §§16.1–16.4 and §2.11; Ch. 3 for uncertainty planning; Doebelin 4e Ch. 1 as background",
[
  [
    "objective",
    0,
    "Concept",
    "Design begins with a question that the observations can answer",
    "An experiment is not merely an apparatus and a sequence of readings. It is a planned way to obtain evidence about an engineering question. Begin with the intended claim, specify the measurand and response, define the operating range and reference conditions, and determine how accurately the answer must be known. A good design ensures that observations can distinguish competing explanations. A large volume of data cannot repair a design that never varied the relevant factor independently.\n\nFor example, suppose a conceptual study asks whether a displacement transducer's sensitivity changes with temperature. The response is indicated voltage; reference displacement and temperature are factors. Instrument excitation, acquisition settings, alignment and calibration history are potential nuisance variables. To estimate temperature's influence on sensitivity, reference displacement must vary at more than one temperature. Taking all small displacements at one temperature and all large displacements at another makes the two influences difficult or impossible to distinguish. This is confounding.\n\nA factor is an input that may influence the response. A level is a selected factor value or category. A response is the measured outcome. A nuisance factor affects the response but is not the focus of the question. A controlled factor is deliberately set; a recorded covariate is observed rather than assigned. The experimental unit is the smallest entity or run that receives a factor condition independently. Repeated measurements of a single unit are not automatically independent experimental units.\n\nAn exploratory experiment aims to discover relationships and identify important factors. A comparative experiment assesses differences between specified conditions. A calibration experiment estimates a relation between reference inputs and indications. A validation experiment tests whether an independently specified model or previously fitted calibration predicts new observations within stated requirements. These categories can overlap, but the intended inference must be stated. If you use the same observations to choose a model and claim independent validation, you have not actually performed an independent check.\n\nFor a simple local response model, write\n\n$$\nY=a+bX+cZ+\\epsilon.\n$$\n\nX is the primary factor, Z an interfering factor, and ε unmodeled repeat variation. If X and Z always change in the exact relation Z=kX+d, then Y=(a+cd)+(b+ck)X+ε. Only the combined intercept and slope can be identified; b and c separately cannot. This is an algebraic demonstration of a design problem. Additional observations along the same confounded line do not add the missing independent variation. Varying factors independently under a justified design can restore identifiability.\n\nCheckpoint: if the model has two unknown factor effects and every new reading repeats the same factor combination, will a more precise meter identify both? No. Better precision reduces noise, but identifiability requires independent information."
  ],
  [
    "protocol",
    0,
    "Engineering application",
    "Translate a measurement objective into an experimental protocol",
    "A useful protocol contains the objective, predicted or candidate governing relation, response definition, factor and nuisance-variable list, range, reference and calibration requirements, sampling or observation plan, data record, uncertainty budget, analysis plan and acceptance criterion. It should specify which comparisons will answer the question before observing the desired outcome. The actual laboratory's official safety and operating procedure remains authoritative; this lesson concerns design and analysis, not physical operation.\n\nConsider a synthetic calibration-study plan for a sensor whose response is nominally linear over a specified reference range. The question is whether an affine model describes the response with maximum independently checked input-space discrepancy below .05 mm. The response is voltage, the reference input is displacement, and the model is y=a+bx. A range of reference levels must cover the intended interval, including interior values that can reveal nonlinearity. Repeated readings at levels help estimate repeatability. Separate validation observations or a justified independent validation arrangement are needed to test the fitted model.\n\nThe analysis plan states that input-reference uncertainty will be examined before adopting ordinary least squares. If negligible for the task, fit output versus reference input, compute residuals and convert to input-space units using the slope. Inspect residuals versus input and collection order, estimate repeatability and include reference and calibration uncertainty. The acceptance criterion is not simply R²>0.99; it is a requirement tied to the intended physical measurement. A high correlation can coexist with unacceptable residuals.\n\nA data record for this example would contain the run identifier, reference input and unit, raw indication and unit, environmental observation if relevant, acquisition-order identifier, calibration identifier and any documented irregularity. Derived estimates and residuals occupy separate columns. The record preserves raw observations. The planned analysis should specify how missing readings or invalid records are handled, with reasons retained. It should never silently replace a reading by one that matches the expected model.\n\nA protocol also asks what uncertainty is tolerable. If the predicted difference between two models is .02 mm but the reference itself has .10 mm uncertainty, the experiment may not distinguish them. Improve the reference or redesign the comparison rather than gathering many precise-but-uninformative readings. An uncertainty budget before data collection identifies the bottleneck and prevents wasted effort. Chapter 2 gives the propagation equations and Chapter 4 gives the model-fit criteria.\n\nA well-posed experiment produces a conclusion even when the answer is not the one expected: agreement within stated limitations, evidence of discrepancy, or insufficient resolving power. All are legitimate scientific outcomes."
  ],
  [
    "replication",
    1,
    "Concept",
    "Repeatability, replication, randomization and blocking",
    "Repeatability concerns variation under essentially unchanged measurement conditions. Repeated readings of one experimental unit can estimate some instrument noise, but they do not necessarily measure variation across independent units. Replication means independent repetition of relevant experimental units or runs. If five specimens each have ten sensor readings, there are five independently prepared specimens, not automatically fifty independent specimens. The distinction determines uncertainty of the comparison.\n\nUse a hierarchical conceptual model Y_ij=μ+A_i+e_ij, where A_i is an independent unit-to-unit deviation of variance σ_A² and e_ij is independent reading variation of variance σ_e². For m units and n readings per unit, the grand mean is\n\n$$\n\\bar Y=\\mu+\\frac1m\\sum_i A_i+\\frac1{mn}\\sum_i\\sum_j e_{ij}.\n$$\n\nIf all components are mutually independent, its variance is σ_A²/m+σ_e²/(mn). Increasing n only reduces reading variation; increasing m reduces both terms. If unit variation dominates, more readings of the same unit provide diminishing returns. This is a supporting statistical model, not an official requirement to perform hierarchical analysis.\n\nRandomization is the use of a chance-based ordering or assignment of conditions. Its purpose is to reduce systematic association between a nuisance trend and the factor being studied, under a valid design. If condition A is always observed first and B last, temperature drift or time drift can appear as a condition difference. Interleaving or randomizing the order can reduce this confounding; it does not guarantee that drift disappears. Some experiments have ordering constraints or carryover effects; the protocol must account for them.\n\nBlocking groups comparable units or time periods and compares conditions within each block. Consider an additive response Y_ij=μ+τ_j+B_i+e_ij, with block effect B_i. In a paired comparison of A and B within a block, D_i=Y_iB−Y_iA=τ_B−τ_A+e_iB−e_iA. The common block term cancels under the additive model. If treatment and block interact, the cancellation may be incomplete. Pairing can improve precision only when the pairing structure represents shared variation.\n\nA useful design does not treat randomization, blocking or replication as ritual words. Explain what nuisance mechanism each addresses and which variation remains. In particular, randomization addresses confounding in expectation, replication estimates variation, and blocking can remove common additive effects in comparisons. Calibration addresses reference and measurement effects, not every source of between-unit variability."
  ],
  [
    "confounding",
    1,
    "Worked example",
    "How time drift can imitate an engineering effect",
    "Suppose a synthetic sensor response under conditions A and B differs by a true 2 units, while an independent slow drift adds .5 units per time index. Let response Y(t)=10+2 I_B+.5t, with no random noise for illustration. In an unbalanced order A at t=0,1 and B at t=2,3, the A mean is 10.25 and B mean 13.25. The observed difference is 3, although the modeled condition effect is 2. The drift contribution equals .5 times the difference in mean observation time (2), giving an extra 1 unit.\n\nNow assign A at t=0,3 and B at t=1,2. Both groups have mean time 1.5. Their means are 10.75 and 12.75; difference 2 exactly under this linear deterministic drift model. Balancing mean time removes a linear additive drift in this particular example, but a quadratic drift or condition carryover may remain. The design should be informed by expected nuisance behavior and practical constraints.\n\nThe general algebra is\n\n$$\n\\bar Y_B-\\bar Y_A=\\tau+\\gamma(\\bar t_B-\\bar t_A)+(\\bar e_B-\\bar e_A),\n$$\n\nwhere τ is condition effect, γ time drift slope and e random variation. A design with equal average time cancels the linear drift term; a statistical model including time can estimate γ only if time and condition are not perfectly confounded. If all A observations occur at one time and all B at another, the two effects cannot be separated without another independent relation.\n\nFor paired differences across m blocks, compute D_i and estimate mean difference D̄, with sample SD s_D. Under independent comparable paired differences, estimated standard error is s_D/√m. Do not use independent-group standard errors when within-pair covariance is important. A paired design can remove shared nuisance variation even if individual responses have large between-block spread.\n\nSynthetic example: four paired A readings 10,15,20,25 and B readings 12,16,23,27. Differences 2,1,3,2 have mean 2; sample variance (0²+(-1)²+1²+0²)/3=2/3, SD=.8165, SEM=.4082. The large spread of each group reflects block variation; analyzing paired differences captures the intended within-block comparison. This is not a claim of statistical significance without a specified inferential model.\n\nThe interactive drift comparison demonstrates how apparent condition difference depends on the difference in collection times. Vary drift slope and compare balanced timing (zero mean-time difference) with unbalanced timing. Interpret each curve using the equation above."
  ],
  [
    "precision",
    2,
    "Derivation",
    "Plan sample count and instrument quality before collecting data",
    "For independent repetitions of a stable process with repeatability standard deviation σ, the mean's standard uncertainty is σ/√n. To achieve a target standard uncertainty u_* from repetition alone, require σ²/n≤u_*². Rearrange to n≥(σ/u_*)² and round upward. This is a precision calculation, not a general hypothesis-test power calculation or an official required sample size. A pilot estimate of σ is itself uncertain, so the plan may need a justified margin.\n\nIf a common calibration uncertainty u_c remains, independent of repeat noise, the combined standard uncertainty is\n\n$$\nu_{\\rm total}^2=u_c^2+\\sigma^2/n.\n$$\n\nA finite sample count can meet target u_* only if u_*>u_c when σ>0. Then\n\n$$\nn\\ge\\left\\lceil\\frac{\\sigma^2}{u_*^2-u_c^2}\\right\\rceil.\n$$\n\nFor σ=.6 units, u_c=.2 and target .25, n≥.36/(.0625−.04)=16. A target of .15 is impossible by repetition alone. If the required measurement precision is better than the calibration floor, select a better reference or improve the model and calibration.\n\nFor two independent condition means with standard deviations σ_A,σ_B and counts n_A,n_B, variance of their difference is σ_A²/n_A+σ_B²/n_B. With a fixed total count N and equal cost per observation, continuous optimization gives n_A/n_B=σ_A/σ_B. To see this, differentiate f(n_A)=σ_A²/n_A+σ_B²/(N−n_A) and equate derivative to zero. The second derivative is positive, so the stationary point minimizes variance. Then choose feasible integer counts. This is supplementary allocation reasoning; independence, cost and variance assumptions must match the actual study.\n\nInstrument range should contain the intended response without saturation; sensitivity and resolution must be adequate relative to the effect being studied; bandwidth must resolve relevant dynamics; calibration uncertainty must support the target. A device with extremely fine readout but poor reference accuracy may not answer the question. The required resolution is tied to the effect size and uncertainty requirement, not merely the number of available digits.\n\nWhen choosing levels for a linear calibration with homoscedastic output noise, wider independent spread of reference inputs increases S_xx and reduces slope variance σ²/S_xx. However, using only extreme levels cannot reveal curvature. A useful design balances parameter precision with model checking. Interior validation points are important when the affine assumption itself is being tested. Chapter 4 derives the slope variance and Chapter 1 demonstrates indistinguishable endpoint calibrations.\n\nThe precision explorer shows the combined uncertainty falling toward a calibration floor as n increases. A successful design may reduce uncertainty more effectively by changing the dominant contribution than by increasing the sample count."
  ],
  [
    "interpretation",
    2,
    "Concept",
    "Execution, record integrity and interpretation",
    "The design is a scientific plan; execution must preserve the link between observations and the plan. Before interpreting data, verify the recorded conditions, reference identifiers, units, timestamps and missing values. Check whether intended factors were varied as planned and whether any unexpected change might invalidate comparison. Document deviations honestly. An anomalous observation is evidence that needs investigation; a point should not be deleted simply because the desired result looks better without it.\n\nData analysis should be specified in terms of the claim. If estimating a response curve, show raw points, fitted relation, residuals, parameter units and validation. If comparing conditions, report estimated difference and its uncertainty rather than merely saying the averages differ. If checking an instrument specification, compare observed discrepancies and associated uncertainty against the stated criterion with appropriate decision rules. A confidence interval around a population mean is not automatically a measurement uncertainty budget.\n\nAn experiment can give an inconclusive answer because the uncertainty interval is too large to distinguish alternatives. This does not imply the alternatives are equivalent. A conclusion of equivalence requires a justified practical margin and sufficient evidence relative to that margin; simple failure to detect a difference is not enough. This inferential distinction is enrichment, but the underlying engineering lesson is core: the resolving power of the design determines what can responsibly be concluded.\n\nFor a conceptual model validation, suppose theory predicts 1.00 unit and measured result is 1.04 with combined standard uncertainty .08. The observed difference .04 is small relative to the uncertainty. That is compatible with the model under appropriate assumptions, not proof that the theory is exactly correct. If a new result is 1.30±.02 under the same model and conditions, the discrepancy is much larger relative to the reported uncertainty, motivating investigation of model validity, reference conditions or unaccounted effects. Neither example justifies manipulating observations.\n\nFor actual laboratory work use the instructor's approved procedure, equipment, safety limits and required records. The planning exercises here use synthetic or conceptual data; they do not prescribe physical experimental steps. The official experiment list and assessment instructions must be added from the course materials when available."
  ],
  [
    "factorial",
    3,
    "Derivation",
    "Supplementary factorial illustration: identify an interaction",
    "For two factors A and B at coded levels −1 and +1, a complete balanced two-level design has four combinations. Represent the mean response by y=b₀+b_A x_A+b_B x_B+b_AB x_A x_B. The columns 1,x_A,x_B,x_Ax_B have pairwise zero inner products across all four conditions and squared norm 4. Multiply each equation by the corresponding column entry and sum. Orthogonality cancels all other terms:\n\n$$\nb_j=\\frac14\\sum_{i=1}^4 c_{ij}y_i,\n$$\n\nwhere c_ij is the relevant coded column. The main effect of A averaged over B is 2b_A, because changing x_A from −1 to +1 changes the A term by 2b_A while the interaction averages to zero over balanced B. At a fixed B level, A's effect is 2(b_A+b_AB x_B). If b_AB≠0, the effect of A depends on B.\n\nFor synthetic means y_{--}=8, y_{+-}=12, y_{-+}=10, y_{++}=18, compute b₀=(8+12+10+18)/4=12; b_A=(−8+12−10+18)/4=3; b_B=(−8−12+10+18)/4=2; b_AB=(8−12−10+18)/4=1. A's effect is 4 at B=−1 and 8 at B=+1. The difference between these effects is 4b_AB=4. This shows why one-factor-at-a-time comparisons at only one B level cannot reveal a full interaction.\n\nThe four-parameter model with only four condition means is saturated: it can reproduce all four means and leaves zero residual degrees of freedom for estimating independent repeat variation from those means alone. Replicated experimental units or an appropriate error model are needed for inference. Orthogonality of the coded design is a mathematical property; it does not prove that a real experiment is free from measurement bias, drift or uncontrolled variables.\n\nThis factorial illustration is supplementary because the official AML2060 outline specifies an introduction to experimental design, not a full advanced DOE course. ANOVA, response surfaces, fractional designs and formal optimization should be studied only as enrichment or when included in lectures. The core takeaway is to define independent factors, design meaningful comparisons, avoid confounding and plan uncertainty.\n\nUse the interaction plot: varying b_AB changes the slope of response versus A at a fixed B level. Compare the two B conditions; parallel lines indicate zero interaction in the affine coded model, while nonparallel lines indicate the A effect depends on B.",
    "Supplementary — factorial model, beyond explicitly listed introductory scope"
  ]
],
[
  [
    "confound",
    "Apparent difference under linear drift",
    "\\Delta\\bar Y=\\tau+\\gamma(\\bar t_B-\\bar t_A)+\\Delta\\bar e",
    "τ true condition effect; γ drift slope; group mean times",
    "response units",
    "additive linear drift model",
    "γ=.5, mean-time difference 2 adds 1"
  ],
  [
    "hierarchical",
    "Mean variance with units and repeats",
    "u_{\\bar Y}^2=\\sigma_A^2/m+\\sigma_e^2/(mn)",
    "m independent units; n readings/unit; σA unit variation; σe reading variation",
    "response squared",
    "independent additive hierarchical model; supporting reasoning",
    "m=5,n=10,σA=2,σe=1 gives .82"
  ],
  [
    "floor",
    "Required repeats with calibration floor",
    "n\\ge\\left\\lceil\\frac{\\sigma^2}{u_*^2-u_c^2}\\right\\rceil",
    "σ independent repeat SD; uc common SD; u* target",
    "count",
    "u*>uc; independent contributions",
    "σ=.6,uc=.2,u*=.25 gives 16"
  ],
  [
    "paired",
    "Paired comparison standard error",
    "u_{\\bar D}=s_D/\\sqrt m",
    "D paired differences; sD sample SD; m independent pairs",
    "response units",
    "independent comparable pairs",
    "sD=.8,m=4 gives .4"
  ],
  [
    "allocation",
    "Two-group allocation for equal cost",
    "n_A/n_B=\\sigma_A/\\sigma_B",
    "σA,σB group SDs; nA,nB counts",
    "dimensionless",
    "independent groups, fixed total count, continuous optimum; enrichment",
    "σA=2σB suggests twice A observations"
  ],
  [
    "factorial",
    "Orthogonal two-level coefficient",
    "b_j=\\tfrac14\\sum_i c_{ij}y_i",
    "cij coded column; yi four condition means",
    "response units",
    "balanced two-factor two-level coding; supplementary",
    "interaction coefficient 1 gives effect difference 4"
  ]
],
[
  [
    "confounded",
    "Proof",
    "Advanced",
    7,
    "For model Y=a+bX+cZ, suppose Z=2X+3 in every observation. Show why b and c cannot be separately identified.",
    "Substitute the factor relation.",
    "Y=(a+3c)+(b+2c)X. For arbitrary t choose c'=c+t,b'=b−2t,a'=a−3t; same prediction for all recorded points. Need independent factor variation."
  ],
  [
    "drift",
    "Numerical",
    "Intermediate",
    6,
    "True condition effect is 4; linear drift .3 units per run. A mean time 2, B mean time 7. Find apparent effect and balanced-design result.",
    "Use τ+γΔt.",
    "Apparent effect=4+.3(5)=5.5. Equal mean times eliminate linear drift term under this model, giving 4."
  ],
  [
    "replication",
    "Conceptual",
    "Intermediate",
    5,
    "One specimen is observed 100 times, ten specimens once each in another design. Can the first design estimate specimen-to-specimen variation?",
    "Identify experimental unit.",
    "No: repeated readings of one specimen can estimate within-specimen repeatability under stable conditions, not between-specimen variation. Independent units are required for the latter."
  ],
  [
    "hierarchical",
    "Numerical",
    "Advanced",
    7,
    "m=4 units,n=9 readings each; σA=2,σe=3. Find variance of grand mean and compare doubling n versus doubling m.",
    "Use variance decomposition.",
    "Original 4/4+9/36=1.25. Doubling n gives 1+.125=1.125. Doubling m gives .5+.125=.625. Unit variation dominates."
  ],
  [
    "paired",
    "Numerical",
    "Intermediate",
    6,
    "Four paired differences are 1,3,2,2. Find mean and estimated standard error.",
    "Compute sample variance then divide SD by √4.",
    "Mean 2; centered squares 1+1=2; s²=2/3, SEM=√(2/3)/2=.40825."
  ],
  [
    "precision",
    "Numerical",
    "Advanced",
    6,
    "Repeat SD .8, shared calibration SD .3, target .4. Find minimum repeats and explain target .25.",
    "Solve .64/n+.09≤.16.",
    "n≥.64/.07=9.1429, so 10. Target .25 below calibration floor .3 is impossible by repetition alone."
  ],
  [
    "validation",
    "Experimental interpretation",
    "Advanced",
    6,
    "A calibration fits 2 endpoint readings exactly. Propose a conceptual validation plan to assess linearity without assuming the conclusion.",
    "Include independent interior reference observations and uncertainty.",
    "Choose independent reference levels across range including interior, retain raw readings, compare output/input-referred residuals with uncertainty and tolerance. Repetition and conditions should address variability; endpoint fit alone is not validation."
  ],
  [
    "factorial",
    "Derivation",
    "Advanced",
    8,
    "Supplementary: coded two-factor means 5,9,7,15 in order --,+-,-+,++. Compute b0,bA,bB,bAB and A effects.",
    "Use orthogonal coded column sums.",
    "b0=9,bA=3,bB=2,bAB=1. A effects 4 at B=−1,8 at B=+1. Four means fit four coefficients exactly, no residual df from these alone."
  ],
  [
    "conclusion",
    "Conceptual",
    "Advanced",
    5,
    "An experiment does not resolve a predicted .1 mm difference because uncertainty is .3 mm. Does that establish equality?",
    "Distinguish absence of evidence from equivalence.",
    "No. The design may lack resolving power. Report inconclusive comparison under stated uncertainty, improve measurement or design if needed; equivalence requires justified margin and evidence."
  ],
  [
    "protocol",
    "Engineering application",
    "Advanced",
    8,
    "Outline a conceptual design to determine whether a sensor's slope depends on an environmental variable. Include records and analysis, without physical setup instructions.",
    "Vary reference and environmental levels independently; distinguish calibration and validation.",
    "Specify response and reference, choose levels that separate input and environmental effects, plan independent repetitions/ordering and reference uncertainty, record raw indications, units, conditions and calibration IDs. Compare fitted sensitivities and validation residuals under stated uncertainty and assumptions."
  ]
],
[[1,"Apparent condition effect under drift","Drift slope (units/run)",0,1,0.05,0.5,-4,4,-2,6,(t,a)=>2+a*t,"Mean time B minus A","Apparent response difference","True condition effect fixed at 2. At zero mean-time difference, linear drift cancels; otherwise apparent effect shifts."],
[1,"Replication versus repeat readings","Unit-to-unit SD",0,3,0.1,2,1,30,0,2,(n,a)=>Math.sqrt(a*a/5+1/(5*n)),"Readings per unit","Grand mean SD","Five independent units; repeat SD=1. More readings cannot remove the unit-level floor."],
[2,"Calibration floor in precision planning","Common calibration SD",0,0.6,0.05,0.2,1,100,0,1,(n,a)=>Math.sqrt(.36/n+a*a),"Independent repeats n","Combined standard uncertainty","Repeat SD .6. Compare target with asymptotic floor; when target is below floor no repeat count is sufficient."],
[3,"Factor interaction at B=+1","Interaction coefficient",-2,2,0.1,1,-1,1,5,20,(x,a)=>14+(3+a)*x,"Coded factor A","Predicted response","Supplementary model b0=12,bA=3,bB=2. For B=+1 the slope is 3+bAB; at B=−1 it is 3−bAB. Vary interaction to see how one factor's effect depends on the other."]],
[
  "Define claim, response, measurand, factors, nuisance variables and experimental unit.",
  "Independent variation is required for identifiable effects; repetition cannot remove confounding.",
  "Distinguish repeated readings, independent replication, randomization and blocking.",
  "Plan precision with shared uncertainty and realistic sample counts; validate independently.",
  "Preserve records and justify conclusions relative to uncertainty, not preferred results.",
  "Factorial and advanced DOE models are supplementary unless prescribed."
]);
