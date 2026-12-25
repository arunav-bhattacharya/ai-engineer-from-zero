#!/usr/bin/env python3
"""Build the draft of the new lesson form: redo/sample/LID/draft.html. The owner chose a mix of the two first drafts: the full video
with its chapters at the top (A), and in each part only its own chapter (B).
usage: build_draft.py [LID] [--site=FOLDER with the built lessons, for the course list]
It runs build_page.py in a scratch tree, with the draft record, tour, scene and figures in place of the real ones, and then puts the
parts into the new form. It changes no file of the live lesson. If the form is approved, the markup of part() moves into build_page.py."""
import html, json, pathlib, re, shutil, subprocess, sys, tempfile

D = pathlib.Path(__file__).resolve().parent; REPO = D.parents[2]
arg = [a for a in sys.argv[1:] if not a.startswith("--")]; LID = arg[0] if arg else "w06d2"
SAMPLES = pathlib.Path(next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--site=")), REPO / "redo/sample"))
L = json.load(open(D / f"{LID}.json")); OUT = REPO / f"redo/sample/{LID}"; esc = html.escape
VIDEO = f"{LID}-concept"                                   # the lesson video is not made yet: the drafts play the concept video of today
OLD_STEPS = json.load(open(REPO / f"redo/videos/story/{LID}/story.json"))["steps"]
NEW = json.load(open(REPO / f"redo/videos/story/{LID}-lesson/story.json"))

# ---- the page of today's builder, from the draft files
T = pathlib.Path(tempfile.mkdtemp(prefix="draft-")); R = T / "redo"; R.mkdir()
shutil.copytree(REPO / "redo/pipeline", R / "pipeline"); shutil.copytree(REPO / "redo/site", R / "site"); shutil.copy(REPO / "redo/course.json", R)
(R / "content").mkdir(); (R / "content/videos").symlink_to(REPO / "redo/content/videos"); (R / "videos").symlink_to(REPO / "redo/videos")
for f in (REPO / "redo").glob("*.json"): shutil.copy(f, R)
for f in REPO.glob("redo/content/*.json"): shutil.copy(f, R / "content")
for a, b in (("tour.json", f"content/{LID}.tour.json"), ("scene.js", f"site/scenes/{LID}.js"), ("figs.js", f"site/figs/{LID}.js")): shutil.copy(D / f"{LID}.{a}", R / b)
(R / "sample").mkdir()
for d in SAMPLES.iterdir():
    if d.is_dir() and d.name != LID: (R / "sample" / d.name).symlink_to(d.resolve())
P = R / "sample" / LID; P.mkdir(); (P / "video").symlink_to(OUT / "video")
course = json.load(open(REPO / "redo/course.json"))["lessons"][LID]; (T / "old.json").write_text(json.dumps(course))
secs = json.load(open(OUT / f"video/{VIDEO}.json"))["secs"]
# the audio lesson is the sound of the lesson video
(T / "media.json").write_text(json.dumps({"listen": {"voices": {"algieba": {"src": f"video/{VIDEO}.mp4", "duration": secs, "chapters": []}}}}))
subprocess.run([sys.executable, R / "pipeline/build_page.py", D / f"{LID}.json", T / "old.json", T / "media.json", P], check=True)
page = (P / "index.html").read_text()

# ---- the chapters: where each one is in the video that the draft plays
t = lambda x: sum(float(a) * 60 ** i for i, a in enumerate(reversed(x.split(":"))))
cues = re.findall(r"(\S+) --> (\S+)\n", (OUT / f"video/{VIDEO}.vtt").read_text()); start, q = {}, 0
for s in OLD_STEPS: start[s["title"]] = t(cues[q][0]) - .6; q += len(s["lines"])
CH = []
for c in NEW["chapters"]:
    st = [s["title"] for s in NEW["steps"][c["from"] - 1:c["to"]]]
    CH.append({"title": c["title"], "from": round(max(0, next(start[x] for x in st if x in start)), 2), "steps": st})
for c, d in zip(CH, CH[1:] + [{"from": secs}]): c["to"] = round(d["from"] - .15, 2)
CH[-1]["to"] = secs
mss = lambda x: f"{int(x) // 60}:{int(x) % 60:02d}"
PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.500 5.300v13.400a.9.9 0 0 0 1.370.770l10.900-6.700a.9.9 0 0 0 0-1.540L8.870 4.530A.9.9 0 0 0 7.500 5.300z"/></svg>'
DOWN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>'
OPEN = '<span class="group__meta">'
frame = re.search(r'<div class="cvid__frame".*?</video></div>', page, re.S).group(0)
watched = re.search(r'<button class="donebtn watchbtn".*?</button>', page, re.S).group(0)
arts = {int(m.group(1)): m.group(0) for m in re.finditer(r'<article class="sec ido-card" id="sec-(\d+)".*?</article>', page, re.S)}
assert len(arts) == len(L["sections"]) == len(CH)


def still(i):
    c, dur = CH[i], mss(CH[i]["to"] - CH[i]["from"]); pic = f'<span class="still__pic"><img src="draft/part-{i + 1}.jpg" width="1280" height="720" alt="" {"loading=lazy" if i else ""}>'
    go = f'<span class="still__go">{PLAY}Watch this part</span>'; lab = f'aria-label="Watch part {i + 1}, {esc(c["title"])}, {dur} minutes"'
    nxt = f'<button class="pbtn" type="button" data-ch="{i + 1}" data-nextpart>{PLAY}Watch part {i + 2}</button>' if i + 1 < len(CH) else ""
    return f'<div class="slot"><button class="still" type="button" data-ch="{i}" {lab}>{pic}</span>{go.replace("this part", "this part, " + dur)}</button><div class="slot__foot"><button class="pbtn" type="button" data-again="{i}">Play part {i + 1} again</button>{nxt}</div></div>'


def part(i):
    """One part: the number and the name, its chapter, the facts, the lab, and the question that the next part answers.
    The name of the next part is the answer, so the question stands one time only. Part 1 has no part before it, so it brings its own."""
    a, s = arts[i + 1], L["sections"][i]; from_h = a.index("<h3>"); end = a.index("</h3>") + 5
    nxt = f"#sec-{i + 2}" if i + 1 < len(CH) else "#practice"
    ids = lambda x: re.sub(r"\bw\d\dd\d+\b", lambda m: '"' + json.load(open(REPO / "redo/course.json"))["lessons"][m.group(0)]["title"] + '"', esc(x, quote=False))
    lead, last = ("Next question", s["next"]) if i + 1 < len(CH) else ("Now do it yourself", "Give your own bot a second step.")
    more = f'<p class="prose nextlesson">{ids(s["next"])}</p>' if i + 1 == len(CH) else ""
    return (f'<article class="sec ido-card" id="sec-{i + 1}" data-sec="{i}"><h3 class="part__h"><span class="no" aria-hidden="true">{i + 1}</span><span>{esc(s["h"])}</span></h3>' + ("" if i else f'<p class="part__q">{esc(s["q"])}</p>')
            + still(i) + a[end:].removesuffix("</article>")
            + f'<a class="nextq" href="{nxt}"><small>{lead}</small><b><span>{esc(last)}</span></b><i>{DOWN}</i></a></article>'), more


def build():
    p = page
    # The full video stands at the top from the start, with its chapters. A chapter in the list plays here. When a part takes the
    # player, a still with "Watch the full video" keeps its place.
    rows = "".join(f'<li><button class="chap" type="button" data-top="{i}"><span class="no" aria-hidden="true">{i + 1}</span><span>{esc(c["title"])}</span><time>{mss(c["from"])}</time></button></li>' for i, c in enumerate(CH))
    vid = (f'<section class="cvid ido-card" id="concept" aria-labelledby="concept-h"><div class="cvid__head"><h2 class="ido-eyebrow" id="concept-h">Lesson video</h2><span class="group__meta">{len(CH)} chapters, {mss(secs)}</span></div>'
           f'<p class="cvid__claim">{esc(NEW["claim"])}</p><div id="park" class="is-on">{frame}<button class="still" type="button" data-whole aria-label="Watch the full video, {mss(secs)} minutes"><span class="still__pic"><img src="video/{VIDEO}.jpg" width="1280" height="720" alt=""></span><span class="still__go">{PLAY}Watch the full video, {mss(secs)}</span></button></div>'
           f'<ol class="chaps" aria-label="Chapters of the lesson video">{rows}</ol><div class="cvid__foot"><p class="whole">Each chapter is also in its part below.</p>{watched}</div></section>')
    p = re.sub(r'<section class="cvid ido-card" id="concept".*?</section>', lambda m: vid, p, count=1, flags=re.S)
    for i in range(len(CH)):
        new, more = part(i); p = p.replace(arts[i + 1], new, 1)
        if more: keep = more
    p = re.sub(r'<section class="extra ido-card" id="picture">.*?</section>', "", p, count=1, flags=re.S)
    p = re.sub(r'(<section class="group g-theory".*?<span class="group__meta">).*?</span>', lambda m: m.group(1) + f"{len(CH)} parts</span>", p, count=1, flags=re.S)
    p = p.replace('<section class="endcard', keep.replace('class="prose nextlesson"', 'class="prose nextlesson" style="margin-top:0"') + '<section class="endcard', 1)
    p = re.sub(r'<li><a href="#picture">.*?</li>', "", p, count=1, flags=re.S)
    p = p.replace('aria-label="Concept video"', 'aria-label="Lesson video"').replace("<span>Concept video</span>", "<span>Lesson video</span>")
    p = p.replace('<p class="intro" id="intro"></p>', f'<p class="lead">{esc(L["lead"])}</p><p class="intro" id="intro"></p>', 1)
    p = p.replace('<div class="ido-stage__legend" id="legend"></div>', '<a class="toparts" id="toPart" href="#sec-1">Read part 1</a><div class="ido-stage__legend" id="legend"></div>', 1)
    note = f'<p class="dnote">Draft. The video is the concept video of today. The new lesson video has {len(NEW["steps"])} steps in place of {len(OLD_STEPS)}, and the map has no voice yet.</p>'
    p = p.replace('<section class="head ido-card">', note + '<section class="head ido-card">', 1)
    p = p.replace("</head>", "<style>\n" + (D / "draft.css").read_text() + "</style>\n</head>", 1).replace("<body>", f'<body class="b">', 1)
    js = "window.DRAFT_FORM = " + json.dumps({"chapters": CH}, ensure_ascii=False) + ";\n" + (D / "draft.js").read_text()
    p = p.replace('<i id="afz-ready" hidden></i>', "<script>" + js + '</script>\n<i id="afz-ready" hidden></i>', 1)
    # the time of the lesson: the model of the course, with the length that the new video gets
    sys.path.insert(0, str(REPO / "redo/pipeline")); import lessontime
    tm = lessontime.time_of(L, [{"duration": 483}]); p = re.sub(r'"time": \[\d+, \d+\], "timeParts": "[^"]*"', lambda m: f'"time": [{tm["low"]}, {tm["high"]}], "timeParts": "{lessontime.parts_txt(tm)}"', p, count=1)
    (OUT / "draft.html").write_text("\n".join(l.rstrip() for l in p.split("\n"))); print("wrote", OUT / "draft.html", len(p) // 1024, "KB", tm["low"], tm["high"])


build()
shutil.rmtree(T)
