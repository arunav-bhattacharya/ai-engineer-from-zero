# w14/coding_drill.py: one timed coding drill. It shows the task, runs a clock, then runs the tests.
#   uv run python w14/coding_drill.py retry        (or rag, loop, eval)
#   uv run python w14/coding_drill.py --history    your times so far
# Write your code in the file it names (code w14/drills/retry_wrap.py). Press Return when the tests
# should pass, or when the clock says time is up.
import argparse
import ast
import json
import os
import subprocess
import sys
import threading
import time
from datetime import date
from pathlib import Path

from w14.timebox import say

HERE = Path(__file__).parent
DRILLS = {"retry": ("retry_wrap.py", 8), "rag": ("tiny_rag.py", 10), "loop": ("tool_loop.py", 12),
          "eval": ("eval_check.py", 8)}          # drill -> (file to edit, minutes)
LOG = HERE / "drill_log.jsonl"


def clock(minutes, stop, speed, quiet):
    """Speak at half time, one minute left and time up, unless `stop` is set first."""
    start, total = time.monotonic(), minutes * 60 / speed
    for at, words in [(total / 2, "Half time."), (total - 60 / speed, "One minute left."),
                      (total, "Time is up. Press Return to run the tests.")]:
        if stop.wait(max(0, at - (time.monotonic() - start))):
            return
        say(f"\n  {words}", quiet)


def run_tests(name):
    cmd = [sys.executable, "-m", "pytest", str(HERE / "drills"), "-q", "-k", name]
    return subprocess.run(cmd, env=os.environ, check=False).returncode == 0


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("drill", nargs="?", choices=DRILLS)
    ap.add_argument("--minutes", type=float, help="change the time box")
    ap.add_argument("--speed", type=float, default=1.0, help="60 makes one minute pass in one second")
    ap.add_argument("--quiet", action="store_true")
    ap.add_argument("--history", action="store_true")
    a = ap.parse_args()
    if a.history or not a.drill:
        for row in map(json.loads, LOG.read_text().splitlines() if LOG.exists() else []):
            print(f"{row['date']}  {row['drill']:<6} {row['used']:>5} of {row['limit']:g} min  "
                  f"{'pass' if row['passed'] else 'FAIL'}{'  over time' if row['used'] > row['limit'] else ''}")
        raise SystemExit(0 if LOG.exists() else "No drills logged yet. Start with: uv run python w14/coding_drill.py retry")
    file, minutes = DRILLS[a.drill]
    minutes = a.minutes or minutes
    path = HERE / "drills" / file
    print(ast.get_docstring(ast.parse(path.read_text(encoding="utf-8"))))
    print(f"\nEdit: {path.relative_to(HERE.parent)}   Time box: {minutes:g} minutes. The clock starts now.")
    stop = threading.Event()
    threading.Thread(target=clock, args=(minutes, stop, a.speed, a.quiet), daemon=True).start()
    start = time.monotonic()
    input("Press Return to run the tests. ")
    stop.set()
    used = round((time.monotonic() - start) * a.speed / 60, 1)
    passed = run_tests(a.drill)
    with LOG.open("a") as f:
        f.write(json.dumps({"date": str(date.today()), "drill": a.drill, "used": used, "limit": minutes,
                            "passed": passed}) + "\n")
    over = " Over the time box: try it again." if used > minutes else ""
    print(f"\n{a.drill}: {'tests pass' if passed else 'tests FAIL'} after {used:g} of {minutes:g} minutes.{over}")
    print(f"Now compare with w14/solutions/{file}, and say out loud why each line is there.")
