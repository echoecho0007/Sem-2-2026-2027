#!/usr/bin/env python3
"""Deterministic, loss-aware projection of the user-supplied conversation copy."""
import hashlib, json, re
from reconstruct import apply
from pathlib import Path
ROOT=Path(__file__).resolve().parent
SOURCE=ROOT/'source/chapters.txt'
TITLES=['Oscillation Foundations','Damping and Driving','Coupled Oscillators and Normal Modes','Fourier Analysis','Mechanical Wave Fundamentals','Longitudinal Waves and Sound','Boundaries and Doppler Applications','Electromagnetic Waves and Polarization','Wavefronts, Interference and Diffraction','Dispersion and Advanced Wave Examples']
REFS=['Morin §1.1; Crawford §§1.2–1.3','Morin §§1.2–1.3; Crawford §3.2','Morin Ch. 2','Morin Ch. 3','Morin Ch. 4','Morin Ch. 5','Morin §§4.2–4.3, 7.2','Morin Ch. 8','Morin Ch. 9','Morin Chs. 6–7 and supplementary topics']
def dump(p, data, prefix=''):
    p.write_text(prefix+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n' if prefix else json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
def normalize(s):
    # Markdown clipboard doubled TeX escapes and separately escaped literal brackets.
    return s.replace('\\\\','\\').replace('\\[','[').replace('\\]',']').replace('\\*','*').replace('\\omegaa_{','\\omega\\qquad a_{').replace('}\\boxed{','}\\qquad\\boxed{')
def is_math(s):
    if s.startswith(('###','|','* ','- ','![','Problem ','Question ')):return False
    if '\\\\' in s:
        if re.search(r'^[A-Z][a-z]+(?: [a-z]+){2,}',s):return False
        return True
    # Standalone equations copied with no display delimiters. Require mathematical syntax
    # and no prose, rather than treating arbitrary numbers or punctuation as math.
    if re.search(r'[=<>^_±≤≥≈∝∫√]',s) and len(s)<260 and not re.search(r'[A-Za-z]{3,}\s+[A-Za-z]{3,}',s):
        if not re.search(r'(?:https?://|\b(?:means|where|and|or|for|versus|from|to|is|with|mode|phase|frequency|energy|time|ratio|wavelength)\b)',s,re.I):return True
    return False
def boxes(tex):
    out=[]
    for m in re.finditer(r'\\boxed\{',tex):
        p=m.end();depth=1
        while p<len(tex) and depth:
            if tex[p]=='{' and (p==0 or tex[p-1]!='\\'):depth+=1
            if tex[p]=='}' and (p==0 or tex[p-1]!='\\'):depth-=1
            p+=1
        if not depth:out.append(tex[m.start():p])
    return out
def major(h,ch):
    return bool(re.match(rf'^{ch}\.\d+\s',h) or re.match(r'^Part [A-Z]\b',h) or re.match(r'^Chapter \d+ (?:– |syllabus$)',h) or h in ['Chapter roadmap','Chapter syllabus','Important conceptual traps','Examination derivation priorities','Most important derivations for examinations','Overall course progress','Reference verification','Textbook coverage note','Reference reading to complete','Textbook reading map','Reference book alignment'])
def category(level,q):
    return ['Foundation','Intermediate','Advanced','Advanced'][min(int(level or 1)-1,3)]
def parse(raw,offset,ch):
    blocks=[]; sections=[[0,'Introduction and reference readings']]; practice=[]; checks=[]; images=[]; headings=[]; formulae=[]; formula_seen=set(); gaps=[]; mastery=False; check_count=0; pending=[]; level='';lasttitle=sections[0][1]; revision=False
    def add(kind,value,line,**extra):
        b=dict(kind=kind,value=value,sourceLine=line,**extra);blocks.append(b);return len(blocks)-1
    def formula(t,name,line):
        if t in formula_seen:return
        formula_seen.add(t);formulae.append(dict(id=f'pyl1002-{ch:02d}-f{len(formulae)+1:03d}',name=name,tex=t,variables='See the notation and definitions in the linked teaching section.',units='See the derivation and conditions in the chapter.',conditions=f'Original equation from source line {line}; {lasttitle}.',example='See the worked examples in this chapter.'))
    parts=re.split(r'(\n[ \t]*\n+)',raw)
    line=offset
    for p in parts:
        l=line;line+=p.count('\n')
        if not p.strip():continue
        s=p.strip('\n')
        if re.match(r'^Worked for ',s):continue  # response timing retained in source, not lesson
        if s.startswith('### '):
            h=s[4:]
            if re.match(r'^Chapter \d+ (?:of 10:|– )',h) and TITLES[ch-1] in h:
                add('text',h,l,role='heading',type='Concept');headings.append([len(blocks)-1,h]);continue
            # only major instructional headings become jump targets; other headings are
            # explicit subheading blocks so every label remains in the stream.
            if major(h,ch):
                if sections[-1][0]!=len(blocks):sections.append([len(blocks),h])
                else:
                    # preserve consecutive headings (part label then numbered subsection)
                    add('text',h,l,role='heading',type='Concept')
                    headings.append([len(blocks)-1,h]);continue
                lasttitle=h;revision=bool(re.search(r'formula (?:revision )?sheet',h,re.I))
                if 'Mastery checklist' in h:mastery=True
                elif mastery:mastery=False
                # keep source heading as a block for source/section audit; DOM skips
                # redundant rendered copy because shared studio already renders heading.
                add('text',h,l,role='section-heading',type='Concept')
            else:
                add('text',h,l,role='heading',type='Concept')
            headings.append([len(blocks)-1,h])
            continue
        if re.match(r'^\d+/\d+$',s) and mastery:
            check_count=int(s.split('/')[1]);add('text',s,l,role='check-progress',type='Concept');continue
        if mastery and check_count and len(checks)<check_count and not re.match(r'^\d+%|^\d+/\d+',s):
            checks.append(s);add('text',s,l,role='check',type='Concept');continue
        if s.startswith('!['):
            m=re.fullmatch(r'!\[(.*?)\]\((.*?)\)',s,re.S)
            if m:
                idx=add('text',m[1] or 'Image reference (no caption in copy)',l,role='image',type='Concept')
                images.append(dict(block=idx,alt=m[1],url=m[2],line=l,section=lasttitle));continue
        if s.startswith('|'):
            idx=add('text',s,l,role='table',type='Concept')
            rows=[x.strip().strip('|').split('|') for x in s.splitlines()]
            if len(rows)>2 and any(not c.strip() for row in rows[2:] for c in row):
                gaps.append(dict(line=l,block=idx,kind='empty-table-cells'))
            continue
        if re.match(r'^Level \d+',s):
            level=re.match(r'^Level (\d+)',s).group(1)
        if re.match(r'^Problem \d+\.',s):
            idx=add('text',s,l,role='question',type='Concept')
            entry=dict(id=f'q{len(practice)+1}',question=s,displayQuestion=s,answer='The original reveal-answer content was not included in the supplied transcript.',hint='Review the related chapter derivations before attempting.',type='Derivation' if re.search(r'\b(prove|derive|show)\b',s,re.I) else 'Conceptual' if re.search(r'\b(explain|why|discuss)\b',s,re.I) else 'Numerical',difficulty=category(level,s),marks=3 if level in ('','1') else 5 if level=='2' else 8,block=idx,sourceLine=l)
            practice.append(entry);continue
        if s in ('Reveal solution','Reveal answer'):
            add('text',s,l,role='reveal',type='Concept',questionId=practice[-1]['id'] if practice else '')
            continue
        if is_math(s):
            t=normalize(s)
            # The source includes joined display formulas; preserve as one expression unless
            # KaTeX validation identifies a specific malformed projection.
            for piece in re.split(r'(?<=\\tag\{[0-9]\})',t) if t.count('\\tag{')>1 else [t]:
                if piece: add('math',piece,l)
            if revision:
                for t2 in boxes(t) or [t]:formula(t2,lasttitle,l)
            elif '\\boxed{' in t:
                # capture a bounded set by section (reference library also retains all equations in lessons)
                for t2 in boxes(t):
                    if not any(f['name']==lasttitle for f in formulae):formula(t2,lasttitle,l)
            continue
        if re.search(r'\\\\[A-Za-z]',s):
            gaps.append(dict(line=l,block=len(blocks),kind='mixed-tex-prose'))
        if re.search(r'(?:\b(?:where|when|if|for|at|with|let|denote|is|and|from|to|of|versus|given|assuming|suppose|since)\s*[,.:]|\s,\s|\bwhere is\b)',s,re.I) and re.search(r'\s[,.]|where is|where and',s,re.I):
            gaps.append(dict(line=l,block=len(blocks),kind='possible-missing-inline-math'))
        add('text',s,l,type='Concept')
    # source formula tables lost math cells; cite a bounded collection of actual boxed
    # derivations rather than filling missing table cells from memory.
    if not formulae:
        for b in blocks:
            if b['kind']=='math' and '\\boxed' in b['value']:
                for t in boxes(b['value'])[:1]:formula(t,'Key equation',b['sourceLine'])
                if len(formulae)>=20:break
    short=[b['value'] for b in blocks if b.get('role')=='section-heading' and ('formula' in b['value'].lower() or 'conceptual traps' in b['value'].lower())]
    shortNotes='Original revision and mastery material is retained in the chapter. The reference formulas below are selected from the supplied derivations, not reconstructed blank cells.'
    # use the original checklist as a structured revision collection without rewriting the prose
    if checks: shortNotes='\n'.join(checks)
    # guarantee no invalid empty sections
    sections=[x for x in sections if x[0]<len(blocks)]
    return dict(id=f'pyl1002-ch{ch:02d}',title=TITLES[ch-1],source=REFS[ch-1]+' · Original conversation transcript',blocks=blocks,formulas=formulae,shortNotes=shortNotes),sections,practice,checks,images,headings,gaps
def main():
    raw=SOURCE.read_text(encoding='utf-8');starts=[m.start() for m in re.finditer(r'^Worked for [^\n]+\n',raw,re.M)];assert len(starts)==10,len(starts)
    starts.append(len(raw));manifest=[]
    for i in range(10):
        a,b=starts[i:i+2];line=raw[:a].count('\n')+1
        c,sections,practice,checks,images,heads,gaps=parse(raw[a:b],line,i+1)
        repairs=apply(c,sections,practice,checks,heads,gaps,i+1,raw[:b].count('\n')+1)
        dump(ROOT/f'content/ch{i+1:02d}.mjs',dict(chapter=c,sections=sections,practice=practice,checklist=checks,images=images,headings=heads,gaps=gaps),'export default ')
        manifest.append(dict(chapter=i+1,title=c['title'],sourceStart=line,sourceEnd=raw[:b].count('\n'),sourceSha256=hashlib.sha256(raw[a:b].encode()).hexdigest(),blocks=len(c['blocks']),equations=sum(x['kind']=='math' for x in c['blocks']),sections=len(sections),formulas=len(c['formulas']),practice=len(practice),checklist=len(checks),images=len(images),gaps=len(gaps),repairs=repairs,unresolved=sum(g.get('status')=='review-needed' for g in gaps)))
    dump(ROOT/'source/manifest.json',dict(source=SOURCE.name,sha256=hashlib.sha256(SOURCE.read_bytes()).hexdigest(),parserVersion=2,chapters=manifest))
    print(json.dumps(manifest,indent=2))
if __name__=='__main__':main()
