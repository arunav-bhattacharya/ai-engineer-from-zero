# evals/lint_testset.py
"""Check the test set itself before you blame the bot. Run from the repo root:
  uv run python evals/lint_testset.py                       (or pass another file: ... evals/holdout.jsonl)
Every expected source must exist in the docs, and every expected fact must appear in that source.
"""
import json
import re
import sys
from collections import Counter
from pathlib import Path

HERE = Path(__file__).parent
TESTSET = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE / "testset.jsonl"
DOCS = HERE.parent / "rag" / "docs"   # the source of truth, not the index

sections = {}   # "file.md > Heading" -> text under that heading
for doc in sorted(DOCS.glob("*.md")):
    heading = "Intro"
    for line in doc.read_text(encoding="utf-8").splitlines():
        if line.startswith("## "):
            heading = line[3:].strip()
        elif not line.startswith("# "):
            key = f"{doc.name} > {heading}"
            sections[key] = sections.get(key, "") + line + "\n"

problems, ids, kinds = [], Counter(), Counter()
for n, line in enumerate(TESTSET.read_text(encoding="utf-8").splitlines(), 1):
    if not line.strip():
        continue
    try:
        case = json.loads(line)
    except json.JSONDecodeError as e:
        problems.append(f"line {n}: not JSON ({e})")
        continue
    cid = case.get("id", f"line {n}")
    ids[cid] += 1
    kinds[case.get("type")] += 1
    if case.get("type") not in ("answer", "refuse"):
        problems.append(f"{cid}: type must be answer or refuse")
    if case.get("type") != "answer":
        continue
    sources, facts = case.get("expected_sources", []), case.get("must_include", [])
    if not sources or not facts:
        problems.append(f"{cid}: answer cases need expected_sources and must_include")
    problems += [f"{cid}: source '{s}' is not a heading in {DOCS}" for s in sources if s not in sections]
    texts = [sections.get(s, "") for s in sources]
    for fact in facts:
        found = any(re.search(r"(?<!\d)" + re.escape(alt) + r"(?!\d)", t, re.I)
                    for alt in fact.split("|") for t in texts)
        if not found:
            problems.append(f"{cid}: fact '{fact}' is not in its expected sources")

problems += [f"{cid}: id used {k} times" for cid, k in ids.items() if k > 1]
print(f"{sum(ids.values())} cases: {dict(kinds)}")
print("\n".join(problems) or "No problems found.")
sys.exit(1 if problems else 0)
