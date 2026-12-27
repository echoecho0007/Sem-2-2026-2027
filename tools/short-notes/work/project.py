import pathlib,json,re,hashlib,importlib.util,collections,sys
from figmap import M,N
root=pathlib.Path(__file__).resolve().parent.parent
w=root/'work'; dst=root/'src'/'courses'; dst.mkdir(parents=True,exist_ok=True)
def read(n):return json.loads((w/n).read_text())
def write(p,obj):p.parent.mkdir(parents=True,exist_ok=True);p.write_text(json.dumps(obj,ensure_ascii=False,separators=(',',':'))+'\n')
spec=importlib.util.spec_from_file_location('tables',w/'table-fixes.py');tables=importlib.util.module_from_spec(spec);spec.loader.exec_module(tables)
raw=read('raw.json');meta=read('meta.json');figs=read('figures.json');tools={};c=''
for s in (w/'mappings.txt').read_text().splitlines():
 s=s.strip()
 if not s or s.startswith('#'):continue
 if s.startswith('['):c=s[1:-1];continue
 a,b=s.split(maxsplit=1);tools[c,int(a)]=b
tools['PYL1002',216]='pyl:0'
art={(x['code'],x['line']):x for x in read('artifacts.json')}
audit={'courses':{},'unresolvedArtifacts':[],'missingCells':[],'mathFragments':[],'sourceHashes':{},'inferredCells':[]}
for p in (root/'source').iterdir():
 if p.is_file():audit['sourceHashes'][p.name]=hashlib.sha256(p.read_bytes()).hexdigest()
reg={}
def cell(s):
 s=s.strip()
 if s and (s.startswith('\\') or re.search(r'\\(?:frac|sqrt|alpha|beta|sigma|lambda|omega|pi|mu|rho|Delta|nabla|text|mathrm|left|right|sum|int|sin|cos|log)',s)):return {'kind':'math','value':s}
 return {'kind':'text','value':s}
for c,chs in raw.items():
 stat=collections.Counter(); manifest=[];missing=[]
 for m in meta[c]['chapters']:
  n=str(m['number']); id=c.lower()+'-revision-ch'+n.zfill(2); blocks=[]; sections=[]
  if n not in chs:
   missing.append(int(n));manifest.append({**m,'id':id,'missing':True,'file':None,'description':'No revision for this chapter was supplied.','concepts':[],'sections':[{'id':id+'-s01','title':'Revision not supplied'}]});continue
  for b in chs[n]:
   kind=b['kind'];line=b['line'];v=b.get('value','')
   if kind=='artifact-spec':
    a=art.get((c,line),{});model=tools.get((c,line));title=b.get('title','')
    if model and model!='-figure':
     blocks.append({'kind':'revision-tool','modelId':model,'value':title,'sourceLine':line});stat['tools']+=1;continue
    if (c,line) in N:
     blocks.append({'kind':'visual','fig':N[c,line],'value':N[c,line].get('t',title),'sourceLine':line});stat['figures']+=1;continue
    if line in M.get(c,{}):
     ix=M[c][line]; fc,ix=(ix if isinstance(ix,tuple) else (c,ix))
     match=figs[fc][ix]
     if match.get('fig'):
      blocks.append({'kind':'visual','fig':match['fig'],'value':title,'sourceLine':line});stat['figures']+=1;continue
     if match.get('diagram'):
      blocks.append({'kind':'diagram','diagram':match['diagram'],'value':title,'sourceLine':line});stat['figures']+=1;continue
    audit['unresolvedArtifacts'].append({'course':c,'chapter':int(n),'line':line,'title':title,'kind':b.get('artifactKind')});continue
   if kind=='table':
    rows=[]; fixes=tables.D.get((c,line),[])
    for i,row in enumerate(b['rows']):
     row=[cell(s) for s in row];missingIx=[j for j,x in enumerate(row) if not x['value']]
     fix=fixes[i-1] if i and i<=len(fixes) else None
     if fix is not None:
      fix=fix if isinstance(fix,list) else [fix]
      if len(fix)==len(missingIx):
       for j,f in zip(missingIx,fix):
        row[j]={'kind':'math','value':f};stat['recoveredCells']+=1
        audit['inferredCells'].append([c,int(n),line,i,j,f])
     for j,x in enumerate(row):
      if not x['value']:
       x['value']='—';audit['missingCells'].append([c,int(n),line,i,j]);stat['missingCells']+=1
     rows.append(row)
    blocks.append({'kind':'table','rows':rows,'sourceLine':line});stat['tables']+=1;continue
   if kind=='math':
    v=v.replace('\\inftyr',r'\infty\quad r').replace('\\lambdaa',r'\lambda\quad a')
    stat['equations']+=1
   if kind in ('text','bullet','heading'):
    # Restore common unmistakable lost terms, not arbitrary blanks.
    if c=='AML2050' and line==41:v=v.replace('slope .','slope \\(f(x,y)\\).')
    if c=='AML2050' and line==91:v=v.replace('satisfy .','satisfy \\(f(y_*)=0\\).')
    if re.search(r'(?<!\.) (?:[.,;:]|and\s+[.,;:])',v) or re.search(r'\b(?:is|are|where|if|when|for|with|of|at)\s+\.',v):audit['mathFragments'].append([c,int(n),line,v])
    # Strip residual copied markdown punctuation but retain words.
    v=v.replace('**','').replace('`','').strip()
   if not v:continue
   blocks.append({'kind':kind,'value':v,'sourceLine':line})
  # Remove orphan headings only: consecutive headings retained when they establish a parent/subheading.
  while blocks and blocks[-1]['kind']=='heading':blocks.pop()
  for i,b in enumerate(blocks):
   if i==0 or (b['kind']=='heading' and re.match(r'^(?:\d+\.(?!\d)|\d+\s|Chapter\s|Key |Important |Quick |Final |Essential |Summary|Formula |Exam )',b['value'],re.I)):
    title=b['value'] if b['kind']=='heading' else 'Revision overview'
    if sections and sections[-1]['start']==i:continue
    sections.append({'id':id+'-s'+str(len(sections)+1).zfill(2),'title':title,'start':i})
  if not sections: sections=[{'id':id+'-s01','title':'Revision overview','start':0}]
  concepts=[re.sub(r'^\d+\.\s*','',x['title']) for x in sections if x['title']!='Revision overview'][:6]
  d={'id':id,'number':int(n),'title':m['title'],'format':'chat-v2','sections':sections,'blocks':blocks}
  file='ch'+n.zfill(2)+'.mjs';p=dst/c/'short-notes'/file;p.parent.mkdir(parents=True,exist_ok=True);p.write_text('export default '+json.dumps(d,ensure_ascii=False,separators=(',',':'))+';\n')
  manifest.append({**m,'id':id,'file':file,'description':'Revision of '+m['title']+'.','concepts':concepts,'sections':[{k:v for k,v in s.items() if k!='start'} for s in sections]})
  stat['chapters']+=1;stat['blocks']+=len(blocks)
 reg[c]={'chapters':manifest,'nativeIndex':meta[c]['notes'],'modules':meta[c].get('modules')}
 audit['courses'][c]={**stat,'missingChapters':missing}
(dst/'short-notes-registry.mjs').write_text('export const revisions={\n'+',\n'.join(json.dumps(c)+':{manifest:'+json.dumps(r,ensure_ascii=False,separators=(',',':'))+",load:file=>import('./"+c+"/short-notes/'+file)}" for c,r in reg.items())+'\n};\n')
write(root/'src'/'tools'/'short-notes'/'audit.json',audit)
print(json.dumps(audit['courses'],indent=2));print('Unresolved artifacts:',len(audit['unresolvedArtifacts']),'Potential inline losses:',len(audit['mathFragments']))
