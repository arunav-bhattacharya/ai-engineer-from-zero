"""Tables in lesson text. Run: uv run --with pygments python redo/pipeline/test_tables.py"""
import json, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import compile_lesson as C

T = "Counts:\n| Model | `a|b` |\n|---|---|\n| 4b | **19** of 30 |\n| 9b | 30 of 30 |\nNext action: go."
h = C.md(T)
assert h.startswith("<p>Counts:</p><div") and h.endswith("<p>Next action: go.</p>"), h
assert "<code>a|b</code></th>" in h and "<td class=num><strong>19</strong> of 30</td>" in h, h
assert h.count("<tr>") == 3
assert C.md("a | b is not a table") == "<p>a | b is not a table</p>"
assert "|" not in C.plain("| A | B |\n|---|---|\n| 1 | 2 |")
n = 0
for f in sorted((pathlib.Path(__file__).parents[1] / "content").glob("w*.json")):
    L = json.loads(f.read_text())
    for s in L.get("sections", []):
        out = re.sub(r"<(code|pre).*?</\\1>", "", C.md_code(s["body"]), flags=re.S)
        assert not re.search(r"\|\s*-{3}", out), f"{f.name}: a raw table in {s['h']}"
        n += out.count("<table")
print("fine:", n, "tables")
