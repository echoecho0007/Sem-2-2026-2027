// Emits the set of LaTeX control words appearing in source_txt that KaTeX accepts (used by the importer to split run-together commands such as \omegaP).
import fs from 'node:fs';import {createRequire} from 'node:module';const require=createRequire(import.meta.url);const katex=require(process.cwd()+'/node_modules/katex');
const words=new Set();for(const f of fs.readdirSync('source_txt'))for(const m of fs.readFileSync('source_txt/'+f,'utf8').matchAll(/\\\\([A-Za-z]+)/g)){const w=m[1];for(let i=1;i<=w.length;i++)words.add(w.slice(0,i))}
const ok=[];for(const w of words){for(const probe of ['\\'+w+'(x\\right)','\\left(x\\'+w+')','\\'+w+' x','\\'+w+'[x]{y}','\\'+w,'\\'+w+'{x}','\\'+w+'{x}{y}','\\begin{'+w+'}x\\end{'+w+'}']){try{katex.renderToString(probe,{throwOnError:true,strict:'ignore'});ok.push(w);break}catch(e){}}}
fs.writeFileSync('tools/notes-import/katex-commands.json',JSON.stringify(ok.sort()));console.log(ok.length,'commands');
