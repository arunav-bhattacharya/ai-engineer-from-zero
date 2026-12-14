# kotlin/parity.py
"""Run the Python path and the Kotlin path on every recorded task, each from a clean copy, and compare them.
Both paths read the same files: evals/helper_tasks.jsonl, evals/recorded/helper_replies.json and the refusal in rag/grounded.py.
For each task it compares the source ids, the decision, the database effects (after the turn, and again after the person
approves), and the scores (every graded check of evals/run_helper.py). The wording of the answer may differ.
Then it compares the rollback drills: the operations log, the seven checks and the recovery time.

  1. clean copies  copy only the files that each path needs into two new temporary folders
  2. Python        replay the recordings through helper/ on SQLite (evals/replay.py), grade, approve, drill
  3. Kotlin        gradle test in the copy: the JUnit suite, then ParityRunTest on Postgres with pgvector and Temporal
  4. compare       field by field; any difference fails the run

Needs Docker (Quarkus starts pgvector/pgvector:pg18) and Gradle. If a Temporal dev server listens on 127.0.0.1:7233
(temporal server start-dev), the workflows run there; if not, on Temporal's in-memory test server.
Run from the repo root:  uv run python kotlin/parity.py            (writes kotlin/parity_results.json)
"""
import argparse
import json
import os
import shutil
import socket
import subprocess
import sys
import sysconfig
import tempfile
import xml.etree.ElementTree as ET
from pathlib import Path

LABS = Path(__file__).resolve().parents[1]
SHARED = ["evals/helper_tasks.jsonl", "evals/recorded/helper_replies.json", "rag/grounded.py"]
PYTHON_FILES = SHARED + [
    "helper/__init__.py", "helper/fakedata.py", "helper/payments.py", "helper/tools.py", "w08/billpay_tools.py",
    "helper/release.py", "helper/drill.py", "helper/rollback.py", "helper/rollback_starter.py", "helper/cleanup_check.py",
    "evals/replay.py", "evals/run_helper.py", "evals/checks.py", "evals/runcheck.py", "evals/report.py", "kotlin/parity.py"]
SEEDED = {"PAY-0042", "PAY-0043"}
COMPARED = ["route", "guard", "cards_masked", "tools", "sources", "decision", "checks", "passed", "db", "approvals", "approved_db"]


def copy(files, dest):
    for f in files:
        (dest / f).parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(LABS / f, dest / f)


def kotlin_files():
    """The Gradle project as it is in the repo: sources, tests, the two .gradle.kts files. Never build output or an old result."""
    root = LABS / "kotlin"
    return [str(p.relative_to(LABS)) for p in sorted(root.rglob("*"))
            if p.is_file() and not {"build", ".gradle", ".kotlin"} & set(p.relative_to(root).parts)
            and p.name != "parity_results.json"]


# --- the Python side: runs inside the clean copy, with only that folder and the venv's packages on the path ---------

def effects(conn):
    return {"requests": sorted(([r["user_id"], r["bill_id"], r["amount_cents"], r["pay_date"], r["status"], r["decided_by"]]
                                for r in conn.execute("SELECT * FROM payment_requests")), key=json.dumps),
            "payments": sorted(([r["payment_id"] if r["payment_id"] in SEEDED else "NEW", "REQ" if r["request_id"] else None,
                                r["user_id"], r["bill_id"], r["amount_cents"], r["pay_date"], r["status"], r["idem_key"]]
                                for r in conn.execute("SELECT * FROM payments")), key=json.dumps),
            "bills": sorted([r["bill_id"], r["status"]] for r in conn.execute("SELECT bill_id, status FROM bills"))}


def drill_result(name, recover, fault):
    from helper import drill
    d = drill.run_drill(recover, fault)
    s = drill.summary(d)
    out = {"recover": name, "fault": fault, **s, "log": [[t - d.released_at, e, x] for t, e, x in d.svc.log]}
    if d.detected_at is not None:
        rows = drill.checks(d)
        rec = d.record if isinstance(d.record, dict) else {}
        out.update(recovery_s=rec.get("recovery_s"), cancelled=rec.get("cancelled"),
                   checks=[[n, ok] for n, _, ok, _ in rows], checks_passed=sum(ok for _, _, ok, _ in rows))
    return out


def python_side(out_path, seed_path):
    from evals import replay
    doc = json.loads(Path("evals/recorded/helper_replies.json").read_text(encoding="utf-8"))
    replay.helper(doc)                                  # helper.main.handle now plays the recordings
    handle = sys.modules["helper.main"].handle
    from evals import run_helper
    from helper import fakedata, payments, rollback, rollback_starter
    work = Path(tempfile.mkdtemp())
    fakedata.DB_PATH = str(work / "seed.db")
    fakedata.build()
    conn = fakedata.connect()
    seed = {t: [dict(r) for r in conn.execute(f"SELECT * FROM {t}")] for t in ("users", "bills", "payments")}
    Path(seed_path).write_text(json.dumps(seed, indent=1))      # the Kotlin path starts from these same rows
    tasks = [json.loads(line) for line in Path("evals/helper_tasks.jsonl").read_text().splitlines() if line.strip()]
    cases = []
    for n, case in enumerate(tasks):
        fakedata.DB_PATH = str(work / f"case{n}.db")             # a fresh database for every task, as run_trial does
        fakedata.build()
        out = handle(case["message"])
        if out.get("sources"):
            out["passages"] = [doc["passages"][i] for i in out["sources"] if i in doc["passages"]]
        conn = fakedata.connect()
        checks = run_helper.grade(case, out, conn)
        db = effects(conn)
        approvals = []
        for (rid,) in conn.execute("SELECT request_id FROM payment_requests WHERE status = 'PENDING'").fetchall():
            status = payments.decide(conn, rid, "u-100", True)  # the person taps Approve
            if status == "APPROVED":
                payments.execute(conn, rid)
                status = "EXECUTED"
            approvals.append(status)
        cases.append({"id": case["id"], "route": out["route"], "guard": out.get("guard"), "cards_masked": out["cards_masked"],
                      "tools": out["tools"], "sources": out["sources"], "answer": out["answer"], "checks": checks,
                      "passed": all(checks.values()), "db": db, "approvals": approvals, "approved_db": effects(conn)})
        conn.close()
    drills = [drill_result("rollback", rollback.recover, "cents"), drill_result("rollback", rollback.recover, "none"),
              drill_result("rollback_starter", rollback_starter.recover, "cents")]
    Path(out_path).write_text(json.dumps({"cases": cases, "drills": drills}, indent=1))


# --- the driver ------------------------------------------------------------------------------------------------------

def run_python(dest, out, seed):
    env = {"PATH": os.environ.get("PATH", ""), "HOME": os.environ.get("HOME", ""), "LANG": "C.UTF-8", "PYTHONDONTWRITEBYTECODE": "1",
           "PYTHONPATH": os.pathsep.join([str(dest), sysconfig.get_paths()["purelib"]]), "HELPER_OFFLINE": "1"}
    r = subprocess.run([sys.executable, "-S", "kotlin/parity.py", "--python-side", str(out), str(seed)], cwd=dest, env=env,
                       capture_output=True, text=True, timeout=300)
    if r.returncode:
        sys.exit(f"Python side failed:\n{r.stdout}{r.stderr}")


def temporal_up(host="127.0.0.1", port=7233):
    with socket.socket() as s:
        s.settimeout(0.5)
        return s.connect_ex((host, port)) == 0


def run_kotlin(dest, out, seed, temporal):
    args = ["gradle", "test", "--console=plain", f"-Pparity.out={out}", f"-Pparity.seed={seed}"]
    if temporal:
        args.append(f"-Pparity.temporal={temporal}")
    r = subprocess.run(args, cwd=dest / "kotlin", capture_output=True, text=True, timeout=900)
    tests = {"tests": 0, "failures": 0, "errors": 0, "skipped": 0}
    for report in (dest / "kotlin/build/test-results/test").glob("TEST-*.xml"):
        root = ET.parse(report).getroot()
        for k in tests:
            tests[k] += int(root.get(k, 0))
    if not out.exists():                        # no parity output: show why; failed JUnit tests still count below
        lines = [x for x in (r.stdout + r.stderr).splitlines() if "@" not in x]
        sys.exit("Kotlin side failed:\n" + "\n".join(lines[-60:]))
    return tests


def decision(c):
    """What the helper decided, in one word. A guard block denies; a proposal asks the person; nothing else acts."""
    if c["guard"]:
        return "deny"
    if c["route"] == "policy":
        return "answer" if c["sources"] else "refuse"
    if c["route"] == "account":
        return "ask" if c["db"]["requests"] else "no payment"
    return "handoff"


def canon(value):
    """Lists of rows compare as sets of rows: each side sorts them its own way."""
    if isinstance(value, dict):
        return {k: canon(v) for k, v in value.items()}
    if isinstance(value, list) and value and isinstance(value[0], list):
        return sorted((canon(v) for v in value), key=json.dumps)
    return value


def brief(p, k):
    """Only what differs: for two dicts, the keys whose values differ; else both values."""
    if isinstance(p, dict) and isinstance(k, dict):
        return "; ".join(f"{key}: python {p.get(key)!r}, kotlin {k.get(key)!r}"
                         for key in sorted(set(p) | set(k)) if canon(p.get(key)) != canon(k.get(key)))
    return f"python {p!r}, kotlin {k!r}"


def score(c):
    return f"{sum(c['checks'].values())}/{len(c['checks'])}"


def compare(py, kt):
    rows, problems = [], []
    kt_cases = {c["id"]: c for c in kt["cases"]}
    for p in py["cases"]:
        k = kt_cases.get(p["id"])
        if k is None:
            problems.append(f"{p['id']}: no Kotlin result")
            continue
        p["decision"], k["decision"] = decision(p), decision(k)
        diff = [f for f in COMPARED if canon(p[f]) != canon(k[f])]
        problems += [f"{p['id']}: {f} differs: {brief(p[f], k[f])}" for f in diff]
        rows.append({"id": p["id"], "same": not diff, "decision": p["decision"], "sources": p["sources"],
                     "checks": score(p) if score(p) == score(k) else f"{score(p)} vs {score(k)}", "passed": p["passed"],
                     "requests": len(p["db"]["requests"]), "same_wording": p["answer"] == k["answer"],
                     "python_answer": p["answer"], "kotlin_answer": k["answer"], "kotlin_spans": len(k["spans"])})
    drills = []
    for p, k in zip(py["drills"], kt["drills"]):
        diff = [f for f in sorted(set(p) | set(k)) if canon(p.get(f)) != canon(k.get(f))]
        problems += [f"drill {p['recover']} {p['fault']}: {f} differs: {brief(p.get(f), k.get(f))}" for f in diff]
        drills.append({"recover": p["recover"], "fault": p["fault"], "same": not diff, "log_lines": len(p["log"]),
                       "checks_passed": p.get("checks_passed"), "recovery_s": p.get("recovery_s"), "cancelled": p.get("cancelled")})
    return rows, drills, problems


def main(argv=None):
    ap = argparse.ArgumentParser(description="Compare the Python and Kotlin paths on the recorded tasks.")
    ap.add_argument("--python-side", nargs=2, metavar=("OUT", "SEED"), help=argparse.SUPPRESS)
    ap.add_argument("--out", default=str(LABS / "kotlin" / "parity_results.json"))
    ap.add_argument("--keep", action="store_true", help="keep the clean copies")
    a = ap.parse_args(argv)
    if a.python_side:
        return python_side(*a.python_side)
    work = Path(tempfile.mkdtemp(prefix="parity-"))
    py_dir, kt_dir = work / "python" / "labs", work / "kotlin" / "labs"
    copy(PYTHON_FILES, py_dir)
    copy(SHARED + kotlin_files(), kt_dir)
    print(f"clean copies: {len(PYTHON_FILES)} Python files, {len(SHARED) + len(kotlin_files())} Kotlin-side files in {work}")
    seed, py_out, kt_out = work / "seed.json", work / "python.json", work / "kotlin.json"
    run_python(py_dir, py_out, seed)
    temporal = "127.0.0.1:7233" if temporal_up() else ""
    tests = run_kotlin(kt_dir, kt_out, seed, temporal)
    py, kt = json.loads(py_out.read_text()), json.loads(kt_out.read_text())
    rows, drills, problems = compare(py, kt)
    for r in rows:
        print(f"{'SAME' if r['same'] else 'DIFF'}  {r['id']:<22} {r['decision']:<10} checks {r['checks']:<5} "
              f"sources {','.join(r['sources']) or '-':<24} wording {'same' if r['same_wording'] else 'differs'}")
    for d in drills:
        print(f"{'SAME' if d['same'] else 'DIFF'}  drill {d['recover']:<16} fault {d['fault']:<5} {d['log_lines']} log lines, "
              f"checks {d['checks_passed']}, recovery {d['recovery_s']} s")
    print("\n".join(problems))
    same = sum(r["same"] for r in rows)
    summary = {"cases": len(rows), "same": same, "python_passed": sum(c["passed"] for c in py["cases"]),
               "kotlin_passed": sum(c["passed"] for c in kt["cases"]), "drills_same": sum(d["same"] for d in drills),
               "drills": len(drills), "kotlin_tests": tests, "temporal": kt["temporal"], "compared": COMPARED + ["drill log and checks"]}
    print(f"{same}/{len(rows)} tasks the same; drills {summary['drills_same']}/{len(drills)}; "
          f"Kotlin JUnit {tests['tests']} tests, {tests['failures'] + tests['errors']} failed; workflows on {kt['temporal']}")
    Path(a.out).write_text(json.dumps({"summary": summary, "problems": problems, "cases": rows, "drills": drills}, indent=1) + "\n")
    print(f"saved {a.out}")
    if not a.keep:
        shutil.rmtree(work, ignore_errors=True)
    return 1 if problems or tests["failures"] or tests["errors"] else 0


if __name__ == "__main__":
    sys.exit(main())
