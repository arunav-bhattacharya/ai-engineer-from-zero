"""Build the landing page: web/home/index.html, served at / by the worker.

It reads the course plan (redo/course.json: sections and lesson titles) and the lessons that have a
page in web/lessons (their time and their video). Public page: titles only, never lesson content. Same look as the
lesson pages: the Origin design system (origin.css, origin-site.css), the object library, and the shared Origin Style menu (origin-style.js), so a
learner's fonts, colours and text size show here too.
The course map numbers the sections and the lessons in course order; the Python appendix is section A
with lessons A1 to A7 (it is not part of the daily order). Each section shows its time: the sum of the times of its
lessons (lessontime.py, a range, the same as on the lesson pages) and one day per lesson.
Progress (track.js): the first button goes back to the last lesson the learner opened, each lesson marked done gets a
check and each section a bar in the map. Under the hero, a "Your progress" panel shows the share of lessons done, the
videos watched and the audio lessons listened to (of those on the live pages), and a strip with one segment per section
that marks where the learner is. It shows once this browser has progress (the site has no accounts).
The video playlists have a section of their own: one row with the core videos (/core/) and one with a playlist for each section, which
opens /concepts/ at the first video of that section. Their small pictures are made here from the posters (web/home/thumbs/).
Each count is a link: the lessons go to the course map, the videos go to /concepts/, and the audio opens its playlist on the
last lesson the learner opened (app.js reads ?open=audio).
Old links such as /#w03d2 go on to /redo/w03d2/. Run it after live_index.py (golive.sh does).
usage: python3 redo/pipeline/landing.py
"""
import os, hashlib, html, json, pathlib, shutil, subprocess
import roadmap   # the roadmap drawing, the same one as on the route pages (sitepages.py)
import routes    # the short course and the other routes, for the links to their roadmaps
import lessontime   # the time of a lesson: one model for every page

REPO = pathlib.Path(__file__).resolve().parents[2]
WEB, SITE = pathlib.Path(os.environ.get("AFZ_WEB", REPO / "web")), REPO / "redo/site"   # AFZ_WEB, AFZ_OUT: a test build
ROUTE_LINKS = ("<span class=\"mv-other\">Other roadmaps: " + " · ".join(f'<a href="{r.path}">{html.escape(r.label)}</a>' for r in routes.load()) + "</span>")
SPJ = json.load(open(SITE / "sitepages.json"))   # the footer links and the site-wide "Facts checked" month (sitepages.py)
NEED = SPJ["labs_need"]   # the memory and the disk space of the labs, measured on the test Mac
C = json.loads((REPO / "redo/course.json").read_text())
LIVE = {p.name for p in (WEB / "lessons").iterdir() if (p / "index.html").exists()}

# stages of the course: a colour each (diagram material colours, the same in both themes, with ink text)
STAGES = [
    ("Start", "#e2f2d7", (0, 1)), ("How models work", "#cde0f5", (2, 3, 4)), ("Retrieval", "#e6dbf4", (5, 6)),
    ("Evals and agents", "#fcd4ad", (7, 8, 9)), ("Ship it", "#fee7b8", (10, 11)), ("Capstone and career", "#dff0de", (12, 13, 17, 18, 19, 14)),
    ("Appendix", "#f6e6c9", (15,)), ("Optional", "#e9e4f2", (16,)),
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


def href(lid):  # every lesson has a new page; one not built yet shows in the map without a link (see below)
    return f"/lessons/{lid}/"


def page_meta(lid):
    """The lesson page's own data (window.LESSON_META: id, title, goal, time)."""
    t = (WEB / "lessons" / lid / "index.html").read_text()
    i = t.find("window.LESSON_META = ")
    return json.JSONDecoder().raw_decode(t, i + len("window.LESSON_META = "))[0] if i >= 0 else {}


# The time of each lesson, (low, high) in minutes: the one that its page shows, else the same model on its record
MIN = {}
for lid in (l for w in WEEKS for l in w["lessons"]):
    t = page_meta(lid).get("time") if lid in LIVE else None
    MIN[lid] = tuple(t) if t else lessontime.lesson_time(lid, REPO / "redo/content", WEB / "lessons")
def time_of(lids): return lessontime.total(MIN[l] for l in lids)
hours_txt = lessontime.hours_txt

# The lesson videos (one for a lesson, with chapters): concepts.json names them, video/SLUG.json has the length
CJ = json.load(open(REPO / "redo/site/concepts.json"))
FILMS = [c for c in CJ["videos"] if (WEB / "lessons" / c["lid"] / f"video/{c['slug']}.mp4").exists()]
FILM_SECS = {c["lid"]: json.loads((WEB / "lessons" / c["lid"] / f"video/{c['slug']}.json").read_text())["secs"] for c in FILMS}
CORE_LIDS = [l for l in CJ["core"] if l in FILM_SECS]
core_hours = {1: "one hour", 2: "two hours", 3: "three hours"}[max(1, round(sum(FILM_SECS[l] for l in CORE_LIDS) / 3600))]
n_videos = len(FILMS)
video_hours = round(sum(FILM_SECS.values()) / 3600)
VIDEO_SLUGS = [c["slug"] for c in FILMS]
# Listen tracks: every lesson page with an audio/listen.json that names a voice
AUDIO_LIDS = sorted(lid for lid in LIVE if (WEB / "lessons" / lid / "audio/listen.json").exists()
                    and json.loads((WEB / "lessons" / lid / "audio/listen.json").read_text()).get("voices"))


def days_txt(n):
    return f"{n} day{'' if n == 1 else 's'}"


CORE = [w for w in WEEKS if w.get("phase") != "appendix"]
APPX = [w for w in WEEKS if w.get("phase") == "appendix"]
core_lids = [l for w in CORE for l in w["lessons"]]
appx_lids = [l for w in APPX for l in w["lessons"]]
hours = [round(m / 60) for m in time_of(core_lids)]   # low and high
# The sections' times are rounded to half hours; their sum must agree with the hours stat
for _end in (0, 1):
    _sum = sum(round(time_of(w["lessons"])[_end] / 30) / 2 for w in CORE)
    if abs(_sum - hours[_end]) > 2:
        print(f"landing: WARNING the section times add up to {_sum:g} hours, the stat says {hours[_end]}")

# lesson numbers: 1 to N in course order for the daily lessons, A1 to A7 for the appendix
NUM = {lid: str(i + 1) for i, lid in enumerate(core_lids)} | {lid: f'{w.get("letter", "A")}{i + 1}' for w in APPX for i, lid in enumerate(w["lessons"])}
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
            link = f'href="{href(lid)}"' if lid in LIVE else 'aria-disabled="true" class="li-soon"'
            items.append(f'<li data-lid="{lid}"><a {link}><span class="li-no">{NUM[lid]}</span>'
                         f'<span class="li-t">{e(L.get("title", lid))}<span class="vh li-sr"></span></span>'
                         f'<span class="li-min">{lessontime.mins_txt(*MIN[lid]) if lid in LIVE else "coming soon"}</span></a></li>')
        rows.append(f'''<details class="wk" id="sec-{w.get("letter", "A") if appx else sec}" style="--stg:{col}" data-part="{"appendix" if appx else "core"}">
  <summary><span class="wk-stage">{e(stage)}</span><span class="wk-t"><span class="wk-no">{w.get("letter", "A") if appx else sec}</span>{e(w["title"])}</span>
    <span class="wk-n">{len(lids)} lesson{"" if len(lids) == 1 else "s"}</span><span class="wk-time">{hours_txt(time_of(lids))} · {days_txt(len(lids))}</span>
    <span class="wk-prog"><span class="wk-bar"><i></i></span><span class="wk-done">0 of {len(lids)} done</span></span>
    <svg class="wk-chev" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>
  <ol class="wk-list">{"".join(items)}</ol>
</details>''')
    return "\n".join(rows)


def road_items():
    """The full course for the roadmap (roadmap.py): the daily sections from start to end, then the appendix sections as optional."""
    def sec(w, k, key, opt):
        ls = w["lessons"]
        return {"k": k, "t": w["title"], "col": STAGE_OF[w["week"]][1], "opt": opt, "href": f"#sec-{key}",
                "sub": f'{len(ls)} lesson{"" if len(ls) == 1 else "s"} · {hours_txt(time_of(ls))}',
                "lessons": [{"lid": l, "no": NUM[l], "t": C["lessons"].get(l, {}).get("title", l), "href": href(l) if l in LIVE else None} for l in ls]}
    return ([("pill", "From zero")] + [sec(w, f"Section {i + 1}", i + 1, False) for i, w in enumerate(CORE)] + [("pill", "AI engineer")]
            + [sec(w, w.get("label", "Python appendix"), w.get("letter", "A"), True) for w in APPX])


n_sections, n_lessons = len(CORE), len(core_lids)
APPX_TIME = " ".join(("The optional extras add " if w.get("label") else "The Python appendix adds ") + hours_txt(time_of(w["lessons"])) + "." for w in APPX)
# The progress panel: one entry per section, the daily sections first, then the appendix. wk = the section's row in the map.
SECS = [{"n": str(i + 1), "t": w["title"], "l": w["lessons"], "a": 0, "wk": WEEKS.index(w)} for i, w in enumerate(CORE)] + \
       [{"n": w.get("letter", "A"), "t": w["title"], "l": w["lessons"], "a": 1, "wk": WEEKS.index(w), "lab": w.get("label", "Python appendix")} for w in APPX]
CK = ('<svg class="pp__ck" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7.4"/>'
      '<path d="m4.7 8.3 2.2 2.2 4.4-4.7" fill="none" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>')
# the arrow after each count that is a link (the lessons go to the course map, the videos and the audio to their playlists)
CHEV = ('<svg class="pp__chev" viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3.5 4.5 4.5L6 12.5" fill="none" stroke="currentColor"'
        ' stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>')


def strip_items():
    out = []
    for i, s in enumerate(SECS):
        li = '<li class="pp__a" hidden>' if s["a"] else "<li>"
        out.append(f'{li}<a class="pp__seg" href="#map" data-wk="{s["wk"]}"><span class="pp__cell">{CK}</span><span class="pp__no">{s["n"]}</span></a></li>')
    return "".join(out)
# for the first button: the title and the address of every lesson, so it can name the last lesson the learner opened
LESSONS = {lid: [C["lessons"].get(lid, {}).get("title", lid), href(lid)] for w in WEEKS for lid in w["lessons"]}

HERO_JS = r"""
(function () {
  // The picture of the hero is two layers and a drawing (herocut.py): the block goes down on the app, dots run along the
  // lines, the chip lights up. CSS moves them, so it stays sharp and costs no film. The motion runs only while the picture
  // is in view, and never for a reader who asked for less motion.
  var fig = document.getElementById('hero'), btn = document.getElementById('heroPlay'), stopped = false, seen = false;
  function sync() {
    fig.classList.toggle('is-on', seen && !stopped && !document.hidden);
    btn.setAttribute('aria-label', stopped ? 'Play the picture' : 'Pause the picture'); btn.classList.toggle('is-off', stopped);
  }
  btn.addEventListener('click', function () { stopped = !stopped; sync(); });
  document.addEventListener('visibilitychange', sync);
  window.heroStart = function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return; btn.hidden = false;
    new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; sync(); }, { threshold: .25 }).observe(fig);
  };
})();
"""


def hero_file(name):
    """The address of a layer of the first picture (made with herocut.py), with its version, because browsers keep it for a week."""
    return f"/hero/{name}.webp?v={hashlib.sha1((WEB / 'hero' / f'{name}.webp').read_bytes()).hexdigest()[:8]}"


# The drawing over the picture, in the units of the picture (1344 x 1376). Each dot has its own way along a line.
HERO_WAYS = {"docs": [(283, 479), (330, 509), (362, 527), (390, 531), (418, 520), (461, 490)], "data": [(778, 403), (1016, 264)],
             "chip": [(806, 547), (850, 572), (893, 597), (925, 607), (950, 606), (970, 602)]}
HERO_NODES = [(1129, 515), (1082, 535), (1177, 535), (1129, 556), (1082, 577), (1177, 577), (1129, 598)]


def hero_ways():
    """Keyframes for the dots: the same speed along the whole line. The papers go first, then the app asks the data and the chip."""
    css = ""
    for name, (at, to) in {"docs": (24, 36), "data": (38, 52), "chip": (38, 52)}.items():
        p = HERO_WAYS[name]; way = [0]
        for a, b in zip(p, p[1:]): way.append(way[-1] + ((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2) ** .5)
        spot = [(at + (to - at) * w / way[-1], x, y) for w, (x, y) in zip(way, p)]
        css += f"@keyframes hero-{name} {{ 0%, {at}% {{ transform: translate({p[0][0]}px, {p[0][1]}px); opacity: 0; }} " + " ".join(
            f"{k + (.6 if n == 0 else 0):.1f}% {{ transform: translate({x}px, {y}px); opacity: 1; }}" for n, (k, x, y) in enumerate(spot)) + f" {to + 1}%, 100% {{ transform: translate({p[-1][0]}px, {p[-1][1]}px); opacity: 0; }} }}\n#hero .{name} {{ animation-name: hero-{name}; }}\n"
    return css


HERO_SVG = ('<svg viewBox="0 0 1344 1376" aria-hidden="true">' + "".join(f'<circle class="dot {n}" r="11"/>' for n in HERO_WAYS)
            + '<g class="glow">' + "".join(f'<circle cx="{x}" cy="{y}" r="22"/><circle class="in" cx="{x}" cy="{y}" r="9"/>' for x, y in HERO_NODES) + "</g></svg>")

# The video playlists (owner, 2026-12-26: "Add video playlists in the landing page"). A poster is 1920 wide and about 170 KB; a card shows
# it 240 wide, so it gets a small copy. Its name has the hash of the poster, so a new film brings a new address and no old picture stays.
FILM_OF = {c["lid"]: c for c in FILMS}
THUMBS = pathlib.Path(os.environ.get("AFZ_OUT", WEB)) / "home/thumbs"


def thumb(lid):
    slug = FILM_OF[lid]["slug"]; src = WEB / "lessons" / lid / f"video/{slug}.jpg"
    if not shutil.which("cwebp"): return f"/lessons/{lid}/video/{slug}.jpg"
    name = f"{lid}-{hashlib.sha1(src.read_bytes()).hexdigest()[:10]}.webp"; out = THUMBS / name
    if not out.exists():
        THUMBS.mkdir(parents=True, exist_ok=True)
        subprocess.run(["cwebp", "-quiet", "-q", "76", "-resize", "560", "0", str(src), "-o", str(out)], check=True)
    KEPT.add(name)
    return f"/home/thumbs/{name}"


KEPT = set()   # the pictures of this build; the others are old and go away at the end
mmss = lambda s: f"{int(s) // 60}:{int(s) % 60:02d}"


def span(secs):
    m = round(secs / 60)
    return f"{m} min" if m < 60 else f"{m // 60} h" + (f" {m % 60} min" if m % 60 else "")


def film_card(lid):
    title = C["lessons"].get(lid, {}).get("title", lid)
    return (f'<li><a class="vc" href="/core/#{lid}" data-v="{e(FILM_OF[lid]["slug"])}"><span class="vc__pic"><img src="{thumb(lid)}" width="560" height="315" loading="lazy" decoding="async" alt="">'
            f'<span class="vc__len">{mmss(FILM_SECS[lid])}</span></span><b>{e(title)}</b></a></li>')


def list_card(w, no):
    lids = [l for l in w["lessons"] if l in FILM_OF]
    if not lids: return ""
    n = f"{len(lids)} video{'' if len(lids) == 1 else 's'}"
    return (f'<li><a class="vc vc--pl" href="/concepts/#{lids[0]}" data-vs="{e(" ".join(FILM_OF[l]["slug"] for l in lids))}"><span class="vc__pic"><img src="{thumb(lids[0])}" width="560" height="315" loading="lazy" decoding="async" alt="">'
            f'<span class="vc__len">{PL_IC}{n}</span></span><b>{e(w["title"])}</b><small>Section {no} · {span(sum(FILM_SECS[l] for l in lids))}</small></a></li>')


PL_IC = '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 2.5h10M1 6h5.5M1 9.5h5.5M8.6 5.4v4.8l3-2.4z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
ROW_BTNS = ''.join(f'<button class="o-btn o-btn--icon vl__go" type="button" data-row="{d}" aria-label="{t}" title="{t}" hidden><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="{p}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'
                   for d, t, p in ((-1, "Back", "M11 4 6 9l5 5"), (1, "More", "M7 4l5 5-5 5")))


def video_rows():
    def row(key, title, facts, url, play, cards):
        return (f'<div class="vl" id="vl-{key}"><div class="vl__head"><h3>{title}</h3><span class="vl__n">{facts}</span><span class="vl__seen" hidden></span>'
                f'<span class="vl__btns">{ROW_BTNS}<a class="ido-btn" href="{url}"><svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.8v16.4L20 12z" fill="currentColor"/></svg>{play}</a></span></div><ol class="vl__row" tabindex="-1">{cards}</ol></div>')
    return (row("core", "Core videos", f"{len(CORE_LIDS)} videos · about {core_hours}", "/core/", "Play the core videos", "".join(film_card(l) for l in CORE_LIDS))
            + row("all", "All lesson videos", f"{n_videos} videos · about {video_hours} hours", "/concepts/", "Play all videos",
                  "".join(list_card(w, i + 1) for i, w in enumerate(CORE)) + "".join(list_card(w, w.get("letter", "A")) for w in APPX)))


# The rows: the two arrows move a row by most of its width (they show where a mouse is and the row is wider than the page), and a video
# that this browser watched to its end gets a check, from the same record as the panel above.
VIDEOS_JS = r"""
(function () {
  var T = window.afzTrack, box = document.getElementById('videos'); if (!box) return;
  [].forEach.call(box.querySelectorAll('.vl'), function (v) {
    var row = v.querySelector('.vl__row'), go = v.querySelectorAll('.vl__go');
    function sync() {
      var more = row.scrollWidth - row.clientWidth, x = row.scrollLeft;
      go[0].hidden = go[1].hidden = more < 8; go[0].disabled = x < 4; go[1].disabled = x > more - 4;
    }
    [].forEach.call(go, function (b) { b.addEventListener('click', function () { row.scrollBy({ left: +b.dataset.row * row.clientWidth * .85, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }); });
    row.addEventListener('scroll', sync, { passive: true }); window.addEventListener('resize', sync); sync();
  });
  function paint() {
    var all = 0, done = 0;
    [].forEach.call(box.querySelectorAll('.vc'), function (a) {
      var ids = (a.dataset.v || a.dataset.vs).split(' '), n = T.count('videos', ids); a.classList.toggle('is-seen', n === ids.length);
      if (a.dataset.v) { all++; done += n; }
    });
    var s = box.querySelector('#vl-core .vl__seen'); s.hidden = !done; s.textContent = done + ' of ' + all + ' watched';
  }
  if (T) { paint(); T.on(paint); }
})();
"""

HOW = [("Look", "The lesson diagram tells the story, step by step"), ("Watch", "One video with chapters"),
       ("Read", "Short parts, each with a Try it box"), ("Listen", "The whole lesson as audio"), ("Practice", "A task, three checks and a recap")]
HOW_LIST = "".join(f'<li><span class="how__n">{i + 1}</span><b>{t}</b><span>{d}</span></li>' for i, (t, d) in enumerate(HOW))

# The first button: "Continue: <title>" when this browser knows the last lesson opened, else the first lesson.
# It runs right after the button (track.js is in <head>), so the right words show from the first paint.
RESUME_JS = r"""
(function () {
  var b = document.getElementById('resume'), L = window.AFZ_LESSONS || {};
  window.afzResume = function () {
    var last = window.afzTrack && afzTrack.last(), x = last && L[last.lid];
    if (x) { b.textContent = 'Continue: ' + x[0]; b.href = x[1]; b.classList.add('is-resume'); }
    else { b.textContent = 'Start with section 1'; b.href = '/lessons/w00s/'; b.classList.remove('is-resume'); }
  };
  window.afzResume();
})();
"""

# The progress panel. It paints right after its markup from this browser's copy of the progress (track.js is in <head>),
# so a learner with progress sees it from the first paint; PAGE_JS paints it again after ready and on each change.
PANEL_JS = r"""
(function () {
  var S = window.AFZ_SECTIONS, M = window.AFZ_MEDIA, T = window.afzTrack;
  var $ = function (id) { return document.getElementById(id); }, panel = $('progress'), segs = panel.querySelectorAll('.pp__seg');
  var share = function (d, n) { if (!n) return 0; var p = Math.round(100 * d / n); return d && !p ? 1 : (d < n && p === 100 ? 99 : p); };
  function bar(el, d, n) {
    var p = n ? 100 * d / n : 0; el.style.width = p + '%'; el.classList.toggle('is-part', p > 0 && p < 100);
    el.parentNode.setAttribute('aria-valuenow', String(d)); el.parentNode.setAttribute('aria-valuemax', String(n));
  }
  function paint() {
    var last = T.last(), here = -1, core = [0, 0], appx = [0, 0];
    S.forEach(function (s, i) {
      var n = s.l.length, d = s.l.filter(function (l) { return T.lessonDone(l); }).length, p = n ? 100 * d / n : 0, a = segs[i];
      var t = s.a ? appx : core; t[0] += n; t[1] += d;
      if (last && s.l.indexOf(last.lid) >= 0) here = i;
      a.firstChild.style.setProperty('--p', p + '%');
      a.classList.toggle('is-part', p > 0 && p < 100); a.classList.toggle('is-full', n > 0 && d === n);
      a.setAttribute('aria-label', (s.a ? s.lab : 'Section ' + s.n) + ', ' + s.t + ': ' + d + ' of ' + n + ' lessons done');
      a.title = (s.a ? s.lab : 'Section ' + s.n) + ': ' + s.t + ' · ' + d + ' of ' + n + ' done';
    });
    [].forEach.call(segs, function (a, i) {
      a.classList.toggle('is-here', i === here);
      if (i === here) { a.setAttribute('aria-current', 'step'); a.setAttribute('aria-label', a.getAttribute('aria-label') + ', you are here'); }
      else a.removeAttribute('aria-current');
    });
    var v = T.count('videos', M.v), au = T.count('audio', M.a), done = core[1] + appx[1];
    // the lessons that the learner marked as not clear, in course order
    var again = [], W = window.AFZ_LESSONS || {};
    S.forEach(function (s) { s.l.forEach(function (l) { if (T.clear(l) === 'no' && W[l]) again.push(l); }); });
    panel.hidden = !(done > 0 || v > 0 || au > 0 || here >= 0 || again.length);
    if (panel.hidden) return;
    $('ppPct').textContent = share(core[1], core[0]) + '%';
    $('ppLessons').textContent = core[1] + ' of ' + core[0] + ' lessons done';
    bar($('ppBar'), core[1], core[0]);
    $('ppV').textContent = v + ' of ' + M.v.length; bar($('ppVBar'), v, M.v.length); $('ppVRow').hidden = !M.v.length;
    $('ppA').textContent = au + ' of ' + M.a.length; bar($('ppABar'), au, M.a.length); $('ppARow').hidden = !M.a.length;
    // the audio playlist lives on the lesson pages: open it on the last lesson the learner opened, so that the first
    // button still continues there (a lesson page that is opened becomes the last lesson); with none, on section 1
    var x = last && (window.AFZ_LESSONS || {})[last.lid], pg = x && /^\/(?:lessons|redo)\/[a-z0-9]+\/$/.test(x[1]) ? x[1].replace(/^\/redo\//, '/lessons/') : '/lessons/w00s/';
    $('ppARow').href = pg + '?open=audio';
    var A = panel.querySelector('.pp__a'); if (A) A.hidden = !(appx[1] > 0 || (here >= 0 && S[here].a));
    $('ppHere').textContent = here < 0 ? '' : 'You are here: ' + (S[here].a ? 'the Python appendix' : 'section ' + S[here].n + ', ' + S[here].t);
    $('ppWhere').innerHTML = 'Saved in this browser only. <a href="#your-data">Export or import</a>';
    $('ppNote').hidden = done > 0;
    var pa = $('ppAgain'); pa.hidden = !again.length; pa.textContent = again.length ? 'Not clear yet, read again: ' : '';
    again.forEach(function (l, i) {
      var k = document.createElement('a'); k.href = W[l][1]; k.textContent = W[l][0];
      if (i) pa.appendChild(document.createTextNode(', ')); pa.appendChild(k);
    });
  }
  // a segment opens its section in the course map
  panel.querySelector('.pp__strip').addEventListener('click', function (e) {
    var a = e.target.closest('.pp__seg'), wk = a && document.querySelectorAll('.wk')[+a.dataset.wk];
    if (!wk) return;
    e.preventDefault(); if (window.afzMapView) afzMapView('list'); wk.open = true;
    wk.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    try { history.replaceState(null, '', '#map'); } catch (x) {}
    var s = wk.querySelector('summary'); if (s) s.focus({ preventScroll: true });
  });
  window.afzPanel = { paint: paint };
  paint();
})();
"""

PAGE_JS = r"""
(function () {
  var $ = function (id) { return document.getElementById(id); }, T = window.afzTrack;

  // Progress: a check on each lesson marked done and a bar per section in the map, and the progress panel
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
      var bi = wk.querySelector('.wk-bar i'); bi.style.width = (n ? Math.round(100 * d / n) : 0) + '%'; bi.classList.toggle('is-part', d > 0 && d < n);
      wk.querySelector('.wk-done').textContent = d + ' of ' + n + ' done';
    });
    $('map').classList.toggle('has-progress', any);
    window.afzPanel.paint();
    window.afzResume();
  }
  paint(); T.on(paint); T.ready.then(paint);

  // The loop of the first picture: after the page itself is there
  if (document.readyState === 'complete') window.heroStart(); else window.addEventListener('load', window.heroStart);
})();
"""

# The course map: a row for each section, its lessons, their times and the progress. The short course page uses the same
# rows (sitepages.py reads this text), so the two maps look the same.
MAP_CSS = r"""
.vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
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
.wk-bar { flex: 1; min-width: 36px; height: 8px; border-radius: 5px; background: var(--next-tile); border: 1.2px solid var(--ink-2); overflow: hidden; }
.wk-bar i { display: block; width: 0; height: 100%; background: var(--green); }
.wk-bar i.is-part { box-shadow: 1.3px 0 0 var(--ink); }
.wk-chev { color: var(--muted); transition: transform .2s; transform-origin: 50% 50%; }
.wk[open] .wk-chev { transform: rotate(180deg); }
.wk-list { list-style: none; margin: 0; padding: 6px 16px 12px; display: grid; gap: 2px; border-top: 1px solid var(--line-soft); }
.wk-list a { display: flex; align-items: center; gap: 12px; padding: 7px 8px; border-radius: 8px; text-decoration: none; font-size: calc(13.5px * var(--tz)); }
.wk-list a:hover { background: var(--card-2); }
.li-no { flex: none; display: grid; place-items: center; min-width: 30px; height: 21px; padding: 0 5px; border-radius: 11px; border: 1.2px solid var(--line-strong); font-size: 10.5px; font-weight: 600; color: var(--ink-2); font-variant-numeric: tabular-nums; }
.is-done .li-no { font-size: 0; background: var(--green); border-color: var(--ink); }
.is-done .li-no::after { content: ""; width: 4px; height: 8px; margin-top: -2px; border: solid var(--ink); border-width: 0 1.8px 1.8px 0; transform: rotate(45deg); }
.li-t { flex: 1; min-width: 0; }
a.li-soon { cursor: default; opacity: .6; }
a.li-soon:hover { background: none; }
.li-min { font-size: calc(12px * var(--tz)); color: var(--muted); min-width: 92px; text-align: right; white-space: nowrap; }
.map-total { margin: 14px 0 0; font-size: calc(13px * var(--tz)); color: var(--ink-2); }
@media (max-width: 900px) {
  /* the stage chip, then the title, then the time and the progress (when there is any) */
  .wk summary { grid-template-columns: minmax(0, 1fr) auto 18px; grid-template-areas: "stage stage chev" "title title title" "time prog prog"; row-gap: 4px; }
  .wk-stage { grid-area: stage; } .wk-chev { grid-area: chev; } .wk-t { grid-area: title; } .wk-n { display: none; }
  .wk-time { grid-area: time; white-space: normal; }
  .wk-prog { grid-area: prog; display: none; } .has-progress .wk-prog { display: flex; } .wk-bar { flex: none; width: 120px; }
}
@media (max-width: 640px) {
  .li-min { display: none; }
  .wk-list { padding: 6px 8px 10px; } .wk-list a { gap: 10px; padding: 7px 6px; }
  /* a phone: the time and the progress each take a line */
  .wk summary { grid-template-columns: minmax(0, 1fr) 18px; grid-template-areas: "stage chev" "title title" "time time" "prog prog"; }
}
"""

CSS = r"""
:root { --text-scale: 1.1; --tz: calc(var(--text-scale) / 1.1); }  /* Medium before style.js reads the saved size; --tz is 1 at Medium */
html, body { margin: 0; background: var(--paper); color: var(--ink); }
[data-theme="dark"] { color-scheme: dark; }
* { box-sizing: border-box; }
body { font-family: var(--text-font, Inter, system-ui, sans-serif); line-height: 1.6; }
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
.cta { display: flex; flex-wrap: wrap; gap: 12px; max-width: 420px; margin-bottom: 14px; }
.cta .ido-btn { height: 42px; font-size: 14px; text-decoration: none; justify-content: center; }
.cta .ido-btn--video { gap: 8px; border: 0; background: var(--sheet); } .cta .ido-btn--video:hover { background: var(--hair); }
.cta .ido-btn.is-resume { height: auto; min-height: 42px; max-width: 100%; padding-top: 8px; padding-bottom: 8px; line-height: 1.35; text-align: left; justify-content: flex-start; }
.fine { font-size: calc(12.5px * var(--tz)); color: var(--muted); margin: 0; }
.fine a { color: var(--ink-2); }
.fine--core { font-size: calc(14.5px * var(--tz)); color: var(--ink-2); margin: 0 0 10px; }
.fine--core a { color: var(--ink); }
.herofig { margin: 0; }
#hero { position: relative; aspect-ratio: 1344 / 1376; max-width: 540px; margin: 0 auto; }
#hero img, #hero > svg { position: absolute; display: block; pointer-events: none; } #hero > svg, #hero .scene { left: 0; top: 0; width: 100%; height: 100%; }
#hero .block { left: 35.789%; top: 11.265%; width: 22.470%; height: auto; }
#hero .dot { fill: #55678f; opacity: 0; } #hero .glow { opacity: 0; } #hero .glow circle { fill: #7fe3f7; opacity: .38; } #hero .glow .in { fill: #d9fbff; opacity: 1; stroke: #3fb9d6; stroke-width: 3; }
#hero .block, #hero .dot, #hero .glow { animation: 9s ease-in-out infinite paused; } #hero.is-on .block, #hero.is-on .dot, #hero.is-on .glow { animation-play-state: running; }
#hero .dot { animation-timing-function: linear; } #hero .block { animation-name: hero-block; } #hero .glow { animation-name: hero-glow; }
@keyframes hero-block { 0%, 6% { transform: none; } 20%, 80% { transform: translateY(60%); } 94%, 100% { transform: none; } }
@keyframes hero-glow { 0%, 51% { opacity: 0; } 57%, 70% { opacity: 1; } 77%, 100% { opacity: 0; } }
@@HEROWAYS@@@media (prefers-reduced-motion: reduce) { #hero .block, #hero .dot, #hero .glow { animation: none; } }
#heroPlay { position: absolute; right: 0; bottom: 0; width: 44px; height: 44px; padding: 0; display: grid; place-items: center; border: 0; border-radius: 50%; background: none; color: var(--muted); cursor: pointer; }
#heroPlay[hidden] { display: none; } #heroPlay:hover { color: var(--ink); } #heroPlay:focus-visible { outline: 2px solid var(--ink); outline-offset: -4px; }
#heroPlay svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
#heroPlay .pl, #heroPlay.is-off .pa { display: none; } #heroPlay.is-off .pl { display: inline; }
.herofig figcaption { margin: 10px auto 0; max-width: 30em; font-size: calc(13px * var(--tz)); color: var(--muted); text-align: center; text-wrap: balance; }
/* Your progress: one card under the hero. The fills use the palette's done colour (--green) with an ink edge. */
.pp { padding: 18px 20px 16px; margin: 0 0 22px; }
.pp[hidden], .pp [hidden] { display: none; }
.pp__head { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: 2px 16px; margin-bottom: 12px; }
.pp__head h2 { font-size: 20px; margin: 0; }
.pp__where { font-size: calc(12.5px * var(--tz)); color: var(--muted); }
.pp__top { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 16px 40px; align-items: end; }
.pp__pct { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 12px; margin-bottom: 10px; }
.pp__pct b { font-size: 44px; line-height: 1; font-weight: calc(var(--w-head, 600) + 100); letter-spacing: -.5px; font-variant-numeric: tabular-nums; }
.pp__pct span { font-size: calc(14px * var(--tz)); color: var(--ink-2); }
.pp__bar { height: 9px; border-radius: 6px; border: 1.2px solid var(--ink-2); background: var(--next-tile); overflow: hidden; }
.pp__bar i { display: block; width: 0; height: 100%; background: var(--green); transition: width .45s ease; }
.pp__bar i.is-part { box-shadow: 1.3px 0 0 var(--ink); }
.pp__bar--big { height: 16px; border-radius: 9px; border: 1.4px solid var(--ink); box-shadow: var(--shadow-ghost); }
.pp__more { display: grid; gap: 12px; }
.pp__row { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: baseline; gap: 4px 12px; font-size: calc(13px * var(--tz)); }
.pp__row .pp__bar { grid-column: 1 / -1; }
.pp__lbl { color: var(--ink-2); }
.pp__val { color: var(--muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
/* each count is a link: the lessons to the course map, the videos and the audio to their playlists */
.pp__go { color: inherit; text-decoration: none; border-radius: 6px; }
.pp__pct .pp__go, .pp__nw { white-space: nowrap; }   /* the arrow stays with the last word */
.pp__go:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }
.pp__chev { width: .95em; height: .95em; margin-left: 2px; vertical-align: -.12em; color: var(--ink-2); transition: transform .15s ease; }
.pp__go:hover .pp__chev { transform: translateX(2px); color: var(--ink); }
.pp__go:hover #ppLessons, .pp__go:hover .pp__lbl { color: var(--ink); text-decoration: underline; text-decoration-thickness: 1.2px; text-underline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { .pp__chev { transition: none; } .pp__go:hover .pp__chev { transform: none; } }
.pp__sh { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: 2px 16px; margin: 20px 0 8px; }
.pp__sh .ido-eyebrow { color: var(--ink-2); }
.pp__here { display: flex; align-items: center; gap: 7px; font-size: calc(13px * var(--tz)); color: var(--ink); }
.pp__here:not(:empty)::before { content: ""; flex: none; border: 5px solid transparent; border-top-color: var(--ink); border-bottom: 0; }
.pp__strip { list-style: none; margin: 0; padding: 12px 0 0; display: flex; gap: 6px; }
.pp__strip li { flex: 1 1 0; min-width: 0; }
.pp__strip li.pp__a { flex: 0 0 44px; margin-left: 10px; }
/* a segment: a short bar that fills left to right with the section's done share, and the section number under it */
.pp__seg { display: grid; justify-items: center; gap: 5px; padding: 0 0 2px; border-radius: 8px; text-decoration: none; color: var(--muted); }
.pp__cell { --p: 0%; position: relative; justify-self: stretch; height: 20px; border: 1.2px solid var(--ink-2); border-radius: 6px; box-shadow: var(--shadow-ghost);
  background: linear-gradient(to right, var(--green) var(--p), var(--next-tile) var(--p)); transition: transform .15s; }
.pp__seg.is-part .pp__cell { background: linear-gradient(to right, var(--green) var(--p), var(--ink) var(--p), var(--ink) calc(var(--p) + 1.3px), var(--next-tile) calc(var(--p) + 1.3px)); }
.pp__seg:hover .pp__cell { transform: translateY(-1px); }
.pp__seg:hover .pp__no { color: var(--ink); }
.pp__seg:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
.pp__no { font-size: calc(12.5px * var(--tz)); font-weight: 600; line-height: 1.2; font-variant-numeric: tabular-nums; }
.pp__seg.is-full .pp__cell { border-color: var(--ink); }
.pp__seg.is-full .pp__no { color: var(--ink-2); }
.pp__ck { position: absolute; top: -7px; right: -6px; width: 15px; height: 15px; display: none; }
.pp__ck circle { fill: var(--ink); } .pp__ck path { stroke: var(--paper); }
.pp__seg.is-full .pp__ck { display: block; }
.pp__seg.is-here .pp__cell { border: 2px solid var(--ink); box-shadow: var(--shadow-pop); }
.pp__seg.is-here .pp__cell::before { content: ""; position: absolute; top: -11px; left: 50%; margin-left: -6px; border: 6px solid transparent; border-top-color: var(--ink); border-bottom: 0; }
.pp__seg.is-here .pp__no { color: var(--ink); font-weight: 700; }
.pp__again { margin: 16px 0 0; font-size: calc(14px * var(--tz)); line-height: 1.6; color: var(--ink-2); }
.pp__note { margin: 12px 0 0; font-size: calc(13px * var(--tz)); color: var(--muted); }
.wk { scroll-margin-top: 70px; }
.stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin: 8px 0 48px; }
.stat { padding: 14px 16px; }
.stat b { display: block; font-size: 26px; line-height: 1.2; }
.stat span { font-size: calc(12.5px * var(--tz)); color: var(--muted); }
section { scroll-margin-top: 70px; }
/* the video playlists: two rows of cards that scroll sideways */
#videos { margin-bottom: 52px; }
.vl { margin-top: 26px; }
.vl__head { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 14px; margin-bottom: 6px; }
.vl__head h3 { margin: 0; font-size: 19px; font-weight: calc(var(--w-head, 600) + 60); }
.vl__n, .vl__seen { font-size: calc(13.5px * var(--tz)); color: var(--muted); font-variant-numeric: tabular-nums; }
.vl__seen::before { content: "\2713\00a0"; color: var(--ink); }
.vl__btns { display: flex; align-items: center; gap: 4px; margin-left: auto; }
.vl__btns .ido-btn { gap: 8px; height: 38px; margin-left: 6px; padding: 0 15px 0 12px; border: 0; border-radius: 10px; background: var(--sheet); font-size: 13.5px; text-decoration: none; }
.vl__btns .ido-btn:hover { background: var(--hair); }
.vl__go[hidden] { display: none; } .vl__go:disabled { opacity: .3; cursor: default; }
.vl__row { list-style: none; margin: 0 -22px; padding: 10px 22px 12px; display: grid; grid-auto-flow: column; grid-auto-columns: 240px; gap: 18px; overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x proximity; scroll-padding: 0 22px; scrollbar-width: none; }
.vl__row::-webkit-scrollbar { display: none; }
.vl__row li { min-width: 0; scroll-snap-align: start; }
.vc { display: block; text-decoration: none; color: var(--ink); border-radius: 12px; }
.vc:focus-visible { outline: 2px solid var(--ink); outline-offset: 5px; }
.vc__pic { position: relative; display: block; margin-bottom: 10px; }
.vc__pic img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 12px; background: var(--sheet); outline: 1px solid var(--hair); outline-offset: -1px; }
.vc__len { position: absolute; right: 8px; bottom: 8px; display: inline-flex; align-items: center; gap: 5px; padding: 3px 8px; border-radius: 7px; background: rgb(10 14 26 / .8); color: #fff; font-size: 12px; font-weight: 600; line-height: 1.3; font-variant-numeric: tabular-nums; }
.vc b { display: block; font-size: calc(14.5px * var(--tz)); line-height: 1.35; font-weight: calc(var(--w-head, 600)); text-wrap: pretty; }
.vc small { display: block; margin-top: 3px; font-size: calc(12.5px * var(--tz)); color: var(--muted); }
.vc:hover b { text-decoration: underline; text-decoration-thickness: 1.2px; text-underline-offset: 3px; }
/* a playlist: the edges of two more pictures stand behind the first one */
.vc--pl .vc__pic::before, .vc--pl .vc__pic::after { content: ""; position: absolute; height: 12px; border-radius: 9px 9px 0 0; }
.vc--pl .vc__pic::before { top: -4px; left: 4%; right: 4%; background: color-mix(in srgb, var(--ink) 34%, var(--paper)); }
.vc--pl .vc__pic::after { top: -8px; left: 9%; right: 9%; height: 4px; background: color-mix(in srgb, var(--ink) 18%, var(--paper)); }
.vc--pl .vc__pic img { position: relative; z-index: 1; box-shadow: 0 0 0 2px var(--paper); } .vc--pl .vc__len { z-index: 2; }
/* watched to the end: a check in the corner */
.vc.is-seen .vc__pic img { opacity: .78; }
.vc.is-seen b::before { content: "\2713\00a0"; }
@media (max-width: 640px) { .vl__row { margin: 0 -22px; grid-auto-columns: 224px; gap: 14px; } .vl__btns { margin-left: 0; flex-basis: 100%; } .vl__btns .ido-btn { margin-left: 0; } .vl .vl__go { display: none; } }
h2 { font-size: 26px; margin: 0 0 6px; letter-spacing: -.2px; font-weight: calc(var(--w-head, 600) + 100); }
.sub { color: var(--ink-2); margin: 0 0 18px; font-size: calc(14.5px * var(--tz)); max-width: 46em; }
.tiles { padding: 12px 10px; margin-bottom: 52px; }
.tiles svg { width: 100%; height: auto; display: block; overflow: visible; }
#tilesTall { display: none; max-width: 360px; margin: 0 auto; }
.legend { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 16px; }
.chip { display: inline-flex; align-items: center; height: 24px; padding: 0 10px; border: 1.2px solid #34302b; border-radius: 12px; font-size: 11.5px; font-weight: 600; color: #1d1b18; background: var(--stg); box-shadow: 0 1.5px 0 #34302b; }
/* About: a name at the left, its text at the right; one column on a phone. No card and no rule (Origin). */
#about { margin-top: 56px; }
.about { display: grid; grid-template-columns: 210px minmax(0, 46em); gap: 18px 28px; margin: 18px 0 0; }
.about dt { font-weight: calc(var(--w-head, 600) + 50); font-size: calc(15px * var(--tz)); }
.about dd { margin: 0; color: var(--ink-2); font-size: calc(15px * var(--tz)); line-height: 1.6; }
.pp__where a { color: inherit; }
.pf { display: flex; align-items: center; flex-wrap: wrap; gap: 4px; margin-left: -8px; }
.pf .o-btn:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
.pf [role="status"] { flex: 1 1 240px; min-width: 0; padding-left: 8px; }
.about dt[id] { scroll-margin-top: 70px; }
.about dd p { margin: 0 0 8px; } .about dd p:last-child { margin: 0; }
@media (max-width: 760px) { .about { grid-template-columns: minmax(0, 1fr); gap: 4px; } .about dd { margin-bottom: 16px; } }
footer { border-top: 1px solid var(--line); padding: 22px; text-align: center; font-size: 12.5px; color: var(--muted); }
footer a { color: var(--ink-2); }
@media (max-width: 900px) {
  .hero { grid-template-columns: 1fr; padding-top: 30px; }
  #hero { max-width: 440px; }
  .stats { grid-template-columns: repeat(2, 1fr); }
}
/* the page links need about 900 px beside the brand and the buttons; below that, the hero buttons lead there */
@media (max-width: 900px) { .nav a.hide-s { display: none; } }
@media (max-width: 640px) {
  .stat { padding: 14px 10px; } .stat b { font-size: 23px; white-space: nowrap; }
  /* the progress panel on a phone: one column, and the strip in two rows of 8 */
  .pp { padding: 14px 14px 12px; }
  .pp__top { grid-template-columns: minmax(0, 1fr); }
  .pp__pct b { font-size: 38px; }
  .pp__strip { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 16px 5px; }
  .pp__strip li.pp__a { margin-left: 0; }
  .pp__cell { height: 16px; }
  .top { padding: 0 12px; } .nav { gap: 10px; } .brand { font-size: 13.5px; gap: 8px; }
  #tilesWide { display: none; } #tilesTall { display: block; }
}
@media (max-width: 420px) {
  /* phone: the search, Style and theme buttons share the bar, so the name may take two lines */
  .top { padding: 0 10px; gap: 8px; } .nav { gap: 7px; } .nav .style-wrap { gap: 6px; }
  .brand { gap: 7px; min-width: 0; white-space: normal; line-height: 1.15; } .brand mark { white-space: nowrap; }
}
"""

BRAND = ('<svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 3 25 8.5 14 14 3 8.5Z" fill="#cfe3b2" stroke="#211e1b" stroke-width="1.4" stroke-linejoin="round"/>'
         '<path d="M3 8.5V19.5L14 25V14Z" fill="#cbbae6" stroke="#211e1b" stroke-width="1.4" stroke-linejoin="round"/>'
         '<path d="M25 8.5V19.5L14 25V14Z" fill="#a9c5e8" stroke="#211e1b" stroke-width="1.4" stroke-linejoin="round"/></svg>')
SEARCH_BTN = ('<button class="o-btn o-btn--icon" id="srchBtn" type="button" aria-label="Search the course" title="Search (/)"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">'
              '<circle cx="7.8" cy="7.8" r="5"/><path d="M11.6 11.6 L15.4 15.4"/></svg></button>')
# The lessons icon (owner): the book icon of the playlist pages, here always the first lesson
LESSONS_BTN = ('<a class="o-btn o-btn--icon" id="lsBtn" href="/lessons/w00s/" aria-label="Start the first lesson: Set up your Mac" title="First lesson">'
  '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
  '<path d="M9 4.6 C7.4 3.4 5 3 2.5 3.3 V14 C5 13.7 7.4 14.1 9 15.3 C10.6 14.1 13 13.7 15.5 14 V3.3 C13 3 10.6 3.4 9 4.6 Z"/><path d="M9 4.6 V15.3"/></svg></a>')
# the Origin mark (three isometric axes that meet in an accent dot) and the Origin Style menu, run in the head before the first paint
ORIGIN_MARK = ('<svg width="24" height="24" viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0 0 V-10 M0 0 L8.7 5 M0 0 L-8.7 5" stroke="var(--ink)" stroke-width="1.7" stroke-linecap="round"/>'
               '<circle r="3.6" fill="var(--accent)" stroke="var(--ink)" stroke-width="1.5"/></svg>')
ORIGIN_HEAD = ("try{if(!localStorage.getItem('origin-style-2')&&localStorage.getItem('afz-theme')==='dark')"
               "localStorage.setItem('origin-style-2',JSON.stringify({theme:'dark'}))}catch(e){}\n" + (SITE / "origin-style.js").read_text())
# the Style menu of the lesson pages
STYLEPOP = (SITE / "stylepop.html").read_text().rstrip("\n")

legend = "".join(f'<span class="chip" style="--stg:{col}">{e(name)}</span>' for name, col, _ in STAGES)
js_data = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
video_stat = (f'<div class="ido-card stat"><b>{n_videos}</b><span>videos, about {video_hours} hours in all</span></div>' if n_videos else
              f'<div class="ido-card stat"><b>{len(LIVE & set(LESSONS))}</b><span>lessons with a diagram tour, audio and video</span></div>')

page = f"""<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<script>(function(){{var h=location.hash.slice(1),i=h.split(/[^a-z0-9]/)[0];if(/^(w\\d{{2}}d\\d{{1,2}}|w00s?)$/.test(i)||{json.dumps(sorted(l for l in LIVE if l.startswith('pyd')))}.indexOf(i)>=0)location.replace('/lessons/'+i+'/');
}})();</script>
<script>{ORIGIN_HEAD}</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AI Engineer, from zero</title>
<meta name="description" content="A course for backend engineers: one lesson a day on models, RAG, evals, agents and shipping, with diagrams, audio and video.">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" href="/icons/app-180.png">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%22-12 -12 24 24%22%3E%3Cpath d=%22M0 0V-10M0 0 8.7 5M0 0-8.7 5%22 stroke=%22%2317233F%22 stroke-width=%222%22 stroke-linecap=%22round%22/%3E%3Ccircle r=%224.2%22 fill=%22%23F5B400%22 stroke=%22%2317233F%22 stroke-width=%221.6%22/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=JetBrains+Mono:ital,wght@0,400..800;1,400&family=Playpen+Sans:wght@100..800&display=swap">
<style>{(SITE / "ds.css").read_text()}
{(SITE / "style.css").read_text()}
{CSS.replace('@@HEROWAYS@@', hero_ways())}{MAP_CSS}
{(SITE / "origin.css").read_text()}
{(SITE / "origin-site.css").read_text()}
{roadmap.CSS}</style>
<script>{(SITE / "track.js").read_text()}</script>
<script>window.AFZ_LESSONS = {js_data(LESSONS)};
window.AFZ_SECTIONS = {js_data([dict(n=s["n"], t=s["t"], l=s["l"], a=s["a"], lab=s.get("lab", "")) for s in SECS])};
window.AFZ_MEDIA = {js_data(dict(v=VIDEO_SLUGS, a=AUDIO_LIDS))};</script>
</head>
<body>
<header class="top o-top" id="top">
  <a class="o-brand" href="/">{ORIGIN_MARK}<span>AI Engineer, <i>from zero</i></span></a>
  <span class="o-top__sp"></span>
  <nav class="nav" aria-label="Main">
    <a class="hide-s" href="#videos">Videos</a>
    <a class="hide-s" href="#how">How a lesson works</a>
    <a class="hide-s" href="#map">Course map</a>
    <a class="hide-s" href="/route/">Short course</a>
    <a class="hide-s" href="#about">About</a>
  </nav>
  {LESSONS_BTN}
  {SEARCH_BTN}
{STYLEPOP}
</header>
<script>{(SITE / "bundle.js").read_text()}</script>
<script>{(SITE / "library.js").read_text()}</script>
<script>{(SITE / "characters.js").read_text()}</script>
<script>{(SITE / "origin.js").read_text()}</script>
<script>{(SITE / "style.js").read_text()}</script>
<script>afzStyle.init();</script>
<main>
  <section class="hero" aria-label="About the course">
    <div>
      <span class="ido-eyebrow">For backend engineers</span>
      <h1>AI Engineer, <mark>from zero</mark></h1>
      <p class="lead">You already build backends. This course teaches the AI part, one lesson a day. You learn how models work, how to call them from code, how to give them your data, how to test them and how to ship them.</p>
      <div class="cta">
        <a class="ido-btn ido-btn--pop" id="resume" href="/lessons/w00s/">Start with section 1</a>
        <a class="ido-btn ido-btn--video" href="/core/"><svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.8v16.4L20 12z" fill="currentColor"/></svg>Watch the videos</a>
        <a class="ido-btn ido-btn--ghost" href="#map">See the course map</a>
        <a class="ido-btn ido-btn--ghost" href="/route/">Short course</a>
      </div>
<script>{RESUME_JS}</script>
      <p class="fine fine--core">Not sure yet? Watch the <a href="/core/">{len(CORE_LIDS)} core videos</a> first. They take about {core_hours}.</p>
      <p class="fine">Every lesson is free to all. You do not need an account. The labs need a computer that can run a local model, with {NEED["memory"]} of free memory and {NEED["disk"]} of disk space. A Mac is the tested path: see <a href="#labs-need">what the labs need</a>. If Python is new to you, start with <a href="/lessons/pyd1/">the Python appendix</a>.</p>
    </div>
    <figure class="herofig">
      <div id="hero"><img class="scene" src="{hero_file('scene')}" width="1344" height="1376" fetchpriority="high" decoding="async" alt="A developer at a desk puts a block on top of an app. Thin lines join the app to papers, a database and an AI chip.">{HERO_SVG}<img class="block" src="{hero_file('block')}" width="302" height="210" decoding="async" alt="">
        <button type="button" id="heroPlay" aria-label="Pause the picture" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path class="pa" d="M8 5.5v13M16 5.5v13"/><path class="pl" d="M8 5.2v13.6L19 12z"/></svg></button></div>
      <figcaption>Your data, your code and a model become one app. You add one block with each section.</figcaption>
    </figure>
  </section>

  <section class="ido-card pp" id="progress" aria-labelledby="pp-h" hidden>
    <div class="pp__head"><h2 id="pp-h">Your progress</h2><span class="pp__where" id="ppWhere"></span></div>
    <div class="pp__top">
      <div>
        <div class="pp__pct"><b id="ppPct">0%</b><a class="pp__go" href="#map"><span id="ppLessons">0 of {n_lessons} lessons done</span>{CHEV}<span class="vh">, open the course map</span></a></div>
        <div class="pp__bar pp__bar--big" role="progressbar" aria-label="Lessons done" aria-valuemin="0" aria-valuemax="{n_lessons}" aria-valuenow="0"><i id="ppBar"></i></div>
      </div>
      <div class="pp__more">
        <a class="pp__row pp__go" id="ppVRow" href="/concepts/"><span class="pp__lbl">Lesson videos <span class="pp__nw">watched{CHEV}</span></span> <span class="pp__val" id="ppV">0 of {len(VIDEO_SLUGS)}</span><span class="vh">, open the lesson videos</span>
          <div class="pp__bar" aria-hidden="true"><i id="ppVBar"></i></div></a>
        <a class="pp__row pp__go" id="ppARow" href="/lessons/w00s/?open=audio"><span class="pp__lbl">Audio lessons listened <span class="pp__nw">to{CHEV}</span></span> <span class="pp__val" id="ppA">0 of {len(AUDIO_LIDS)}</span><span class="vh">, open the audio playlist</span>
          <div class="pp__bar" aria-hidden="true"><i id="ppABar"></i></div></a>
      </div>
    </div>
    <p class="pp__again" id="ppAgain" hidden></p>
    <div class="pp__sh"><span class="ido-eyebrow">Sections</span><span class="pp__here" id="ppHere"></span></div>
    <ol class="pp__strip" aria-label="Sections, with the share of lessons done">{strip_items()}</ol>
    <p class="pp__note" id="ppNote">Mark a lesson done at its end, and your progress shows here.</p>
  </section>
<script>{PANEL_JS}</script>

  <div class="stats">
    <div class="ido-card stat"><b>{n_sections}</b><span>sections, plus a Python appendix</span></div>
    <div class="ido-card stat"><b>{n_lessons}</b><span>lessons, one a day</span></div>
    {video_stat}
    <div class="ido-card stat"><b>{hours[0]} to {hours[1]}</b><span>hours in all: text, labs, tasks and videos</span></div>
  </div>

  <section id="videos" aria-labelledby="videos-h">
    <h2 id="videos-h">Video playlists</h2>
    <p class="sub">Each lesson has one video with chapters. Watch the core videos first, or open the playlist of one section.</p>
    {video_rows()}
  </section>
<script>{VIDEOS_JS}</script>

  <section id="how" aria-labelledby="how-h">
    <h2 id="how-h">How a lesson works</h2>
    <p class="sub">Most lessons have these five things. The same voice speaks in the diagram, the video and the Listen track.</p>
    <ol class="how">{HOW_LIST}</ol>
  </section>

  <section id="map" aria-labelledby="map-h">
    <h2 id="map-h">The course map</h2>
    <p class="sub">The roadmap shows the sections in course order. The lessons of a section are on its two sides. Select a lesson to open it. The list shows the time of each section.</p>
    <div class="legend" aria-label="Stages">{legend}</div>
    {roadmap.view(roadmap.roadmap(road_items(), "Roadmap of the full course"), f'''<div class="map">
{week_rows()}
    </div>''', ROUTE_LINKS)}
    <p class="map-total">In all: {hours[0]} to {hours[1]} hours over {days_txt(n_lessons)}. {APPX_TIME} Each time is an estimate from the length of the text, the steps of the labs and the task, the questions and the videos. Your own time can be different.</p>
  </section>

  <section id="about" aria-labelledby="about-h">
    <h2 id="about-h">About this course</h2>
    <dl class="about">
      <dt id="labs-need">What the labs need</dt>
      <dd><p>The labs need a computer that can run a local model. The model runs on your own computer, so you need no API key.</p>
        <p>Memory: {NEED["memory"]} while the labs run. The chat model uses {NEED["chat_memory"]} of it. Disk: {NEED["disk"]}. The two models use {NEED["models_disk"]}, the Python libraries {NEED["libraries_disk"]} and the Postgres image {NEED["postgres_disk"]}. Your apps and the other containers need more space.</p>
        <p>Some labs also use a larger model, <code>{NEED["larger_model"]}</code>. It needs {NEED["larger_disk"]} more disk space, and {NEED["larger_memory"]} of memory while it runs.</p>
        <p>The tested path is a Mac with Apple Silicon and macOS 14 or newer. These numbers come from a Mac with {NEED["test_mac"]} of memory. On Linux, or on Windows with WSL, the labs run in a dev container. It needs about 17 GB of disk, and its model runs on the CPU, so it is slower. The course tested it in Docker on the test Mac. It has no test on a Linux computer or on Windows yet. The <a href="/lessons/w00s/">setup lesson</a> has the steps.</p></dd>
      <dt id="your-data">Your data</dt>
      <dd><p>The site keeps no data about you. This browser keeps your progress, your answers about clear lessons, your highlights and your style in its local storage, so another browser or device starts from zero.</p>
        <p>To move your progress, your answers and your highlights, export them to a file here. Then import the file in the other browser. An import adds to the marks that are there. The file stays with you.</p>
        <p class="pf"><button class="o-btn o-btn--icon" type="button" id="pfOut" aria-label="Export your progress to a file" title="Export your progress"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3"/><path d="m7 10 5 5 5-5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/></svg></button><button class="o-btn o-btn--icon" type="button" id="pfIn" aria-label="Import your progress from a file" title="Import your progress"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/></svg></button><input type="file" id="pfFile" accept=".json,application/json" aria-label="Progress file" hidden><span id="pfSay" role="status"></span></p>
        <p>If you clear the site data, that record is deleted. The pages load their fonts from Google Fonts, so your browser asks Google for the font files.</p></dd>
      <dt>The voice and the code</dt>
      <dd>A synthetic voice reads the tours, the Listen tracks and the videos. The code for the labs is in a <a href="{SPJ["repo"]}">public repository</a>.</dd>
      <dt>Questions and problems</dt>
      <dd><p><a href="{SPJ["ask"]}">Ask a question</a> in the course discussions, so other learners can find the answer too. <a href="{SPJ["report"]}">Report a problem</a> when a step does not work, a fact is wrong or a link is broken.</p>
        <p>Do not paste API keys, passwords or personal data in a question or a report.</p></dd>
      <dt>Facts</dt>
      <dd>Each lesson shows at its end the month when its facts were last checked. Products and prices change, so check the provider's own page before you depend on a number.</dd>
      <dt>Licence</dt>
      <dd><p>The code in the labs and in the lessons uses the MIT licence. The lesson text uses <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>: you can share and adapt it for non-commercial use, if you name this course, link to it, and share your version under the same licence.</p>
        <p>The audio, the videos and the diagrams are not open for reuse. All rights are reserved.</p></dd>
    </dl>
  </section>
</main>
<footer>
  <a href="/">AI Engineer, <span class="afz-zero">from zero</span></a> · <a href="/route/">Short course</a> · <a href="/glossary/">Glossary</a> · <a href="/review/">Project review</a> · <a href="{SPJ["ask"]}">Ask a question</a> · Facts checked: {e(SPJ["facts_checked"])}
</footer>
<script>{HERO_JS}</script>
<script>{(SITE / "search.js").read_text()}</script>
<script>{PAGE_JS}</script>
<script>{(SITE / "progressfile.js").read_text()}</script>
<script>{roadmap.JS}</script>
</body>
</html>
"""
out = pathlib.Path(os.environ.get("AFZ_OUT", WEB)) / "home/index.html"
out.parent.mkdir(parents=True, exist_ok=True)
out.parent.mkdir(exist_ok=True)
out.write_text(page)
for f in THUMBS.glob("*.webp") if THUMBS.exists() else ():   # the picture of a film that is not there any more
    if f.name not in KEPT: f.unlink()
print(f"landing: {out.relative_to(REPO) if out.is_relative_to(REPO) else out} ({n_lessons} lessons in {n_sections} sections and {len(appx_lids)} in the appendix, "
      f"{len(LESSONS)} in the map; {hours[0]} to {hours[1]} hours; {n_videos} videos, {len(AUDIO_LIDS)} Listen tracks)")
