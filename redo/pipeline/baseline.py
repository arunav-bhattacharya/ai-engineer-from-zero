#!/usr/bin/env python3
"""Phase 0 baseline (tasks 0.1 to 0.4 of redo/UPGRADE_SOURCE_PLAN.md): record what main is now, from source.

usage: python3 redo/pipeline/baseline.py [--fast] > redo/BASELINE.md

It only reads and runs local checks. It calls no model, no network and no deploy. --fast skips the lab tests.
Every number comes from the files: redo/course.json, web/lessons/live.json, redo/content/LID.json (lesson records only;
tour, narration and video scripts are not lessons) and web/lessons/LID/. Every check prints its exact command, its exit
status and a short output, so another person can run the same command and compare.
AFZ_ROOT can point at another checkout (a worktree without web/ can read the main checkout's built pages)."""
import json, os, pathlib, re, shutil, subprocess, sys, time

ROOT = pathlib.Path(os.environ.get("AFZ_ROOT", pathlib.Path(__file__).resolve().parents[2]))
FAST = "--fast" in sys.argv
CONTENT, WEB = ROOT / "redo/content", ROOT / "web"
out = []
say = out.append


def run(cmd, cwd=ROOT, tail=3, timeout=900):
    """Run a command and return (exit, last lines). Lines with an email address are dropped."""
    t = time.time()
    try:
        p = subprocess.run(cmd, cwd=cwd, shell=True, capture_output=True, text=True, timeout=timeout)
        code, text = p.returncode, (p.stdout + p.stderr)
    except subprocess.TimeoutExpired:
        code, text = "timeout", ""
    lines = [l for l in text.strip().splitlines() if l.strip() and "@" not in l]
    return code, lines[-tail:] if tail else lines, time.time() - t


def record(cmd, cwd=ROOT, tail=3, note=""):
    code, lines, secs = run(cmd, cwd, tail)
    where = "" if cwd == ROOT else f" (in `{cwd.relative_to(ROOT)}`)"
    say(f"- `{cmd}`{where}: exit {code}, {secs:.0f} s{note}")
    for l in lines:
        say(f"    - `{l[:160]}`")
    return code, lines


def version(cmd):
    code, lines, _ = run(cmd, tail=1)
    return lines[0][:60] if code == 0 and lines else "not found"


# 0.1 Starting revision, tree and tools
say("# Baseline (Phase 0)\n")
say("Made by `python3 redo/pipeline/baseline.py`. Run it again and compare. It reads files and runs local checks only.\n")
say("## 0.1 Revision, tree and tools\n")
say(f"- Branch: `{version('git rev-parse --abbrev-ref HEAD')}`, commit `{version('git rev-parse --short HEAD')}`")
dirty = [l for l in run("git status --porcelain", tail=0)[1] if not l[3:].startswith((".claude/", ".work/", ".wrangler/", ".tools/"))]
say(f"- Working tree: {len(dirty)} changed or new paths outside `.claude/`, `.work/`, `.wrangler/` and `.tools/`"
    + ("" if not dirty else ": " + ", ".join(f"`{l[3:]}`" for l in dirty[:8])))
inst = ["README.md", "redo/ROLLOUT.md", "redo/RETROFIT.md", "redo/UPGRADE_PLAN.md", "redo/UPGRADE_SOURCE_PLAN.md", "AGENTS.md", "labs/README.md"]
say("- Instructions: " + ", ".join(f"`{f}`" + ("" if (ROOT / f).exists() else " (missing)") for f in inst))
tools = {"python3": "python3 --version", "uv": "uv --version", "node": "node --version", "git": "git --version",
         "ffmpeg": "ffmpeg -version | head -1", "temporal": "temporal --version", "ollama": "ollama --version",
         "docker": "docker --version", "labs venv": "labs/.venv/bin/python --version"}
say("- Tools: " + "; ".join(f"{k} `{version(v)}`" for k, v in tools.items()))
say(f"- Ollama server: {'answers' if run('curl -s -m 3 localhost:11434/api/tags', tail=1)[0] == 0 and run('curl -s -m 3 localhost:11434/api/tags', tail=1)[1] else 'not running'}")
chrome = pathlib.Path("/Applications/Google Chrome.app")
say(f"- Chrome for the page checks: {'present' if chrome.exists() else 'missing'}\n")

# 0.2 Lessons, order, prerequisites, pages and links
say("## 0.2 Lessons, prerequisites, pages and links\n")
CF = json.load(open(ROOT / "redo/course.json"))
weeks = [dict(w, lessons=list(w["lessons"])) for w in CF["weeks"]]
listed = [l for w in weeks for l in w["lessons"]]
for lid in sorted(set(CF["lessons"]) - set(listed), key=lambda l: CF["lessons"][l].get("k", 0)):
    next(w for w in weeks if w["week"] == CF["lessons"][lid]["week"])["lessons"].append(lid)
core = [l for w in weeks if w.get("phase") != "appendix" for l in w["lessons"]]
appx = [l for w in weeks if w.get("phase") == "appendix" for l in w["lessons"]]
order = core + appx
records = sorted(p.stem for p in CONTENT.glob("*.json") if re.fullmatch(r"(w\d{2}(d\d{1,2}|s)?|pyd\d)", p.stem))
live = json.load(open(WEB / "lessons/live.json")) if (WEB / "lessons/live.json").exists() else []
pages = {p.parent.name for p in (WEB / "lessons").glob("*/index.html")}
dups = sorted({l for l in order if order.count(l) > 1})
say(f"- Course order: {len(core)} core lessons and {len(appx)} appendix lessons ({len(order)} in all). "
    f"`course.json` lessons: {len(CF['lessons'])}. Lesson records in `redo/content`: {len(records)}. Live list: {len(live)}. Built pages: {len(pages)}.")
for name, a, b in (("in the order, no record", set(order), set(records)), ("record, not in the order", set(records), set(order)),
                   ("in the order, not live", set(order), set(live)), ("live, not in the order", set(live), set(order)),
                   ("live, no page", set(live), pages)):
    d = sorted(a - b)
    say(f"- {name.capitalize()}: {len(d)}" + (": " + ", ".join(d) if d else ""))
say(f"- Duplicates in the order: {len(dups)}" + (": " + ", ".join(dups) if dups else ""))
pos = {l: i for i, l in enumerate(order)}
before, unknown, later = {}, [], []
for lid in records:
    rec = json.load(open(CONTENT / f"{lid}.json"))
    ids = [b["id"] for b in rec.get("before", []) if isinstance(b, dict) and b.get("id")]
    before[lid] = ids
    unknown += [f"{lid}>{b}" for b in ids if b not in pos]
    later += [f"{lid}>{b}" for b in ids if b in pos and lid in pos and pos[b] >= pos[lid]]
say(f"- Prerequisite links: {sum(map(len, before.values()))}. Unknown ids: {len(unknown)}" + (": " + ", ".join(unknown) if unknown else "")
    + f". A prerequisite that comes at or after its lesson: {len(later)}" + (": " + ", ".join(later[:10]) if later else ""))
seen, stack, cycles = set(), set(), []
def visit(n, path):
    if n in stack:
        cycles.append(" > ".join(path[path.index(n):] + [n])); return
    if n in seen:
        return
    seen.add(n); stack.add(n)
    for m in before.get(n, []):
        visit(m, path + [n])
    stack.discard(n)
for n in before:
    visit(n, [])
say(f"- Prerequisite cycles: {len(cycles)}" + (": " + "; ".join(cycles[:5]) if cycles else ""))
broken, checked = {}, 0
html_files = list((WEB / "lessons").glob("*/index.html")) + list(WEB.glob("*/index.html")) + [WEB / "404.html"]   # the home page is web/home/ (the worker serves it at /)
for f in html_files:
    for h in set(re.findall(r'href="(/[^"#?]*)', f.read_text(errors="ignore"))):
        if h.startswith("//") or (h == "/" and (WEB / "home/index.html").exists()):
            continue
        checked += 1
        t = WEB / ("lessons/" + h[len("/lessons/"):] if h.startswith("/lessons/") else h.lstrip("/"))   # web/lessons/ answers at /lessons/
        if not (t / "index.html" if h.endswith("/") else t).exists() and not (t.with_suffix(".html")).exists():
            broken.setdefault(h, set()).add(f.parent.name or "/")
say(f"- Internal links: {checked} distinct links checked in {len(html_files)} pages. Broken: {len(broken)}"
    + ("".join(f"\n    - `{h}` from {', '.join(sorted(s)[:5])}" for h, s in sorted(broken.items())[:15])))
say("")

# 0.3 Minutes, quiz items and media
say("## 0.3 Minutes, quiz items and media\n")
recs = {l: json.load(open(CONTENT / f"{l}.json")) for l in order if (CONTENT / f"{l}.json").exists()}
mins = lambda ids: sum(int(recs[l].get("minutes") or 0) for l in ids if l in recs)
cfmin = lambda ids: sum(int(CF["lessons"][l].get("minutes") or 0) for l in ids)
diff = [f"{l} {CF['lessons'][l].get('minutes')}/{recs[l].get('minutes')}" for l in order if l in recs and int(CF["lessons"][l].get("minutes") or 0) != int(recs[l].get("minutes") or 0)]
say(f"- Listed minutes, from the lesson records: core {mins(core):,}, appendix {mins(appx):,}, in all {mins(order):,}. "
    f"From `course.json`: core {cfmin(core):,}, appendix {cfmin(appx):,}. Lessons where the two differ: {len(diff)}" + (" (course/record): " + ", ".join(diff[:12]) if diff else ""))
checks = sum(len(r.get("check", [])) for r in recs.values())
guesses = sum(1 for r in recs.values() if r.get("guess"))
say(f"- Closing questions (`check`): {checks}. Prediction questions (`guess`): {guesses}. Quiz items in all: {checks + guesses}.")
record("python3 redo/pipeline/quizcheck.py", tail=4)
vids = iso = man = vtt = 0
missing, voices, old_audio, tours = [], {}, {}, 0
for l in order:
    d = WEB / "lessons" / l
    if not (d / "media.json").exists():
        continue
    m = json.load(open(d / "media.json"))
    for v in m.get("videos", []):
        vids += 1
        for kind, ok in (("iso", (d / f"video/{v['slug']}-iso.mp4").exists()), ("manim", (d / f"video/{v['slug']}-manim.mp4").exists()),
                         ("vtt", (d / f"video/{v['slug']}.vtt").exists())):
            iso += kind == "iso" and ok; man += kind == "manim" and ok; vtt += kind == "vtt" and ok
            if not ok:
                missing.append(f"{v['slug']}-{kind}")
    for vdir in (d / "audio").glob("*/"):
        n = len(list(vdir.glob("*.mp3")))
        (voices if vdir.name in m.get("voices", []) else old_audio)[vdir.name] = (voices if vdir.name in m.get("voices", []) else old_audio).get(vdir.name, 0) + n
    tours += (d / "tour").exists()
say(f"- Videos listed in `media.json`: {vids}. House 3D files: {iso}. Manim files: {man}. Caption tracks: {vtt}. Missing: {len(missing)}"
    + (": " + ", ".join(missing[:12]) if missing else ""))
say(f"- Listen audio in use (mp3 files by voice): " + (", ".join(f"{k} {v}" for k, v in sorted(voices.items())) or "none")
    + ". Old audio not listed in `media.json`: " + (", ".join(f"{k} {v}" for k, v in sorted(old_audio.items())) or "none") + f". Lessons with a tour: {tours}.")
say("- Edit classes (from redo/RETROFIT.md section 10): text (P) changes the page only and goes live after its checks; "
    "voice (T) changes Listen or the tour and needs new Algieba audio; video (V) changes narration and needs new House 3D and Manim frames, in one media wave.")
plat = (ROOT / "labs/starter/overlay/README.md")
pl = [l.strip("- ").strip() for l in plat.read_text().splitlines() if l.lstrip("- ").startswith(("macOS", "Linux", "Windows"))] if plat.exists() else []
say("- Supported platforms (starter README): " + (" ".join(pl)[:400] if pl else "not stated") + "\n")

# 0.4 Labs and deterministic checks
say("## 0.4 Labs and deterministic checks\n")
say(f"- Labs source: `labs/` at tree `{version('git rev-parse --short HEAD:labs')}`; `uv.lock` blob `{version('git rev-parse --short HEAD:labs/uv.lock')}`; "
    f"starter file list: {sum(1 for l in (ROOT / 'labs/starter/FILES').read_text().splitlines() if l.strip() and not l.startswith('#'))} entries in `labs/starter/FILES`.")
lint_err, lint_bad = 0, []
for l in order:
    code, lines, _ = run(f"python3 redo/pipeline/lint.py {l}", tail=1)
    m = re.search(r"(\d+) errors", lines[-1] if lines else "")
    n = int(m.group(1)) if m else 0
    lint_err += n
    if code or n:
        lint_bad.append(f"{l} ({n})")
say(f"- `python3 redo/pipeline/lint.py LID` for all {len(order)} lessons: {lint_err} errors" + (" in " + ", ".join(lint_bad[:12]) if lint_bad else ""))
record("python3 redo/pipeline/test_quizcheck.py", tail=2)
if FAST:
    say("- Lab tests: skipped (--fast)")
else:
    record("../labs/.venv/bin/python -m pytest -q tests" if not (ROOT / "labs/.venv").exists() else ".venv/bin/python -m pytest -q tests", cwd=ROOT / "labs", tail=1)
say("- Not run here, and why:")
for what, why in (("live model evals (`evals/run_evals.py` without replay)", "they call paid or local models; Phase 1 release checks need a whole live run on a clean tree"),
                  ("Retrieval start (`python -m rag.ingest`)", "it needs Ollama with `nomic-embed-text`" + ("" if run("curl -s -m 3 localhost:11434/api/tags", tail=1)[1] else ", and the Ollama server is not running")),
                  ("durable agent (w09d5)", "it needs `temporal server start-dev` in another terminal"),
                  ("page checks (phone, bounds, text)", "they run with each go-live in `golive-checked.sh`, against the live site"),
                  ("audio and video length match (0.1 s limit)", "checked when a video is rendered, on Mac 2")):
    say(f"    - {what}: {why}")
print("\n".join(out))
