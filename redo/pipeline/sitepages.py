#!/usr/bin/env python3
"""Build the site pages that are not lessons: web/about/index.html (/about/), web/corrections/index.html (/corrections/)
and web/404.html (the worker answers every missing address with it and the status 404; wrangler.jsonc not_found_handling).
The words and links come from redo/site/sitepages.json. The pages use the same Origin shell as the landing page: top bar,
Style menu, search. usage: python3 redo/pipeline/sitepages.py"""
import ast, html, json, pathlib

REPO = pathlib.Path(__file__).resolve().parents[2]
WEB, SITE = REPO / "web", REPO / "redo/site"
D = json.load(open(SITE / "sitepages.json"))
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
       | {lid: f"A{i + 1}" for i, lid in enumerate(l for w in APPX for l in w["lessons"])})
LIVE = {p.parent.name for p in (WEB / "redo").glob("*/index.html")}

def lesson_link(lid):
    t = f"Lesson {NUM[lid]}: {CF['lessons'][lid]['title']}"
    return f'<a href="/redo/{lid}/">{esc(t)}</a>' if lid in LIVE else esc(t)

# The landing page's top bar pieces, read from landing.py so that the two stay the same.
_src = (REPO / "redo/pipeline/landing.py").read_text()
_names = {"SEARCH_BTN", "ORIGIN_MARK"}
PIECES = {n.targets[0].id: ast.literal_eval("(" + ast.get_source_segment(_src, n.value) + ")") for n in ast.parse(_src).body
          if isinstance(n, ast.Assign) and isinstance(n.targets[0], ast.Name) and n.targets[0].id in _names}
ORIGIN_HEAD = ("try{if(!localStorage.getItem('origin-style-2')&&localStorage.getItem('afz-theme')==='dark')"
               "localStorage.setItem('origin-style-2',JSON.stringify({theme:'dark'}))}catch(e){}\n" + (SITE / "origin-style.js").read_text())
STYLEPOP = (SITE / "stylepop.html").read_text().rstrip("\n").replace("{{STYLE_AV}}\n", "").replace("{{STYLE_AV}}", "")

CSS = """
.sp { max-width: 44rem; margin: 0 auto; padding: 40px 22px 64px; }
.sp h1 { font-size: 34px; line-height: 1.2; margin: 6px 0 14px; letter-spacing: -.3px; }
.sp h2 { font-size: 21px; margin: 34px 0 8px; }
.sp p, .sp li { font-size: calc(16px * var(--tz, 1)); line-height: 1.65; color: var(--ink-2); }
.sp ul { padding-left: 1.2em; }
.sp li + li { margin-top: 6px; }
.sp a { color: var(--link, var(--ink)); }
.sp .lead { font-size: calc(18px * var(--tz, 1)); color: var(--ink); }
.sp .cta { display: flex; flex-wrap: wrap; gap: 10px; margin: 22px 0 6px; }
.fix { list-style: none; padding: 0; margin: 18px 0 0; display: grid; gap: 12px; }
.fix li { margin: 0; padding: 14px 16px; }
.fix b { display: block; font-size: calc(14px * var(--tz, 1)); color: var(--ink); margin-bottom: 4px; line-height: 1.5; }
.fix b a { color: inherit; }
.fix p { margin: 0; font-size: calc(15px * var(--tz, 1)); }
.sp-foot { border-top: 1px solid var(--line); padding: 22px; text-align: center; font-size: 12.5px; color: var(--muted); }
.sp-foot a { color: var(--ink-2); }
"""

def footer():
    return (f'<footer class="sp-foot"><a href="/">AI Engineer, <span class="afz-zero">from zero</span></a> · <a href="/about/">About</a> · '
            f'<a href="/corrections/">Corrections</a> · <a href="{D["ask"]}">Ask a question</a> · Facts checked: {esc(D["facts_checked"])}</footer>')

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
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Mali:wght@400;500;600;700&family=JetBrains+Mono:ital,wght@0,400..800;1,400&display=swap">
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
<p>The code in the <a href="{D["repo"]}">course labs</a> uses the MIT licence. The lesson text, the audio and the videos are not open for reuse: all rights are reserved.</p>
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

notfound = f"""<span class="ido-eyebrow">Page not found</span>
<h1>This page does not exist</h1>
<p class="lead">The address <code id="nfPath"></code> is not a page on this site. The page may have moved, or the link may have a typing error.</p>
<div class="cta">
  <a class="ido-btn ido-btn--pop" href="/">Open the course map</a>
  <a class="ido-btn ido-btn--ghost" href="/redo/w00s/">Start with section 1</a>
</div>
<p>To find a lesson by its words, use the search button at the top right.</p>
<p>If a link on this site sent you here, <a id="nfReport" href="{D["report"]}">report the broken link</a>.</p>
"""
NF_JS = ("<script>(function(){var p=location.pathname,c=document.getElementById('nfPath');if(c)c.textContent=p;"
         "var r=document.getElementById('nfReport');if(r)r.href=r.href+'&title='+encodeURIComponent('Broken link: '+p)"
         "+'&lesson='+encodeURIComponent(location.href)+(document.referrer?encodeURIComponent(' (from '+document.referrer+')'):'');})();</script>")

for path, page in ((WEB / "about/index.html", shell("About", about, "What the course is, how your progress stays in your browser, and where to ask a question or report a problem.")),
                   (WEB / "corrections/index.html", shell("Corrections", corrections, "The lessons that had a wrong fact or an old example, and what changed.")),
                   (WEB / "404.html", shell("Page not found", notfound, "This page does not exist.", NF_JS))):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(page)
    print("sitepages:", path, len(page) // 1024, "KB")
