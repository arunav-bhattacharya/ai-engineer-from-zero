"""Put a soft score under each lesson video's narration, loud enough to fill the pauses.
usage: music.py LID [LID...] [--below=19] [--style=marimba] [--force]

The level was 38 dB under the voice with a 900 ms duck release. The owner could not hear it: inside the 1.2 s pauses
the score sat near -64 dB, because the duck never recovered before the next sentence. Now it is 22 dB under, with a
300 ms release, so it sat near -43 dB in a pause (about 27 dB under the speaking voice). The owner still found it very
faint, so it is 19 dB under now, 3 dB louder: near -40 dB in a pause.

For each video of a lesson and each voice, score.py writes a score that follows the video's teaching beats. The score
sits BELOW dB under the voice's loudness, with a dip near 2.5 kHz to keep the words clear, and it ducks a few dB more
while someone speaks. The mix replaces redo/sample/LID/vvoice/<voice>/<slug>.mp3, the track that the page plays in sync
with the silent video. The Listen audio and the tour keep the voice alone.

redo/sample/LID/vvoice/music.json records the style, the level and the git blob ids of the clean and the mixed track:
- a second run skips a track that already has this music;
- after golive takes a fresh voice track from a week branch, the track is clean again and gets mixed again;
- to change the level or the style later, the clean track comes from .work/music/clean/ or from its git blob.
The file also changes the media version that build_page.py puts on every link, so browsers fetch the new tracks."""
import json, os, re, shutil, subprocess, sys, tempfile, zlib
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
PY = sys.executable
args = [a for a in sys.argv[1:] if not a.startswith("--")]
opt = dict(a[2:].split("=", 1) if "=" in a else (a[2:], "1") for a in sys.argv[1:] if a.startswith("--"))
BELOW = float(opt.get("below", 19)); STYLE = opt.get("style", "marimba"); FORCE = "force" in opt
EQ = "equalizer=f=2500:t=q:w=1.2:g=-5"
DUCK = "sidechaincompress=threshold=0.015:ratio=3:attack=150:release=300:makeup=1"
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


def clean_copy(lid, voice, slug, entry, mp3):
    """The voice-only track: the file itself when it is clean, else the cached copy or the git blob."""
    keep = CACHE / "clean" / lid / voice / f"{slug}.mp3"
    if not entry or blob(mp3) != entry.get("mixed"):
        keep.parent.mkdir(parents=True, exist_ok=True); shutil.copy(mp3, keep); return keep
    if keep.exists() and blob(keep) == entry["clean"]: return keep
    data = subprocess.run(["git", "-C", str(REPO), "cat-file", "blob", entry["clean"]], capture_output=True)
    if data.returncode: raise SystemExit(f"{lid} {voice} {slug}: the clean track {entry['clean'][:8]} is not in the cache or in git")
    keep.parent.mkdir(parents=True, exist_ok=True); keep.write_bytes(data.stdout); return keep


def score(lid, slug, seed):
    out = CACHE / "score" / f"{slug}-{STYLE}-{seed}.wav"; tl = REPO / f"redo/sample/{lid}/video/{slug}.timeline.json"
    if not out.exists() or out.stat().st_mtime < tl.stat().st_mtime:
        out.parent.mkdir(parents=True, exist_ok=True); sh(PY, HERE / "score.py", tl, out, STYLE, seed)
    return out


def mix(music, voice, out):
    v = lufs(voice); m = lufs(music, EQ); gain = (v - BELOW) - m
    sh("ffmpeg", "-hide_banner", "-v", "error", "-y", "-i", music, "-i", voice, "-filter_complex",
       f"[0:a]{EQ},volume={gain:.2f}dB[m];[1:a]aresample=44100,aformat=channel_layouts=stereo,asplit=2[v1][v2];"
       f"[m][v1]{DUCK}[md];[v2][md]amix=inputs=2:normalize=0:duration=first[a]",
       "-map", "[a]", "-c:a", "libmp3lame", "-b:a", "128k", out)
    return v, m + gain


def lesson(lid):
    d = REPO / f"redo/sample/{lid}"; mj = d / "media.json"
    vids = json.load(open(mj)).get("videos", []) if mj.exists() else []
    if not vids: print(f"{lid}: no video"); return
    mk = d / "vvoice/music.json"; marker = json.load(open(mk)) if mk.exists() else {}
    for v in vids:
        slug = v["slug"]; seed = zlib.crc32(slug.encode()) % 1000
        for vdir in sorted(p for p in (d / "vvoice").iterdir() if p.is_dir()):
            mp3 = vdir / f"{slug}.mp3"
            if not mp3.exists(): continue
            entry = marker.get(slug, {}).get(vdir.name)
            want = {"style": STYLE, "below": BELOW, "seed": seed}
            if entry and blob(mp3) == entry.get("mixed") and all(entry.get(k) == x for k, x in want.items()) and not FORCE:
                print(f"{lid} {vdir.name} {slug}: already has this music"); continue
            clean = clean_copy(lid, vdir.name, slug, entry, mp3)
            with tempfile.TemporaryDirectory() as t:
                tmp = Path(t) / "mix.mp3"; vl, ml = mix(score(lid, slug, seed), clean, tmp)
                dv, dm = dur(clean), dur(tmp)
                if abs(dv - dm) > 0.06: raise SystemExit(f"{lid} {slug}: the mix is {dm:.2f} s, the voice {dv:.2f} s")
                shutil.copy(tmp, mp3)
            marker.setdefault(slug, {})[vdir.name] = {**want, "clean": blob(clean), "mixed": blob(mp3)}
            print(f"{lid} {vdir.name} {slug}: {STYLE} {BELOW:g} dB under (voice {vl:.1f} LUFS, music {ml:.1f}), {dm:.2f} s")
    mk.write_text(json.dumps(marker, indent=1, sort_keys=True) + "\n")


for lid in args: lesson(lid)
