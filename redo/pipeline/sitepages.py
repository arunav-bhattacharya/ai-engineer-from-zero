#!/usr/bin/env python3
"""Build the site pages that are not lessons:
web/route/index.html (/route/, the short course for experienced backend engineers, task 5.10; its blocks use the map rows of the home page),
web/route/ID/index.html (/route/retrieval/ and /route/agents/, the other routes: the same page with other data, see routes.py),
web/glossary/index.html (/glossary/, every term of the lesson records in A to Z order)
web/review/index.html (/review/, the result of a project review: the learner opens the files of labs/helper/review, in the browser only)
web/lmstudio/index.html (/lmstudio/, the optional second local runtime, with the measured facts)
and web/404.html (the worker answers every missing address with it and the status 404; wrangler.jsonc not_found_handling).
The words and links come from redo/site/sitepages.json. The pages use the same Origin shell as the landing page: top bar,
Style menu, search. usage: python3 redo/pipeline/sitepages.py"""
import ast, html, json, os, pathlib, re
import roadmap   # the roadmap drawing, the same one as on the home page (landing.py)
import lessontime   # the time of a lesson: one model for every page
import codebox      # the terminals and the code blocks, as on the lesson pages
import routes       # the short course and the other routes: their words, blocks and lessons

REPO = pathlib.Path(__file__).resolve().parents[2]
WEB, SITE = pathlib.Path(os.environ.get("AFZ_WEB", REPO / "web")), REPO / "redo/site"
OUT = pathlib.Path(os.environ.get("AFZ_OUT", WEB))   # a test build can write elsewhere and still read the live lessons from WEB
D = json.load(open(SITE / "sitepages.json"))
CONTENT = pathlib.Path(os.environ.get("AFZ_CONTENT", REPO / "redo/content"))   # lesson goals for the route pages
esc = html.escape

# Lesson numbers, the same as the lesson pages (build_page.py): a learner sees "Lesson N: title", never an id.
CF = json.load(open(REPO / "redo/course.json"))
SECS = [dict(w, lessons=list(w["lessons"])) for w in CF["weeks"]]
_listed = {l for w in SECS for l in w["lessons"]}
for _lid in sorted(set(CF["lessons"]) - _listed, key=lambda l: CF["lessons"][l].get("k", 0)):
    next(w for w in SECS if w["week"] == CF["lessons"][_lid]["week"])["lessons"].append(_lid)
CORE = [w for w in SECS if w.get("phase") != "appendix"]
APPX = [w for w in SECS if w.get("phase") == "appendix"]
NUM = ({lid: str(i + 1) for i, lid in enumerate(l for w in CORE for l in w["lessons"])}
       | {lid: f'{w.get("letter", "A")}{i + 1}' for w in APPX for i, lid in enumerate(w["lessons"])})   # A1.. for the Python appendix, E1.. for the optional extras
LIVE = {p.parent.name for p in (WEB / "lessons").glob("*/index.html")}

def lesson_link(lid):
    t = f"Lesson {NUM[lid]}: {CF['lessons'][lid]['title']}"
    return f'<a href="/lessons/{lid}/">{esc(t)}</a>' if lid in LIVE else esc(t)

# The landing page's top bar pieces, read from landing.py so that the two stay the same.
_src = (REPO / "redo/pipeline/landing.py").read_text()
_names = {"SEARCH_BTN", "ORIGIN_MARK", "MAP_CSS"}
PIECES = {n.targets[0].id: ast.literal_eval("(" + ast.get_source_segment(_src, n.value) + ")") for n in ast.parse(_src).body
          if isinstance(n, ast.Assign) and isinstance(n.targets[0], ast.Name) and n.targets[0].id in _names}
ORIGIN_HEAD = ("try{if(!localStorage.getItem('origin-style-2')&&localStorage.getItem('afz-theme')==='dark')"
               "localStorage.setItem('origin-style-2',JSON.stringify({theme:'dark'}))}catch(e){}\n" + (SITE / "origin-style.js").read_text())
STYLEPOP = (SITE / "stylepop.html").read_text().rstrip("\n")

CSS = """
.sp { max-width: calc(700px + 44px); margin: 0 auto; padding: 40px 22px 64px; }
.sp h1 { font-size: 34px; line-height: 1.2; margin: 6px 0 14px; letter-spacing: -.3px; }
.sp h2 { font-size: 21px; margin: 34px 0 8px; }
.sp p, .sp li { font-size: calc(18px * var(--tz, 1)); line-height: 1.6; color: var(--ink-2); }
.sp ul { padding-left: 1.2em; }
.sp li + li { margin-top: 6px; }
.sp a { color: var(--link, var(--ink)); }
.sp .lead { font-size: calc(20px * var(--tz, 1)); color: var(--ink); }
.sp .cta { display: flex; flex-wrap: wrap; gap: 10px; margin: 22px 0 6px; }
/* a route: the map rows of the home page (MAP_CSS), in the 700 px column */
.sp .map { --tz: 1; margin: 16px 0 6px; }
.sp .wk { scroll-margin-top: 72px; }   /* a link to a block: its title is not behind the top bar */
@media (min-width: 901px) { .sp .wk summary { grid-template-columns: 78px minmax(0, 1fr) auto 172px 112px 18px; } }
.sp .wk-list { padding-left: 16px; }
.sp .wk-list li { margin: 0; }
.sp .wk-list a { color: var(--ink); }
.wk-pre { padding: 2px 24px 10px; }
.wk-pre h3 { font-size: 13px; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); margin: 14px 0 4px; }
.sp .wk-pre p, .sp .wk-pre li { font-size: calc(15.5px * var(--tz, 1)); margin: 0; }
.sp .wk-pre li + li { margin-top: 6px; }
/* the choice of a route: three cards, the open one with an ink outline */
.rt-pick { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin: 10px 0 34px; }
.sp .rt-pick a { display: grid; grid-template-rows: auto 1fr auto auto; gap: 4px; padding: 12px 14px; border-radius: var(--r-2, 10px); background: var(--sheet); color: var(--ink); text-decoration: none; }
.sp .rt-pick a:hover { background: var(--raised); box-shadow: 0 0 0 1px var(--ink); }
.sp .rt-pick a[aria-current] { background: var(--raised); box-shadow: 0 0 0 2px var(--ink); }
.sp .rt-pick a:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }
.rt-pick b { font: 600 16px/1.3 var(--font-text); }
.rt-pick span { font-size: 14px; line-height: 1.4; color: var(--ink-2); }
.rt-pick small { font-size: 13px; line-height: 1.4; color: var(--muted); font-variant-numeric: tabular-nums; }
.rt-pick small:empty { display: none; }
@media (max-width: 640px) { .rt-pick { grid-template-columns: minmax(0, 1fr); gap: 8px; margin-bottom: 28px; } }
.rt-sum { margin: 0; }
.rt-steps { margin: 0 0 var(--s-4, 20px); }
/* a fill keeps its own ink in the two themes: ".sp a" gives a link the colour of the page text */
.sp a.rm-node { color: #17233F; }
.sp a.ido-btn--pop { color: var(--on-accent, #17233F); text-decoration: none; }
.rt-go { margin: var(--s-4, 20px) 0 0; }
.sp .map-total { font-size: calc(15px * var(--tz, 1)); }
@media (max-width: 640px) { .wk-pre { padding: 2px 14px 8px; } }
.rt-sum li span { display: block; font-size: calc(14px * var(--tz, 1)); color: var(--muted); }
.rt-pys { list-style: none; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; }
.rt-py label { display: flex; gap: 8px; align-items: baseline; font-size: calc(15px * var(--tz, 1)); color: var(--ink); cursor: pointer; }
.rt-py pre { margin: 6px 0 0 24px; padding: 10px 12px; border: 1px solid var(--line); border-radius: 8px; overflow-x: auto; font-size: 13px; }
.rt-cps li span { display: block; font-size: calc(14px * var(--tz, 1)); color: var(--muted); }
.rt-out { font-weight: 600; color: var(--ink); }
.gl-find { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 22px 0 10px; }
.gl-find label { font-size: calc(14px * var(--tz, 1)); color: var(--ink); font-weight: 600; }
.gl-find input { flex: 1 1 14rem; min-width: 0; font: inherit; font-size: 16px; color: var(--ink); background: var(--sheet, rgba(23,35,63,.05)); border: 0; border-radius: 10px; padding: 10px 14px; }
.gl-find input:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
.gl-az { display: flex; flex-wrap: wrap; gap: 4px; margin: 0 0 8px; }
.gl-az a { min-width: 34px; padding: 7px 0; text-align: center; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px; color: var(--ink); background: var(--sheet, rgba(23,35,63,.05)); }
.gl-s[hidden], .gl-i[hidden], .gl-az[hidden] { display: none; }
.gl { margin: 0; }
.gl-i { padding: 10px 0; scroll-margin-top: 72px; }
.gl dt { font-weight: 600; color: var(--ink); font-size: calc(18px * var(--tz, 1)); }
.gl dd { margin: 2px 0 0; font-size: calc(18px * var(--tz, 1)); line-height: 1.6; color: var(--ink-2); }
.gl-in { display: block; font-size: calc(14px * var(--tz, 1)); color: var(--muted); margin-top: 2px; }
@media (max-width: 560px) { .sp p, .sp li, .gl dt, .gl dd { font-size: calc(17px * var(--tz, 1)); } .sp .lead { font-size: calc(18px * var(--tz, 1)); } }
/* the result of a project review: a mark, then the words; the marks have words, so colour is not the only sign */
.sp .code { margin: 10px 0 0; } .sp .code__run { margin-top: 10px; } .sp :is(.code, .code__run) pre { margin: 0; overflow-x: auto; } .sp :is(.code, .code__run) pre code { padding: 0; background: none; font: inherit; color: inherit; }
.rv-steps li + li { margin-top: 14px; }
.rv-go { display: flex; align-items: center; flex-wrap: wrap; gap: 10px 14px; margin: 18px 0 0; }
.rv-go .ido-btn svg { flex: none; }
#rvOut { margin: 28px 0 0; }
#rvOut[hidden], #rvOut [hidden] { display: none; }
#rvVerdict { font-size: 27px; margin: 0 0 6px; }
#rvVerdict:focus { outline: none; }
.rv-next { color: var(--ink); }
.sp .rv-list { list-style: none; margin: 10px 0 0; padding: 0; }
.sp .rv-row { display: grid; grid-template-columns: 74px minmax(0, 1fr); gap: 10px; align-items: baseline; margin: 0; padding: 6px 0; font-size: calc(16px * var(--tz, 1)); }
.rv-mark { justify-self: start; font: 600 12px/1.2 var(--font-text, inherit); letter-spacing: .04em; padding: 4px 7px; border-radius: 6px; color: #17233F; background: var(--m-stone-1, #E9E6DF); font-variant-numeric: tabular-nums; }
.rv-mark--pass { background: var(--m-mint-2, #BFE2B6); }
.rv-mark--fail { background: var(--m-peach-2, #F8C9A0); }
.rv-what small { display: block; font-size: calc(14px * var(--tz, 1)); color: var(--muted); }
.rv-log { display: block; margin-top: 3px; font-size: 13px; overflow-wrap: anywhere; }
.rv-sec { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; margin: 22px 0 0; }
.sp .rv-sec h3 { font-size: 17px; margin: 0; } .rv-sec span { font-size: 14px; color: var(--muted); white-space: nowrap; }
/* the optional LM Studio page: one small table */
.lm-tbl { overflow-x: auto; margin: 12px 0 0; }
.lm-tbl table { border-collapse: collapse; width: 100%; font-size: calc(16px * var(--tz, 1)); }
.lm-tbl th, .lm-tbl td { text-align: left; padding: 8px 10px; border-bottom: 1px solid var(--line); vertical-align: baseline; }
.lm-tbl th { font-weight: 600; color: var(--ink); }
.lm-tbl td { color: var(--ink-2); font-variant-numeric: tabular-nums; }
.lm-tbl small { color: var(--muted); }
.sp-foot { border-top: 1px solid var(--line); padding: 22px; text-align: center; font-size: 12.5px; color: var(--muted); }
.sp-foot a { color: var(--ink-2); }
"""

def footer():
    return (f'<footer class="sp-foot"><a href="/">AI Engineer, <span class="afz-zero">from zero</span></a> · <a href="/#about">About</a> · '
            f'<a href="/route/">Short course</a> · <a href="/glossary/">Glossary</a> · <a href="/review/">Project review</a> · <a href="{D["ask"]}">Ask a question</a> · Facts checked: {esc(D["facts_checked"])}</footer>')

def shell(title, body, desc, extra_js=""):
    return f"""<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<script>{ORIGIN_HEAD}</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)} · AI Engineer, from zero</title>
<meta name="description" content="{esc(desc)}">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" href="/icons/app-180.png">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%22-12 -12 24 24%22%3E%3Cpath d=%22M0 0V-10M0 0 8.7 5M0 0-8.7 5%22 stroke=%22%2317233F%22 stroke-width=%222%22 stroke-linecap=%22round%22/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Playpen+Sans:wght@100..800&display=swap">
<style>{(SITE / "ds.css").read_text()}
{(SITE / "style.css").read_text()}
{PIECES["MAP_CSS"]}
{(SITE / "origin.css").read_text()}
{(SITE / "origin-site.css").read_text()}
{CODE_CSS}
{CSS}{roadmap.CSS}</style>
</head>
<body>
<header class="top o-top" id="top">
  <a class="o-brand" href="/">{PIECES["ORIGIN_MARK"]}<span>AI Engineer, <i>from zero</i></span></a>
  <span class="o-top__sp"></span>
  {PIECES["SEARCH_BTN"]}
{STYLEPOP}
</header>
<script>{(SITE / "bundle.js").read_text()}</script>
<script>{(SITE / "library.js").read_text()}</script>
<script>{(SITE / "characters.js").read_text()}</script>
<script>{(SITE / "origin.js").read_text()}</script>
<script>{(SITE / "style.js").read_text()}</script>
<script>afzStyle.init();</script>
<main class="sp">
{body}
</main>
{footer()}
<script>{(SITE / "search.js").read_text()}</script>
{extra_js}
</body>
</html>
"""

def route_link(r):
    """The lesson links of a route page. A lesson of the route opens in its route mode. Another lesson is not a part of the
    route, so its link says where it goes."""
    def link(lid):
        t = esc(CF["lessons"][lid]["title"])
        if lid not in LIVE:
            return t
        if lid in r.pos:
            return f'<a href="/lessons/{lid}/{r.query}">{t}</a>'
        return f'<a href="/lessons/{lid}/">{t}</a> (full course)'
    return link

def inline(t, link=lesson_link):
    """Escape, then `code` and lesson ids (w01d1, pyd3) become <code> and lesson links."""
    t = re.sub(r"`([^`]+)`", lambda m: f"<code>{m.group(1)}</code>", esc(t))
    return re.sub(r"\b(w\d{2}(?:d\d{1,2}|s)?|pyd\d)\b(?![^<]*</code>)", lambda m: link(m.group(1)) if m.group(1) in NUM else m.group(1), t)

def goal(lid):
    try:
        return json.loads((CONTENT / f"{lid}.json").read_text())["goal"]
    except (OSError, KeyError, ValueError):
        return ""

ROUTES = routes.load()

def minutes(lid):   # (low, high): the time that the lesson page shows, as on the home page, else the same model on its record
    f = WEB / "lessons" / lid / "index.html"
    if f.exists():
        t = f.read_text(); i = t.find("window.LESSON_META = ")
        if i >= 0:
            m = json.JSONDecoder().raw_decode(t, i + len("window.LESSON_META = "))[0].get("time")
            if m:
                return tuple(m)
    return lessontime.lesson_time(lid, CONTENT, WEB / "lessons")

def time_of(lids): return lessontime.total(minutes(l) for l in lids)

hours_txt = lessontime.hours_txt   # the same words as the map of the home page (landing.py)
def route_h(r): return [round(m / 60) for m in time_of(r.lids)]

# One colour for each block: the stage colours of the home page map (landing.py, STAGES)
BLOCK_COL = ["#e2f2d7", "#cde0f5", "#e6dbf4", "#fcd4ad", "#fcd4ad", "#fee7b8"]
CHEV = ('<svg class="wk-chev" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" '
        'stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>')

def block(r, i, b):
    """A block is one row of the map, as a section is on the home page: the block, its time, the progress, then its lessons."""
    lids = b["lids"]
    rows = []
    for l in lids:
        # ?course=ID: the lesson opens as a part of the route (site/route.js); the number is its place in the route
        link = f'href="/lessons/{l}/{r.query}"' if l in LIVE else 'aria-disabled="true" class="li-soon"'
        rows.append(f'<li data-lid="{l}"><a {link}><span class="li-no">{r.pos[l]}</span>'
                    f'<span class="li-t">{esc(CF["lessons"][l]["title"])}<span class="vh li-sr"></span></span>'
                    f'<span class="li-min">{lessontime.mins_txt(*minutes(l)) if l in LIVE else "coming soon"}</span></a></li>')
    extra = ("<h3>Read these summaries first</h3><ul class=\"rt-sum\">" + "".join(
        f"<li>{esc(CF['lessons'][l]['title'])}<span>{esc(goal(l))}</span></li>" for l in b["extra"]) + "</ul>") if b["extra"] else ""
    n = len(lids)
    return (f'<details class="wk" id="block-{i + 1}" style="--stg:{BLOCK_COL[i % len(BLOCK_COL)]}"{" open" if i == 0 else ""}>'
            f'<summary><span class="wk-stage">Block {i + 1}</span><span class="wk-t">{esc(b["name"])}</span>'
            f'<span class="wk-n">{n} lesson{"" if n == 1 else "s"}</span>'
            f'<span class="wk-time">{hours_txt(time_of(lids))} · {n} day{"" if n == 1 else "s"}</span>'
            f'<span class="wk-prog"><span class="wk-bar"><i></i></span><span class="wk-done">0 of {n} done</span></span>{CHEV}</summary>'
            f'<div class="wk-pre"><h3>Start state</h3><p>{inline(b["start"], route_link(r))}</p>{extra}</div>'
            f'<ol class="wk-list">{"".join(rows)}</ol></details>')

# the colours of the words of the code: the rules of the lesson pages (lesson.css), because a site page does not load that file
CODE_CSS = "\n".join(l for l in (SITE / "lesson.css").read_text().split("\n") if l.startswith(":is(.code, .cx)"))
def pyq(q):
    return (f'<li class="rt-py"><label><input type="checkbox" data-pyd="{q["lid"]}"> I need help with {esc(q["q"])}</label>'
            f'{codebox.isle("python", q["code"])}</li>')

def road_items(r):
    """A route for the roadmap (roadmap.py): its blocks in order. Each link opens a lesson in its route mode."""
    items = [("pill", r.ends[0])]
    for i, b in enumerate(r.blocks):
        n = len(b["lids"])
        items.append({"k": f"Block {i + 1}", "t": b["name"], "col": BLOCK_COL[i % len(BLOCK_COL)], "opt": False, "href": f"#block-{i + 1}",
                      "sub": f'{n} lesson{"" if n == 1 else "s"} · {hours_txt(time_of(b["lids"]))}',
                      "lessons": [{"lid": l, "no": str(r.pos[l]), "t": CF["lessons"][l]["title"],
                                   "href": f"/lessons/{l}/{r.query}" if l in LIVE else None} for l in b["lids"]]})
    return items + [("pill", r.ends[1])]

def picker(here):
    """The choice of a route: one card for each, on every route page. The third line shows the done lessons of this browser."""
    cards = []
    for r in ROUTES:
        lo, hi = route_h(r)
        cards.append(f'<a href="{r.path}" data-lids="{" ".join(r.lids)}"{" aria-current=\"page\"" if r.id == here.id else ""}><b>{esc(r.label)}</b>'
                     f'<span>{esc(r.card)}</span><small>{len(r.lids)} lessons · {lo} to {hi} hours</small><small class="rt-done"></small></a>')
    return f'<nav class="rt-pick" aria-label="Choose a route">{"".join(cards)}</nav>'

PYD_LINKS = {l: lesson_link(l) for l in ("pyd1", "pyd2", "pyd3", "pyd4", "pyd5", "pyd6", "pyd7")}
def route_page(r):
    lo, hi = route_h(r); n = len(r.lids); link = route_link(r)
    fill = lambda s: s.format(n=n, blocks=r.n_blocks, low=lo, high=hi)
    return f"""{picker(r)}
<span class="ido-eyebrow">{esc(r.label)}</span>
<h1>{esc(r.h1)}</h1>
<p class="lead">{esc(fill(r.lead))}</p>
<p>{esc(r.about)} Your progress counts the same here and on the <a href="/">full course map</a>.</p>

<h2>Do these three steps</h2>
<ol class="rt-steps">
<li>Do the <a href="#python">Python check</a>. It takes about 2 minutes.</li>
<li>Do the <a href="#setup">setup</a> to the checkpoint that your block names.</li>
<li>Select a block in the roadmap. Read its start state, then do its lessons in order.</li>
</ol>
<p>A lesson that you open from this page shows {r.the} only. Its list has the {r.n_blocks} blocks, and its Next button follows their order.</p>
<p class="rt-go"><a class="ido-btn ido-btn--pop" id="rtGo" href="/lessons/{r.lids[0]}/{r.query}">{esc(r.start)}</a></p>

<h2 id="blocks">The {r.n_blocks} blocks</h2>
<p>The roadmap shows the blocks in order. The lessons of a block are on its two sides. Select a lesson to open it in {r.the}. Select a block to read its start state.</p>
{roadmap.view(roadmap.roadmap(road_items(r), f"Roadmap of {r.the}"), f'''<div class="map" id="map">
{"".join(block(r, i, b) for i, b in enumerate(r.blocks))}
</div>''', '<a class="mv-other" href="/#map">Full course roadmap</a>')}
<p class="map-total">In all: {n} lessons and {lo} to {hi} hours. That is the sum of the lesson times, with the setup lesson and the labs. Each time is an estimate. No learner timed the whole {r.the.removeprefix("the ")} yet.</p>

<h2 id="setup">Setup in four checkpoints</h2>
<p>The setup lesson, {link("w00s")}, installs all parts in one sitting. You can stop at a checkpoint and continue later. Each block names the checkpoint that it needs.</p>
<ol class="rt-cps">{"".join(f'<li>{esc(c["name"])}: {esc(c["covers"])}.<span>Check: {inline(c["check"], link)}</span></li>' for c in D["checkpoints"])}</ol>

<h2 id="python">A Python check</h2>
<p>The labs use Python. Tick each snippet that you cannot read without help. The check stays on this page and saves nothing.</p>
<ol class="rt-pys">{"".join(pyq(q) for q in D["python"])}</ol>
<p class="rt-out" id="pyOut" aria-live="polite">Nothing ticked: start with block 1.</p>
""", fill(r.desc)
# The progress of the learner, as on the home page: a check on each lesson marked done, and a bar for each block.
MAP_JS = ("<script>" + (SITE / "track.js").read_text() + "</script><script>(function(){var T=window.afzTrack,M=document.getElementById('map');if(!T||!M)return;"
          "function paint(){var any=false;[].forEach.call(M.querySelectorAll('.wk'),function(wk){var n=0,d=0;"
          "[].forEach.call(wk.querySelectorAll('li[data-lid]'),function(li){var done=T.lessonDone(li.dataset.lid);n++;if(done)d++;"
          "li.classList.toggle('is-done',done);li.querySelector('.li-sr').textContent=done?' (done)':''});"
          "if(d)any=true;var bi=wk.querySelector('.wk-bar i');bi.style.width=(n?Math.round(100*d/n):0)+'%';bi.classList.toggle('is-part',d>0&&d<n);"
          "wk.querySelector('.wk-done').textContent=d+' of '+n+' done'});M.classList.toggle('has-progress',any);"
          "[].forEach.call(document.querySelectorAll('.rt-pick a'),function(a){var l=a.dataset.lids.split(' '),d=l.filter(function(x){return T.lessonDone(x)}).length;"
          "a.querySelector('.rt-done').textContent=d?d+' of '+l.length+' done':''});"
          # the button of the route goes to the first lesson that is not done
          "var go=document.getElementById('rtGo');if(go&&any){var f=null;[].forEach.call(M.querySelectorAll('li[data-lid]'),function(li){"
          "if(!f&&!T.lessonDone(li.dataset.lid)&&li.querySelector('a[href]'))f=li});"
          "if(f){go.href=f.querySelector('a').getAttribute('href');go.textContent='Continue: lesson '+f.querySelector('.li-no').textContent}}}"
          "paint();T.on(paint);T.ready.then(paint)})();</script><script>" + roadmap.JS + "</script>")
PY_JS = ("<script>(function(){var L=" + json.dumps(PYD_LINKS) + ",o=document.getElementById('pyOut'),bs=[].slice.call(document.querySelectorAll('[data-pyd]'));"
         "function up(){var n=bs.filter(function(b){return b.checked}).map(function(b){return b.dataset.pyd});"
         "if(!n.length){o.innerHTML='Nothing ticked: start with block 1.';return}"
         "var t='Read first: '+n.map(function(l){return L[l]}).join(', ')+'.';"
         "if(n.length>=2)t+=' Then do '+L.pyd6+'.';"
         "t+=' To practise on one small project, do '+L.pyd7+'.';o.innerHTML=t}"
         "bs.forEach(function(b){b.addEventListener('change',up)})})();</script>")

# The glossary (/glossary/): every term from the `terms` of the lesson records, in A to Z order. A term that several
# lessons explain shows the meaning from the first of them in course order, and links to the others by number.
def _glossary():
    seen = {}
    for lid in [l for w in CORE + APPX for l in w["lessons"] if l in LIVE]:
        try:
            rec = json.loads((CONTENT / f"{lid}.json").read_text())
        except (OSError, ValueError):
            continue
        for t in rec.get("terms") or []:
            e = seen.setdefault(re.sub(r"\s+", " ", t["term"]).strip().lower(), {"term": t["term"].strip(), "plain": t["plain"].strip(), "lids": []})
            if lid not in e["lids"]:
                e["lids"].append(lid)
    key = lambda e: re.sub(r"[^a-z0-9]+", " ", e["term"].lower()).strip()
    return sorted(seen.values(), key=key), key

GL, _glkey = _glossary()

_gl_ids = set()
def gl_item(e):
    also = ""
    if len(e["lids"]) > 1:
        also = " Also in " + ("lesson " if len(e["lids"]) == 2 else "lessons ") + ", ".join(f'<a href="/lessons/{l}/">{NUM[l]}</a>' for l in e["lids"][1:]) + "."
    slug = base = re.sub(r"[^a-z0-9]+", "-", e["term"].lower()).strip("-") or "term"
    n = 1
    while slug in _gl_ids:   # two terms can differ only in marks ("C++" and "C")
        n += 1; slug = f"{base}-{n}"
    _gl_ids.add(slug)
    return (f'<div class="gl-i" id="t-{slug}" data-t="{esc(_glkey(e))}"><dt>{inline(e["term"])}</dt>'
            f'<dd>{inline(e["plain"])}<span class="gl-in">First in {lesson_link(e["lids"][0])}.{also}</span></dd></div>')

def _letter(e):
    c = (_glkey(e) or "#")[0].upper()
    return c if c.isalpha() else "0-9"

_gl_groups = {}
for _e in GL:
    _gl_groups.setdefault(_letter(_e), []).append(_e)
glossary = f"""<span class="ido-eyebrow">Glossary</span>
<h1>Every term in the course</h1>
<p class="lead">The lessons explain {len(GL)} terms. Each term has the meaning from the first lesson that uses it, and a link to that lesson.</p>
<p class="gl-find"><label for="glq">Find a term</label><input id="glq" type="search" autocomplete="off" spellcheck="false" placeholder="token, RAG, eval"></p>
<nav class="gl-az" aria-label="Jump to a letter">{"".join(f'<a href="#gl-{k.lower()}">{k}</a>' for k in _gl_groups)}</nav>
<p id="glNone" hidden>No term starts with these letters. The search button at the top right searches the lesson text.</p>
{chr(10).join(f'<section class="gl-s" id="gl-{k.lower()}" aria-labelledby="gl-h-{k.lower()}"><h2 id="gl-h-{k.lower()}">{k}</h2><dl class="gl">' + "".join(gl_item(e) for e in v) + "</dl></section>" for k, v in _gl_groups.items())}
"""
GL_JS = ("<script>(function(){var q=document.getElementById('glq'),it=[].slice.call(document.querySelectorAll('.gl-i')),"
         "se=[].slice.call(document.querySelectorAll('.gl-s')),no=document.getElementById('glNone'),az=document.querySelector('.gl-az');"
         "function run(){var v=q.value.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim(),n=0;it.forEach(function(e){var ok=!v||(' '+e.getAttribute('data-t')).indexOf(' '+v)>=0;e.hidden=!ok;if(ok)n++;});"
         "se.forEach(function(s){s.hidden=!s.querySelector('.gl-i:not([hidden])');});no.hidden=n>0;az.hidden=!!v;}"
         "q.addEventListener('input',run);run();})();</script>")

notfound = f"""<span class="ido-eyebrow">Page not found</span>
<h1>This page does not exist</h1>
<p class="lead">The address <code id="nfPath"></code> is not a page on this site. The page may have moved, or the link may have a typing error.</p>
<div class="cta">
  <a class="ido-btn ido-btn--pop" href="/">Open the course map</a>
  <a class="ido-btn ido-btn--ghost" href="/lessons/w00s/">Start with section 1</a>
</div>
<p>To find a lesson by its words, use the search button at the top right.</p>
<p>If a link on this site sent you here, <a id="nfReport" href="{D["report"]}">report the broken link</a>.</p>
"""
NF_JS = ("<script>(function(){var p=location.pathname,c=document.getElementById('nfPath');if(c)c.textContent=p;"
         "var r=document.getElementById('nfReport');if(r)r.href=r.href+'&title='+encodeURIComponent('Broken link: '+p)"
         "+'&lesson='+encodeURIComponent(location.href)+(document.referrer?encodeURIComponent(' (from '+document.referrer+')'):'');})();</script>")

# The result page of a project review (/review/). The rubric comes from labs/helper/review/rubric.py, so the two agree.
_rub = {n.targets[0].id: ast.literal_eval(n.value) for n in ast.parse((REPO / "labs/helper/review/rubric.py").read_text()).body
        if isinstance(n, ast.Assign) and isinstance(n.targets[0], ast.Name) and n.targets[0].id in ("SECTIONS", "BLOCKERS", "PASS_MARK")}
RUBRIC = {"pass": _rub["PASS_MARK"], "blockers": _rub["BLOCKERS"],
          "sections": [{"name": k, "points": p, "items": [{"id": i, "points": n, "text": t} for i, n, t in rows]} for k, (p, rows) in _rub["SECTIONS"].items()]}
def rub_sec(k, s):
    items = "".join(f'<li class="rv-row" data-item="{i["id"]}" data-points="{i["points"]}"><span class="rv-mark">{i["points"]}</span><span class="rv-what">{esc(i["text"][0].upper() + i["text"][1:])}.</span></li>' for i in s["items"])
    return f'<div class="rv-sec"><h3>{esc(s["name"])}</h3><span id="rvS{k}">{s["points"]} points</span></div><ul class="rv-list">{items}</ul>'
FILES_IC = ('<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
            '<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/></svg>')
def cmd(c): return codebox.runs(c)
review = f"""<span class="ido-eyebrow">Capstone</span>
<h1>The result of your project review</h1>
<p class="lead">Open the two files of your review. This page shows the steps that passed, your points and one next action.</p>
<p>The page reads the files in this browser. It sends nothing and keeps nothing.</p>
<ol class="rv-steps">
<li>Copy <code>helper/review/examples/strong.json</code> to <code>submission.json</code>. Set each item to what your project has. In <code>evidence</code>, put the paths of your own result files. Then commit the file.</li>
<li>Run the review on a clean copy of your project.{cmd("REVIEW_CLEAN=1 bash helper/review/review.sh review-out submission.json")}</li>
<li>Save the points as a file.{cmd("uv run python helper/review/rubric.py submission.json --json > review-out/score.json")}</li>
<li>Open <code>REVIEW_REPORT.md</code> and <code>score.json</code> from the folder <code>review-out</code>.</li>
</ol>
<div class="rv-go"><button class="ido-btn ido-btn--pop" type="button" id="rvOpen">{FILES_IC}Open the two files</button><input type="file" id="rvFile" multiple accept=".md,.json,text/markdown,application/json" aria-label="The report and the score" hidden><span id="rvSay" role="status"></span></div>
<section id="rvOut" aria-labelledby="rvVerdict" hidden>
<h2 id="rvVerdict" tabindex="-1"></h2>
<p class="rv-next" id="rvNext"></p>
<div id="rvBlockBox"><h2>Blockers</h2><p>One blocker fails the project at any score.</p><ul class="rv-list" id="rvBlock"></ul></div>
<div id="rvStepsBox"><h2>The steps of the review</h2><p id="rvStepsSum"></p><ul class="rv-list" id="rvSteps"></ul></div>
</section>
<h2 id="rubric">The rubric: {sum(s["points"] for s in RUBRIC["sections"])} points</h2>
<p>A pass needs {RUBRIC["pass"]} points and no blocker. The number before an item shows its points. This result is your own check. It is not a certificate.</p>
{"".join(rub_sec(k, s) for k, s in enumerate(RUBRIC["sections"]))}
<h2>The four blockers</h2>
<ul>{"".join(f"<li>{esc(t[0].upper() + t[1:])}.</li>" for t in RUBRIC["blockers"].values())}</ul>
<p>{lesson_link("w13d7")} has the full guide.</p>
"""
RV_JS = "<script>window.AFZ_RUBRIC = " + json.dumps(RUBRIC, ensure_ascii=False).replace("</", "<\\/") + ";</script><script>" + (SITE / "review.js").read_text() + "</script>"

# The optional LM Studio page (/lmstudio/): a second local runtime. Ollama stays the default of every lesson and lab.
# The model ids and the version come from labs/facts.json; the speed numbers from "lmstudio" in sitepages.json.
FACTS = {f["id"]: f["value"] for f in json.loads((REPO / "labs/facts.json").read_text())["facts"]}
LMS = D["lmstudio"]["speed"]
def lms_row(name, label):
    v = LMS[name]
    return (f'<tr><td>{label}</td><td>{esc(LMS["engine"][name])}</td><td>{v["ttft_ms"]} ms <small>({v["ttft_ms_range"][0]} to {v["ttft_ms_range"][1]})</small></td>'
            f'<td>{v["tok_s"]} <small>({v["tok_s_range"][0]} to {v["tok_s_range"][1]})</small></td></tr>')
lmstudio = f"""<span class="ido-eyebrow">Optional</span>
<h1>Run the labs on LM Studio</h1>
<p class="lead">Ollama is the local runtime of the course. LM Studio is a second local runtime. You do not need it. Use it if you have it already, or if you want to compare two runtimes.</p>
<p>The labs do not change. One setting selects the runtime: <code>LLM_PROVIDER=lmstudio</code>. The helper <code>llm.py</code> keeps the address of each runtime in one place. LM Studio needs no key and no account.</p>
<h2>Start LM Studio</h2>
<ol class="rv-steps">
<li>Download LM Studio for macOS from <a href="https://lmstudio.ai/download">lmstudio.ai</a>. Move the app to Applications and open it one time. The first start adds the <code>lms</code> command to your shell. Open a new terminal tab after that.</li>
<li>Get the course model. LM Studio gives the same model as a GGUF file of 3.38 GB.{cmd("lms get " + FACTS["model.lmstudio"] + " --gguf")}The embedding model <code>{esc(FACTS["model.lmstudio.embed"])}</code> comes with the app.</li>
<li>Start the server on port 1234 and load the model.{cmd("lms server start --port 1234")}{cmd("lms load " + FACTS["model.lmstudio"])}</li>
<li>Run a lab from the folder <code>labs</code>.{cmd("LLM_PROVIDER=lmstudio uv run python w03/stream_openai.py")}</li>
<li>When you finish, stop the server.{cmd("lms unload --all")}{cmd("lms server stop")}</li>
</ol>
<h2>What we measured</h2>
<p>We measured LM Studio {esc(FACTS["version.lmstudio"])} on the test Mac (32 GB) with the model <code>{esc(FACTS["model.lmstudio"])}</code>.</p>
<ul>
<li>It answers three API shapes: Chat Completions (<code>/v1/chat/completions</code>), the Responses API (<code>/v1/responses</code>) and the Messages API (<code>/v1/messages</code>). So the OpenAI SDK and the Claude SDK both work with it.</li>
<li>The model thinks before it answers by default in Chat Completions and in the Responses API. <code>reasoning_effort="none"</code> turns that off in Chat Completions, as on Ollama. In the Responses API, use <code>reasoning={{"effort": "none"}}</code>. In the Messages API, the model did not think, and <code>thinking={{"type": "disabled"}}</code> also works. The field <code>think: false</code> has no effect.</li>
<li>A Chat Completions stream sends the token counts in a last chunk only when you ask for it with <code>stream_options={{"include_usage": true}}</code>. That chunk has no choices.</li>
<li>Embeddings work at <code>/v1/embeddings</code> with <code>{esc(FACTS["model.lmstudio.embed"])}</code>: 768 numbers for each text.</li>
<li>Tool calls and <code>response_format</code> with a JSON schema work. The plain <code>{{"type": "json_object"}}</code> gets an error.</li>
</ul>
<h2>Speed against Ollama</h2>
<p>One prompt that gets an answer of about {LMS["ollama"]["tokens"]} tokens, thinking off, temperature 0. One warm-up, then the median of 3 runs. The range is in brackets.</p>
<div class="lm-tbl"><table>
<thead><tr><th>Runtime</th><th>Engine</th><th>Time to first token</th><th>Tokens per second</th></tr></thead>
<tbody>{lms_row("ollama", "Ollama")}{lms_row("lmstudio", "LM Studio")}</tbody>
</table></div>
<p>The two runtimes use different engines and different files of the model, so this is not a test of the engines alone. LM Studio gave the first token sooner. Ollama wrote the rest a little faster. Your Mac can give other numbers.</p>
<h2>Know these differences</h2>
<ul>
<li>With one model loaded, LM Studio answers each model name with that model. A request for <code>qwen3.5:9b</code> got an answer from the 4B model, with no error. A lab that asks for the larger model runs on the small one. Look at the <code>model</code> field of the reply.</li>
<li>Some labs stay on Ollama: the labs that call the Ollama endpoints under <code>/api/</code>, the check <code>doctor.py</code>, and the LangChain and LlamaIndex labs. Each of these files says so in a comment. The labs of the first lessons also stay on Ollama: they come before {lesson_link("w03d1")}, the lesson that makes <code>llm.py</code>. A call that names <code>provider="ollama"</code> also goes to Ollama. Keep Ollama running for them.</li>
<li>The lesson text uses Ollama commands such as <code>ollama pull</code>. With LM Studio, use <code>lms get</code> and <code>lms load</code> in their place.</li>
</ul>
<p>{lesson_link("w11d2")} compares Ollama, MLX and LM Studio.</p>
"""

def route_file(r):   # the file of a route page: /route/ for the short course, /route/ID/ for the others
    body, desc = route_page(r)
    return OUT / r.path.strip("/") / "index.html", shell(r.label, body, desc, PY_JS + MAP_JS)

for path, page in (*map(route_file, ROUTES),
                   (OUT / "glossary/index.html", shell("Glossary", glossary, f"{len(GL)} terms from the lessons, each with its meaning and the lesson that explains it.", GL_JS)),
                   (OUT / "review/index.html", shell("Project review", review, "Open the report and the score of your capstone review, and see the steps, the points and the next action.", RV_JS)),
                   (OUT / "lmstudio/index.html", shell("Run the labs on LM Studio", lmstudio, "An optional second local runtime: start the LM Studio server, get the model and run the labs with LLM_PROVIDER=lmstudio.")),
                   (OUT / "404.html", shell("Page not found", notfound, "This page does not exist.", NF_JS))):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(page)
    print("sitepages:", path, len(page) // 1024, "KB")
