"""Deterministic ELL1000 transcript migration. No network, no textbook reproduction.
Run python3 studio/generate.py --input provided_copy.txt to initialize; then run without input.
"""
import re,json,hashlib,argparse,html
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
STUDIO=ROOT/'studio'; RAW=ROOT/'transcript'; ASSETS=ROOT/'assets'
parser=argparse.ArgumentParser();parser.add_argument('--input',type=Path);args=parser.parse_args()
if args.input:
    source=args.input.read_bytes()
    text=source.decode('utf-8')
    starts=[0]+[m.start() for m in re.finditer(r'^### (?:Chapter [23] — (?:DC Network Analysis|Capacitors, Inductors and Transient Response)|ELL1000 — Chapter (?:[4-9]|10|11))$',text,re.M)]
    assert len(starts)==11
    for idx,(x,y) in enumerate(zip(starts,starts[1:]+[len(text)]),1):
        (RAW/f'ch{idx:02}.txt').write_bytes(text[x:y].encode())
restored=json.loads((STUDIO/'restore-formulas.json').read_text())
labels=(STUDIO/'formula-labels.txt').read_text().splitlines()
labels={int(labels[i]):sorted(labels[i+1].split('|'),key=len,reverse=True) for i in range(0,len(labels),2)}
tables=json.loads((STUDIO/'table-restorations.json').read_text())
manual={}
if (STUDIO/'restorations.json').exists():manual=json.loads((STUDIO/'restorations.json').read_text())
titles=['Electrical quantities and circuit elements','DC network analysis','Capacitors, inductors and transient response','Sinusoidal AC circuits','Electromagnetism and magnetic circuits','Three-phase circuits','Transformers','Electrical machines and motors','Operational amplifiers','Comparators and signal interfacing','Measurement, instruments and practical integration']
# Known escaped syntax is a property of the copied export, not mathematical content.
def tex(s):
    s=s.replace('\\\\','\\')
    # Double escaped rows have become \\ after the first pass.
    s=s.replace(r'\[', '[').replace(r'\]',']').replace(r'\*','*').replace(r'\_','_')
    s=re.sub(r'\\(Omega|phi|pi|rfloor)(?=[A-Za-z])',r'\\\1\\qquad ',s)
    s=re.sub(r'\\tag\{([^}]+)\}',r'\\qquad\\text{(\1)}',s)
    s=s.replace('·',' ').replace('µ','micro').replace('−','-').replace('×',r'\times ').replace('μ',r'\mu ').replace('Ω',r'\Omega ').replace('°',r'^{\circ}')
    s=s.replace(r'\boxed{',r'\qquad \boxed{') if not s.lstrip().startswith(r'\boxed{') else s
    return s.strip()
def ismath(s):
    p=s.strip()
    if p.startswith('=') or p.startswith(r'\['):return True
    if p.startswith(('!','|','#','* ','- ','Q')) and not re.match(r'^Q[_=({]',p):return False
    if re.match(r'^\\\\(?:boxed|frac|sqrt|begin|underbrace|overbrace|left|sum|int|mathbf|underline|mathcal|Phi|phi|theta|omega|eta|alpha|beta|gamma|Delta|tau|lambda|mu|rho|sigma|nabla|cos|sin|tan|lim|dot|ddot|overline|%|partial|arg|det|vec|max|min|oint|chi|zeta|varepsilon|epsilon|pi|approx|qquad|text|infty|dfrac|pm|cdot|mathrm|hat)',p):return True
    if re.match(r'^(?:[a-zA-Z][a-zA-Z0-9]*|[0-9.]+|[|]{1,2}[\w_{}]+[|]{1,2})\s*(?:\^[^ =]+|_[{\w]+[^ =]*)?\s*(?:\([^\n]{0,45}?\))?\s*(?:=|\\\\(?:approx|propto|geq|leq|neq|to|rightarrow|cdot|equiv|sim|ll|gg)|[<>])',p):return True
    return bool('\\\\' in p and not re.match(r'^[A-Za-z]{3,} [A-Za-z]{2,}',p) and re.match(r'^[\w\d(\[|+\-][^\n]{0,50}(?:=|\\\\)',p) and not re.match(r'^[A-Za-z]{2,} [A-Za-z]{2,} ',p))
def formula_split(l,n):
    for name in labels.get(n,[]):
        if l.startswith(name) and len(l)>len(name):
            rhs=l[len(name):].strip()
            if rhs and (re.search(r'[=<>]',rhs) or '\\\\' in rhs):
                return name,tex(rhs)
    return None

def mathblock(s,ln):
    raw=s;v=tex(s)
    # explicit multiline expressions; keep environments together, otherwise split at original lines.
    return {'kind':'math','value':v,'sourceLine':ln,'sourceRaw':raw}
def tblock(s,ln,typ='Concept'):
    return {'kind':'text','type':typ,'value':s,'sourceLine':ln}
def table_rows(lines,n):
    rows=[]
    for l in lines:
        cells=[x.strip() for x in l.strip().strip('|').split('|')]
        if all(re.fullmatch(r'[:\- ]+',x or '-') for x in cells):continue
        row=[]
        for j,c in enumerate(cells):
            r=restored.get(str(n),{}).get(cells[0]) if j==1 and not c else None
            row.append({'kind':'math' if r else 'text','value':r or c,**({'restored':True} if r else {})})
        rows.append(row)
    return rows
counts=[];allbytes=b''
for n in range(1,12):
    raw=(RAW/f'ch{n:02}.txt').read_bytes();allbytes+=raw;lines=raw.decode().splitlines()
    blocks=[];sections=[];formulas=[];questions=[];artifacts=[];src_images=[];rev=[];in_formula=False;in_quiz=False;in_revision=False
    def section(title,ln,num=None):
        sections.append({'start':len(blocks),'title':title,'sourceLine':ln,'number':num or 'intro'})
        blocks.append(tblock(title,ln,'Section'))
    section('Chapter introduction',1)
    i=0; math_pending=False
    while i<len(lines):
        ln=i+1;l=lines[i];s=l.strip();i+=1
        if not s:continue
        if re.match(r'^Worked for \d',s):continue
        if re.match(r'^### (?:ELL1000 — )?Chapter '+str(n)+r'\s*(?:— (?!.*(?:mastery|formula|practice|revision|mistakes|checklist)).+)?$',s,re.I) and ln<15:continue
        if s.startswith('### '):
            heading=s[4:]
            m=re.match(rf'^{n}\.(\d+) (\D.+)$',heading)
            if m:
                section(heading,ln,m.group(1));in_formula=False;in_quiz=False;in_revision=False
            elif re.search(r'formula (?:revision )?sheet|quick revision sheet|conceptual mastery test|examination practice|IIT-level examination practice|cumulative revision|mastery checklist|final examination preparation strategy',heading,re.I):
                section(heading,ln,'extra-'+str(ln));in_formula=bool(re.search(r'formula|quick revision',heading,re.I));in_quiz='mastery test' in heading.lower();in_revision='revision' in heading.lower() or 'formula' in heading.lower()
            else:
                blocks.append({'kind':'subheading','value':heading,'sourceLine':ln})
            if re.match(r'Interactive\b',heading,re.I) or heading=='Loaded voltage divider' or 'Interactive Schmitt trigger simulator' in heading:
                aid=f'ell1000-tool-{n:02}-{ln}'
                artifacts.append({'id':aid,'title':heading,'section':len(sections)-1,'sourceLine':ln})
                blocks.append({'kind':'artifact','value':aid,'sourceLine':ln})
            continue
        if s.startswith('!['):
            alt=s[2:s.index('](')] if '](' in s else s[2:]
            # Original photo references are retained in canonical copy; new diagrams are original.
            name=f'copy-fig-{n:02}-{ln}.svg';src_images.append({'line':ln,'alt':alt,'file':name,'section':len(sections)-1})
            blocks.append({'kind':'diagram','value':'courses/ELL1000/assets/'+name,'caption':'Recreated illustration: '+alt,'sourceLine':ln})
            continue
        if s.startswith('|'):
            tab=[l]
            while i<len(lines) and lines[i].strip().startswith('|'):tab.append(lines[i]);i+=1
            rows=table_rows(tab,n)
            for row,values in tables.get(f'{n}:{ln}',{}).items():
                for j,val in enumerate(values):
                    if val is not None:rows[int(row)][j]={'kind':'text' if val.startswith('text:') else 'math','value':val.removeprefix('text:'),'restored':True}
            blocks.append({'kind':'table','value':s,'rows':rows,'sourceLine':ln})
            if in_formula:
                for row in rows[1:]:
                    if len(row)>1 and row[1]['kind']=='math':formulas.append({'name':row[0]['value'],'tex':row[1]['value'],'sourceLine':ln,'restored':True})
            continue
        if re.match(r'^Q\d+\.',s):
            question=s.split('.',1)[1].strip();questions.append({'question':question,'sourceLine':ln,'number':s.split('.',1)[0]})
            blocks.append(tblock(s,ln,'Checkpoint'));continue
        if s=='Reveal answer':
            # No answer bodies were present in the copied widget state.
            if questions:blocks.append({'kind':'answer','value':questions[-1]['number'],'sourceLine':ln});continue
        if in_formula:
            if re.match(r'^\d+ of \d+ formulas$',s):blocks.append(tblock(s,ln));continue
            f=formula_split(s,n)
            if f:
                name,v=f;formulas.append({'name':name,'tex':v,'sourceLine':ln})
                blocks.append({'kind':'subheading','value':name,'sourceLine':ln});blocks.append(mathblock(v,ln));continue
        if ismath(s):
            # Multiline formula groups, including cases/align/matrix and continuation lines.
            ml=[s]
            while i<len(lines) and lines[i].strip() and not lines[i].startswith(('###','|','![')):
                ml.append(lines[i].strip());i+=1
            # No loss; preserve contiguous math as one TeX expression, with original line provenance.
            b=mathblock('\n'.join(ml),ln)
            if str(ln) in manual.get(str(n),{}):b['value']=manual[str(n)][str(ln)];b['restored']=True
            blocks.append(b)
        else:
            # Restore known missing inline math from manually reviewed line-specific corrections.
            v=manual.get(str(n),{}).get(str(ln),s)
            blocks.append(tblock(v,ln))
        if in_revision and blocks[-1]['kind']=='text':rev.append(blocks[-1]['value'])
    if n==9:
        for name,v in restored['9'].items():
            formulas.append({'name':name,'tex':v,'restored':True});blocks.append({'kind':'subheading','value':name});blocks.append({'kind':'math','value':v,'restored':True})
    chapter={'number':n,'title':titles[n-1],'sections':sections,'blocks':blocks,'formulas':formulas,'questions':questions,'artifacts':artifacts,'images':src_images,'revision':rev,'sourceSha256':hashlib.sha256(raw).hexdigest(),'sourceLineCount':len(lines)}
    (STUDIO/f'ch{n:02}.mjs').write_text('// Generated by studio/generate.py from transcript/ch%02d.txt.\nexport default '%n+json.dumps(chapter,ensure_ascii=False,separators=(',',':'))+';\n')
    counts.append({k:len(chapter[k]) for k in ['sections','blocks','formulas','questions','artifacts','images']}|{'chapter':n,'lines':len(lines)})
(STUDIO/'manifest.json').write_text(json.dumps({'sourceSha256':hashlib.sha256(allbytes).hexdigest(),'bytes':len(allbytes),'chapters':counts},indent=2)+'\n')
print(json.dumps(counts))
