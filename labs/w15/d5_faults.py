# w15/d5_faults.py: break one thing at a time, and count the cost of each solved case. (Ollama, free)
# Run: uv run python -m w15.d5_faults                 7 setups, 6 cases, 2 runs for each
#      uv run python -m w15.d5_faults "slow tool"     one fault
import sys

from longcase import graph
from longcase.faults import APPROVED, FAULTS, Crash
from longcase.score import measure
from w15.d2_harness import seeded
from w15.d4_graph import CODE_PARTS

CASES = ["C-01", "C-02", "C-04", "C-05", "C-08", "C-10"]


def broken(fault):
    """A run of the graph with this fault. After a crash, the next start resumes with a healthy model."""
    def run(case, seed):
        tool, model = FAULTS[fault.removesuffix(", pinned")](case, seeded(seed))
        options = {"by_code": CODE_PARTS, "pin": APPROVED if fault.endswith("pinned") else None}
        try:
            return graph.run(case, model, tool, **options)
        except Crash:
            before = graph.harness.load(case)
            state = graph.run(case, seeded(seed), tool, resume=True, **options)
            return {**state, "note": f"{before['calls']} calls kept"}
    return run


if __name__ == "__main__":
    lines = []
    for fault in sys.argv[1:] or [*FAULTS, "wrong policy, pinned"]:
        rows = measure(f"d5 {fault}", broken(fault), CASES, [1, 2], show=lambda text, **k: lines.append(text) or print(text, **k))
        for reason in sorted({r["stop"] for r in rows if r["kind"] != "solved"}):
            print(f"    {sum(r['stop'] == reason for r in rows)} x {reason}")
    print("\n" + "\n".join(x for x in lines if x.startswith("d5")))
