#!/usr/bin/env python3
"""Check a lesson's words against the project rules and ASD-STE100 style (the isometric-lesson-diagrams skill, Writing).

usage: python3 redo/pipeline/lint.py LID

Reads redo/content/LID.json, LID.tour.json and LID.narration.json.
Code, code spans, URLs and the old diagram are skipped. Errors break a hard rule; notes are for a person to read
(-ing words can be nouns, such as "a warning", so they are listed, not failed)."""
import json, pathlib, re, sys

REPO = pathlib.Path(__file__).resolve().parent.parent.parent
LID = sys.argv[1]
C = REPO / "redo/content"
SKIP_KEYS = {"code", "src", "diagram", "url", "run", "lang", "id", "slug", "kind", "minutes", "answer", "sec", "after", "note"}
ING_OK = set("""thing things nothing something anything everything string strings during bring king ring spring morning evening
ceiling ping meaning training warning warnings setting settings timing building pricing routing chaining sectioning voting
parallelization logging thinking spelling heading headings
calling meeting planning billing coding engineering embedding embeddings chunking tuning""".split())

def strings(o, path="", shown=False):
    """(path, text, shown): shown is True for a caption that has its own "say" line, so the voice never reads it."""
    if isinstance(o, dict):
        for k, v in o.items():
            if k not in SKIP_KEYS: yield from strings(v, f"{path}.{k}", k == "text" and "say" in o)
    elif isinstance(o, list):
        for i, v in enumerate(o): yield from strings(v, f"{path}[{i}]")
    elif isinstance(o, str):
        yield path, o, shown

def clean(t):
    t = re.sub(r"```.*?```", " ", t, flags=re.S)
    t = re.sub(r"`[^`]*`", "CODE", t)
    t = re.sub(r"\]\([^)]*\)", "]", t)
    return re.sub(r"<[^>]+>", "", t)

def sentences(t):
    for para in re.split(r"\n+", t):
        if para.lstrip().startswith("|"):   # a table row: each cell is a text of its own
            for cell in para.strip().strip("|").split("|"):
                if re.search(r"\w", cell): yield cell.strip()
            continue
        para = re.sub(r"^\s*(?:[-*]|\d+\.)\s+", "", para)
        for s in re.split(r"(?:(?<=[.?!])|(?<=[.?!][\"”)]))\s+(?=[A-Z\"(\[]|[a-z]+\d)", para):
            if s.strip(): yield s.strip()

files = [C / f"{LID}.json", C / f"{LID}.tour.json", C / f"{LID}.narration.json"]
errs, notes, bold = [], [], 0
for f in files:
    if not f.exists(): notes.append(f"missing {f.relative_to(REPO)}"); continue
    spoken = f.name != f"{LID}.json"
    for path, raw, shown in strings(json.load(open(f))):
        where = f"{f.name}{path}"
        if f.name == f"{LID}.json": bold += len(re.findall(r"\*\*[^*]+\*\*", raw))
        t = clean(raw)
        if re.search("[–—]", t): errs.append(f"{where}: en or em dash")
        for m in re.finditer(r"\b\w+(n't|'re|'ve|'ll|'d|'m)\b|\b(it|that|let|there|here|what|who)'s\b", t, re.I): errs.append(f"{where}: contraction '{m.group(0)}'")
        for m in re.finditer(r"(?<![\w-])(would|could|might|should)(?![\w-])", t, re.I): errs.append(f"{where}: modal '{m.group(0)}'")
        for m in re.finditer(r"\b(has|have|had) (been|\w+ed)\b", t, re.I): errs.append(f"{where}: perfect tense '{m.group(0)}'")
        for m in re.finditer(r"\b(is|are|was|were|be|am) \w+ing\b", t, re.I):
            if m.group(0).split()[1].lower() not in ING_OK: errs.append(f"{where}: continuous '{m.group(0)}'")
        for m in re.finditer(r"\bnot\b[^.;:]{0,40}\bbut\b", t, re.I): notes.append(f"{where}: check 'not X, but Y': '{m.group(0)}'")
        for m in re.finditer(r"\b[a-z]{3,}ing\b", t):
            if m.group(0) not in ING_OK: notes.append(f"{where}: -ing '{m.group(0)}'")
        if spoken and not shown and re.search(r"[$%`#*]|https?:", t): notes.append(f"{where}: symbol in spoken text")
        for s in sentences(t):
            n = len(s.split())
            if n > 25: errs.append(f"{where}: {n} words: {s[:90]}")
if bold > 2: errs.append(f"{LID}.json: {bold} bold spans (at most 2)")
for e in errs: print("ERROR", e)
for n in sorted(set(notes)): print("note ", n)
print(f"{LID}: {len(errs)} errors, {len(set(notes))} notes, {bold} bold")
sys.exit(1 if errs else 0)
