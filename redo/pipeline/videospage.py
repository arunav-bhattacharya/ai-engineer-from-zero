"""The pages of the lesson videos: /concepts/ has every lesson video in course order, and /core/ is the same page with only the videos to
watch first ("core" in redo/site/concepts.json). The old address /videos/ leads to /concepts/ (worker/index.js).

It starts from the first lesson's built page (web/lessons/w00s/index.html), so it has the same header, course contents,
Style menu, player and playlist code. app.js sees META.page 'videos' and fills the player and the playlist.
lesson.css hides the lesson's own parts on this page. Every link and media path that was relative to the lesson's
folder becomes an absolute /lessons/ path, because these pages live at /concepts/ and /core/.

Run it after the lessons are published (golive.sh does).
usage: python3 redo/pipeline/videospage.py
"""
import json, os, pathlib, re, sys

REPO = pathlib.Path(__file__).resolve().parents[2]
WEB = pathlib.Path(os.environ.get("AFZ_WEB", REPO / "web"))
SRC_LID = "w00s"
src = WEB / "lessons" / SRC_LID / "index.html"
if not src.exists():
    sys.exit(f"videospage: no {src}")
s = src.read_text()

def one(old, new, text):
    assert text.count(old) == 1, f"videospage: expected one {old[:60]!r}"
    return text.replace(old, new, 1)

def rebase(b):  # a base relative to a lesson folder ("" or "../w01d1/") as an absolute path
    if b == "": return f"/lessons/{SRC_LID}/"
    if b.startswith("../"): return "/lessons/" + b[3:]
    return b

# 1. The page: its name, its kind, and no prev or next lesson
s = re.sub(r"<title>[^<]*</title>", "<title>Lesson videos · AI Engineer, from zero</title>", s, count=1)
s = one('<html lang="en" data-theme="light">', '<html lang="en" data-theme="light" data-page="videos">', s)
s = re.sub(r'<link rel="(?:prev|next)" href="[^"]*">\n?', "", s)
s = re.sub(r'(<span class="o-top__meta">)[^<]*(</span>)', r"\1Lesson videos\2", s, count=1)
# The header's way back to the lessons (owner): a book icon before Search. app.js points it at the last lesson opened.
LESSONS_BTN = ('<a class="o-btn o-btn--icon" id="lsBtn" href="/lessons/w00s/" aria-label="Back to the lessons" title="Back to the lessons">'
  '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
  '<path d="M9 4.6 C7.4 3.4 5 3 2.5 3.3 V14 C5 13.7 7.4 14.1 9 15.3 C10.6 14.1 13 13.7 15.5 14 V3.3 C13 3 10.6 3.4 9 4.6 Z"/><path d="M9 4.6 V15.3"/></svg></a>\n  ')
s = one('<button class="o-btn o-btn--icon" id="srchBtn"', LESSONS_BTN + '<button class="o-btn o-btn--icon" id="srchBtn"', s)

# 2. Links: every lesson link was relative to a lesson folder; the first lesson's own link was #top
s = s.replace('href="../', 'href="/lessons/')
# the first lesson's own media (hidden on this page) were relative to its folder too
s = re.sub(r'\b(src|poster|href)="(video|audio|tour|vvoice)/', rf'\1="/lessons/{SRC_LID}/\2/', s)
s = one(f'<a href="#top" data-lid="{SRC_LID}" aria-current="page">', f'<a href="/lessons/{SRC_LID}/" data-lid="{SRC_LID}">', s)

# 3. The middle column (owner, 2026-12-23): the player with the playlist beside it, in course order under its section titles; the grid
# button shows every video as a thumbnail. app.js fills both from LESSON_MEDIA.concepts. The two pages link to each other in the header.
def switch(here):
    a = lambda k, url, t: f'<a href="{url}"' + (' aria-current="page"' if k == here else "") + f'>{t}</a>'
    return ('<nav class="seg vp-switch" aria-label="Which videos">' + a("core", "/core/", "Core videos") + a("concepts", "/concepts/", "Lesson videos") + '</nav>')
HEAD = {
 "concepts": '<main class="main">\n    <header class="vp-head"><div class="vp-top"><h1>Lesson videos</h1>' + switch("concepts") + '</div>'
        '<p>Each lesson has one video with chapters. The videos play in course order, and the page keeps your place.</p></header>\n'
        '    <section class="cvp" id="cvp" aria-label="Lesson videos" hidden>'
        '<div class="cvp__box" id="cvpBox"><div class="cvp__main">'
        '<div class="cvid__frame" id="cvpFrame"></div><div class="cvp__head"><h2 class="cvp__now" id="cvpNow" aria-live="polite"></h2><button class="donebtn watchbtn" type="button" id="cvpWatch" data-watch aria-pressed="false" hidden><span class="donebtn__box" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span><span class="donebtn__t">Mark as watched</span></button></div><p class="cvp__claim" id="cvpClaim"></p><a class="cvp__lesson" id="cvpLesson" href="#">Open the lesson</a></div>'
        '<aside class="ido-pl cvp__pl" aria-label="Playlist"><div class="ido-pl__head"><b>Playlist</b><span class="cvp__tools"><small id="cvpPos"></small>'
        '<button class="ido-btn cvp__back" id="cvpAll" type="button" aria-label="Show all as pictures" title="Show all as pictures">'
        '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2h5v5H2zM9 2h5v5H9zM2 9h5v5H2zM9 9h5v5H9z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg></button></span></div>'
        '<ol class="ido-pl__list cvp__list" id="cvpList"></ol>'
        '<div class="ido-pl__total"><div><span class="ido-pl__label">All lesson videos</span><small id="cvpSeen"></small></div><b id="cvpTotal"></b></div></aside></div>'
        '<div class="cvp__grid" id="cvpGrid" hidden></div></section>'}
base = s
# /core/ (owner, 2026-12-23: "a core video playlist which picks up some of the core lesson videos ... like the concept videos playlist")
_CORE = json.load(open(REPO / "redo/site/concepts.json"))["core"]
def core_head(vs):
    h = HEAD["concepts"]
    for a, b in ((switch("concepts"), switch("core")), ("<h1>Lesson videos</h1>", "<h1>Core videos</h1>"), ('aria-label="Lesson videos" hidden', 'aria-label="Core videos" hidden'), ("All lesson videos", "All core videos"),
                 ("<p>Each lesson has one video with chapters. The videos play in course order, and the page keeps your place.</p>",
                  f"<p>Watch these {len(vs)} videos first. Each one explains an idea that the later lessons need, and together they take about {round(sum(v['sec'] for v in vs) / 3600 * 2) / 2:g} hours.</p>")):
        h = one(a, b, h)
    return h

# 4. The data: META.page, and every media base made absolute
# the JSON is read with a decoder that stops at the object's end ("</" inside it is written "<\\/", which JSON reads as "</")
dec = json.JSONDecoder()
i0 = s.index("window.LESSON_META = ") + len("window.LESSON_META = "); meta, i1 = dec.raw_decode(s, i0)
j0 = s.index("window.LESSON_MEDIA = ", i1) + len("window.LESSON_MEDIA = "); media, j1 = dec.raw_decode(s, j0)
for k in ("aplaylist", "concepts"):
    for it in media.get(k, []): it["base"] = rebase(it["base"])
for v in (media.get("listen") or {}).get("voices", {}).values():   # the hidden Listen bar of the first lesson
    if v.get("src") and not v["src"].startswith("/"): v["src"] = rebase("") + v["src"]
if isinstance(media.get("ver"), dict):
    media["ver"] = {rebase(b): v for b, v in media["ver"].items()}
ALL = media.get("concepts", []); HEAD["core"] = core_head([v for v in ALL if v["lid"] in _CORE])
for kind, title in (("concepts", "Lesson videos"), ("core", "Core videos")):
    if kind == "core":
        media["concepts"] = [v for v in ALL if v["lid"] in _CORE]
        lost = set(_CORE) - {v["lid"] for v in ALL}; assert not lost, f"videospage: no lesson video for {sorted(lost)} (core in concepts.json)"
    m = dict(meta, page="videos", title=title, **({"core": 1} if kind == "core" else {}))   # app.js sets the tab title from it
    p = (base[:i0] + json.dumps(m, ensure_ascii=False) + base[i1:j0] + json.dumps(media, ensure_ascii=False).replace("</", "<\\/") + base[j1:])
    p = one('<main class="main">', HEAD[kind], p)
    p = one("<title>Lesson videos ", f"<title>{title} ", p)
    p = re.sub(r'(<span class="o-top__meta">)[^<]*(</span>)', rf"\1{title}\2", p, count=1)
    out = WEB / kind; out.mkdir(parents=True, exist_ok=True)
    (out / "index.html").write_text(p)
    print("wrote", out / "index.html", len(p) // 1024, "KB,", len(media["concepts"]), "videos")
