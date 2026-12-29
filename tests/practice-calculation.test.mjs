import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {calculate} from '../android-pilot/app/src/main/assets/practice-calculation.mjs';
const require=createRequire(import.meta.url);
const math=require('../shared-vendor/vendor/mathjs/math.js');
const run=(input,opts={})=>calculate(math,{input,...opts}).value;
const near=(a,b,atol=1e-8)=>assert(Math.abs(a-b)<atol,JSON.stringify({a,b}));
assert.equal(run('2+3*4^2'),50);
assert.equal(run('5! + sqrt(16) + 2e3'),2124);
near(run('sin(30)+cos(60)',{degrees:true}),1);
near(run('asin(0.5)',{degrees:true}),30);
near(run('cosh(0)+ln(e)+recip(2)'),2.5);
assert.equal(run('ans+(1/2)',{ans:3}),3.5);
for(const [input,text] of [
 ['1.2e8','120 × 10⁶'],['4.7e-5','47 × 10⁻⁶'],['6.6743e-11','66.743 × 10⁻¹²'],
 ['2.5e9','2.5 × 10⁹'],['-2.5e9','-2.5 × 10⁹'],['0','0'],['1234.5','1234.5'],
 ['5e-324','5 × 10⁻³²⁴']
])assert.equal(calculate(math,{input}).text,text,input);
assert.match(calculate(math,{input:'complex(2.5e9,-4.7e-5)',mode:'complex'}).text,/2\.5 × 10⁹.*47 × 10⁻⁶i/);
assert.deepEqual(run('[[1,2],[3,4]]',{mode:'matrix',op:'multiply',secondary:'[[1,0],[0,2]]'}),[[1,4],[3,8]]);
assert.deepEqual(run('[[1,2],[3,4]]',{mode:'matrix',op:'add',secondary:'[[1,0],[0,2]]'}),[[2,2],[3,6]]);
assert.equal(run('[[1,2],[3,4]]',{mode:'matrix',op:'determinant'}),-2);
assert.deepEqual(run('[[1,2],[3,4]]',{mode:'matrix',op:'transpose'}),[[1,3],[2,4]]);
near(run('[[1,2],[3,4]]',{mode:'matrix',op:'inverse'})[0][0],-2);
assert.deepEqual(run('[[1,2],[3,4]]',{mode:'matrix',op:'solve',secondary:'[5,11]'}),[[1],[2]]);
const c=run('(1+i)^2',{mode:'complex'});
near(c.re,0);near(c.im,2);
near(run('2',{mode:'complex',op:'rectangular',secondary:'90',degrees:true}).im,2);
assert.equal(calculate(math,{mode:'complex',op:'polar',input:'1+i',degrees:true}).text,'1.41421356237 ∠ 45°');
assert.deepEqual(run('[-6,11,-6,1]',{mode:'equation',op:'polynomial'}).sort(),[1,2,3]);
near(run('x^2-2',{mode:'equation',op:'bracket',secondary:'0',bounds:'2'}),Math.SQRT2);
near(run('x^3',{mode:'calculus',op:'differentiate',secondary:'2'}),12);
near(run('x^2',{mode:'calculus',op:'integrate',secondary:'0',bounds:'1'}),1/3);
assert.equal(run('2.5',{mode:'engineering',op:'convert',secondary:'km',bounds:'m'}).toNumber(),2500);
assert.equal(calculate(math,{mode:'engineering',op:'notation',input:'1.3e-5'}).text,'13 × 10⁻⁶');
assert.equal(run('[1,2,3]',{mode:'statistics',op:'mean'}),2);
assert.equal(run('[1,2,3]',{mode:'statistics',op:'variance'}),1);
assert.equal(run('[1,2,3]',{mode:'statistics',op:'deviation'}),1);
assert.deepEqual(run('[1,2,3]',{mode:'statistics',op:'regression',secondary:'[5,7,9]'}),[2,3]);
for(const [expr,opts] of [
 ['x=2',{}],['import("a")',{}],['constructor(1)',{}],['1/0',{}],
 ['1/x',{mode:'equation',op:'bracket',secondary:'-1',bounds:'1'}],
 ['x^2+1',{mode:'equation',op:'bracket',secondary:'-1',bounds:'1'}],
 ['[1,0]',{mode:'equation',op:'polynomial'}],
 ['[[1,1],[1,1]]',{mode:'matrix',op:'inverse'}],
 ['1',{mode:'engineering',op:'convert',secondary:'m',bounds:'s'}],
 ['[1,1]',{mode:'statistics',op:'regression',secondary:'[2,3]'}]
])assert.throws(()=>run(expr,opts),expr);
console.log('Practice calculator: offline runtime, seven modes, valid inputs and error cases passed.');
