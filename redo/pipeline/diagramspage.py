"""The diagram playlist page at /diagrams/ (web/diagrams/index.html), and one stage file per lesson (web/diagrams/stage/LID.js).

The page plays every lesson's lesson diagram (the stage with its guided tour) in course order, in place, as on the lesson
page, then goes on to the next lesson's diagram. It starts from the first lesson's built page (web/lessons/w00s/index.html),
as videospage.py does, so it has the same header, course contents, Style menu and stage player. app.js sees META.page
'diagrams', moves the stage into the playlist box and loads the stage file of a lesson only when the learner opens it.
lesson.css hides the lesson's own parts on this page.

A stage file holds the lesson's scene (redo/site/scenes/LID.js) and its tour data, taken from the lesson's built page
(LESSON_MEDIA.tour: beat timings, caption text, rules). The tour voice files stay in the lesson folder (/lessons/LID/tour/),
so the page and the lesson share one copy in the browser cache. Each file name in the list carries a hash of the file
(?v=), because the worker keeps a .js file for a week.

Run it after the lessons are published (golive.sh does).
usage: python3 redo/pipeline/diagramspage.py
"""
import hashlib, json, os, pathlib, re, sys

REPO = pathlib.Path(__file__).resolve().parents[2]
WEB = pathlib.Path(os.environ.get("AFZ_WEB", REPO / "web"))
SCENES = REPO / "redo/site/scenes"
SRC_LID = "w00s"
src = WEB / "lessons" / SRC_LID / "index.html"
if not src.exists():
    sys.exit(f"diagramspage: no {src}")
s = src.read_text()
dec = json.JSONDecoder()

def one(old, new, text):
    assert text.count(old) == 1, f"diagramspage: expected one {old[:60]!r}"
    return text.replace(old, new, 1)

def rebase(b):  # a base relative to a lesson folder ("" or "../w01d1/") as an absolute path
    if b == "": return f"/lessons/{SRC_LID}/"
    if b.startswith("../"): return "/lessons/" + b[3:]
    return b

def page_data(text):
    """LESSON_META and LESSON_MEDIA of a built page, with their places in the text."""
    i0 = text.index("window.LESSON_META = ") + len("window.LESSON_META = "); meta, i1 = dec.raw_decode(text, i0)
    j0 = text.index("window.LESSON_MEDIA = ", i1) + len("window.LESSON_MEDIA = "); media, j1 = dec.raw_decode(text, j0)
    return meta, media, (i0, i1, j0, j1)

# 1. The page: its name, its kind, and no prev or next lesson
s = re.sub(r"<title>[^<]*</title>", "<title>Diagram playlist · AI Engineer, from zero</title>", s, count=1)
s = one('<html lang="en" data-theme="light">', '<html lang="en" data-theme="light" data-page="diagrams">', s)
s = re.sub(r'<link rel="(?:prev|next)" href="[^"]*">\n?', "", s)
s = re.sub(r'(<span class="o-top__meta">)[^<]*(</span>)', r"\1Diagram playlist\2", s, count=1)
# The header's way back to the lessons (owner): a book icon before Search. app.js points it at the last lesson opened.
LESSONS_BTN = ('<a class="o-btn o-btn--icon" id="lsBtn" href="/lessons/w00s/" aria-label="Back to the lessons" title="Back to the lessons">'
  '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
  '<path d="M9 4.6 C7.4 3.4 5 3 2.5 3.3 V14 C5 13.7 7.4 14.1 9 15.3 C10.6 14.1 13 13.7 15.5 14 V3.3 C13 3 10.6 3.4 9 4.6 Z"/><path d="M9 4.6 V15.3"/></svg></a>\n  ')
s = one('<button class="o-btn o-btn--icon" id="srchBtn"', LESSONS_BTN + '<button class="o-btn o-btn--icon" id="srchBtn"', s)

# 2. Links: every lesson link was relative to a lesson folder; the first lesson's own link was #top
s = s.replace('href="../', 'href="/lessons/')
s = re.sub(r'\b(src|poster|href)="(video|audio|tour|vvoice)/', rf'\1="/lessons/{SRC_LID}/\2/', s)
s = one(f'<a href="#top" data-lid="{SRC_LID}" aria-current="page">', f'<a href="/lessons/{SRC_LID}/" data-lid="{SRC_LID}">', s)

# 3. The middle column: a page title, then the playlist box. app.js moves the stage into #dpStage and fills the list.
IC_PREV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 5v14M18 6l-8 6 8 6"/></svg>'
IC_NEXT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 5v14M6 6l8 6-8 6"/></svg>'
IC_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>'
IC_OPENALL = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 15l5 5 5-5M7 9l5-5 5 5"/></svg>'
IC_SHUTALL = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 20l5-5 5 5M7 4l5 5 5-5"/></svg>'
BOX = f'''<header class="vp-head"><h1>Diagram playlist</h1><p>Every lesson diagram, in course order, with its voice and captions. The page keeps your place.</p></header>
    <div class="theater is-page dpl" id="dpl">
      <div class="theater__box">
        <div class="theater__main">
          <div class="theater__head"><div class="theater__what"><b id="dpTitle"></b><small id="dpSub"></small></div><div class="theater__tools">
            <button class="ido-ctl" id="dpPrev" aria-label="Previous lesson diagram" title="Previous lesson diagram">{IC_PREV}</button><button class="ido-ctl" id="dpNext" aria-label="Next lesson diagram" title="Next lesson diagram">{IC_NEXT}</button><a class="ido-ctl" id="dpOpen" href="/lessons/{SRC_LID}/" aria-label="Open the lesson" title="Open the lesson">{IC_OPEN}</a></div></div>
          <div id="dpStage"></div>
        </div>
        <aside class="ido-pl" id="dpPl" aria-label="Diagram playlist">
          <div class="ido-pl__head"><b>Course diagrams</b><div class="ido-pl__tools"><button class="ido-pl__ic" data-dpall="open" aria-label="Expand all" title="Expand all">{IC_OPENALL}</button><button class="ido-pl__ic" data-dpall="shut" aria-label="Collapse all" title="Collapse all">{IC_SHUTALL}</button></div></div>
          <div class="ido-pl__list" id="dpList"></div>
          <div class="ido-pl__total" id="dpTotal"></div>
        </aside>
      </div>
    </div>'''
s = one('<main class="main">', '<main class="main">\n    ' + BOX, s)

# 4. The stage files and the list: every lesson in the order of the course contents, the appendix sections included.
# Sections, section labels and lesson numbers are the same as on the lesson pages (build_page.py): a lesson that no
# section lists joins its own week's section; the core sections are numbered, the appendix sections are named.
CF = json.load(open(REPO / "redo/course.json"))
SECS = [dict(w, lessons=list(w["lessons"])) for w in CF["weeks"]]
_listed = {l for w in SECS for l in w["lessons"]}
for _lid in sorted(set(CF["lessons"]) - _listed, key=lambda l: CF["lessons"][l].get("k", 0)):
    next(w for w in SECS if w["week"] == CF["lessons"][_lid]["week"])["lessons"].append(_lid)
CORE = [w for w in SECS if w.get("phase") != "appendix"]
APPX = [w for w in SECS if w.get("phase") == "appendix"]
NUM = ({lid: str(i + 1) for i, lid in enumerate(l for w in CORE for l in w["lessons"])}
       | {lid: f'{w.get("letter", "A")}{i + 1}' for w in APPX for i, lid in enumerate(w["lessons"])})
SNAME = {w["week"]: f"Section {i + 1}" for i, w in enumerate(CORE)} | {w["week"]: w.get("label", "Python appendix") for w in APPX}
ORDER = [{"lid": l, "title": CF["lessons"][l]["title"], "week": w["week"], "wtitle": w["title"], "n": NUM[l], "sn": SNAME[w["week"]]}
         for w in CORE + APPX for l in w["lessons"]]
meta, media, (i0, i1, j0, j1) = page_data(s)
out = WEB / "diagrams"; (out / "stage").mkdir(parents=True, exist_ok=True)
keep, dpl, ver = set(), [], {}
for it in ORDER:
    lid, page, scene = it["lid"], WEB / "lessons" / it["lid"] / "index.html", SCENES / f'{it["lid"]}.js'
    row = {k: it[k] for k in ("lid", "title", "week", "wtitle", "n", "sn")} | {"base": f"/lessons/{lid}/", "has": False}
    if page.exists() and scene.exists():
        _, lm, _ = page_data(page.read_text())
        tour = lm.get("tour")
        body = (f"/* {lid}: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */\n"
                "(function () {\n  var keep = window.LESSON_STAGE;\n" + scene.read_text() + "\n"
                f"  (window.AFZ_DIAG = window.AFZ_DIAG || {{}})[{json.dumps(lid)}] = {{ stage: window.LESSON_STAGE, tour: "
                + json.dumps(tour, ensure_ascii=False).replace("</", "<\\/") + " };\n  window.LESSON_STAGE = keep;\n})();\n")
        (out / "stage" / f"{lid}.js").write_text(body); keep.add(f"{lid}.js")
        steps = (tour or {}).get("steps") or []
        voiced = bool(tour and tour.get("voices") and any(not x.get("silent") for x in steps))
        row |= {"has": True, "h": hashlib.sha1(body.encode()).hexdigest()[:8], "steps": len(steps) or None,
                "sec": round(sum(x.get("dur", 0) for x in steps)) or None, "voiced": voiced}
        if (lm.get("ver") or {}).get(""): ver[row["base"]] = lm["ver"][""]
    dpl.append(row)
for f in (out / "stage").glob("*.js"):   # a lesson that is no longer live leaves no stage file behind
    if f.name not in keep: f.unlink()

# 5. The data: META.page, the list, and every media base made absolute
meta["page"] = "diagrams"; meta["title"] = "Diagram playlist"   # app.js sets the tab title from it
for it in media.get("aplaylist", []): it["base"] = rebase(it["base"])
for v in (media.get("listen") or {}).get("voices", {}).values():   # the hidden Listen bar of the first lesson
    if v.get("src") and not v["src"].startswith("/"): v["src"] = rebase("") + v["src"]
if isinstance(media.get("ver"), dict):
    media["ver"] = {rebase(b): v for b, v in media["ver"].items()}
media["ver"] = (media.get("ver") or {}) | ver
media["dplaylist"] = dpl
s = (s[:i0] + json.dumps(meta, ensure_ascii=False) + s[i1:j0]
     + json.dumps(media, ensure_ascii=False).replace("</", "<\\/") + s[j1:])

(out / "index.html").write_text(s)
print("wrote", out / "index.html", len(s) // 1024, "KB,", sum(r["has"] for r in dpl), "diagrams of", len(dpl), "lessons")
