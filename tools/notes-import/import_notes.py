#!/usr/bin/env python3
"""Import raw ChatGPT chapter transcripts (source_txt/<COURSE>.txt) into
Learning Studio chapter modules (courses/<COURSE>/notes/chNN.mjs + manifest.mjs).

Fidelity rules: educational lines are copied verbatim (only Markdown/LaTeX
escaping is repaired).  Removed: conversational filler, generation instructions,
web-only images and residual interactive-widget readouts.  Every removal is
recorded in courses/<COURSE>/notes/import-report.json so it can be audited.

Usage: python3 tools/notes-import/import_notes.py AML2050 [AML2060 ...]
"""
import json, re, sys, hashlib, pathlib
import restore_guard

ROOT = pathlib.Path(__file__).resolve().parents[2]

EMOJI = re.compile('[\U0001F300-\U0001FAFF\u2600-\u26FF\u2700-\u27BF\uFE0F\u200d]')
CHAPTER_HEAD = re.compile(r'^(###\s+)?(?:🔥\s*)?(?:AML20\d0\s*[—–-]\s*)?Chapter\s+(\d+)\s*[:—–-]\s*(.+?)\s*$')

DROP_LINE = [r'^Worked for\b', r'^Worked$', r'^\d+ of \d+ (objectives|questions|items|topics)? ?completed\.?$',
    r'^\d+(\.\d+)?%$', r'^Course (completion|progress)$', r'^Chapter \d+ (progress|learning progress)$',
    r'^(Completed|Submit|Submit answers?|Reset|Reset simulator|Check answers?|Show answers?|Next question|Previous question|Retry|Try again|Reset quiz|Mark complete)$',
    r'^Chapter \d+ ?/ ?\d+', r'^\d+ ?/ ?\d+$', r'^✓ ', r'^Module \d+ of \d+Chapter', r'^[A-Z]{3}\d{4} · Learning progress$',
    r'Academic Hub', r'^(Absolutely|Sure|Great|Perfect|Excellent)[.,!]', r"^Let's (rebuild|continue|finish|begin|start|move|go)\b",
    r'^Welcome back', r"^(I'll|I will|I've|I have|I checked|I can also)\b", r'^(Would you like|If you want|Shall we|Want me)',
    r'^(###\s+)?Next:\s', r'remaining!?$', r'WE DID IT', r'regenerated', r'^Chapter \d+ (is now )?(complete|completed)\b.*$',
    r'^(###\s+)?Chapter \d+ (complete|completed)\.?$', r'^CHAPTER \d+ (COMPLETE|COMPLETED)', r'^CHAPTER \d+ · \d+/\d+$',
    r'^(###\s+)?CHAPTER \d+ COMPLETED$', r'^Previous chapter:', r'^Final chapter · ', r'^Chapter \d+ of \d+( · .*)?$',
    r'^Chapter \d+ will (cover|focus|explore|develop|take|combine|complete)', r'^Chapter \d+ regenerated', r'^Let me ',
    r'^(You.ve|We.ve) (now )?(reached|finally reached|covered all)', r'^This is our final chapter', r'^Let.s finish',
    r'^(###\s+)?\d+(\.\d+)?\s?%$', r'^\d+(\.\d+)? of \d+ objectives', r'^> Slider', r'^Current value unavailable', r'^(Range|Step): ', r'^\[[^\]]{1,40}\]$',
]
DROP_RE = [re.compile(p) for p in DROP_LINE]
TOOL_HEAD = re.compile(r'(Interactive|interactive|[Ss]imulator|[Ee]xplorer\b|[Cc]alculator\b|[Vv]isuali[sz]er\b|[Ll]aboratory\b|\bLab \d|[Ss]andbox)')
TOOL_EXCLUDE = re.compile(r'assessment|quiz|knowledge check|mastery|answer key|\btest\b', re.I)
DESC_START = re.compile(r'^(Interactive tool (recreation )?description|Interactive (laboratory|lab) description|Tool description|Explanation|Description|How to use|What to observe|Description of the (tool|simulator|laboratory|interactive( tool| laboratory| lab)?)|Simulator description)\s*:', re.I)
VISUAL_START = re.compile(r'^(Visual (recreation )?description|Image (recreation )?description|Description of the (illustrations?|diagrams?|figures?|graphs?|images?|visuals?|schematics?|animation|plot|photographs?)|Diagram description|Figure description|Graph description)\s*:', re.I)
FIGURE_LINE = re.compile(r'^(Figure \d+(\.\d+)*\s*[—–:-]|Vector illustration \d*|Diagram \d+|Graph \d+)')
IMAGE = re.compile(r'^!\[(.*?)\]\((https?://[^)]*)\)\s*$')
SECTION_WORDS = re.compile(r'roadmap|quiz|assessment|mastery|summary|revision|checklist|practice|\btest\b|exercises|problems|takeaway|synthesis|key (formulas|equations)|textbook reading|knowledge check|what we will cover|conceptual|learning objectives', re.I)
LABEL = re.compile(r'^(Definition|Theorem|Lemma|Corollary|Proof|Important concept|Important|Key idea|Key insight|Key point|Physical interpretation|Physical meaning|Interpretation|Remark|Note|Engineering insight|Engineering interpretation|Exam tip|Common mistake|Warning|Intuition|Analogy|Example|Solution|Answer|Result|Conclusion|Observation|Principle|Law|Assumption|Assumptions|Summary|Takeaway|Insight)(\s*[\d.]*)?\s*[:.—]\s', re.I)
LATEX_CMD = re.compile(r'\\[A-Za-z]+')
WORD = re.compile(r'[A-Za-z]{3,}')
KNOWN = set('sin cos tan sec csc cot exp log ln max min lim sup inf det dim ker var cov arg erf erfc sinh cosh tanh mod gcd text mathrm frac dfrac tfrac left right quad qquad boxed int sum prod sqrt cdot times partial nabla alpha beta gamma delta epsilon varepsilon zeta eta theta vartheta iota kappa lambda sigma omega tau phi varphi chi psi rho upsilon Delta Gamma Lambda Sigma Omega Phi Psi Theta begin end aligned array cases matrix pmatrix bmatrix vmatrix mathbf mathbb mathcal operatorname hat bar tilde vec dot ddot overline underline approx equiv propto infty leq geq neq quad le ge ne rightarrow Rightarrow implies iff to mapsto mid circ prime ldots cdots dots ast star pm mp div dagger ell hbar Re Im Pr where for and with const const. otherwise if when Nu Re Pr Gr Ra Bi Fo St Pe Nu_x mathit displaystyle limits textstyle'.split())


def clean_markdown(s):
    """Repair Markdown escaping in ordinary prose."""
    s = EMOJI.sub('', s)
    s = s.replace('\\\\', '\x00')
    s = re.sub(r'\\([.\-*_#+!()\[\]{}`>|~])', r'\1', s)
    s = s.replace('\x00', '\\')
    s = re.sub(r'\*\*(.+?)\*\*', r'\1', s)
    return re.sub(r'\s{2,}', ' ', s).strip()


KATEX_OK = set(json.loads((pathlib.Path(__file__).parent / 'katex-commands.json').read_text()))


def split_commands(s):
    """Separate control words that lost their following space/newline in copying (\\omegaP -> \\omega P)."""
    def fix(m):
        w = m.group(1)
        if w in KATEX_OK:
            return m.group(0)
        for i in range(len(w) - 1, 0, -1):
            if w[:i] in KATEX_OK:
                return '\\' + w[:i] + ' ' + w[i:]
        return m.group(0)
    return re.sub(r'\\([A-Za-z]+)', fix, s)


def fix_text_dots(s):
    # KaTeX cannot typeset a middle dot inside \text{}; split into \text{a}\cdot\text{b}
    return re.sub(r'\\text\{([^{}]*·[^{}]*)\}', lambda m: '\\text{' + m.group(1).replace('·', '}\\cdot\\text{') + '}', s)


def clean_math(s):
    s = s.replace('\\\\\\\\', '\x01')       # escaped LaTeX row break  (\\\\ -> \\)
    s = s.replace('\\\\', '\x00')            # escaped backslash        (\\ -> \)
    s = re.sub(r'\\([_*#\[\]().!\-])', r'\1', s)  # markdown escapes
    s = s.replace('\x00', '\\').replace('\x01', '\\\\')
    s = s.strip()
    if s.startswith('[ ') and s.endswith(' ]'):
        s = s[2:-2].strip()   # lost \[ ... \] delimiters
    return fix_text_dots(split_commands(s))


def is_math(par):
    raw = ' '.join(par)
    if raw.startswith(('* ', '- ', '![', '> ')) or raw.endswith('?'):
        return False
    s = clean_math(raw)
    if len(s) > 900:
        return False
    stripped = re.sub(r'\\(text|mathrm|operatorname|textbf|mathbf|mathit)\{[^{}]*\}', ' ', s)
    if LATEX_CMD.search(s):
        words = [w for w in WORD.findall(re.sub(r'\\[A-Za-z]+', ' ', stripped)) if w not in KNOWN]
        return len(words) <= 2
    if re.fullmatch(r"[A-Za-z0-9_^{}()\[\]+\-*/=<>.,'|!: ]+", s) and re.search(r'[=^_<>]', s):
        return not [w for w in re.findall(r'[A-Za-z]{4,}', s) if w not in KNOWN]
    return False


def find_chapters(lines):
    cands = {}
    for i, ln in enumerate(lines):
        m = CHAPTER_HEAD.match(ln.strip())
        if not m:
            continue
        n = int(m.group(2))
        title = EMOJI.sub('', m.group(3)).strip(' :—–-')
        if re.search(r'(completion checklist|mastery|complete|completed|final|assessment|quiz|test|progress|tracker|revision|summary|takeaway|knowledge|simulators|official textbook)', title, re.I):
            continue
        cands.setdefault(n, []).append((i, bool(m.group(1)), title))
    chosen, last_line, last_n = [], -1, 0
    for n in sorted(cands):
        opts = [c for c in cands[n] if c[0] > last_line]
        if not opts or n <= last_n:
            continue
        heads = [c for c in opts if c[1]]
        c = (heads or opts)[0]
        chosen.append((n, c[0], c[2])); last_line, last_n = c[0], n
    return chosen


def chapter_ranges(lines, chapters):
    worked = [i for i, l in enumerate(lines) if l.startswith('Worked for')]
    out = []
    for k, (n, start, title) in enumerate(chapters):
        if k + 1 < len(chapters):
            nxt = chapters[k + 1][1]
            prev_worked = [w for w in worked if start < w < nxt]
            end = prev_worked[-1] if prev_worked else nxt
        else:
            end = len(lines)
        out.append((n, start, end, title))
    return out


def paragraphs(lines):
    par, start = [], 0
    for i, ln in enumerate(lines):
        if ln.strip() == 'Worked':
            continue  # stray copy artefact inside a paragraph
        if ln.strip() == '':
            if par:
                yield start, par
            par = []
        else:
            if not par:
                start = i
            # Markdown headings, list items and table rows always start new paragraphs
            if par and (ln.startswith('### ') or (ln.startswith('* ') and not par[0].startswith('|')) or par[0].startswith('### ')):
                yield start, par
                par, start = [], i
            par.append(ln.rstrip())
    if par:
        yield start, par


def parse_table(par):
    rows = []
    for ln in par:
        if not ln.strip().startswith('|'):
            continue
        cells = [c.strip() for c in ln.strip().strip('|').split('|')]
        if all(re.fullmatch(r':?-{2,}:?', c) for c in cells if c):
            continue
        rows.append([{'kind': 'math', 'value': clean_math(c)} if c and is_math([c]) else {'kind': 'text', 'value': clean_markdown(c)} for c in cells])
    return rows


def convert(code, n, title, lines, base_line, report):
    blocks, removed = [], []
    tool = None          # active interactive block collecting residue
    preview = False
    seen_head = False

    def drop(reason, text, ln):
        removed.append({'line': ln, 'reason': reason, 'text': text[:160]})

    pars = list(paragraphs(lines))
    for idx, (off, par) in enumerate(pars):
        ln_no = base_line + off + 1
        first = par[0].strip()
        text = ' '.join(p.strip() for p in par)
        # Chapter heading itself and duplicate chapter banners
        cm = CHAPTER_HEAD.match(first)
        if cm and not tool and (idx < 12 or re.sub(r'\W', '', EMOJI.sub('', cm.group(3))).lower() == re.sub(r'\W', '', title).lower()):
            drop('chapter banner', first, ln_no); continue
        if re.match(r'^(###\s+)?[A-Z]{3}\d{4}\s*[—–·|-]\s*(Biomechanics|Heat Transfer|Applied Mathematics|Experimental)', first) and len(first) < 80:
            drop('course banner', first, ln_no); continue
        if any(r.search(first) for r in DROP_RE):
            if first.startswith(('### Next:', 'Next:')):
                preview = True
            drop('conversational/ui', first, ln_no); continue
        heading = first.startswith('### ') and len(par) == 1
        if not heading and len(par) == 1 and len(first) < 100 and not re.search(r'[.:;=]$', first) and (re.match(r'^\d+\.\d+(\.\d+)?\s+[A-Z(]', first) or re.match(r'^Part [IVX]+ [—–-] ', first) or re.match(r'^Interactive (tool|laboratory|lab|exploration|simulator)\b', first, re.I)):
            heading = True; first = '### ' + first
        if preview:
            if heading:
                preview = False
            else:
                drop('next-chapter preview', first, ln_no); continue
        m = IMAGE.match(first)
        if m:
            alt = clean_markdown(m.group(1))
            blocks.append({'kind': 'image-ref', 'value': alt, 'sourceLine': ln_no})
            report['webImages'] += 1
            continue
        if heading:
            h = clean_markdown(first[4:])
            h = re.sub(r'^\s*\|\s*', '', h).strip()
            if not h:
                continue
            if re.fullmatch(r'[\d.,%°\s/=+\-−()A-Za-zμΩ·]{0,24}', h) and re.search(r'\d', h) and tool:
                drop('tool readout', h, ln_no); continue
            if re.fullmatch(r'\d+(\.\d+)?\s*%', h):
                drop('progress readout', h, ln_no); continue
            if TOOL_HEAD.search(h) and not TOOL_EXCLUDE.search(h):
                if tool and not tool['desc'] and len(tool['residue']) < 3 and blocks and blocks[-1] is tool:
                    tool['subtitle'] = h  # e.g. "Thermometer response simulator" directly after tool heading
                    continue
                tool = {'kind': 'tool', 'title': h, 'desc': [], 'residue': [], 'sourceLine': ln_no}
                blocks.append(tool); report['tools'] += 1
                continue
            tool = None
            blocks.append({'kind': 'heading', 'value': h, 'sourceLine': ln_no})
            continue
        if '\t' in first and all('\t' in p for p in par):
            rows = [[{'kind': 'math', 'value': clean_math(c)} if c.strip() and is_math([c]) else {'kind': 'text', 'value': clean_markdown(c)} for c in p.split('\t')] for p in par]
            if blocks and blocks[-1]['kind'] == 'table' and blocks[-1].get('tabs') and len(blocks[-1]['rows'][0]) == len(rows[0]):
                blocks[-1]['rows'] += rows
            else:
                blocks.append({'kind': 'table', 'rows': rows, 'tabs': True, 'sourceLine': ln_no})
            tool = None
            continue
        if len(par) >= 2 and all(p.strip().startswith('|') and p.strip().endswith('|') for p in par):
            rows = parse_table(par)
            if rows:
                tool = None
                blocks.append({'kind': 'table', 'rows': rows, 'sourceLine': ln_no})
            continue
        if VISUAL_START.match(first):
            d = clean_markdown(text)
            d = re.sub(r'^(Visual|Image) recreation description', r'\1 description', d)
            blocks.append({'kind': 'visual', 'value': d, 'sourceLine': ln_no}); report['visuals'] += 1
            tool = None
            continue
        if tool is not None:
            if DESC_START.match(first):
                tool['desc'].append(re.sub(r'^Interactive tool recreation description', 'Interactive tool description', clean_markdown(text)))
                continue
            if tool['desc']:
                # A tool description may continue over several paragraphs; stop at the first ordinary paragraph.
                tool = None
            else:
                sentence = re.search(r'[.?!:]$', text) and len(text) > 40 and len(text.split()) > 6
                if not sentence and not is_math(par):
                    tool['residue'].append(clean_markdown(text)); drop('tool control label', text, ln_no); continue
                if sentence and len(tool['residue']) == 0 and not is_math(par):
                    tool.setdefault('intro', []).append(clean_markdown(text)); continue
                # numeric readouts of the copied widget
                if not sentence:
                    tool['residue'].append(text); drop('tool readout', text, ln_no); continue
                tool = None
        if FIGURE_LINE.match(first) and len(text) < 160:
            blocks.append({'kind': 'figure-title', 'value': clean_markdown(text), 'sourceLine': ln_no}); continue
        if first.startswith('> '):
            blocks.append({'kind': 'quote', 'value': clean_markdown(' '.join(p.lstrip('> ').strip() for p in par)), 'sourceLine': ln_no}); continue
        if first.startswith(('* ', '- ')):
            blocks.append({'kind': 'bullet', 'value': clean_markdown(text[2:]), 'sourceLine': ln_no}); continue
        if is_math(par):
            joiner = '\n' if any(r'\begin' in p or p.rstrip().endswith('\\\\\\\\') for p in par) else ' '
            blocks.append({'kind': 'math', 'value': clean_math(joiner.join(par)), 'sourceLine': ln_no}); continue
        v = clean_markdown(text)
        if not v:
            continue
        b = {'kind': 'text', 'value': v, 'sourceLine': ln_no}
        lm = LABEL.match(v)
        if lm:
            b['label'] = lm.group(0).strip()
        if re.match(r'^\d+[.)] ', v):
            b['list'] = 'ordered'
        blocks.append(b)
    # collapse tool objects into serialisable blocks
    out = []
    for b in blocks:
        if b['kind'] == 'tool':
            out.append({'kind': 'tool', 'title': b['title'], 'subtitle': b.get('subtitle'), 'intro': b.get('intro', []), 'description': b['desc'], 'controls': b['residue'][:24], 'sourceLine': b['sourceLine']})
        else:
            out.append(b)
    # remove exact duplicate consecutive paragraphs (copy artefacts)
    dedup = []
    for b in out:
        if dedup and b['kind'] in ('text', 'math', 'bullet') and len(b.get('value', '')) >= 80 and dedup[-1].get('value') == b.get('value') and dedup[-1]['kind'] == b['kind']:
            removed.append({'line': b['sourceLine'], 'reason': 'consecutive duplicate', 'text': b['value'][:160]}); continue
        dedup.append(b)
    # drop leading duplicate subtitle that repeats chapter title
    return dedup, removed


def numbering_depth(h):
    m = re.match(r'^(\d+(?:\.\d+)*)\.?\s', h)
    return len(m.group(1).split('.')) if m else None


def sections_for(blocks):
    heads = [(i, b['value']) for i, b in enumerate(blocks) if b['kind'] == 'heading']
    depths = [numbering_depth(h) for _, h in heads]
    counts = {}
    for d in depths:
        if d:
            counts[d] = counts.get(d, 0) + 1
    level = min([d for d, c in counts.items() if c >= 2], default=None)
    secs = []
    for (i, h), d in zip(heads, depths):
        if level is None or d == level or (d is None and SECTION_WORDS.search(h) and len(h) < 70) or (d is not None and d < level):
            secs.append([i, h])
    if not secs or secs[0][0] > 0:
        secs.insert(0, [0, 'Introduction'])
    # merge empty sections (heading immediately followed by another section heading)
    merged = []
    for s in secs:
        if merged and s[0] - merged[-1][0] <= 1 and merged[-1][1] != 'Introduction':
            merged[-1] = [merged[-1][0], merged[-1][1]]
            continue
        merged.append(s)
    return merged


SKIP_DESC = re.compile(r'^(In Chapters?\b|In the previous|Module \d|Our primary|The chapter follows|This chapter (follows|covers exactly)|Primary reference|Reference|Based on|Continuing the chapter|According to your|The course plan|IIT Delhi|AML\d{4}|Throughout the previous|Until now|Neither prescribed|Textbook alignment|The explanations and examples below|An important distinction)|.*\byour\b')
SENT = re.compile(r'(?<=[.!?])\s+')


def describe(blocks, secs):
    sentences = []
    for b in blocks[:60]:
        if b['kind'] == 'text' and len(b['value']) > 60 and not b.get('label') and not SKIP_DESC.match(b['value']) and '·' not in b['value'][:60] and not re.search(r'\b(we|We|you|You|our|your|I)\b.*\b(will|learn|study|cover)\b', b['value'][:80]):
            sentences += [s for s in SENT.split(b['value']) if 40 < len(s) < 220]
        if len(sentences) >= 2:
            break
    if not sentences:
        for b in blocks[:80]:
            if b['kind'] == 'text' and len(b['value']) > 50:
                sentences.append(SENT.split(b['value'])[0]); break
    desc = ' '.join(sentences[:2])
    if len(desc) > 210:
        desc = sentences[0] if sentences and len(sentences[0]) <= 210 else desc[:207].rsplit(' ', 1)[0] + '…'
    concepts = []
    for _, t in secs:
        t2 = re.sub(r'^\d+(\.\d+)*\.?\s*', '', t).strip()
        if t2 == 'Introduction' or SECTION_WORDS.search(t2) or len(t2) > 60 or not re.search(r'[A-Za-z]{4,}', t2) or re.match(r'^Part [IVX]+', t2) or re.search(r'/\(|^\W|\d\s*$|^[A-Z]?\W?\(?[a-z]?\)?$', t2):
            continue
        concepts.append(t2)
    return desc, concepts[:6]


def run(code):
    src = ROOT / 'source_txt' / f'{code}.txt'
    raw = src.read_text(encoding='utf-8')
    lines = raw.split('\n')
    chapters = find_chapters(lines)
    ranges = chapter_ranges(lines, chapters)
    out_dir = ROOT / 'courses' / code / 'notes'
    restore_guard.check(out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    rep_dir = ROOT / 'tools' / 'notes-import' / 'reports' / code
    rep_dir.mkdir(parents=True, exist_ok=True)
    for old in out_dir.glob('ch*.mjs'):
        old.unlink()
    manifest, report = [], {'course': code, 'source': f'source_txt/{code}.txt', 'sourceSha256': hashlib.sha256(raw.encode()).hexdigest(),
                            'sourceLines': len(lines), 'chapters': [], 'webImages': 0, 'visuals': 0, 'tools': 0}
    for k, (n, start, end, title) in enumerate(ranges):
        rep = {'webImages': 0, 'visuals': 0, 'tools': 0}
        blocks, removed = convert(code, n, title, lines[start:end], start, rep)
        secs = sections_for(blocks)
        cid = f'{code.lower()}-notes-ch{n:02d}'
        desc, concepts = describe(blocks, secs)
        chapter = {'id': cid, 'number': n, 'title': title, 'format': 'chat-v2', 'sourceLines': [start + 1, end],
                   'sections': [{'start': s, 'title': t, 'id': f'{cid}-s{j + 1:02d}'} for j, (s, t) in enumerate(secs)], 'blocks': blocks}
        (out_dir / f'ch{n:02d}.mjs').write_text(f'// Generated by tools/notes-import/import_notes.py from source_txt/{code}.txt lines {start + 1}-{end}. Do not edit by hand.\nexport default ' + json.dumps(chapter, ensure_ascii=False, separators=(",", ":")) + ';\n', encoding='utf-8')
        words = sum(len(b.get('value', '').split()) for b in blocks if b['kind'] in ('text', 'bullet', 'visual', 'quote'))
        manifest.append({'id': cid, 'number': n, 'file': f'ch{n:02d}.mjs', 'title': title, 'description': desc, 'concepts': concepts,
                         'sections': [{'id': f'{cid}-s{j + 1:02d}', 'title': t} for j, (s, t) in enumerate(secs)],
                         'stats': {'blocks': len(blocks), 'math': sum(b['kind'] == 'math' for b in blocks), 'tools': rep['tools'], 'visuals': rep['visuals'], 'words': words}})
        rep.update({'number': n, 'title': title, 'lines': [start + 1, end], 'blocks': len(blocks), 'sections': len(secs), 'removed': len(removed)})
        report['chapters'].append(rep)
        for key in ('webImages', 'visuals', 'tools'):
            report[key] += rep[key]
        (rep_dir / f'removed-ch{n:02d}.json').write_text(json.dumps(removed, ensure_ascii=False, indent=0), encoding='utf-8')
    (out_dir / 'manifest.mjs').write_text('// Generated chapter manifest (titles, descriptions derived from chapter text, section index).\nexport default ' + json.dumps({'course': code, 'version': 2, 'chapters': manifest}, ensure_ascii=False, indent=1) + ';\n', encoding='utf-8')
    (rep_dir / 'import-report.json').write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding='utf-8')
    print(code, 'chapters', [c['number'] for c in report['chapters']], 'tools', report['tools'], 'visuals', report['visuals'], 'webImages', report['webImages'])


if __name__ == '__main__':
    for c in [a for a in sys.argv[1:] if not a.startswith('--')] or ['AML2050', 'AML2060', 'AML2070', 'AML2080']:
        run(c)
