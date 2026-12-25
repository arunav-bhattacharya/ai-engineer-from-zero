"""Shared audio helpers for the tour (and later the other assemblers): read a clip, fit it to a slot, write a normalised MP3."""
import json, os, pathlib, subprocess, tempfile
import numpy as np, soundfile as sf

SR = 24000


def clip(clips, voice, cid):
    """One sentence, mono, silence trimmed at both ends. It keeps 30 ms of air before the first sound and 120 ms after the
    last one, with soft edges (15 ms in, 60 ms out) over that air only, so a word never ends on a hard cut."""
    a, sr = sf.read(os.path.join(clips, voice, cid + ".wav"), dtype="float32")
    if a.ndim > 1: a = a.mean(axis=1)
    assert sr == SR, sr
    env = np.convolve(np.abs(a), np.ones(240) / 240, mode="same")
    on = np.where(env > 10 ** (-50 / 20))[0]
    if len(on): a = a[max(0, on[0] - 720): min(len(a), on[-1] + int(.12 * SR))].copy()
    fi, fo = min(len(a) // 4, int(.015 * SR)), min(len(a) // 4, int(.06 * SR))
    if fi: a[:fi] *= np.linspace(0, 1, fi, dtype=np.float32)
    if fo: a[-fo:] *= np.linspace(1, 0, fo, dtype=np.float32) ** 2
    return a


def fit(a, slot):
    """A clip longer than its slot is sped up a little, at most 8%."""
    if len(a) / SR <= slot: return a
    f = min(1.08, (len(a) / SR) / slot)
    y = subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-filter:a", f"atempo={f}", "-f", "f32le", "-"],
                       input=a.tobytes(), capture_output=True).stdout
    return np.frombuffer(y, np.float32)


def write_mp3(a, path):
    """Two-pass loudnorm to -16 LUFS, then MP3 at 96 kbps."""
    path = pathlib.Path(path); path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as td:
        w = os.path.join(td, "a.wav"); sf.write(w, a, SR)
        r = subprocess.run(["ffmpeg", "-hide_banner", "-i", w, "-af", "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
        m = json.loads(r[r.rindex("{"): r.rindex("}") + 1])
        f = (f"loudnorm=I=-16:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
             f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", w, "-af", f, "-ar", str(SR), "-ac", "1", "-c:a", "libmp3lame", "-b:a", "96k", str(path)], check=True)
