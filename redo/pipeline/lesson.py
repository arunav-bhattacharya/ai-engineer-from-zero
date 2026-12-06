#!/usr/bin/env python3
"""One lesson through the redo pipeline, the same way for every lesson.

usage: python3 redo/pipeline/lesson.py LID STAGE [STAGE ...] [--voices=algieba] [--jobs=4]

Sources (written by hand, per the isometric-lesson-diagrams skill):
  redo/content/LID.json             the lesson (content/v2 schema plus an "iso" block)
  redo/content/LID.tour.json        guided tour beats, one or two sentences each
  redo/content/LID.narration.json   the Listen track, in chapters
  redo/content/videos/SLUG.json     a video script (SLUG starts with LID-)
  redo/site/scenes/LID.js           the stage scenes, scene(step, beat)
  redo/videos/SLUG.iso.js           House 3D frames, draw(t)
  redo/videos/SLUG.manim.py         the Manim twin, one Scene class
Stages:
  check    the sources exist and parse; prints what is missing
  jobs     .work/LID/jobs.json: one TTS job per sentence of the tour (T_), the videos (V_) and the Listen track (P_)
  tts      clips in .work/LID/clips/VOICE/ for each voice (voice venv, MLX); finished clips are skipped
  audio    tour MP3s, video voice MP3s, timelines and the Listen MP3 into redo/sample/LID; media JSON next to them
  stills   the busiest moment of each House 3D scene, into .work/LID/stills/SLUG/ (look before the full render)
  render   House 3D and Manim MP4s with posters into redo/sample/LID/video/
  build    the page: redo/sample/LID/index.html
  publish  copy redo/sample/LID to web/redo/LID (what the worker serves)
  all      jobs tts audio render build
Tools live in .tools/ (mvenv: manim, pygments; node_modules: puppeteer-core); the voice venv is ~/voice-samples/.venv."""
import json, os, pathlib, re, shutil, subprocess, sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
TOOLS = REPO / ".tools"
MPY = str(TOOLS / "mvenv/bin/python")
VPY = os.path.expanduser("~/voice-samples/.venv/bin/python")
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
CLIPS = WORK / "clips"


def videos():
    return sorted((C / "videos").glob(f"{LID}-*.json"))


def run(cmd, **kw):
    print("  $", " ".join(str(c) for c in cmd)[:220], flush=True)
    subprocess.run([str(c) for c in cmd], check=True, cwd=REPO, **kw)


def old_meta():
    """The lesson's schedule entry from the course file (id, k, week, day, date, dow, title)."""
    WORK.mkdir(parents=True, exist_ok=True)
    CF = json.load(open(REPO / "web/data/course-full.json"))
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
    if not vs: print("  MISSING video scripts: redo/content/videos/" + LID + "-*.json"); ok = False
    for v in vs:
        slug = v.stem
        for ext in (".iso.js", ".manim.py"):
            f = REPO / "redo/videos" / (slug + ext)
            if not f.exists(): print(f"  MISSING {f.relative_to(REPO)}"); ok = False
    print("  check:", "ok" if ok else "incomplete")
    return ok


def jobs():
    from voice import video_jobs, podcast_jobs
    import tour as T
    J = T.jobs_of(json.load(open(SRC["tour"])))
    for v in videos(): J += video_jobs(json.load(open(v)))
    J += podcast_jobs(LID, json.load(open(SRC["narration"]))["chapters"])
    WORK.mkdir(parents=True, exist_ok=True)
    json.dump(J, open(WORK / "jobs.json", "w"), indent=1, ensure_ascii=False)
    words = sum(len(j["text"].split()) for j in J)
    print(f"  {len(J)} jobs, {words} words (about {words / 150:.0f} min of speech per voice)")


def tts():
    for v in VOICES:
        run([VPY, HERE / "tts_run.py", WORK / "jobs.json", v, CLIPS / v])


def audio():
    OUT.mkdir(parents=True, exist_ok=True)
    vs = ",".join(VOICES)
    run([VPY, HERE / "tour.py", "build", SRC["tour"], CLIPS, OUT, OUT / "tour/media.json", f"--voices={vs}", f"--timing={TIMING}"])
    run([VPY, HERE / "assemble.py", LID, SRC["narration"], C / "videos", CLIPS, OUT, OUT / "media.json", f"--voices={vs}", f"--timing={TIMING}"])


def scene_class(py):
    m = re.search(r"^class (\w+)\((?:Scene|MovingCameraScene)\)", py.read_text(), re.M)
    return m.group(1)


def stills():
    env = dict(os.environ, PPTR=PPTR)
    for v in videos():
        slug = v.stem
        run(["node", HERE / "render_iso.js", REPO / f"redo/videos/{slug}.iso.js", OUT / f"video/{slug}.timeline.json", WORK / f"{slug}-iso.mp4",
             f"--stills={WORK / 'stills' / slug}"], env=env)


def render():
    env = dict(os.environ, PPTR=PPTR)
    for v in videos():
        slug = v.stem; tl = OUT / f"video/{slug}.timeline.json"
        # House 3D: parts render in .work, the joined file and its poster go to the page
        part = WORK / f"{slug}-iso.mp4"
        run(["node", HERE / "render_iso.js", REPO / f"redo/videos/{slug}.iso.js", tl, part, f"--jobs={opt.get('jobs', 4)}"], env=env)
        shutil.copy(part, OUT / f"video/{slug}-iso.mp4"); shutil.copy(part.with_suffix(".jpg"), OUT / f"video/{slug}-iso.jpg")
        # Manim: 2560 x 1440, 30 fps, scenes wait for their lines by start time
        py = REPO / f"redo/videos/{slug}.manim.py"; cls = scene_class(py); md = WORK / "manim"
        run([MPY, "-m", "manim", "-r", "2560,1440", "--fps", "30", "--media_dir", md, "--disable_caching", "-v", "WARNING", py, cls],
            env=dict(os.environ, TIMELINE=str(tl)))
        mp4 = next(md.glob(f"videos/{py.stem}/1440p30/{cls}.mp4"))
        run(["ffmpeg", "-y", "-loglevel", "error", "-i", mp4, "-c", "copy", "-movflags", "+faststart", OUT / f"video/{slug}-manim.mp4"])
        T = json.load(open(tl)); at = T["scenes"][1]["start"] + 3 if len(T["scenes"]) > 1 else 2
        run(["ffmpeg", "-y", "-loglevel", "error", "-ss", str(at), "-i", OUT / f"video/{slug}-manim.mp4", "-frames:v", "1", "-q:v", "3", OUT / f"video/{slug}-manim.jpg"])


def build():
    run([MPY, HERE / "build_page.py", SRC["lesson"], old_meta(), OUT / "media.json", OUT, f"--tour={OUT / 'tour/media.json'}"])


def publish():
    dst = REPO / "web/redo" / LID; dst.mkdir(parents=True, exist_ok=True)
    run(["rsync", "-a", "--delete", f"{OUT}/", f"{dst}/"])


STEPS = {"check": check, "jobs": jobs, "tts": tts, "audio": audio, "stills": stills, "render": render, "build": build, "publish": publish}
for s in (["jobs", "tts", "audio", "render", "build"] if STAGES == ["all"] else STAGES):
    print(f"[{LID}] {s}", flush=True)
    STEPS[s]()
