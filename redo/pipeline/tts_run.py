#!/usr/bin/env python3
"""Generate one WAV per job in a cloned voice (my-clone-voices skill: Qwen3-TTS 1.7B on MLX).
Run with the voice venv:  ~/voice-samples/.venv/bin/python redo/pipeline/tts_run.py JOBS.json VOICE OUT_DIR
JOBS.json is a list of {"id", "text"}. Finished files are skipped, so the run can stop and resume.
Each clip keeps the text it speaks in <id>.txt. When a job's text differs from that file, the clip is made again,
so an edited line never keeps its old audio. A clip from before this rule (no .txt) is taken as matching its job."""
import json, os, sys, time
import numpy as np, soundfile as sf
from mlx_audio.tts.utils import load_model

jobs_path, voice, out = sys.argv[1], sys.argv[2], sys.argv[3]
SK = os.path.expanduser("~/.claude/skills/my-clone-voices/refs")
ref, ref_text = os.path.join(SK, voice + ".wav"), open(os.path.join(SK, "ref_text.txt")).read().strip()
jobs = json.load(open(jobs_path))
os.makedirs(out, exist_ok=True)
def spoken(j):
    """The text the clip for job j speaks now, or None when there is no clip."""
    w, t = os.path.join(out, j["id"] + ".wav"), os.path.join(out, j["id"] + ".txt")
    if not os.path.exists(w): return None
    if not os.path.exists(t): open(t, "w").write(j["text"])  # an older clip: adopt it
    return open(t).read()
todo = [j for j in jobs if spoken(j) != j["text"]]
changed = sum(os.path.exists(os.path.join(out, j["id"] + ".wav")) for j in todo)
print(f"{voice}: {len(todo)} of {len(jobs)} clips to make" + (f" ({changed} with changed text)" if changed else ""), flush=True)
if todo:
    m = load_model("mlx-community/Qwen3-TTS-12Hz-1.7B-Base-bf16")
t0, said = time.time(), 0.0
for n, j in enumerate(todo, 1):
    p = os.path.join(out, j["id"] + ".wav")
    parts, sr = [], 24000
    for r in m.generate(text=j["text"], ref_audio=ref, ref_text=ref_text):
        parts.append(np.array(r.audio, dtype=np.float32).squeeze()); sr = getattr(r, "sample_rate", 24000)
    a = np.concatenate(parts)
    sf.write(p + ".part.wav", a, sr); os.replace(p + ".part.wav", p)
    open(p[:-4] + ".txt", "w").write(j["text"])
    said += len(a) / sr
    if n % 10 == 0 or n == len(todo):
        el = time.time() - t0
        print(f"{voice} {n}/{len(todo)}  audio {said:.0f}s  wall {el:.0f}s  x{said / max(el, 1e-6):.2f} realtime", flush=True)
print("ALL DONE", flush=True)
