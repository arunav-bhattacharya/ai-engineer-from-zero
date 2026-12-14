#!/usr/bin/env python3
"""Build the site pages that are not lessons: web/about/index.html (/about/), web/corrections/index.html (/corrections/),
web/route/index.html (/route/, the short route for experienced backend engineers, task 5.10),
web/glossary/index.html (/glossary/, every term of the lesson records in A to Z order)
and web/404.html (the worker answers every missing address with it and the status 404; wrangler.jsonc not_found_handling).
The words and links come from redo/site/sitepages.json. The pages use the same Origin shell as the landing page: top bar,
Style menu, search. usage: python3 redo/pipeline/sitepages.py"""
import ast, html, json, os, pathlib, re

REPO = pathlib.Path(__file__).resolve().parents[2]
WEB, SITE = pathlib.Path(os.environ.get("AFZ_WEB", REPO / "web")), REPO / "redo/site"
OUT = pathlib.Path(os.environ.get("AFZ_OUT", WEB))   # a test build can write elsewhere and still read the live lessons from WEB
D = json.load(open(SITE / "sitepages.json"))
CONTENT = pathlib.Path(os.environ.get("AFZ_CONTENT", REPO / "redo/content"))   # lesson goals for the short route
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
LIVE = {p.parent.name for p in (WEB / "redo").glob("*/index.html")}

def lesson_link(lid):
    t = f"Lesson {NUM[lid]}: {CF['lessons'][lid]['title']}"
    return f'<a href="/lessons/{lid}/">{esc(t)}</a>' if lid in LIVE else esc(t)

# The landing page's top bar pieces, read from landing.py so that the two stay the same.
_src = (REPO / "redo/pipeline/landing.py").read_text()
_names = {"SEARCH_BTN", "ORIGIN_MARK"}
PIECES = {n.targets[0].id: ast.literal_eval("(" + ast.get_source_segment(_src, n.value) + ")") for n in ast.parse(_src).body
          if isinstance(n, ast.Assign) and isinstance(n.targets[0], ast.Name) and n.targets[0].id in _names}
ORIGIN_HEAD = ("try{if(!localStorage.getItem('origin-style-2')&&localStorage.getItem('afz-theme')==='dark')"
               "localStorage.setItem('origin-style-2',JSON.stringify({theme:'dark'}))}catch(e){}\n" + (SITE / "origin-style.js").read_text())
STYLEPOP = (SITE / "stylepop.html").read_text().rstrip("\n").replace("{{STYLE_AV}}\n", "").replace("{{STYLE_AV}}", "")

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
.fix { list-style: none; padding: 0; margin: 18px 0 0; display: grid; gap: 12px; }
.fix li { margin: 0; padding: 14px 16px; }
.fix b { display: block; font-size: calc(15px * var(--tz, 1)); color: var(--ink); margin-bottom: 4px; line-height: 1.5; }
.fix b a { color: inherit; }
.fix p { margin: 0; font-size: calc(17px * var(--tz, 1)); }
.rt-block { padding: 18px 20px; margin: 22px 0; }
.rt-block h2 { margin-top: 4px; }
.rt-block h3 { font-size: 13px; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); margin: 16px 0 6px; }
.rt-l, .rt-sum { margin: 0; }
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
.sp-foot { border-top: 1px solid var(--line); padding: 22px; text-align: center; font-size: 12.5px; color: var(--muted); }
.sp-foot a { color: var(--ink-2); }
"""

def footer():
    return (f'<footer class="sp-foot"><a href="/">AI Engineer, <span class="afz-zero">from zero</span></a> · <a href="/about/">About</a> · '
            f'<a href="/corrections/">Corrections</a> · <a href="/route/">Short route</a> · <a href="/glossary/">Glossary</a> · <a href="{D["ask"]}">Ask a question</a> · Facts checked: {esc(D["facts_checked"])}</footer>')

def shell(title, body, desc, extra_js=""):
    return f"""<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<script>{ORIGIN_HEAD}</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)} · AI Engineer, from zero</title>
<meta name="description" content="{esc(desc)}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%22-12 -12 24 24%22%3E%3Cpath d=%22M0 0V-10M0 0 8.7 5M0 0-8.7 5%22 stroke=%22%2317233F%22 stroke-width=%222%22 stroke-linecap=%22round%22/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=JetBrains+Mono:ital,wght@0,400..800;1,400&display=swap">
<style>{(SITE / "ds.css").read_text()}
{(SITE / "style.css").read_text()}
{(SITE / "origin.css").read_text()}
{(SITE / "origin-site.css").read_text()}
{CSS}</style>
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

about = f"""<span class="ido-eyebrow">About</span>
<h1>About this course</h1>
<p class="lead">AI Engineer, from zero is a free course for backend engineers. It teaches the AI part of the job: how models work, how to call them from code, how to give them your data, how to test them and how to ship them.</p>
<p>You do not need an account. Every lesson, tour, audio track and video is open to all.</p>

<h2>How a lesson is made</h2>
<ul>
<li>Every lesson has the same five parts. The landing page shows them under <a href="/#how">How a lesson works</a>.</li>
<li>The voice in the tours, the Listen tracks and the videos is a synthetic voice.</li>
<li>The code for the labs is in a <a href="{D["repo"]}">public repository</a>.</li>
</ul>

<h2>Your progress stays in your browser</h2>
<p>The site does not keep any data about you. When you mark a lesson as done, watch a video, listen to a track, highlight text or change the style, this browser keeps the record in its local storage. No server gets it.</p>
<ul>
<li>Your progress shows only in the browser where you made it. Another browser or device starts from zero.</li>
<li>If you clear the site data in your browser, your progress and highlights are deleted.</li>
<li>The pages load their fonts from Google Fonts, so your browser asks Google for the font files.</li>
</ul>

<h2>Questions and problems</h2>
<ul>
<li><a href="{D["ask"]}">Ask a question</a> in the course discussions, so other learners can find the answer too.</li>
<li><a href="{D["report"]}">Report a problem</a>: a step that does not work, a wrong fact or a broken link. The end of each lesson has a link that fills in the lesson for you.</li>
<li>Do not paste API keys, passwords or personal data in a question or a report.</li>
</ul>

<h2>Corrections</h2>
<p>When a lesson had a wrong fact or an old example, the fix is listed in the <a href="/corrections/">corrections log</a>. Each lesson shows at its end the month when its facts were last checked. Facts about products and prices change, so check the provider's own page before you depend on a number.</p>

<h2>Licence</h2>
<p>The code in the <a href="{D["repo"]}">course labs</a> and in the lessons uses the MIT licence.</p>
<p>The lesson text uses <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>: you can share and adapt it for non-commercial use, if you name this course, link to it, and share your version under the same licence.</p>
<p>The audio, the videos and the diagrams are not open for reuse: all rights are reserved.</p>
"""

def fix_item(e):
    return (f'<li class="ido-card"><b>{" · ".join(lesson_link(l) for l in e["lids"])}</b><p>{esc(e["what"])}</p></li>')

corrections = f"""<span class="ido-eyebrow">Corrections</span>
<h1>Corrections log</h1>
<p class="lead">This page lists the lessons that had a wrong fact, an old example or code that did not match the lab, and what changed. The newest fixes are at the top.</p>
<p>If you find a problem, <a href="{D["report"]}">report it</a>. Small fixes of wording and layout are not listed.</p>
<ul class="fix">
{chr(10).join(fix_item(e) for e in D["corrections"])}
</ul>
"""


def inline(t):
    """Escape, then `code` and lesson ids (w01d1, pyd3) become <code> and lesson links."""
    t = re.sub(r"`([^`]+)`", lambda m: f"<code>{m.group(1)}</code>", esc(t))
    return re.sub(r"\b(w\d{2}(?:d\d{1,2}|s)?|pyd\d)\b(?![^<]*</code>)", lambda m: lesson_link(m.group(1)) if m.group(1) in NUM else m.group(1), t)

def goal(lid):
    try:
        return json.loads((CONTENT / f"{lid}.json").read_text())["goal"]
    except (OSError, KeyError, ValueError):
        return ""

R = D["route"]
_route_lids = [l for b in R["blocks"] for l in b["lids"]]
_route_min = sum(CF["lessons"][l].get("minutes") or 0 for l in _route_lids)

def block(i, b):
    lessons = "".join(f"<li>{lesson_link(l)}</li>" for l in b["lids"])
    extra = ("<h3>Read these summaries first</h3><ul class=\"rt-sum\">" + "".join(
        f"<li>{lesson_link(l)}<span>{esc(goal(l))}</span></li>" for l in b["extra"]) + "</ul>") if b["extra"] else ""
    return (f'<section class="rt-block ido-card" id="block-{i + 1}"><span class="ido-eyebrow">Block {i + 1} of {len(R["blocks"])}</span>'
            f'<h2>{esc(b["name"])}</h2><h3>Lessons</h3><ol class="rt-l">{lessons}</ol>{extra}'
            f'<h3>Start state</h3><p>{inline(b["start"])}</p></section>')

def pyq(q):
    return (f'<li class="rt-py"><label><input type="checkbox" data-pyd="{q["lid"]}"> I need help with {esc(q["q"])}</label>'
            f'<pre><code>{esc(q["code"])}</code></pre></li>')

PYD_LINKS = {l: lesson_link(l) for l in ("pyd1", "pyd2", "pyd3", "pyd4", "pyd5", "pyd6", "pyd7")}
route = f"""<span class="ido-eyebrow">Short route</span>
<h1>The short route for backend engineers</h1>
<p class="lead">You already build and run backend services. This route takes {len(_route_lids)} of the core lessons in six blocks: foundations, the API, retrieval, evaluation, an agent and operations. Each block starts on its own, from the start state that it names.</p>
<p>Each block lists the lessons that it skips and gives their goal in one line. Read those lines first. If one is new to you, open that lesson too. The full course map stays on the <a href="/">home page</a>, and your progress counts the same on both.</p>
<p>The {len(_route_lids)} lessons list {_route_min:,} minutes of reading in all (about {round(_route_min / 60)} hours), before setup and labs. That is the sum of the listed times. Nobody has timed the whole route yet.</p>

<h2>Setup in four checkpoints</h2>
<p>The setup lesson, {lesson_link("w00s")}, installs everything at once. You can stop at a checkpoint and come back later. Each block below names the checkpoint that it needs.</p>
<ol class="rt-cps">{"".join(f'<li>{esc(c["name"])}: {esc(c["covers"])}.<span>Check: {inline(c["check"])}</span></li>' for c in R["checkpoints"])}</ol>

<h2>First: a Python check</h2>
<p>The labs use Python. Tick each snippet that you cannot read without help. The check stays on this page and saves nothing.</p>
<ol class="rt-pys">{"".join(pyq(q) for q in R["python"])}</ol>
<p class="rt-out" id="pyOut" aria-live="polite">Nothing ticked: start with block 1.</p>

{"".join(block(i, b) for i, b in enumerate(R["blocks"]))}
"""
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
<h1>Every term in plain words</h1>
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

for path, page in ((OUT / "about/index.html", shell("About", about, "What the course is, how your progress stays in your browser, and where to ask a question or report a problem.")),
                   (OUT / "corrections/index.html", shell("Corrections", corrections, "The lessons that had a wrong fact or an old example, and what changed.")),
                   (OUT / "route/index.html", shell("Short route", route, f"{len(_route_lids)} core lessons in six blocks for experienced backend engineers, with a Python check.", PY_JS)),
                   (OUT / "glossary/index.html", shell("Glossary", glossary, f"{len(GL)} terms from the lessons, each in plain words, with the lesson that explains it.", GL_JS)),
                   (OUT / "404.html", shell("Page not found", notfound, "This page does not exist.", NF_JS))):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(page)
    print("sitepages:", path, len(page) // 1024, "KB")
