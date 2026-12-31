// KaTeX is bundled by CI, including fonts. No network access at runtime.
// Rendered markup is memoised: revisiting a chapter re-uses KaTeX output instead of re-typesetting it.
const cache=new Map();
export function equation(tex,parent,display=true){
 const el=document.createElement(display?'div':'span');el.className=display?'equation':'inline-equation';parent.append(el);
 try{if(!globalThis.katex)throw new Error('renderer unavailable');const k=(display?'D':'I')+tex;let html=cache.get(k);
  if(html===undefined){html=globalThis.katex.renderToString(tex,{displayMode:display,throwOnError:true,strict:'ignore',trust:false,output:'htmlAndMathml'});if(cache.size>6000)cache.delete(cache.keys().next().value);cache.set(k,html)}
  el.innerHTML=html;}
 catch(err){el.classList.add('math-error');el.textContent='Equation unavailable — rendering error';console.error('Mathematics rendering failed',err);}
 return el;
}
export function prose(value,parent){const el=document.createElement('p');parent.append(el);const pieces=value.split(/(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/g);for(const part of pieces){if(part.startsWith('\\(')||part.startsWith('\\['))equation(part.slice(2,-2),el,false);else el.append(document.createTextNode(part));}return el;}

// --- Display-level recovery for mathematics that lost its delimiters in the source text.
// These helpers never alter stored content; they only decide how an existing string is shown.
const tryTex=(tex,display)=>{try{if(!globalThis.katex)return false;globalThis.katex.renderToString(tex,{displayMode:display,throwOnError:true,strict:'ignore',trust:false});return true}catch{return false}};
const plainWords=s=>s.replace(/\\(?:text|mathrm|operatorname|mathbf|rm)\s*\{[^}]*\}/g,' ').replace(/\\[a-zA-Z]+/g,' ').match(/(?:^|\s)[A-Za-z]{4,}(?=[\s.,;:!?]|$)/g)?.length??0;
export const normTex=s=>String(s??'').replace(/\\\\(?=[a-zA-Z])/g,'\\');
// These transcript cards pasted adjacent values without a separator. Keep
// the original blocks in storage and render the verified expressions separately.
const joinedCards=new Map([
 [String.raw`r\ll1Z_0\approx\frac{A_0}{\omega_n^2}Relative movement is proportional to input acceleration.`,
  String.raw`\(r\ll 1\), \(Z_0\approx\frac{A_0}{\omega_n^2}\). Relative movement is proportional to input acceleration.`],
 [String.raw`r\gg1Z_0\approx X_0Relative movement is approximately equal to input displacement.`,
  String.raw`\(r\gg 1\), \(Z_0\approx X_0\). Relative movement is approximately equal to input displacement.`],
 [String.raw`y_{tt}=c^2y_{xx}Transverse waves, energy and standing waves`,
  String.raw`\(y_{tt}=c^2y_{xx}\) — Transverse waves, energy and standing waves`]
]);
export const formatJoinedMath = text => joinedCards.get(text)??text;
export function isBareTex(s){s=normTex(s).trim();if(!s||s.length>600||/\\\(|\\\[/.test(s))return false;if(!/\\[a-zA-Z]+|[_^]\{?/.test(s))return false;if(plainWords(s)>0)return false;return tryTex(s,true)}
// "\sigma=E\varepsilonDeformation is visually exaggerated" -> ["\sigma=E\varepsilon","Deformation is ..."]
export function splitTexCaption(s){s=String(s??'');if(/\\\(|\\\[/.test(s))return null;const m=s.match(/^(.*?(?:[}\d)a-z]|\\[a-zA-Z]+))([A-Z][a-z]+(?:[ ,][a-z][\s\S]*|[ ,][\s\S]*)?)$/);if(!m)return null;const tex=m[1].trim();if(!/\\[a-zA-Z]|[_^]/.test(tex)||plainWords(tex)>0||!/\s[a-z]{3,}/.test(m[2]))return null;return tryTex(tex,true)?[tex,m[2]]:null}
// Converts parenthesised bare TeX such as "(\alpha)" or "(l_{MT})" into inline mathematics.
export function delimitInline(s){return String(s??'').split(/(\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\])/g).map((seg,i)=>i%2?seg:delimitPlain(seg)).join('')}
function delimitPlain(s){return s.replace(/\(((?:[^()\s]|\s(?=[\\\d=+\-]))*?(?:\\[a-zA-Z]+|[A-Za-z]_\{?|\^)(?:[^()]|\([^()]*\))*?)\)/g,(all,inner)=>{if(/\\\(|\\\)/.test(inner)||plainWords(inner)>0)return all;return tryTex(inner,false)?'\\('+inner+'\\)':all})}
export function smartProse(value,parent){const v=String(value??'');if(isBareTex(v)){const w=document.createElement('div');w.className='recovered-math';parent.append(w);equation(normTex(v).trim(),w,true);return w}const sp=splitTexCaption(v);if(sp){const w=document.createElement('div');w.className='recovered-math';parent.append(w);equation(sp[0],w,true);prose(delimitInline(sp[1]),w);return w}return prose(delimitInline(v),parent)}
