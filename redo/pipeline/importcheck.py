#!/usr/bin/env python3
"""Check that a learner who copies the lesson code boxes in course order has every local module that the code imports.

usage: python3 redo/pipeline/importcheck.py [--all]

A learner builds the course repo from the code boxes (the lesson's Code section and the code box of each Try).
A box titled `evals/run_helper.py` saves that file, and a step such as `cp rag/ask.py rag/ask_v1.py` makes one. For each Python box, every `import x.y` or `from x.y import`
of a local package (a folder of labs/) must name a file that the same lesson or an earlier lesson ships, or a file
of the public starter (labs/starter/FILES). Exit 1 if one is missing. --all also lists the late ones: a module that
a later lesson ships first.
"""
import ast, json, pathlib, re, sys

REPO = pathlib.Path(__file__).resolve().parents[2]
LABS, CONTENT = REPO / "labs", REPO / "redo/content"
CF = json.load(open(REPO / "redo/course.json"))
weeks = [dict(w, lessons=list(w["lessons"])) for w in CF["weeks"]]
_listed = {l for w in weeks for l in w["lessons"]}
for _lid in sorted(set(CF["lessons"]) - _listed, key=lambda l: CF["lessons"][l].get("k", 0)):
    next(w for w in weeks if w["week"] == CF["lessons"][_lid]["week"])["lessons"].append(_lid)
# The Python appendix comes first for a learner who needs it, but no core lesson depends on it.
ORDER = ([l for w in weeks if w.get("phase") != "appendix" for l in w["lessons"]]
         + [l for w in weeks if w.get("phase") == "appendix" and w.get("letter", "A") != "A" for l in w["lessons"]])   # optional extras last
LOCAL = {p.name for p in LABS.iterdir() if p.is_dir() and not p.name.startswith(".")} | {
    p.stem for p in LABS.glob("*.py")}
STARTER = {(l.split() + [""])[-1] if len(l.split()) > 1 else l.strip()
           for l in (LABS / "starter/FILES").read_text().splitlines() if l.strip() and not l.startswith("#")}


def boxes(lesson):
    for c in lesson.get("code", []):
        yield c
    for s in lesson.get("sections", []):
        t = s.get("try") if isinstance(s.get("try"), dict) else None
        if t and isinstance(t.get("code"), dict):
            yield t["code"]


def saved_path(title):
    m = re.match(r"([\w./-]+\.\w+)", title or "")
    return m.group(1) if m else None


def imports(src):
    try:
        tree = ast.parse(src)
    except SyntaxError:
        return set()
    out = set()
    for n in ast.walk(tree):
        if isinstance(n, ast.Import):
            out |= {a.name for a in n.names}
        elif isinstance(n, ast.ImportFrom) and n.module and n.level == 0:
            out.add(n.module)
            out |= {f"{n.module}.{a.name}" for a in n.names}      # from evals import runcheck
    return {m for m in out if m.split(".")[0] in LOCAL}


def candidates(mod):
    parts = mod.split(".")
    return {"/".join(parts) + ".py", "/".join(parts) + "/__init__.py"}


def resolves(mod):
    """True if the module is a real file or package of labs/ (so `from evals import runcheck` names a module,
    while `from evals.checks import CARD_RE` names a value inside evals/checks.py)."""
    return any((LABS / c).exists() for c in candidates(mod))


shipped_at, uses = {}, []
for i, lid in enumerate(ORDER):
    p = CONTENT / f"{lid}.json"
    if not p.exists():
        continue
    L = json.load(open(p))
    for dst in re.findall(r"\bcp\s+[\w./-]+\s+([\w./-]+\.py)\b", json.dumps(L)):   # a step that copies a file
        shipped_at.setdefault(dst, i)
    for c in boxes(L):
        path = saved_path(c.get("title"))
        if path:
            shipped_at.setdefault(path, i)
        if path and path.endswith(".py"):
            for mod in imports(c.get("src", "")):
                if resolves(mod) and not mod.endswith("__init__"):
                    uses.append((i, lid, path, mod))

missing, late = [], []
for i, lid, path, mod in uses:
    files = candidates(mod)
    if any(f in STARTER for f in files) or "/".join(mod.split(".")) == path[:-3]:
        continue
    first = min((shipped_at[f] for f in files if f in shipped_at), default=None)
    pkg_init = mod.count(".") == 0 and (LABS / mod).is_dir()        # `import rag` alone: a folder is enough
    if pkg_init:
        continue
    if first is None:
        missing.append((lid, path, mod))
    elif first > i:
        late.append((lid, path, mod, ORDER[first]))

seen = set()
for lid, path, mod in missing:
    if (path, mod) not in seen:
        seen.add((path, mod))
        print(f"MISSING  {lid}: {path} imports {mod}, and no lesson ships it")
if "--all" in sys.argv:
    for lid, path, mod, by in late:
        print(f"LATE     {lid}: {path} imports {mod}, first shipped in {by}")
print(f"{len(uses)} local imports in {len(ORDER)} lessons; {len(seen)} missing, {len(late)} shipped later than used")
sys.exit(1 if missing else 0)
