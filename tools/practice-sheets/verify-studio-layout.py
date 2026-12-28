from pathlib import Path
import fitz,json,re,collections
issues=[]; counts=collections.Counter()
def words(pdf,rects):
 parts=[]
 for r in rects:
  page=pdf[r['page']]
  x,y,w,h=[r[k] for k in ('x','y','width','height')]
  box=fitz.Rect(x,y,x+w,y+h)
  assert box in page.rect,(pdf.name,r)
  parts.append(page.get_text(clip=box))
 return re.sub(r'\s+', ' ', ''.join(parts)).strip()
for p in sorted(Path('courses').glob('*/practice-sheets/ch*-studio.json')):
 s=json.loads(p.read_text())
 code=p.parts[1]; ch=int(p.name[2:4])
 qrx={'AML2050':rf'{ch}\.' ,'AML2060':r'\bQ\.\s*','AML2070':r'(?<!\d)','AML2080':r'\bQuestion\s+','ELL1000':r'\bQuestion\s+','PYL1002':r'\b(?:Q\.?\s*|Question\s+)'}[code]
 with fitz.open(p.with_name(p.name.replace('-studio.json','-questions.pdf'))) as qpdf,fitz.open(s['solutionFile']) as apdf:
  assert len(apdf)==s['solutionsPages']
  for q in s['questions']:
   n=q['number']
   prompt=words(qpdf,q['stem'])
   answer=words(apdf,q['answer'])
   counts['questions']+=1;counts['worked']+=q.get('supplemental',False)
   if not re.search(qrx+rf'{n}\b',prompt[:110]):issues.append((code,ch,n,'stem',prompt[:100]))
   if not answer or q.get('supplemental') and 'Supplemental worked solution' not in answer[:130]:
    issues.append((code,ch,n,'answer',answer[:100]))
print(dict(counts),'issues',len(issues))
for x in issues[:35]:print(x)

if issues:
    raise SystemExit(1)
