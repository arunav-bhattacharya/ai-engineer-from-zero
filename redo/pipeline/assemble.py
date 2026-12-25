#!/usr/bin/env python3
"""Join the sentence clips of a Listen track into one timed MP3.
usage: assemble.py LESSON_ID NARRATION.json CLIPS_ROOT OUT_DIR MEDIA.json [--voices=algieba] [--timing=algieba]
  CLIPS_ROOT/<voice>/<id>.wav are the sentences align.py cut from the takes (lesson.py passes .work/LID/segs).
Writes OUT_DIR/audio/<voice>/<lid>.mp3 and MEDIA.json (the voices, the length and the chapters). The length of each sentence of
the --timing voice is checked against its number of words."""
import json, os, pathlib, subprocess, sys, tempfile
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from voice import gap_after_sentence, podcast_jobs

args = [a for a in sys.argv[1:] if not a.startswith("--")]
opt = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--"))
LID, NARR, CLIPS, OUT, MEDIA_OUT = args
VOICES = opt.get("voices", "algieba").split(",")
TIMING = opt.get("timing", "algieba")
SR = 24000
OUT = pathlib.Path(OUT)


def clip(voice, cid):
    import assemble_lib
    return assemble_lib.clip(CLIPS, voice, cid)


def check(cid, text, a):
    w = max(1, len(text.split())); s = len(a) / SR
    if not (0.18 <= s / w <= 0.9): print(f"  CHECK {cid}: {s:.2f}s for {w} words: {text[:60]}")


def write_mp3(a, path):
    path = pathlib.Path(path); path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as td:
        w = os.path.join(td, "a.wav"); sf.write(w, a, SR)
        r = subprocess.run(["ffmpeg", "-hide_banner", "-i", w, "-af", "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
        m = json.loads(r[r.rindex("{"): r.rindex("}") + 1])
        f = (f"loudnorm=I=-16:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
             f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", w, "-af", f, "-ar", str(SR), "-ac", "1", "-c:a", "libmp3lame", "-b:a", "96k", str(path)], check=True)


media = {"voices": VOICES, "listen": {"voices": {}}}

# Listen (podcast): sentences with pacing, paragraphs and chapters.
N = json.load(open(NARR))
pj = podcast_jobs(LID, N["chapters"])
for v in VOICES:
    parts, t, chapters, prev = [], 0.0, [], None
    for j in pj:
        _, _, ci, pi, k = j["id"].split("_")
        ci, pi = int(ci), int(pi)
        if prev is not None:
            pc, pp, ps = prev
            if ci != pc: g = 1.6
            elif pi != pp: g = 0.95
            else: g = gap_after_sentence(ps, j["cap"])
            if j["cap"].endswith("...") is False and ps.endswith("..."): g = max(g, 1.2)
            parts.append(np.zeros(int(g * SR), np.float32)); t += g
        if prev is None or ci != prev[0]:
            chapters.append({"title": N["chapters"][ci]["title"], "t": round(t, 2)})
        a = clip(v, j["id"]);
        if v == TIMING: check(j["id"], j["cap"], a)
        parts.append(a); t += len(a) / SR; prev = (ci, pi, j["cap"])
    a = np.concatenate(parts + [np.zeros(int(0.8 * SR), np.float32)])
    write_mp3(a, OUT / "audio" / v / f"{LID}.mp3")
    media["listen"]["voices"][v] = {"src": f"audio/{v}/{LID}.mp3", "duration": round(len(a) / SR, 2), "chapters": chapters}
    print(f"listen {v}: {len(a) / SR:.1f}s, {len(chapters)} chapters")
json.dump(media, open(MEDIA_OUT, "w"), indent=1, ensure_ascii=False)
print("media ->", MEDIA_OUT)
