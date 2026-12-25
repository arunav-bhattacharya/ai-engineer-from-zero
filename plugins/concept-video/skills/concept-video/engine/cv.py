#!/usr/bin/env python3
"""Concept video, one command for all steps.   python3 cv.py FOLDER STAGE [STAGE ...]

FOLDER holds the source of one video: story.json (the storyboard and the words), scenes*.js (the pictures), and maybe
parts*.js (drawings and layouts that only this video uses).

  new        make FOLDER with a story.json and a scenes.js to fill in
  text       check the words and write STORYBOARD.md (length, long sentences, words that the voice reads badly)
  takes      give each step the old take that has its words, also when the step moved (voice does this first)
  voice      record the voice, one take for each step, and cut it into sentences
  time       set the pace, find the time of each word, build the deck, add a pause where a picture needs it
  build      build the deck again after a change in the pictures
  look A,B   stills of "step.sentence", for example  look 2.1,2.4  or  look 3  or  look all   -> look.png
  motion S,FROM,TO[,FPS]   frames of step S between two times in seconds, on the clock of the film, without a render   -> motion.png
  pdf        the storyboard as a PDF: the last state of each step and its words, before any voice   -> storyboard.pdf
  check      errors, objects that come late, overlaps, small text, the frame edge, labels on the edge of a room
  empty      cards that stand empty for more than 6 seconds (before the render)
  render [N,N]   the clean video (captions stay in the .vtt file); with step numbers, only those steps again
  review [N,N]   the same, with the captions in the picture, to send to a person
  frames     a sheet of frames of the finished video, one for each 4 seconds
  listen     the finished sound against the words: missing words, pauses, levels
  publish    MP4 under the size limit, .vtt, poster and .json into the folder "publish" of cv.json
  objects    a sheet of all 3D objects with their names -> objects.png
  doctor     what this computer has, and what is missing;   setup   install what is missing (it downloads: ask first)

Settings: cv.json in FOLDER or in a folder above it, then ~/.config/concept-video/cv.json. See references/setup.md."""
import fcntl, glob, hashlib, html, json, os, pathlib, re, shutil, subprocess, sys, tempfile, time
from concurrent.futures import ThreadPoolExecutor

E = pathlib.Path(__file__).resolve().parent
LEAD, GAP, TAIL = .8, .7, 1.4      # seconds: before the first sentence of a step, between sentences, after the last one. The same as in video/render.mjs
HOME = pathlib.Path.home(); CACHE = HOME / ".cache/concept-video"
BASE = {"pace": 212, "slowest": .84, "fastest": 1.12, "voice": "algieba", "work": "", "publish": "", "limit_mb": 48, "jobs": 6, "fps": 30, "locks": str(CACHE),
        "python": {"voice": str(CACHE / "venv/bin/python"), "hear": str(CACHE / "venv/bin/python"), "score": str(CACHE / "venv/bin/python")},
        "node_modules": str(CACHE / "node_modules"), "refs": "", "shared": [], "avoid": "", "say": {}, "font": "Open Runde", "weight": "full", "straight": True, "page": "#FFFFFF"}
WARM = "#FBFAF7"      # the page colour that is written in the drawings; build() puts the real one in its place
# the weights of a font that Google Fonts has only in fixed steps; all others come as one range
STEPS_OF = {"Livvic": "400;500;600;700"}
# fonts that Google Fonts does not have. Open Runde is free (OFL 1.1) and comes from a pinned address. The two Apple fonts come from this Mac, for a private try only: their license permits only mock-ups of apps
# for Apple systems, so do not publish a film or a page with them, and never copy a font file into a repo
RUNDE = "https://cdn.jsdelivr.net/gh/lauridskern/open-runde@v1.0.1/src/web/OpenRunde-"
LOCAL = {"Open Runde": {"100 474": RUNDE + "Regular.woff2", "475 599": RUNDE + "Medium.woff2", "600 679": RUNDE + "Semibold.woff2", "680 900": RUNDE + "Bold.woff2"},
         "SF Pro": {"100 900": "SF-Pro.ttf"}, "SF Pro Rounded": {"100 474": "SF-Pro-Rounded-Regular.otf", "475 599": "SF-Pro-Rounded-Medium.otf", "600 679": "SF-Pro-Rounded-Semibold.otf", "680 900": "SF-Pro-Rounded-Bold.otf"}}
# a page without warm paper: the few warm greys of the style become cool ones, or they look dirty next to white
COOL = {"#E1DED7": "#E3E7EF", "#E3E0D9": "#DFE4ED", "#F0EDE6": "#EFF2F7", "#F4F1EB": "#F5F7FA", "stroke:#D5D9E2": "stroke:#C9D1DF"}
SAY = {"AI": "A I", "API": "A P I", "APIs": "A P I s", "LLM": "L L M", "LLMs": "L L Ms", "HTTP": "H T T P", "JSON-RPC": "JSON R P C", "GPU": "G P U", "CPU": "C P U", "URL": "U R L", "SDK": "S D K", "RAG": "rag", "KV": "K V"}
NM = os.environ.get("CV_WORK")     # another work folder, to try something beside the real one


def config(folder):
    c = json.loads(json.dumps(BASE)); found = None
    for d in [folder, *folder.parents]:
        if (d / "cv.json").exists(): found = d / "cv.json"; break
    if not found and (HOME / ".config/concept-video/cv.json").exists(): found = HOME / ".config/concept-video/cv.json"
    if found:
        for k, v in json.loads(found.read_text()).items(): c[k] = {**c[k], **v} if isinstance(v, dict) else v
    c["_at"] = found.parent if found else folder
    c["python"] = {k: os.path.expanduser(v) for k, v in c["python"].items()}
    for k in ("node_modules", "locks", "refs"): c[k] = os.path.expanduser(c[k])
    return c


def sh(*a, **k): return subprocess.run([str(x) for x in a], check=True, capture_output=True, text=True, **k).stdout
def say(t, words): t = re.sub("[“”]", "", t); return re.sub(r"(?<![A-Za-z0-9-])(" + "|".join(sorted(map(re.escape, words), key=len, reverse=True)) + r")(?![A-Za-z0-9-])", lambda m: words[m.group(1)], t)
def lid(t): return hashlib.sha256(t.encode()).hexdigest()[:12]      # the name of a sentence clip (video/media.mjs)
def seconds(p, s=None): return float(sh("ffprobe", "-v", "error", *(["-select_streams", s, "-show_entries", "stream=duration"] if s else ["-show_entries", "format=duration"]), "-of", "csv=p=0", p))
def clock(t): return f"{int(t // 60)}:{int(t % 60):02d}"


def lock(name, n=1):
    """One of n places. The heavy steps of all sessions on this computer share them, so they never run on top of each other.
    First come, first served: who waits holds a ticket (a file with its own lock), and only the oldest ticket may take a free place. A ticket of a dead process has no lock, and it goes away."""
    d = pathlib.Path(C["locks"]); d.mkdir(parents=True, exist_ok=True); tick = None; mine = ""
    def older():      # does somebody wait longer than I do?
        for t in sorted(d.glob(f"{name}.q-*")):
            if t.name == mine: return False
            try: g = open(t, "r+")
            except FileNotFoundError: continue
            try: fcntl.flock(g, fcntl.LOCK_EX | fcntl.LOCK_NB); t.unlink(missing_ok=True)
            except BlockingIOError: return True
            finally: g.close()
        return False
    while True:
        if not older():
            for i in range(n):
                f = open(d / (f"{name}.lock" if n == 1 else f"{name}-{i + 1}.lock"), "a")
                try: fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB)
                except BlockingIOError: f.close(); continue
                if tick: (d / mine).unlink(missing_ok=True); tick.close()
                return f
        if not tick:
            print(f"  waiting for {name}", flush=True); mine = f"{name}.q-{time.time():.3f}-{os.getpid()}"
            tick = open(d / mine, "w"); fcntl.flock(tick, fcntl.LOCK_EX)
        time.sleep(3)


def eyes(): return lock("eyes", int(os.environ.get("CV_EYES", 4)))      # look and check: some at a time, or the browsers of many videos stop the computer


def node(*a):
    r = subprocess.run(["node", *map(str, a)], capture_output=True, text=True, env={**os.environ, "NODE_PATH": C["node_modules"]})
    out = (r.stdout + ("" if r.returncode == 0 else r.stderr)).strip()
    return r.returncode, out


# ---------------------------------------------------------------- the words
def text():
    """The rules of the narration that a program can check. It prints CHECK lines; STORYBOARD.md is for the person."""
    bad = re.compile(r"\b(here is|there is|here's|there's|week \d+|day \d+|lesson \d+|let us|would|could|might|should|has been|have been|etc)\b|n't\b|\b\w+ing\b" + (f"|{C['avoid']}" if C["avoid"] else ""), re.I)
    fine = {"nothing", "missing", "something", "anything", "everything", "during", "building", "billing", "string", "thing", "king", "ring", "morning", "evening", "meaning", "spring", "bring", "setting", "warning", "ceiling"} | {w.lower() for w in S.get("fine", [])}
    n = 0; T = []
    for i, s in enumerate(STEPS):
        for q, t in enumerate(s["lines"]):
            m = [x.group(0) for x in bad.finditer(t) if x.group(0).lower() not in fine]; why = []
            if len(t.split()) > 20: why.append(f"{len(t.split())} words")
            if len(t) > 98: why.append(f"{len(t)} characters: the caption needs two lines")
            if m: why.append("not in simple English, or bad for the voice: " + ", ".join(m))
            if re.search(r"\d", say(t, WORDS)): why.append("a digit: write the number in words")
            if re.search(r"\b[A-Z] [A-Z][.?]?$", say(t, WORDS)): why.append("spelled letters at the end: the voice swallows them")
            if re.search(r"[—–;]", t): why.append("a dash or a semicolon")
            if why: n += 1; print(f"CHECK {i + 1}.{q + 1} {'; '.join(why)} | {t}")
        T.append(LEAD + TAIL + sum(len(t.split()) for t in s["lines"]) / PACE * 60 + (GAP + .1) * (len(s["lines"]) - 1))
    words = sum(len(t.split()) for s in STEPS for t in s["lines"])
    a = (S.get("view") or {}).get("analogy")
    if a:
        share = 100 * sum(len(t.split()) for s in STEPS[a[0] - 1:a[-1]] for t in s["lines"]) / max(1, words); print(f"the analogy takes {share:.0f}% of the words (10 to 15% is good, 20% at most)")
        if share > 20: n += 1; print(f"CHECK the analogy is too long: {share:.0f}% of the words. A step that puts the real parts on the screen does not count: leave it out of view.analogy")
    print(f"{len(STEPS)} steps, {sum(len(s['lines']) for s in STEPS)} sentences, {words} words, about {clock(sum(T))}, {n} to check")
    o = [f"# {S['title']}: storyboard\n", f"**Claim:** {S['claim']}\n", f"**The idea:** {S.get('idea', '')}\n"]
    if S.get("map"): o += ["| Real thing | In the story |", "|---|---|"] + [f"| {a} | {b} |" for a, b in S["map"]] + [""]
    if S.get("limits"): o += ["## Where the comparison stops\n"] + [f"{i + 1}. {t}" for i, t in enumerate(S["limits"])] + [""]
    o += ["## Steps\n", "| Step | Title | View | About |", "|---|---|---|---|"] + [f"| {i + 1} | {s['title']} | {s.get('shows', '')} | {T[i]:.0f} s |" for i, s in enumerate(STEPS)] + [f"\nTotal: about {clock(sum(T))}.\n"]
    for i, s in enumerate(STEPS): o += [f"### {i + 1}. {s['title']}\n", f"**Picture:** {s.get('picture', '')}\n"] + [f"{q + 1}. {t}" for q, t in enumerate(s["lines"])] + [""]
    (F / "STORYBOARD.md").write_text("\n".join(o))
    return n


# ---------------------------------------------------------------- the voice and the time
def jobs():
    J = []
    for i, s in enumerate(STEPS):
        L = [say(t, WORDS) for t in s["lines"]]; J.append({"id": f"s{i + 1:02d}", "text": " ".join(L), "segs": [{"id": f"s{i + 1:02d}_{k:02d}", "text": t} for k, t in enumerate(L)]})
    (W / "voice").mkdir(parents=True, exist_ok=True); (W / "voice/jobs.json").write_text(json.dumps(J, indent=1)); return J


def refs():
    """The reference clips of the voice: the my-clone-voices skill (a skill folder, or a plugin of the claude.ai account)."""
    tries = [C["refs"], HOME / ".claude/skills/my-clone-voices/refs"] + glob.glob(str(HOME / ".claude/plugins/**/my-clone-voices/refs"), recursive=True) + glob.glob(str(HOME / "Library/Application Support/Claude/local-agent-mode-sessions/*/*/rpm/*/skills/my-clone-voices/refs"))
    return next((pathlib.Path(p) for p in tries if p and (pathlib.Path(p) / f"{C['voice']}.wav").exists()), None)


def takes():
    """A step that moved keeps its voice: the takes are found by their words, not by the number of the step. voice/pool holds
    the takes that no step uses now, so a sentence that comes back needs no new take."""
    J = jobs(); T, G, POOL = W / "voice/takes", W / "voice/segs", W / "voice/pool"; [d.mkdir(parents=True, exist_ok=True) for d in (T, G, POOL)]
    def files(d, g, i): return [d / f"{i}.wav", d / f"{i}.txt", g / f"{i}.json", *sorted(g.glob(f"{i}_*.wav"))]
    for t in sorted(T.glob("s*.txt")):      # every take goes into the pool one time, under a name made of its words
        i, k = t.stem, lid(t.read_text())
        if (T / f"{i}.wav").exists() and not (POOL / f"{k}.wav").exists():
            for f in files(T, G, i):
                if f.exists(): shutil.copy2(f, POOL / f.name.replace(i, k, 1))
    old = new = 0
    for j in J:
        i, k = j["id"], lid(j["text"]); mine = (T / f"{i}.txt").exists() and (T / f"{i}.wav").exists() and (T / f"{i}.txt").read_text() == j["text"]
        if mine: old += 1; continue
        if not (POOL / f"{k}.wav").exists(): new += 1; continue
        for f in files(T, G, i): f.unlink(missing_ok=True)
        for f in files(POOL, POOL, k):
            if f.exists(): shutil.copy2(f, (T if f in (POOL / f"{k}.wav", POOL / f"{k}.txt") else G) / f.name.replace(k, i, 1))
        m = G / f"{i}.json"
        if m.exists(): d = json.loads(m.read_text()); d["segs"] = [x["id"] for x in j["segs"]]; m.write_text(json.dumps(d, indent=1))
        old += 1
    print(f"takes: {old} of {len(J)} steps have their voice, {new} to record", flush=True); return new


def voice():
    J = jobs(); r = refs(); T = W / "voice/takes"; takes()
    later = W / "later.json"      # steps whose words are not approved yet, for example [1, 2]: all other steps get their voice now
    if later.exists() and (no := json.loads(later.read_text())):
        J = [j for j in J if int(j["id"][1:]) not in no]; (W / "voice/jobs.json").write_text(json.dumps(J, indent=1)); print(f"no voice yet for the steps {no}: their words wait for an approval", flush=True)
    old = lambda: all((T / f"{j['id']}.wav").exists() and (T / f"{j['id']}.txt").exists() and (T / f"{j['id']}.txt").read_text() == j["text"] for j in J)      # all takes are there: do not wait for the voice of another video
    if not r: sys.exit(f"no reference clip for the voice {C['voice']}: install the my-clone-voices skill, or set refs in cv.json")
    for k in range(4):
        if not old():
          with lock("machine", int(os.environ.get("CV_VOICES", 1))): subprocess.run([C["python"]["voice"], E / "audio/speak.py", "tts", W / "voice", r, C["voice"]], check=True)
        with lock("asr", C.get("asr", 2)): code = subprocess.run([C["python"]["hear"], E / "audio/align.py", W / "voice/jobs.json", W / "voice/takes", W / "voice/segs"]).returncode
        if code == 0: return
        print(f"  a take was bad, so the voice says it again ({k + 1})", flush=True)
    sys.exit("a take is bad four times: write that sentence in other words")


def clips():
    (W / "clip").mkdir(parents=True, exist_ok=True); pads = json.loads((W / "pads.json").read_text()) if (W / "pads.json").exists() else {}
    more = {f"{i + 1}.{k}": v for i, s in enumerate(STEPS) for k, v in s.get("more", {}).items()}
    for k, v in pads.items(): more[k] = max(more.get(k, 0), v)
    lift = {f"{i + 1}.{k}": v for i, s in enumerate(STEPS) for k, v in s.get("lift", {}).items()}
    (W / "clips.json").write_text(json.dumps({"steps": [s["lines"] for s in STEPS], "beats": [s.get("beat", "SHOW") for s in STEPS], "more": more, "lift": lift, "pace": PACE, "slowest": C["slowest"], "fastest": C["fastest"], "lead": LEAD, "gap": GAP, "tail": TAIL, "slug": SLUG, "title": S["title"]}))
    print(sh(C["python"]["voice"], E / "audio/speak.py", "clips", W).strip(), flush=True)


def times():
    """The time of each word, from the voice. A sentence that has no voice yet, or that changed after its voice, gets an estimate from
    the pace, and draft.json holds the times of the steps, so that `look` and `check` work before the voice is there."""
    tl, wj, q = W / "clip/timeline.json", W / "words.json", 60000 / PACE; old = {}
    if tl.exists() and wj.exists():
        T, R = json.loads(tl.read_text())["scenes"], json.loads(wj.read_text())
        if [[l["text"] for l in s["lines"]] for s in T] == [s["lines"] for s in STEPS]: (W / "draft.json").unlink(missing_ok=True); return wj.read_text()
        old = {l["text"]: r for s, row in zip(T, R) for l, r in zip(s["lines"], row)}
    def est(t): w = re.findall(r"[A-Za-z0-9$.,'’]+", t); return [[re.sub(r"[^a-z0-9]", "", x.lower()), round(i * q)] for i, x in enumerate(w)] + [["$end", round(len(w) * q)]]
    rows = [[old.get(t) or est(t) for t in s["lines"]] for s in STEPS]; at, D = 0, []
    for s, row in zip(STEPS, rows):
        start, L = at, []; at += LEAD
        for t, r in zip(s["lines"], row): L.append({"start": round(at, 3), "end": round(at + r[-1][1] / 1000, 3), "text": t}); at = L[-1]["end"] + GAP
        at = at - GAP + TAIL; D.append({"start": round(start, 3), "end": round(at, 3), "lines": L})
    (W / "draft.json").write_text(json.dumps({"scenes": D})); n = sum(t not in old for s in STEPS for t in s["lines"])
    print(f"  {n} sentences have no voice yet: their word times are an estimate"); return json.dumps(rows)


def font_file(f):
    """A font from an address is kept on this computer after the first time, so a film does not need the network for it."""
    if "://" not in f: return "file:///Library/Fonts/" + f
    d = CACHE / "fonts"; d.mkdir(parents=True, exist_ok=True); p = d / f.rsplit("/", 1)[1]
    if not p.exists():
        import urllib.request
        q = p.with_suffix(f".{os.getpid()}"); q.write_bytes(urllib.request.urlopen(f, timeout=30).read()); os.replace(q, p)
    return p.as_uri()


def build():
    W.mkdir(parents=True, exist_ok=True); js = lambda p: "<script>" + p.read_text().replace("</script", "<\\/script") + "</script>"
    sec = "\n".join(f'<section data-say="{"".join(html.escape(t) + "&#10;" for t in s["lines"])}"></section>' for s in STEPS)      # a line break after each line: a line can have two sentences
    cv = json.dumps({"titles": [s["title"] for s in STEPS], "pace": PACE, "straight": S.get("straight", C["straight"])}, ensure_ascii=False)
    objs = sorted((E / "js").glob("objects-*.js")); own = [C["_at"] / p for p in C["shared"]] + sorted(F.glob("parts*.js")) + sorted(F.glob("scenes*.js"))      # shared: files of the site, for example the cast
    font, page = os.environ.get("CV_FONT") or S.get("font") or C["font"], os.environ.get("CV_PAGE") or S.get("page") or C["page"]
    own_js = {p.resolve() for p in own}
    left = [p.name for p in F.glob('*.js') if p.resolve() not in own_js]
    if left: print(f"  not loaded, only scenes*.js and parts*.js are: {' '.join(left)}", flush=True)
    def look_of(p):      # the font and the page colour are settings of the site (cv.json) or of one video (story.json), or CV_FONT and CV_PAGE for one try
        t = p.read_text().replace("'Nunito'", f"'{font}'").replace('"Nunito"', f'"{font}"')
        if page.upper() != WARM:
            t = t.replace(f"background:{WARM}", f"background:{page}").replace(f"var PAGE = '{WARM}'", f"var PAGE = '{page}'")
            if p.resolve() in own_js: t = re.sub(re.escape(WARM), page, t, flags=re.I)      # a video that wrote the paper colour itself, for example for a box behind a label
            for a, b in COOL.items(): t = t.replace(a, b)
        return t
    # each other font gets the same height of its small letters, so a wide font does not look larger, and the layouts fit
    js2 = lambda p: "<script>" + look_of(p).replace("</script", "<\\/script") + "</script>"
    web = "" if font in LOCAL else f'family={font.replace(" ", "+")}:wght@{STEPS_OF.get(font, "400..900" if font == "Nunito" else "400..800")}&'
    # weight: full = the letters as they are; fine = the same letters in the finer drawing of the browser; light = one step lighter (text regular, labels medium, titles semibold); lighter = both; mix = text as in fine, labels and titles as in lighter. CV_WEIGHT for one try
    weight = os.environ.get("CV_WEIGHT") or S.get("weight") or C["weight"]; files = LOCAL.get(font, {})
    if len(files) == 4: r, m, b, _ = files.values(); step = {"100 599": r, "600 679": m, "680 900": b}; files = {"light": step, "lighter": step, "mix": {"100 474": r, "475 679": m, "680 900": b}}.get(weight, files)
    fine = "html,text,tspan,.sl{-webkit-font-smoothing:antialiased}" if weight in ("fine", "lighter", "mix") else ""
    face = "".join(f"@font-face{{font-family:'{font}';src:url('{font_file(f)}');font-weight:{w}}}" for w, f in files.items())
    (W / "deck.html").write_text(f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>{html.escape(S['title'])}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?{web}family=JetBrains+Mono:wght@500;700&display=swap">
<style>{face}{look_of(E / 'js/deck.css')}{'' if font == 'Nunito' else 'text{font-size-adjust:.5}text.mono{font-size-adjust:none}'}{fine}</style></head><body><div id="stage"></div>{sec}
<script>window.CV={cv};window.TIMES={times()}</script>{js2(E / 'js/pro.js')}{''.join(map(js, objs))}{js2(E / 'js/kit.js')}{js2(E / 'js/skin.js')}{js2(E / 'js/ui.js')}{js2(E / 'js/logos.js')}{js2(E / 'js/work.js')}{js2(E / 'js/hook.js')}{js2(E / 'js/studio.js')}{js2(E / 'js/real.js')}{''.join(map(js2, own))}<script>START()</script></body></html>""")


def timing():
    (W / "pads.json").unlink(missing_ok=True); clips()
    with lock("asr", C.get("asr", 2)): print(sh(C["python"]["hear"], E / "audio/hear.py", "words", W).strip(), flush=True)
    build(); code, out = node(E / "tools.cjs", "fit", W); print(out, flush=True)
    if code: sys.exit(1)
    if json.loads((W / "pads.json").read_text()): clips()


# ---------------------------------------------------------------- the picture
def look(which="all"):
    build(); n = [len(s["lines"]) for s in STEPS]; L = []
    for x in which.split(","):
        if x == "all": L += [(i + 1, k + 1) for i in range(len(n)) for k in range(n[i])]
        elif "." in x: L.append(tuple(map(int, x.split("."))))
        else: L += [(int(x), k + 1) for k in range(n[int(x) - 1])]
    with eyes(): code, out = node(E / "tools.cjs", "stills", W, ",".join(f"{a}.{b}" for a, b in L)); print(out)
    f = [W / f"stills/{a:02d}-{b:02d}.png" for a, b in L]; per = 12
    for q in range(0, len(f), per):
        name = W / ("look.png" if len(f) <= per else f"look-{q // per + 1}.png"); g = [str(x) for x in f[q:q + per] if x.exists()]
        if g: sheet(g, name); print(name)


def motion(spec):
    """to look at a movement before the film: what falls, what crosses a text, what jumps"""
    build(); s, a, z, *f = spec.split(",")
    with eyes(): code, out = node(E / "motion.cjs", W, s, f[0] if f else 8, a, z, W / "motion.png")
    print(out); return int(code != 0)


def pdf():
    build(); font = os.environ.get("CV_FONT") or S.get("font") or C["font"]; n = sum(len(s["lines"]) for s in STEPS)
    o = {"title": S["title"], "sub": f"Storyboard, {len(STEPS)} steps, {n} sentences. Font: {font}", "note": font, "abc": f"{font}<br>ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 $25 @ / ? &ldquo; &rdquo;"}
    with eyes(): code, out = node(E / "tools.cjs", "pdf", W, json.dumps(o)); print(out)
    return code


def sheet(files, out, cols=3, w=853):
    """Pictures side by side, with ffmpeg, so that no other program is necessary."""
    n = len(files); cols = min(cols, n); rows = -(-n // cols); h = round(w * 9 / 16)
    inp = [x for f in files for x in ("-i", f)]; f = "".join(f"[{i}:v]scale={w}:{h},pad={w + 12}:{h + 12}:6:6:gray[t{i}];" for i in range(n))
    lay = "|".join(f"{(i % cols) * (w + 12)}_{(i // cols) * (h + 12)}" for i in range(n))
    sh("ffmpeg", "-v", "error", "-y", *inp, "-filter_complex", f + ("".join(f"[t{i}]" for i in range(n)) + f"xstack=inputs={n}:layout={lay}:fill=gray[o]" if n > 1 else "[t0]copy[o]"), "-map", "[o]", "-frames:v", "1", "-update", "1", out)


def objects():
    own = [str(p) for p in F.glob("parts*.js") if "PRO.K." in p.read_text() or "P.K" in p.read_text()]; code, out = node(E / "tools.cjs", "objects", W, *([",".join(own)] if own else [])); print(out); return code


def check():
    build(); names = ["err", "fade", "check", "edge"]
    with eyes(), ThreadPoolExecutor(4) as ex: R = list(ex.map(lambda t: node(E / "tools.cjs", t, W), names))
    for t, (c, o) in zip(names, R): print(f"[{t}] {o}")
    return sum(c != 0 for c, _ in R)


def empty():
    """cards with nothing in them for more than 6 seconds, and steps that open blank. Do it before the render: a film with such a card must be made again"""
    build()
    with eyes(): r, o = node(E / "empty.cjs", W)
    print(o); return int(r != 0)


def render(only=None, captions=False):
    """Each step is a part of its own, some at the same time. Then the parts, the voice and the score become one file."""
    T = json.loads((W / "clip/timeline.json").read_text()); X = W / ("part-review" if captions else "part"); X.mkdir(exist_ok=True); N = len(STEPS)
    todo = [int(x) - 1 for x in only.split(",")] if only else range(N); out = W / f"{SLUG}{'-review' if captions else ''}.mp4"
    build(); page = (W / "deck.html").read_text()
    for a in ("set(e.detail.scene, e.detail.beat, true)", "set(0, 0, false); window.READY"): assert page.count(a) == 1, a
    def part(i):
        k = iter(range(N)); s = page.replace("set(e.detail.scene, e.detail.beat, true)", f"set({i}, e.detail.beat, true)").replace("set(0, 0, false); window.READY", f"set({i}, 0, false); window.READY")
        s = re.sub(r"<section data-say=.*?</section>\n?", lambda m: m.group(0) if next(k) == i else "", s); (X / f"p{i}.html").write_text(s); t = time.time()
        code, log = node(E / "video/render.mjs", X / f"p{i}.html", X / f"p{i}.mp4", "--voice", W / "clip/lines", "--fps", C["fps"], *(["--captions"] if captions else []))
        if code: raise SystemExit(f"step {i + 1}: {log}")
        v = seconds(X / f"p{i}.mp4", "v")      # picture and voice get one length, so the joins do not move the sound
        sh("ffmpeg", "-v", "error", "-y", "-i", X / f"p{i}.mp4", "-vn", "-af", f"apad,atrim=0:{v:.4f}", "-ar", "48000", "-ac", "1", X / f"a{i}.wav"); sh("ffmpeg", "-v", "error", "-y", "-i", X / f"p{i}.mp4", "-an", "-c", "copy", X / f"v{i}.mp4")
        print(f"  step {i + 1}: {v:.1f} s in {time.time() - t:.0f} s", flush=True)
    with lock("render"):
        t0 = time.time(); score = subprocess.Popen([C["python"]["score"], str(E / "audio/score.py"), str(W / "clip/timeline.json"), str(X / "score.wav"), "cinema", "7"], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
        with ThreadPoolExecutor(int(os.environ.get("CV_JOBS", C["jobs"]))) as ex: list(ex.map(part, sorted(todo, key=lambda i: T["scenes"][i]["start"] - T["scenes"][i]["end"])))
        log = score.communicate()[0]
        if score.returncode: raise SystemExit("score: " + log[-800:])
    for x in "va": (X / f"{x}.txt").write_text("".join(f"file '{x}{i}.{'mp4' if x == 'v' else 'wav'}'\n" for i in range(N)))
    sh("ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", X / "v.txt", "-c", "copy", X / "v.mp4"); sh("ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", X / "a.txt", "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", X / "voice.wav")
    def lufs(p, af=""): return float(re.findall(r"^\s+I:\s+(-?[\d.]+) LUFS", subprocess.run(["ffmpeg", "-hide_banner", "-i", str(p), "-af", af + "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr, re.M)[-1])
    D = seconds(X / "v.mp4"); eq = "equalizer=f=2500:t=q:w=1.2:g=-5"; vl = lufs(X / "voice.wav"); g = vl - 19 - lufs(X / "score.wav", eq + ",")      # the score is 19 dB under the voice
    sh("ffmpeg", "-v", "error", "-y", "-i", X / "v.mp4", "-i", X / "voice.wav", "-i", X / "score.wav", "-filter_complex",
       f"[1:a]aformat=channel_layouts=stereo[v];[2:a]{eq},volume={g:.2f}dB,aresample=48000,apad,atrim=0:{D:.3f},afade=t=in:d=1.2,afade=t=out:st={D - 2.5:.3f}:d=2.5,aformat=channel_layouts=stereo[m];[v][m]amix=inputs=2:duration=first:normalize=0[a]",
       "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", out)
    ts = lambda x: f"{int(x // 3600):02d}:{int(x // 60) % 60:02d}:{x % 60:06.3f}"
    (W / f"{SLUG}.vtt").write_text("WEBVTT\n\n" + "\n\n".join(f"{ts(l['start'])} --> {ts(l['end'])}\n{l['text']}" for s in T["scenes"] for l in s["lines"]) + "\n")
    print(f"{out}: {clock(D)} (timeline {clock(T['duration'])}), {out.stat().st_size / 2 ** 20:.1f} MiB, voice {vl:.1f} LUFS, score {vl - 19:.1f} LUFS, in {time.time() - t0:.0f} s")
    if abs(D - T["duration"]) > 1 + N / 30: sys.exit("the video and the timeline have different lengths: render all steps again")


def film(): return next((p for p in (W / f"{SLUG}.mp4", W / f"{SLUG}-review.mp4") if p.exists()), None) or sys.exit("no video yet: render first")


def frames():
    f = film()
    for p in W.glob("frames-*.png"): p.unlink()
    sh("ffmpeg", "-v", "error", "-y", "-i", f, "-vf", "fps=1/4,scale=640:-1,tile=4x6:padding=6:color=gray", W / "frames-%02d.png"); print("\n".join(str(p) for p in sorted(W.glob("frames-*.png"))))


def listen():
    with lock("listen"): print(sh(C["python"]["hear"], E / "audio/hear.py", "listen", W, film()).strip())      # its own place: a finished film does not wait for the voices of other videos


def publish():
    dst = W / "pub" if os.environ.get("CV_PUB") else pathlib.Path(os.path.normpath(C["_at"] / C["publish"].format(**S))) if C["publish"] else W / "out"; dst.mkdir(parents=True, exist_ok=True); src = W / f"{SLUG}.mp4"; big = C["limit_mb"] * 2 ** 20
    if not src.exists(): sys.exit("no clean video: run render first (review has the captions in the picture)")
    tmp = W / "publish.mp4"
    # 1440p, compressed one time and lightly by render(): 25 to 45 MiB. A host with a smaller limit for a file gets it in pieces (or set limit_mb: then it is compressed again until it fits)
    if src.stat().st_size < big: shutil.copy(src, tmp); how = "as rendered"
    else: how = ""
    for crf, snd in () if how else ((22, "112k"), (23, "96k"), (25, "96k"), (27, "96k")):
        sh("ffmpeg", "-v", "error", "-y", "-i", src, "-c:v", "libx264", "-preset", "slower", "-tune", "animation", "-crf", crf, "-pix_fmt", "yuv420p", "-x264-params", "colorprim=bt709:transfer=iec61966-2-1:colormatrix=bt709:range=tv", "-c:a", "aac", "-b:a", snd, "-movflags", "+faststart", tmp); how = f"crf {crf}"
        if tmp.stat().st_size < big: break
    if tmp.stat().st_size >= big: sys.exit("still over the size limit at crf 27")
    shutil.move(tmp, dst / f"{SLUG}.mp4"); shutil.copy(W / f"{SLUG}.vtt", dst / f"{SLUG}.vtt")
    a, b = map(int, str(S.get("poster", f"1.{len(STEPS[0]['lines'])}")).split(".")); node(E / "tools.cjs", "stills", W, f"{a}.{b}"); sh("ffmpeg", "-v", "error", "-y", "-i", W / f"stills/{a:02d}-{b:02d}.png", "-q:v", "3", "-update", "1", dst / f"{SLUG}.jpg")
    secs = round(seconds(dst / f"{SLUG}.mp4")); (dst / f"{SLUG}.json").write_text(json.dumps({"slug": SLUG, "lesson": S.get("lesson", ""), "title": S["title"], "claim": S["claim"], "secs": secs, "res": "2560,1440", "pace": PACE}, indent=1, ensure_ascii=False))
    print(f"{dst / SLUG}.mp4: {clock(secs)}, {(dst / f'{SLUG}.mp4').stat().st_size / 2 ** 20:.1f} MiB ({how}), with .vtt, .jpg and .json")


# ---------------------------------------------------------------- a new video, a new computer
def new():
    F.mkdir(parents=True, exist_ok=True)
    if (F / "story.json").exists(): sys.exit(f"{F} has a story.json already")
    for n in ("story.json", "scenes.js"): shutil.copy(E / "template" / n, F / n)
    s = json.loads((F / "story.json").read_text()); s["slug"] = F.name + "-concept"; s["lesson"] = F.name; (F / "story.json").write_text(json.dumps(s, indent=1, ensure_ascii=False) + "\n"); print(f"{F}: fill in story.json first, and let the person agree on it before any picture")


def doctor():
    ok = True
    def row(name, good, fix): nonlocal ok; ok = ok and good; print(f"{'ok     ' if good else 'MISSING'} {name}" + ("" if good else f": {fix}"))
    for p in ("ffmpeg", "ffprobe", "node"): row(p, bool(shutil.which(p)), "install it (macOS: brew install ffmpeg node)")
    chrome = any(os.path.exists(p) for p in ("/Applications/Google Chrome.app", "/usr/bin/google-chrome", "/opt/google/chrome/chrome", r"C:\Program Files\Google\Chrome\Application\chrome.exe")); row("Google Chrome", chrome, "install it")
    row("playwright-core", (pathlib.Path(C["node_modules"]) / "playwright-core").exists(), f"cv.py . setup (looked in {C['node_modules']})")
    def has(py, mod): return os.path.exists(py) and subprocess.run([py, "-c", f"import {mod}"], capture_output=True).returncode == 0
    row("score (numpy, scipy)", has(C["python"]["score"], "numpy, scipy"), "cv.py . setup"); row("speech check (faster_whisper, soundfile)", has(C["python"]["hear"], "faster_whisper, soundfile"), "cv.py . setup")
    row("voice model (mlx_audio, soundfile)", has(C["python"]["voice"], "mlx_audio, soundfile"), "cv.py . setup (an Apple Silicon Mac only; on another computer record the voice on such a Mac and copy the folder voice/)")
    row(f"reference clip of the voice {C['voice']}", bool(refs()), "install the my-clone-voices skill, or set refs in cv.json"); print("ready" if ok else "not ready"); return 0 if ok else 1


def setup():
    """A Python environment and playwright-core in ~/.cache/concept-video. The models come at the first use (about 4 GB)."""
    CACHE.mkdir(parents=True, exist_ok=True); uv = shutil.which("uv"); v = CACHE / "venv"; mac = sys.platform == "darwin" and os.uname().machine == "arm64"; pk = ["numpy", "scipy", "soundfile", "faster-whisper==1.2.1"] + (["mlx-audio"] if mac else [])
    if not v.exists(): subprocess.run([uv, "venv", "--python", "3.13", v] if uv else [sys.executable, "-m", "venv", v], check=True)
    subprocess.run([uv, "pip", "install", "--python", v / "bin/python", *pk] if uv else [v / "bin/python", "-m", "pip", "install", *pk], check=True)
    subprocess.run(["npm", "install", "--no-audit", "--no-fund", "--prefix", CACHE, "playwright-core@^1.66.0"], check=True)


if __name__ == "__main__":
    if len(sys.argv) < 3 or sys.argv[1] in ("-h", "--help"): sys.exit(__doc__)
    F = pathlib.Path(sys.argv[1]).expanduser().resolve(); A = sys.argv[2:]; C = config(F)
    if A[0] in ("new", "doctor", "setup"): sys.exit({"new": new, "doctor": doctor, "setup": setup}[A[0]]())
    S = json.loads((F / "story.json").read_text()); STEPS = S["steps"]; SLUG = S["slug"]; PACE = float(os.environ.get("CV_PACE") or S.get("pace") or C["pace"]); WORDS = {**SAY, **C["say"], **S.get("say", {})}
    W = pathlib.Path(NM).resolve() if NM else pathlib.Path(os.path.normpath(C["_at"] / C["work"].format(**S))) if C["work"] else F / ".work"; W.mkdir(parents=True, exist_ok=True)
    ALL = {"text": text, "takes": takes, "voice": voice, "time": timing, "build": build, "look": look, "motion": motion, "pdf": pdf, "check": check, "empty": empty, "render": render, "review": lambda o=None: render(o, True), "frames": frames, "listen": listen, "publish": publish, "objects": objects}; fail = 0
    while A:
        st = A.pop(0); arg = [A.pop(0)] if st in ("look", "motion", "render", "review") and A and re.match(r"^(all|[\d.,]+)$", A[0]) else []
        if st not in ALL: sys.exit(f"no stage {st}\n{__doc__}")
        print(f"[{SLUG}] {st}", flush=True); fail += ALL[st](*arg) or 0
    sys.exit(1 if fail else 0)
