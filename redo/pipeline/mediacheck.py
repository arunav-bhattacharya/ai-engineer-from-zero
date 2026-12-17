#!/usr/bin/env python3
"""Check the media of every live lesson: video and voice durations, captions and Listen audio.

usage: python3 redo/pipeline/mediacheck.py [LID ...] [--web DIR] [--json OUT]

Reads web/lessons/live.json (or the LIDs given) and, for each lesson, web/lessons/LID/media.json. For each video it checks:
  files      SLUG-iso.mp4 (House 3D), SLUG-manim.mp4, SLUG.vtt, SLUG.timeline.json and vvoice/VOICE/SLUG.mp3 exist
  duration   House 3D, Manim, the voice mp3, the timeline and media.json agree within 0.1 s (the project limit)
  score      vvoice/score/SLUG.mp3, where it exists (the page plays it only then), has the same length
  streams    each mp4 has one video stream. The mp4 files are silent: the page plays the voice mp3 (and the score) with
             them, so an audio stream in an mp4 is a failure too (it would play twice)
  captions   the WebVTT cues are the media.json cues (same count, times within 0.01 s, same text), in order,
             and the last cue ends inside the video
For Listen it checks that audio/listen.json names a file for each voice of media.json, that the file exists, and that
its length is the listed duration within 0.5 s. Only the measured length of a file counts, never a listed one alone.
A lesson with no media.json has no videos or Listen yet; it is listed, not failed.
Exit 1 if any check fails. Needs ffprobe.
"""
import json
import pathlib
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor

REPO = pathlib.Path(__file__).resolve().parent.parent.parent
LIMIT, CUE, LISTEN = 0.1, 0.01, 0.5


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


def check_video(d, v, voices, media):
    slug, fails, info = v["slug"], [], {}
    vid = d / "video"
    files = {"iso": vid / f"{slug}-iso.mp4", "manim": vid / f"{slug}-manim.mp4", "vtt": vid / f"{slug}.vtt",
             "timeline": vid / f"{slug}.timeline.json"}
    files.update({f"voice-{x}": d / "vvoice" / x / f"{slug}.mp3" for x in voices})
    score = d / "vvoice" / "score" / f"{slug}.mp3"
    for k, p in files.items():
        if not p.exists():
            fails.append(f"{slug}: no {k} file ({p.relative_to(d.parent.parent)})")
    lengths = {"media.json": float(v.get("duration") or 0)}
    if files["timeline"].exists():
        lengths["timeline"] = float(json.loads(files["timeline"].read_text())["duration"])
    if score.exists():
        files["score"] = score
    for k in ["iso", "manim", "score"] + [f"voice-{x}" for x in voices]:
        if k not in files or not files[k].exists():
            continue
        p = probe(files[k])
        if p is None:
            fails.append(f"{slug}: ffprobe cannot read {k}")
            continue
        lengths[k] = p["format"]
        if k in ("iso", "manim"):
            if p["nv"] != 1 or p["na"] != 0:
                fails.append(f"{slug}: {k} has {p['nv']} video and {p['na']} audio streams, not 1 and 0")
    info["lengths"] = lengths
    ref = lengths.get("timeline", lengths["media.json"])
    for k, t in lengths.items():
        if abs(t - ref) > LIMIT:
            fails.append(f"{slug}: {k} is {t:.3f} s, the timeline is {ref:.3f} s (diff {t - ref:+.3f})")
    want = media.get("cues", {}).get(slug) or []
    if files["vtt"].exists():
        got = vtt_cues(files["vtt"])
        if len(got) != len(want):
            fails.append(f"{slug}: vtt has {len(got)} cues, media.json {len(want)}")
        else:
            for i, (g, w) in enumerate(zip(got, want)):
                if abs(g[0] - w[0]) > CUE or abs(g[1] - w[1]) > CUE or " ".join(g[2].split()) != " ".join(str(w[2]).split()):
                    fails.append(f"{slug}: vtt cue {i + 1} differs from media.json ({g[0]:.3f}-{g[1]:.3f} vs {w[0]}-{w[1]})")
                    break
        for i in range(len(got)):
            if got[i][1] <= got[i][0] or (i and got[i][0] < got[i - 1][1] - CUE):
                fails.append(f"{slug}: vtt cue {i + 1} is out of order")
                break
        video_len = min([lengths[k] for k in ("iso", "manim") if k in lengths] or [ref])
        if got and got[-1][1] > video_len + CUE:
            fails.append(f"{slug}: last cue ends at {got[-1][1]:.3f} s, after the video ({video_len:.3f} s)")
    return fails, info


def check_lesson(web, lid):
    d = web / "lessons" / lid
    if not (d / "media.json").exists():
        return lid, None, [], {}
    media = json.loads((d / "media.json").read_text())
    voices = media.get("voices") or []
    fails, info = [], {"videos": {}}
    if voices != ["algieba"]:
        fails.append(f"voices are {voices}, not ['algieba']")
    lj = d / "audio" / "listen.json"
    if not lj.exists():
        fails.append("no audio/listen.json")
    else:
        listen = json.loads(lj.read_text()).get("voices", {})
        for x in voices:
            entry = listen.get(x)
            if not entry:
                fails.append(f"listen.json has no {x} entry")
                continue
            p = d / entry["src"]
            if not p.exists():
                fails.append(f"no Listen file {entry['src']}")
                continue
            got = probe(p)
            if got is None or abs(got["format"] - float(entry.get("duration") or 0)) > LISTEN:
                fails.append(f"Listen {entry['src']} is {got and got['format']:.2f} s, listen.json says {entry.get('duration')}")
            info["listen"] = got and got["format"]
    for v in media.get("videos", []):
        f, i = check_video(d, v, voices, media)
        fails += f
        info["videos"][v["slug"]] = i
    return lid, len(media.get("videos", [])), fails, info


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
    nfail = nvid = 0
    nomedia = [lid for lid, n, _, _ in rows if n is None]
    for lid, n, fails, _ in rows:
        nvid += n or 0
        for f in fails:
            print(f"FAIL {lid}: {f}")
        nfail += len(fails)
    print(f"{len(lids)} lessons, {len(lids) - len(nomedia)} with media, {nvid} videos, {nfail} failures")
    if nomedia:
        print("no media.json (no videos or Listen yet): " + " ".join(nomedia))
    if out:
        pathlib.Path(out).write_text(json.dumps({lid: {"videos": n, "fails": f, **i} for lid, n, f, i in rows}, indent=1))
    return 1 if nfail else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
