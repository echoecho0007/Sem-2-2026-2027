import re, json, hashlib, pathlib, collections, sys
ROOT=pathlib.Path(__file__).resolve().parent.parent
SRC=ROOT/'source'
OUT=ROOT/'work'
# Explicit source spans, 1-based inclusive/exclusive, after reading the transcript boundaries.
RANGES={
'AML2050':{1:[(7,156),(156,440)],2:[(440,573)],3:[(573,815)],4:[(815,1308),(1354,1728)],5:[(1728,2201)],6:[(2201,2776),(3038,3133)],7:[(2776,3038)],8:[(3208,3709)],9:[(3709,4424)],10:[(4424,5556)],14:[(5629,7852),(8042,8058)]},
'AML2060':{1:[(11,104)],2:[(104,266)],3:[(266,532)],4:[(546,628)],5:[(628,746)],6:[(746,864)],7:[(864,1049)],8:[(1060,1212)],9:[(1212,1370)],10:[(1370,1516)],11:[(1516,1744)]},
'AML2070':{1:[(29,201)],2:[(201,502)],3:[(502,781)],4:[(831,1207)],5:[(1207,1610)],6:[(1610,2074)],7:[(2127,2475)],8:[(2475,2866)],9:[(2866,3641)]},
'AML2080':{1:[(5,82)],2:[(82,182)],3:[(182,329)],4:[(336,525)],5:[(525,651)],6:[(651,796)],7:[(796,988)],8:[(994,1142)],9:[(1142,1315)],10:[(1315,1515)],11:[(1521,1680)],12:[(1680,1825)],13:[(1825,1965)],14:[(1965,2180)]},
'ELL1000':{1:[(11,124)],2:[(124,356)],3:[(356,718)],4:[(809,1090)],5:[(1090,1364)],6:[(1364,1582)],7:[(1582,1914)],8:[(2040,2434)],9:[(2434,2756)],10:[(2756,3172)],11:[(3290,3556)]},
'PYL1002':{1:[(9,240)],2:[(240,512)],3:[(512,846)],4:[(866,1102)],5:[(1102,1318)],6:[(1318,1547)],7:[(1547,1809)],8:[(1858,2147)],9:[(2147,2497)],10:[(2497,3037)]}}
# Multiple chapters of AML2050 are reindexed by topic rather than incorrectly relabelled.
MARK=re.compile(r'(?i)(?:visual|image|vector|interactive tool|interactive|tool|recreation|replication|description for AI)(?: [\w–-]+){0,4} (?:specification|description)(?:\s*[:—]|$)|(?:^|\s)(?:Replication description|Recreation description|Description for AI replication|Visual specification|Interactive specification)(?:\s*[:—]|$)')
# Most specs begin with exactly one of these phrases, including glued TeX on AML2080.
MARK=re.compile(r'(?i)(?:Visual reconstruction specification|Visual recreation description|Interactive tool recreation description|Interactive tool replication specification|Interactive tool reconstruction specification|Interactive tool replication description|Image replication description|Image recreation description|Vector recreation description|Visual replication specification|Visual replication description|Tool recreation description|Replication description|Description for AI replication|Visual specification|Interactive specification|Recreation description|Recommended implementation)\s*(?::|—|$)')
stopmeta=re.compile(r'(?i)^(?:Worked for \d|Quick revision ·|Short Notes & Quick Revision|Final takeaway:|Next:|Remaining chapters:|All \d+ chapters|You.ve now got|Replication instruction|Reference basis:|Coverage and implementation note:|This revision (?:follows|deliberately|and reconstruction)|The revision (?:and reconstruction|focuses)|The .* chapters (?:are now|complete our)|Every visual|All visuals|No repository|For Academic Hub,|AML\w+ officially|That.s the complete|The course notes are now complete|This marks completion|The diagrams and interactive tools)')
# Cut chapter-only chat headers and progress labels, not academic headings.
chapterhead=re.compile(r'^Chapter \d+(?:\s*[:—]|$)',re.I)
retainchapter=re.compile(r'(Must remember|Remember|Quick formula revision|Quick revision|formula sheet)',re.I)
heading=re.compile(r'^#{1,6}\s+')
def clean(s):
 s=s.replace('\\\\','\\').replace('\\.','.') # copy escaped Markdown and TeX exactly once
 s=re.sub(r'[🔥🚀🎉⚠️✅]+','',s)
 return s.strip()
def htext(s):return re.sub(r'^#{1,6}\s+','',clean(s)).strip()
def paras(lines,a,b):
 out=[];i=a-1
 while i<b-1:
  if not lines[i].strip():i+=1;continue
  start=i;i+=1
  while i<b-1 and lines[i].strip() and not heading.match(lines[i]) and not heading.match(lines[start]) and not lines[i].startswith('![') and not lines[start].startswith('!['):
   # preserve table rows and multiline math, but break at following spec marker
   if MARK.search(lines[i]):break
   i+=1
  out.append({'line':start+1,'end':i,'raw':'\n'.join(lines[start:i])})
 return out
def is_head(s):return bool(heading.match(s))
def is_widget_heading(s):return re.search(r'(?i)^(?:\d+(?:\.\d+)*\s+)?(?:Additional )?Interactive(?:\s|$)',htext(s)) or re.search(r'(?i)^(?:\d+[.]\s+)?[^.:]{2,100}(?:simulator|explorer|calculator|laboratory)$',htext(s))
def is_snapshot(s):
 return bool(re.match(r'^(?:#{1,6}\s*)?[-+−]?\d+(?:[.,]\d+)*(?:\s*[%°A-Za-zΩµ·/²³–−].{0,30})?$',s.strip()) or s.startswith(('●','━','Reset','Play','CHAPTER ')))
def titleof(s):return re.sub(r'^(?:\d+(?:\.\d+)*[.\s]+)?(?:Interactive(?: tool)?(?: \d+)?|Visual specification \d+|Image|Visual)\s*[—:–-]?\s*','',htext(s),flags=re.I).strip()
def marker(s):return MARK.search(s)
def is_tex(s):
 if not re.search(r'\\[A-Za-z]|[_^{}]|[=<>≤≥∑∫]',s):return False
 z=re.sub(r'\\(?:text|mathrm|operatorname|mathbf|rm)\s*\{[^{}]*\}','',s)
 z=re.sub(r'\\[A-Za-z]+','',z)
 return not re.search(r'(?<![A-Za-z])[A-Za-z]{4,}(?![A-Za-z])',z)
data={};art=[];removed=[];unresolved=[]
for path in sorted(SRC.glob('*.txt')):
 code=re.search(r'(AML|ELL|PYL)\d{4}',path.name,re.I)[0].upper();lines=path.read_text().splitlines();data[code]={}
 for ch,ranges in RANGES[code].items():
  blocks=[]
  for a,b in ranges:
   ps=paras(lines,a,min(b,len(lines)+1));skip=set();specs=[]
   # Identify artifact spans, with the specification kept only in the audit inventory.
   for k,p in enumerate(ps):
    raw=p['raw'];m=marker(raw)
    if code=='PYL1002' and p['line']==216:
     m=re.match(r'### Additional interactive tool —',raw)
    if code=='AML2070' and p['line']==337:
     m=re.match(r'Image replication descriptions:',raw)
    if not m:continue
    prev=next((j for j in range(k-1,-1,-1) if is_head(ps[j]['raw']) and not is_snapshot(ps[j]['raw'])),None)
    title=(raw[m.end():].split('\n')[0].strip() if '—' in m[0] else '')
    if not title:
     title=titleof(ps[prev]['raw']) if prev is not None else 'Scientific illustration'
    typ='tool' if 'interactive' in m[0].lower() or m[0].lower().startswith('tool recreation') else 'figure'
    if prev is not None and m[0].lower().startswith('description for ai') and is_widget_heading(ps[prev]['raw']):typ='tool'
    if code=='AML2050' and '—' in m[0]:
     if re.search(r'(?i)interactive|simulator|explorer|laboratory|calculator',title+' '+raw) or re.search(r'(?i)type:.*interactive', '\n'.join(x['raw'] for x in ps[k:k+5])):typ='tool'
    # AML2060 later chapters use numbered artifact headings (not Markdown headings).
    if code=='AML2060' and 'Replication description' in m[0]:
     q=next((j for j in range(k-1,max(-1,k-9),-1) if re.match(r'^\d+\\?\.\s+\S',ps[j]['raw'])),None)
     if q is not None:prev=q;title=titleof(ps[q]['raw'])
     if re.search(r'(?i)simulator|explorer|calculator|interactive|selectable|let the user|allow the user|provide controls',title+' '+raw):typ='tool'
    if code=='AML2080' and prev is not None and m[0].lower().startswith(('recreation description','recommended implementation')) and re.search('Interactive tool',ps[prev]['raw']):typ='tool'
    # For full specification lists consume only the technical block, ending before
    # the next academic heading. Preserve autonomous explanation/learning goals.
    end=k+1
    if (code=='AML2050' and 'reconstruction specification' in m[0].lower()) or (code=='AML2060' and 'Description for AI' in m[0]):
     while end<len(ps) and not is_head(ps[end]['raw']):
      if ps[end]['raw'].startswith(('Explanation:','Learning objective:','Learning outcome:','Final takeaway:')):break
      end+=1
    elif code=='AML2080' and m[0].lower().startswith(('recommended implementation','recreation description')):
     while end<len(ps) and not is_head(ps[end]['raw']):end+=1
    elif raw[m.end():].strip()=='':
     if end<len(ps) and not is_head(ps[end]['raw']):end+=1
    # multi-paragraph specification in AML2060 enumerated tools: bounded by next numbered artifact.
    if code=='AML2060' and 'Replication description' in m[0] and (raw.rstrip().endswith(':') or raw.rstrip().endswith('Calculate:')):
     while end<len(ps) and not is_head(ps[end]['raw']) and not re.match(r'^\d+\\?\.\s+',ps[end]['raw']):end+=1
    if code=='PYL1002' and p['line']==216:
     typ='tool'; title='Spring–mass simulator'
     while end<len(ps) and not is_head(ps[end]['raw']):end+=1
    if code=='AML2070' and p['line']==337:
     typ='figure';title='Four cellular-mechanics experimental techniques'
     while end<len(ps) and not is_head(ps[end]['raw']):end+=1
    if code=='PYL1002' and p['line'] in (422,469):
     while end<len(ps) and not is_head(ps[end]['raw']):end+=1
    if code=='AML2070' and p['line']==446:
     while end<len(ps) and not is_head(ps[end]['raw']):end+=1
    if code=='AML2080' and p['line']==2127:
     while end<len(ps) and not is_head(ps[end]['raw']):end+=1
    description='\n\n'.join([raw[m.end():].strip()]+[x['raw'] for x in ps[k+1:end]])
    # A clearly labelled widget snapshot is not academic prose.
    start=k
    if typ=='tool' and prev is not None and (is_widget_heading(ps[prev]['raw']) or 'Interactive tool specification' in ps[prev]['raw']) and k-prev<45:
     start=prev
    if code=='AML2060' and prev is not None and re.match(r'^\d+\\?\.\s+',ps[prev]['raw']):start=prev
    # standalone figure heading is the caption; preserve preceding academic prose if no such heading.
    if typ=='figure' and prev is not None and re.search(r'(?i)^### (?:Image|Visual)(?:\s|—)',ps[prev]['raw']) and k-prev<4:start=prev
    # don't swallow an earlier artifact if a title is repeated.
    while start<k and any(j in skip for j in range(start,k)):start+=1
    for j in range(start,end):skip.add(j)
    rec={'code':code,'chapter':ch,'line':p['line'],'span':[ps[start]['line'],ps[end-1]['end']],'title':clean(title),'kind':typ,'spec':clean(description),'context':htext(ps[prev]['raw']) if prev is not None else ''}
    art.append(rec);specs.append((start,rec))
   at={i:[] for i,_ in specs}
   for i,r in specs:at[i].append(r)
   for k,p in enumerate(ps):
    for r in at.get(k,[]):blocks.append({'kind':'artifact-spec','line':r['line'],'title':r['title'],'artifactKind':r['kind']})
    if k in skip:continue
    raw=p['raw'];s=clean(raw)
    if not s:continue
    if raw.startswith('!['):removed.append((code,ch,p['line'],'image link'));continue
    if stopmeta.match(s) or re.match(r'(?i)^(Reference and implementation limitations:|Reference limitation:|This reference allocation follows|This follows the two-book reading|All of the above|For Academic Hub|The actual Android|Course revision|Chapter(s)? (?:revised|covered|completed)|New interactive tools|Total interactive tools|\d+ of \d+ chapters|Source transcript|Completion status)',s):removed.append((code,ch,p['line'],'conversation'));continue
    if is_head(raw):
     h=htext(raw)
     if chapterhead.match(h) and not retainchapter.search(h):continue
     if re.search(r'(?i)^(?:Academic Hub|Short (?:Notes|Revision)|Reference alignment|Final course status|Revision progress|Visuals and interactive tools|\d+(?:\.\d+)?%?$)',h):continue
     if is_snapshot(raw):removed.append((code,ch,p['line'],'widget value'));continue
     blocks.append({'kind':'heading','value':h,'line':p['line']});continue
    if re.match(r'^\|',s):
     rows=[[x.strip() for x in l.strip().strip('|').split('|')] for l in s.splitlines() if l.startswith('|')]
     rows=[r for r in rows if not all(re.fullmatch(r'[: -]+',x or '-') for x in r)]
     if len(rows)>1 and len(set(map(len,rows)))==1:blocks.append({'kind':'table','rows':rows,'line':p['line']});continue
    if re.match(r'^[-*]\s',s):
     blocks.append({'kind':'bullet','value':re.sub(r'^[-*]\s+','',s),'line':p['line']});continue
    if is_tex(s):
     s=s.replace('\\[','[').replace('\\]',']').replace('\\*','*').replace('\\_','_')
     s=re.sub(r'(\\[a-z]+)([A-Z])(?=[_=])',lambda m:m[1]+r'\qquad '+m[2],s)
     blocks.append({'kind':'math','value':s,'line':p['line']});continue
    if is_snapshot(s):removed.append((code,ch,p['line'],'widget snapshot candidate'));continue
    blocks.append({'kind':'text','value':s,'line':p['line']})
  data[code][ch]=blocks
(OUT/'raw.json').write_text(json.dumps(data,ensure_ascii=False))
(OUT/'artifacts.json').write_text(json.dumps(art,ensure_ascii=False,indent=2))
(OUT/'removed.json').write_text(json.dumps(removed,ensure_ascii=False,indent=2))
for c in data:
 a=[r for r in art if r['code']==c]; print(c,len(data[c]),sum(map(len,data[c].values())),collections.Counter(x['kind'] for x in a))
