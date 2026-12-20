// Uploaded bytes are parsed as inert content, never injected as HTML or executed.
const el=(tag,text,p)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;p.append(n);return n};
let mammothPromise;
function mammothLibrary(){if(globalThis.mammoth)return Promise.resolve(globalThis.mammoth);return mammothPromise??=new Promise((ok,no)=>{let s=document.createElement('script');s.src='mammoth/mammoth.browser.min.js';s.onload=()=>ok(globalThis.mammoth);s.onerror=()=>{mammothPromise=null;no(Error('DOCX reader unavailable'))};document.head.append(s)})}
export async function previewDocument(doc,root){
 const blob=doc.blob,ext=doc.title.toLowerCase().split('.').at(-1);root.replaceChildren();
 if(blob.size>64*1024*1024)throw Error('Preview size limit is 64 MB; the original file is still downloadable.');
 if(blob.type.startsWith('image/')){const im=el('img',undefined,root);const url=URL.createObjectURL(blob);im.onload=im.onerror=()=>URL.revokeObjectURL(url);im.src=url;im.alt=doc.title;return}
 if(blob.type.startsWith('text/')||['txt','csv','md'].includes(ext)){el('pre',await blob.text(),root);return}
 if(blob.type==='application/pdf'||ext==='pdf'){
  const pdfjs=await import('./pdfjs/pdf.mjs');pdfjs.GlobalWorkerOptions.workerSrc=new URL('./pdfjs/pdf.worker.mjs',import.meta.url).href;
  const pdf=await pdfjs.getDocument({data:new Uint8Array(await blob.arrayBuffer()),isEvalSupported:false,enableXfa:false,cMapUrl:new URL('./pdfjs/cmaps/',import.meta.url).href,cMapPacked:true,standardFontDataUrl:new URL('./pdfjs/standard_fonts/',import.meta.url).href,useSystemFonts:true}).promise;
  const label=el('p','',root),nav=el('div',undefined,root),prev=el('button','Previous page',nav),next=el('button','Next page',nav),extract=el('button','Extract page text',nav),canvas=el('canvas',undefined,root),out=el('div',undefined,root);canvas.className='pdf-page';let current=1,busy=false;
  async function draw(){if(busy)return;busy=true;prev.disabled=next.disabled=extract.disabled=true;try{const page=await pdf.getPage(current),base=page.getViewport({scale:1}),scale=Math.min(2,Math.max(0.6,(root.clientWidth||340)/base.width)),view=page.getViewport({scale});canvas.width=Math.ceil(view.width);canvas.height=Math.ceil(view.height);await page.render({canvasContext:canvas.getContext('2d'),viewport:view}).promise;label.textContent='PDF page '+current+' of '+pdf.numPages;out.replaceChildren()}finally{busy=false;prev.disabled=current===1;next.disabled=current===pdf.numPages;extract.disabled=false}}
  const move=delta=>async()=>{if(busy)return;current=Math.min(pdf.numPages,Math.max(1,current+delta));try{await draw()}catch(e){label.textContent='Preview error: '+e.message}};
  prev.onclick=move(-1);next.onclick=move(1);extract.onclick=async()=>{try{const p=await pdf.getPage(current),content=await p.getTextContent(),value=content.items.map(x=>x.str??'').join(' ');out.replaceChildren();el('h3','Extracted PDF text (not generated)',out);el('pre',value||'No extractable text on this page. OCR is not implemented.',out)}catch(e){el('p','Text extraction failed: '+e.message,out)}};await draw();return
 }
 if(ext==='docx'||blob.type==='application/vnd.openxmlformats-officedocument.wordprocessingml.document'){
  const lib=await mammothLibrary();const result=await lib.extractRawText({arrayBuffer:await blob.arrayBuffer()});el('h3','Extracted DOCX text (formatting simplified)',root);el('pre',result.value||'No text extracted.',root);if(result.messages.length)el('small','Some document formatting or content may not be represented in this text preview.',root);return
 }
 el('p','No in-app preview for this format. The original bytes are stored locally and can be downloaded.',root)
}
