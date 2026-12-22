// UI-independent composition of AML2070 academic data.
export function assemble(course,foundationPractice,groups,additions,visuals,notes){
 const f=course.chapters[0];
 f.sections=course.sections[0].map(s=>[...s]); f.practice=[...foundationPractice];
 f.status="authored-draft-review-pending";
 f.blocks=f.blocks.map((b,i)=>i===f.blocks.length-1?{...b,value:"The foundations now extend to principal stresses, mass conservation, mechanical energy and scaling. Review the derivations and solve the practice problems before progressing to cell mechanics."}:b);
 f.shortNotes=[...(Array.isArray(f.shortNotes)?f.shortNotes:[f.shortNotes]),"Principal stresses are eigenvalues of a symmetric stress tensor; conserve mass, momentum and energy with the stated boundaries and assumptions."];
 const chapters=[f,...groups.flat()].map(c=>({...c,status:"authored-draft-review-pending",blocks:[...c.blocks],sections:c.sections.map(s=>[...s]),formulas:[...c.formulas],practice:[...c.practice]}));
 for(const a of additions){const c=chapters.find(c=>c.id===a.id);if(!c)throw Error("Missing extension chapter "+a.id);const n=c.blocks.length;c.blocks.push(...a.blocks);c.sections.push(...a.sections.map(([i,h])=>[i+n,h]));c.formulas.push(...a.formulas);c.practice.push(...a.practice);}
 for(const v of visuals){const c=chapters.find(c=>c.id===v.chapterId);const anchor=v.chapterId==="aml2070-soft-constitutive"?"Hyperelasticity: derive from energy":v.anchor;let idx=c.sections.findIndex(s=>s[1].startsWith(anchor));if(idx<0)throw Error("Missing visual anchor "+anchor);const at=idx+1<c.sections.length?c.sections[idx+1][0]:c.blocks.length;c.blocks.splice(at,0,{kind:"diagram",value:v.path},{kind:"text",type:"Visual interpretation",value:v.caption});c.sections=c.sections.map(([i,h])=>[i>=at?i+2:i,h]);}
 course.chapters=chapters;course.sections=chapters.map(c=>c.sections);course.practiceQuestions=chapters.flatMap(c=>c.practice);course.practiceMeta=chapters.map(c=>c.practice.map(q=>[q.type,q.difficulty,q.marks,q.hint]));course.revisionGuides=chapters.map(c=>Array.isArray(c.shortNotes)?c.shortNotes:[c.shortNotes]);course.syllabus=course.syllabus.map(s=>({...s,status:"authored-draft-review-pending"}));
 course.revisionGroups=notes.map(([title,summary,pitfalls],i)=>{const cs=chapters.slice(i*3,i*3+3);return{id:"aml2070-revision-"+(i+1),title,chapterIds:cs.map(c=>c.id),summary,pitfalls,notes:cs.map(c=>({chapterId:c.id,notes:c.shortNotes})),formulaIds:cs.flatMap(c=>c.formulas.map(f=>f.id)),questionIds:cs.flatMap(c=>c.practice.slice(0,2).map(q=>q.id))}});
 course.academicArtifactSpecs=chapters.map(c=>({id:c.id+"-artifact-plan",chapterId:c.id,description:c.visualPlan||"Explore axial stress–strain and stiffness under controlled geometry; existing axial HTML prototype.",status:c===chapters[0]?"prototype-existing":"academic-specification-only"}));
 course.contentStatus="Full-syllabus authored academic draft; depth, instructor scope and independent academic review pending. Shared UI integration is separate.";
 return course;
}
