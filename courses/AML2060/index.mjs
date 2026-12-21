import ch02 from './tutoring/ch02.mjs';
import ch03 from './tutoring/ch03.mjs';
import ch04 from './tutoring/ch04.mjs';
import ch05 from './tutoring/ch05.mjs';
import ch06 from './tutoring/ch06.mjs';
import ch07 from './tutoring/ch07.mjs';
import ch08 from './tutoring/ch08.mjs';
import ch09 from './tutoring/ch09.mjs';
import ch10 from './tutoring/ch10.mjs';
import ch11 from './tutoring/ch11.mjs';
import {diagrams} from './tutoring/diagrams.mjs';
import {groups as cumulative} from './tutoring/cumulative.mjs';
import * as ch01 from './tutoring/ch01.mjs';
import {remaining} from './remaining.mjs';
// Original course content; incomplete draft, not a release.
const course = {
  "code": "AML2060",
  "title": "Experimental Methods",
  "credits": 4,
  "ltp": [
    3,
    0,
    2
  ],
  "components": [
    "LEC",
    "LAB"
  ],
  "instructor": null,
  "instructorCandidate": "Murali Raman Cholemari",
  "instructorStatus": "semester assignment unverified",
  "source": "https://curriculum.iitd.ac.in/coursesbyau.php?au=AM",
  "theme": {
    "accent": "#159f98",
    "cover": "courses/AML2060/assets/cover.svg"
  },
  "syllabus": [
    {
      "id": "aml2060-foundations",
      "title": "Foundations of experimental measurement",
      "reading": "H 2.2–2.6, 3.16–3.18; N 1.2–1.3, 1.6",
      "order": 1,
      "status": "initial-content-review-required"
    },
    {
      "id": "aml2060-errors",
      "title": "Experimental errors and uncertainty propagation",
      "reading": "H 3.2–3.5; N 2.1–2.3",
      "order": 2,
      "status": "not-authored"
    },
    {
      "id": "aml2060-statistics",
      "title": "Central tendency, dispersion and statistical description",
      "reading": "N 23.1–23.5; H 3.6–3.9, 3.14",
      "order": 3,
      "status": "not-authored"
    },
    {
      "id": "aml2060-regression",
      "title": "Least squares, linear regression and data representation",
      "reading": "H 3.11–3.18",
      "order": 4,
      "status": "not-authored"
    },
    {
      "id": "aml2060-probability",
      "title": "Theory of errors and probability distributions",
      "reading": "H 3.7–3.10; N 24.1–24.4, 24.8–24.9",
      "order": 5,
      "status": "not-authored"
    },
    {
      "id": "aml2060-dynamics",
      "title": "Dynamic behaviour and modelling of instruments",
      "reading": "N 3.1–3.5, 3.7; H 2.7–2.9",
      "order": 6,
      "status": "not-authored"
    },
    {
      "id": "aml2060-transducers",
      "title": "Measurement devices, transducers and intermediate elements",
      "reading": "N 1.2–1.3, 4–5; H 4",
      "order": 7,
      "status": "not-authored"
    },
    {
      "id": "aml2060-mechanical",
      "title": "Displacement, force, torque and power measurement",
      "reading": "H 5, 10; N 8–10",
      "order": 8,
      "status": "not-authored"
    },
    {
      "id": "aml2060-thermal-fluid",
      "title": "Temperature, pressure and flow-rate measurement",
      "reading": "H 6–8; N 11–13",
      "order": 9,
      "status": "not-authored"
    },
    {
      "id": "aml2060-design",
      "title": "Introduction to design of experiments",
      "reading": "H 16.1–16.4",
      "order": 10,
      "status": "not-authored"
    },
    {
      "id": "aml2060-daq",
      "title": "Analog-to-digital converters and data acquisition systems",
      "reading": "H 14.2–14.6; N 5.5, 6.7, 20",
      "order": 11,
      "status": "not-authored"
    }
  ],
  "chapters": [
    {
      "id": "aml2060-foundations",
      "title": "Foundations of experimental measurement",
      "source": "Supplied AML2060 course plan, Module 1; Holman 7e §§2.2–2.6, 3.16–3.18; Nakra 4e §§1.2–1.3, 1.6, 2.3",
      "blocks": [
        {
          "kind": "text",
          "type": "Learning objectives",
          "value": "Prerequisites: dimensional consistency, elementary algebra, slopes, and reading graphs. By the end of this chapter you should be able to specify a measurand, distinguish direct from indirect and static from dynamic measurements, trace information through a measurement chain, derive a linear calibration, interpret sensitivity and resolution, identify loading and environmental influences, and present a dataset without implying unjustified precision."
        },
        {
          "kind": "text",
          "type": "Concept",
          "value": "An engineering model predicts relations between physical quantities; measurement provides evidence with which those predictions can be confronted. A sensor does not deliver the true value directly. It produces an observable response affected by the measurand, its own construction, its operating conditions and the means used to read it. Consequently a displayed number alone cannot establish measurement quality. For example, measuring the displacement of a deflecting beam is not equivalent to measuring the force on the beam unless a mechanical model and its assumptions have been established. A measurement must specify the quantity, reference conditions, units and uncertainty."
        },
        {
          "kind": "text",
          "type": "Definition",
          "value": "A measurand is the particular quantity intended to be measured. Specify it precisely: for example, the mean temperature of a body at a specified time and location is not interchangeable with the temperature of its surface. A measurement result estimates the measurand. A reference value is a value assigned through a reference procedure or standard; it is not necessarily exact. The difference between indication and reference can be investigated using calibration. Uncertainty characterizes doubt about the assigned value, not merely the number of digits on a display."
        },
        {
          "kind": "text",
          "type": "Concept",
          "value": "Direct measurement uses a calibrated indication of the target quantity, such as a ruler reading length. Indirect measurement computes it from measured inputs, such as density from mass and volume. Both depend on calibration and models. Static measurement treats the measurand as constant over the measurement interval. Dynamic measurement explicitly accounts for changes with time. This classification is relative to the instrument bandwidth: a slowly changing temperature can be quasi-static for a fast sensor and dynamic for a slow one. Repeating a reading does not make a dynamically distorted instrument accurate."
        },
        {
          "kind": "text",
          "type": "Definition",
          "value": "Range describes the allowed input interval, whereas span is the difference between its endpoints. Sensitivity is the slope of the input-output characteristic at a specified operating point. Resolution is the smallest distinguishable change under stated conditions; it is not accuracy. Repeatability concerns variation under essentially unchanged conditions. Reproducibility concerns variation when specified conditions change, such as operator or instrument."
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}\\text{span}&=x_{\\max}-x_{\\min}\\\\S(x)&=\\frac{dy}{dx}\\end{aligned}"
        },
        {
          "kind": "text",
          "type": "Concept",
          "value": "The measurement chain separates physical sensing from information presentation. A primary sensing element responds to the physical input; conversion changes the form of the signal; conditioning may amplify or filter it; transmission carries it; presentation or storage makes the result available. These are functional roles, not necessarily separate pieces of hardware. A resistive displacement transducer may convert motion to resistance, a bridge converts resistance variation to voltage, and a digital acquisition system records voltage. The inverse calibration then converts voltage to displacement. The input and output need not share dimensions."
        },
        {
          "kind": "diagram",
          "value": "courses/AML2060/assets/measurement-chain.svg"
        },
        {
          "kind": "text",
          "type": "Concept",
          "value": "A sensor can disturb the quantity that it measures. This is loading, not simply random scatter. For a voltage source represented by an ideal source voltage and series resistance, connecting a meter of finite input resistance creates a voltage divider. The meter reads the loaded voltage. The effect vanishes only in the limit of infinite meter resistance relative to source resistance. Similar effects arise when a temperature sensor changes local heat transfer or a displacement probe deforms a compliant specimen. Choose a measurement principle whose interaction is small enough for the required uncertainty."
        },
        {
          "kind": "math",
          "value": "\\begin{aligned}I&=\\frac{V_s}{R_s+R_m}\\\\V_m&=IR_m=\\frac{R_m}{R_s+R_m}V_s\\\\\\frac{V_m-V_s}{V_s}&=-\\frac{R_s}{R_s+R_m}\\end{aligned}"
        },
        {
          "kind": "text",
          "type": "Worked example",
          "value": "For a source of \\(V_s=5\\,\\mathrm V\\), \\(R_s=10\\,\\mathrm{k}\\Omega\\) and meter \\(R_m=1\\,\\mathrm{M}\\Omega\\), the indicated voltage is \\(5(1000/1010)=4.9505\\,\\mathrm V\\). The relative loading deviation is about −0.9901%. If the tolerance is 0.1%, the meter is inadequate even if its display resolves microvolts. Loading must be accounted for independently of resolution."
        },
        {
          "kind": "text",
          "type": "Definition",
          "value": "Calibration establishes a relation between reference inputs and instrument indications under stated conditions. It does not necessarily adjust the instrument. A calibration report should identify the reference, range, conditions, measured readings and uncertainty; future application assumes those conditions remain appropriate. An affine calibration is a useful model when the response is nearly linear over a restricted interval. Its intercept describes zero offset and its slope describes sensitivity. Do not force the line through the origin unless physical reasoning and calibration data justify it."
        },
        {
          "kind": "math",
          "value": "y=a+bx,\\qquad b=\\frac{y_2-y_1}{x_2-x_1},\\qquad a=y_1-bx_1"
        },
        {
          "kind": "text",
          "type": "Derivation",
          "value": "For two distinct reference points, subtract the first calibration equation \\(y_1=a+bx_1\\) from the second \\(y_2=a+bx_2\\). The intercept cancels. Dividing by \\(x_2-x_1\\) gives the slope; substituting back gives the intercept. For a nonzero slope the inverse calibration is unique within the model. With three or more noisy points the two-point formula generally depends on the chosen pair; a least-squares fit addresses this problem in Chapter 4."
        },
        {
          "kind": "math",
          "value": "\\hat{x}=\\frac{y-a}{b},\\qquad b\\ne0"
        },
        {
          "kind": "text",
          "type": "Worked example",
          "value": "Synthetic calibration: a displacement sensor gives 0.20 V at 0 mm and 2.20 V at 10 mm. Its slope is 0.20 V/mm and its offset is 0.20 V. At 1.34 V the inferred displacement is (1.34−0.20)/0.20 = 5.70 mm. At an independent reference displacement of 5.00 mm it indicates 1.22 V rather than 1.20 V: the corresponding residual in input units is 0.10 mm. The residual is evidence about the fit, not by itself a complete uncertainty estimate. Outside 0–10 mm the calibration is unverified."
        },
        {
          "kind": "text",
          "type": "Concept",
          "value": "Accuracy describes closeness to an appropriate reference; precision describes agreement among repeated indications. A tightly clustered set of readings can all be displaced by a fixed offset. An instrument can also have a small average deviation but poor repeatability. A digital indication changes in discrete increments; a display step Δ does not imply that the physical signal is known within Δ/2 unless ideal rounding and the absence of other errors are assumed. The next two chapters develop quantitative error and statistical descriptions."
        },
        {
          "kind": "text",
          "type": "Concept",
          "value": "A useful experimental table contains a separate column for each measured or calculated variable, with units in the heading. Retain raw readings rather than overwriting them with corrected readings; record the calibration equation and correction separately. Choose axes from the physical relationship under investigation. A scatter plot is preferable to joining independent calibration readings by lines that suggest unmeasured interpolation. Add a fitted line only after specifying the fitting method; residual plots help reveal curvature and drift. Use significant figures that communicate supported precision, and avoid premature rounding during calculations."
        },
        {
          "kind": "text",
          "type": "Worked example",
          "value": "Synthetic repeated length readings in mm: 10.02, 10.03, 10.01, 10.02. Their arithmetic mean is 10.02 mm and range is 0.02 mm. If the reference is 10.00 mm, the mean indication is 0.02 mm higher. Neither the mean nor the range alone establishes the complete uncertainty of the result. Reference uncertainty, calibration and environmental effects still matter. Label this dataset as synthetic; never substitute it for actual recorded laboratory measurements."
        },
        {
          "kind": "text",
          "type": "Exam tip",
          "value": "When selecting an instrument, begin with the physical measurand, expected range, required time response and allowable uncertainty. Then choose the transduction principle and evaluate sensitivity, resolution, loading, calibration and environmental effects. A higher sensitivity is not always better: it may reduce usable range or amplify disturbances. Extrapolation, confusing resolution with accuracy, omitting units and treating repeated measurements as a cure for bias are common mistakes."
        },
        {
          "kind": "text",
          "type": "Reference",
          "value": "Core reading: Holman, Experimental Methods for Engineers, 7th ed., §§2.2–2.6 and 3.16–3.18; Nakra and Chaudhry, Instrumentation, Measurement and Analysis, 4th ed., §§1.2–1.3, 1.6 and 2.3. Doebelin 4th ed., chapter 2, is a supplementary functional-system reference, not the prescribed sixth edition. These original notes follow Module 1 in the supplied study plan. Exact instrument lists, lab procedures and instructor conventions await confirmation."
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Original numerical problem: a displacement sensor reads 0.4 V at 0 mm and 3.4 V at 15 mm. Infer displacement at 2.1 V.\",\"answer\":\"Slope = (3.4−0.4)/15 = 0.2 V/mm. Inverse calibration gives (2.1−0.4)/0.2 = 8.5 mm.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Original derivation: derive the minimum meter resistance needed to limit the relative voltage loading deviation to 0.1%.\",\"answer\":\"Require Rs/(Rs+Rm) ≤ 0.001. Thus Rm ≥ 999 Rs. Equality gives precisely 0.1% deviation in the ideal divider model.\"}"
        },
        {
          "kind": "quiz",
          "value": "{\"question\":\"Original conceptual problem: explain why four identical readings cannot establish accuracy.\",\"answer\":\"Identical indications support repeatability only at the observed resolution. A fixed calibration offset or loading effect could shift every reading from the reference.\"}"
        }
      ],
      "formulas": [
        {
          "id": "aml2060-foundations-f1",
          "name": "Input span",
          "tex": "x_{\\max}-x_{\\min}",
          "variables": "xmax and xmin: upper and lower input limits",
          "units": "same unit as input",
          "conditions": "specified calibrated input range",
          "example": "2–12 mm gives a 10 mm span"
        },
        {
          "id": "aml2060-foundations-f2",
          "name": "Local static sensitivity",
          "tex": "S=\\frac{dy}{dx}",
          "variables": "y: output; x: input",
          "units": "output unit / input unit",
          "conditions": "differentiable static characteristic at operating point",
          "example": "2 V change over 10 mm gives 0.2 V/mm for a linear sensor"
        },
        {
          "id": "aml2060-foundations-f3",
          "name": "Affine calibration",
          "tex": "b=\\frac{y_2-y_1}{x_2-x_1},\\quad a=y_1-bx_1",
          "variables": "a: offset; b: slope; x: reference input; y: indication",
          "units": "a in output units; b in output/input units",
          "conditions": "distinct input points, linear model within calibrated interval",
          "example": "0.2 V at 0 mm and 2.2 V at 10 mm gives a=0.2 V and b=0.2 V/mm"
        },
        {
          "id": "aml2060-foundations-f4",
          "name": "Inverse calibration",
          "tex": "\\hat{x}=\\frac{y-a}{b}",
          "variables": "x̂: inferred input; y: indication; a: offset; b: sensitivity",
          "units": "input units",
          "conditions": "nonzero slope; valid calibration range",
          "example": "1.34 V with offset 0.2 V and slope 0.2 V/mm gives 5.7 mm"
        },
        {
          "id": "aml2060-foundations-f5",
          "name": "Voltage loading deviation",
          "tex": "\\frac{V_m-V_s}{V_s}=-\\frac{R_s}{R_s+R_m}",
          "variables": "Vm: meter voltage; Vs: unloaded source voltage; Rs: source resistance; Rm: meter resistance",
          "units": "dimensionless; resistances in Ω",
          "conditions": "linear resistive source model; Vs nonzero",
          "example": "Rs=10 kΩ and Rm=1 MΩ gives −0.9901%"
        }
      ],
      "shortNotes": "Specify the measurand and conditions. Direct/indirect and static/dynamic are separate classifications. Range is an interval; span is its width; sensitivity is the local slope; resolution is a distinguishable increment. Trace sensing → conversion → conditioning → recording. Calibration establishes an input-output relation, not automatic adjustment. For y=a+bx, invert only for b≠0 within the validated range. A finite meter resistance loads a source; relative loading is −Rs/(Rs+Rm). Record raw data, units, calibration and residuals. Repeatability does not prove accuracy."
    }
  ],
  "sections": [
    [
      [
        0,
        "Measurand and classification"
      ],
      [
        4,
        "Instrument characteristics and measurement chain"
      ],
      [
        8,
        "Loading and interaction"
      ],
      [
        11,
        "Calibration and inverse measurement"
      ],
      [
        16,
        "Data presentation and interpretation"
      ]
    ]
  ],
  "modules": [
    {
      "title": "Experimental analysis",
      "start": 0,
      "end": 1
    }
  ],
  "practiceMeta": [
    [
      [
        "Numerical",
        "Foundation",
        3,
        "Compute the slope first, then invert."
      ],
      [
        "Derivation",
        "Intermediate",
        5,
        "Bound the magnitude of the fractional loading deviation."
      ],
      [
        "Conceptual",
        "Intermediate",
        3,
        "Distinguish repeatability and bias."
      ]
    ]
  ]
};

course.visualizations=[['Linear calibration curve','Sensitivity (V/mm)',0.1,0.5,0.025,0.2,0,10,0,5.5,(x,b)=>0.2+b*x,'Displacement (mm)','Voltage (V)','Simulated affine sensor with fixed 0.2 V offset. Change sensitivity and observe how the slope changes. Input displacement is limited to the modeled 0–10 mm range.']];
course.firstLabSection=[3];
course.revisionGuides=[['Identify measurand, reference and operating conditions.','Distinguish range, span, resolution, sensitivity and accuracy.','Check loading before interpreting a reading.','Use the inverse calibration only in its validated interval.','Keep raw data and residuals distinct from corrections.']];

for (const r of remaining) {
  const syllabus=course.syllabus.find(s=>s.id===r.id);
  if (!syllabus) throw Error('Missing syllabus mapping '+r.id);
  syllabus.status='authored-depth-review-required';
  course.chapters.push({id:r.id,title:syllabus.title,source:'Supplied AML2060 textbook-mapped plan; '+syllabus.reading,blocks:r.blocks,formulas:r.formulas,shortNotes:r.shortNotes});
  course.sections.push(r.sections);
  course.practiceMeta.push(r.meta);
  course.visualizations.push(r.spec);
  course.firstLabSection.push(1);
  course.revisionGuides.push(r.guide);
}
course.modules=[{title:'Measurement and experimental data',start:0,end:5},{title:'Instrument dynamics and sensing',start:5,end:7},{title:'Engineering measurement applications',start:7,end:9},{title:'Experiment design and digital acquisition',start:9,end:11}];
course.figures=course.visualizations.map((s,i)=>{
  const [title,param,min,max,step,initial,x0,x1,y0,y1,fn,xlabel,ylabel,caption,mode]=s;
  return [{section:Math.min(1,course.sections[i].length-1),title,x0,x1,y0,y1,xlabel,ylabel,caption:'Synthetic model comparison. '+caption,mode,series:[{label:param+' = '+initial,fn:x=>fn(x,initial)},{label:param+' = '+max,fn:x=>fn(x,max)}]}];
});
// Expand the existing sections without changing their IDs or baseline blocks.
const tutoring=[ch01,ch02,ch03,ch04,ch05,ch06,ch07,ch08,ch09,ch10,ch11];
course.lessons=tutoring.map(t=>[...t.lessons]);
course.exercises=tutoring.map(t=>[...t.exercises]);
course.additionalLabs=tutoring.map(t=>[...t.labs]);
for(const [i,t] of tutoring.entries()){
 course.figures[i].push(...t.figures);
 course.chapters[i].formulas.push(...t.formulas);
 course.revisionGuides[i].push(...t.revision);
 course.chapters[i].shortNotes += '\n\n'+t.revision.join('\n');
 course.chapters[i].references=t.sourceMap;
 course.syllabus[i].status='expanded-tutoring-authored-review-required';
}
for(const [n,section,id,value] of diagrams){
 const i=n-1;
 course.lessons[i].push({id,section:course.sections[i][section][0],kind:'diagram',value});
}
course.cumulativeRevision=cumulative.map(g=>({end:g.end,title:g.title,review:g.review,questionIds:g.questions.map(q=>'cumulative-'+g.end+'-'+q[0])}));
for(const g of cumulative){
 const i=g.end-1,start=course.sections[i].at(-1)[0];
 course.lessons[i].push({id:'cumulative-'+g.end,section:start,kind:'component',type:'Revision',title:g.title,scope:'Cumulative revision of earlier chapters',blocks:g.review.map(value=>({kind:'text',value}))});
 course.revisionGuides[i].push(g.title,...g.review);
 course.exercises[i].push(...g.questions.map(([id,marks,question,hint,answer])=>({id:'cumulative-'+g.end+'-'+id,type:'Cumulative practice',difficulty:'Advanced',marks,question,hint,answer})));
}
course.contentStatus='All eleven chapters have expanded tutoring content. Original examples, interactive models and cumulative practice; final academic and native-device acceptance pending.';
export default course;
