"""latelines.py: find Manim scenes whose last line is drawn too late.

Rule: every line must be fully drawn by the scene end minus 1.6 s.

For each scene, the script reads the frames of the last 4 s (from the scene start
if the scene is shorter), up to the start of the close fade (scene end - 0.55 s),
at 20 fps, scaled to 320x180 grey. It finds the last frame that differs from the
frame before it (mean absolute difference > 0.02 of 255). The margin is the scene
end minus the time of that change. A margin under the limit prints LATE.

A margin equal to the window length means nothing changed in the window.
Steps are 0.05 s, so a margin of exactly 1.60 passes.

Run it with a Python that has numpy (the ASR venv has it):
  ~/.cache/afz-redo/asr-venv/bin/python redo/pipeline/latelines.py redo/sample/w09d7/video/w09d7-review-manim.mp4
  ~/.cache/afz-redo/asr-venv/bin/python redo/pipeline/latelines.py --late-only redo/sample/w0*/video/*-manim.mp4
Options: --limit 1.6 (seconds), --late-only (print only LATE scenes, and "ok" per video).
The timeline is the file next to the video: X-manim.mp4 -> X.timeline.json.
"""
import sys, json, os, subprocess
import numpy as np

W, H, FPS, WINDOW, FADE = 320, 180, 20, 4.0, 0.6


def scan(mp4, limit):
    tl_path = mp4[: -len("-manim.mp4")] + ".timeline.json"
    tl = json.load(open(tl_path))
    out = []
    for i, s in enumerate(tl["scenes"]):
        t0 = max(s["start"], s["end"] - WINDOW)
        t1 = s["end"] - FADE
        raw = subprocess.run(
            ["ffmpeg", "-v", "error", "-ss", f"{t0:.3f}", "-t", f"{t1 - t0:.3f}", "-i", mp4,
             "-vf", f"fps={FPS},scale={W}:{H},format=gray", "-f", "rawvideo", "-"],
            capture_output=True).stdout
        f = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.int16)
        d = np.abs(np.diff(f, axis=0)).mean(axis=(1, 2)) if len(f) > 1 else np.zeros(0)
        ch = np.where(d > 0.02)[0]
        last = t0 + (ch[-1] + 1) / FPS if len(ch) else t0
        m = round(s["end"] - last, 2)
        out.append((i + 1, s["id"], s["end"], last, m, m < limit))
    return out


def main(argv):
    limit, late_only, files = 1.6, False, []
    it = iter(argv)
    for a in it:
        if a == "--limit":
            limit = float(next(it))
        elif a == "--late-only":
            late_only = True
        else:
            files.append(a)
    for mp4 in files:
        if not mp4.endswith("-manim.mp4") or not os.path.exists(mp4):
            print(f"{mp4}: skipped (not an existing -manim.mp4)")
            continue
        name = os.path.basename(mp4)[: -len("-manim.mp4")]
        rows = scan(mp4, limit)
        late = [r for r in rows if r[5]]
        if late_only:
            print(f"{name}: " + ("; ".join(f"scene {n} {sid} margin {m:.2f}" for n, sid, _, _, m, _ in late) if late else "ok"))
        else:
            for n, sid, end, last, m, bad in rows:
                print(f"{name} {n} {sid:<10} end {end:7.2f}  last change {last:7.2f}  margin {m:4.2f}{'  LATE' if bad else ''}")


if __name__ == "__main__":
    main(sys.argv[1:])
