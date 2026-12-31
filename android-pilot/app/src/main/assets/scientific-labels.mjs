// Legacy scientific labels use a compact notation. Parse scripts only in these
// trusted, authored labels. Prose, filenames and source code use other renderers.
const scripts = /([_^])(?:\{([^{}]+)\}|\(([^()]*(?:\([^()]*\)[^()]*)*)\)|([\p{L}\p{Nd}∞]+(?:,(?:in|out)\b)?))/gu;
const scriptBase = /[\p{L}\p{Nd}′″‴\u0300-\u036f]/u;
const greek = {alpha:'α', beta:'β', gamma:'γ', delta:'δ', theta:'θ', lambda:'λ', mu:'μ', omega:'ω', rho:'ρ', sigma:'σ', tau:'τ', phi:'φ'};
export const escapeLabel = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));

export function labelRuns(value) {
 const text = String(value);
 const runs = [];
 let end = 0;
 for (const match of text.matchAll(scripts)) {
  if (!scriptBase.test(text[match.index-1]??'') && !(end && end===match.index)) continue;
  const base = text.slice(end, match.index).replace(/\b[a-z]+$/, name => greek[name] ?? name);
  if (base) runs.push({text: base});
  runs.push({text: match[2] ?? match[3] ?? match[4], script: match[1] === '_' ? 'sub' : 'sup'});
  end = match.index + match[0].length;
 }
 if (end < text.length) runs.push({text: text.slice(end)});
 return runs;
}

export function svgLabelRuns(value) {
 return labelRuns(value).map(({text, script}) => script
  ? '<tspan baseline-shift="'+script+'" font-size="72%">'+escapeLabel(text)+'</tspan>'
  : escapeLabel(text)).join('');
}

export function setSvgLabel(node, value) {
 const document = node.ownerDocument;
 for (const {text, script} of labelRuns(value)) {
  if (!script) node.append(document.createTextNode(text));
  else {
   const part = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
   part.setAttribute('baseline-shift', script);
   part.setAttribute('font-size', '72%');
   part.textContent = text;
   node.append(part);
  }
 }
}

export function setHtmlLabel(node, value) {
 const document = node.ownerDocument;
 if (!document) { node.textContent = String(value); return; }
 for (const {text, script} of labelRuns(value)) {
  if (!script) node.append(document.createTextNode(text));
  else {
   const part = document.createElement(script);
   part.textContent = text;
   node.append(part);
  }
 }
}

// These audited axis labels are ratios. A slash elsewhere can mean a unit,
// an alternative, or ordinary prose, so it does not imply a stacked fraction.
const ratios = new Map([
 ['F/F_max',['F','F_max']], ['u/u_max',['u','u_max']],
 ['θ/θ_centre',['θ','θ_centre']], ['Q / Q_max',['Q','Q_max']],
 ['d/dx',['d','dx']], ['d/dt',['d','dt']], ['x/L',['x','L']],
 ['r/R',['r','R']], ['F_z / BW',['F_z','BW']], ['F_AP / BW',['F_AP','BW']],
 ['F_m = (W_f d_f + W_L d_L)/d_m',['W_f d_f + W_L d_L','d_m','F_m =']],
 ['F_m = (W_f r_f + W_L r_L)/r_m',['W_f r_f + W_L r_L','r_m','F_m =']],
 ['σ = −M y / I',['−M y','I','σ =']]
]);
export const labelFraction = label => ratios.get(label);
