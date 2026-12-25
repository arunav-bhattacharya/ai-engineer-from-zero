#!/usr/bin/env python3
"""One lesson through the redo pipeline, the same way for every lesson.

usage: python3 redo/pipeline/lesson.py LID STAGE [STAGE ...] [--voices=algieba] [--part=listen|tour]
  --part=listen    jobs, tts, align and audio touch only the Listen track (LID.narration.json), with a job list of its own. Only a
                   lesson without a lesson video has one: the sound of the video is the audio lesson
  --part=tour      the voice of the lesson diagram (LID.tour.json), as with no --part, with a job list of its own; only the steps
                   with new words get a new take

Sources (written by hand, per the isometric-lesson-diagrams skill):
  redo/content/LID.json             the lesson (content/v2 schema plus an "iso" block)
  redo/content/LID.tour.json        guided tour beats, one or two sentences each
  redo/content/LID.narration.json   the Listen track, in chapters
  redo/site/scenes/LID.js           the stage scenes, scene(step, beat)
The lesson video has a pipeline of its own: conceptvideo.py (redo/CONCEPT-VIDEOS.md).
Stages:
  check    the sources exist and parse; prints what is missing
  preview  build the page with no media yet (redo/sample/LID/index.html), to check text and the stage before TTS
  stage    stills of the stage at the last beat of every step, light and dark, into .work/LID/stage/ (after preview or build)
  jobs     .work/LID/jobs.json: one take per tour step (T_) or Listen paragraph (P_), each listing its sentences
  tts      takes in .work/LID/clips/VOICE/ for each voice (voice venv, MLX); a take whose text is unchanged is skipped
  align    cut every take into its sentences, .work/LID/segs/VOICE/ (speech-to-text venv); a bad take is voiced again
  audio    the tour MP3s or the Listen MP3 into redo/sample/LID; media JSON next to them
  stills   one picture for each chapter of the lesson video, into redo/sample/LID/video/parts/ (partsform.py)
  build    the page: redo/sample/LID/index.html
  publish  hard-link redo/sample/LID into web/lessons/LID (what the worker serves; ignored by git, no second copy on disk)
  all      jobs tts align audio build
Tools live in .tools/ (mvenv: pygments; node_modules: puppeteer-core); the voice venv is ~/voice-samples/.venv;
the speech-to-text venv is ~/.cache/afz-redo/asr-venv (align.py says how to make it).
In a git worktree without .tools/, the main checkout's .tools/ is used.
tts takes the voice lock (~/.cache/afz-redo/machine.lock): one lesson voices at a time on this Mac."""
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


def voice_lock():
    """One voice job at a time on this Mac, across sessions and worktrees. With AFZ_LOCK_NOWAIT=1, exit with code 75 at
    once when the lock is busy (try the other Mac)."""
    import fcntl, time
    d = pathlib.Path.home() / ".cache/afz-redo"; d.mkdir(parents=True, exist_ok=True)
    f, t = open(d / "machine.lock", "a"), time.time()   # "a": waiting must not wipe the note of the holder
    try:
        fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except BlockingIOError:
        if os.environ.get("AFZ_LOCK_NOWAIT") == "1":
            print("  the voice lock is busy; exit 75", flush=True); sys.exit(75)
        print("  waiting for the voice lock (another lesson is voicing)", flush=True)
        fcntl.flock(f, fcntl.LOCK_EX)
        print(f"  got the voice lock after {time.time() - t:.0f} s", flush=True)
    f.seek(0); f.truncate(); f.write(f"{LID} {os.getpid()}\n"); f.flush()
    return f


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
    print("  check:", "ok" if ok else "incomplete")
    return ok


PART = opt.get("part")                                    # --part=listen: only the Listen track; --part=tour: only the diagram
if PART not in (None, "listen", "tour"): sys.exit(f"--part={PART}: only 'listen' and 'tour' are known")
JOBS = WORK / (f"jobs-{PART}.json" if PART else "jobs.json")


def jobs():
    from voice import podcast_jobs, takes
    if PART == "listen":
        if json.load(open(SRC["lesson"])).get("video"): sys.exit(f"{LID}: the sound of its lesson video is the Listen track")
        J = podcast_jobs(LID, json.load(open(SRC["narration"]))["chapters"])
    else:
        import tour as T
        J = T.jobs_of(json.load(open(SRC["tour"])))
    T = takes(J)
    WORK.mkdir(parents=True, exist_ok=True)
    json.dump(T, open(JOBS, "w"), indent=1, ensure_ascii=False)
    words = sum(len(j["text"].split()) for j in J)
    print(f"  {len(J)} sentences in {len(T)} takes, {words} words (about {words / 150:.0f} min of speech per voice)")


def tts():
    lk = voice_lock()
    for v in VOICES:
        run([VPY, HERE / "tts_run.py", JOBS, v, CLIPS / v])


def align():
    """Cut the takes into sentences. A take that drops or repeats words is deleted by align.py; voice it again (twice at most)."""
    for attempt in range(3):
        bad = 0
        for v in VOICES:
            cmd = [APY, HERE / "align.py", JOBS, CLIPS / v, SEGS / v]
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
    if PART == "listen": return run([VPY, HERE / "assemble.py", LID, SRC["narration"], SEGS, OUT, OUT / "media.json", f"--voices={vs}", f"--timing={TIMING}"])
    run([VPY, HERE / "tour.py", "build", SRC["tour"], SEGS, OUT, OUT / "tour/media.json", f"--voices={vs}", f"--timing={TIMING}"])


def stills():
    """One picture for each chapter of the lesson video."""
    import partsform
    L = json.load(open(SRC["lesson"]))
    main = pathlib.Path(subprocess.run(["git", "rev-parse", "--path-format=absolute", "--git-common-dir"], cwd=REPO, capture_output=True, text=True, check=True).stdout.strip()).parent
    if L.get("video"): partsform.stills(L, OUT, REPO, main / "redo/sample" / LID)
    else: print("  no lesson video in the record, so no chapter pictures")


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


STEPS = {"check": check, "preview": preview, "stage": stage, "jobs": jobs, "tts": tts, "align": align, "audio": audio,
         "stills": stills, "build": build, "publish": publish}
for s in (["jobs", "tts", "align", "audio", "build"] if STAGES == ["all"] else STAGES):
    print(f"[{LID}] {s}", flush=True)
    STEPS[s]()
