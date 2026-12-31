import raw01 from './ch01.mjs';import raw02 from './ch02.mjs';import raw03 from './ch03.mjs';import raw04 from './ch04.mjs';import raw05 from './ch05.mjs';import raw06 from './ch06.mjs';import raw07 from './ch07.mjs';import raw08 from './ch08.mjs';import raw09 from './ch09.mjs';import raw10 from './ch10.mjs';import raw11 from './ch11.mjs';
import assessments from './assessment.mjs';
import {artifactConfigs,renderArtifact} from './artifacts.mjs';
import {diagramFor} from './diagrams.mjs';
export const transcripts=[raw01,raw02,raw03,raw04,raw05,raw06,raw07,raw08,raw09,raw10,raw11];
export const artifactRegistry=new Map();
const legacyMapping=[
 {'2':0,'3':10,'4':16,'5':24,'9':35,'10':42},
 {'1':0,'2':13,'6':22,'8':39,'9':44,'11':52},
 {'1':0,'4':14,'9':24,'8':40,'17':50},
 {'1':0,'5':11,'11':21,'18':28,'15':37,'14':46},
];
const extraFigures=[
 {'1':['passive-sign.svg'],'5':['resistor-iv.svg']},
 {'1':['dc-topology.svg'],'2':['dc-kirchhoff.svg'],'4':['dc-equivalents.svg'],'5':['dc-divider.svg'],'6':['dc-two-node.svg'],'7':['dc-mesh.svg'],'11':['dc-star-delta.svg'],'12':['dc-power-match.svg']},
 {'2':['trans-elements.svg'],'3':['trans-energy.svg'],'4':['trans-combinations.svg'],'9':['trans-rc-rl.svg','trans-rc-response.svg'],'13':['trans-rl-response.svg'],'17':['trans-mutual.svg']},
 {'4':['ac-phase.svg'],'5':['ac-phasor.svg'],'12':['ac-rlc.svg'],'15':['ac-resonance.svg'],'19':['ac-power-triangle.svg']},
 {'1':['studio-field.svg'],'11':['studio-air-gap.svg']},{'3':['studio-three-phase.svg'],'6':['studio-star-delta.svg']},{'1':['studio-transformer.svg']},{'1':['studio-motor.svg'],'18':['studio-power-flow.svg']},{'1':['studio-opamp.svg'],'4':['studio-feedback.svg']},{'1':['studio-opamp.svg'],'10':['studio-hysteresis.svg'],'19':['studio-adc.svg']},
 {'13':['studio-virtual-scope.svg'],'19':['studio-bridge.svg'],'20':['studio-strain.svg'],'24':['studio-breadboard.svg'],'25':['studio-sensor.svg']}
];
const recap=[
 'Use consistent current and terminal-voltage references; charge is the time integral of current; distinguish ideal sources and R/L/C constitutive laws.',
 'Use connectivity, then KCL/KVL, nodal or mesh analysis; keep dependent sources active; match positive resistances only for maximum load power.',
 'Find initial conditions, final equilibrium and time constant; use stored-energy and continuity checks; distinguish current/voltage state from its derivative.',
 'Use RMS phasors, complex impedances, conjugate complex power; check limiting frequency, resonance and bandwidth.',
 'Distinguish flux, flux density, H and permeability; use Ampère and Faraday laws, magnetic reluctance and energy, with linearity and fringing assumptions.',
 'Distinguish phase and line quantities; complex phase sequence matters; verify balanced power and neutral current, and two-wattmeter assumptions.',
 'Refer all transformer parameters to one side; EMF depends on frequency and peak flux; regulation is signed, efficiency depends on fixed and variable losses.',
 'Separate electrical, air-gap and mechanical power; synchronous speed is fixed by poles and frequency; use slip, back EMF and torque equations in their stated regimes.',
 'Check negative feedback, common-mode range and output limits before applying virtual short; derive gain by KCL; account for bandwidth, slew rate and offsets.',
 'Comparator decisions depend on differential input, hysteresis on output history. Distinguish sampling, quantization, code range and conversion models.',
 'Instrument loading, calibration, RMS and uncertainty are distinct. Apply ideal models only under stated assumptions; all datasets and tools are virtual.'
];
const conditions=[
 'Lumped circuit, consistent reference directions; use constant parameters only for ideal linear elements.',
 'Linear lumped networks; assume positive resistances unless explicitly discussing controlled sources; equivalent ports preserve terminal behavior.',
 'Ideal time-invariant R/L/C; finite excitations for continuity; coupling signs depend on dot references.',
 'Single-frequency sinusoidal steady state and RMS values unless an instantaneous waveform is explicitly given.',
 'Uniform fields or linear magnetic material where specified; saturation, hysteresis, leakage and fringing limit simple models.',
 'Balanced sinusoidal conditions for √3 and two-wattmeter difference formulas; complex phase sequence conventions matter.',
 'Sinusoidal steady state; ideal ratio or approximate referred equivalent as stated; regulation approximation requires small drops.',
 'Steady state and constant flux or simplified rotor equivalent as appropriate; machine losses and saturation limit ideal relations.',
 'Ideal stable negative feedback with unsaturated output for virtual short and gain formulas; use specified nonideal models otherwise.',
 'Ideal static switching, defined output levels; sampling and quantization assumptions must be respected.',
 'Mathematical instrument and sensor models; SI quantities, defined scale and reference, independent uncertainties only when specified.'
];
export function buildChapters(syllabus,legacy){
 return transcripts.map((raw,i)=>{
  const plan=syllabus[i],old=legacy[i],questions=assessments[i].map(q=>({...q,id:plan.id+'-copy-'+q.kind+'-'+q.number,chapterId:plan.id,type:q.kind==='concept'?'Conceptual':/derive|prove/i.test(q.question)?'Derivation':'Numerical'}));
  const formulas=[...(old?.formulas??[]),...raw.formulas.map((f,j)=>({...f,id:plan.id+'-copy-formula-'+(j+1),chapterId:plan.id,variables:'See the adjacent original derivation and symbol definitions in '+raw.title+'.',units:'Use the SI units stated in the lesson; dimensionless ratios and angles as defined.',conditions:conditions[i],limitations:conditions[i],significance:f.name,example:'See the worked examples in the corresponding chapter; this reference entry is derived from the supplied chapter text.'}))];
  const blocks=[],sections=[];let lastQ=0,exam=0;
  raw.sections.forEach((sec,j)=>{
   const id=legacyMapping[i]?.[sec.number]!==undefined?plan.id+'-s'+legacyMapping[i][sec.number]:plan.id+'-topic-'+sec.number;
   sections.push([blocks.length,sec.title,id]);
   // Section marker retained for the course contract; shared Studio renders its header once.
   blocks.push({kind:'text',type:'Section',value:sec.title,sourceLine:sec.sourceLine});
   const originals=raw.blocks.slice(sec.start+1,raw.sections[j+1]?.start??raw.blocks.length);
   for(const b of originals){
    if(b.kind==='artifact'){const pos=raw.artifacts.findIndex(a=>a.id===b.value),cfg=artifactConfigs[i][pos];if(!cfg)throw Error('Missing reconstructed tool '+b.value);artifactRegistry.set(b.value,{config:cfg.series?cfg:{...cfg,diagram:diagramFor(b.value)},title:raw.artifacts[pos].title});blocks.push(b);continue}
    if(b.kind==='answer'){const n=Number(b.value.slice(1));const q=questions.find(q=>q.kind==='concept'&&q.number===n);if(q)blocks.push({kind:'component',type:'Solution',title:'Reconstructed answer',scope:'Original reveal answer not included in the copied text',collapsed:true,blocks:[{kind:'text',value:q.answer}],sourceLine:b.sourceLine});continue}
    if(b.kind==='text'&&b.value==='HintSolution'){exam++;const q=questions.find(q=>q.kind==='examination'&&q.number===exam);if(q)blocks.push({kind:'component',type:'Solution',title:'Hint and reconstructed solution',scope:'Original solution widget unavailable in export',collapsed:true,blocks:[{kind:'text',value:'Hint: '+q.hint},{kind:'text',value:q.answer}],sourceLine:b.sourceLine});continue}
    blocks.push(b);
   }
   for(const f of extraFigures[i]?.[sec.number]??[])blocks.push({kind:'diagram',value:'courses/ELL1000/assets/'+f,caption:'Original explanatory diagram'});
  });
  if(i===8){sections.push([blocks.length,'Supplementary concept checks (new)',plan.id+'-supplementary-checks']);blocks.push({kind:'text',type:'Section',value:'Supplementary concept checks (new)'});for(const q of questions){blocks.push({kind:'text',type:'Checkpoint',value:q.question},{kind:'component',type:'Solution',title:'Answer',collapsed:true,blocks:[{kind:'text',value:q.answer}]})}}
  return {...old,id:plan.id,title:raw.title,source:plan.reading+' · original chapter conversation; missing symbols and hidden outputs reconstructed. All simulations and diagrams are educational models.',status:'transcript-integrated-reconstructed-review-pending',transcript:true,sections,blocks,topics:plan.topics,formulas,practice:[...(old?.practice??[]),...questions],tutorials:[...(old?.tutorials??[]),...questions.filter(q=>q.kind==='examination').map(q=>q.id)],shortNotes:[...(Array.isArray(old?.shortNotes)?old.shortNotes:old?.shortNotes?[old.shortNotes]:[]),recap[i],...raw.formulas.map(f=>f.name+': \\('+f.tex+'\\)')],sourceSha256:raw.sourceSha256};
 });
}
export function mountArtifact(id,parent){const a=artifactRegistry.get(id);if(!a)throw Error('Unknown ELL1000 interactive artifact '+id);return renderArtifact(a.config,a.title,parent)}
export const revisionRecaps=recap;
