# promptlab/experiment.py
"""Prompt experiments with a sealed final test (w10d13). Three fixed rounds show acceptance, rejection, a genuine
no-improvement result and a rollback. Recorded mode: the stand-in model in standin.py, illustrative prices.
Rules:
  - TUNING: look at failures freely. SELECTION: scores only. FINAL: sealed, opened once per release decision.
  - A finalist must beat the current prompt by MARGIN cases on SELECTION, then not lose on FINAL.
  - At most MAX_ROUNDS rounds and BUDGET dollars per experiment.
  - A release needs a named person's approval. Without it, the winner waits and nothing changes.
  - After a release, CANARY checks newer traffic. A drop of MARGIN or more rolls back to the previous version.
Run from the repo root:
    uv run python -m promptlab.experiment                          # stops at 'awaiting approval'
    uv run python -m promptlab.experiment --approved-by "Test Reviewer"   # the full story, with the rollback
"""
import argparse
import hashlib
import json
import sys

from promptlab.cases import CANARY, FINAL, SELECTION, TUNING
from promptlab.standin import classify

MARGIN, MAX_ROUNDS, BUDGET, PRICE_PER_CASE = 2, 3, 1.00, 0.002   # price: illustrative

ALL4 = ["dispute", "late_fee", "autopay", "moving"]
VERSIONS = {
    "v1": {"note": "baseline: keywords, answer other when unsure", "prompt": {"unsure_other": True}},
    "v2": {"note": "add one example per label", "prompt": {"unsure_other": True, "examples": ALL4}},
    "v3": {"note": "paste phrases from the tuning failures", "prompt": {"unsure_other": True, "memorised": {
        "The bill doubled": "dispute", "penalty for paying": "late_fee", "overdue, what": "late_fee",
        "overcharged on the internet": "dispute", "charge I never made": "dispute", "direct debit every": "autopay",
        "relocated and need": "moving"}}},
    "v4": {"note": "v2, reworded in a friendlier tone", "prompt": {"unsure_other": True, "examples": ALL4}},
    "v5": {"note": "v2 without the 'other when unsure' line", "prompt": {"examples": ALL4}},
}
ROUNDS = [["v2", "v3"], ["v4", "v5"]]


class SealBroken(Exception):
    pass


class Budget(Exception):
    pass


class Lab:
    def __init__(self, approved_by=None):
        self.current, self.previous, self.spent, self.round = "v1", None, 0.0, 0
        self.approved_by, self.log, self.final_opened = approved_by, [], set()

    def score(self, version, cases):
        cost = len(cases) * PRICE_PER_CASE
        if self.spent + cost > BUDGET + 1e-9:
            raise Budget(f"needs ${self.spent + cost:.2f}, budget ${BUDGET:.2f}")
        self.spent += cost
        p = VERSIONS[version]["prompt"]
        misses = [c for c in cases if classify(p, c["text"]) != c["label"]]
        return len(cases) - len(misses), misses

    def open_final(self):
        """The sealed split: once per round, and only for a decision."""
        if self.round in self.final_opened:
            raise SealBroken(f"final set already opened in round {self.round}")
        self.final_opened.add(self.round)
        return FINAL

    def event(self, kind, **kw):
        self.log.append(dict(event=kind, round=self.round, **kw))
        return kw

    def run_round(self, candidates, out):
        self.round += 1
        if self.round > MAX_ROUNDS:
            raise Budget(f"round limit {MAX_ROUNDS}")
        out(f"round {self.round}: current {self.current}, candidates {', '.join(candidates)}")
        base_t, _ = self.score(self.current, TUNING)
        for v in candidates:
            t, misses = self.score(v, TUNING)
            out(f"  tuning     {v} {t}/20 (current {base_t}/20)  " + (f"misses: {', '.join(m['id'] for m in misses)}" if misses else "no misses"))
        base_s, _ = self.score(self.current, SELECTION)
        sel = {v: self.score(v, SELECTION)[0] for v in candidates}
        for v in candidates:
            gain = sel[v] - base_s
            verdict = "finalist" if gain >= MARGIN else "rejected"
            out(f"  selection  {v} {sel[v]}/20 vs {base_s}/20 ({gain:+d}): {verdict}")
            if verdict == "rejected":
                self.event("rejected", version=v, stage="selection", gain=gain)
        finalists = sorted((v for v in candidates if sel[v] - base_s >= MARGIN), key=lambda v: (-sel[v], v))
        if not finalists:
            out(f"  result: no improvement, {self.current} stays")
            return self.event("no_improvement", kept=self.current)
        win = finalists[0]
        final = self.open_final()
        fw, fb = self.score(win, final)[0], self.score(self.current, final)[0]
        out(f"  final      {win} {fw}/20 vs {self.current} {fb}/20 (sealed, opened once)")
        if fw < fb:
            out(f"  result: {win} rejected on the final set")
            return self.event("rejected", version=win, stage="final")
        if not self.approved_by:
            out(f"  result: {win} awaiting approval; {self.current} stays")
            return self.event("awaiting_approval", version=win)
        self.previous, self.current = self.current, win
        out(f"  result: {win} released, approved by {self.approved_by}")
        return self.event("released", version=win, approved_by=self.approved_by)

    def canary(self, out):
        if not self.previous:
            return None
        now, _ = self.score(self.current, CANARY)
        before, _ = self.score(self.previous, CANARY)
        out(f"canary after release: {self.current} {now}/6 vs {self.previous} {before}/6 on newer traffic")
        if before - now >= MARGIN:
            out(f"  result: roll back to {self.previous}; add the canary cases to TUNING for the next round")
            back, self.current = self.current, self.previous
            return self.event("rollback", from_version=back, to=self.current)
        return self.event("canary_ok", version=self.current)


def final_hash():
    return hashlib.sha256(json.dumps(FINAL, sort_keys=True).encode()).hexdigest()[:12]


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--approved-by", default=None)
    a = ap.parse_args(argv)
    lab = Lab(a.approved_by)
    print(f"sealed final set: 20 cases, sha256 {final_hash()}; margin {MARGIN}; at most {MAX_ROUNDS} rounds, ${BUDGET:.2f}")
    for cands in ROUNDS:
        lab.run_round(cands, print)
        if lab.log[-1]["event"] == "awaiting_approval":
            break
    lab.canary(print)
    print(f"spent ${lab.spent:.3f} of ${BUDGET:.2f} in {lab.round} round(s); live prompt: {lab.current}")
    print("events: " + ", ".join(f"{e['event']}({e.get('version') or e.get('kept') or e.get('to')})" for e in lab.log))
    return 0


if __name__ == "__main__":
    sys.exit(main())
