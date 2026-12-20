// Original textbook authoring format; section references use stable legacy block starts.
export const lesson=(id,section,type,title,body,scope='Suggested course coverage')=>({id:'book-'+id,section,type,title,scope,kind:'component',blocks:body.trim().split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean).map(x=>x.startsWith('$$')&&x.endsWith('$$')?{kind:'math',value:x.slice(2,-2).trim()}:x.startsWith('### ')?{kind:'subheading',value:x.slice(4)}:{kind:'text',value:x})});
export const exercise=(id,type,difficulty,marks,question,hint,answer)=>({id,type,difficulty,marks,question,hint,answer});
