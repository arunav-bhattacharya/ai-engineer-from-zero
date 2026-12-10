#!/usr/bin/env python3
"""Join per-sentence clips into timed tracks.
usage: assemble.py LESSON_ID NARRATION.json VIDEOS_DIR CLIPS_ROOT OUT_DIR MEDIA.json [--voices algieba,despina] [--timing algieba]
  VIDEOS_DIR holds the video scripts (<slug>.json, scenes of lines).
  CLIPS_ROOT/<voice>/<id>.wav are the sentences align.py cut from the takes (lesson.py passes .work/LID/segs).
Writes OUT_DIR/vvoice/<voice>/<slug>.mp3, OUT_DIR/audio/<voice>/<lid>.mp3, OUT_DIR/video/<slug>.timeline.json and MEDIA.json.
The video timeline is set by the --timing voice (Algieba) plus a small slack per sentence; other voices fit its slots."""
import json, os, pathlib, subprocess, sys, tempfile
import numpy as np, soundfile as sf
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from voice import (sentences, gap_after_sentence, video_gap_after_sentence, video_gap_after_line, video_jobs, podcast_jobs,
                   guess_stop, ends_on_guess, VIDEO_GUESS_GAP)

args = [a for a in sys.argv[1:] if not a.startswith("--")]
opt = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--"))
LID, NARR, VDIR, CLIPS, OUT, MEDIA_OUT = args
VOICES = opt.get("voices", "algieba").split(",")
TIMING = opt.get("timing", "algieba")
SR, SLACK, SCENE_IN, SCENE_OUT = 24000, 0.15, 0.4, 0.6  # video pacing: see voice.py
OUT = pathlib.Path(OUT)


def clip(voice, cid):
    import assemble_lib
    return assemble_lib.clip(CLIPS, voice, cid)


def check(cid, text, a):
    w = max(1, len(text.split())); s = len(a) / SR
    if not (0.18 <= s / w <= 0.9): print(f"  CHECK {cid}: {s:.2f}s for {w} words: {text[:60]}")


def write_mp3(a, path, total=None):
    path = pathlib.Path(path); path.parent.mkdir(parents=True, exist_ok=True)
    if total: a = np.concatenate([a, np.zeros(max(0, int(total * SR) - len(a)), np.float32)])
    with tempfile.TemporaryDirectory() as td:
        w = os.path.join(td, "a.wav"); sf.write(w, a, SR)
        r = subprocess.run(["ffmpeg", "-hide_banner", "-i", w, "-af", "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
        m = json.loads(r[r.rindex("{"): r.rindex("}") + 1])
        f = (f"loudnorm=I=-16:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
             f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", w, "-af", f, "-ar", str(SR), "-ac", "1", "-c:a", "libmp3lame", "-b:a", "96k", str(path)], check=True)


media = {"voices": VOICES, "videos": [], "cues": {}, "sent": {}, "vlen": {}, "listen": {"voices": {}}}

# Videos: one timeline from the timing voice; every voice is laid on it.
for vf in sorted(pathlib.Path(VDIR).glob(f"{LID}-*.json")):
    V = json.load(open(vf)); slug = V["slug"]
    jobs = {j["id"]: j for j in video_jobs(V)}
    T = {v: {i: clip(v, i) for i in jobs} for v in VOICES}
    for i, a in T[TIMING].items(): check(i, jobs[i]["cap"], a)
    t, scenes, cues, plan = 0.0, [], [], {v: [] for v in VOICES}
    for si, sc in enumerate(V["scenes"]):
        s0 = t; t += SCENE_IN; lines = []
        for li, line in enumerate(sc["lines"]):
            l0 = t; ss = sentences(line); gk = guess_stop(ss)
            for k, s in enumerate(ss):
                cid = f"V_{slug}_{si:02d}_{li:02d}_{k}"
                d = len(T[TIMING][cid]) / SR + SLACK
                for v in VOICES: plan[v].append((t, cid))
                t += d
                if k < len(ss) - 1: t += VIDEO_GUESS_GAP if k == gk else video_gap_after_sentence(s, ss[k + 1])
            cues.append([round(l0, 3), round(t, 3), line.replace(" ...", "").replace("...", "")])
            lines.append({"start": round(l0, 3), "end": round(t, 3), "text": line})
            if li < len(sc["lines"]) - 1:
                t += video_gap_after_line(line, sc["lines"][li + 1])
        # a scene that ends on a guess holds its last frame, so the reveal in the next scene still comes 2.3 s later
        last_guess = si < len(V["scenes"]) - 1 and sc["lines"] and ends_on_guess(sc["lines"][-1])
        t += max(SCENE_OUT, VIDEO_GUESS_GAP - SCENE_IN) if last_guess else SCENE_OUT
        scenes.append({"id": sc["id"], "beat": sc["beat"], "start": round(s0, 3), "end": round(t, 3), "lines": lines})
    total = round(t, 3)
    tl = {"slug": slug, "title": V["title"], "duration": total, "scenes": scenes}
    (OUT / "video").mkdir(parents=True, exist_ok=True)
    json.dump(tl, open(OUT / "video" / f"{slug}.timeline.json", "w"), indent=1)
    media["sent"][slug] = {}
    for v in VOICES:
        buf = np.zeros(int((total + 1) * SR), np.float32); sent = []
        for start, cid in plan[v]:
            a = T[v][cid]; slot = len(T[TIMING][cid]) / SR + SLACK
            if len(a) / SR > slot:  # another voice runs long: speed it up a little, at most 8%
                f = min(1.08, (len(a) / SR) / slot)
                y = subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-filter:a", f"atempo={f}", "-f", "f32le", "-"],
                                   input=a.tobytes(), capture_output=True).stdout
                a = np.frombuffer(y, np.float32)
            i0 = int(start * SR); buf[i0:i0 + len(a)] += a[: len(buf) - i0]
            sent.append([round(start, 3), round(len(a) / SR, 3)])
        write_mp3(buf[: int(total * SR)], OUT / "vvoice" / v / f"{slug}.mp3")
        media["sent"][slug][v] = sent
    media["cues"][slug] = cues
    media["vlen"][slug] = f"{int(total // 60)}:{int(total % 60):02d}"
    media["videos"].append({"slug": slug, "title": V["title"], "after": V["after"], "duration": total})
    print(f"video {slug}: {total:.1f}s, {len(cues)} lines")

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
