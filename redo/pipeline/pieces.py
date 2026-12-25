"""Cut the large films into pieces for the upload.

Cloudflare takes no static file over 25 MiB, and a film in 1440p has 25 to 45 MiB. So each mp4 over 24 MiB in web/lessons
gets pieces of 8 MiB next to it (SLUG.mp4.p00, .p01 ...), web/.assetsignore keeps the whole file out of the upload, and
web/lessons/sizes.json lists the sizes of its pieces. worker/index.js joins them: a browser sees one mp4. A jump to a
chapter is faster too, because the worker reads only the piece with that second.
Run it after live_index.py (golive.sh does). Safe to run again: pieces that are right stay, old ones go away.
usage: python3 redo/pipeline/pieces.py
"""
import json, pathlib

WEB = pathlib.Path(__file__).resolve().parents[2] / "web"
MAX, PIECE = 24 * 2 ** 20, 8 * 2 ** 20
MARK = "# films that go up in pieces (pieces.py writes the lines below)"


def cut(f):
    """The pieces of one film; it writes only when the film changed. It gives their sizes."""
    size, mtime = f.stat().st_size, f.stat().st_mtime
    want = [min(PIECE, size - a) for a in range(0, size, PIECE)]
    have = sorted(f.parent.glob(f.name + ".p[0-9][0-9]"))
    if [p.stat().st_size for p in have] != want or any(p.stat().st_mtime < mtime for p in have):
        for p in have: p.unlink()
        with f.open("rb") as src:
            for i in range(len(want)): (f.parent / f"{f.name}.p{i:02d}").write_bytes(src.read(PIECE))
    return want


def main():
    sizes = json.loads((WEB / "lessons/sizes.json").read_text()); large = []
    for f in sorted((WEB / "lessons").glob("*/video/*.mp4")):
        if f.stat().st_size > MAX:
            sizes["/" + str(f.relative_to(WEB))] = cut(f); large.append(f)
    for p in (WEB / "lessons").glob("*/video/*.mp4.p[0-9][0-9]"):      # a film that is small now, or gone
        if p.with_suffix("") not in large: p.unlink()
    (WEB / "lessons/sizes.json").write_text(json.dumps(sizes, separators=(",", ":")) + "\n")
    ig = WEB / ".assetsignore"; rules = ig.read_text().split(MARK)[0].rstrip("\n")
    ig.write_text(rules + "\n" + (MARK + "\n" + "".join(f"/{f.relative_to(WEB)}\n" for f in large) if large else ""))
    print("films in pieces:", len(large))


if __name__ == "__main__": main()
