from pathlib import Path
import re, json, sys, hashlib, subprocess, shutil, tempfile
from concurrent.futures import ThreadPoolExecutor
import fitz

repo = Path(sys.argv[1]).resolve()
work = Path(sys.argv[2]).resolve()
work.mkdir(exist_ok=True)
source = repo / 'practice-source'
catalog = json.loads((repo/'tools/practice-sheets/import-audit.json').read_text())['courses']
out = work/'documents'
BEGIN = r'\begin{document}'
END = r'\end{document}'
markers = r'''
\usepackage{float}
\newwrite\hubpositions
\immediate\openout\hubpositions=positions.txt
\newcommand\hubmark[1]{\par\pdfsavepos\write\hubpositions{#1 \thepage\space\the\pdflastypos}}
\pdfinfoomitdate=1
\pdftrailerid{}
'''
Q = {
 'AML2050':r'^\\Q\{', 'AML2060':r'^\\Q\{',
 'AML2070':r'^\\noindent\\textbf\{(\d+)\.\}',
 'AML2080':r'^(?:\\sectionrule)?\\textbf\{Question (\d+)\}',
 'ELL1000':r'^\\question\{',
 'PYL1002':r'^\\(?:question\{|stepcounter\{qnum\})',
}
ANS = {
 'AML2050':r'^\\textbf\{\d+\.(\d+)\}',
 'AML2070':r'^(?:\\medskip\s*)?(?:\\noindent\s*)?\\textbf\{Q(\d+)\b',
 'AML2080':r'^(?:\\medskip\s*)?(?:\\noindent\s*)?\\textbf\{Q(\d+)\.',
 'ELL1000':r'^(?:\\medskip\s*)?(?:\\noindent\s*)?\\textbf\{Q(\d+)\b',
}
def split_at(pat, text):
    hits = list(re.finditer(pat, text, re.M))
    return text[:hits[0].start()] if hits else text, [(m,text[m.start():hits[i+1].start() if i+1<len(hits) else len(text)]) for i,m in enumerate(hits)]
def mark(label):
    return '\n\\hubmark{'+label+'}\n'
def split_answers(c, text):
    lines = list(re.finditer(r'(?im)^.*(?:answer key|solution hints).*$', text))
    for hit in lines:
        line = hit.group().lower()
        if line.startswith('%') or 'see separate' in line or ('provided' in line and 'textbf' not in line):
            continue
        if 'textbf' in line or '\\section*' in line or (c=='AML2070' and '\\normalsize' in line):
            pivot = list(re.finditer(r'(?m)^\s*\\(?:newpage|clearpage)\b', text[:hit.end()]))
            if pivot:
                start=pivot[-1].start()
            else:
                start=text.rfind(r'\begin{center}',0,hit.end())
                if start<0 or hit.start()-start>350:
                    raise ValueError(f'Could not find key break: {line}')
            return text[:start], text[start:].replace(r'\newpage','',1).lstrip()
    raise ValueError('No answers header found')
def get_data(c,n):
    files = sorted(p for p in (source/c).rglob('*.tex') if re.search(r'ch\d{2}|practice-sheets',p.stem,re.I) and p.name!='AML2060_Ch01_Practice.tex')
    path=files[0] if c=='AML2050' else next(p for p in files if re.search(f'ch{n:02}',p.stem,re.I))
    tex=path.read_text()
    pre, body=tex.split(BEGIN,1)
    body=body.split(END,1)[0]
    if c=='AML2050':
        questions, whole_key=body.split(r'\section*{Concise Answer Key}',1)
        chapters=split_at(r'^\\section\{',questions)[1]
        assert len(chapters)==14
        text=chapters[n-1][1].split('% ANSWER KEY')[0]
        text=re.sub(r'\s*\\(?:newpage|clearpage)\s*\n','\n',text)
        head, qs=split_at(Q[c],text)
        head=r'\setcounter{section}{'+str(n-1)+'}\n'+head
        keys=split_at(r'^\\subsection\*\{Chapter \d+\}',whole_key)[1]
        assert len(keys)==14
        key_text=keys[n-1][1].split('\n',1)[1]
        solutions=dict((int(m[1]),x) for m,x in split_at(ANS[c],key_text)[1])
        return path,pre,head,[x for _,x in qs],solutions,""
    if c=='AML2060':
        head, qs=split_at(Q[c],body)
        prompts=[];solutions={}
        for i,(_,q) in enumerate(qs,1):
            prompt,key=re.split(r'(?m)^\\soln\b',q,maxsplit=1)
            prompts.append(prompt)
            solutions[i]='\\noindent\\textbf{Q'+str(i)+'.} '+key
        return path,pre,head,prompts,solutions,""
    prompts,key=split_answers(c,body)
    head, qs=split_at(Q[c],prompts)
    keyintro=''
    if c=='PYL1002':
        rows={}
        for line in key.splitlines():
            match=re.match(r"^\s*(\d+)([^&]*)\s*&\s*(.*?)\\\\\s*$",line)
            if not match:
                continue
            n,part,value=match.groups()
            rows.setdefault(int(n),[]).append(r"\noindent\textbf{"+n+part.strip()+"} "+value+r"\par"+"\n")
        solutions={i:''.join(v) for i,v in rows.items()}
    else:
        keyintro,rows=split_at(ANS[c],key)
        solutions=dict((int(m[1]),x) for m,x in rows)
        if len(solutions)!=len(rows):
            raise ValueError('Duplicate answer numbers')
    return path,pre,head,[x for _,x in qs],solutions,keyintro

def fix_presentation(s):
    # Brace TeX control-sequence subscripts without changing the expression.
    s=re.sub(r"([_^])(\\(?:max|min|infty|textstyle|mathrm))(?=[^A-Za-z{])",r"\1{\2}",s)
    # The source figures remain in reading order at their authored location.
    return re.sub(r'\\begin\{figure\}(?:\[[^\]]*\])?',lambda _:r'\begin{figure}[H]',s)
def render(path,pre,body,doc,folder):
    folder.mkdir(parents=True,exist_ok=True)
    text=pre+markers+BEGIN+r'''
\typeout{HUBTOP \the\dimexpr1in+\voffset+\topmargin+\headheight+\headsep\relax}
\typeout{HUBHEIGHT \the\textheight}
\typeout{HUBLEFT \the\dimexpr1in+\hoffset+\oddsidemargin\relax}
\typeout{HUBWIDTH \the\textwidth}
'''+fix_presentation(body)+'\n'+END+'\n'
    (folder/'document.tex').write_text(text)
    run=subprocess.run(['pdflatex','-interaction=nonstopmode','-halt-on-error','-no-shell-escape','-output-directory='+str(folder),str(folder/'document.tex')],cwd=path.parent,capture_output=True,text=True,timeout=240)
    (folder/'console.log').write_text(run.stdout+run.stderr)
    if run.returncode: raise RuntimeError('LaTeX error: '+str(folder)+'\n'+'\n'.join(run.stdout.splitlines()[-13:]))
    pos={}
    with fitz.open(folder/'document.pdf') as pdf:
        for line in (folder/'positions.txt').read_text().splitlines():
            label,p,y=line.split()
            page=int(p)-1
            assert label not in pos
            pos[label]=(page,round(pdf[page].rect.height-int(y)/65536*72/72.27,3))
        pages=len(pdf)
    doc.parent.mkdir(parents=True,exist_ok=True)
    shutil.copyfile(folder/'document.pdf',doc)
    metric=lambda tag:float(re.search(r'HUB'+tag+r' ([0-9.]+)pt',run.stdout)[1])*72/72.27
    return pos,pages,dict(left=metric('LEFT'),top=metric('TOP'),height=metric('HEIGHT'),width=metric('WIDTH'))

def build(job):
    c,n=job
    path,pre,head,questions,keys,keyintro=get_data(c,n)
    expected=catalog[c]['chapters'][n-1]['questions']
    if len(questions)!=expected: raise ValueError(f'{c} ch{n}: {len(questions)} questions, expected {expected}')
    unassigned=[]
    if c=='AML2080':
        for i,key in tuple(keys.items()):
            group=re.search(r'(?m)^(?:\\medskip\s*)?\\textbf\{Q\d+--Q\d+',key)
            if group:
                unassigned.append(key[group.start():])
                keys[i]=key[:group.start()]
    corrected_entries = {'AML2050': {1: {4}}}
    replace = corrected_entries.get(c, {}).get(n, set())
    derived_path = repo / 'tools/practice-sheets/worked-solutions' / c / f'ch{n:02}.tex'
    derived = {}
    provenance = {}
    if derived_path.exists():
        prefix, blocks = split_at(ANS[c], derived_path.read_text())
        if prefix.strip():
            raise ValueError('Worked solution file must start with a numbered answer')
        for match, answer in blocks:
            number = int(match[1])
            if not 1 <= number <= expected or number in derived or ((number in keys) != (number in replace)):
                raise ValueError(f'Conflicting worked solution number: {number}')
            derived[number] = answer
        keys.update(derived)
        provenance = {'file': str(derived_path.relative_to(repo)), 'sha256': hashlib.sha256(derived_path.read_bytes()).hexdigest()}
    qbody=head+mark('intro-end')
    for i,question in enumerate(questions,1):
        body=question
        sub=re.search(r'(?m)^\\begin\{parts\}|^\\begin\{enumerate\}\[[^\n]*(?:alph|label=\(a\))',body)
        if sub:
            a,b=body[:sub.start()],body[sub.start():]
            body=a+mark(f'q{i}-stem')+b
        qbody+=mark(f'q{i}-start')+body+mark(f'q{i}-end')
    sbody=keyintro or ('\\section*{'+c+' — Chapter '+str(n)+' — Solutions}\n')
    for i,key in sorted(keys.items()):
        attribution = r'\noindent\textit{Supplemental worked solution}\par' if i in derived else ''
        sbody+=mark(f'q{i}-start')+attribution+'\n'+key+mark(f'q{i}-end')
    if unassigned:
        sbody+=r'\subsection*{Additional source hints}'+ '\n'+'\n'.join(unassigned)
    chapter=out/c/f'ch{n:02}.pdf'
    sol=out/c/f'ch{n:02}-solutions.pdf'
    qpos,pages,qframe=render(path,pre,qbody,chapter,work/c/f'ch{n:02}-q')
    spos,spages,sframe=render(path,pre,sbody,sol,work/c/f'ch{n:02}-s') if keys else ({},0,{})
    missing=[i for i in range(1,expected+1) if i not in keys]
    return dict(course=c,number=n,source=str(path.relative_to(repo)),sha256=hashlib.sha256(path.read_bytes()).hexdigest(),questions=expected,pages=pages,solutionsPages=spages,missing=missing,derived=sorted(derived),workedSource=provenance,questionAnchors=qpos,solutionAnchors=spos,questionFrame=qframe,solutionFrame=sframe)

jobs=[(c,m['number']) for c,col in catalog.items() for m in col['chapters']]
if len(sys.argv)>3: jobs=[(c,n) for c,n in jobs if c==sys.argv[3] and (len(sys.argv)<5 or n==int(sys.argv[4]))]
if '--inventory' in sys.argv:
    for c,col in catalog.items():
        for e in col['chapters']:
            n=e['number']
            try:
                path,preamble,intro,prompts,answers,_=get_data(c,n)
                missing=[i for i in range(1,len(prompts)+1) if i not in answers]
                print(c,n,len(prompts),e['questions'],len(answers),missing)
            except Exception as error:
                print(c,n,'ERROR',error)
    sys.exit(0)
report=[]
with ThreadPoolExecutor(5) as pool:
    for (c,n),future in zip(jobs,[pool.submit(build,k) for k in jobs]):
        try:
            r=future.result()
            print(c,n,r['questions'],r['pages'],r['solutionsPages'],'missing',r['missing'],flush=True)
            report.append(r)
        except Exception as e:
            print(c,n,'ERROR',e,flush=True)
            report.append(dict(course=c,number=n,error=str(e)))
(work/'audit.json').write_text(json.dumps(report,indent=2)+'\n')
