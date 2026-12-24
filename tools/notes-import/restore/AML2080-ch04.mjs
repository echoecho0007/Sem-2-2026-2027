// Context-established restorations for AML2080 Chapter 4.
// The ChatGPT -> TXT copy dropped inline mathematics (e.g. "Total wall thickness = ."),
// emptied formula-table cells and turned vector diagrams into bare titles.
// Every restoration below is fixed unambiguously by the chapter's own derivations,
// worked solutions or simulator defaults.  Each patched block keeps the original
// text in "originalValue" and is marked restored:true.  Run after import_notes.py.
// Usage: node tools/notes-import/restore/AML2080-ch04.mjs
import {readFileSync,writeFileSync} from 'node:fs';
const file=new URL('../../../courses/AML2080/notes/ch04.mjs',import.meta.url);
const src=readFileSync(file,'utf8');const at=src.indexOf('export default ');const header=src.slice(0,at);const data=JSON.parse(src.slice(at+15).trim().replace(/;$/,''));
const q='\\dot q\'\'\'';
const T=(s)=>s; // text with \( \) inline math
const text={
 'Both wall surfaces are maintained at the same temperature .':'Both wall surfaces are maintained at the same temperature \\(T_s\\).',
 'Total wall thickness = .':'Total wall thickness = \\(2L\\).','Centre plane = .':'Centre plane = \\(x=0\\).','Wall surfaces = .':'Wall surfaces = \\(x=\\pm L\\).',
 'Uniform generation = .':'Uniform generation = \\('+q+'\\).','Thermal conductivity = .':'Thermal conductivity = \\(k\\).','Surface temperature = .':'Surface temperature = \\(T_s\\).',
 'At the wall surface :':'At the wall surface \\(x=L\\):','The maximum occurs at the centre, where .':'The maximum occurs at the centre, where \\(x=0\\).',
 'A plane wall of total thickness generates heat uniformly at:':'A plane wall of total thickness \\(2L=10\\,\\text{cm}\\) generates heat uniformly at:',
 'where is measured in metres from the centre.':'where \\(x\\) is measured in metres from the centre.',
 'Maximum temperature = .':'Maximum temperature = \\(102.5^\\circ C\\).','Heat flux leaving each surface = .':'Heat flux leaving each surface = \\(2,000\\ W/m^2\\).',
 'Cylinder radius = .':'Cylinder radius = \\(R\\).','Constant conductivity = .':'Constant conductivity = \\(k\\).',
 'For steady, one-dimensional radial conduction in a cylinder with constant :':'For steady, one-dimensional radial conduction in a cylinder with constant \\(k\\):',
 'At the centre, :':'At the centre, \\(r=0\\):','For a cylinder of length :':'For a cylinder of length \\(L_c\\):',
 'Its surface temperature is .':'Its surface temperature is \\(T_s=80^\\circ C\\).',
 'For a material of volume , if generation is uniform:':'For a material of volume \\(V\\), if generation is uniform:',
 '= distance from the base.':'\\(x\\) = distance from the base.','= cross-sectional area.':'\\(A_c\\) = cross-sectional area.','= perimeter exposed to convection.':'\\(P\\) = perimeter exposed to convection.',
 '= thermal conductivity.':'\\(k\\) = thermal conductivity.','= convection heat-transfer coefficient.':'\\(h\\) = convection heat-transfer coefficient.','= surrounding fluid temperature.':'\\(T_\\infty\\) = surrounding fluid temperature.',
 'Consider a tiny fin element of length .':'Consider a tiny fin element of length \\(dx\\).',
 'where is the fin-tip area.':'where \\(A_t\\) is the fin-tip area.',
 'For a straight fin with a uniform cross-section and a small tip area relative to its lateral area, the insulated-tip formula can then be used with instead of .':'For a straight fin with a uniform cross-section and a small tip area relative to its lateral area, the insulated-tip formula can then be used with \\(L_c\\) instead of \\(L\\).',
 '= actual heat transfer from the fin.':'\\(\\dot Q_f\\) = actual heat transfer from the fin.','= total fin surface area, including the tip if applicable.':'\\(A_f\\) = total fin surface area, including the tip if applicable.','= base temperature.':'\\(T_b\\) = base temperature.',
 ': ideal fin, all its surface is at base temperature.':'\\(\\eta_f=1\\): ideal fin, all its surface is at base temperature.',
 ': the fin transfers 80% of the heat it would transfer if the whole fin were at base temperature.':'\\(\\eta_f=0.8\\): the fin transfers 80% of the heat it would transfer if the whole fin were at base temperature.',
 'Where is the base area occupied by the fin.':'Where \\(A_b\\) is the base area occupied by the fin.',
 'A large generally means the fin temperature falls substantially before reaching its tip.':'A large \\(m\\) generally means the fin temperature falls substantially before reaching its tip.',
 'For identical fins:':'For \\(N\\) identical fins:',
 'Here, represents the exposed base area, not the area covered by the fin bases.':'Here, \\(A_b\\) represents the exposed base area, not the area covered by the fin bases.',
 'Fin length':'Fin length \\(L=5\\,\\text{cm}\\)','Width':'Width \\(w=2\\,\\text{cm}\\)','Thickness':'Thickness \\(t=2\\,\\text{mm}\\)','Base temperature':'Base temperature \\(T_b=100^\\circ C\\)','Surrounding temperature':'Surrounding temperature \\(T_\\infty=25^\\circ C\\)',
 'The fin parameter .':'The fin parameter \\(m\\).',
 'Increase : observe how better conductivity helps the fin transfer heat.':'Increase \\(k\\): observe how better conductivity helps the fin transfer heat.',
 'Increase : heat transfer increases, but the extra length gives diminishing returns.':'Increase \\(L\\): heat transfer increases, but the extra length gives diminishing returns.',
 'Increase : convection becomes stronger, although the temperature drop along the fin can also become steeper.':'Increase \\(h\\): convection becomes stronger, although the temperature drop along the fin can also become steeper.'
};
const headings={'Step 3 — Calculate':'Step 3 — Calculate \\(m\\)','Step 4 — Calculate':'Step 4 — Calculate \\(mL\\)'};
// Worked fin problem 1/2 arithmetic: with the stated data sqrt(hPkA_c)(T_b-T_inf)tanh(mL)=0.13266*75*0.6806=6.77 W,
// eta=tanh(0.829)/0.829=0.821, effectiveness=6.77/0.15=45.1 -- exactly the chapter's own simulator readouts.
const mathFix={
 '\\boxed{\\dot Q_f\\approx3.57\\,W}':'\\boxed{\\dot Q_f\\approx6.77\\,W}',
 '\\boxed{\\eta_f\\approx0.80=80\\%}':'\\boxed{\\eta_f\\approx0.82=82\\%}',
 '\\frac{3.57}{50(4\\times10^{-5})(75)}\\boxed{\\varepsilon_f\\approx23.8}':'\\frac{6.77}{50(4\\times10^{-5})(75)}\\boxed{\\varepsilon_f\\approx45.1}'
};
const textFix={
 'The fin transfers approximately 3.57 W, and its efficiency is about 80%.':'The fin transfers approximately 6.77 W, and its efficiency is about 82%.',
 'Interpretation: The fin transfers approximately 23.8 times the heat that would be transferred from the same base area without a fin.':'Interpretation: The fin transfers approximately 45 times the heat that would be transferred from the same base area without a fin.'
};
const diagrams={'Vector diagram — plane wall with uniform heat generation':'plane-wall-generation','Temperature distribution through the wall':'plane-wall-profile','Vector diagram — radial heat generation in a cylinder':'cylinder-generation','Vector diagram — flat plate with fins':'plate-with-fins','Vector diagram — heat flow and fin temperature':'fin-heat-flow','Differential fin element':'fin-element'};
const tables=[
 [['Plane wall, half-thickness','\\(L\\): \\(\\dfrac{'+q+'L^2}{2k}\\)'],['Solid cylinder, radius','\\(R\\): \\(\\dfrac{'+q+'R^2}{4k}\\)']],
 [['Total heat generation','\\dot Q_{\\mathrm{gen}}='+q+'V'],['Governing equation, steady plane wall','\\frac{d^2T}{dx^2}=-\\frac{'+q+'}{k}'],['Plane-wall temperature profile','T(x)=T_s+\\frac{'+q+'}{2k}(L^2-x^2)'],['Plane-wall maximum temperature','T_{\\max}=T_s+\\frac{'+q+'L^2}{2k}'],['Plane-wall surface heat flux','q_s\'\'='+q+'L'],['Governing equation, solid cylinder','\\frac{1}{r}\\frac{d}{dr}\\left(r\\frac{dT}{dr}\\right)+\\frac{'+q+'}{k}=0'],['Cylinder temperature profile','T(r)=T_s+\\frac{'+q+'}{4k}(R^2-r^2)'],['Cylinder maximum temperature','T_{\\max}=T_s+\\frac{'+q+'R^2}{4k}'],['Cylinder surface heat flux','q_s\'\'=\\frac{'+q+'R}{2}']],
 [['Fin parameter','m=\\sqrt{\\frac{hP}{kA_c}}'],['Fin equation','\\frac{d^2\\theta}{dx^2}-m^2\\theta=0'],['Infinite-fin temperature','\\frac{\\theta(x)}{\\theta_b}=e^{-mx}'],['Infinite-fin heat transfer','\\dot Q_f=\\sqrt{hPkA_c}(T_b-T_\\infty)'],['Insulated-tip temperature','\\frac{\\theta(x)}{\\theta_b}=\\frac{\\cosh[m(L-x)]}{\\cosh(mL)}'],['Insulated-tip heat transfer','\\dot Q_f=\\sqrt{hPkA_c}(T_b-T_\\infty)\\tanh(mL)'],['Fin efficiency','\\eta_f=\\frac{\\dot Q_f}{hA_f(T_b-T_\\infty)}'],['Insulated-tip fin efficiency','\\eta_f=\\frac{\\tanh(mL)}{mL}'],['Fin effectiveness','\\varepsilon_f=\\frac{\\dot Q_f}{hA_b(T_b-T_\\infty)}'],['Corrected length','L_c=L+\\frac{A_c}{P}'],['Overall surface efficiency','\\eta_o=1-\\frac{NA_f}{A_t}(1-\\eta_f)'],['Total finned-surface heat transfer','\\dot Q_{\\mathrm{total}}=\\eta_o hA_t(T_b-T_\\infty)']]
];
const log=[];
for(const b of data.blocks){
 const v=b.value;
 if((b.kind==='text'||b.kind==='bullet')&&text[v]!==undefined){b.originalValue=v;b.value=text[v];b.restored=true;log.push(['inline',b.sourceLine,v])}
 else if((b.kind==='text'||b.kind==='bullet')&&textFix[v]){b.originalValue=v;b.value=textFix[v];b.corrected=true;log.push(['arithmetic',b.sourceLine,v])}
 else if(b.kind==='heading'&&headings[v]){b.originalValue=v;b.value=headings[v];b.restored=true;log.push(['heading',b.sourceLine,v])}
 else if(b.kind==='math'&&Object.keys(mathFix).some(k=>v.includes(k))){b.originalValue=v;let nv=v;for(const [k,r] of Object.entries(mathFix))nv=nv.split(k).join(r);b.value=nv.replace(/\}Problem solved$/,'}');b.corrected=true;log.push(['arithmetic',b.sourceLine,v])}
 else if(b.kind==='text'&&diagrams[v]){b.kind='diagram';b.diagram=diagrams[v];b.restored=true;log.push(['diagram',b.sourceLine,v])}
 else if(b.kind==='tool'&&/fin simulator/i.test(b.title)){b.toolId='rectFin';b.description=['Model: straight uniform rectangular fin with insulated tip. Fin efficiency is based on lateral area.'];log.push(['tool',b.sourceLine,b.title])}
 else if(b.kind==='table'){for(const set of tables){let hit=0;for(const [label,tex] of set){const row=b.rows.find(r=>r[0]?.value===label&&r[1]&&!r[1].value);if(row){row[1]=tex.startsWith('\\(')?{kind:'text',value:tex,restored:true}:{kind:'math',value:tex,restored:true};hit++}}if(hit)log.push(['table',b.sourceLine,hit+' cells'])}}
}
// The simulator caption was imported as a following text block; keep it only once (inside the tool).
data.blocks=data.blocks.filter((b,i,a)=>!(b.kind==='text'&&b.value==='Model: straight uniform rectangular fin with insulated tip. Fin efficiency is based on lateral area.'&&a[i-1]?.kind==='tool'));
data.restorations=log.length;
writeFileSync(file,header.replace('Do not edit by hand.','Do not edit by hand; restorations applied by tools/notes-import/restore/AML2080-ch04.mjs.')+'export default '+JSON.stringify(data)+';\n');
writeFileSync(new URL('../reports/AML2080/restorations-ch04.json',import.meta.url),JSON.stringify(log,null,1));
console.log('AML2080 ch04 restorations:',log.length,JSON.stringify(log.reduce((a,[k])=>(a[k]=(a[k]||0)+1,a),{})));

// Chapter index description (the importer's derived sentence was generic).
const mf=new URL('../../../courses/AML2080/notes/manifest.mjs',import.meta.url);const ms=readFileSync(mf,'utf8');const mat=ms.indexOf('export default ');const man=JSON.parse(ms.slice(mat+15).trim().replace(/;$/,''));
const c4=man.chapters.find(c=>c.number===4);if(c4){c4.description='Internal heat generation in plane walls and solid cylinders, then fins: the fin equation, tip conditions, efficiency, effectiveness and fin arrays.';writeFileSync(mf,ms.slice(0,mat)+'export default '+JSON.stringify(man,null,1)+';\n')}
