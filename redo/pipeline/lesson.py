#!/usr/bin/env python3
"""One lesson through the redo pipeline, the same way for every lesson.

usage: python3 redo/pipeline/lesson.py LID STAGE [STAGE ...] [--voices=algieba] [--jobs=4] [--only=SLUG,...] [--styles=iso]
  --only=SLUG,...  stills, estills and render touch only these videos (the full slug, or the part after "LID-"),
                   so a lesson that gets a new video does not render its live videos again
  --styles=iso     render House 3D only, no Manim (default: iso,manim)
  --styles=manim   render Manim only; the House 3D video and poster stay as they are
  --theme=origin   estills, stills and render pass it to render_iso.js (origin, clean or house; default: the scene's font decides)

Sources (written by hand, per the isometric-lesson-diagrams skill):
  redo/content/LID.json             the lesson (content/v2 schema plus an "iso" block)
  redo/content/LID.tour.json        guided tour beats, one or two sentences each
  redo/content/LID.narration.json   the Listen track, in chapters
  redo/content/videos/SLUG.json     a video script (SLUG starts with LID-)
  redo/site/scenes/LID.js           the stage scenes, scene(step, beat)
  redo/videos/SLUG.iso.js           House 3D frames, draw(t)
  redo/videos/SLUG.manim.py         the Manim twin, one Scene class (optional: made after every House 3D video)
Stages:
  check    the sources exist and parse; prints what is missing
  preview  build the page with no media yet (redo/sample/LID/index.html), to check text and the stage before TTS
  stage    stills of the stage at the last beat of every step, light and dark, into .work/LID/stage/ (after preview or build)
  estills  House 3D stills on an estimated timeline, into .work/LID/est-stills/SLUG/ (before TTS)
  jobs     .work/LID/jobs.json: one take per tour step (T_), video scene (V_) and Listen paragraph (P_), each listing its sentences
  tts      takes in .work/LID/clips/VOICE/ for each voice (voice venv, MLX); a take whose text is unchanged is skipped
  align    cut every take into its sentences, .work/LID/segs/VOICE/ (speech-to-text venv); a bad take is voiced again
  audio    tour MP3s, video voice MP3s, timelines and the Listen MP3 into redo/sample/LID; media JSON next to them
  stills   the busiest moment of each House 3D scene, into .work/LID/stills/SLUG/ (look before the full render)
  render   House 3D and Manim MP4s with posters into redo/sample/LID/video/
  build    the page: redo/sample/LID/index.html
  publish  hard-link redo/sample/LID into web/lessons/LID (what the worker serves; ignored by git, no second copy on disk)
  all      jobs tts align audio render build
Tools live in .tools/ (mvenv: manim, pygments; node_modules: puppeteer-core); the voice venv is ~/voice-samples/.venv;
the speech-to-text venv is ~/.cache/afz-redo/asr-venv (align.py says how to make it).
In a git worktree without .tools/, the main checkout's .tools/ is used.
tts takes the voice lock (~/.cache/afz-redo/machine.lock) and render the render lock (render.lock): one lesson voices and
one renders at a time on this Mac, and the two run side by side."""
import json, os, pathlib, re, shutil, subprocess, sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
TOOLS = REPO / ".tools"
if not TOOLS.exists():  # a worktree: use the main checkout's tools (both are ignored by git)
    _common = subprocess.run(["git", "rev-parse", "--path-format=absolute", "--git-common-dir"], cwd=REPO, capture_output=True, text=True).stdout.strip()
    TOOLS = pathlib.Path(_common).parent / ".tools"
MPY = str(TOOLS / "mvenv/bin/python")
VPY = os.path.expanduser("~/voice-samples/.venv/bin/python")
APY = os.path.expanduser("~/.cache/afz-redo/asr-venv/bin/python")
PPTR = str(TOOLS / "node_modules/puppeteer-core")
sys.path.insert(0, str(HERE))

args = [a for a in sys.argv[1:] if not a.startswith("--")]
opt = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--"))
LID, STAGES = args[0], args[1:]
VOICES = opt.get("voices", "algieba").split(",")
TIMING = "algieba"
C = REPO / "redo/content"
SRC = {"lesson": C / f"{LID}.json", "tour": C / f"{LID}.tour.json", "narration": C / f"{LID}.narration.json",
       "scene": REPO / f"redo/site/scenes/{LID}.js"}
WORK = REPO / ".work" / LID
OUT = REPO / "redo/sample" / LID
CLIPS = WORK / "clips"   # one WAV per take
SEGS = WORK / "segs"     # one WAV per sentence, cut from the takes


def machine_lock(kind):
    """One voice job at a time on this Mac, and up to N render jobs (N from ~/.cache/afz-redo/render.slots, or the
    AFZ_RENDER_SLOTS variable; default 1), across sessions and worktrees. The voice lock keeps the old file name,
    machine.lock, and render slot 1 keeps render.lock, so a session that still runs an older copy of this file waits on
    the same files. With AFZ_LOCK_NOWAIT=1, exit with code 75 at once when every slot is busy (try the other Mac)."""
    import fcntl, time
    d = pathlib.Path.home() / ".cache/afz-redo"; d.mkdir(parents=True, exist_ok=True)
    if kind == "voice":
        names, what = ["machine.lock"], "voicing"
    else:
        try:
            n = max(1, int(os.environ.get("AFZ_RENDER_SLOTS") or (d / "render.slots").read_text().split()[0]))
        except (OSError, ValueError, IndexError):
            n = 1
        names, what = ["render.lock"] + [f"render-{i}.lock" for i in range(2, n + 1)], "rendering"
    nowait = os.environ.get("AFZ_LOCK_NOWAIT") == "1"
    t, said = time.time(), False
    while True:
        for name in names:
            f = open(d / name, "a")   # "a": waiting must not wipe the note of the holder
            try:
                fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB)
            except BlockingIOError:
                if len(names) == 1 and not nowait:   # one slot: block in the queue, as before
                    print(f"  waiting for the {kind} lock (another lesson is {what})", flush=True)
                    fcntl.flock(f, fcntl.LOCK_EX); said = True
                else:
                    f.close(); continue
            if said: print(f"  got the {kind} lock ({name}) after {time.time() - t:.0f} s", flush=True)
            f.seek(0); f.truncate(); f.write(f"{LID} {os.getpid()}\n"); f.flush()
            return f
        if nowait:
            print(f"  every {kind} slot is busy ({len(names)}); exit 75", flush=True); sys.exit(75)
        if not said:
            print(f"  waiting for a {kind} slot (all {len(names)} busy: other lessons are {what})", flush=True); said = True
        time.sleep(5)


def videos():
    return sorted((C / "videos").glob(f"{LID}-*.json"))


def picked():
    """The videos that stills, estills and render touch: all of them, or only those that --only names."""
    return [v for v in videos() if ONLY is None or v.stem in ONLY]


ONLY = None
if opt.get("only"):
    ONLY = {s if s.startswith(LID + "-") else f"{LID}-{s}" for s in opt["only"].split(",") if s}
    bad = ONLY - {v.stem for v in videos()}
    if bad: sys.exit(f"--only: {LID} has no video {', '.join(sorted(bad))} (it has: {', '.join(v.stem for v in videos())})")
    print(f"  only: {', '.join(sorted(ONLY))}", flush=True)
STYLES = set(opt.get("styles", "iso,manim").split(","))
THEME = [f"--theme={opt['theme']}"] if opt.get("theme") else []   # House 3D frame theme for render_iso.js
if STYLES - {"iso", "manim"} or not STYLES: sys.exit("--styles: iso, manim or iso,manim")


def run(cmd, **kw):
    print("  $", " ".join(str(c) for c in cmd)[:220], flush=True)
    subprocess.run([str(c) for c in cmd], check=True, cwd=REPO, **kw)


def old_meta():
    """The lesson's schedule entry from the course file (id, k, week, day, date, dow, title)."""
    WORK.mkdir(parents=True, exist_ok=True)
    CF = json.load(open(REPO / "redo/course.json"))
    L = CF["lessons"][LID]
    meta = {k: L[k] for k in ("id", "k", "week", "day", "title", "date", "dow")}
    p = WORK / "old.json"; json.dump(meta, open(p, "w"), indent=1)
    return p


def check():
    ok = True
    for k, p in SRC.items():
        if not p.exists(): print(f"  MISSING {k}: {p.relative_to(REPO)}"); ok = False
        elif p.suffix == ".json": json.load(open(p))
    vs = videos()
    planned = json.load(open(REPO / "redo/course.json"))["lessons"][LID].get("videos", [])
    if planned: print("  first video (phase 1): " + planned[0]["slug"] + ": " + planned[0]["title"])
    if not vs and planned: print("  MISSING video script: redo/content/videos/" + planned[0]["slug"] + ".json"); ok = False
    for v in vs:
        slug = v.stem
        f = REPO / "redo/videos" / (slug + ".iso.js")  # Manim (.manim.py) comes later, after every House 3D video
        if not f.exists(): print(f"  MISSING {f.relative_to(REPO)}"); ok = False
        # assemble.py reads id, beat and lines on every scene; a missing field would fail only after the whole TTS run
        for i, sc in enumerate(json.load(open(v)).get("scenes", [])):
            gone = [k for k in ("id", "beat", "lines") if k not in sc]
            if gone: print(f"  MISSING {', '.join(gone)} in {slug} scene {i + 1}"); ok = False
    print("  check:", "ok" if ok else "incomplete")
    return ok


def jobs():
    from voice import video_jobs, podcast_jobs
    import tour as T
    J = T.jobs_of(json.load(open(SRC["tour"])))
    for v in videos(): J += video_jobs(json.load(open(v)))
    J += podcast_jobs(LID, json.load(open(SRC["narration"]))["chapters"])
    from voice import takes
    T = takes(J)
    WORK.mkdir(parents=True, exist_ok=True)
    json.dump(T, open(WORK / "jobs.json", "w"), indent=1, ensure_ascii=False)
    words = sum(len(j["text"].split()) for j in J)
    print(f"  {len(J)} sentences in {len(T)} takes, {words} words (about {words / 150:.0f} min of speech per voice)")


def tts():
    lk = machine_lock("voice")
    for v in VOICES:
        run([VPY, HERE / "tts_run.py", WORK / "jobs.json", v, CLIPS / v])


def align():
    """Cut the takes into sentences. A take that drops or repeats words is deleted by align.py; voice it again (twice at most)."""
    for attempt in range(3):
        bad = 0
        for v in VOICES:
            cmd = [APY, HERE / "align.py", WORK / "jobs.json", CLIPS / v, SEGS / v]
            print("  $", " ".join(str(c) for c in cmd)[:220], flush=True)
            r = subprocess.run([str(c) for c in cmd], cwd=REPO)
            if r.returncode not in (0, 3): raise SystemExit(f"align failed ({r.returncode})")
            bad += r.returncode == 3
        if not bad: return
        if attempt < 2: print("  voicing the bad takes again", flush=True); tts()
    raise SystemExit("align: some takes are still bad after two new tries; see BAD above")


def audio():
    OUT.mkdir(parents=True, exist_ok=True)
    vs = ",".join(VOICES)
    run([VPY, HERE / "tour.py", "build", SRC["tour"], SEGS, OUT, OUT / "tour/media.json", f"--voices={vs}", f"--timing={TIMING}"])
    run([VPY, HERE / "assemble.py", LID, SRC["narration"], C / "videos", SEGS, OUT, OUT / "media.json", f"--voices={vs}", f"--timing={TIMING}"])


def scene_class(py):
    m = re.search(r"^class (\w+)\((?:Scene|MovingCameraScene)\)", py.read_text(), re.M)
    return m.group(1)


def stills():
    env = dict(os.environ, PPTR=PPTR)
    for v in picked():
        slug = v.stem
        run(["node", HERE / "render_iso.js", REPO / f"redo/videos/{slug}.iso.js", OUT / f"video/{slug}.timeline.json", WORK / f"{slug}-iso.mp4",
             f"--stills={WORK / 'stills' / slug}", *THEME], env=env)


def render():
    lk = machine_lock("render")
    env = dict(os.environ, PPTR=PPTR)
    for v in picked():
        slug = v.stem; tl = OUT / f"video/{slug}.timeline.json"
        # House 3D: parts render in .work, the joined file and its poster go to the page
        part = WORK / f"{slug}-iso.mp4"
        if "iso" in STYLES:
            run(["node", HERE / "render_iso.js", REPO / f"redo/videos/{slug}.iso.js", tl, part, f"--jobs={opt.get('jobs', 4)}", *THEME], env=env)
            shutil.copy(part, OUT / f"video/{slug}-iso.mp4"); shutil.copy(part.with_suffix(".jpg"), OUT / f"video/{slug}-iso.jpg")
        else: print(f"  {slug}: --styles=manim, the House 3D video stays as it is")
        # Manim: 2560 x 1440, 30 fps, scenes wait for their lines by start time. Optional: House 3D first, Manim later.
        py = REPO / f"redo/videos/{slug}.manim.py"
        if not py.exists(): print(f"  {slug}: no Manim source yet, House 3D only"); continue
        if "manim" not in STYLES: print(f"  {slug}: --styles=iso, no Manim render"); continue
        cls = scene_class(py); md = WORK / "manim"
        run([MPY, "-m", "manim", "-r", "2560,1440", "--fps", "30", "--media_dir", md, "--disable_caching", "-v", "WARNING", py, cls],
            env=dict(os.environ, TIMELINE=str(tl)))
        mp4 = next(md.glob(f"videos/{py.stem}/1440p30/{cls}.mp4"))
        run(["ffmpeg", "-y", "-loglevel", "error", "-i", mp4, "-c", "copy", "-movflags", "+faststart", OUT / f"video/{slug}-manim.mp4"])
        T = json.load(open(tl)); at = T["scenes"][1]["start"] + 3 if len(T["scenes"]) > 1 else 2
        run(["ffmpeg", "-y", "-loglevel", "error", "-ss", str(at), "-i", OUT / f"video/{slug}-manim.mp4", "-frames:v", "1", "-q:v", "3", OUT / f"video/{slug}-manim.jpg"])


def build():
    # a lesson with no sound yet builds with an empty media file and a silent tour (owner: text first, audio separately)
    media = OUT / "media.json"
    if not media.exists():
        media = WORK / "media.stub.json"; WORK.mkdir(parents=True, exist_ok=True); media.write_text("{}")
    tour = OUT / "tour/media.json"
    run([MPY, HERE / "build_page.py", SRC["lesson"], old_meta(), media, OUT] + ([f"--tour={tour}"] if tour.exists() else []))


def preview():
    stub = WORK / "media.stub.json"; WORK.mkdir(parents=True, exist_ok=True); stub.write_text("{}")
    run([MPY, HERE / "build_page.py", SRC["lesson"], old_meta(), stub, OUT])


def stage():
    steps = json.load(open(SRC["tour"]))["steps"]
    sb = ",".join(f"{i}:{max(0, len(st['beats']) - 1)}" for i, st in enumerate(steps))
    d = WORK / "stage"; d.mkdir(parents=True, exist_ok=True)
    for theme in ("light", "dark"):
        run(["node", HERE / "stage_stills.js", OUT / "index.html", d, theme, sb], env=dict(os.environ, PPTR=PPTR))


def estills():
    """A timeline guessed from the script (2.6 words a second plus the pacing pauses), for stills before any voice exists."""
    env = dict(os.environ, PPTR=PPTR)
    for v in picked():
        V = json.load(open(v)); t = 0.0; sc = []
        for scn in V["scenes"]:
            st = t; t += 0.8; L = []
            for ln in scn["lines"]:
                txt = ln if isinstance(ln, str) else ln.get("text", "")
                d = len(txt.split()) / 2.6; L.append({"start": round(t, 2), "end": round(t + d, 2), "text": txt}); t += d + 0.95
            t += 1.2; sc.append({"id": scn["id"], "beat": scn.get("beat", ""), "start": round(st, 2), "end": round(t, 2), "lines": L})
        tl = WORK / f"{v.stem}.est.timeline.json"
        json.dump({"slug": V["slug"], "title": V["title"], "duration": round(t, 2), "scenes": sc}, open(tl, "w"), indent=1)
        run(["node", HERE / "render_iso.js", REPO / f"redo/videos/{v.stem}.iso.js", tl, WORK / "est.mp4", f"--stills={WORK / 'est-stills' / v.stem}", *THEME], env=env)


def publish():
    """web/lessons/LID mirrors redo/sample/LID with hard links: one copy on disk, and git tracks only redo/sample.
    A file that a later step writes again (a new inode) gets a new link at the next publish."""
    dst = REPO / "web/lessons" / LID; dst.mkdir(parents=True, exist_ok=True)
    keep = set()
    for f in sorted(OUT.rglob("*")):
        rel = f.relative_to(OUT); d = dst / rel; keep.add(rel)
        if f.is_dir():
            d.mkdir(parents=True, exist_ok=True); continue
        if d.exists() and os.path.samefile(f, d):
            continue
        d.parent.mkdir(parents=True, exist_ok=True)
        if d.is_dir() and not d.is_symlink():
            shutil.rmtree(d)
        elif d.exists() or d.is_symlink():
            d.unlink()
        os.link(f, d)
    for d in sorted(dst.rglob("*"), reverse=True):   # files and folders that are gone from redo/sample/LID
        if d.relative_to(dst) not in keep:
            shutil.rmtree(d) if d.is_dir() and not d.is_symlink() else d.unlink()


STEPS = {"check": check, "preview": preview, "stage": stage, "estills": estills, "jobs": jobs, "tts": tts, "align": align, "audio": audio,
         "stills": stills, "render": render, "build": build, "publish": publish}
for s in (["jobs", "tts", "align", "audio", "render", "build"] if STAGES == ["all"] else STAGES):
    print(f"[{LID}] {s}", flush=True)
    STEPS[s]()
