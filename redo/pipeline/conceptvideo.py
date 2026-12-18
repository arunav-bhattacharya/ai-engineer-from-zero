#!/usr/bin/env python3
"""Concept videos (redo/CONCEPT-VIDEOS.md): one story video for one lesson, with real panels.

The form is the story video of the learning-site skill (references/video.md); the plan wins where they differ. This
tool joins the skill's pieces to the course pipeline:
  - the story file redo/content/concept/LID.json (written by LID.py there): the plan, the steps, the beats, the panels;
  - the scene redo/videos/concept/LID.js draws one beat with the course engine (redo/site/bundle.js and library.js);
  - the text checks of the skill's storydeck.py (a digit in the voice, a sentence over 25 words, more than two sentences
    in a beat) plus the course rules of lint.py and coursetime.py, the limits of titles, notes and panels, and the rule
    that each number on the screen is in the lesson text;
  - the deck (a <section data-say> page) for the renderer of the explainer-video package (~/.cache/explainer-video,
    render.mjs with --stills and --vtt);
  - the voice: lesson.py tts and align with the work folder .work/LID-concept (the same locks, takes and checks:
    segaudit.py and joincheck.py run on it), then one clip for each caption line, named as render.mjs wants;
  - the score: score.py on a timeline of the video, set 19 dB under the voice as music.py does, mixed into the MP4.

usage: python3 redo/pipeline/conceptvideo.py LID STAGE [STAGE ...]
  check   the text checks; exit 1 on an error
  deck    .work/LID-concept/deck.html (needs check)
  jobs    .work/LID-concept/jobs.json: one take for each step (then: lesson.py LID-concept tts align)
  clips   .work/LID-concept/lines/<line id>.wav from the cut sentences, for render.mjs --voice
  render  render.mjs (voice, captions) to .work/LID-concept/raw.mp4, in a render slot
  finish  after render: score, mix, poster, .vtt and .json into redo/sample/LID/video/LID-concept.*"""
import hashlib, html, json, os, pathlib, re, subprocess, sys, tempfile, zlib

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
SITE = REPO / "redo/site"
sys.path.insert(0, str(HERE))
LID, STAGES = sys.argv[1], sys.argv[2:]
SLUG = f"{LID}-concept"
SRC = REPO / f"redo/content/concept/{LID}.json"
SCENE = REPO / f"redo/videos/concept/{LID}.js"
CFIGS = REPO / f"redo/videos/concept/{LID}.figs.js"   # optional: flat Origin figures for this video (window.CONCEPT_FIGS)
LFIGS = REPO / f"redo/site/figs/{LID}.js"             # the lesson page figures (window.LESSON_FIGS), also usable in a panel
WORK = REPO / ".work" / SLUG
OUT = REPO / f"redo/sample/{LID}/video"
S = json.load(open(SRC))
SPLIT = re.compile(r"(?<=[.!?])\s+")          # the split of render.mjs and storydeck.py: one cue for each sentence
GUESS = re.compile(r"\bmake a guess\b", re.I)
HOLD = 2.3                                    # the guess pause of the course (voice.py VIDEO_GUESS_GAP)
LEAD, GAP, TAIL = 0.5, 0.3, 0.9               # the pacing of render.mjs


def plain(t): return re.sub(r"`([^`]*)`", r"\1", t).strip()
def caption(bt): return plain(bt["say"])
def spoken(bt): return plain(bt.get("voice") or bt["say"])
def lines_of(t): return [x for x in SPLIT.split(t) if x]


# ---------------------------------------------------------------- check
LESSON = (REPO / f"redo/content/{LID}.json").read_text()
LNUMS = {m.replace(",", "") for m in re.findall(r"\d[\d,]*(?:\.\d+)?", LESSON)}
COURSETIME = re.compile(r"\b(yesterday|tomorrow|next week|last week|(?:the )?last lesson|(?:the )?next lesson|last time|"
                        r"lesson (?:one|two|three|four|five|six|seven|eight|nine|\d)|week \w+|day \w+|w\d\dd\d+)\b", re.I)
ING_OK = set("thing things nothing something anything everything string during bring morning evening setting settings "
             "timing building pricing routing thinking embedding embeddings caching".split())


def nums_ok(t):
    """The numbers in a text that the lesson does not have (on the screen, each number must be in the lesson)."""
    bad = []
    for m in re.findall(r"\d[\d,]*(?:\.\d+)?", t):
        k = m.rstrip(",").replace(",", "")
        if k not in LNUMS: bad.append(m)
    return bad


def check():
    errs, notes = [], []
    if len(S["steps"]) < 10 or len(S["steps"]) > 18: errs.append(f"{len(S['steps'])} steps (10 to 18)")
    words = 0
    for s, st in enumerate(S["steps"], 1):
        if len(st["title"].split()) > 9: errs.append(f"step {s}: the title has more than 9 words: {st['title']}")
        for n in nums_ok(st["title"]): errs.append(f"step {s}: title number {n} is not in the lesson")
        if not 1 <= len(st["beats"]) <= 5: errs.append(f"step {s}: {len(st['beats'])} beats (1 to 5)")
        for b, bt in enumerate(st["beats"], 1):
            w, c = spoken(bt), caption(bt); where = f"step {s} beat {b}"
            words += len(w.split())
            if re.search(r"\d", w): errs.append(f"{where}: a digit in the spoken text: {w[:60]}")
            if len(lines_of(w)) > 2: errs.append(f"{where}: more than two sentences")
            if len(lines_of(w)) != len(lines_of(c)): errs.append(f"{where}: the caption has {len(lines_of(c))} sentences, the voice {len(lines_of(w))}")
            for x in lines_of(w):
                n = len(x.split())
                if n > 25: errs.append(f"{where}: a sentence of {n} words (25 at most): {x[:60]}")
                elif n > 20: notes.append(f"{where}: a sentence of {n} words (20 is the aim): {x[:60]}")
            for t in (w, c):
                if re.search("[–—]", t): errs.append(f"{where}: dash")
                for m in re.finditer(r"\b\w+(n't|'re|'ve|'ll|'d|'m)\b|\b(it|that|let|there|here|what|who)'s\b", t, re.I): errs.append(f"{where}: contraction {m.group(0)}")
                for m in re.finditer(r"(?<![\w-])(would|could|might|should)(?![\w-])", t, re.I): errs.append(f"{where}: modal {m.group(0)}")
                for m in re.finditer(r"\b(has|have|had) (been|\w+ed)\b", t, re.I): errs.append(f"{where}: perfect tense {m.group(0)}")
                for m in re.finditer(r"\b(is|are|was|were|be|am) \w+ing\b", t, re.I):
                    if m.group(0).split()[1].lower() not in ING_OK: errs.append(f"{where}: continuous {m.group(0)}")
                for m in COURSETIME.finditer(t): errs.append(f"{where}: course-time or series word '{m.group(0)}'")
            for m in re.finditer(r"\b[a-z]{3,}ing\b", w):
                if m.group(0) not in ING_OK: notes.append(f"{where}: -ing '{m.group(0)}'")
            for n in nums_ok(c): errs.append(f"{where}: caption number {n} is not in the lesson")
            for nt in bt.get("notes", []):
                if len(nt[1]) > 44: errs.append(f"{where}: a note over 44 characters: {nt[1]}")
                for n in nums_ok(nt[1]): errs.append(f"{where}: note number {n} is not in the lesson")
            if bt.get("bubble"):
                for n in nums_ok(bt["bubble"][2]): errs.append(f"{where}: bubble number {n} is not in the lesson")
                for m in COURSETIME.finditer(bt["bubble"][2]): errs.append(f"{where}: course-time word in a bubble '{m.group(0)}'")
            if bt.get("panel") and bt["panel"] not in S["panels"]: errs.append(f"{where}: no panel {bt['panel']}")
        last = st["beats"][-1]
        for b, bt in enumerate(st["beats"][:-1], 1):
            if GUESS.search(spoken(bt)): errs.append(f"step {s} beat {b}: a guess must end its step (the pause is the hold at the step end)")
    for k, p in S["panels"].items():
        if p.get("kind") == "figure":
            # a flat Origin figure (owner 2026-12-18: choose the kind with the origin-design-system method): fig names a
            # function of CONCEPT_FIGS (LID.figs.js, gets phone=false and the beat) or, with "from": "lesson", of LESSON_FIGS
            f, srcf = p.get("fig", ""), (LFIGS if p.get("from") == "lesson" else CFIGS)
            if not f or not srcf.exists() or not re.search(r"\b" + re.escape(f) + r"\b", srcf.read_text()):
                errs.append(f"panel {k}: no figure {f!r} in {srcf.relative_to(REPO)}")
            if not p.get("kindof"): errs.append(f"panel {k}: say the Origin kind of the figure in kindof (chart, anatomy, compare, sequence, flow)")
            p.setdefault("lines", [])
        if p.get("kind") == "table":
            # a flat table (owner 2026-12-18: not every picture is isometric): a head of 2 to 4 columns, 6 rows at most
            hd, rows = p.get("head", []), p.get("rows", [])
            if not 2 <= len(hd) <= 4: errs.append(f"panel {k}: {len(hd)} columns (2 to 4)")
            if not 1 <= len(rows) <= 6: errs.append(f"panel {k}: {len(rows)} rows (1 to 6)")
            for r in rows:
                if len(r) != len(hd): errs.append(f"panel {k}: a row with {len(r)} cells, the head has {len(hd)}")
                for cell in r:
                    if len(str(cell).split()) > 9: errs.append(f"panel {k}: a cell with more than 9 words: {str(cell)[:40]}")
            p.setdefault("lines", [" | ".join(map(str, r)) for r in rows])
        if len(p["lines"]) > 8: errs.append(f"panel {k}: {len(p['lines'])} lines (8 at most)")
        for ln in p["lines"]:
            for n in nums_ok(re.sub(r"w\d\d/|qwen3\.5:4b|\b4b\b", "", ln)): notes.append(f"panel {k}: number {n} is not in the lesson text (it must be in the lab output): {ln[:50]}")
    print(f"{SLUG}: {len(S['steps'])} steps, {sum(len(s['beats']) for s in S['steps'])} beats, {words} spoken words (about {words / 150:.1f} min of speech)")
    for n in notes: print("note ", n)
    for e in errs: print("ERROR", e)
    print(f"{SLUG}: {len(errs)} errors, {len(notes)} notes")
    return not errs


# ---------------------------------------------------------------- deck
def deck():
    scenes, beat_of = [], []
    for st in S["steps"]:
        ls, own = [], []
        for b, bt in enumerate(st["beats"]):
            x = lines_of(caption(bt)); ls += x; own += [b] * len(x)
        hold = HOLD if GUESS.search(spoken(st["beats"][-1])) else 0
        scenes.append((" ".join(ls), hold)); beat_of.append(own)
    css = "\n".join((REPO / "redo/pipeline" / f).read_text() for f in ["frame-clean.css"]) + "\n" + "\n".join((SITE / f).read_text() for f in ("origin.css", "origin-site.css"))
    js = lambda p: p.read_text().replace("</script", "<\\/script")
    data = json.dumps(S, ensure_ascii=False).replace("</", "<\\/")
    sections = "\n".join(f'<section data-say="{html.escape(t)}"' + (f' data-hold="{h}"' if h else "") + "></section>" for t, h in scenes)
    page = f"""<!DOCTYPE html>
<!-- made by redo/pipeline/conceptvideo.py from {SRC.relative_to(REPO)}: edit the story file, not this deck -->
<html lang="en" data-theme="light"><head><meta charset="utf-8"><title>{html.escape(S['title'])}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400..700&display=swap">
<style>{css}
:root {{ --paper: #FDFCF9; --font-text: 'Inter', system-ui, sans-serif; --font-display: 'Inter', system-ui, sans-serif; --font-diagram: 'Inter', system-ui, sans-serif; }}
#c svg text[font-weight="700"] {{ font-weight: 600 }} #c svg text[font-weight="800"] {{ font-weight: 700 }}
html, body {{ margin: 0; width: 1280px; height: 720px; overflow: hidden; background: var(--paper); font-family: 'Inter', system-ui, sans-serif; }}
section[data-say] {{ display: none; }}
#f {{ position: absolute; inset: 0; }}
/* the frame: the step and its claim on top, the scene in the middle; the bottom 118 px stay free for the captions */
#top {{ position: absolute; left: 44px; top: 26px; right: 300px; display: grid; gap: 6px; }}
#no {{ font: 600 14px/1.2 'Inter', sans-serif; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); }}
#name {{ font: 700 31px/1.18 'Inter', sans-serif; letter-spacing: -0.02em; color: var(--ink); }}
#brand {{ position: absolute; right: 44px; top: 30px; font: 600 14px/1.2 'Inter', sans-serif; color: var(--muted); }}
#brand i {{ font-style: normal; color: var(--ink); padding: 0 2px; background: linear-gradient(transparent 56%, color-mix(in srgb, var(--accent) 45%, var(--paper)) 56%, color-mix(in srgb, var(--accent) 45%, var(--paper)) 94%, transparent 94%); }}
#c {{ position: absolute; left: 40px; right: 40px; top: 104px; height: 498px; transition: opacity .45s ease; }}
#c svg {{ width: 100%; height: 100%; display: block; overflow: visible; }}
#c.is-back {{ opacity: .16; }}
/* a real panel: the Islands code look (origin.css tokens), 8 lines at most, over the faded scene */
#panel {{ position: absolute; left: 50%; top: 122px; transform: translateX(-50%) translateY(8px); max-width: 1160px; min-width: 640px; opacity: 0;
  transition: opacity .45s ease, transform .45s ease; border-radius: 14px; background: var(--c-frame); border: 1.5px solid var(--ink); }}
#panel.is-on {{ opacity: 1; transform: translateX(-50%) translateY(0); }}
#panel .bar {{ display: flex; justify-content: space-between; gap: 24px; align-items: center; padding: 12px 18px 10px; font: 600 15px/1.2 'JetBrains Mono', monospace; color: var(--c-dim); }}
#panel .bar b {{ color: var(--ink); font-weight: 600; }}
#panel .bar span {{ font: 600 13px/1.2 'Inter', sans-serif; letter-spacing: .08em; text-transform: uppercase; }}
#panel pre {{ margin: 0 6px 6px; padding: 16px 22px; border-radius: 10px; background: var(--c-bg); font: 400 19px/1.62 'JetBrains Mono', monospace; font-variant-ligatures: none; color: var(--c-fg); white-space: pre; }}
/* a flat table panel: Inter on the paper, no lines between rows; the row that the voice names gets the accent fill */
#panel.is-table {{ background: var(--paper); min-width: 860px; }}
#panel.is-table .bar {{ font-family: 'Inter', sans-serif; }}
#tbl {{ margin: 0 6px 8px; border-collapse: separate; border-spacing: 0 6px; font: 400 21px/1.35 'Inter', sans-serif; color: var(--ink); width: calc(100% - 12px); }}
#tbl th {{ text-align: left; padding: 4px 18px; font: 600 13px/1.2 'Inter', sans-serif; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }}
#tbl td {{ padding: 12px 18px; background: var(--card-2, #F1EEE7); vertical-align: top; }}
#tbl td:first-child {{ font-weight: 600; border-radius: 10px 0 0 10px; }} #tbl td:last-child {{ border-radius: 0 10px 10px 0; }}
#tbl tr.is-now td {{ background: color-mix(in srgb, var(--accent) 40%, var(--paper)); box-shadow: inset 0 1.5px 0 var(--ink), inset 0 -1.5px 0 var(--ink); }}
#tbl tr.is-now td:first-child {{ box-shadow: inset 1.5px 1.5px 0 var(--ink), inset 0 -1.5px 0 var(--ink); }}
#tbl tr.is-now td:last-child {{ box-shadow: inset -1.5px 1.5px 0 var(--ink), inset 0 -1.5px 0 var(--ink); }}
#c.is-gone {{ opacity: 0; }}
/* a flat Origin figure panel: drawn 700 units wide by the course kit, shown about 1.4 times larger on the paper */
#panel.is-figure {{ background: var(--paper); width: 1060px; }}
#panel.is-figure .bar {{ font-family: 'Inter', sans-serif; }}
#fig {{ padding: 4px 30px 16px; }} #fig svg {{ display: block; width: 980px; max-width: 100%; max-height: 400px; margin: 0 auto; overflow: visible; }}
/* a panel alone (no scene behind it) sits in the middle of the scene area, which ends 118 px above the bottom */
#panel.is-alone {{ top: 353px; transform: translateX(-50%) translateY(calc(-50% + 8px)); }} #panel.is-alone.is-on {{ transform: translateX(-50%) translateY(-50%); }}
#panel .n {{ color: var(--c-num); }} #panel .s {{ color: var(--c-str); }} #panel .m {{ color: var(--c-com); font-style: italic; }} #panel .p {{ color: var(--c-dim); }}
</style></head>
<body><div id="f"><div id="top"><div id="no"></div><div id="name"></div></div><div id="brand">AI Engineer, <i>from zero</i></div>
<div id="c"></div><div id="panel"><div class="bar"><b id="ptab"></b><span id="pkind"></span></div><pre id="pre"></pre><table id="tbl" hidden></table><div id="fig" hidden></div></div></div>
{sections}
<script>{js(SITE / "bundle.js")}</script>
<script>{js(SITE / "library.js")}</script>
<script>IsoDiagram.materialStops.slab = ["#F6F4EF", "#ECE9E3", "#E2DFD8", "#CFCBC2"];</script>
<script>{js(SITE / "origin.js")}</script>
<script>{js(SITE / "figs/kinds.js")}</script>
{f'<script>{js(LFIGS)}</script>' if LFIGS.exists() else ''}
{f'<script>{js(CFIGS)}</script>' if CFIGS.exists() else ''}
<script>{js(SCENE)}</script>
<script>
(function () {{
  var D = IsoDiagram, S = {data}, BEAT = {json.dumps(beat_of)}, stops = [], prev = null, cur = [-1, -1];
  var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) {{ return c.measureText(t).width; }};
  var KIND = {{ output: 'The real output', code: 'The real code', config: 'The real settings', table: 'Side by side', figure: 'Figure' }};
  // the state of beat b of step s: the step base, then each beat up to b (notes add up; mark, move and panel are this beat's)
  function state(s, b) {{
    var st = S.steps[s], o = JSON.parse(JSON.stringify(st.base)), i, bt;
    o.notes = []; o.bubble = null; o.bubbleAt = -1;
    for (i = 0; i <= b; i++) {{
      bt = st.beats[i];
      ['show', 'parts', 'win', 'llm'].forEach(function (k) {{ if (bt[k]) o[k] = bt[k]; }});
      if (bt.bubble !== undefined) {{ o.bubble = bt.bubble; o.bubbleAt = i; }}
      (bt.notes || []).forEach(function (n) {{ o.notes = o.notes.filter(function (m) {{ return m[0] !== n[0]; }}); o.notes.push(n.concat([i])); }});
    }}
    bt = st.beats[b]; o.mark = bt.mark || []; o.move = bt.move || []; o.panel = bt.panel || null; o.row = bt.row === undefined ? [] : [].concat(bt.row); o.beat = b; o.bubbleNew = o.bubbleAt === b;
    return o;
  }}
  function esc(t) {{ return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }}
  function hl(line) {{
    if (/^\\$ /.test(line)) return '<span class="p">$</span> ' + esc(line.slice(2));
    var out = '', re = /("(?:[^"\\\\]|\\\\.)*")|(#.*$)|(\\b\\d[\\d,]*(?:\\.\\d+)?\\b)/g, k = 0, m;
    while ((m = re.exec(line))) {{ out += esc(line.slice(k, m.index)) + '<span class="' + (m[1] ? 's' : m[2] ? 'm' : 'n') + '">' + esc(m[0]) + '</span>'; k = re.lastIndex; }}
    return out + esc(line.slice(k));
  }}
  function draw(s, b, moving) {{
    var st = state(s, b), sc = window.CONCEPT_SCENE(st, prev && prev.s === s ? prev.st : null);
    document.getElementById('no').textContent = 'Step ' + (s + 1) + ' of ' + S.steps.length;
    document.getElementById('name').textContent = S.steps[s].title;
    sc.viewBox = window.CONCEPT_VIEWBOX;
    stops.forEach(function (f) {{ f(); }}); stops = [];
    D.Stage(document.getElementById('c'), sc);
    sc.anims.forEach(function (a) {{
      var o = Object.assign({{}}, a[2]), d = o.delay || 0; delete o.delay;
      if (!moving) {{ stops.push(D.animate(document.getElementById('c'), a[0], a[1], {{ loop: false, duration: 1 }})); return; }}
      var tm = setTimeout(function () {{ stops.push(D.animate(document.getElementById('c'), a[0], a[1], o)); }}, d);
      stops.push(function () {{ clearTimeout(tm); }});
    }});
    var p = st.panel ? S.panels[st.panel] : null;
    if (p) {{
      document.getElementById('ptab').textContent = p.title; document.getElementById('pkind').textContent = p.label || KIND[p.kind] || 'The real thing';
      var tb = p.kind === 'table', fg = p.kind === 'figure', tbl = document.getElementById('tbl'), fig = document.getElementById('fig');
      document.getElementById('pre').hidden = tb || fg; tbl.hidden = !tb; fig.hidden = !fg;
      if (fg) {{ var F = (p.from === 'lesson' ? window.LESSON_FIGS : window.CONCEPT_FIGS) || {{}}, r = F[p.fig](false, st); fig.innerHTML = ''; fig.appendChild(r.svg); }}
      if (tb) tbl.innerHTML = '<tr>' + p.head.map(function (h) {{ return '<th>' + esc(h) + '</th>'; }}).join('') + '</tr>' +
        p.rows.map(function (r, i) {{ return '<tr' + (st.row.indexOf(i) >= 0 ? ' class="is-now"' : '') + '>' + r.map(function (x) {{ return '<td>' + esc(x) + '</td>'; }}).join('') + '</tr>'; }}).join('');
      else if (!fg) document.getElementById('pre').innerHTML = p.lines.map(hl).join('\\n');
    }}
    document.getElementById('panel').classList.toggle('is-on', !!p);
    document.getElementById('panel').classList.toggle('is-table', !!(p && p.kind === 'table'));
    document.getElementById('panel').classList.toggle('is-figure', !!(p && p.kind === 'figure'));
    document.getElementById('c').classList.toggle('is-back', !!p && !p.alone);
    document.getElementById('c').classList.toggle('is-gone', !!(p && p.alone));
    document.getElementById('panel').classList.toggle('is-alone', !!(p && p.alone));
    prev = {{ s: s, st: st }};
  }}
  window.CONCEPT = {{ steps: S.steps.length, beats: function (s) {{ return S.steps[s].beats.length; }}, draw: draw }};
  // render.mjs cues a scene (beat 0, before its first sentence) and then each sentence (beat 1, 2 ...)
  document.addEventListener('ve:beat', function (e) {{
    var s = e.detail.scene, k = e.detail.beat, b = k === 0 ? 0 : BEAT[s][k - 1], moving = k > 0;
    if (cur[0] === s && cur[1] === b && moving) return;      // the second sentence of a beat: the picture goes on
    cur = [s, b]; draw(s, b, moving);
  }});
  document.fonts.ready.then(function () {{ c.font = '600 10.5px Inter'; }});
  draw(0, 0, false);
}})();
</script></body></html>
"""
    WORK.mkdir(parents=True, exist_ok=True)
    (WORK / "deck.html").write_text(page)
    print("wrote", WORK / "deck.html", f"{len(scenes)} scenes, {sum(len(x) for x in beat_of)} lines")


# ---------------------------------------------------------------- voice
def jobs():
    """One job for each spoken sentence (id V_<slug>_<step>_<beat>_<k>), grouped into one take for each step (voice.takes)."""
    from voice import takes, tts_text
    J = []
    for s, st in enumerate(S["steps"]):
        for b, bt in enumerate(st["beats"]):
            for k, (w, c) in enumerate(zip(lines_of(spoken(bt)), lines_of(caption(bt)))):
                J.append({"id": f"V_{SLUG}_{s:02d}_{b:02d}_{k}", "text": tts_text(w), "cap": c})
    T = takes(J)
    WORK.mkdir(parents=True, exist_ok=True)
    json.dump(T, open(WORK / "jobs.json", "w"), indent=1, ensure_ascii=False)
    print(f"  {len(J)} sentences in {len(T)} takes, {sum(len(j['text'].split()) for j in J)} words")


def line_id(text): return hashlib.sha256(text.encode()).hexdigest()[:12]   # media.mjs lineId


def clips():
    """Each cut sentence (with the air of assemble_lib.clip) as <line id>.wav, the name that render.mjs --voice reads."""
    import assemble_lib, soundfile as sf
    d = WORK / "lines"; d.mkdir(parents=True, exist_ok=True)
    T = json.load(open(WORK / "jobs.json")); n = 0; lens = {}
    for t in T:
        for j in t["segs"]:
            a = assemble_lib.clip(str(WORK / "segs"), "algieba", j["id"])
            sf.write(d / f"{line_id(j['cap'])}.wav", a, assemble_lib.SR); n += 1; lens[j["cap"]] = len(a) / assemble_lib.SR
    json.dump(lens, open(WORK / "lens.json", "w"), indent=1, ensure_ascii=False)
    print(f"  {n} clips in {d}")


# ---------------------------------------------------------------- render
def render():
    """render.mjs with the voice clips and the captions, in a render slot of the machine (the slots of lesson.py)."""
    import fcntl, time
    d = pathlib.Path.home() / ".cache/afz-redo"
    try: n = max(1, int(os.environ.get("AFZ_RENDER_SLOTS") or (d / "render.slots").read_text().split()[0]))
    except (OSError, ValueError, IndexError): n = 1
    names, said = ["render.lock"] + [f"render-{i}.lock" for i in range(2, n + 1)], False
    while True:
        got = None
        for name in names:
            f = open(d / name, "a")
            try: fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB); got = f; break
            except BlockingIOError: f.close()
        if got: break
        if not said: print("  waiting for a render slot", flush=True); said = True
        time.sleep(10)
    got.seek(0); got.truncate(); got.write(f"{SLUG} {os.getpid()}\n"); got.flush()
    ev = pathlib.Path.home() / ".cache/explainer-video"
    subprocess.run(["node", ev / "video/render.mjs", WORK / "deck.html", WORK / "raw.mp4", "--voice", WORK / "lines", "--vtt", WORK / "raw.vtt"],
                   check=True, env=dict(os.environ, NODE_PATH=str(ev / "node_modules")))


# ---------------------------------------------------------------- finish: score, mix, poster, captions, length
def timeline():
    """The times of render.mjs (LEAD, GAP, TAIL, the hold), in the timeline form of assemble.py, for score.py."""
    lens = json.load(open(WORK / "lens.json")); t, sc = 0.0, []
    for i, st in enumerate(S["steps"]):
        s0 = t; at = t + LEAD; L = []
        for bt in st["beats"]:
            for x in lines_of(caption(bt)):
                L.append({"start": round(at, 3), "end": round(at + lens[x], 3), "text": x}); at += lens[x] + GAP
        hold = HOLD if GUESS.search(spoken(st["beats"][-1])) else 0
        t = at - GAP + TAIL + hold
        sc.append({"id": f"s{i + 1}", "beat": st["beat"], "start": round(s0, 3), "end": round(t, 3), "lines": L})
    return {"slug": SLUG, "title": S["title"], "duration": round(t, 3), "scenes": sc}


def sh(*a): return subprocess.run([str(x) for x in a], check=True, capture_output=True, text=True).stdout


def lufs(path, af=""):
    e = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(path), "-af", (af + "," if af else "") + "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"^\s+I:\s+(-?[\d.]+) LUFS", e, re.M)[-1])


# score.py needs numpy and scipy; the labs venv of the main checkout has them when this Python does not
_labs = [REPO / "labs/.venv/bin/python", REPO.parents[2] / "labs/.venv/bin/python" if REPO.parent.name == "worktrees" else REPO / "labs/.venv/bin/python"]
SCOREPY = next((str(p) for p in _labs if p.exists()), sys.executable)


def finish():
    raw = WORK / "raw.mp4"; OUT.mkdir(parents=True, exist_ok=True)
    dur = float(sh("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", raw))
    TL = timeline()
    if abs(TL["duration"] - dur) > 0.3: sys.exit(f"the timeline is {TL['duration']:.2f} s, the video {dur:.2f} s")
    json.dump(TL, open(WORK / "timeline.json", "w"), indent=1, ensure_ascii=False)
    with tempfile.TemporaryDirectory() as td:
        td = pathlib.Path(td); voice = td / "voice.wav"; score = td / "score.wav"; level = td / "score.lvl.wav"
        sh("ffmpeg", "-v", "error", "-y", "-i", raw, "-vn", "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "1", voice)
        # the score of music.py: cinema, a dip near 2.5 kHz, 19 dB under the voice, as long as the video
        seed = zlib.crc32(SLUG.encode()) % 1000
        sh(SCOREPY, HERE / "score.py", WORK / "timeline.json", score, "cinema", seed)
        eq = "equalizer=f=2500:t=q:w=1.2:g=-5"; v = lufs(voice); m = lufs(score, eq); gain = (v - 19) - m
        sh("ffmpeg", "-v", "error", "-y", "-i", score, "-af", f"{eq},volume={gain:.2f}dB,apad,atrim=0:{dur:.3f},aformat=channel_layouts=stereo", "-ar", "48000", level)
        sh("ffmpeg", "-v", "error", "-y", "-i", raw, "-i", voice, "-i", level, "-filter_complex",
           "[1:a]aformat=channel_layouts=stereo[v];[v][2:a]amix=inputs=2:duration=first:normalize=0[a]",
           "-c:a", "aac", "-b:a", "112k", "-ar", "48000", "-map", "[a]", "-vn", td / "mix.m4a")
        # Cloudflare serves a static file only up to 25 MiB: re-encode the picture until the MP4 is under 24 MiB
        for crf in (26, 28, 30, 32, 34):
            sh("ffmpeg", "-v", "error", "-y", "-i", raw, "-i", td / "mix.m4a", "-map", "0:v", "-map", "1:a", "-c:v", "libx264",
               "-preset", "slow", "-tune", "stillimage", "-crf", str(crf), "-pix_fmt", "yuv420p", "-c:a", "copy",
               "-movflags", "+faststart", OUT / f"{SLUG}.mp4")
            if (OUT / f"{SLUG}.mp4").stat().st_size < 24 * 2 ** 20: break
        print(f"  mp4: crf {crf}, {(OUT / f'{SLUG}.mp4').stat().st_size / 2 ** 20:.1f} MiB")
        print(f"  score: cinema, seed {seed}, voice {v:.1f} LUFS, score {m + gain:.1f} LUFS")
    (OUT / f"{SLUG}.vtt").write_text((WORK / "raw.vtt").read_text())
    # the poster: the first step at rest, with its claim (the still of step 1 at its last beat)
    sh("ffmpeg", "-v", "error", "-y", "-i", WORK / "poster.png", "-vf", "scale=1280:-1", "-q:v", "3", OUT / f"{SLUG}.jpg")
    secs = round(float(sh("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", OUT / f"{SLUG}.mp4")))
    json.dump({"slug": SLUG, "lesson": LID, "title": S["title"], "claim": S["claim"], "secs": secs, "res": "1920,1080"},
              open(OUT / f"{SLUG}.json", "w"), indent=1, ensure_ascii=False)
    sh("ffmpeg", "-v", "error", "-y", "-i", OUT / f"{SLUG}.mp4", "-vf", "fps=1/20,scale=480:-1,tile=4x6", "-frames:v", "1", WORK / "frames.png")
    print(f"  {OUT / (SLUG + '.mp4')}: {secs // 60}:{secs % 60:02d}")


STEPS = {"check": lambda: check() or sys.exit(1), "deck": deck, "jobs": jobs, "clips": clips, "render": render, "finish": finish}
for st in STAGES:
    print(f"[{SLUG}] {st}", flush=True); STEPS[st]()
