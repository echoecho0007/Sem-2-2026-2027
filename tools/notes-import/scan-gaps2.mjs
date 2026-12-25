// Secondary gap detector: prepositions/verbs directly followed by punctuation or another function word (lost inline math).
import fs from 'node:fs';
const re=/\b(from|to|at|of|is|are|be|between|by|equals|with|has|have|where|when|for|than|in|as|gives|becomes|denoted|called|written|of approximately|approximately)\s+(to|and|or|,|\.|;|:|\)|while|then|is|are|$)(?![a-z])/i;
const courses=process.argv.slice(2).length?process.argv.slice(2):['AML2050','AML2060','AML2070','AML2080'];let tot=0;
for(const c of courses){const dir='courses/'+c+'/notes/';let n=0;for(const f of fs.readdirSync(dir).filter(f=>/^ch\d+\.mjs$/.test(f)).sort()){
const src=fs.readFileSync(dir+f,'utf8');const d=JSON.parse(src.slice(src.indexOf('export default ')+15).trim().replace(/;$/,''));
const chk=(s,i,w)=>{if(typeof s!=='string')return;const t=s.replace(/\\\(.*?\\\)/g,'X');const m=t.match(re);if(m&&!/\b(up to|due to|leads to|to and fro|is to|and to)\b/i.test(m[0])){n++;console.log(c,f,i,w,'|',s.slice(0,170))}};
d.blocks.forEach((b,i)=>{if(b.artifact)return;if(['text','bullet','heading','visual','figure-title'].includes(b.kind))chk(b.value,i,b.kind);if(b.kind==='tool')(b.description||[]).forEach(x=>chk(x,i,'tool'));if(b.kind==='table')b.rows.forEach((r,ri)=>r.forEach((cl,ci)=>cl.kind==='text'&&chk(cl.value,i,'cell'+ri+','+ci)))})}
console.error(c,n);tot+=n}console.error('total',tot);