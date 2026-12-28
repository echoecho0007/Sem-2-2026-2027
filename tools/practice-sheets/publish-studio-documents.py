"""Build offline Practice Studio geometry from TeX shipout markers."""
from pathlib import Path
import json
import re
import sys
import shutil
import hashlib
import fitz
from functools import lru_cache

repo=Path(sys.argv[1]).resolve()
build=Path(sys.argv[2]).resolve()
actual=json.loads((build/'audit.json').read_text())
catalog_path=repo/'android-pilot/app/src/main/assets/practice-sheets-registry.mjs'
catalog_text=catalog_path.read_text()
pattern=r'(export const practiceSheets=Object\.freeze\()(\{[\s\S]*?\})(\);)'
match=re.search(pattern,catalog_text)
if not match:
    raise SystemExit('Catalog header not recognized')
catalog=json.loads(match[2])

@lru_cache(maxsize=24)
def page_content(pdf,index):
    page=pdf[index]
    return ([fitz.Rect(word[:4]) for word in page.get_text('words')],
            [item['rect'] for item in page.get_drawings()],
            [fitz.Rect(image['bbox']) for image in page.get_image_info()])

def clip(doc,frame,a,b):
    assert tuple(a)<=tuple(b),(a,b)
    left=max(0,frame['left']-8)
    width=min(doc[0].rect.width-left,frame['width']+16)
    top=frame['top']-3
    bottom=frame['top']+frame['height']+3
    result=[]
    for i in range(a[0],b[0]+1):
        y1=a[1] if i==a[0] else top
        y2=b[1] if i==b[0] else bottom
        if y2-y1<.8:
            continue
        area=fitz.Rect(left,y1,left+width,y2)
        if not any(area.intersects(r) for group in page_content(doc,i) for r in group):
            continue
        assert 0<=y1<y2<=doc[i].rect.height,(a,b,i,y1,y2)
        result.append(dict(page=i,x=round(left,3),y=round(y1,3),width=round(width,3),height=round(y2-y1,3)))
    return result

def align_text_boundaries(pdf,positions):
    """A TeX vertical marker can sit on the preceding baseline.
    Place the crop boundary after the full glyph boxes on that line.
    """
    lines={}
    for page in pdf:
        lines[page.number]=[
            (span["origin"][1],span["bbox"][1],span["bbox"][3])
            for block in page.get_text("dict",flags=fitz.TEXTFLAGS_TEXT)["blocks"]
            for line in block.get("lines",[])
            for span in line["spans"]
        ]
    fixed={}
    for name,(page,y) in positions.items():
        preceding=[bottom for baseline,top,bottom in lines[page] if baseline<=y+.5 and top<y<bottom]
        following=[top for baseline,top,bottom in lines[page] if baseline>y+.5 and top>=y]
        if preceding:
            bottom=max(preceding)+.15
            y=min([bottom,*following]) if following else bottom
        fixed[name]=[page,y]
    return fixed

def bounds(doc,frame,pos,key,terminal=False):
    start=pos[key+'-start']
    # A final marker after a source \newpage can remain on an empty,
    # unshipped page. Its authenticated PDF body runs to the last page.
    end=pos.get(key+'-end')
    if end is None:
        if not terminal:
            raise ValueError(f'{key} missing an internal end marker')
        page=doc[-1]
        body_bottom=frame['top']+frame['height']+3
        content_bottoms=[b[3] for b in page.get_text('blocks') if b[1]>=frame['top']-3 and b[3]<=body_bottom]
        content_bottoms.extend(d['rect'].y1 for d in page.get_drawings() if d['rect'].y0>=frame['top']-3 and d['rect'].y1<=body_bottom)
        end=[len(doc)-1,min(body_bottom,max(content_bottoms,default=body_bottom)+3)]

    stem=pos.get(key+'-stem',end)
    return clip(doc,frame,start,stem),clip(doc,frame,stem,end)

for row in actual:
    if row.get('error'):
        print('SKIP',row['course'],row['number'])
        continue
    code,n=row['course'],row['number']
    original=catalog[code][n-1]
    folder=f'courses/{code}/practice-sheets'
    stem=f'ch{n:02}'
    question_file=f'{folder}/{stem}-questions.pdf'
    solution_file=f'{folder}/{stem}-solutions.pdf'
    map_file=f'{folder}/{stem}-studio.json'
    qdoc=build/'documents'/code/(stem+'.pdf')
    sdoc=build/'documents'/code/(stem+'-solutions.pdf')
    try:
        with fitz.open(qdoc) as qpdf, fitz.open(sdoc) as spdf:
            qframe,sframe=row['questionFrame'],row['solutionFrame']
            qpos=align_text_boundaries(qpdf,row['questionAnchors'])
            spos=align_text_boundaries(spdf,row['solutionAnchors'])
            intro=clip(qpdf,qframe,(0,qframe['top']-3),qpos['intro-end'])
            solutions=clip(spdf,sframe,(0,sframe['top']-3),(len(spdf)-1,sframe['top']+sframe['height']+3))
            questions=[]
            for i in range(1,row['questions']+1):
                key=f'q{i}'
                first,parts=bounds(qpdf,qframe,qpos,key,terminal=i==row['questions'])
                if not first:
                    raise ValueError(f'{key}: empty question stem')
                answer=clip(spdf,sframe,spos[key+'-start'],spos[key+'-end']) if key+'-start' in spos else []
                questions.append(dict(number=i,stem=first,parts=parts,answer=answer,**({'supplemental':True} if i in row.get('derived',[]) else {})))
        for src,target in ((qdoc,question_file),(sdoc,solution_file)):
            p=repo/target;p.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(src,p)
        meta={"source":row['source'],"sourceSha256":row['sha256'],"questions":questions,"intro":intro,"solutions":solutions,"solutionFile":solution_file,"solutionsPages":row["solutionsPages"]}
        if row.get('workedSource'):
            meta['workedSource'] = row['workedSource']
        (repo/map_file).write_text(json.dumps(meta,separators=(',',':'))+'\n')
        original['studio']=map_file
        original['questionsFile']=question_file
        original['questionsPages']=row['pages']
        original['questionsFileSha256']=hashlib.sha256(qdoc.read_bytes()).hexdigest()
        original['solutionFileSha256']=hashlib.sha256(sdoc.read_bytes()).hexdigest()
        original['solutionMissing']=row['missing']
        print('OK',code,n,len(questions),'missing',row['missing'])
    except (KeyError,ValueError,AssertionError) as e:
        print('SKIP',code,n,repr(e))
catalog_path.write_text(catalog_text[:match.start(2)]+json.dumps(catalog,separators=(',',':'),ensure_ascii=False)+catalog_text[match.end(2):])
