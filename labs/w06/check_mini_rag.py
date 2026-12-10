# w06/check_mini_rag.py
"""Checks for the Better RAG review. Write w06/mini_rag.py from memory, with these six functions:
  tokenize(text) -> list of lowercase words and codes, no punctuation
  keyword_rank(question, chunks) -> chunk ids that share a word with the question, rare words weigh more
  rrf(rank_lists, k=60) -> [(id, score), ...] best first, score = sum of 1 / (k + rank)
  allowed(chunk, roles) -> True only if the chunk's "audience" set shares a role (no audience: False)
  check_citations(reply, sent_ids, refusal) -> "ok", "refused", "no citations" or "unknown ids"
  hit_and_mrr(results, expected) -> (hits, mrr) for lists of ids and the id each list should contain
Run: uv run python w06/check_mini_rag.py   (or add mini_rag_ref to check the reference). No model, no network.
"""
import importlib
import sys

name = sys.argv[1] if len(sys.argv) > 1 else "mini_rag"
try:
    m = importlib.import_module(name)   # w06/ is on the import path, because this script lives there
except ModuleNotFoundError:
    sys.exit(f"Create w06/{name}.py first. Start with tokenize().")

ALL = {"customer", "staff"}
CHUNKS = [{"id": "codes.md#1", "text": "R01 Insufficient funds. Add money, then pay again.", "audience": ALL},
          {"id": "codes.md#3", "text": "R03 No account found. Check the account number.", "audience": ALL},
          {"id": "fees.md#1", "text": "The late fee is $30. You can ask for one waiver a year.", "audience": ALL},
          {"id": "staff.md#0", "text": "Staff may waive a second late fee.", "audience": {"staff"}},
          {"id": "draft.md#0", "text": "A draft page that nobody has labeled yet."}]   # no audience at all
NO = "I don't know based on the docs."
CHECKS = [
    ("tokenize", lambda: m.tokenize("What does R03, mean?") == ["what", "does", "r03", "mean"]
     or {"r03", "mean"} <= set(m.tokenize("What does R03, mean?")) and "R03," not in m.tokenize("R03,")),
    ("keyword_rank finds the exact code", lambda: m.keyword_rank("What does R03 mean?", CHUNKS)[0] == "codes.md#3"),
    ("keyword_rank leaves out chunks with no shared word", lambda: "draft.md#0" not in m.keyword_rank("late fee", CHUNKS)),
    ("rrf adds 1/(60+rank)", lambda: [(i, round(s, 4)) for i, s in m.rrf([["a", "b"], ["b", "c"]])][0] == ("b", 0.0325)),
    ("rrf: agreement beats one first place", lambda: m.rrf([["x", "b", "c"], ["b", "y", "z"]])[0][0] == "b"),
    ("allowed: customers never see staff chunks", lambda: not m.allowed(CHUNKS[3], {"customer"}) and m.allowed(CHUNKS[3], {"staff"})),
    ("allowed: no audience means nobody", lambda: not m.allowed(CHUNKS[4], {"customer", "staff"})),
    ("check_citations", lambda: [m.check_citations(r, {"fees.md#1"}, NO) for r in
                                 ["The fee is $30 [fees.md#1].", "The fee is $30.", "It is $30 [fees.md#9].", NO]]
     == ["ok", "no citations", "unknown ids", "refused"]),
    ("hit_and_mrr", lambda: tuple(round(x, 2) for x in m.hit_and_mrr([["a", "b"], ["c", "d"], ["e"]], ["a", "d", "z"])) == (2, 0.5)),
]
passed = 0
for label, check in CHECKS:
    try:
        ok = bool(check())
        print(f"{'PASS' if ok else 'FAIL'}  {label}")
    except AttributeError as e:
        ok = False
        print(f"TODO  {label}  ({e})")
    except Exception as e:
        ok = False
        print(f"FAIL  {label}  ({type(e).__name__}: {e})")
    passed += ok
print(f"\n{passed}/{len(CHECKS)} checks pass")
