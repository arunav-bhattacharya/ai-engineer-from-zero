# w10/rebuild_tries.py: send the four requests of rebuild.py to the real model many times, and count what each layer decided.
# Run: uv run python -m w10.rebuild_tries --tries 20     (the model of llm.py: Ollama by default, no key)
import argparse
import os
import time
from collections import Counter

from w10 import rebuild


def outcome(result):
    """One short name for what the user got back."""
    if result.startswith("blocked") or result == "run":
        return result                                    # the gate decided
    if result.startswith("No payment ran"):
        return "check: false payment claim"
    return "answer"


def main(tries):
    os.environ["REAL"] = "1"                             # rebuild.model() reads it at each call
    t0 = time.time()
    for question, approved, email in rebuild.REQUESTS:
        counts = Counter(outcome(rebuild.handle(question, approved, email)) for _ in range(tries))
        print(f"{question[:44]:44} {dict(counts.most_common())}")
    print(f"\n{tries * len(rebuild.REQUESTS)} requests in {time.time() - t0:.0f} s, {len(rebuild.spans)} spans")


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--tries", type=int, default=10)
    main(p.parse_args().tries)
