// Shared authoring helper only; no separate runtime or network dependency.
export function chapter(slug,reading,lessonRows,formulaRows,questionRows,labRows,revision,diagrams=[],extraFigures=[]){
 const prefix='aml2060-'+slug;
 const lessons=lessonRows.map(([id,section,type,title,body,scope='Core syllabus / supporting prerequisite'])=>({
 id:'tutor-'+id,section:3*section,kind:'component',type,title,scope,
 blocks:body.trim().split(/\n\s*\n/).filter(Boolean).map(p=>{p=p.trim();return p.startsWith('$$')&&p.endsWith('$$')?{kind:'math',value:p.slice(2,-2).trim()}:p.startsWith('### ')?{kind:'subheading',value:p.slice(4)}:{kind:'text',value:p}})
 }));
 for(const [id,section,file] of diagrams)lessons.push({id:'tutor-diagram-'+id,section:3*section,kind:'diagram',value:'courses/AML2060/assets/'+file});
 const formulas=formulaRows.map(([id,name,tex,variables,units,conditions,example])=>({id:prefix+'-tutor-'+id,name,tex,variables,units,conditions,example}));
 const exercises=questionRows.map(([id,type,difficulty,marks,question,hint,answer])=>({id:'tutor-'+slug+'-'+id,type,difficulty,marks,question,hint,answer}));
 const labs=labRows.map(([section,...spec])=>({section,spec}));
 const figures=labs.map(({section,spec:s})=>{const [title,param,min,max,step,initial,x0,x1,y0,y1,fn,xlabel,ylabel,caption,mode]=s;const other=initial===max?min:max;return {section,title:'Comparison: '+title,x0,x1,y0,y1,xlabel,ylabel,caption:'Synthetic mathematical model. '+caption,mode,series:[{label:param+' = '+initial,fn:x=>fn(x,initial)},{label:param+' = '+other,fn:x=>fn(x,other)}]};});
 return {lessons,formulas,exercises,labs,figures:[...figures,...extraFigures],revision,sourceMap:[{topics:['Core syllabus and explicitly labelled enrichment'],reference:reading},{topics:['All numerical examples, plots, diagrams and solutions'],reference:'Original teaching material; no previous-year provenance claimed. The reading map identifies sections, not an assertion that these examples occur verbatim in the books.'}]};
}
