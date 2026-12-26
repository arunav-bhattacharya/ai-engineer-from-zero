"""Add a background score to the player of every video (owner, 2026-12-25: "in future I could dynamically add more background scores").

  python3 redo/pipeline/addscore.py ID "Name" FILE           a music file (mp3, wav, m4a ...). Use only music that you may put on a public site
  python3 redo/pipeline/addscore.py ID "Name" FILE --loop FROM LENGTH    a file made for a loop (seconds): the player jumps back by LENGTH from any place after
                                                             FROM + LENGTH. The file needs 0.3 s more music than that at its end, and gets no fades
  python3 redo/pipeline/addscore.py ID "Name" --style piano  made here, with no licence to track: cinema, marimba, piano, ambient, lofi, strings
  python3 redo/pipeline/addscore.py ID --remove              takes it out of the list
  --group "Warm piano" --label "AI 1"                        with FILE or --style: the track stands in the row of its group in the menu. A track that has both keeps them

It writes web/scores/ID.mp3 (4 minutes at most from --style, a file keeps its length, both play in a loop) and web/scores/scores.json.
The player reads this list when it opens the menu, so no page and no film is built again: deploy web/ and it is there.
Each track gets the same loudness, -25 LUFS. The player sets it down to 19 dB under the voice at the middle of its slider.
The tracks with "-ai1" and "-ai2" were made with Stable Audio 3. They are not CC0, and nobody may use them to train a foundational AI model.
The first one, "film", is the score that is mixed into the films; its track is for the other settings of the slider.
"""
import json, pathlib, re, subprocess, sys, tempfile

REPO = pathlib.Path(__file__).resolve().parents[2]; OUT = REPO / "web/scores"; LIST = OUT / "scores.json"
MUSIC = REPO / "plugins/concept-video/skills/concept-video/engine/audio/score.py"
PY = next((p for p in (pathlib.Path.home() / "voice-samples/.venv/bin/python", pathlib.Path.home() / ".cache/concept-video/venv/bin/python") if p.exists()), sys.executable)


def main():
    if len(sys.argv) < 3: sys.exit(__doc__)
    sid, name = sys.argv[1], sys.argv[2]; OUT.mkdir(parents=True, exist_ok=True); L = json.loads(LIST.read_text()) if LIST.exists() else []
    if not re.fullmatch(r"[a-z][a-z0-9-]{1,30}", sid) or sid == "off": sys.exit("ID: small letters, digits and -, and not 'off'")
    dst = OUT / ("cinematic.mp3" if sid == "film" else sid + ".mp3")
    if name == "--remove":
        if sid == "film": sys.exit("the score of the films stays")
        dst.unlink(missing_ok=True); L = [x for x in L if x["id"] != sid]
    else:
        with tempfile.TemporaryDirectory() as t:
            if sys.argv[3] == "--style":
                src = pathlib.Path(t) / "s.wav"; beats = ["QUESTION", "FAMILIAR", "MAP", "SHOW", "ANALOGY", "SHRINK", "NAME", "RECAP"]
                sc = [{"start": i * 30, "end": i * 30 + 30, "beat": b, "lines": []} for i, b in enumerate(beats)]; tl = pathlib.Path(t) / "t.json"; tl.write_text(json.dumps({"duration": 240, "scenes": sc}))
                subprocess.run([PY, MUSIC, tl, src, sys.argv[4], "11"], check=True, stdout=subprocess.DEVNULL)
            else: src = pathlib.Path(sys.argv[3])
            loop = [float(x) for x in sys.argv[sys.argv.index("--loop") + 1:][:2]] if "--loop" in sys.argv else []
            eq = "equalizer=f=2500:t=q:w=1.2:g=-5"      # room for the voice, the same as in the films
            m = subprocess.run(["ffmpeg", "-hide_banner", "-i", src, "-af", eq + ",ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
            loud, peak = float(re.findall(r"^\s+I:\s+(-?[\d.]+) LUFS", m, re.M)[-1]), float(re.findall(r"^\s+Peak:\s+(-?[\d.]+) dBFS", m, re.M)[-1]); g = min(-25 - loud, -1.5 - peak)
            d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", src], capture_output=True, text=True).stdout)
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-map", "0:a:0", "-af", f"{eq},volume={g:.2f}dB" + ("" if loop else f",afade=t=in:d=1.5,afade=t=out:st={d - 2.5:.2f}:d=2.5"), "-ar", "44100", "-ac", "2", "-c:a", "libmp3lame", "-b:a", "128k", "-map_metadata", "-1", dst], check=True)
        new = {"id": sid, "name": name, "src": f"/scores/{dst.name}", **({"from": loop[0], "loop": loop[1]} if loop else {})}; old = next((x for x in L if x["id"] == sid), {})
        for k in ("group", "label"):      # the place in the menu: a new value, or the one that the track had
            v = sys.argv[sys.argv.index("--" + k) + 1] if "--" + k in sys.argv else old.get(k)
            if v: new[k] = v
        L = [new if x["id"] == sid else x for x in L] if any(x["id"] == sid for x in L) else L + [new]
        print(f"{dst.relative_to(REPO)}: {d / 60:.1f} min, {dst.stat().st_size / 2 ** 20:.1f} MiB, loudness {loud + g:.1f} LUFS")
    L.sort(key=lambda x: x["id"] != "film"); LIST.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n"); print("scores:", ", ".join(x["name"] for x in L))


if __name__ == "__main__": main()
