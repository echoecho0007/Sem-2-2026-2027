// Explicit, reviewed chapter boundaries. Original block indices remain stable.
export const modules=[{title:'Ordinary differential equations',start:0,end:3},{title:'Probability theory',start:3,end:7},{title:'Conservation laws and PDE foundations',start:7,end:10},{title:'Analytical PDE solution methods',start:10,end:12},{title:'Integral transform methods',start:12,end:14}];
const sections=[
[[0,'Prerequisites and foundations'],[3,'Separation theorem and proof'],[7,'Initial-value example'],[10,'Cooling model and exam checks']],
[[0,'Overview'],[4,'Exactness theorem'],[8,'Worked example: potential'],[9,'Integrating factors'],[11,'Linear equations'],[14,'Bernoulli reduction and application']],
[[0,'Overview'],[4,'Characteristic polynomial'],[9,'Nonhomogeneous equations and resonance'],[11,'Variation of parameters'],[15,'Mechanical model and higher order']],
[[0,'Overview'],[4,'Counting methods'],[8,'Probability axioms and inclusion-exclusion'],[13,'Worked probability examples']],
[[0,'Overview'],[4,'Conditional probability and chain rule'],[8,'Total probability and Bayes'],[11,'Independence and conditional independence']],
[[0,'Overview'],[4,'PMF and CDF'],[7,'Expectation and variance'],[11,'Bernoulli and binomial laws'],[13,'Poisson law and extensions']],
[[0,'Overview'],[4,'Density, CDF and moments'],[8,'Uniform and exponential laws'],[11,'Normal distribution'],[13,'Worked example and transformations']],
[[0,'Overview'],[4,'Fields and vector calculus'],[8,'Integral and local balance'],[14,'Constitutive laws'],[17,'Tank and thermal models']],
[[0,'Overview'],[4,'PDE classification'],[9,'String model and traveling waves'],[13,'Initial-value wave solution'],[16,'Heat modes and energy identities']],
[[0,'Overview'],[4,'Boundary data and well-posedness'],[8,'Harmonic functions and steady rods'],[13,'Green identity and uniqueness'],[18,'Maximum principle and disk example']],
[[0,'Overview'],[5,'Dirichlet eigenvalue problem'],[10,'Orthogonality and heat series'],[14,'Worked modal examples'],[16,'Neumann and wave solutions'],[21,'Boundary lifting and exam checks']],
[[0,'Overview'],[4,'Orthogonal basis and coefficients'],[12,'Projection and convergence'],[17,'Symmetry and worked examples'],[23,'Half-range expansions'],[27,'Complex Fourier series']],
[[0,'Overview'],[4,'Definition and Fourier series limit'],[8,'Transform properties'],[14,'Pulse and Gaussian transforms'],[18,'Half-line transforms'],[21,'Whole-line heat and Plancherel']],
[[0,'Overview'],[4,'Definition, existence and basic pairs'],[10,'Derivative, integral and shift rules'],[18,'Inversion and ODEs'],[22,'Delayed forcing and convolution'],[27,'Half-line heat equation']]
];
export function chapterSections(chapter,index){return sections[index].map(([start,title],j)=>({id:chapter.id+'-s'+start,title,items:chapter.blocks.slice(start,sections[index][j+1]?.[0]??chapter.blocks.length).map((b,k)=>({...b,id:chapter.id+'-b'+(start+k)})).filter(b=>b.kind!=='quiz')})).filter(s=>s.items.length)}
export function componentType(value){if(/^(exam|final exam)/i.test(value))return 'Exam tip';if(/^(worked|harder|resonant|ode worked|delayed forcing|higher-order|example)/i.test(value))return 'Worked example';if(/proof[.:]|^proof:|^conversely/i.test(value.slice(0,90)))return 'Proof';if(/theorem|identity/i.test(value.split(/[.:]/)[0]))return 'Theorem';if(/^(engineering|mechanical model|heat model|wave model)/i.test(value))return 'Engineering application';if(/derivation/i.test(value.split(/[.:]/)[0]))return 'Derivation';if(/^(prerequisite|objective)/i.test(value))return 'Learning objectives';return 'Concept';}
