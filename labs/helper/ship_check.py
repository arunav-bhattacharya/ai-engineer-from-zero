# helper/ship_check.py
"""The last gate before you tag a release. Every line must say PASS.
Run from the repo root: uv run python helper/ship_check.py
Set HELPER_URL (and HELPER_DEMO_KEY) to smoke test the live service too.
"""
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).parent.parent
KEY = re.compile(r"sk-ant-[\w-]{10,}|sk-[\w-]{20,}|AKIA[0-9A-Z]{16}")
GATES = [("money rules", [sys.executable, "-m", "pytest", "tests/test_payments.py", "-q"]),
         ("evals, must-pass gate", [sys.executable, "-m", "evals.run_helper", "--trials", "3"]),
         ("README results and links", [sys.executable, "helper/readme_check.py"])]
if os.getenv("HELPER_URL"):
    GATES.append(("live smoke test", [sys.executable, "helper/smoke.py", os.environ["HELPER_URL"]]))
failed = []


def report(name, ok, detail=""):
    if not ok:
        failed.append(name)
    print(f"{'PASS' if ok else 'FAIL'}  {name:<26} {detail}")


tracked = subprocess.run(["git", "ls-files"], capture_output=True, text=True, cwd=ROOT).stdout.split()
report("inside a git repo", bool(tracked), f"{len(tracked)} tracked files")
private = [f for f in tracked if (Path(f).name.startswith(".env") and not f.endswith(".example"))
           or f.startswith("helper/data/") or f.endswith(".db")]
report("no .env or data tracked", not private, ", ".join(private))
leaks = [f for f in tracked if (ROOT / f).is_file() and KEY.search((ROOT / f).read_text(errors="ignore"))]
report("no key-like strings", not leaks, ", ".join(leaks) + (" (remove it, then ROTATE the key)" if leaks else ""))
docker = (ROOT / "helper" / "Dockerfile").read_text(encoding="utf-8")
report("no secrets in ARG or ENV", not re.search(r"^(ARG|ENV)\b.*(KEY|SECRET|TOKEN|PASSWORD)", docker, re.M | re.I))
for name, cmd in GATES:
    r = subprocess.run(cmd, capture_output=True, text=True, cwd=ROOT)
    lines = [x for x in r.stdout.strip().splitlines() if x and not x.startswith("Saved")] or ["(no output)"]
    report(name, r.returncode == 0, lines[-1][:72])

if failed:
    sys.exit(f"\nNot ready: fix {', '.join(failed)}, then run again.")
newest = sorted((ROOT / "evals" / "helper_results").glob("2*.jsonl"))[-1].relative_to(ROOT)
print("\nReady. Commit the refreshed README with its scorecard, then tag and cut a release:")
print(f'  git add helper/README.md {newest} && git commit -m "Results for v1.0.0"')
print('  git tag -a v1.0.0 -m "Bill-pay helper v1.0.0"')
print("  git push origin main v1.0.0")
print(f"  gh release create v1.0.0 --generate-notes {newest}     # the scorecard rides along as a file")
