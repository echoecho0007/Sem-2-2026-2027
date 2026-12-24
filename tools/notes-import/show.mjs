// Print blocks [a,b] of a chapter compactly: node show.mjs COURSE chNN a b
const [c,ch,a,b]=process.argv.slice(2);const m=(await import('../../courses/'+c+'/notes/'+ch+'.mjs')).default;
for(let i=+a;i<=+b&&i<m.blocks.length;i++){const x=m.blocks[i];const v=x.kind==='math'?'$$'+x.value+'$$':x.kind==='table'?x.rows.map(r=>r.map(c=>c.value||'∅').join(' | ')).join(' // '):x.kind==='tool'?'[tool] '+x.title:x.value??JSON.stringify(x).slice(0,200);console.log(i+' '+x.kind[0]+': '+String(v).slice(0,260))}
