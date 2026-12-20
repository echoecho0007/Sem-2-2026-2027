// KaTeX is bundled by CI, including fonts. No network access at runtime.
export function equation(tex,parent,display=true){
 const el=document.createElement(display?'div':'span');el.className=display?'equation':'inline-equation';parent.append(el);
 try{if(!globalThis.katex)throw new Error('renderer unavailable');globalThis.katex.render(tex,el,{displayMode:display,throwOnError:true,strict:'ignore',trust:false,output:'htmlAndMathml'});}
 catch(err){el.classList.add('math-error');el.textContent='Equation unavailable — rendering error';console.error('Mathematics rendering failed',err);}
 return el;
}
export function prose(value,parent){const el=document.createElement('p');parent.append(el);const pieces=value.split(/(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/g);for(const part of pieces){if(part.startsWith('\\(')||part.startsWith('\\['))equation(part.slice(2,-2),el,false);else el.append(document.createTextNode(part));}return el;}
