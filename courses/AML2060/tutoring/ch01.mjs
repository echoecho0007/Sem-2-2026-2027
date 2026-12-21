import {lessons as coreLessons} from './ch01-lessons.mjs';
import {exercises} from './ch01-practice.mjs';
import {figures,labs} from './ch01-visuals.mjs';
export {exercises,figures,labs};
// Preserve the original chapter section and block identities. New additions use stable IDs.
export const lessons=[
 ...coreLessons.map(l=>({...l,scope:l.id==='tutor-measurand-model'?'Core measurand definitions; supplementary identifiability reasoning':l.scope})),
 {id:'tutor-loading-schematic',section:8,kind:'diagram',value:'courses/AML2060/assets/equivalent-loading.svg'},
 {id:'tutor-traceability-schematic',section:11,kind:'diagram',value:'courses/AML2060/assets/traceability-chain.svg'}
];
const f=(id,name,tex,variables,units,conditions,example)=>({id:'aml2060-foundations-'+id,name,tex,variables,units,conditions,example});
export const formulas=[
 f('inverse-local','Input-referred local increment',String.raw`\delta x\approx\frac{\delta y}{h'(x)}`,'δx input increment; δy output increment; h′ local sensitivity','input units','differentiable response with nonzero local slope; small increments','h(x)=0.1x² V, x=2 mm, δy=.01 V gives δx≈.025 mm'),
 f('loading-minimum','Minimum meter input resistance',String.raw`R_m\ge R_s(\varepsilon^{-1}-1)`,'Rm meter resistance; Rs source resistance; ε maximum fractional loading deviation','Ω','ideal linear resistive equivalent circuit; nonzero source voltage; 0<ε<1','Rs=10 kΩ and ε=.001 requires Rm≥9.99 MΩ'),
 f('chain-rule','Cascaded sensitivity',String.raw`\frac{dy}{dx}=\frac{dy}{dR}\frac{dR}{dx}`,'x physical input; R intermediate resistance; y output','output/input','differentiable single-path response; other inputs held fixed','2 V/Ω and .01 Ω/mm give .02 V/mm'),
 f('mechanical-load','Static mechanical loading',String.raw`\frac{x}{x_0}=\frac{k_s}{k_s+k_p}`,'x loaded displacement; x0 unloaded displacement; ks source stiffness; kp probe stiffness','dimensionless; stiffness N/m or N/mm consistently','linear elastic model, static equilibrium, zero probe reference','ks=20 N/mm and kp=1 N/mm gives x/x0=20/21'),
 f('cross-sensitivity','Inverse temperature correction',String.raw`\hat F=\frac{y-c(T-T_0)}b`,'F force; y voltage; b force sensitivity; c temperature sensitivity; T0 reference temperature','N','affine cross-sensitivity model with nonzero b and independently known temperature','y=.52 V, c=.012 V/K, ΔT=10 K, b=.005 V/N gives 80 N'),
 f('validation-deviation','Input-space validation deviation',String.raw`\hat x-x^*=\frac{y^*-(a+bx^*)}{b}`,'x* reference input; y* observed output; a offset; b sensitivity','input units','affine inverse, nonzero slope, validated conditions','output residual −.04 V with slope .11 V/mm gives −.364 mm'),
 f('zero-gain-deviation','Separate zero and gain deviation',String.raw`\hat x-x=\frac{\delta a}{b}+\frac{\delta b}{b}x`,'δa change in offset; δb change in slope; a,b nominal calibration','input units','actual and nominal response affine; b nonzero','b=.1 V/mm, δa=.04 V, δb=.002 V/mm gives .4+.02x mm'),
 f('hysteresis','Maximum observed hysteresis percentage',String.raw`H=100\frac{\max_i|y_i^{\uparrow}-y_i^{\downarrow}|}{Y_{\mathrm{span}}}\%`,'ascending and descending readings paired at reference input i; Yspan specified output span','percent','same input and conditions, positive output span; observed points only','difference .12 V over 1.9 V span gives 6.32%')
];
export const revision=[
 'Define the measurand (quantity, location, direction, timing and conditions), then identify the forward model and any interfering quantities.',
 'Distinguish direct/indirect, static/dynamic and comparison/null classifications. Every measurement has an implicit model.',
 'Range is an interval; span is its width. Sensitivity is a derivative, not resolution. Nonlinearity requires a specified reference line. Hysteresis is history-dependent; drift is time-dependent.',
 'For a full-scale error specification, use the explicitly stated full-scale denominator. A display increment is not a complete measurement uncertainty.',
 'Trace sensing, conversion, conditioning, transmission and presentation. Cascaded local sensitivities multiply when other inputs remain fixed.',
 'For an ideal resistive source, the fractional voltage loading reduction is 1/(1+Rm/Rs); for the simple mechanical model the reduction is kp/(ks+kp). Check limits and assumptions.',
 'Calibration relates indications to references. Adjustment changes indications. Verification assesses requirements. Traceability links a result to a reference with documented uncertainty contributions.',
 'Two reference points identify an affine line, not arbitrary response curvature. Invert y=a+bx only for b≠0 and within validated conditions.',
 'Distinguish residuals from uncertainty; preserve the sign and units when converting output residual to input deviation.',
 'Retain raw measurements, units, acquisition order and conditions; plot reference input against indication for calibration; show residuals separately.',
 'Supplementary insight: inverse existence does not imply good conditioning. Independent measurements resolve confounding only if their sensitivities are sufficiently distinct.'
];
export const sourceMap=[
 {topics:['measurand','classifications','range and sensitivity','accuracy/precision','hysteresis'],reference:'Holman 7e §2.2 (printed pp. 5–6); Nakra 4e Ch. 1 and static characteristics in Ch. 2'},
 {topics:['calibration','standards','units','measurement chain'],reference:'Holman 7e §§2.3–2.6 (sections begin at printed pp. 6, 7, 11, 14); Nakra 4e §§1.2–1.3, 1.6 per supplied study map'},
 {topics:['data presentation','residual interpretation'],reference:'Holman 7e §§3.16–3.18 (printed pp. 106, 107, 123 section starts); Nakra 4e preface notes graphical analysis is moved to its online learning resource'},
 {topics:['loading','cross-sensitivity','conditioning'],reference:'Original conceptual derivations; Holman 7e §§2.6, 2.10 and Nakra 4e Chs. 1–2 as background; no claim that these exact examples occur in the references'},
 {topics:['linear identifiability','conditioning of the inverse'],reference:'Supplementary original mathematical reasoning, not explicitly named in syllabus'}
];
