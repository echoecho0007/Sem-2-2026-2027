const functions = new Set([
 'abs','sqrt','cbrt','nthRoot','exp','log','log10','log2','ln','factorial',
 'sin','cos','tan','asin','acos','atan','atan2','sinh','cosh','tanh','asinh','acosh','atanh',
 'sec','csc','cot','asec','acsc','acot','sech','csch','coth','asech','acsch','acoth',
 'round','floor','ceil','sign','re','im','conj','arg','complex','recip','hypot'
]);
const types = new Set(['ConstantNode','SymbolNode','OperatorNode','FunctionNode','ParenthesisNode','ArrayNode']);
const operators = new Set(['add','subtract','multiply','divide','unaryPlus','unaryMinus','pow','factorial','mod','percentage']);
const toRad = Math.PI / 180;
const number = value => {
 if (typeof value !== 'number' || !Number.isFinite(value)) throw Error('A finite real value is required.');
 return value;
};
const matrix = value => {
 if (!Array.isArray(value) || !value.length || !value.every(row=>Array.isArray(row)&&row.length===value[0].length&&row.length)) throw Error('Enter a rectangular matrix.');
 if(value.length>12||value[0].length>12)throw Error('Use a matrix up to 12 × 12.');
 value.forEach(row=>row.forEach(number));return value;
};
const vector = (value,min=1) => {
 if(!Array.isArray(value)||value.length<min||value.length>250)throw Error('Enter a list in brackets.');
 value.forEach(number);return value;
};
// Rewrite exponential display strings only; the numerical value stays untouched.
export function engineeringDisplay(text) {
 return String(text).replace(/(-?\d+(?:\.\d+)?)[eE]([+-]?\d+)(?!\d)/g,(token,mantissa,exponent)=>{
  const power=Number(exponent);
  if(!Number.isSafeInteger(power)||Math.abs(power)>324)return token;
  const engineeringPower=Math.floor(power/3)*3;
  const scaled=Number((Number(mantissa)*10**(power-engineeringPower)).toPrecision(12));
  if(!engineeringPower)return String(scaled);
  const superscript=String(engineeringPower).replace(/[-0-9]/g,d=>d==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]);
  return scaled+' × 10'+superscript;
 });
}
function format(math,value,forceExponential=false) {
 if(Array.isArray(value))return '['+value.map(item=>format(math,item,forceExponential)).join(', ')+']';
 if(value?.isMatrix)return format(math,value.toArray(),forceExponential);
 if(value?.isComplex){
  const real=format(math,value.re,forceExponential);
  if(!value.im)return real;
  const magnitude=Math.abs(value.im);
  const imaginary=(magnitude===1?'':format(math,magnitude,forceExponential))+'i';
  return value.re?real+(value.im<0?' − ':' + ')+imaginary:(value.im<0?'−':'')+imaginary;
 }
 return engineeringDisplay(math.format(value,{precision:12,notation:forceExponential?'exponential':'auto',lowerExp:-4,upperExp:6}));
}
const valid = (x) => {
 if(typeof x==='number'){number(x);return x}
 if(Array.isArray(x)){x.forEach(valid);return x}
 if(x?.isComplex){number(x.re);number(x.im);return x}
 if(x?.isMatrix)return valid(x.toArray());
 if(x?.isUnit&&Number.isFinite(x.value))return x;
 throw Error('The calculation has no finite result.');
};
function evaluator(math,input,degrees,ans=0,hasX=false) {
 if(!input.trim()||input.length>1500)throw Error('Enter an expression of up to 1,500 characters.');
 const tree=math.parse(input.trim().replaceAll('×','*').replaceAll('÷','/').replaceAll('−','-').replaceAll('π','pi').replaceAll('√','sqrt'));
 let count=0;
 tree.traverse((node,parentPath,parent)=>{
  if(++count>550||!types.has(node.type))throw Error('Unsupported expression.');
  if(node.isFunctionNode&&(!node.fn.isSymbolNode||!functions.has(node.name)))throw Error('Unsupported function.');
  if(node.isOperatorNode&&!operators.has(node.fn))throw Error('Unsupported operator.');
  if(node.isSymbolNode&&!(parent?.isFunctionNode&&parentPath==='fn')&&!['pi','e','i','ans','ANS',...(hasX?['x']:[])].includes(node.name))throw Error('Unknown symbol: '+node.name);
  if(node.isConstantNode)number(node.value);
 });
 const scope=new Map([['ans',ans],['ANS',ans],['ln',math.log],['recip',x=>math.divide(1,x)]]);
 if(degrees){
  for(const f of ['sin','cos','tan','sec','csc','cot'])scope.set(f,x=>math[f](math.multiply(x,toRad)));
  for(const f of ['asin','acos','atan','asec','acsc','acot'])scope.set(f,x=>math.multiply(math[f](x),1/toRad));
  scope.set('atan2',(y,x)=>math.atan2(y,x)/toRad);
 }
 const program=tree.compile();
 return x=>{if(hasX)scope.set('x',x);return valid(program.evaluate(scope))};
}

function root(f,left,right) {
 let a=number(left),b=number(right);
 if(a>=b)throw Error('The lower bound must be smaller than the upper bound.');
 let fa=number(f(a)),fb=number(f(b));
 if(fa===0)return a;
 if(fb===0)return b;
 if(Math.sign(fa)===Math.sign(fb))throw Error('Choose a bracket with opposite signs at its endpoints.');
 const tolerance=1e-9*Math.max(1,Math.min(Math.abs(fa),Math.abs(fb)));
 for(let i=0;i<100;i++){
  const x=a/2+b/2,fx=number(f(x));
  if(Math.abs(fx)<=tolerance)return x;
  if(x===a||x===b)break;
  if(Math.sign(fa)===Math.sign(fx)){a=x;fa=fx}else b=x;
 }
 throw Error('No verified root found in the bracket. Check continuity and the bounds.');
}
function integral(f,a,b) {
 if(a===b)return 0;
 let previous;
 for(let n=32;n<=16384;n*=2){
  const h=(b-a)/n;
  let sum=number(f(a))+number(f(b));
  for(let i=1;i<n;i++)sum+=(i%2?4:2)*number(f(a+i*h));
  const estimate=number(sum*h/3);
  if(previous!==undefined&&Math.abs(estimate-previous)<=1e-8*(1+Math.abs(estimate)))return estimate;
  previous=estimate;
 }
 throw Error('Numerical integration did not converge.');
}
function derivative(f,x){
 let previous;
 for(let i=0;i<12;i++){
  const h=.01*Math.max(1,Math.abs(x))/2**i;
  if(x+h===x||x-h===x)break;
  const estimate=number((number(f(x-2*h))-8*number(f(x-h))+8*number(f(x+h))-number(f(x+2*h)))/(12*h));
  if(previous!==undefined&&Math.abs(estimate-previous)<=1e-7*(1+Math.abs(estimate)))return estimate;
  previous=estimate;
 }
 throw Error('Numerical differentiation did not converge.');
}

export function calculate(math,{mode='scientific',op='evaluate',input='',secondary='',bounds='',degrees=false,ans=0}) {
 const evaluate=(s,x=false)=>evaluator(math,s,degrees,ans,x);
 const result=(value,label='')=>({value:valid(value),text:label+format(math,value)});
 if(mode==='scientific')return result(evaluate(input)());
 if(mode==='matrix'){
  const a=matrix(evaluate(input)());
  if(op==='transpose')return result(math.transpose(a));
  if(op==='determinant')return result(math.det(a));
  if(op==='inverse')return result(math.inv(a));
  const b=evaluate(secondary)();
  if(op==='solve')return result(math.lusolve(a,vector(b)));
  if(op==='add')return result(math.add(a,matrix(b)));
  if(op==='multiply')return result(math.multiply(a,matrix(b)));
 }
 if(mode==='complex'){
  if(op==='rectangular'){
   const r=number(evaluate(input)()),theta=number(evaluate(secondary)())*(degrees?toRad:1);
   if(r<0)throw Error('Magnitude must be nonnegative.');
   return result(math.complex({r,phi:theta}));
  }
  const z=math.complex(evaluate(input)()),mag=math.abs(z),phase=math.arg(z)/(degrees?toRad:1);
  if(op==='polar')return {value:z,text:format(math,mag)+' ∠ '+(mag===0?'undefined':format(math,phase)+(degrees?'°':' rad'))};
  return result(z);
 }
 if(mode==='equation'){
  if(op==='polynomial'){
   const coefficients=vector(evaluate(input)(),2);
   if(coefficients.length>4)throw Error('Polynomial solver accepts degrees 1–3.');
   if(coefficients.at(-1)===0)throw Error('The leading coefficient must be nonzero.');
   const roots=math.polynomialRoot(...coefficients);
   for(const x of roots){
    let residual=0,scale=1;
    for(let i=0;i<coefficients.length;i++){const term=math.multiply(coefficients[i],math.pow(x,i));residual=math.add(residual,term);scale+=math.abs(term)}
    if(!(math.abs(residual)<=scale*1e-7))throw Error('Could not verify the polynomial roots.');
   }
   return result(roots);
  }
  return result(root(evaluate(input,true),number(evaluate(secondary)()),number(evaluate(bounds)())),'Approx. ');
 }
 if(mode==='calculus'){
  const f=evaluate(input,true),a=number(evaluate(secondary)());
  return result(op==='differentiate'?derivative(f,a):integral(f,a,number(evaluate(bounds)())),'Approx. ');
 }
 if(mode==='engineering'){
  if(op==='notation'){const value=number(evaluate(input)());return {value,text:format(math,value,true)}}
  const unitPattern=/^[a-zA-ZµΩ°0-9*/^ -]{1,75}$/;
  if(!unitPattern.test(secondary)||!unitPattern.test(bounds))throw Error('Enter valid source and target units.');
  return result(math.unit(number(evaluate(input)()),secondary).to(bounds));
 }
 if(mode==='statistics'){
  const a=vector(evaluate(input)(),op==='mean'?1:2);
  if(op==='mean')return result(math.mean(a));
  if(op==='variance')return result(math.variance(a,'unbiased'),'Sample variance = ');
  if(op==='deviation')return result(math.std(a,'unbiased'),'Sample standard deviation = ');
  const b=vector(evaluate(secondary)(),2);
  if(a.length!==b.length)throw Error('X and Y lists must have the same length.');
  const x=math.mean(a),y=math.mean(b),xx=math.sum(a.map(v=>(v-x)**2)),yy=math.sum(b.map(v=>(v-y)**2));
  if(!xx)throw Error('Regression needs distinct X values.');
  const xy=math.sum(a.map((v,i)=>(v-x)*(b[i]-y))),slope=xy/xx,intercept=y-slope*x;
  return {value:valid([slope,intercept]),text:'Slope = '+format(math,slope)+'\nIntercept = '+format(math,intercept)+'\nR² = '+(yy?format(math,Math.min(1,xy**2/(xx*yy))):'undefined')};
 }
 throw Error('Unsupported calculator operation.');
}
