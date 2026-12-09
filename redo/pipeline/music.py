#!/usr/bin/env python3
"""A soft background score for each lesson video, as a track of its own that the page plays beside the voice.
usage: music.py LID [LID...] [--below=19] [--style=cinema] [--force]

The score used to be mixed into the voice track. But the page plays the voice track sentence by sentence (app.js), so the
pauses of that track never played: the score was heard only under speech, where the mix ducked it, and the owner found it
very faint at 38, then 22 dB under the voice. Now each video's score is its own track, redo/sample/LID/vvoice/score/<slug>.mp3,
and the voice tracks stay clean. The page plays the score from start to end in step with the video, dips it while a
sentence plays, and lets the viewer turn it off or set its level (Style menu, Audio and video).

score.py writes a score that follows the video's teaching beats, in the cinema style (owner's choice: a string pad,
a cello-like bass line and a flute-like melody; it replaced marimba). Here it gets a dip near 2.5 kHz to keep the words clear,
and a level BELOW dB under the loudness of the timing voice (Algieba). The page's "Medium" level plays the file as it is.

redo/sample/LID/vvoice/music.json records, for each video, the style, the level, the seed, and the git blob ids of the voice
track that set the level and of the score:
- a second run skips a video whose score is up to date;
- an entry in the old form (one per voice, with a "mixed" blob) means that voice track still has the score mixed in: the
  clean track comes back from .work/music/clean/ or from its git blob;
- after golive takes a fresh voice track from a week branch, the score is made again against it.
The score file also changes the media version that build_page.py puts on every link, so browsers fetch the new files."""
import json, re, shutil, subprocess, sys, tempfile, zlib
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
PY = sys.executable
args = [a for a in sys.argv[1:] if not a.startswith("--")]
opt = dict(a[2:].split("=", 1) if "=" in a else (a[2:], "1") for a in sys.argv[1:] if a.startswith("--"))
BELOW = float(opt.get("below", 19)); STYLE = opt.get("style", "cinema"); FORCE = "force" in opt
EQ = "equalizer=f=2500:t=q:w=1.2:g=-5"
TIMING = "algieba"
CACHE = REPO / ".work/music"


def sh(*a, **k):
    return subprocess.run([str(x) for x in a], check=True, capture_output=True, text=True, **k).stdout


def blob(path):
    return sh("git", "-C", REPO, "hash-object", path).strip()


def lufs(path, af=""):
    e = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(path), "-af", (af + "," if af else "") + "ebur128", "-f", "null", "-"],
                       capture_output=True, text=True).stderr
    return float(re.findall(r"^\s+I:\s+(-?[\d.]+) LUFS", e, re.M)[-1])


def dur(path):
    return float(sh("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path))


def unmix(lid, voice, slug, entry, mp3):
    """Put the clean voice track back where an old run mixed the score into it. True when it did."""
    if not (isinstance(entry, dict) and entry.get("mixed") and mp3.exists() and blob(mp3) == entry["mixed"]): return False
    keep = CACHE / "clean" / lid / voice / f"{slug}.mp3"
    if keep.exists() and blob(keep) == entry["clean"]: shutil.copy(keep, mp3)
    else:
        data = subprocess.run(["git", "-C", str(REPO), "cat-file", "blob", entry["clean"]], capture_output=True)
        if data.returncode: raise SystemExit(f"{lid} {voice} {slug}: the clean track {entry['clean'][:8]} is not in the cache or in git")
        mp3.write_bytes(data.stdout)
    if blob(mp3) != entry["clean"]: raise SystemExit(f"{lid} {voice} {slug}: the restored track does not match {entry['clean'][:8]}")
    return True


def score(lid, slug, seed, where):
    """The raw score (about 75 MB of WAV) goes in the caller's temporary folder. A cache of these filled the disk
    (29 GB, 425 files), and it saved almost nothing: a score is made again only when the voice track or the timeline
    changed, and then the cached WAV was out of date anyway."""
    out = Path(where) / f"{slug}-{STYLE}-{seed}.wav"; tl = REPO / f"redo/sample/{lid}/video/{slug}.timeline.json"
    sh(PY, HERE / "score.py", tl, out, STYLE, seed)
    return out


def level(music, voice, out):
    """The score alone, BELOW dB under the voice, exactly as long as the voice track."""
    v = lufs(voice); m = lufs(music, EQ); gain = (v - BELOW) - m; total = dur(voice)
    sh("ffmpeg", "-hide_banner", "-v", "error", "-y", "-i", music, "-af",
       f"{EQ},volume={gain:.2f}dB,apad,atrim=0:{total:.3f},aformat=channel_layouts=stereo",
       "-ar", "44100", "-c:a", "libmp3lame", "-b:a", "96k", out)
    return v, m + gain


def lesson(lid):
    d = REPO / f"redo/sample/{lid}"; mj = d / "media.json"
    vids = json.load(open(mj)).get("videos", []) if mj.exists() else []
    if not vids: print(f"{lid}: no video"); return
    mk = d / "vvoice/music.json"; marker = json.load(open(mk)) if mk.exists() else {}
    voices = sorted(p.name for p in (d / "vvoice").iterdir() if p.is_dir() and p.name != "score")
    for v in vids:
        slug = v["slug"]; seed = zlib.crc32(slug.encode()) % 1000; old = marker.get(slug, {})
        for vo in voices:  # an old mixed voice track goes back to clean
            if unmix(lid, vo, slug, old.get(vo), d / "vvoice" / vo / f"{slug}.mp3"): print(f"{lid} {vo} {slug}: voice track clean again")
        ref = d / "vvoice" / (TIMING if TIMING in voices else voices[0]) / f"{slug}.mp3"
        if not ref.exists(): print(f"{lid} {slug}: no voice track"); continue
        out = d / "vvoice/score" / f"{slug}.mp3"
        want = {"style": STYLE, "below": BELOW, "seed": seed, "voice": blob(ref)}
        if not FORCE and out.exists() and all(old.get(k) == x for k, x in want.items()) and old.get("score") == blob(out):
            print(f"{lid} {slug}: already has this score"); continue
        out.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory() as t:
            tmp = Path(t) / "score.mp3"; vl, ml = level(score(lid, slug, seed, t), ref, tmp)
            dv, ds = dur(ref), dur(tmp)
            if abs(dv - ds) > 0.06: raise SystemExit(f"{lid} {slug}: the score is {ds:.2f} s, the voice {dv:.2f} s")
            shutil.copy(tmp, out)
        marker[slug] = {**want, "score": blob(out)}
        print(f"{lid} {slug}: {STYLE} score {BELOW:g} dB under (voice {vl:.1f} LUFS, score {ml:.1f}), {ds:.2f} s")
    mk.write_text(json.dumps(marker, indent=1, sort_keys=True) + "\n")


for lid in args: lesson(lid)
