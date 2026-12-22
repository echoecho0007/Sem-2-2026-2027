"""Author-approved reconstruction overlays, separate from the immutable transcript."""
from pathlib import Path
import re
ROOT=Path(__file__).resolve().parent/'source'
def inline(s):
    return re.sub(r'\[\[(.*?)\]\]',lambda m:r'\('+m[1]+r'\)',s)
def load():
    text={}
    for line in (ROOT/'inline-repairs.txt').read_text().splitlines():
        if line and not line.startswith('#'):
            n,val=line.split('|',1);text[int(n)]=inline(val)
    tables={}
    for line in (ROOT/'table-repairs.txt').read_text().splitlines():
        if line.isdigit():key=int(line);tables[key]=[]
        elif line and not line.startswith('#'):tables[key].append(line.split('~'))
    sols={}
    for line in (ROOT/'solutions.txt').read_text().splitlines():
        if line.startswith('CH'):ch=int(line[2:]);sols[ch]=[]
        elif line and not line.startswith('#'):sols[ch].append(inline(line))
    return text,tables,sols
def apply(c,sections,practice,checks,heads,gaps,ch,last):
    text,tables,sols=load(); repaired=set();counts=dict(inline=0,cells=0,solutions=0,supplement=0)
    for b in c['blocks']:
        n=b['sourceLine']
        if n in text and b['kind']=='text' and b.get('role')!='table':
            b['originalValue']=b['value'];b['value']=text[n];b['reconstructed']=True;counts['inline']+=1;repaired.add(n)
        if b.get('role')=='table' and n in tables:
            # Preserve the literal original and attach a separate explicitly typed cell projection.
            rows=[[v.strip() for v in r.strip().strip('|').split('|')] for r in b['value'].splitlines() if not re.fullmatch(r'\s*\|[\s|:-]+\|\s*',r)]
            for i,row in enumerate(tables[n],1):
                if i>=len(rows):break
                for j,val in enumerate(row):
                    if val and j<len(rows[i]):
                        # Leave deliberate text intact except where a partial missing expression is restored.
                        original=rows[i][j]
                        sub=val[1:] if val.startswith('!') else r'\('+val+r'\)'
                        if original.startswith(',') and not val.startswith('!'):sub+=original
                        rows[i][j]=sub;counts['cells']+=1
            b['cells']=rows;b['reconstructed']=True
            # table, all actual empty cells required to be filled before resolving.
            if all(v.strip() for row in rows for v in row):repaired.add(n)
    if ch<10:
        assert len(sols[ch])==len(practice)
        for q,answer in zip(practice,sols[ch]):
            q['answer']=answer;q['answerProvenance']='Reconstructed original worked answer, not recovered hidden transcript';counts['solutions']+=1
    else:
        for line in (ROOT/'chapter10-supplement.txt').read_text().splitlines():
            if not line or line.startswith('#'):continue
            kind,value=line.split('|',1);idx=len(c['blocks'])
            b=dict(kind='text',type='Concept',value=inline(value),sourceLine=last,reconstructed=True,provenance='Original supplementary explanation based on course plan and Morin dispersion concepts')
            if kind=='H':
                b['role']='section-heading';sections.append([idx,value]);heads.append([idx,value])
            elif kind=='M':
                b=dict(kind='math',value=value,sourceLine=last,reconstructed=True,provenance='Original supplementary equation')
                c['formulas'].append(dict(id=f'pyl1002-10-supplement-f{len(c["formulas"])+1}',name=sections[-1][1],tex=value,variables='See the reconstructed continuation and original Chapter 10 notation.',units='Use consistent SI units.',conditions='Reconstructed supplementary equation; see Chapter 10 for assumptions.',example='See the corresponding worked examples and practice.'))
            elif kind=='Q':
                question,ans=value.split('|',1);qid=f'q{len(practice)+1}';question=f'Problem {len(practice)+1}. {question}'
                b.update(value=question,role='question')
                practice.append(dict(id=qid,question=question,displayQuestion=question,answer=ans,hint='Use the relevant dispersion or wave-speed derivation.',type='Derivation' if 'derive' in question.lower() or 'show' in question.lower() else 'Numerical',difficulty='Intermediate',marks=5,block=idx,sourceLine=last,answerProvenance='Original reconstructed practice'))
                c['blocks'].append(b);b=dict(kind='text',value='Reveal solution',sourceLine=last,role='reveal',questionId=qid,type='Concept',reconstructed=True);counts['solutions']+=1
            elif kind=='P':b['role']='check-progress'
            elif kind=='C':
                b['role']='check';checks.append(value)
            c['blocks'].append(b);counts['supplement']+=1
        c['shortNotes']='\n'.join(checks)
    # retain heuristic audit hits and mark recovered ones instead of deleting evidence
    for g in gaps:
        g['status']='reconstructed' if g['line'] in repaired else 'review-needed'
    return counts
