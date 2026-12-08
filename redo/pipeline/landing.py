"""Build the landing page: web/home/index.html, served at / by the worker (the old course app moves to /app).

It reads the course plan (web/data/course-full.json: weeks, lesson titles and minutes) and the lessons that have a
page in web/redo, so the course map shows which lessons are in the new format. Public page: titles only, never
lesson content. Same look as the lesson pages: ds.css tokens, Comfortaa, ink outlines, the object library.
Old links such as /#w03d2 go on to /app#w03d2. Run it after live_index.py (golive.sh does).
usage: python3 redo/pipeline/landing.py
"""
import html, json, pathlib

REPO = pathlib.Path(__file__).resolve().parents[2]
WEB, SITE = REPO / "web", REPO / "redo/site"
C = json.loads((WEB / "data/course-full.json").read_text())
LIVE = {p.name for p in (WEB / "redo").iterdir() if (p / "index.html").exists()}
FREE = {"w00", "w00s"} | {k for k in C["lessons"] if k.startswith("pyd")}

# stages of the course: a colour each (diagram material colours, the same in both themes, with ink text)
STAGES = [
    ("Start", "#e2f2d7", (0, 1)), ("How models work", "#cde0f5", (2, 3, 4)), ("Retrieval", "#e6dbf4", (5, 6)),
    ("Evals and agents", "#fcd4ad", (7, 8, 9)), ("Ship it", "#fee7b8", (10, 11)), ("Capstone and career", "#dff0de", (12, 13, 14)),
    ("Appendix", "#f6e6c9", (15,)),
]
STAGE_OF = {w: (name, col) for name, col, ws in STAGES for w in ws}
e = html.escape


def href(lid):
    return f"/redo/{lid}/" if lid in LIVE else f"/app#{lid}"


def week_rows():
    rows = []
    for w in C["weeks"]:
        n, lids = w["week"], w["lessons"]
        stage, col = STAGE_OF[n]
        new = sum(1 for l in lids if l in LIVE)
        label = "Appendix" if n == 15 else f"Week {n}"
        items = []
        for lid in lids:
            L = C["lessons"].get(lid, {})
            tags = ('<span class="li-new" title="New format">new</span>' if lid in LIVE else "") + \
                   ('<span class="li-free">free</span>' if lid in FREE else "")
            mins = f'<span class="li-min">{L.get("minutes")} min</span>' if L.get("minutes") else ""
            items.append(f'<li><a href="{href(lid)}"><code class="li-id">{lid}</code><span class="li-t">{e(L.get("title", lid))}</span>{tags}{mins}</a></li>')
        pct = round(100 * new / len(lids)) if lids else 0
        what = "drills" if n == 15 else "lessons"
        rows.append(f'''<details class="wk" style="--stg:{col}">
  <summary><span class="wk-stage">{e(stage)}</span><span class="wk-no">{label}</span><span class="wk-t">{e(w["title"])}</span>
    <span class="wk-n">{len(lids)} {what}</span><span class="wk-bar" title="{new} of {len(lids)} in the new format"><i style="width:{pct}%"></i></span><span class="wk-new">{new} of {len(lids)} new</span>
    <svg class="wk-chev" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>
  <ol class="wk-list">{"".join(items)}</ol>
</details>''')
    return "\n".join(rows)


order = C["order"]
n_parts = len([w for w in C["weeks"] if w["week"] <= 14])
n_lessons = len(order)
n_new = len([l for l in order if l in LIVE])
hours = round(sum(C["lessons"][l].get("minutes") or 0 for l in order) / 60)

HERO_JS = r"""
(function () {
  var D = IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  // your code in the middle: the user on its -V line, the model on its V line, your data on its U line
  var O = { app: G.app(0, 0), user: G.person(-112, 56), llm: G.model(112, -56), vdb: G.vdb(112, 56) };
  var NAMES = { app: 'Your code', user: 'A user', llm: 'LLM', vdb: 'Your data' };
  var el = document.getElementById('hero'), stops = [], k = 0;
  var PLAN = [['ua', 'q', 'req', false, 'user'], ['av', 'f', 'req', false, 'vdb'], ['av', 'c', 'back', true, 'vdb'], ['al', 'p', 'msg', false, 'llm'], ['al', 'r', 'back', true, 'llm'], ['ua', 'a', 'back', true, 'user']];
  function draw(i) {
    var hot = PLAN[i], L = {
      ua: D.Connect(O.user, O.app, { id: 'ua', heads: 'both', variant: hot[0] === 'ua' ? 'solid' : 'dashed' }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: hot[0] === 'al' ? 'solid' : 'dashed' }),
      av: D.Connect(O.app, O.vdb, { id: 'av', heads: 'both', variant: hot[0] === 'av' ? 'solid' : 'dashed' })
    };
    var ents = D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hot[4] === 'vdb', hit: i === 2 ? ['#f3b47f'] : null }) +
      D.Model({ x: O.llm.x, y: O.llm.y, highlight: hot[4] === 'llm' }) + D.App({ x: O.app.x, y: O.app.y, highlight: true }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'right', highlight: hot[4] === 'user' });
    var over = Object.keys(NAMES).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: NAMES[k], tone: k === 'app' ? 'mint' : 'plain' }); }).join('');
    stops.forEach(function (s) { s(); }); stops = [];
    D.Stage(el, { viewBox: [-214, -122, 428, 268], links: Object.keys(L).map(function (k) { return L[k].svg; }).join(''), ents: ents, over: over, packets: K({ id: hot[1], kind: hot[2] }) });
    stops.push(D.animate(el, hot[0], hot[1], { duration: 1250, back: hot[3] }));
  }
  function next() { draw(k); k = (k + 1) % PLAN.length; }
  window.heroStart = function () { next(); if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(next, 1900); };
})();
"""

TILES_JS = r"""
(function () {
  var D = IsoDiagram;
  var steps = [{ title: 'Read', text: 'Short parts, each with a Try it box', mat: 'paper' },
    { title: 'Tour', text: 'The diagram plays step by step', mat: 'blue' },
    { title: 'Listen', text: 'The whole lesson as audio', mat: 'purple' },
    { title: 'Watch', text: 'One video in two styles', mat: 'yellow' },
    { title: 'Practice', text: 'A task, three checks and a recap', mat: 'green' }];
  window.tilesDraw = function () {
    D.Stage(document.getElementById('tilesWide'), { viewBox: [-440, -64, 880, 150], grid: false, ents: D.Tiles({ x: 0, y: -50, w: 140, h: 104, gap: 34, steps: steps }) });
    D.Stage(document.getElementById('tilesTall'), { viewBox: [-170, -14, 340, 430], grid: false, ents: D.Tiles({ x: 0, y: 0, w: 132, h: 100, gap: 30, gapY: 40, cols: 2, steps: steps }) });
  };
})();
"""

CSS = r"""
html, body { margin: 0; background: var(--paper); color: var(--ink); }
* { box-sizing: border-box; }
body { font-family: Comfortaa, system-ui, sans-serif; line-height: 1.6; }
a { color: inherit; }
code { font-family: "JetBrains Mono", ui-monospace, monospace; font-variant-ligatures: none; }
.top { position: sticky; top: 0; z-index: 30; display: flex; align-items: center; justify-content: space-between; gap: 12px; height: 54px; padding: 0 18px; background: var(--paper); box-shadow: 0 1px 0 var(--line), 0 8px 18px -16px #503c2373; }
.brand { display: flex; align-items: center; gap: 10px; font-size: 15px; font-weight: 600; text-decoration: none; white-space: nowrap; }
.nav .ido-btn { white-space: nowrap; }
.brand mark { background: var(--green); padding: 0 3px; color: var(--ink); }
.nav { display: flex; align-items: center; gap: 18px; font-size: 13px; }
.nav a { text-decoration: none; color: var(--ink-2); }
.nav a:hover { text-decoration: underline; text-underline-offset: 4px; }
.nav .ido-btn { height: 32px; font-size: 12.5px; }
.switch { position: relative; width: 44px; height: 25px; border-radius: 13px; border: 1.2px solid var(--ink-2); background: var(--next-tile); box-shadow: var(--shadow-ghost); cursor: pointer; padding: 0; flex: none; }
.switch::after { content: ""; position: absolute; top: 3px; left: 3px; width: 17px; height: 17px; border-radius: 50%; background: var(--ink); transition: transform .25s; }
[data-theme="dark"] .switch::after { transform: translateX(19px); }
.switch:focus-visible, .ido-btn:focus-visible, summary:focus-visible, .nav a:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
main { max-width: 1120px; margin: 0 auto; padding: 0 22px 64px; }
.hero { display: grid; grid-template-columns: 1.05fr 1fr; gap: 34px; align-items: center; padding: 52px 0 30px; }
.hero h1 { font-size: clamp(34px, 5vw, 52px); line-height: 1.08; margin: 10px 0 16px; font-weight: 700; letter-spacing: -.5px; }
.hero h1 mark { background: var(--green); color: var(--ink); padding: 0 6px; border-radius: 4px; }
.lead { font-size: 16px; color: var(--ink-2); max-width: 34em; margin: 0 0 22px; }
.cta { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 14px; }
.cta .ido-btn { height: 42px; font-size: 14px; text-decoration: none; justify-content: center; }
.fine { font-size: 12.5px; color: var(--muted); margin: 0; }
.fine a { color: var(--ink-2); }
.stagecard { padding: 14px 14px 8px; }
.stagecard svg { width: 100%; height: auto; display: block; overflow: visible; }
.stagecard p { margin: 4px 6px 6px; font-size: 12.5px; color: var(--muted); text-align: center; }
.stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin: 8px 0 48px; }
.stat { padding: 14px 16px; }
.stat b { display: block; font-size: 26px; line-height: 1.2; }
.stat span { font-size: 12.5px; color: var(--muted); }
section { scroll-margin-top: 70px; }
h2 { font-size: 26px; margin: 0 0 6px; letter-spacing: -.2px; }
.sub { color: var(--ink-2); margin: 0 0 18px; font-size: 14.5px; max-width: 46em; }
.tiles { padding: 12px 10px; margin-bottom: 52px; }
.tiles svg { width: 100%; height: auto; display: block; overflow: visible; }
#tilesTall { display: none; max-width: 360px; margin: 0 auto; }
.legend { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 16px; }
.chip { display: inline-flex; align-items: center; height: 24px; padding: 0 10px; border: 1.2px solid #34302b; border-radius: 12px; font-size: 11.5px; font-weight: 600; color: #1d1b18; background: var(--stg); box-shadow: 0 1.5px 0 #34302b; }
.map { display: grid; gap: 10px; }
.wk { background: var(--card); border: 1px solid var(--line); border-left: 7px solid var(--stg); border-radius: 12px; box-shadow: var(--shadow-card); }
.wk summary { list-style: none; display: grid; grid-template-columns: 150px 92px 1fr auto 110px 92px 18px; align-items: center; gap: 12px; padding: 12px 16px; cursor: pointer; }
.wk summary::-webkit-details-marker { display: none; }
.wk-stage { justify-self: start; font-size: 11px; font-weight: 700; color: #1d1b18; background: var(--stg); border: 1.2px solid #34302b; border-radius: 10px; padding: 1px 9px; white-space: nowrap; }
.wk-no { font-size: 12px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: .05em; }
.wk-t { font-weight: 700; font-size: 15px; }
.wk-n, .wk-new { font-size: 12.5px; color: var(--muted); white-space: nowrap; }
.wk-bar { height: 8px; border-radius: 4px; background: var(--line-soft); border: 1px solid var(--line); overflow: hidden; }
.wk-bar i { display: block; height: 100%; background: var(--green-3); }
.wk-chev { color: var(--muted); transition: transform .2s; transform-origin: 50% 50%; }
.wk[open] .wk-chev { transform: rotate(180deg); }
.wk-list { list-style: none; margin: 0; padding: 0 16px 12px; display: grid; gap: 2px; border-top: 1px solid var(--line-soft); }
.wk-list a { display: flex; align-items: center; gap: 12px; padding: 7px 8px; border-radius: 8px; text-decoration: none; font-size: 13.5px; }
.wk-list a:hover { background: var(--card-2); }
.li-id { font-size: 12px; color: var(--muted); min-width: 52px; }
.li-t { flex: 1; }
.li-new, .li-free { font-size: 10.5px; font-weight: 700; padding: 0 7px; border-radius: 9px; border: 1px solid #34302b; color: #1d1b18; }
.li-new { background: #e2f2d7; }
.li-free { background: #f6e6c9; }
.li-min { font-size: 12px; color: var(--muted); min-width: 52px; text-align: right; }
.free { margin-top: 26px; }
footer { border-top: 1px solid var(--line); padding: 22px; text-align: center; font-size: 12.5px; color: var(--muted); }
footer a { color: var(--ink-2); }
@media (max-width: 900px) {
  .hero { grid-template-columns: 1fr; padding-top: 30px; }
  .stats { grid-template-columns: repeat(2, 1fr); }
  .wk summary { grid-template-columns: 1fr auto 18px; grid-template-areas: "stage new chev" "title title title"; row-gap: 4px; }
  .wk-stage { grid-area: stage; } .wk-new { grid-area: new; } .wk-chev { grid-area: chev; }
  .wk-t { grid-area: title; } .wk-no, .wk-n, .wk-bar { display: none; }
}
@media (max-width: 640px) {
  .nav a.hide-s { display: none; }
  .top { padding: 0 12px; } .nav { gap: 10px; } .brand { font-size: 13.5px; gap: 8px; }
  #tilesWide { display: none; } #tilesTall { display: block; }
  .li-min { display: none; }
}
@media (max-width: 420px) {
  /* phone: the search button joined the bar, so the name may take two lines */
  .top { padding: 0 10px; gap: 8px; } .nav { gap: 7px; } #signin { padding: 0 10px; }
  .brand { gap: 7px; min-width: 0; white-space: normal; line-height: 1.15; } .brand mark { white-space: nowrap; }
}
"""

BRAND = ('<svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 3 25 8.5 14 14 3 8.5Z" fill="#cfe3b2" stroke="#211e1b" stroke-width="1.4" stroke-linejoin="round"/>'
         '<path d="M3 8.5V19.5L14 25V14Z" fill="#cbbae6" stroke="#211e1b" stroke-width="1.4" stroke-linejoin="round"/>'
         '<path d="M25 8.5V19.5L14 25V14Z" fill="#a9c5e8" stroke="#211e1b" stroke-width="1.4" stroke-linejoin="round"/></svg>')

legend = "".join(f'<span class="chip" style="--stg:{col}">{e(name)}</span>' for name, col, _ in STAGES)

page = f"""<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<script>(function(){{var h=location.hash.slice(1);if(h&&!/^(map|how|top)$/.test(h))location.replace('/app'+location.hash);
try{{if(localStorage.getItem('afz-theme')==='dark')document.documentElement.dataset.theme='dark'}}catch(e){{}}}})();</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AI Engineer, from zero</title>
<meta name="description" content="A course for backend engineers: one short lesson a day on models, RAG, evals, agents and shipping, with diagrams, audio and video.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 32 32%22%3E%3Cpath d=%22M16 3 28 10v12L16 29 4 22V10z%22 fill=%22%23cbbae6%22 stroke=%22%23222%22 stroke-width=%222%22/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400..800&family=Comfortaa:wght@400..700&display=swap">
<style>{(SITE / "ds.css").read_text()}
{CSS}</style>
</head>
<body>
<header class="top" id="top">
  <a class="brand" href="/">{BRAND}<span>AI Engineer, <mark>from zero</mark></span></a>
  <nav class="nav" aria-label="Main">
    <a class="hide-s" href="#how">How a lesson works</a>
    <a class="hide-s" href="#map">Course map</a>
    <a class="hide-s" href="/app">Course app</a>
    <button class="srch-btn" id="srchBtn" aria-label="Search the course" title="Search (/)"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/></svg></button>
    <a class="ido-btn ido-btn--ghost" id="signin" href="/login?next=/">Sign in</a>
    <button class="switch" id="theme" role="switch" aria-checked="false" aria-label="Dark theme"></button>
  </nav>
</header>
<main>
  <section class="hero" aria-label="About the course">
    <div>
      <span class="ido-eyebrow">For backend engineers</span>
      <h1>AI Engineer, <mark>from zero</mark></h1>
      <p class="lead">You already build backends. This course teaches the AI part, one short lesson a day. You learn how models work, how to call them from code, how to give them your data, how to test them and how to ship them.</p>
      <div class="cta">
        <a class="ido-btn ido-btn--pop" href="/redo/w00s/">Start with Week 0</a>
        <a class="ido-btn ido-btn--ghost" href="#map">See the course map</a>
      </div>
      <p class="fine">Week 0 is free to all. To open the other weeks, <a href="/login?next=/">sign in</a> with an invited Google account.</p>
    </div>
    <figure class="ido-card stagecard" style="margin:0">
      <div id="hero" role="img" aria-label="A user asks your code. Your code gets facts from your data, asks the LLM, and sends the answer back."></div>
      <p>Your code sits between the user, the model and your data. Each week adds one part of this picture.</p>
    </figure>
  </section>

  <div class="stats">
    <div class="ido-card stat"><b>{n_parts}</b><span>parts, Week 0 to Week 14</span></div>
    <div class="ido-card stat"><b>{n_lessons}</b><span>lessons, one a day</span></div>
    <div class="ido-card stat"><b>{n_new}</b><span>lessons in the new format</span></div>
    <div class="ido-card stat"><b>{hours}</b><span>hours of lessons, about</span></div>
  </div>

  <section id="how" aria-labelledby="how-h">
    <h2 id="how-h">How a lesson works</h2>
    <p class="sub">Every lesson has the same five parts, so you always know where you are. The Male voice reads the tour, the Listen track and the video.</p>
    <div class="ido-card tiles">
      <div id="tilesWide" role="img" aria-label="Five parts: read, tour, listen, watch, practice."></div>
      <div id="tilesTall" role="img" aria-label="Five parts: read, tour, listen, watch, practice."></div>
    </div>
  </section>

  <section id="map" aria-labelledby="map-h">
    <h2 id="map-h">The course map</h2>
    <p class="sub">Open a week to see its lessons. Lesson ids name each day: <code>w03d2</code> is Week 3, Day 2. A lesson marked <b>new</b> has its new page, with the diagram tour, audio and video.</p>
    <div class="legend" aria-label="Stages">{legend}</div>
    <div class="map">
{week_rows()}
    </div>
    <p class="fine free">Free to all: Week 0 (set up your Mac, then the whole map) and the Python appendix. The other lessons need an invited Google account.</p>
  </section>
</main>
<footer>
  <a href="/">AI Engineer, from zero</a> · built with the Isometric Lesson Diagrams design system · <a href="/app">Course app</a>
</footer>
<script>{(SITE / "bundle.js").read_text()}</script>
<script>{(SITE / "library.js").read_text()}</script>
<script>{HERO_JS}</script>
<script>{TILES_JS}</script>
<script>{(SITE / "search.js").read_text()}</script>
<script>
(function () {{
  var t = document.getElementById('theme'), html = document.documentElement;
  var sync = function () {{ t.setAttribute('aria-checked', html.dataset.theme === 'dark' ? 'true' : 'false'); }};
  sync();
  t.onclick = function () {{ html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark'; try {{ localStorage.setItem('afz-theme', html.dataset.theme); }} catch (e) {{}} sync(); }};
  fetch('/api/me', {{ cache: 'no-store' }}).then(function (r) {{ return r.ok ? r.json() : null; }}).then(function (me) {{
    if (!me) return; var a = document.getElementById('signin'); a.textContent = 'Course app'; a.href = '/app';
  }}).catch(function () {{}});
  var c = document.createElement('canvas').getContext('2d');
  IsoDiagram.measure = function (s) {{ c.font = '700 10.5px Comfortaa'; return c.measureText(s).width; }};
  Promise.all([400, 500, 700].map(function (w) {{ return document.fonts.load(w + ' 16px Comfortaa'); }})).catch(function () {{}}).then(function () {{
    window.heroStart(); window.tilesDraw();
  }});
}})();
</script>
</body>
</html>
"""
out = WEB / "home/index.html"
out.parent.mkdir(exist_ok=True)
out.write_text(page)
print(f"landing: {out.relative_to(REPO)} ({n_new} of {n_lessons} lessons new)")
