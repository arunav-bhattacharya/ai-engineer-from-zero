#!/usr/bin/env python3
"""Build one lesson page in the Isometric Lesson Diagrams layout.
usage: build_page.py LESSON.json OLD_COMPILED.json MEDIA.json OUT_DIR [--tour=TOUR_MEDIA.json]
LESSON.json is a lesson in the content/v2 schema plus an "iso" block; the stage scenes live in redo/site/scenes/<id>.js.
OLD_COMPILED.json is the lesson from web/data/course-full.json (id, k, week, day, date, dow).
MEDIA.json comes from assemble.py: video cues and sentence timings, Listen tracks.
TOUR_MEDIA.json comes from tour.py: the guided tour's beat timings (the rules come from content/<id>.tour.json)."""
import hashlib, html, json, pathlib, re, sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
SITE = HERE.parent / "site"
sys.path.insert(0, str(HERE))
import compile_lesson as C  # md(), inline(), hl() and lesson() from the course compiler

LF, OLDF, MF, OUT = sys.argv[1:5]
OPT = dict(a[2:].split("=", 1) for a in sys.argv[5:] if a.startswith("--"))
L = json.load(open(LF)); OLD = json.load(open(OLDF)); MEDIA = json.load(open(MF)); OUT = pathlib.Path(OUT)
R = {k: OLD[k] for k in ("id", "k", "title", "date", "dow")}
X = C.lesson(L, R, OLD["week"], OLD["day"], {})
esc = html.escape

# lesson ids (w01d2, w00s) become small links; titles come from the schedule
TITLES = {}
for line in (REPO / "brief/schedule.txt").read_text().splitlines():
    p = line.split(None, 3)
    if len(p) == 4: TITLES[p[1]] = (p[0], p[2], p[3])
def built(lid):  # a lesson page exists next to this one (redo/sample/<lid>/index.html)
    return (OUT.parent / lid / "index.html").exists()
def lid_chip(m):
    lid = m.group(1)
    if lid not in TITLES: return m.group(0)
    t = esc(TITLES[lid][2])
    if lid == X["id"]: return f'<span class="lid" title="{t}">{lid}</span>'
    return f'<a class="lid" href="../{lid}/" title="{t}">{lid}</a>' if built(lid) else f'<a class="lid" href="../../#{lid}" title="{t} (older page)" data-old="1">{lid}</a>'
def lids(h):
    parts = re.split(r"(<[^>]+>)", h); out, in_code = [], 0
    for s in parts:
        if s.startswith("<"):
            if re.match(r"<(code|pre|a)\b", s): in_code += 1
            elif re.match(r"</(code|pre|a)>", s): in_code = max(0, in_code - 1)
            out.append(s); continue
        if not in_code:
            s = re.sub(r"\b(w\d\d(?:d\d+|s)?)\b", lid_chip, s)
        out.append(s)
    return "".join(out)

ICON = {"warn": "!", "tip": "✓", "insight": "i", "next": "→"}
def callout(kind, title, body):
    return f'<div class="ido-callout ido-callout--{kind}"><div class="ido-callout__icon" aria-hidden="true">{ICON[kind]}</div><div><div class="ido-callout__title">{title}</div>{body}</div></div>'

def quiz(q, cls=""):
    opts = "".join(f'<button class="ido-choice" role="radio" aria-checked="false" data-i="{i}"><span class="ido-choice__mark"></span><span>{C.inline(o)}</span></button>' for i, o in enumerate(q["options"]))
    return (f'<div class="quiz {cls}" data-answer="{q["answer"]}"><div class="quiz__q">{C.inline(q["q"])}</div>'
            f'<div class="quiz__opts" role="radiogroup">{opts}</div><div class="quiz__why">{C.inline(q["why"])}</div></div>')

def tryit(t):
    if not t: return ""
    steps = "".join(f"<li>{re.sub(r'^<p>|</p>$', '', s)}</li>" for s in t["steps"])
    exp = f'<div class="tryit__expect"><b>You should see:</b> {re.sub(r"^<p>|</p>$", "", t["expect"])}</div>' if t.get("expect") else ""
    return f'<div class="tryit"><div class="tryit__head"><span class="ido-tag ido-tag--mint">Try it · {t["minutes"]} min</span>{t["title"]}</div><ol>{steps}</ol>{exp}</div>'

def video_block(v):
    sid = "vid-" + v["slug"]
    rate = "".join(f'<button data-rate="{r}" aria-pressed="{str(r == 1).lower()}">{n}</button>' for r, n in ((0.85, "Slow"), (1, "Medium"), (1.2, "Fast")))
    return (f'<section class="vidcard ido-card" id="v-{v["slug"]}"><div class="vidcard__head"><b>{esc(v["title"])}</b><span class="ido-tag ido-tag--violet">Video · {MEDIA["vlen"][v["slug"]]}</span></div>'
            f'<div class="vid" data-topic="{v["slug"]}"><div class="vid__frame"><video id="{sid}" controls preload="metadata" playsinline></video><div class="vid__cap" aria-live="off"></div></div><audio preload="auto"></audio>'
            f'<div class="vid__meta"><div><small class="vid__sub"></small></div><div class="vid__rate" data-for="{sid}"><div class="seg" role="group" aria-label="Playback speed">{rate}</div></div></div></div></section>')

n = len(X["sections"])
body, toc = [], [("stage", "•", "Lesson diagram", None)]
GROUP = None  # (id, label) while cards belong to a group: they nest under it in "On this page"
def card(tid, label, html, mark="•"):
    toc.append((tid, mark, label, GROUP)); body.append(html)
videos = MEDIA.get("videos", [])
CF0 = json.load(open(REPO / "web/data/course-full.json"))
_made = {v["slug"] for v in videos}
_rest = [v for v in CF0["lessons"].get(X["id"], {}).get("videos", []) if v["slug"] not in _made]
LATER = ("Coming next: this lesson gets " + ("one more video" if len(_rest) == 1 else f"{len(_rest)} more videos") + ", "
         + " and ".join(f"<em>{esc(v['title'])}</em>" for v in _rest) + ".") if _rest and videos else ""
# Groups: after the diagram, the cards fall into runs by what the reader does with them.
# Theory (learn it), Practice (use it), Review (check it), Reference (look it up). Each is a tray in the body
# with a head (name, then a count), and its cards nest under one entry in "On this page".
def plural(k, word): return f"{k} {word}" + ("" if k == 1 else "s")
def group_open(gid, label, meta):
    global GROUP
    GROUP = (gid, label)
    body.append(f'<section class="group" id="{gid}" aria-labelledby="{gid}-h"><div class="group__head"><h2 class="group__title" id="{gid}-h">{label}</h2>'
                f'<span class="group__meta">{meta}</span></div>')
def group_close():
    global GROUP
    body.append('</section>'); GROUP = None
nv = len([v for v in videos if v["after"] < n])
group_open("theory", "Theory", plural(n, "part") + (" · " + plural(nv, "video") if nv else ""))
for i, s in enumerate(X["sections"]):
    refs = "".join(f'<a href="{esc(r["url"])}" target="_blank" rel="noopener">{r["title"]}</a>' for r in s["refs"])
    card(f"sec-{i + 1}", s["h"], f'<article class="sec ido-card" id="sec-{i + 1}" data-sec="{i}"><div class="eyebrow-row"><span class="ido-eyebrow">Part {i + 1} of {n}</span></div>'
         f'<h3>{esc(s["h"])}</h3><div class="prose">{lids(s["html"])}</div>{tryit(s["try"])}<div class="refs">{refs}</div></article>', str(i + 1))
    for v in [v for v in videos if v["after"] == i]:
        card(f'v-{v["slug"]}', "Video: " + v["title"], video_block(v), "▶")
    if i == 0 and LATER:
        body.append('<div class="soon">' + LATER + '</div>')

# The picture in words closes Theory; then the worked example opens Practice
card("picture", "The picture to keep", f'<section class="extra ido-card" id="picture"><div class="ido-eyebrow">The picture to keep</div>{callout("tip", "Analogy", lids(X["analogy"]))}</section>')
group_close()
group_open("practice", "Practice", plural(len(X["code"]), "code file") + " · 1 task")
steps = "".join(f'<li><div class="prose">{lids(w["say"])}</div>' + (f'<div class="code"><pre>{w["code"]}</pre></div>' if w["code"] else "") + "</li>" for w in X["worked"]["steps"])
card("worked", "Worked example", f'<section class="extra ido-card" id="worked"><div class="ido-eyebrow">Worked example</div><h3>{esc(X["worked"]["title"])}</h3><ol class="worked">{steps}</ol></section>')
tabs = "".join(f'<button data-tab="c{i}" aria-pressed="{str(i == 0).lower()}">{esc(c["title"])}</button>' for i, c in enumerate(X["code"]))
panes = "".join(f'<div class="code" data-pane="c{i}"{" hidden" if i else ""}><div class="code__bar"><b class="code__tab">{esc(c["title"])}</b><span>{esc(c["run"])}</span></div><pre>{c["html"]}</pre></div>' for i, c in enumerate(X["code"]))
card("code", "The code", f'<section class="extra ido-card codeset" id="code"><div class="ido-eyebrow">The code</div><div class="tabs seg" role="group">{tabs}</div>{panes}'
     f'{callout("insight", "For JVM engineers", lids(X["kotlin"]))}</section>')
card("mistake", "Common mistake", f'<section class="extra ido-card" id="mistake">{callout("warn", "Common mistake", lids(X["mistake"]))}<div style="height:10px"></div>{callout("next", "At work", lids(X["tieIn"]))}</section>')
T = X["task"]
card("task", "Your task", f'<section class="extra ido-card" id="task"><div class="ido-eyebrow">Your task</div><h3>{T["title"]}</h3><div class="prose"><ol>' + "".join(f"<li>{s}</li>" for s in T["steps"]) + "</ol>"
     + "<p><b>Hints</b></p><ul>" + "".join(f"<li>{h}</li>" for h in T["hints"]) + f'</ul><p><b>Done when:</b> {T["doneWhen"]}</p></div></section>')
group_close()
group_open("review", "Review", plural(len(X["recap"]), "recap point") + " · " + plural(len(X["check"]), "question"))
E = X["explainBack"]
card("explain", "Explain it back", f'<section class="extra ido-card explain" id="explain"><div class="ido-eyebrow">Explain it back</div><p class="prose">{C.inline(E["prompt"])}</p><textarea aria-label="Your explanation"></textarea>'
     f'<details><summary>Compare with a model answer</summary><p class="prose">{C.inline(E["answer"])}</p></details></section>')
checks = "".join('<div class="ido-check is-done"><span class="ido-check__box"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span><span>' + r + "</span></div>" for r in X["recap"])  # one text item, so code inside can wrap
card("recap", "Recap", f'<section class="extra ido-card" id="recap"><div class="ido-eyebrow">Recap</div><div style="display:grid;gap:9px;margin-top:8px">{checks}</div></section>')
card("check", "Check yourself", f'<details class="extra ido-card fold" id="check"><summary><span class="ido-eyebrow">Check yourself</span><small>{len(X["check"])} questions</small></summary>' + "".join(quiz(q) for q in X["check"]) + "</details>")
group_close()
group_open("reference", "Reference", plural(len(X["terms"]), "term") + " · " + plural(len(X["sources"]), "source"))
terms = "".join(f'<div><b>{esc(t["term"])}</b>{C.inline(t["plain"])}</div>' for t in X["terms"])
card("terms", "Key terms", f'<section class="extra ido-card" id="terms"><div class="ido-eyebrow">Key terms</div><div class="terms" style="margin-top:8px">{terms}</div></section>')
D = X["deeper"]
src = "".join(f'<li><a href="{esc(s["url"])}" target="_blank" rel="noopener">{esc(s["title"])}</a></li>' for s in X["sources"])
card("deeper", "Go deeper", f'<section class="extra ido-card" id="deeper"><details class="fold"><summary><span class="ido-eyebrow">Go deeper</span><small>{D["minutes"]} min</small></summary><div class="prose">{lids(D["html"])}</div></details>'
     f'<div class="ido-eyebrow" style="margin-top:14px">Sources</div><ul class="prose">{src}</ul></section>')
group_close()
def toc_li(tid, mark, label): return f'<li><a href="#{tid}"><span class="tn">{mark}</span><span>{esc(label)}</span></a></li>'
tocl, k = [], 0
while k < len(toc):
    grp = toc[k][3]
    if not grp: tocl.append(toc_li(*toc[k][:3])); k += 1; continue
    kids = []
    while k < len(toc) and toc[k][3] == grp: kids.append(toc_li(*toc[k][:3])); k += 1
    tocl.append(f'<li class="toc-group"><a href="#{grp[0]}"><span class="tn">•</span><span>{esc(grp[1])}</span></a><ol>{"".join(kids)}</ol></li>')
tocs = '<ol>' + "".join(tocl) + '</ol>'

# Course contents
weeks = json.load(open(REPO / "brief/index.json"))
ORDER = [r["id"] for w in weeks for r in w["lessons"]]  # course day = place in the whole course, as on the main site
def cday(lid): return f"Day {ORDER.index(lid) + 1}" if lid in ORDER else "Appendix"
navh = ['<div class="nav__tools"><button data-all="open">Expand all</button><button data-all="close">Collapse all</button></div>']
for w in weeks:
    items = []
    for j, r in enumerate(w["lessons"]):
        cur = r["id"] == X["id"]
        href = "#top" if cur else (f'../{r["id"]}/' if built(r["id"]) else f'../../#{r["id"]}')  # not redone yet: the older page on the main site
        items.append(f'<a href="{href}"' + (' aria-current="page"' if cur else ('' if built(r["id"]) else ' data-old="1"')) + f'><span class="num">{j + 1}</span><span><b>{esc(r["title"])}</b><small>{cday(r["id"])}</small></span></a>')
    op = " open" if w["week"] == X["week"] else ""
    navh.append(f'<details{op}><summary>Week {w["week"]} · {esc(w["title"])}<small>{len(w["lessons"])}</small></summary>{"".join(items)}</details>')

WT = next(w["title"] for w in weeks if w["week"] == X["week"])
META = {"id": X["id"], "title": X["title"], "goal": L["goal"], "minutes": X["minutes"], "crumb": f"Week {X['week']} · {WT}  /  Lesson {X['day']} · {cday(X['id'])}"}
iso = L["iso"]

listen = ""
if MEDIA.get("listen"):
    rate = "".join(f'<button data-rate="{r}" aria-pressed="{str(r == 1).lower()}">{n}</button>' for r, n in ((0.9, "Slow"), (1, "Medium"), (1.15, "Fast")))
    listen = (f'<div class="listen" id="listen"><button class="ido-btn ido-btn--pop listen__play" id="lsPlay" aria-label="Play the lesson audio"></button>'
              f'<div class="listen__what"><b>Listen to this lesson</b><small id="lsVoice"></small></div>'
              f'<input class="listen__bar" id="lsBar" type="range" min="0" max="1000" value="0" aria-label="Position">'
              f'<span class="listen__time" id="lsTime"></span><div class="seg" id="lsRate" role="group" aria-label="Speed">{rate}</div></div>')

# Guided tour: beat timings from tour.py, the rule lines from the tour script
TJ = REPO / f"redo/content/{X['id']}.tour.json"
if OPT.get("tour") and TJ.exists():
    TM, TS = json.load(open(OPT["tour"])), json.load(open(TJ))
    for i, st in enumerate(TM["steps"]): st["rule"] = TS["steps"][i].get("rule")
    MEDIA["tour"] = TM

# Playlist: every lesson video in course order. A video is playable once its House 3D file exists.
CF = json.load(open(REPO / "web/data/course-full.json"))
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
    vs = list(CF["lessons"][lid].get("videos", [])); have = {v["slug"] for v in vs}; vd = OUT / base / "video"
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
                   "wtitle": WTS.get(les["week"], ""), "base": base, "has": has, "sec": vlen_of(v["slug"], base) if has else None})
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
                "base": base, "has": sec is not None, "sec": sec})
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
MEDIA["ver"] = {b: media_ver(b) for b in sorted({""} | {it["base"] for it in pl + apl if it["has"]})}

ex = (SITE.parent.parent / "redo/site/shell.html").read_text()
page = (ex.replace("{{TITLE}}", esc(X["title"]) + " · AI Engineer, from zero")
          .replace("{{CSS}}", (SITE / "ds.css").read_text() + "\n" + (SITE / "lesson.css").read_text())
          .replace("{{NAV}}", "".join(navh)).replace("{{BODY}}", "\n".join(body)).replace("{{LISTEN}}", listen).replace("{{TOC}}", tocs)
          .replace("{{BUNDLE}}", (SITE / "bundle.js").read_text() + "\n" + (SITE / "library.js").read_text())
          .replace("{{SCENE}}", (SITE / f"scenes/{X['id']}.js").read_text())
          .replace("{{DATA}}", "window.LESSON_META = " + json.dumps(META, ensure_ascii=False) + ";\nwindow.LESSON_MEDIA = " + json.dumps(MEDIA, ensure_ascii=False).replace("</", "<\\/") + ";")
          .replace("{{APP}}", (SITE / "app.js").read_text()).replace("{{LESSON_JS}}", (SITE / "lesson.js").read_text())
          .replace("{{SEARCH}}", (SITE / "search.js").read_text())
          .replace("{{HIGHLIGHT}}", (SITE / "highlight.js").read_text()))
OUT.mkdir(parents=True, exist_ok=True)
(OUT / "index.html").write_text(page)
print("wrote", OUT / "index.html", len(page) // 1024, "KB")
