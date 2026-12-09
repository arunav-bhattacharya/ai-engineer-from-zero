"""Build the landing page: web/home/index.html, served at / by the worker (the old course app moves to /app).

It reads the course plan (web/data/course-full.json: sections, lesson titles and minutes) and the lessons that have a
page in web/redo (their time and their videos). Public page: titles only, never lesson content. Same look as the
lesson pages: ds.css tokens, Comfortaa, ink outlines, the object library, and the shared Style menu (style.js), so a
learner's fonts, colours and text size show here too.
The course map numbers the sections 1 to 15 and the lessons 1 to 121 in course order; the Python appendix is section A
with lessons A1 to A7 (it is not part of the daily order). Each section shows its time: the minutes of its lessons
(the lesson page's own time when it has a page, else the course plan) and one day per lesson.
Progress (track.js): the first button goes back to the last lesson the learner opened, each lesson marked done gets a
check, each section a bar, and one line under the buttons counts lessons, videos and audio lessons.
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

# Every lesson of the plan goes in the map exactly once: a lesson that no section lists joins its own week's section.
WEEKS = [dict(w, lessons=list(w["lessons"])) for w in C["weeks"]]
_listed = [l for w in WEEKS for l in w["lessons"]]
assert len(_listed) == len(set(_listed)), "a lesson is listed in two sections of the course plan"
for lid in sorted(set(C["lessons"]) - set(_listed), key=lambda l: C["lessons"][l].get("k", 0)):
    next(w for w in WEEKS if w["week"] == C["lessons"][lid]["week"])["lessons"].append(lid)
    print(f"landing: {lid} was in no section; added to section {C['lessons'][lid]['week']}")


def href(lid):
    return f"/redo/{lid}/" if lid in LIVE else f"/app#{lid}"


def page_meta(lid):
    """The lesson page's own data (window.LESSON_META: id, title, goal, minutes)."""
    t = (WEB / "redo" / lid / "index.html").read_text()
    i = t.find("window.LESSON_META = ")
    return json.JSONDecoder().raw_decode(t, i + len("window.LESSON_META = "))[0] if i >= 0 else {}


# Minutes per lesson: the time the lesson page shows when it has a page (it is built from the finished lesson), else
# the course plan's estimate. A lesson with neither takes the middle value of its section.
MIN = {}
for w in WEEKS:
    for lid in w["lessons"]:
        m = page_meta(lid).get("minutes") if lid in LIVE else None
        MIN[lid] = m or C["lessons"].get(lid, {}).get("minutes")
    known = sorted(MIN[l] for l in w["lessons"] if MIN[l])
    for lid in w["lessons"]:
        MIN[lid] = MIN[lid] or (known[len(known) // 2] if known else 40)

# Videos: every lesson page lists its videos and their length in media.json
VIDEOS = []
for lid in sorted(LIVE):
    f = WEB / "redo" / lid / "media.json"
    if f.exists():
        VIDEOS += json.loads(f.read_text()).get("videos", [])
n_videos, video_hours = len(VIDEOS), round(sum(v.get("duration") or 0 for v in VIDEOS) / 3600)


def half_hours(m):
    return round(m / 30) / 2


def hours_txt(m):
    h = half_hours(m)
    return f"about {h:g} hour{'' if h == 1 else 's'}"


def days_txt(n):
    return f"{n} day{'' if n == 1 else 's'}"


CORE = [w for w in WEEKS if w.get("phase") != "appendix"]
APPX = [w for w in WEEKS if w.get("phase") == "appendix"]
core_lids = [l for w in CORE for l in w["lessons"]]
appx_lids = [l for w in APPX for l in w["lessons"]]
core_min, appx_min = sum(MIN[l] for l in core_lids), sum(MIN[l] for l in appx_lids)
hours = round(core_min / 60)
# The sections' times are rounded to half hours; their sum must agree with the hours stat
_sum = sum(half_hours(sum(MIN[l] for l in w["lessons"])) for w in CORE)
if abs(_sum - hours) > 1:
    print(f"landing: WARNING the section times add up to {_sum:g} hours, the stat says {hours}")

# lesson numbers: 1 to N in course order for the daily lessons, A1 to A7 for the appendix
NUM = {lid: str(i + 1) for i, lid in enumerate(core_lids)} | {lid: f"A{i + 1}" for i, lid in enumerate(appx_lids)}
if core_lids != [l for l in C["order"] if l in set(core_lids)]:
    print("landing: WARNING the map order differs from the course order")


def week_rows():
    rows, sec = [], 0
    for w in WEEKS:
        lids, appx = w["lessons"], w.get("phase") == "appendix"
        if not appx:
            sec += 1
        stage, col = STAGE_OF[w["week"]]
        items = []
        for lid in lids:
            L = C["lessons"].get(lid, {})
            free = '<span class="li-free">free</span>' if lid in FREE else ""
            items.append(f'<li data-lid="{lid}"><a href="{href(lid)}"><span class="li-no">{NUM[lid]}</span>'
                         f'<span class="li-t">{e(L.get("title", lid))}<span class="vh li-sr"></span></span>{free}<span class="li-min">{MIN[lid]} min</span></a></li>')
        mins = sum(MIN[l] for l in lids)
        rows.append(f'''<details class="wk" style="--stg:{col}" data-part="{"appendix" if appx else "core"}">
  <summary><span class="wk-stage">{e(stage)}</span><span class="wk-t"><span class="wk-no">{"A" if appx else sec}</span>{e(w["title"])}</span>
    <span class="wk-n">{len(lids)} lesson{"" if len(lids) == 1 else "s"}</span><span class="wk-time">{hours_txt(mins)} · {days_txt(len(lids))}</span>
    <span class="wk-prog"><span class="wk-bar"><i></i></span><span class="wk-done">0 of {len(lids)} done</span></span>
    <svg class="wk-chev" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>
  <ol class="wk-list">{"".join(items)}</ol>
</details>''')
    return "\n".join(rows)


n_sections, n_lessons = len(CORE), len(core_lids)
# for the first button: the title and the address of every lesson, so it can name the last lesson the learner opened
LESSONS = {lid: [C["lessons"].get(lid, {}).get("title", lid), href(lid)] for w in WEEKS for lid in w["lessons"]}

HERO_JS = r"""
(function () {
  var D = IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  // your code in the middle: the user on its -V line, the model on its V line, your data on its U line
  var O = { app: G.app(0, 0), user: G.person(-112, 56), llm: G.model(112, -56), vdb: G.vdb(112, 56) };
  var NAMES = { app: 'Your code', user: 'A user', llm: 'LLM', vdb: 'Your data' };
  var el = document.getElementById('hero'), stops = [], k = 0, cur = 0;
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
  function next() { cur = k; draw(k); k = (k + 1) % PLAN.length; }
  window.heroStart = function () { next(); if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(next, 1900); };
  // a new font, palette or theme: draw the same moment again
  window.heroRedraw = function () { draw(cur); };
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

# The first button: "Continue: <title>" when this browser knows the last lesson opened, else the first free lesson.
# It runs right after the button (track.js is in <head>), so the right words show from the first paint.
RESUME_JS = r"""
(function () {
  var b = document.getElementById('resume'), L = window.AFZ_LESSONS || {};
  window.afzResume = function () {
    var last = window.afzTrack && afzTrack.last(), x = last && L[last.lid];
    if (x) { b.textContent = 'Continue: ' + x[0]; b.href = x[1]; b.classList.add('is-resume'); }
    else { b.textContent = 'Start with section 1'; b.href = '/redo/w00s/'; b.classList.remove('is-resume'); }
  };
  window.afzResume();
})();
"""

PAGE_JS = r"""
(function () {
  var $ = function (id) { return document.getElementById(id); }, T = window.afzTrack;
  var plural = function (n, one, many) { return n + ' ' + (n === 1 ? one : many); };

  // Progress: a check on each lesson marked done, a bar per section, and one line under the buttons
  function paint() {
    var tot = { core: [0, 0], appendix: [0, 0] }, any = false;
    [].forEach.call(document.querySelectorAll('.wk'), function (wk) {
      var n = 0, d = 0;
      [].forEach.call(wk.querySelectorAll('li[data-lid]'), function (li) {
        var done = T.lessonDone(li.dataset.lid); n++; if (done) d++;
        li.classList.toggle('is-done', done);
        li.querySelector('.li-sr').textContent = done ? ' (done)' : '';
      });
      var t = tot[wk.dataset.part] || tot.core; t[0] += n; t[1] += d; if (d) any = true;
      wk.querySelector('.wk-bar i').style.width = (n ? Math.round(100 * d / n) : 0) + '%';
      wk.querySelector('.wk-done').textContent = d + ' of ' + n + ' done';
    });
    $('map').classList.toggle('has-progress', any);
    var v = T.count('videos'), a = T.count('audio'), parts = [];
    if (any || v || a) {
      parts.push(tot.core[1] + ' of ' + tot.core[0] + ' lessons done');
      if (tot.appendix[1]) parts.push(tot.appendix[1] + ' of ' + tot.appendix[0] + ' appendix lessons done');
      if (v) parts.push(plural(v, 'video', 'videos') + ' watched');
      if (a) parts.push(plural(a, 'audio lesson', 'audio lessons') + ' listened to');
    }
    $('progT').textContent = parts.join(' · ');
    $('prog').hidden = !parts.length;
    window.afzResume();
  }
  paint(); T.on(paint); T.ready.then(paint);

  // Signed in: the Sign in button becomes Sign out
  fetch('/api/me', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (me) {
    if (!me) return;
    var a = $('signin'), b = document.createElement('button');
    b.type = 'button'; b.id = 'signin'; b.className = a.className; b.textContent = 'Sign out';
    b.onclick = function () {
      b.disabled = true;
      if (window.afzTrack && afzTrack.signedIn()) afzTrack.forget();   // the account keeps it; a shared computer must not
      fetch('/api/logout', { method: 'POST', credentials: 'same-origin' }).catch(function () {}).then(function () { location.reload(); });
    };
    a.replaceWith(b);
    var note = $('signinNote'); if (note) note.hidden = true;
  }).catch(function () {});

  // The pictures: drawn once the fonts are in, and again after each change in the Style menu
  var drawn = false;
  afzStyle.on(function () { if (drawn) { window.heroRedraw(); window.tilesDraw(); } });
  Promise.all([400, 500, 700].map(function (w) { return document.fonts.load(w + ' 16px Comfortaa'); })).catch(function () {}).then(function () {
    drawn = true; window.heroStart(); window.tilesDraw();
  });
})();
"""

CSS = r"""
:root { --text-scale: 1.1; --tz: calc(var(--text-scale) / 1.1); }  /* Medium before style.js reads the saved size; --tz is 1 at Medium */
html, body { margin: 0; background: var(--paper); color: var(--ink); }
[data-theme="dark"] { color-scheme: dark; }
* { box-sizing: border-box; }
body { font-family: var(--text-font, Comfortaa, system-ui, sans-serif); line-height: 1.6; }
a { color: inherit; }
.vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.top { position: sticky; top: 0; z-index: 30; display: flex; align-items: center; justify-content: space-between; gap: 12px; height: 54px; padding: 0 18px; background: var(--paper); box-shadow: 0 1px 0 var(--line), 0 8px 18px -16px #503c2373; }
.brand { display: flex; align-items: center; gap: 10px; font-size: 15px; font-weight: 600; text-decoration: none; white-space: nowrap; }
.brand mark { background: var(--green); padding: 0 3px; color: var(--ink); }
.nav { display: flex; align-items: center; gap: 18px; font-size: 13px; }
.nav a { text-decoration: none; color: var(--ink-2); white-space: nowrap; }
.nav a:hover { text-decoration: underline; text-underline-offset: 4px; }
.nav .ido-btn { height: 32px; font-size: 12.5px; white-space: nowrap; }
.nav .ido-btn:hover { text-decoration: none; }
.ido-btn:focus-visible, summary:focus-visible, .nav a:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
main { max-width: 1120px; margin: 0 auto; padding: 0 22px 64px; }
.hero { display: grid; grid-template-columns: 1.05fr 1fr; gap: 34px; align-items: center; padding: 52px 0 30px; }
.hero h1 { font-size: clamp(34px, 5vw, 52px); line-height: 1.08; margin: 10px 0 16px; font-weight: calc(var(--w-head, 600) + 100); letter-spacing: -.5px; }
.hero h1 mark { background: var(--green); color: var(--ink); padding: 0 6px; border-radius: 4px; }
.lead { font-size: calc(16px * var(--tz)); color: var(--ink-2); max-width: 34em; margin: 0 0 22px; }
.cta { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 14px; }
.cta .ido-btn { height: 42px; font-size: 14px; text-decoration: none; justify-content: center; }
.cta .ido-btn.is-resume { height: auto; min-height: 42px; max-width: 100%; padding-top: 8px; padding-bottom: 8px; line-height: 1.35; text-align: left; justify-content: flex-start; }
.prog { display: flex; align-items: flex-start; gap: 8px; margin: 0 0 10px; font-size: calc(13px * var(--tz)); color: var(--ink-2); }
.prog[hidden] { display: none; }
.prog__ic { flex: none; display: grid; place-items: center; width: 18px; height: 18px; margin-top: 1px; border-radius: 50%; background: var(--green); border: 1.2px solid var(--ink); }
.prog__ic::after { content: ""; width: 4px; height: 8px; margin-top: -2px; border: solid var(--ink); border-width: 0 1.8px 1.8px 0; transform: rotate(45deg); }
.fine { font-size: calc(12.5px * var(--tz)); color: var(--muted); margin: 0; }
.fine a { color: var(--ink-2); }
.fine span[hidden] { display: none; }
.stagecard { padding: 14px 14px 8px; }
.stagecard svg { width: 100%; height: auto; display: block; overflow: visible; }
.stagecard p { margin: 4px 6px 6px; font-size: calc(12.5px * var(--tz)); color: var(--muted); text-align: center; }
.stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin: 8px 0 48px; }
.stat { padding: 14px 16px; }
.stat b { display: block; font-size: 26px; line-height: 1.2; }
.stat span { font-size: calc(12.5px * var(--tz)); color: var(--muted); }
section { scroll-margin-top: 70px; }
h2 { font-size: 26px; margin: 0 0 6px; letter-spacing: -.2px; font-weight: calc(var(--w-head, 600) + 100); }
.sub { color: var(--ink-2); margin: 0 0 18px; font-size: calc(14.5px * var(--tz)); max-width: 46em; }
.tiles { padding: 12px 10px; margin-bottom: 52px; }
.tiles svg { width: 100%; height: auto; display: block; overflow: visible; }
#tilesTall { display: none; max-width: 360px; margin: 0 auto; }
.legend { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 16px; }
.chip { display: inline-flex; align-items: center; height: 24px; padding: 0 10px; border: 1.2px solid #34302b; border-radius: 12px; font-size: 11.5px; font-weight: 600; color: #1d1b18; background: var(--stg); box-shadow: 0 1.5px 0 #34302b; }
.map { display: grid; gap: 10px; }
.wk { background: var(--card); border: 1px solid var(--line); border-left: 7px solid var(--stg); border-radius: 12px; box-shadow: var(--shadow-card); }
.wk summary { list-style: none; display: grid; grid-template-columns: 150px minmax(0, 1fr) auto calc(186px * var(--tz)) calc(124px * var(--tz)) 18px; align-items: center; gap: 12px; padding: 12px 16px; cursor: pointer; }
.wk summary::-webkit-details-marker { display: none; }
.wk-stage { justify-self: start; font-size: 11px; font-weight: 700; color: #1d1b18; background: var(--stg); border: 1.2px solid #34302b; border-radius: 10px; padding: 1px 9px; white-space: nowrap; }
.wk-t { display: flex; align-items: baseline; gap: 12px; font-weight: calc(var(--w-head, 600) + 100); font-size: calc(15px * var(--tz)); min-width: 0; }
.wk-no { flex: none; min-width: 1.3em; font-size: calc(14px * var(--tz)); font-weight: 700; color: var(--muted); font-variant-numeric: tabular-nums; }
.wk-n, .wk-time, .wk-done { font-size: calc(12.5px * var(--tz)); color: var(--muted); white-space: nowrap; }
.wk-prog { display: flex; align-items: center; gap: 8px; visibility: hidden; }
.has-progress .wk-prog { visibility: visible; }
.wk-bar { flex: 1; min-width: 36px; height: 8px; border-radius: 4px; background: var(--line-soft); border: 1px solid var(--line); overflow: hidden; }
.wk-bar i { display: block; width: 0; height: 100%; background: var(--green-3); }
.wk-chev { color: var(--muted); transition: transform .2s; transform-origin: 50% 50%; }
.wk[open] .wk-chev { transform: rotate(180deg); }
.wk-list { list-style: none; margin: 0; padding: 6px 16px 12px; display: grid; gap: 2px; border-top: 1px solid var(--line-soft); }
.wk-list a { display: flex; align-items: center; gap: 12px; padding: 7px 8px; border-radius: 8px; text-decoration: none; font-size: calc(13.5px * var(--tz)); }
.wk-list a:hover { background: var(--card-2); }
.li-no { flex: none; display: grid; place-items: center; min-width: 30px; height: 21px; padding: 0 5px; border-radius: 11px; border: 1.2px solid var(--line-strong); font-size: 10.5px; font-weight: 600; color: var(--ink-2); font-variant-numeric: tabular-nums; }
.is-done .li-no { font-size: 0; background: var(--green); border-color: var(--ink); }
.is-done .li-no::after { content: ""; width: 4px; height: 8px; margin-top: -2px; border: solid var(--ink); border-width: 0 1.8px 1.8px 0; transform: rotate(45deg); }
.li-t { flex: 1; min-width: 0; }
.li-free { font-size: 10.5px; font-weight: 700; padding: 0 7px; border-radius: 9px; border: 1px solid #34302b; color: #1d1b18; background: #f6e6c9; }
.li-min { font-size: calc(12px * var(--tz)); color: var(--muted); min-width: 56px; text-align: right; white-space: nowrap; }
.map-total { margin: 14px 0 0; font-size: calc(13px * var(--tz)); color: var(--ink-2); }
.free { margin-top: 6px; }
footer { border-top: 1px solid var(--line); padding: 22px; text-align: center; font-size: 12.5px; color: var(--muted); }
footer a { color: var(--ink-2); }
@media (max-width: 900px) {
  .hero { grid-template-columns: 1fr; padding-top: 30px; }
  .stats { grid-template-columns: repeat(2, 1fr); }
  /* the stage chip, then the title, then the time and the progress (when there is any) */
  .wk summary { grid-template-columns: minmax(0, 1fr) auto 18px; grid-template-areas: "stage stage chev" "title title title" "time prog prog"; row-gap: 4px; }
  .wk-stage { grid-area: stage; } .wk-chev { grid-area: chev; } .wk-t { grid-area: title; } .wk-n { display: none; }
  .wk-time { grid-area: time; white-space: normal; }
  .wk-prog { grid-area: prog; display: none; } .has-progress .wk-prog { display: flex; } .wk-bar { flex: none; width: 120px; }
}
/* the two page links need about 900 px beside the brand and the buttons; below that, the hero buttons lead there */
@media (max-width: 900px) { .nav a.hide-s { display: none; } }
@media (max-width: 640px) {
  .top { padding: 0 12px; } .nav { gap: 10px; } .brand { font-size: 13.5px; gap: 8px; }
  #tilesWide { display: none; } #tilesTall { display: block; }
  .li-min { display: none; }
  .wk-list { padding: 6px 8px 10px; } .wk-list a { gap: 10px; padding: 7px 6px; }
  /* a phone: the time and the progress each take a line */
  .wk summary { grid-template-columns: minmax(0, 1fr) 18px; grid-template-areas: "stage chev" "title title" "time time" "prog prog"; }
}
@media (max-width: 420px) {
  /* phone: the search, Style and theme buttons share the bar, so the name may take two lines */
  .top { padding: 0 10px; gap: 8px; } .nav { gap: 7px; } .nav .style-wrap { gap: 6px; } #signin { padding: 0 10px; }
  .brand { gap: 7px; min-width: 0; white-space: normal; line-height: 1.15; } .brand mark { white-space: nowrap; }
}
"""

BRAND = ('<svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 3 25 8.5 14 14 3 8.5Z" fill="#cfe3b2" stroke="#211e1b" stroke-width="1.4" stroke-linejoin="round"/>'
         '<path d="M3 8.5V19.5L14 25V14Z" fill="#cbbae6" stroke="#211e1b" stroke-width="1.4" stroke-linejoin="round"/>'
         '<path d="M25 8.5V19.5L14 25V14Z" fill="#a9c5e8" stroke="#211e1b" stroke-width="1.4" stroke-linejoin="round"/></svg>')
SEARCH_BTN = ('<button class="stylebtn srch-btn" id="srchBtn" aria-label="Search the course" title="Search (/)"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
              '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/></svg></button>')
# the Style menu of the lesson pages, without its Audio and video section
STYLEPOP = (SITE / "stylepop.html").read_text().rstrip("\n").replace("{{STYLE_AV}}\n", "").replace("{{STYLE_AV}}", "")

legend = "".join(f'<span class="chip" style="--stg:{col}">{e(name)}</span>' for name, col, _ in STAGES)
js_data = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
video_stat = (f'<div class="ido-card stat"><b>{n_videos}</b><span>short videos, about {video_hours} hours in all</span></div>' if n_videos else
              f'<div class="ido-card stat"><b>{len(LIVE & set(LESSONS))}</b><span>lessons with a diagram tour, audio and video</span></div>')

page = f"""<!doctype html>
<html lang="en" data-theme="light" data-dfont="Comfortaa" data-tfont="Comfortaa">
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
{(SITE / "style.css").read_text()}
{CSS}</style>
<script>{(SITE / "track.js").read_text()}</script>
<script>window.AFZ_LESSONS = {js_data(LESSONS)};</script>
</head>
<body>
<header class="top" id="top">
  <a class="brand" href="/">{BRAND}<span>AI Engineer, <mark>from zero</mark></span></a>
  <nav class="nav" aria-label="Main">
    <a class="hide-s" href="#how">How a lesson works</a>
    <a class="hide-s" href="#map">Course map</a>
    <a class="ido-btn ido-btn--ghost" id="signin" href="/login?next=/">Sign in</a>
    <div class="style-wrap">
    {SEARCH_BTN}
{STYLEPOP}
    </div>
  </nav>
</header>
<script>{(SITE / "bundle.js").read_text()}</script>
<script>{(SITE / "library.js").read_text()}</script>
<script>{(SITE / "style.js").read_text()}</script>
<script>afzStyle.init();</script>
<main>
  <section class="hero" aria-label="About the course">
    <div>
      <span class="ido-eyebrow">For backend engineers</span>
      <h1>AI Engineer, <mark>from zero</mark></h1>
      <p class="lead">You already build backends. This course teaches the AI part, one short lesson a day. You learn how models work, how to call them from code, how to give them your data, how to test them and how to ship them.</p>
      <div class="cta">
        <a class="ido-btn ido-btn--pop" id="resume" href="/redo/w00s/">Start with section 1</a>
        <a class="ido-btn ido-btn--ghost" href="#map">See the course map</a>
      </div>
<script>{RESUME_JS}</script>
      <p class="prog" id="prog" hidden><span class="prog__ic" aria-hidden="true"></span><span id="progT"></span></p>
      <p class="fine">Section 1 is free to all.<span id="signinNote"> To open the other lessons, <a href="/login?next=/">sign in</a> with an invited Google account.</span></p>
    </div>
    <figure class="ido-card stagecard" style="margin:0">
      <div id="hero" role="img" aria-label="A user asks your code. Your code gets facts from your data, asks the LLM, and sends the answer back."></div>
      <p>Your code sits between the user, the model and your data. Each section adds one part of this picture.</p>
    </figure>
  </section>

  <div class="stats">
    <div class="ido-card stat"><b>{n_sections}</b><span>sections, plus a Python appendix</span></div>
    <div class="ido-card stat"><b>{n_lessons}</b><span>lessons, one a day</span></div>
    {video_stat}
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
    <p class="sub">Open a section to see its lessons. Each section shows about how long it takes, at one lesson a day. A check shows a lesson that you marked as done.</p>
    <div class="legend" aria-label="Stages">{legend}</div>
    <div class="map">
{week_rows()}
    </div>
    <p class="map-total">In all: about {hours} hours over {days_txt(n_lessons)}. The Python appendix adds {hours_txt(appx_min)}.</p>
    <p class="fine free">Free to all: the first section (set up your Mac, then the whole map) and the Python appendix. The other lessons need an invited Google account.</p>
  </section>
</main>
<footer>
  <a href="/">AI Engineer, from zero</a> · built with the Isometric Lesson Diagrams design system
</footer>
<script>{HERO_JS}</script>
<script>{TILES_JS}</script>
<script>{(SITE / "search.js").read_text()}</script>
<script>{PAGE_JS}</script>
</body>
</html>
"""
out = WEB / "home/index.html"
out.parent.mkdir(exist_ok=True)
out.write_text(page)
print(f"landing: {out.relative_to(REPO)} ({n_lessons} lessons in {n_sections} sections and {len(appx_lids)} in the appendix, "
      f"{len(LESSONS)} in the map; about {hours} hours; {n_videos} videos)")
