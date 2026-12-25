# w06/rewrite_check.py
"""Does rewriting help YOUR bot? Hit@4 for each mode on the same 4 questions, plus the time it costs.
Run: uv run python w06/rewrite_check.py
"""
import time

from rag.rewrite import search, standalone

DEBIT = [{"role": "user", "content": "Do debit card payments post faster?"},
         {"role": "assistant", "content": "Yes, but each one costs a fee."}]
CUTOFF = [{"role": "user", "content": "What time do I have to pay by for same-day posting?"},
          {"role": "assistant", "content": "Before 8 pm Eastern on a business day."}]
CASES = [(DEBIT, "How much is it?", "payment-methods.md"), (CUTOFF, "and on weekends?", "cutoff-times.md"),
         ([], "autopy off?", "autopay.md"), ([], "My payment bounced. Will you try it again?", "failed-payments.md")]

for mode in ("raw", "plain", "multi", "hyde"):     # raw: no rewrite at all; the others rewrite follow-ups first
    start, hits = time.perf_counter(), 0
    for history, question, doc in CASES:
        text = question if mode == "raw" else standalone(history, question)
        ids = search(text, "plain" if mode == "raw" else mode)
        hits += any(cid.startswith(doc + "#") for cid in ids)
    print(f"{mode:6} hit@4 {hits}/{len(CASES)}   {time.perf_counter() - start:.1f}s")
