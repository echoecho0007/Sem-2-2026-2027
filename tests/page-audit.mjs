// Runs inside the rendered application. Self-contained on purpose (serialised by Playwright).
export function pageAudit(){
 const main=document.querySelector('main');
 const sel='figure.notes-tool,.visualization,.pyl-lab,.notes-diagram,.notes-visual,.book-figure,.pyl-figure,figure:has(> img),figure:has(> svg)';
 const nodes=[...main.querySelectorAll(sel)].filter(n=>!n.hidden&&!n.parentElement.closest(sel));
 const vis=el=>{const r=el.getBoundingClientRect();return r.width>1&&r.height>1&&getComputedStyle(el).visibility!=='hidden'};
 const rawMath=/(?:(?:^|[^A-Za-z])[A-Za-zΑ-ω]{1,5}_(?:\{|[A-Za-z0-9])|[A-Za-z0-9)\]]\^[({\-−]?[A-Za-z0-9]|\\(?:frac|dfrac|sqrt|theta|omega|alpha|beta|gamma|delta|lambda|mu|rho|sigma|tau|phi|pi|sum|int|partial|cdot|times|vec|hat|dot|bar|left|right|text|mathrm|mathbf|begin|end|approx|leq|geq|neq|infty|nabla)(?![a-z])|\bsqrt\(|\$\$|\\\(|\\\[)/;
 const rawSource=/(?:<|&(?:amp;)?lt;)\/?(?:svg|rect|path|circle|polyline|polygon|line|text|g|defs|marker|script|style|div|span|br|table|tr|td|foreignObject)\b[^<>]{0,200}(?:>|\/>)|^\s*\x60{3}|\*\*[^*\n]{1,80}\*\*|^\s*#{1,6}\s+\S|(?:Description for AI replication|Recreation specification|Visual reconstruction specification|Artifact ID)\s*:/i;
 const components=nodes.map((node,ordinal)=>{
  node.dataset.auditId=ordinal;
  const svgs=[...node.querySelectorAll('svg')].filter(s=>!s.closest('.katex,button'));
  const c={ordinal,kind:node.matches('.notes-tool')?'tool:'+node.dataset.tool:node.matches('.visualization')?'visualization':node.matches('.pyl-lab')?'pyl-lab':node.matches('.notes-diagram')?'diagram':node.matches('.notes-visual')?'notes-visual':node.matches('.book-figure')?'book-figure':node.matches('.pyl-figure')?'pyl-figure':'figure',
   title:(node.querySelector('figcaption strong,h3,h4,figcaption')?.textContent??'').trim().slice(0,120),
   topic:node.closest('.studio-topic')?.querySelector('h2')?.textContent.slice(0,100)??'',
   gallery:node.dataset.gallery??null,
   controls:node.querySelectorAll('input,select').length,
   svg:0,geometry:0,images:0,canvas:node.querySelectorAll('canvas').length,defects:[]};
  const r=node.getBoundingClientRect();c.w=Math.round(r.width);c.h=Math.round(r.height);
  c.hostW=Math.round(node.parentElement.getBoundingClientRect().width);
  const flaw=(k,d)=>{const t=d===undefined?k:k+': '+d;if(c.defects.length<25&&!c.defects.includes(t))c.defects.push(t)};
  for(const img of node.querySelectorAll('img')){c.images++;if(img.complete&&!img.naturalWidth)flaw('broken-image',img.getAttribute('src'))}
  for(const svg of svgs){
   if(!vis(svg)){if(svg.style.display!=='none')flaw('invisible-svg');continue}
   c.svg++;
   const box=svg.getBoundingClientRect(),viewport=svg.closest('.figure-detail-scroll,.sim-graphic');
   const frame=viewport?.getBoundingClientRect();
   const scrollable=frame&&/(auto|scroll)/.test(getComputedStyle(viewport).overflow);
   c.svgW=Math.max(c.svgW??0,Math.round(scrollable?Math.min(box.width,frame.width):box.width));
   c.svgH=Math.max(c.svgH??0,Math.round(scrollable?Math.min(box.height,frame.height):box.height));
   if(scrollable&&(viewport.scrollWidth>viewport.clientWidth+2||viewport.scrollHeight>viewport.clientHeight+2))c.pannable=true;
   const shapes=[...svg.querySelectorAll('path,line,rect,circle,ellipse,polyline,polygon,image')].filter(s=>!s.closest('defs,marker'));
   c.geometry+=shapes.filter(s=>{const b=s.getBoundingClientRect();return b.width>0||b.height>0}).length;
   if(shapes.some(s=>s.getAttributeNames().some(a=>a!=='class'&&a!=='href'&&/NaN|Infinity|undefined/.test(s.getAttribute(a)))))flaw('invalid-geometry');
   const texts=[...svg.querySelectorAll('text')].filter(t=>t.textContent.trim()&&!t.closest('defs')).map(t=>({t,s:t.textContent.trim(),b:t.getBoundingClientRect()}));
   for(const {t,s,b} of texts){
    if(rawMath.test(s))flaw('svg-raw-math',s.slice(0,60));
    if(/\b(?:NaN|Infinity|undefined)\b/.test(s))flaw('svg-invalid-text',s.slice(0,60));
    if(b.left<box.left-1.5||b.right>box.right+1.5||b.top<box.top-2||b.bottom>box.bottom+2)flaw('label-clipped',s.slice(0,60));
    const m=t.getScreenCTM(),px=parseFloat(getComputedStyle(t).fontSize)*(m?Math.hypot(m.a,m.b):1);
    if(px<8.5)flaw('label-tiny',px.toFixed(1)+'px '+s.slice(0,40));
    if(px>30)flaw('label-huge',px.toFixed(1)+'px '+s.slice(0,40));
   }
   for(let i=0;i<texts.length;i++)for(let j=i+1;j<texts.length;j++){
    const a=texts[i].b,b=texts[j].b;
    const w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);
    if(w>2&&h>2&&w*h>.12*Math.min(a.width*a.height,b.width*b.height))flaw('label-overlap',texts[i].s.slice(0,30)+' | '+texts[j].s.slice(0,30));
   }
   // Connectors and arrows running through a label (faint grid lines are excluded).
   for(const ln of shapes.filter(s=>/^(line|path|polyline)$/.test(s.tagName))){
    const style=getComputedStyle(ln);if(style.stroke==='none'||Number(style.opacity)<.4||Number(style.strokeOpacity)<.4)continue;
    const L=ln.getTotalLength(),m=ln.getScreenCTM();if(!L||!m)continue;
    const n=Math.min(300,Math.ceil(L/2)),hit=new Map();
    for(let k=0;k<=n;k++){const q=ln.getPointAtLength(L*k/n),x=m.a*q.x+m.c*q.y+m.e,y=m.b*q.x+m.d*q.y+m.f;
     for(const tx of texts){const b=tx.b,ix=Math.min(4,b.width*.18),iy=b.height*.28;if(x>b.left+ix&&x<b.right-ix&&y>b.top+iy&&y<b.bottom-iy)hit.set(tx,(hit.get(tx)??0)+1)}}
    for(const tx of hit.keys())flaw('line-through-label',tx.s.slice(0,40));
   }
  }
  const outputs=[...node.querySelectorAll('dd,output,.visualization>div>p')].map(x=>x.textContent).join(' ');
  if(/\b(?:NaN|Infinity|undefined)\b/.test(outputs))flaw('invalid-output',outputs.slice(0,80));
  const tree=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
  while(tree.nextNode()){const t=tree.currentNode,p=t.parentElement;if(p.closest('pre,code,.katex,svg,[hidden],option,script,style'))continue;
   if(rawMath.test(t.data))flaw('raw-math',t.data.trim().slice(0,80));}
  const drawn=c.geometry||c.images||c.canvas;
  if(!drawn&&node.dataset.graphic!=='text-only')flaw(c.controls?'tool-without-graphic':'visual-without-graphic');
  if(node.querySelector('.tool-missing'))flaw('tool-missing');
  if(c.controls&&c.h>innerHeight*.9)flaw('tool-oversized',c.h+'px of '+innerHeight);
  if(c.svg&&c.svgW<230)flaw('graphic-undersized',c.svgW+'x'+c.svgH);
  if(c.svg&&c.svgH>innerHeight*.8)flaw('graphic-oversized',c.svgW+'x'+c.svgH);
  return c;
 });
 const leaks=[];const tree=document.createTreeWalker(main,NodeFilter.SHOW_TEXT);
 while(tree.nextNode()){const t=tree.currentNode,p=t.parentElement;
  if(p.closest('pre,code,.katex,svg,[hidden],option,select,script,style,dialog'))continue;
  const kind=rawSource.test(t.data)?'source':rawMath.test(t.data)?'math':null;
  if(kind&&leaks.length<60&&p.getClientRects().length)leaks.push({kind,topic:p.closest('.studio-topic')?.querySelector('h2')?.textContent.slice(0,80),text:t.data.trim().slice(0,160)});
 }
 return {components,leaks,topics:main.querySelectorAll('.studio-topic').length,
  mathErrors:[...main.querySelectorAll('.katex-error,.math-error')].map(n=>n.textContent.slice(0,120)).slice(0,20),
  overflow:document.documentElement.scrollWidth>innerWidth+1};
}
