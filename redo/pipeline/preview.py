#!/usr/bin/env python3
"""Build lesson pages of this worktree for a look, with the course list, the playlists and the links of the whole live course.
usage: ~/voice-samples/.venv/bin/python redo/pipeline/preview.py LID [LID ...]   (writes .work/preview/lessons/LID/index.html and prints its path)
It changes no file of the site. A worktree has only a few built lessons, so the others are links to the main checkout. A lesson
that this worktree has no sound for gets a silent diagram. Open the page from the disk, or serve .work/preview with serve.py."""
import json, pathlib, shutil, subprocess, sys

HERE = pathlib.Path(__file__).resolve().parent; REPO = HERE.parents[1]
MAIN = pathlib.Path(subprocess.run(["git", "rev-parse", "--path-format=absolute", "--git-common-dir"], cwd=REPO, capture_output=True, text=True, check=True).stdout.strip()).parent
P = REPO / ".work/preview/lessons"; P.mkdir(parents=True, exist_ok=True)
CF = json.load(open(REPO / "redo/course.json"))["lessons"]


def link(a, b):
    if a.is_symlink() or a.exists():
        if a.is_symlink() and a.resolve() == b.resolve(): return
        a.unlink()
    a.symlink_to(b)


for d in (MAIN / "redo/sample").iterdir():
    if d.is_dir() and d.name in CF and not ((P / d.name).is_dir() and not (P / d.name).is_symlink()): link(P / d.name, d)
bad = 0
for lid in sys.argv[1:]:
    out = P / lid
    if out.is_symlink(): out.unlink()
    if out.exists(): shutil.rmtree(out)   # only links and copies are in it
    out.mkdir(); own, main = REPO / "redo/sample" / lid, MAIN / "redo/sample" / lid
    # The builder writes small files (listen.json, captions, cue lists), so each folder here is a real one: the large files are
    # links, and the small ones are copies. The videos of a lesson can be in both places: the new one here, the older ones in the main checkout.
    for d in (main, own):
        if not d.exists(): continue
        old = d is main and (REPO / f"redo/content/{lid}.tour.json").read_text() != (MAIN / f"redo/content/{lid}.tour.json").read_text() if (MAIN / f"redo/content/{lid}.tour.json").exists() else False
        for f in d.rglob("*"):
            r = f.relative_to(d)
            if f.is_dir() or r.parts[0] in ("index.html", "draft", "draft.html") or (old and r.parts[0] == "tour"): continue   # old: the sound of the older words
            to = out / r; to.parent.mkdir(parents=True, exist_ok=True)
            if f.suffix in (".json", ".vtt"): shutil.copyfile(f, to)
            else: link(to, f)
    L = CF[lid]; W = REPO / ".work" / lid; W.mkdir(parents=True, exist_ok=True)
    (W / "old.json").write_text(json.dumps({k: L[k] for k in ("id", "k", "week", "day", "title", "date", "dow")}))
    media = out / "media.json"
    if not media.exists(): media = W / "media.stub.json"; media.write_text("{}")
    tour = out / "tour/media.json"
    r = subprocess.run([sys.executable, HERE / "build_page.py", REPO / f"redo/content/{lid}.json", W / "old.json", media, out] + ([f"--tour={tour}"] if tour.exists() else []), capture_output=True, text=True)
    if r.returncode: bad += 1; print(f"{lid}: the build failed\n{r.stderr[-1500:]}")
    else: print(out / "index.html")
sys.exit(1 if bad else 0)
