#!/usr/bin/env python3
"""Check the media of every live lesson: the lesson video, its captions and the Listen audio.

usage: python3 redo/pipeline/mediacheck.py [LID ...] [--web DIR] [--json OUT]

Reads web/lessons/live.json (or the LIDs given). The lesson record (redo/content/LID.json) names the lesson video ("video": SLUG).
For the video it checks:
  files      video/SLUG.mp4, SLUG.jpg (the poster), SLUG.vtt (the captions) and SLUG.json (the length) exist
  duration   the mp4 and the "secs" of SLUG.json agree within 1 second
  streams    the mp4 has one video stream and one audio stream (the voice and the score are in it)
  captions   the WebVTT cues are in order, and the last cue ends inside the video
For Listen it checks that audio/listen.json names a file for the voice, that the file exists, and that its length is the
listed duration within 1 second. For a lesson with a video that file is the video. Only the measured length of a file counts,
never a listed one alone. A lesson with no video and no Listen track is listed, not failed.
Exit 1 if any check fails. Needs ffprobe.
"""
import json
import pathlib
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor

REPO = pathlib.Path(__file__).resolve().parent.parent.parent
LIMIT, CUE = 1.0, 0.01


def probe(path):
    """{'format': seconds, 'video': seconds, 'audio': seconds, 'nv': n, 'na': n} from ffprobe."""
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_type,duration",
                          "-of", "json", str(path)], capture_output=True, text=True)
    if out.returncode:
        return None
    data = json.loads(out.stdout)
    res = {"format": float(data["format"].get("duration") or 0), "nv": 0, "na": 0}
    for s in data.get("streams", []):
        kind = s.get("codec_type")
        if kind in ("video", "audio"):
            res["n" + kind[0]] += 1
            if s.get("duration"):
                res[kind] = float(s["duration"])
    return res


def stamp(t):
    h, m, s = t.split(":")
    return int(h) * 3600 + int(m) * 60 + float(s)


def vtt_cues(path):
    cues, text = [], path.read_text(encoding="utf-8")
    for block in re.split(r"\n\s*\n", text.strip())[1:]:
        lines = block.splitlines()
        for i, line in enumerate(lines):
            m = re.match(r"(\d+:\d\d:\d\d\.\d+)\s+-->\s+(\d+:\d\d:\d\d\.\d+)", line)
            if m:
                cues.append([stamp(m[1]), stamp(m[2]), " ".join(lines[i + 1:]).strip()])
                break
    return cues


def check_video(d, slug):
    vid, fails = d / "video", []
    for x in ("mp4", "jpg", "vtt", "json"):
        if not (vid / f"{slug}.{x}").exists():
            fails.append(f"no video/{slug}.{x}")
    p = probe(vid / f"{slug}.mp4") if (vid / f"{slug}.mp4").exists() else None
    if p is None:
        return fails + [f"{slug}: ffprobe cannot read the mp4"], None
    if (p["nv"], p["na"]) != (1, 1):
        fails.append(f"{slug}: the mp4 has {p['nv']} video and {p['na']} audio streams, not 1 and 1")
    if (vid / f"{slug}.json").exists():
        secs = float(json.loads((vid / f"{slug}.json").read_text())["secs"])
        if abs(secs - p["format"]) > LIMIT:
            fails.append(f"{slug}: the mp4 is {p['format']:.2f} s, {slug}.json says {secs}")
    if (vid / f"{slug}.vtt").exists():
        cues = vtt_cues(vid / f"{slug}.vtt")
        if not cues:
            fails.append(f"{slug}: the captions have no cues")
        for i, (a, b, _) in enumerate(cues):
            if b <= a or (i and a < cues[i - 1][1] - CUE):
                fails.append(f"{slug}: caption {i + 1} is out of order")
                break
        if cues and cues[-1][1] > p["format"] + CUE:
            fails.append(f"{slug}: the last caption ends at {cues[-1][1]:.3f} s, after the video ({p['format']:.3f} s)")
    return fails, p["format"]


def check_listen(d):
    lj = d / "audio" / "listen.json"
    if not lj.exists():
        return [], None
    fails, length = [], None
    voices = json.loads(lj.read_text()).get("voices", {})
    if list(voices) != ["algieba"]:
        fails.append(f"the voices of listen.json are {list(voices)}, not ['algieba']")
    for e in voices.values():
        got = probe(d / e["src"]) if (d / e["src"]).exists() else None
        if got is None:
            fails.append(f"no Listen file {e['src']}, or ffprobe cannot read it")
            continue
        length = got["format"]
        if abs(length - float(e.get("duration") or 0)) > LIMIT:
            fails.append(f"Listen {e['src']} is {length:.2f} s, listen.json says {e.get('duration')}")
    return fails, length


def check_lesson(web, lid):
    d = web / "lessons" / lid
    slug = json.loads((REPO / f"redo/content/{lid}.json").read_text()).get("video")
    fails, video = check_video(d, slug) if slug else ([], None)
    f, listen = check_listen(d)
    return lid, slug, fails + f, {"video": video, "listen": listen}


def main(argv):
    web = REPO / "web"
    if "--web" in argv:
        web = pathlib.Path(argv[argv.index("--web") + 1])
    out = argv[argv.index("--json") + 1] if "--json" in argv else None
    skip = {web.as_posix(), out}
    lids = [a for a in argv if not a.startswith("--") and a not in skip]
    if not lids:
        lids = json.loads((web / "lessons" / "live.json").read_text())
        lids = list(lids) if not isinstance(lids, list) else lids
    with ThreadPoolExecutor(8) as pool:
        rows = list(pool.map(lambda lid: check_lesson(web, lid), lids))
    nfail = 0
    none = [lid for lid, slug, _, i in rows if not slug and i["listen"] is None]
    for lid, _, fails, _ in rows:
        for f in fails:
            print(f"FAIL {lid}: {f}")
        nfail += len(fails)
    print(f"{len(lids)} lessons, {sum(1 for r in rows if r[1])} lesson videos, {sum(1 for r in rows if r[3]['listen'])} Listen tracks, {nfail} failures")
    if none:
        print("no video and no Listen track: " + " ".join(none))
    if out:
        pathlib.Path(out).write_text(json.dumps({lid: {"slug": slug, "fails": f, **i} for lid, slug, f, i in rows}, indent=1))
    return 1 if nfail else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
