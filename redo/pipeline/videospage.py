"""The video playlist page at /videos/ (web/videos/index.html).

It starts from the first lesson's built page (web/lessons/w00s/index.html), so it has the same header, course contents,
Style menu, player and playlist code. app.js sees META.page 'videos' and moves the playlist into the middle column,
open. lesson.css hides the lesson's own parts on this page. Every link and media path that was relative to the lesson's
folder becomes an absolute /lessons/ path, because this page lives at /videos/.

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
s = re.sub(r"<title>[^<]*</title>", "<title>Video playlist · AI Engineer, from zero</title>", s, count=1)
s = one('<html lang="en" data-theme="light">', '<html lang="en" data-theme="light" data-page="videos">', s)
s = re.sub(r'<link rel="(?:prev|next)" href="[^"]*">\n?', "", s)
s = re.sub(r'(<span class="o-top__meta">)[^<]*(</span>)', r"\1Video playlist\2", s, count=1)

# 2. Links: every lesson link was relative to a lesson folder; the first lesson's own link was #top
s = s.replace('href="../', 'href="/lessons/')
# the first lesson's own media (hidden on this page) were relative to its folder too
s = re.sub(r'\b(src|poster|href)="(video|audio|tour|vvoice)/', rf'\1="/lessons/{SRC_LID}/\2/', s)
s = one(f'<a href="#top" data-lid="{SRC_LID}" aria-current="page">', f'<a href="/lessons/{SRC_LID}/" data-lid="{SRC_LID}">', s)

# 3. The middle column: a page title, then the slot that app.js fills with the playlist
s = one('<main class="main">', '<main class="main">\n    <header class="vp-head"><div class="vp-top"><h1>Video playlist</h1>'
        # the switch between the two lists (app.js shows it when there are concept videos; one list shows at a time)
        '<div class="seg vp-switch" id="vpSwitch" role="group" aria-label="Which videos" hidden>'
        '<button type="button" data-vk="lesson" aria-pressed="true">Lesson videos</button>'
        '<button type="button" data-vk="concept" aria-pressed="false">Concept videos</button></div></div>'
        '<p class="vp-lead">Every lesson video, in course order. The page keeps your place.</p></header>\n'
        # the concept videos first (redo/CONCEPT-VIDEOS.md): app.js fills the list from LESSON_MEDIA.concepts, and the section
        # stays hidden while that list is empty. The switch in the header shows this section or the playlist of every lesson video, one at a time.
        '    <section class="cvp" id="cvp" aria-labelledby="cvp-h" hidden><div class="cvp__head"><h2 id="cvp-h">Concept videos</h2><small id="cvpTotal"></small></div>'
        '<p class="cvp__lead">One story for the main idea of a lesson, and then the real thing on the test Mac. They play in course order.</p>'
        # two views: a grid of thumbnails, and after a click the player with every concept video in a playlist beside it
        '<div class="cvp__grid" id="cvpGrid"></div>'
        '<div class="cvp__box" id="cvpBox" hidden><div class="cvp__main">'
        '<div class="cvp__bar"><button class="ido-btn cvp__back" id="cvpBack" type="button" aria-label="All concept videos" title="All concept videos">'
        '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2h5v5H2zM9 2h5v5H9zM2 9h5v5H2zM9 9h5v5H9z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg></button>'
        '<h3 class="cvp__now" id="cvpNow" aria-live="polite"></h3></div>'
        '<div class="cvid__frame" id="cvpFrame"></div><p class="cvp__claim" id="cvpClaim"></p><a class="cvp__lesson" id="cvpLesson" href="#">Open the lesson</a></div>'
        '<aside class="ido-pl cvp__pl" aria-label="Concept playlist"><div class="ido-pl__head"><b>Concept videos</b><small id="cvpPos"></small></div>'
        '<ol class="ido-pl__list cvp__list" id="cvpList"></ol></aside></div></section>\n'
        '    <div id="vpSlot"></div>', s)

# 4. The data: META.page, and every media base made absolute
# the JSON is read with a decoder that stops at the object's end ("</" inside it is written "<\\/", which JSON reads as "</")
dec = json.JSONDecoder()
i0 = s.index("window.LESSON_META = ") + len("window.LESSON_META = "); meta, i1 = dec.raw_decode(s, i0)
j0 = s.index("window.LESSON_MEDIA = ", i1) + len("window.LESSON_MEDIA = "); media, j1 = dec.raw_decode(s, j0)
meta["page"] = "videos"; meta["title"] = "Video playlist"   # app.js sets the tab title from it
for k in ("playlist", "aplaylist", "concepts"):
    for it in media.get(k, []): it["base"] = rebase(it["base"])
for v in (media.get("listen") or {}).get("voices", {}).values():   # the hidden Listen bar of the first lesson
    if v.get("src") and not v["src"].startswith("/"): v["src"] = rebase("") + v["src"]
if isinstance(media.get("ver"), dict):
    media["ver"] = {rebase(b): v for b, v in media["ver"].items()}
s = (s[:i0] + json.dumps(meta, ensure_ascii=False) + s[i1:j0]
     + json.dumps(media, ensure_ascii=False).replace("</", "<\\/") + s[j1:])

out = WEB / "videos"; out.mkdir(parents=True, exist_ok=True)
(out / "index.html").write_text(s)
print("wrote", out / "index.html", len(s) // 1024, "KB,", len(media.get("playlist", [])), "videos")
