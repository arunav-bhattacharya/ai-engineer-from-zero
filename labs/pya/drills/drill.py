# pya/drills/drill.py: show a drill, time it, then run its test (pyd6).
#   uv run python pya/drills/drill.py 7           one drill
#   uv run python pya/drills/drill.py warmup      drills 1 to 10 (also: core = 11 to 22, stretch = 23 to 30)
#   uv run python pya/drills/drill.py extra       drills 31 to 34: subprocess and importlib (optional)
#   uv run python pya/drills/drill.py --log       your times so far
# Edit pya/drills/drills.py while the clock runs, then press Return.
import ast
import json
import os
import subprocess
import sys
import time
from datetime import date
from pathlib import Path

HERE = Path(__file__).parent
LOG = HERE / "drill_log.jsonl"
TIERS = {"warmup": range(1, 11), "core": range(11, 23), "stretch": range(23, 31),
         "extra": range(31, 35)}


def target_minutes(n: int) -> int:
    return 1 if n <= 10 else 2 if n <= 22 else 3


def prompts() -> dict[int, str]:
    """Read each 'dNN: ...' docstring from drills.py."""
    tree = ast.parse((HERE / "drills.py").read_text())
    found = {}
    for node in tree.body:
        doc = ast.get_docstring(node) if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)) else None
        if doc and doc[:1] == "d" and doc[1:3].isdigit():
            found[int(doc[1:3])] = doc
    return found


def run(n: int, text: str) -> None:
    print(f"\n{text}\n(target: {target_minutes(n)} min)")
    start = time.monotonic()
    input("Write it in pya/drills/drills.py, save, then press Return to check... ")
    seconds = round(time.monotonic() - start)
    result = subprocess.run([sys.executable, "-m", "pytest", "-q", "--no-header", "-k", f"test_d{n:02d}",
                             str(HERE / ("test_pya_drills.py" if n <= 30 else "extra_checks.py"))], capture_output=True, text=True)
    passed = result.returncode == 0
    print(f"d{n:02d}: {'PASS' if passed else 'FAIL'} in {seconds // 60}:{seconds % 60:02d}")
    if not passed:
        print(result.stdout[-1500:])
    if os.getenv("PYA") != "solutions":
        with LOG.open("a") as f:
            f.write(json.dumps({"day": date.today().isoformat(), "drill": n, "seconds": seconds,
                                "passed": passed}) + "\n")


def show_log() -> None:
    if not LOG.exists():
        print("no drills logged yet")
        return
    best = {}
    for line in LOG.read_text().splitlines():
        row = json.loads(line)
        if row["passed"]:
            best[row["drill"]] = min(best.get(row["drill"], 10**6), row["seconds"])
    for n in sorted(best):
        print(f"d{n:02d}  best {best[n]} s  (target {target_minutes(n) * 60} s)")


if __name__ == "__main__":
    arg = sys.argv[1] if len(sys.argv) > 1 else "warmup"
    if arg == "--log":
        show_log()
        sys.exit()
    texts = prompts()
    numbers = TIERS[arg] if arg in TIERS else [int(arg)]
    for n in numbers:
        run(n, texts[n])
