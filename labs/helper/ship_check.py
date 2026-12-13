# helper/ship_check.py
"""The last gate before you tag a release. Every line must say PASS.
Run from the repo root: uv run python helper/ship_check.py
Set HELPER_URL (and HELPER_DEMO_KEY) to smoke test the live service too.
For the offline tests: HELPER_RESULTS and HELPER_README move the outputs, and HELPER_EVAL_REPLAY=FILE runs the
suite on recorded replies (evals/replay.py). A replayed run never counts as a release.
"""
import json
import os
import re
import subprocess
import sys
import time
from pathlib import Path

from evals.runcheck import load_run, release_expectations, release_manifest, release_problems

ROOT = Path(__file__).parent.parent
EXPECT = release_expectations(ROOT)              # read before the suite runs: the revision you are about to tag
KEY = re.compile(r"sk-ant-[\w-]{10,}|sk-[\w-]{20,}|AKIA[0-9A-Z]{16}")
RUN_ID = time.strftime("%Y%m%d-%H%M%S")
RUN = Path(os.getenv("HELPER_RESULTS", ROOT / "evals" / "helper_results")) / f"{RUN_ID}.jsonl"   # this run only
SUITE = ([sys.executable, "-m", "evals.replay", "helper", os.environ["HELPER_EVAL_REPLAY"]]
         if os.getenv("HELPER_EVAL_REPLAY") else [sys.executable, "-m", "evals.run_helper"])
GATES = [("money rules", [sys.executable, "-m", "pytest", "tests/test_payments.py", "-q"]),
         ("evals, must-pass gate", [*SUITE, "--trials", "3", "--run-id", RUN_ID, "--out", str(RUN)]),
         ("README results and links", [sys.executable, "helper/readme_check.py", "--run", str(RUN),
                                       "--readme", os.getenv("HELPER_README", str(ROOT / "helper" / "README.md"))])]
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
why = release_problems(*load_run(RUN), EXPECT) if RUN.is_file() else ["no results from this run"]
report("release check", not why, "; ".join(why)[:300] or f"run {RUN_ID}, {EXPECT['suite']}, commit {EXPECT['commit'][:7]}")

if failed:
    sys.exit(f"\nNot ready: fix {', '.join(failed)}, then run again.")
newest = RUN.relative_to(ROOT) if RUN.is_relative_to(ROOT) else RUN       # the run these gates just checked
manifest = RUN.with_suffix(".release.json")      # links the tag to this run and, once built, to the image digest
manifest.write_text(json.dumps(release_manifest(RUN, load_run(RUN)[0], os.getenv("HELPER_IMAGE_DIGEST")), indent=1) + "\n")
print(f"Wrote {manifest.name}. Set HELPER_IMAGE_DIGEST to the built image digest to link the artifact.")
print("\nReady. Commit the refreshed README with its scorecard, then tag and cut a release:")
print(f'  git add helper/README.md {newest} {newest.with_suffix(".release.json")} && git commit -m "Results for v1.0.0"')
print('  git tag -a v1.0.0 -m "Bill-pay helper v1.0.0"')
print("  git push origin main v1.0.0")
print(f"  gh release create v1.0.0 --generate-notes {newest}     # the scorecard rides along as a file")
