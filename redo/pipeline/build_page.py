#!/usr/bin/env python3
"""Build one lesson page in the Isometric Lesson Diagrams layout.
usage: build_page.py LESSON.json OLD_COMPILED.json MEDIA.json OUT_DIR [--tour=TOUR_MEDIA.json]
LESSON.json is a lesson in the content/v2 schema plus an "iso" block; the stage scenes live in redo/site/scenes/<id>.js.
OLD_COMPILED.json is the lesson from redo/course.json (id, k, week, day, date, dow).
MEDIA.json comes from assemble.py: video cues and sentence timings, Listen tracks.
TOUR_MEDIA.json comes from tour.py: the guided tour's beat timings (the rules come from content/<id>.tour.json)."""
import hashlib, html, json, pathlib, re, sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
SITE = HERE.parent / "site"
sys.path.insert(0, str(HERE))
import compile_lesson as C  # md(), inline(), hl() and lesson() from the course compiler
import lessontime           # the time of a lesson: one model for every page
import routes               # the short course and the other routes: their blocks and lessons

LF, OLDF, MF, OUT = sys.argv[1:5]
OPT = dict(a[2:].split("=", 1) for a in sys.argv[5:] if a.startswith("--"))
L = json.load(open(LF)); OLD = json.load(open(OLDF)); MEDIA = json.load(open(MF)); OUT = pathlib.Path(OUT)
R = {k: OLD[k] for k in ("id", "k", "title", "date", "dow")}
X = C.lesson(L, R, OLD["week"], OLD["day"], {})
esc = html.escape

# Section and lesson numbers, the same as the landing page course map (landing.py, NUM and week_rows): read from the course
# plan (redo/course.json); a lesson that no section lists joins its own week's section; the sections are numbered
# 1 to 15 in course order and the Python appendix is "A"; the lessons are numbered 1 to 121 in that order and the appendix
# lessons A1 to A7. A learner never sees a week, a day or a lesson id; ids stay in URLs, anchors and data attributes.
CF0 = json.load(open(REPO / "redo/course.json"))
SECS = [dict(w, lessons=list(w["lessons"])) for w in CF0["weeks"]]
_listed = {l for w in SECS for l in w["lessons"]}
for _lid in sorted(set(CF0["lessons"]) - _listed, key=lambda l: CF0["lessons"][l].get("k", 0)):
    next(w for w in SECS if w["week"] == CF0["lessons"][_lid]["week"])["lessons"].append(_lid)
CORE = [w for w in SECS if w.get("phase") != "appendix"]
APPX = [w for w in SECS if w.get("phase") == "appendix"]
SEC = {w["week"]: str(i + 1) for i, w in enumerate(CORE)} | {w["week"]: w.get("letter", "A") for w in APPX}
LABEL = {w["week"]: w.get("label", "Python appendix") for w in APPX}   # an appendix-like section is named, not numbered
NUM = ({lid: str(i + 1) for i, lid in enumerate(l for w in CORE for l in w["lessons"])}
       | {lid: f'{w.get("letter", "A")}{i + 1}' for w in APPX for i, lid in enumerate(w["lessons"])})   # A1.. for the Python appendix, E1.. for the optional extras
SEC_OF = {lid: w["week"] for w in SECS for lid in w["lessons"]}
def sec_name(week): return LABEL[week] if week in LABEL else f"Section {SEC.get(week, week)}"
def ltitle(lid): return CF0["lessons"].get(lid, {}).get("title") or lid

# A lesson id in the text (w01d2, w00s) becomes a small link that reads "Lesson N: title". The whole body passes through
# lids() once more as the page is put together, so ids in tasks, tries, quizzes and recaps are caught too.
def built(lid):  # a lesson page exists next to this one (redo/sample/<lid>/index.html)
    return (OUT.parent / lid / "index.html").exists()
def lid_chip(m):
    lid = m.group(1)
    if lid not in NUM: return m.group(0)
    t = esc(ltitle(lid)); txt = f"Lesson {NUM[lid]}: {t}" if lid in NUM else t
    if lid == X["id"]: return f'<span class="lid" data-lid="{lid}">{txt}</span>'
    return f'<a class="lid" href="../{lid}/" data-lid="{lid}">{txt}</a>' if built(lid) else f'<a class="lid" href="../../#{lid}" data-lid="{lid}" data-old="1">{txt}</a>'
def lid_plain(s):  # tour captions follow the voice: an id there becomes the plain "Lesson N: title", with no link
    if not isinstance(s, str): return s
    return re.sub(r"\b(w\d\d(?:d\d+|s)?|pyd\d+)\b", lambda m: f"Lesson {NUM[m.group(1)]}: {esc(ltitle(m.group(1)))}" if m.group(1) in NUM else m.group(0), s)
def lids(h):
    parts = re.split(r"(<[^>]+>)", h); out, in_code = [], 0
    for s in parts:
        if s.startswith("<"):
            if re.match(r"<(code|pre|a|button|summary)\b", s): in_code += 1   # no link inside code, a link, a button or a fold's head
            elif re.match(r"</(code|pre|a|button|summary)>", s): in_code = max(0, in_code - 1)
            out.append(s); continue
        if not in_code:
            s = re.sub(r"\b(w\d\d(?:d\d+|s)?|pyd\d+)\b", lid_chip, s)
        out.append(s)
    return "".join(out)

def _svg(paths):
    return ('<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" '
            f'stroke-linecap="round" stroke-linejoin="round">{paths}</svg>')
# Lucide icons (ISC licence): triangle-alert (mistake), lightbulb (analogy), briefcase (at work). The JVM cup is our own drawing,
# a steaming cup in the spirit of the Java mark (a wide bowl on a curved saucer, a small steam curl on the left and a tall one on the right).
ICON = {
    "warn": _svg('<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>'),
    "tip": _svg('<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>'),
    "insight": _svg('<path d="M4.6 12.2h12v2.6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"/><path d="M16.6 13.2h.8a2 2 0 0 1 0 4h-1.4"/><path d="M2.8 21.4c3 1.3 13.4 1.3 16.4 0"/>'
                    '<path d="M8.9 10.2c-1.4-1-1-2 .2-2.9s1.3-2-.1-3"/><path d="M12.6 10.2c-2-1.4-1.5-3 .2-4.2s2-3 .2-4.6"/>'),
    "next": _svg('<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>'),
}
# Card heads in Practice and Recap (Lucide icons, ISC licence): pen-line, code-xml, target, message-circle-more, circle-help,
# list-checks, book-a, telescope, link. The head is an icon tile and a title on a band of the tray tone (lesson.css .khead), like the
# callout heads; search_index.py skips it by class. A fold's head is its <summary> (tag="summary"): the count, then the arrow.
KICON = {
    "worked": _svg('<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>'),
    "code": _svg('<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>'),
    "task": _svg('<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.6"/>'),
    "explain": _svg('<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M8 12h.01"/><path d="M12 12h.01"/><path d="M16 12h.01"/>'),
    "check": _svg('<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>'),
    "recap": _svg('<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>'),
    "terms": _svg('<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/><path d="m8 13 4-7 4 7"/><path d="M9.1 11h5.7"/>'),
    "deeper": _svg('<path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44"/><path d="m13.56 11.747 4.332-.924"/>'
                   '<path d="m16 21-3.105-6.21"/><path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z"/>'
                   '<path d="m6.158 8.633 1.114 4.456"/><path d="m8 21 3.105-6.21"/><circle cx="12" cy="13" r="2"/>'),
    "sources": _svg('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),
}
def khead(kind, title, small="", tag="div"):
    return (f'<{tag} class="khead"><span class="khead__icon" aria-hidden="true">{KICON[kind]}</span><span class="khead__title">{title}</span>'
            + (f"<small>{small}</small>" if small else "") + f"</{tag}>")
def ksub(kind, title):
    return f'<div class="ksub"><span aria-hidden="true">{KICON[kind]}</span><span>{title}</span></div>'
def callout(kind, title, body):
    """A callout card: a head band (icon tile and title) over the body. search_index.py skips the icon and title by class."""
    return (f'<div class="ido-callout ido-callout--{kind}"><div class="ido-callout__head"><span class="ido-callout__icon" aria-hidden="true">{ICON[kind]}</span>'
            f'<span class="ido-callout__title">{title}</span></div><div class="ido-callout__body">{body}</div></div>')

def quiz(q, cls=""):
    opts = "".join(f'<button class="ido-choice" role="radio" aria-checked="false" data-i="{i}"><span class="ido-choice__mark"></span><span>{C.inline(o)}</span></button>' for i, o in enumerate(q["options"]))
    return (f'<div class="quiz {cls}" data-answer="{q["answer"]}"><div class="quiz__q">{C.inline(q["q"])}</div>'
            f'<div class="quiz__opts" role="radiogroup">{opts}</div><div class="quiz__why">{C.inline(q["why"])}</div></div>')

def tryit(t):
    if not t: return ""
    steps = "".join(f"<li>{re.sub(r'^<p>|</p>$', '', s)}</li>" for s in t["steps"])
    exp = f'<div class="tryit__expect"><b>You should see:</b> {re.sub(r"^<p>|</p>$", "", t["expect"])}</div>' if t.get("expect") else ""
    c = t.get("code")  # the file or commands that the steps call "the box below"
    box = (f'<div class="code"><div class="code__bar"><b class="code__tab">{esc(c["title"])}</b><span>{esc(c["run"])}</span></div><pre>{c["html"]}</pre></div>'
           if c else "")
    return f'<div class="tryit"><div class="tryit__head"><span class="ido-tag ido-tag--mint">Try it · {t["minutes"]} min</span>{t["title"]}</div><ol>{steps}</ol>{box}{exp}</div>'

# a check for the Watched and Listened tags (app.js and lesson.js show them once track.js marks the video or track done)
CHECK = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
# this page's full-screen button: app.js moves the card's video to the playlist player's full screen (title bar, playlist)
FS_BTN = ('<button class="ido-ctl vid__fs" aria-label="Full screen" title="Full screen (F)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" '
          'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg></button>')
# captions on or off, for every video at once (app.js keeps every CC button in step with the choice)
CC_BTN = '<button class="ido-ctl vid__cc" data-cc aria-pressed="true" aria-label="Captions" title="Captions (C)">CC</button>'
def vtt_time(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); sec, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{sec:02d}.{ms:03d}"
def vtt(cues):
    """WebVTT captions from a video's cues ([start, end, text]); the page's own captions use the same cues (task 4.8)."""
    return "WEBVTT\n\n" + "".join(f"{i}\n{vtt_time(a)} --> {vtt_time(b)}\n{esc(t, quote=False)}\n\n" for i, (a, b, t) in enumerate(cues, 1))
def transcript(cues):
    """The video's words as text under it, one paragraph per narration line (a pause of 0.9 s or more starts a new one)."""
    paras, last = [], None
    for a, b, t in cues:
        if last is None or a - last >= 0.9: paras.append([])
        paras[-1].append(t); last = b
    body = "".join(f"<p>{esc(' '.join(p))}</p>" for p in paras)
    return f'<details class="vidcard__tx"><summary>Transcript</summary><div class="vidcard__txb">{body}</div></details>' if paras else ""
# The videos that are older than the text of their part (videoage.py): one line on the card, a word in the playlists
_OF = SITE / "videos_older.json"
OLDER = set(json.load(open(_OF))["older"]) if _OF.exists() else set()
def video_block(v):
    sid = "vid-" + v["slug"]
    rate = "".join(f'<button data-rate="{r}" aria-pressed="{str(r == 1).lower()}">{n}</button>' for r, n in ((0.85, "Slow"), (1, "Medium"), (1.2, "Fast")))
    old_note = '<p class="vidcard__old"><b>Older video.</b> The text of this part is newer than this video. If they do not agree, use the text.</p>' if v["slug"] in OLDER else ""
    return (f'<section class="vidcard ido-card" id="v-{v["slug"]}"><div class="vidcard__head"><b>{esc(v["title"])}</b><div class="vidcard__tags">'
            f'<span class="ido-tag ido-tag--mint vidcard__done" hidden>{CHECK}Watched</span><span class="ido-tag ido-tag--violet">Video · {MEDIA["vlen"][v["slug"]]}</span></div></div>{old_note}'
            f'<div class="vid" data-topic="{v["slug"]}"><div class="vid__frame"><video id="{sid}" controls preload="metadata" playsinline></video><div class="vid__cap" aria-live="off"></div></div><audio preload="auto"></audio>'
            f'<div class="vid__meta"><div></div><div class="vid__tools">{CC_BTN}<div class="vid__rate" data-for="{sid}"><div class="seg" role="group" aria-label="Playback speed">{rate}</div></div>{FS_BTN}</div></div></div>'
            f'{transcript(MEDIA.get("cues", {}).get(v["slug"], []))}</section>')

# A flat figure of a section (RETROFIT 12, item 24): the Origin diagram kit draws it into the sheet from redo/site/figs/LID.js.
# The title is the claim of the figure. The caption gives the answer to the question that the text asks: "lead" is its first, bold sentence.
FIGS = REPO / f"redo/site/figs/{X['id']}.js"
def figure(f):
    if not f: return ""
    return (f'<figure class="o-fig secfig" id="fig-{esc(f["id"])}"><h4 class="o-fig__t">{f["title"]}</h4><div class="o-sheet" data-fig="{esc(f["id"])}"></div>'
            f'<figcaption>{"<b>" + f["lead"] + "</b> " if f.get("lead") else ""}{f["caption"]}</figcaption></figure>')
n = len(X["sections"])
body, toc = [], [("stage", "•", "Lesson diagram", None)]
GROUP = None  # (id, label, colour class) while cards belong to a group: they nest under it in "On this page"
def card(tid, label, html, mark="•"):
    toc.append((tid, mark, label, GROUP)); body.append(html)
videos = MEDIA.get("videos", [])
# Two videos after the same part play in the plan's order (redo/course.json), and a video that the plan does not list comes
# after them, as on the /videos/ playlist (lesson_videos below). media.json lists them by file name, so w07d7-adapter played
# before w07d7-suite, whose close leads into it.
_plan = [v["slug"] for v in CF0["lessons"].get(X["id"], {}).get("videos", [])]
def plan_order(v): return _plan.index(v["slug"]) if v["slug"] in _plan else len(_plan)
_made = {v["slug"] for v in videos}
_rest = [v for v in CF0["lessons"].get(X["id"], {}).get("videos", []) if v["slug"] not in _made]
LATER = ("Coming next: this lesson gets " + ("one more video" if len(_rest) == 1 else f"{len(_rest)} more videos") + ", "
         + " and ".join(f"<em>{esc(v['title'])}</em>" for v in _rest) + ".") if _rest and videos else ""
# Groups: after the diagram, the cards fall into runs by what the reader does with them.
# Lesson (learn it; the id stays #theory), Practice (use it and test it), Recap and resources (look back and look it up). Each is a tray in the
# body with a head (name, then a count) and its own colour (lesson.css .g-*); its cards nest under one entry in "On this page".
# Recap and resources is a <details>, folded at first: search.js and the browser's find open a closed <details> on their own.
def plural(k, word): return f"{k} {word}" + ("" if k == 1 else "s")
def group_open(gid, label, meta, hue, fold=False):
    global GROUP, GROUP_AT
    GROUP, GROUP_AT = (gid, label, hue), len(body)
    head = f'<h2 class="group__title" id="{gid}-h">{label}</h2><span class="group__meta">{meta}</span>'
    if fold:
        body.append(f'<details class="group group--fold {hue}" id="{gid}"><summary class="group__head">{head}<span class="group__chev" aria-hidden="true"></span></summary><div class="group__body">')
    else:
        body.append(f'<section class="group {hue}" id="{gid}" aria-labelledby="{gid}-h"><div class="group__head">{head}</div>')
def group_close():
    global GROUP
    body.append('</div></details>' if body[GROUP_AT].startswith('<details') else '</section>'); GROUP = None
# Concept videos (redo/CONCEPT-VIDEOS.md, data in redo/site/concepts.json): one story video for the main idea of a lesson.
# Every page gets the list in course order (the /videos/ page shows it); a lesson with one gets a block after the stage and
# before the first part. A video counts once its files are in the lesson's video/ folder. Nothing loads before play.
_CV = json.load(open(SITE / "concepts.json"))["videos"]
_ORD = {l: i for i, l in enumerate(CF0["order"])}
def concept_of(c):
    base = "" if c["lid"] == X["id"] else f"../{c['lid']}/"; meta = OUT / base / "video" / f"{c['slug']}.json"
    if not (meta.exists() and (OUT / base / "video" / f"{c['slug']}.mp4").exists()): return None
    m = json.load(open(meta))
    return {"slug": c["slug"], "lid": c["lid"], "ltitle": X["title"] if c["lid"] == X["id"] else ltitle(c["lid"]), "claim": c["claim"], "base": base, "sec": m["secs"]}
MEDIA["concepts"] = [x for x in (concept_of(c) for c in sorted(_CV, key=lambda c: _ORD.get(c["lid"], 1e9))) if x]
_mine = next((c for c in MEDIA["concepts"] if c["lid"] == X["id"]), None)
PLAY_IC = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M3.65 2.2 8.45 5 3.65 7.8z" fill="currentColor"/></svg>'
def mss(t): return f"{int(t) // 60}:{int(t) % 60:02d}"
if _mine:
    card("concept", "Concept video", f'<section class="cvid ido-card" id="concept" aria-labelledby="concept-h"><div class="cvid__head"><h2 class="ido-eyebrow" id="concept-h">Concept video</h2>'
         f'<span class="ido-tag ido-tag--violet">Video · {mss(_mine["sec"])}</span></div><p class="cvid__claim">{esc(_mine["claim"])}</p>'
         f'<div class="cvid__frame" data-cv="{_mine["slug"]}"><button class="cvid__poster" type="button" aria-label="Play the concept video, {mss(_mine["sec"])}">'
         f'<img src="video/{_mine["slug"]}.jpg" alt="" width="1280" height="720" loading="lazy" decoding="async"><span class="cvid__play">{PLAY_IC}</span>'
         f'<span class="cvid__len">{mss(_mine["sec"])}</span></button></div></section>', "▶")
nv = len([v for v in videos if v["after"] < n])
group_open("theory", "Lesson", plural(n, "part") + (" · " + plural(nv, "video") if nv else ""), "g-theory")
for i, s in enumerate(X["sections"]):
    refs = "".join(f'<a href="{esc(r["url"])}" target="_blank" rel="noopener">{r["title"]}</a>' for r in s["refs"])
    card(f"sec-{i + 1}", s["h"], f'<article class="sec ido-card" id="sec-{i + 1}" data-sec="{i}"><div class="eyebrow-row"><span class="ido-eyebrow">Part {i + 1} of {n}</span></div>'
         f'<h3>{esc(s["h"])}</h3><div class="prose">{lids(s["html"])}</div>{figure(s.get("fig"))}{tryit(s["try"])}<div class="refs">{refs}</div></article>', str(i + 1))
    for v in sorted([v for v in videos if v["after"] == i], key=plan_order):
        card(f'v-{v["slug"]}', "Video: " + v["title"], video_block(v), "▶")
    if i == 0 and LATER:
        body.append('<div class="soon">' + LATER + '</div>')

# The picture in words closes Theory; then the worked example opens Practice
card("picture", "The picture to keep", f'<section class="extra ido-card" id="picture"><div class="ido-eyebrow">The picture to keep</div>{callout("tip", "Analogy", lids(X["analogy"]))}</section>')
group_close()
group_open("practice", "Practice", plural(len(X["code"]), "code file") + " · 1 task · " + plural(len(X["check"]), "question"), "g-practice")
steps = "".join(f'<li><div class="prose">{lids(w["say"])}</div>' + (f'<div class="code"><pre>{w["code"]}</pre></div>' if w["code"] else "") + "</li>" for w in X["worked"]["steps"])
card("worked", "Worked example", f'<section class="extra ido-card" id="worked">{khead("worked", "Worked example")}<h3>{esc(X["worked"]["title"])}</h3><ol class="worked">{steps}</ol></section>')
tabs = "".join(f'<button data-tab="c{i}" aria-pressed="{str(i == 0).lower()}">{esc(c["title"])}</button>' for i, c in enumerate(X["code"]))
panes = "".join(f'<div class="code" data-pane="c{i}"{" hidden" if i else ""}><div class="code__bar"><b class="code__tab">{esc(c["title"])}</b><span>{esc(c["run"])}</span></div><pre>{c["html"]}</pre></div>' for i, c in enumerate(X["code"]))
card("code", "The code", f'<section class="extra ido-card codeset" id="code">{khead("code", "The code")}<div class="tabs seg" role="group">{tabs}</div>{panes}'
     f'{callout("insight", "For JVM engineers", lids(X["kotlin"]))}</section>')
card("mistake", "Common mistake", f'<section class="extra ido-card" id="mistake">{callout("warn", "Common mistake", lids(X["mistake"]))}{callout("next", "At work", lids(X["tieIn"]))}</section>')
T = X["task"]
card("task", "Your task", f'<section class="extra ido-card" id="task">{khead("task", "Your task")}<h3>{T["title"]}</h3><div class="prose"><ol>' + "".join(f"<li>{s}</li>" for s in T["steps"]) + "</ol>"
     + "<p><b>Hints</b></p><ul>" + "".join(f"<li>{h}</li>" for h in T["hints"]) + f'</ul><p><b>Done when:</b> {T["doneWhen"]}</p></div></section>')
E = X["explainBack"]
card("explain", "Explain it back", f'<section class="extra ido-card explain" id="explain">{khead("explain", "Explain it back")}<p class="prose">{C.inline(E["prompt"])}</p><textarea aria-label="Your explanation"></textarea>'
     f'<details><summary>Compare with a model answer</summary><p class="prose">{C.inline(E["answer"])}</p></details></section>')
# The assessment ends Practice (its id stays "check", the part name that search_index.py indexes)
card("check", "Assessment", f'<details class="extra ido-card fold" id="check">{khead("check", "Assessment", plural(len(X["check"]), "question"), "summary")}' + "".join(quiz(q) for q in X["check"]) + "</details>")
group_close()
group_open("recap-resources", "Recap and resources", plural(len(X["recap"]), "recap point") + " · " + plural(len(X["terms"]), "term") + " · " + plural(len(X["sources"]), "source"), "g-recap", fold=True)
checks = "".join('<div class="ido-check is-done"><span class="ido-check__box"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span><span>' + r + "</span></div>" for r in X["recap"])  # one text item, so code inside can wrap
card("recap", "Recap", f'<section class="extra ido-card" id="recap">{khead("recap", "Recap")}<div style="display:grid;gap:9px">{checks}</div></section>')
# Key terms: a ledger, one numbered line per term (a list of terms and their meanings, so screen readers say "term" and "definition")
terms = "".join(f'<div class="term"><dt>{esc(t["term"])}</dt><dd>{C.inline(t["plain"])}</dd></div>' for t in X["terms"])
card("terms", "Key terms", f'<section class="extra ido-card" id="terms">{khead("terms", "Key terms", plural(len(X["terms"]), "term"))}<dl class="terms">{terms}</dl></section>')
D = X["deeper"]
src = "".join(f'<li><a href="{esc(s["url"])}" target="_blank" rel="noopener">{esc(s["title"])}</a></li>' for s in X["sources"])
card("deeper", "Go deeper and sources", f'<section class="extra ido-card" id="deeper"><details class="fold">{khead("deeper", "Go deeper", str(D["minutes"]) + " min", "summary")}<div class="prose">{lids(D["html"])}</div></details>'
     f'{ksub("sources", "Sources")}<ul class="prose">{src}</ul></section>')
group_close()
# On this page: Theory, Practice and Recap and resources are folds, open at first. A part with videos is a fold too: its videos
# nest under it, shut at first, with the play mark in place of the word "Video" (the link's label keeps the word). The chevron
# is a button at the end of the row, so the link still jumps; lesson.js opens and shuts the folds.
TOC_CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>'
def toc_a(tid, mark, label):
    if mark == "▶":
        return f'<a href="#{tid}" aria-label="{esc(label)}"><span class="tn" aria-hidden="true">{mark}</span><span>{esc(label.removeprefix("Video: "))}</span></a>'
    return f'<a href="#{tid}"><span class="tn">{mark}</span><span>{esc(label)}</span></a>'
def toc_tog(is_open, name, what):
    return (f'<button class="toc-tog" aria-expanded="{str(is_open).lower()}" aria-label="{esc(name)}" data-what="{what}" '
            f'title="{"Hide" if is_open else "Show"} {what}">{TOC_CHEV}</button>')
def toc_kids(items):
    out, j = [], 0
    while j < len(items):
        tid, mark, label = items[j][:3]; j += 1
        vids = []
        while j < len(items) and items[j][1] == "▶": vids.append(items[j]); j += 1
        if not vids: out.append(f'<li>{toc_a(tid, mark, label)}</li>'); continue
        what = "the video" if len(vids) == 1 else "the videos"
        out.append(f'<li class="toc-fold toc-sub is-shut">{toc_a(tid, mark, label)}{toc_tog(False, "Videos of " + label, what)}'
                   f'<ol class="toc-vids">{"".join("<li>" + toc_a(*v[:3]) + "</li>" for v in vids)}</ol></li>')
    return out
tocl, k = [], 0
while k < len(toc):
    grp = toc[k][3]
    if not grp: tocl.append(f'<li>{toc_a(*toc[k][:3])}</li>'); k += 1; continue
    kids = []
    while k < len(toc) and toc[k][3] == grp: kids.append(toc[k]); k += 1
    tocl.append(f'<li class="toc-fold toc-group {grp[2]}"><a href="#{grp[0]}"><span>{esc(grp[1])}</span></a>{toc_tog(True, grp[1], "the parts")}'
                f'<ol>{"".join(toc_kids(kids))}</ol></li>')
tocs = '<ol>' + "".join(tocl) + '</ol>'

# Course contents
navh = []  # Expand all and Collapse all are icon buttons in the list's head (shell.html)
for w in CORE + ([w for w in APPX if X["id"] in w["lessons"]]):  # the appendix shows only on an appendix lesson
    items = []
    for lid in w["lessons"]:
        r = {"id": lid, "title": ltitle(lid)}
        cur = r["id"] == X["id"]
        href = "#top" if cur else (f'../{r["id"]}/' if built(r["id"]) else f'../../#{r["id"]}')  # no page in this design yet: the lesson in the course app
        items.append(f'<a href="{href}" data-lid="{r["id"]}"' + (' aria-current="page"' if cur else ('' if built(r["id"]) else ' data-old="1"')) + f'><span class="num">{NUM[lid]}</span><span><b>{esc(r["title"])}</b></span></a>')
    op = " open" if X["id"] in w["lessons"] else ""
    navh.append(f'<details{op}><summary>{SEC[w["week"]]} · {esc(w["title"])}<small>{len(w["lessons"])}</small></summary>{"".join(items)}</details>')

_w = SEC_OF.get(X["id"], X["week"]); WT = next(w["title"] for w in SECS if w["week"] == _w)
CRUMB = (f"{LABEL[_w]}  /  Lesson {NUM[X['id']]}" if _w in LABEL else f"Section {SEC[_w]} · {WT}  /  Lesson {NUM[X['id']]}")
TIME = lessontime.time_of(L, MEDIA.get("videos", []))   # an estimate, as a range; landing.py and sitepages.py add up these numbers
META = {"id": X["id"], "title": X["title"], "goal": L["goal"], "time": [TIME["low"], TIME["high"]], "timeParts": lessontime.parts_txt(TIME), "crumb": CRUMB}
iso = L["iso"]

listen = ""
if MEDIA.get("listen"):
    rate = "".join(f'<button data-rate="{r}" aria-pressed="{str(r == 1).lower()}">{n}</button>' for r, n in ((0.9, "Slow"), (1, "Medium"), (1.15, "Fast")))
    listen = (f'<div class="listen" id="listen"><button class="ido-btn ido-btn--pop listen__play" id="lsPlay" aria-label="Play the lesson audio"></button>'
              f'<div class="listen__what"><b>Listen to this lesson</b><small id="lsVoice"></small></div><span class="ido-tag ido-tag--mint listen__done" id="lsDone" hidden>{CHECK}Listened</span>'
              f'<input class="listen__bar" id="lsBar" type="range" min="0" max="1000" value="0" aria-label="Position">'
              f'<span class="listen__time" id="lsTime"></span><div class="seg" id="lsRate" role="group" aria-label="Speed">{rate}</div></div>')

# Guided tour: beat timings from tour.py, the rule lines from the tour script
TJ = REPO / f"redo/content/{X['id']}.tour.json"
def silent_step(step):
    """A step with no voice clip: even beats timed by their words, so the captions can be read at the tour pace."""
    beats, t = [], 0.5
    for bt in step.get("beats", []):
        d = max(2.6, len(bt.get("text", "").split()) / 2.6); beats.append({"t": round(t, 3), "d": round(d, 3), "text": bt.get("text", "")}); t += d + 0.25
    return {"dur": round(t + 0.4, 3), "beats": beats, "silent": True}
if TJ.exists():
    TS = json.load(open(TJ))
    # No sound yet (a new lesson): the tour plays silent with its captions. Sound made from an older text: each step whose
    # beat text changed plays silent with the new text, until its voice is made again (owner: text first, audio separately).
    TM = json.load(open(OPT["tour"])) if OPT.get("tour") and pathlib.Path(OPT["tour"]).exists() else {"voices": [], "steps": []}
    TM["steps"] = [TM["steps"][i] if i < len(TM["steps"]) and [b.get("text") for b in TM["steps"][i]["beats"]] == [b.get("text") for b in st["beats"]]
                   else silent_step(st) for i, st in enumerate(TS["steps"])]
    for i, st in enumerate(TM["steps"]):
        st["rule"] = TS["steps"][i].get("rule")
        # app.js puts the beat text and the rule on the page as they are, so a lesson id there would show raw
        if st["rule"]: st["rule"] = [st["rule"][0]] + [lid_plain(x) for x in st["rule"][1:]]
        for bt in st.get("beats", []):
            if "text" in bt: bt["text"] = lid_plain(bt["text"])
    MEDIA["tour"] = TM

# Playlist: every lesson video in course order. A video is playable once its House 3D file exists.
CF = CF0
WTS = {w["week"]: w["title"] for w in CF["weeks"]}
NEWT = {v["slug"]: v["title"] for v in videos}
def secs(mss):  # "3:30" -> 210
    m, s = str(mss).split(":"); return int(m) * 60 + int(s)
def vlen_of(slug, base):  # a made video's length, from this page or from the other lesson's media file
    if base == "": return secs(MEDIA["vlen"][slug]) if slug in MEDIA.get("vlen", {}) else None
    f = OUT / base / "video" / f"{slug}.media.json"
    return secs(json.load(open(f))["vlen"]) if f.exists() else None
def lesson_videos(lid, base):
    """The old plan's videos, plus any made video that the plan does not list (w01d8 and w01d9 had no plan), with its script's title."""
    # a made video keeps its script title; the old plan (redo/course.json) keeps planned names, some with Week N
    vs = [dict(v, title=json.load(open(sf))["title"]) if (sf := REPO / f"redo/content/videos/{v['slug']}.json").exists()
          else dict(v) for v in CF["lessons"][lid].get("videos", [])]
    have = {v["slug"] for v in vs}; vd = OUT / base / "video"
    for mp4 in sorted(vd.glob(f"{lid}-*-iso.mp4")) if vd.exists() else []:
        slug = mp4.name[:-len("-iso.mp4")]
        if slug in have: continue
        sf = REPO / f"redo/content/videos/{slug}.json"
        vs.append({"slug": slug, "title": json.load(open(sf))["title"] if sf.exists() else slug})
    # play in page order: a made video sorts by the part it follows ("after" in its script), as the page places it; a planned
    # video with no script yet keeps its place after them. (w00 has no plan, and file-name order played its videos out of order.)
    def key(iv):
        i, v = iv; sf = REPO / f"redo/content/videos/{v['slug']}.json"
        return (json.load(open(sf))["after"], i) if sf.exists() else (999, i)
    return [v for _, v in sorted(enumerate(vs), key=key)]
pl = []
for lid in CF["order"]:
    les = CF["lessons"][lid]
    base = "" if lid == X["id"] else f"../{lid}/"
    for v in lesson_videos(lid, base):
        has = (OUT / base / "video" / f'{v["slug"]}-iso.mp4').exists()
        pl.append({"slug": v["slug"], "title": NEWT.get(v["slug"], v["title"]), "lid": lid, "ltitle": les["title"], "week": les["week"],
                   "wtitle": WTS.get(les["week"], ""), "n": NUM.get(lid, ""), "sn": sec_name(SEC_OF.get(lid, les["week"])), "base": base, "has": has, "sec": vlen_of(v["slug"], base) if has else None}
                  | ({"old": True} if v["slug"] in OLDER else {}))
MEDIA["playlist"] = pl
# Audio playlist: every lesson's Listen track in course order. Each lesson writes audio/listen.json (voices, lengths,
# chapters) so another lesson's page can list it and play it.
if MEDIA.get("listen"):
    (OUT / "audio").mkdir(parents=True, exist_ok=True)
    json.dump(MEDIA["listen"], open(OUT / "audio" / "listen.json", "w"), ensure_ascii=False)
def alen_of(base):  # a lesson track's length in the first voice, or None when the lesson has no audio yet
    f = OUT / base / "audio" / "listen.json"
    if not f.exists(): return None
    vs = json.load(open(f))["voices"]; v = next(iter(vs.values()), None)
    return round(v["duration"]) if v and (OUT / base / v["src"]).exists() else None
apl = []
for lid in CF["order"]:
    les = CF["lessons"][lid]; base = "" if lid == X["id"] else f"../{lid}/"; sec = alen_of(base)
    apl.append({"lid": lid, "title": X["title"] if lid == X["id"] else les["title"], "week": les["week"], "wtitle": WTS.get(les["week"], ""),
                "n": NUM.get(lid, ""), "sn": sec_name(SEC_OF.get(lid, les["week"])), "base": base, "has": sec is not None, "sec": sec})
MEDIA["aplaylist"] = apl
# the styles each video has: House 3D always; Manim only once it is rendered (owner: House 3D first, Manim later)
MEDIA["styles"] = {v["slug"]: ["iso"] + (["manim"] if (OUT / "video" / f'{v["slug"]}-manim.mp4').exists() else []) for v in videos}
# the videos with a background score of their own (music.py), which the page plays beside the voice and the viewer can turn off
MEDIA["score"] = {v["slug"]: True for v in videos if (OUT / "vvoice" / "score" / f'{v["slug"]}.mp3').exists()}
# each video's cues and sentence timings, for the playlist to fetch from another lesson
for v in videos:
    sl = v["slug"]; (OUT / "video").mkdir(parents=True, exist_ok=True)
    json.dump({"cues": MEDIA["cues"][sl], "sent": MEDIA["sent"][sl], "vlen": MEDIA["vlen"][sl], "styles": MEDIA["styles"][sl], "score": sl in MEDIA["score"]},
              open(OUT / "video" / f"{sl}.media.json", "w"), ensure_ascii=False)
# A version for each lesson's media, added to every media link as ?v=, so a lesson voiced or rendered again gets new
# links and no browser keeps its old files. It hashes the media files' names and sizes and the small timing files, so
# every page works out the same version for the same lesson.
def media_ver(base):
    d, h = OUT / base, hashlib.sha1()
    for sub in ("video", "vvoice", "audio", "tour"):
        for f in sorted((d / sub).rglob("*")) if (d / sub).exists() else []:
            if not f.is_file(): continue
            h.update(f"{f.relative_to(d)}:{f.stat().st_size};".encode())
            if f.suffix == ".json": h.update(f.read_bytes())
    return h.hexdigest()[:8]
MEDIA["ver"] = {b: media_ver(b) for b in sorted({""} | {it["base"] for it in pl + apl if it["has"]} | {c["base"] for c in MEDIA["concepts"]})}

# Previous and next lesson: two joined buttons in the lesson head, two cards after the end card.
CHEV_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>'
CHEV_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>'

def neighbours(lid):
    """The lessons before and after this one: course order for lessons 1 to 121, appendix order for A1 to A7 (None at an end)."""
    seq = [l for w in ([w for w in APPX if lid in w["lessons"]] or CORE) for l in w["lessons"]]   # an appendix section has its own order
    i = seq.index(lid)
    return (seq[i - 1] if i > 0 else None), (seq[i + 1] if i + 1 < len(seq) else None)

def nav_href(lid, built):
    return f"../{lid}/" if built(lid) else f"../../#{lid}"

def lnav_top(lid, built):
    """Two small arrow buttons at the top right of the lesson head, before Mark as done; the lesson names are in their tooltips."""
    p, n = neighbours(lid); out = []
    for d, o, word, rel in (("prev", p, "Previous", "prev"), ("next", n, "Next", "next")):
        inner = CHEV_L if d == "prev" else CHEV_R
        if o is None:
            out.append(f'<span class="lnav__btn lnav__btn--{d}" aria-disabled="true" title="No {word.lower()} lesson">{inner}</span>')
        else:
            t = esc(f"{word} lesson: {NUM[o]} · {ltitle(o)}")
            out.append(f'<a class="lnav__btn lnav__btn--{d}" href="{nav_href(o, built)}" rel="{rel}" title="{t}" aria-label="{t}">{inner}</a>')
    return f'<nav class="lnav" aria-label="Previous and next lesson">{"".join(out)}</nav>'

def lnav_end(lid, built):
    """Two cards after the end of the lesson: the previous lesson on the left, the next one on the right."""
    p, n = neighbours(lid); out = []
    for d, o, word in (("prev", p, "Previous lesson"), ("next", n, "Next lesson")):
        if o is None:
            out.append(f'<span class="pager__gap" aria-hidden="true"></span>'); continue
        head = (CHEV_L + word) if d == "prev" else (word + CHEV_R)
        out.append(f'<a class="pager__card pager__card--{d}" href="{nav_href(o, built)}" rel="{d}" data-lid="{o}">'
                   f'<span class="pager__dir">{head}</span>'
                   f'<span class="pager__title"><span class="pager__num">{NUM[o]}</span><span>{esc(ltitle(o))}</span></span></a>')
    return f'<nav class="pager" aria-label="Previous and next lesson">{"".join(out)}</nav>'

# The routes (routes.py: the short course, retrieval, agents): a lesson of a route can show as a part of it. Its address then
# has ?course=ID. The page holds one more course list for each route that the lesson is in (the blocks and the lessons of that
# route only), the previous and the next lesson in its order, and the place of the lesson. site/route.js puts them in before
# app.js runs. The lessons of a route are numbered from 1: the place in the route, not the number in the full course.
def route_data(r, lid, built):
    i, n = r.lids.index(lid), len(r.lids)
    home = f'{r.label} map'
    def href(o): return f"../{o}/{r.query}" if built(o) else f"../../#{o}"
    nav = []
    for bi, b in enumerate(r.blocks):
        items = [f'<a class="nav__pre" href="{r.path}#block-{bi + 1}"><span class="num"></span><span>Start state</span></a>']
        for l in b["lids"]:
            cur = l == lid
            items.append(f'<a href="{"#top" if cur else href(l)}" data-lid="{l}"' + (' aria-current="page"' if cur else ('' if built(l) else ' data-old="1"'))
                         + f'><span class="num">{r.pos[l]}</span><span><b>{esc(ltitle(l))}</b></span></a>')
        if lid in b["lids"]: here = b["name"]
        nav.append(f'<details{" open" if lid in b["lids"] else ""}><summary>{bi + 1} · {esc(b["name"])}<small>{len(b["lids"])}</small></summary>{"".join(items)}</details>')
    nav.append(f'<p class="nav__switch"><a href="{r.path}">{home}</a><a href="./">Full course</a></p>')
    p, nx = (r.lids[i - 1] if i else None), (r.lids[i + 1] if i + 1 < n else None)
    top, end = [], []
    for d, o, word in (("prev", p, "Previous"), ("next", nx, "Next")):
        chev = CHEV_L if d == "prev" else CHEV_R
        if o is None:   # at an end of the route, the arrow and the card go to its map
            top.append(f'<a class="lnav__btn lnav__btn--{d}" href="{r.path}" title="{home}" aria-label="{home}">{chev}</a>')
            head = (chev + home) if d == "prev" else (home + chev)
            end.append(f'<a class="pager__card pager__card--{d}" href="{r.path}"><span class="pager__dir">{head}</span>'
                       f'<span class="pager__title"><span>{f"The {r.n_blocks} blocks" if d == "prev" else "You are at the end. See your progress."}</span></span></a>')
            continue
        t = esc(f"{word} lesson: {r.pos[o]} · {ltitle(o)}")
        top.append(f'<a class="lnav__btn lnav__btn--{d}" href="{href(o)}" rel="{d}" title="{t}" aria-label="{t}">{chev}</a>')
        head = (chev + word + " lesson") if d == "prev" else (word + " lesson" + chev)
        end.append(f'<a class="pager__card pager__card--{d}" href="{href(o)}" rel="{d}" data-lid="{o}"><span class="pager__dir">{head}</span>'
                   f'<span class="pager__title"><span class="pager__num">{r.pos[o]}</span><span>{esc(ltitle(o))}</span></span></a>')
    return {"label": r.label, "the": r.the, "path": r.path, "lids": r.lids, "nav": "".join(nav),
            "lnav": f'<nav class="lnav" aria-label="Previous and next lesson of {r.the}">{"".join(top)}</nav>',
            "pager": f'<nav class="pager" aria-label="Previous and next lesson of {r.the}">{"".join(end)}</nav>',
            "prev": href(p) if p else None, "next": href(nx) if nx else None,
            "of": f"{r.label} · lesson {i + 1} of {n}",
            "crumb": f"{r.label} · {here}  /  Lesson {i + 1} of {n}"}

# The end of the lesson (decisions D4, D6): when its facts were last checked (month and year only, never in the lesson text),
# a link to the problem form on the public labs repository with this lesson filled in, and the question forum. Under the
# page: the glossary, and About on the home page. The words and links come from redo/site/sitepages.json (also used by sitepages.py).
SP = json.load(open(SITE / "sitepages.json"))
def end_meta(lid):
    from urllib.parse import quote
    name = f"Lesson {NUM[lid]}: {ltitle(lid)}"
    rep = SP["report"] + "&title=" + quote(name) + "&lesson=" + quote(f"{name} ({SP['site']}/lessons/{lid}/)")
    return (f'<p class="endcard__meta">Facts checked: {esc(SP["lessons_checked"].get(lid, SP["facts_checked"]))}'
            f' · <a href="{esc(rep)}" rel="noopener">Report a problem</a> · <a id="askLink" href="{esc(SP["ask"])}" rel="noopener">Ask a question</a></p>')
LFOOT = ('<footer class="lfoot"><a href="/#about">About</a> · <a href="/glossary/">Glossary</a> · '
         '<a href="/">AI Engineer, <span class="afz-zero">from zero</span></a></footer>')

ex = (SITE.parent.parent / "redo/site/shell.html").read_text()
# The Style menu's markup is shared with the landing page (stylepop.html); a lesson page adds its Audio and video section.
STYLE_AV = '  <div class="o-av" id="styleAV" hidden><div id="vOpts"></div></div>'
# "Lesson 28 of 126" at the right of the top bar (the appendix lessons count apart)
_NCORE = sum(len(w["lessons"]) for w in CORE)
LESSON_OF = ((("Optional lesson " if SEC.get(_w) != "A" else "Appendix lesson ") + NUM[X['id']]) if _w in LABEL else f"Lesson {NUM[X['id']]} of {_NCORE}")
# The Origin Style menu runs in the head. A reader who chose the dark theme in the old menu keeps it.
ORIGIN_BOOT = ("try{if(!localStorage.getItem('origin-style-2')&&localStorage.getItem('afz-theme')==='dark')"
               "localStorage.setItem('origin-style-2',JSON.stringify({theme:'dark'}))}catch(e){}\n")
_p, _n = neighbours(X["id"])
_routes = {r.id: route_data(r, X["id"], built) for r in routes.load() if X["id"] in r.pos}
RELS = "".join(f'<link rel="{r}" href="{nav_href(o, built)}">\n' for r, o in (("prev", _p), ("next", _n)) if o)
page = (ex.replace("</head>", RELS + "</head>", 1).replace("{{TITLE}}", esc(X["title"]) + " · AI Engineer, from zero")
          .replace("{{CORE_IDS}}", " ".join(l for w in CORE for l in w["lessons"]))
          .replace("{{STYLEPOP}}", (SITE / "stylepop.html").read_text().rstrip("\n").replace("{{STYLE_AV}}", STYLE_AV))
          .replace("{{CSS}}", "\n".join((SITE / f).read_text() for f in ("ds.css", "style.css", "lesson.css", "origin.css", "origin-site.css")))
          .replace("{{ORIGIN_STYLE}}", ORIGIN_BOOT + (SITE / "origin-style.js").read_text()).replace("{{LESSON_OF}}", LESSON_OF)
          .replace("{{NAV}}", "".join(navh)).replace("{{LNAV_TOP}}", lnav_top(X["id"], built)).replace("{{LNAV_END}}", lnav_end(X["id"], built)).replace("{{ENDMETA}}", end_meta(X["id"])).replace("{{LFOOT}}", LFOOT).replace("{{BODY}}", lids("\n".join(body))).replace("{{LISTEN}}", listen).replace("{{TOC}}", tocs)
          .replace("{{BUNDLE}}", (SITE / "bundle.js").read_text() + "\n" + (SITE / "library.js").read_text())
          .replace("{{SCENE}}", (SITE / f"scenes/{X['id']}.js").read_text() + (
              # a lesson with flat figures also gets the Origin diagram kit, its figure file and the code that mounts each sheet
              "</script>\n<script>" + (SITE / "characters.js").read_text() + "</script>\n<script>" + (SITE / "origin.js").read_text()
              + "</script>\n<script>" + (SITE / "figs/kinds.js").read_text() + "\n" + FIGS.read_text() + "\n" + (SITE / "figs/mount.js").read_text() if FIGS.exists() else ""))
          .replace("{{DATA}}", "window.LESSON_META = " + json.dumps(META, ensure_ascii=False) + ";\nwindow.LESSON_MEDIA = " + json.dumps(MEDIA, ensure_ascii=False).replace("</", "<\\/") + ";"
                   + ("\nwindow.AFZ_ROUTES = " + json.dumps(_routes, ensure_ascii=False).replace("</", "<\\/") + ";\n" + (SITE / "route.js").read_text() if _routes else ""))
          .replace("{{TRACK}}", (SITE / "track.js").read_text()).replace("{{STYLE_JS}}", (SITE / "style.js").read_text())
          .replace("{{APP}}", (SITE / "app.js").read_text()).replace("{{LESSON_JS}}", (SITE / "lesson.js").read_text())
          .replace("{{SEARCH}}", (SITE / "search.js").read_text())
          .replace("{{HIGHLIGHT}}", (SITE / "highlight.js").read_text()))
OUT.mkdir(parents=True, exist_ok=True)
(OUT / "index.html").write_text(page)
for _slug, _cues in (MEDIA.get("cues") or {}).items():   # native caption tracks, next to the videos
    if _cues and (OUT / "video").is_dir(): (OUT / "video" / f"{_slug}.vtt").write_text(vtt(_cues))
print("wrote", OUT / "index.html", len(page) // 1024, "KB")
