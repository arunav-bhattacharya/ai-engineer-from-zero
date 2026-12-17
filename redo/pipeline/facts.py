#!/usr/bin/env python3
"""Check the short-life facts (model ids, prices, version numbers) of labs/facts.json.

usage: python3 redo/pipeline/facts.py [--max-age=DAYS] [--today=YYYY-MM-DD] [--facts=FILE] [--places] [--strict]

It lists:
  1. each fact whose check date is older than max_age_days (from the file, or --max-age),
  2. each fact that does not agree with labs/uv.lock ("lock") or with a file of the labs ("file"),
  3. each place in a page source (redo/content/*.json, redo/content/videos/*.json) or a lab file (git ls-files labs)
     that states another value for a fact (its "patterns") or names a model id that is not a current fact ("families").
--places also lists every place that states a fact today (the places to change when a value changes).
A stated value in a fact's "allow" list (where, value, why) is right where it is and is not listed.
It only warns: the exit code is 0, also when it lists something (--strict: 1). It changes no file.
golive-checked.sh and rc_check.sh run it."""
import datetime, json, pathlib, re, subprocess, sys

REPO = pathlib.Path(__file__).resolve().parents[2]
opt = dict(a[2:].split("=", 1) if "=" in a else (a[2:], "1") for a in sys.argv[1:] if a.startswith("--"))
F = json.loads(pathlib.Path(opt.get("facts") or REPO / "labs/facts.json").read_text())   # --facts: a test copy
MAX_AGE = int(opt.get("max-age") or F.get("max_age_days", 90))
TODAY = datetime.date.fromisoformat(opt["today"]) if "today" in opt else datetime.date.today()
FACTS = F["facts"]


def checked_date(s):   # YYYY-MM counts as the first day of the month: the oldest it can be
    return datetime.date.fromisoformat(s if len(s) == 10 else s + "-01")


def same(fact, stated):
    if fact["kind"] == "price":
        try: return abs(float(stated) - float(fact["value"])) < 1e-9
        except ValueError: return False
    return str(stated) == str(fact["value"])


def texts():
    """(where, text): each page source string (where is FILE:JSON.PATH) and each lab file (where is FILE)."""
    for f in sorted((REPO / "redo/content").glob("*.json")) + sorted((REPO / "redo/content/videos").glob("*.json")):
        rel = str(f.relative_to(REPO))
        def walk(o, path):
            if isinstance(o, dict):
                for k, v in o.items(): yield from walk(v, f"{path}.{k}")
            elif isinstance(o, list):
                for i, v in enumerate(o): yield from walk(v, f"{path}[{i}]")
            elif isinstance(o, str):
                yield f"{rel}:{path.lstrip('.')}", o
        yield from walk(json.loads(f.read_text()), "")
    files = subprocess.run(["git", "ls-files", "labs"], cwd=REPO, capture_output=True, text=True).stdout.split()
    for rel in files:
        p = REPO / rel
        if p.suffix not in (".py", ".md", ".json", ".toml", ".yaml", ".yml", ".sh", ".txt", ".java", ".kt", ".ts", ".js") \
                or rel in ("labs/facts.json", "labs/uv.lock") or not p.is_file():
            continue
        try: yield rel, p.read_text()
        except UnicodeDecodeError: continue


def lock_version(name):
    t = (REPO / "labs/uv.lock").read_text()
    m = re.search(r'\[\[package\]\]\nname = "' + re.escape(name) + r'"\nversion = "([^"]+)"', t)
    return m.group(1) if m else None


old, disagree, wrong, unknown, places = [], [], [], [], []
for f in FACTS:
    age = (TODAY - checked_date(f["checked"])).days
    if age > MAX_AGE: old.append((f["id"], f["checked"], age, f["source"]))
    if f.get("lock") and lock_version(f["lock"]) != f["value"]:
        disagree.append((f["id"], f["value"], f"labs/uv.lock has {f['lock']} {lock_version(f['lock'])}"))
    if f.get("file"):
        got = (REPO / f["file"]).read_text().strip()
        if got != str(f["value"]): disagree.append((f["id"], f["value"], f"{f['file']} has {got}"))

current = {}
for f in FACTS: current.setdefault(f["kind"], set()).add(str(f["value"]))
pats = [(f, re.compile(p)) for f in FACTS for p in f.get("patterns", [])]
fams = [(fam, re.compile(fam["regex"])) for fam in F.get("families", [])]
seen = set()
def at(where, t, m):   # a lab file: add the line number of the match
    return where if ":" in where else f"{where}:{t.count(chr(10), 0, m.start()) + 1}"
for src, t in texts():
    for f, rx in pats:
        for m in rx.finditer(t):
            where = at(src, t, m)
            v = m.group(1).rstrip(".")
            places.append((where, f["id"], v))
            allowed = any(a["value"] == v and where.startswith(a["where"]) for a in f.get("allow", []))
            if not same(f, v) and not allowed and (where, f["id"], v) not in seen:
                seen.add((where, f["id"], v)); wrong.append((where, f["id"], v, f["value"]))
    for fam, rx in fams:
        for m in rx.finditer(t):
            where = at(src, t, m)
            if m.group(0) not in current.get(fam["kind"], ()) and (where, m.group(0)) not in seen:
                seen.add((where, m.group(0))); unknown.append((where, m.group(0)))

print(f"facts: {len(FACTS)} in labs/facts.json, max age {MAX_AGE} days, today {TODAY}")
print(f"== older than {MAX_AGE} days: {len(old)}")
for i, c, a, s in old: print(f"  {i}: checked {c} ({a} days); read {s}")
print(f"== do not agree with the labs: {len(disagree)}")
for i, v, why in disagree: print(f"  {i} is {v}, but {why}")
print(f"== pages and labs that state another value: {len(wrong)}")
for w, i, v, cur in wrong: print(f"  {w}: {i} stated {v}, current {cur}")
print(f"== model ids that are not a current fact: {len(unknown)}")
for w, v in unknown: print(f"  {w}: {v}")
if "places" in opt:
    print(f"== places that state a fact: {len(places)} in {len({w.split(':')[0] for w, _, _ in places})} files")
    for w, i, v in places: print(f"  {w}: {i} = {v}")
n = len(old) + len(disagree) + len(wrong) + len(unknown)
print(f"facts check: {n} warnings")
sys.exit(1 if n and "strict" in opt else 0)
