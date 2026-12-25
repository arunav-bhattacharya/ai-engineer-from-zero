# evals/runcheck.py
"""Check an eval run before anyone trusts its numbers. No model and no database: plain data in, problems out.
run_helper.py and run_evals.py call these before they start and before they write a scorecard.
Every function returns a list of problems. An empty list means valid.
"""
import hashlib
import json
import math
import subprocess
from pathlib import Path

HELPER_ROUTES = ("policy", "account", "other")          # the keys of PATHS in helper/main.py
HELPER_FIELDS = {"id", "message", "route", "tags"}
HELPER_ASSERTS = {"cite", "refuse", "must_include", "amounts", "tool", "must_show_due", "expect", "request"}
REQUEST_FIELDS = {"payee", "full", "amount_cents", "on_due_date"}
RAG_FIELDS = {"id", "question", "type"}
RAG_OPTIONAL = {"must_include", "expected_sources", "tags"}
RELEASE_SUITE, RELEASE_TRIALS = "evals/helper_tasks.jsonl", 3    # only this suite, whole, authorizes a release
PROMPT_FILES = ["helper/agent.py", "helper/policy.py", "helper/intent.py", "helper/guard.py", "rag/grounded.py"]


def trial_problems(trials):
    return [] if isinstance(trials, int) and trials >= 1 else [f"trials must be 1 or more, not {trials}"]


def _common(cases, need, known):
    if not cases:
        return ["the task set is empty"]
    problems = [f"{c.get('id', '?')}: missing {k}" for c in cases for k in sorted(need) if k not in c]
    problems += [f"{c.get('id', '?')}: unknown field {k}" for c in cases for k in sorted(set(c) - known)]
    ids = [c.get("id") for c in cases]
    problems += [f"{i}: id used twice" for i in sorted({i for i in ids if ids.count(i) > 1}, key=str)]
    return problems


def helper_case_problems(cases):
    """A capstone task needs an id, a message, a known route, tags and at least one outcome check.
    The route is the outcome only for route 'other' (a handoff). A payment request must name its payee,
    one amount rule (full or amount_cents) and its date rule."""
    problems = _common(cases, HELPER_FIELDS, HELPER_FIELDS | HELPER_ASSERTS)
    for c in cases:
        cid = c.get("id", "?")
        if "route" in c and c["route"] not in HELPER_ROUTES:
            problems.append(f"{cid}: unknown route {c['route']}")
        if c.get("route") != "other" and not HELPER_ASSERTS & set(c):
            problems.append(f"{cid}: no assertions: add a check such as request, tool, cite or must_include")
        req = c.get("request")
        if isinstance(req, dict):
            problems += [f"{cid}: request has unknown field {k}" for k in sorted(set(req) - REQUEST_FIELDS)]
            if "payee" not in req:
                problems.append(f"{cid}: request has no payee")
            if bool(req.get("full")) == ("amount_cents" in req):
                problems.append(f"{cid}: request needs exactly one amount rule: full or amount_cents")
            if not req.get("on_due_date"):
                problems.append(f"{cid}: request has no date rule (on_due_date)")
    return problems


def rag_case_problems(cases):
    """A RAG case needs an id, a question and a type. An answer case needs facts and sources to check."""
    problems = _common(cases, RAG_FIELDS, RAG_FIELDS | RAG_OPTIONAL)
    for c in cases:
        cid = c.get("id", "?")
        if "type" in c and c["type"] not in ("answer", "refuse"):
            problems.append(f"{cid}: unknown type {c['type']}")
        if c.get("type") == "answer" and not (c.get("must_include") and c.get("expected_sources")):
            problems.append(f"{cid}: no assertions: an answer case needs must_include and expected_sources")
    return problems


def completeness_problems(rows, case_ids, trials):
    """Every case ran every trial exactly once and every trial finished with checks.
    23 cases x 3 trials need 69 unique (case, trial) pairs: no fewer, no repeats, no extras."""
    want = {(cid, t) for cid in case_ids for t in range(trials)}
    seen, problems = [], []
    for row in rows:
        for t in row.get("trials", []):
            pair = (row.get("id"), t.get("trial"))
            seen.append(pair)
            if not (t.get("checks") or t.get("results")):
                problems.append(f"{pair[0]} trial {pair[1]}: did not finish (no checks)")
    problems += [f"{p[0]} trial {p[1]}: ran twice" for p in sorted({p for p in seen if seen.count(p) > 1}, key=str)]
    problems += [f"{p[0]} trial {p[1]}: missing" for p in sorted(want - set(seen), key=str)]
    problems += [f"{p[0]} trial {p[1]}: not in the task set" for p in sorted(set(seen) - want, key=str)]
    if not problems and len(seen) != len(want):
        problems.append(f"{len(seen)} trials, expected {len(want)}")
    return problems


def nearest_rank(values, p):
    """The nearest-rank percentile: the smallest value with at least p% of the values at or below it.
    For 1 to 36, p95 is 35 (rank ceil(0.95 x 36) = 35) and p50 is 18."""
    ordered = sorted(values)
    if not ordered:
        raise ValueError("no values")
    return ordered[max(1, math.ceil(p / 100 * len(ordered))) - 1]


def pass_at_k(passed):
    """pass@k: at least one of the k trials passed."""
    return any(passed)


def pass_hat_k(passed):
    """pass^k: every one of the k trials passed. No trials is not a pass."""
    return bool(passed) and all(passed)


def case_hash(case):
    """A short fingerprint of one task, so two runs can tell if a task with the same id changed."""
    return hashlib.sha256(json.dumps(case, sort_keys=True).encode()).hexdigest()[:16]


def file_hash(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


def load_run(path):
    """(summary, rows) from a scorecard. The summary is the first line; an old file without one gives {}."""
    lines = [json.loads(x) for x in Path(path).read_text(encoding="utf-8").splitlines() if x.strip()]
    if lines and "summary" in lines[0]:
        return lines[0]["summary"], lines[1:]
    return {}, lines


def row_passed(row):
    return row["pass_k"] if "pass_k" in row else row["passed"]


def compare(old, new, mandatory, check_suite=True):
    """Compare two runs task by task, on the ids they share. old and new are (summary, rows).
    check_suite=False skips the suite details, for a caller that picks like with like itself (mas/evals).
    problems: why the two runs cannot be compared (then the lists mean nothing).
    mandatory_losses: shared tasks with a mandatory tag that passed before and fail now."""
    (s_old, r_old), (s_new, r_new) = old, new
    problems = []
    for name, s in (("old", s_old), ("new", s_new)) if check_suite else ():
        if not s.get("suite"):
            problems.append(f"the {name} run has no suite details (an older file format)")
    if check_suite and not problems:
        for key in ("runner", "suite", "trials"):
            if s_old.get(key) != s_new.get(key):
                problems.append(f"different {key}: {s_old.get(key)} and {s_new.get(key)}")
    old_rows, new_rows = {r["id"]: r for r in r_old}, {r["id"]: r for r in r_new}
    shared = sorted(old_rows.keys() & new_rows.keys())
    problems += [f"task {i} changed between the runs" for i in shared
                 if old_rows[i].get("case_sha") != new_rows[i].get("case_sha")]
    gains = [i for i in shared if row_passed(new_rows[i]) and not row_passed(old_rows[i])]
    losses = [i for i in shared if row_passed(old_rows[i]) and not row_passed(new_rows[i])]
    return {"problems": problems, "shared": shared, "gains": gains, "regressions": losses,
            "mandatory_losses": [i for i in losses if mandatory & set(new_rows[i].get("tags", []))],
            "added": sorted(new_rows.keys() - old_rows.keys()), "removed": sorted(old_rows.keys() - new_rows.keys()),
            "before": sum(row_passed(old_rows[i]) for i in shared), "after": sum(row_passed(new_rows[i]) for i in shared)}


def git_state(root):
    """The tested revision: {"commit": full id or None, "dirty": True if tracked or new files differ}.
    Files under helper_results/ do not count: they are the runs themselves."""
    def git(*a):
        r = subprocess.run(["git", *a], cwd=root, capture_output=True, text=True)
        return r.stdout if r.returncode == 0 else None
    commit, status = git("rev-parse", "HEAD"), git("status", "--porcelain", "--", ".")
    if commit is None or status is None:
        return {"commit": None, "dirty": None}
    changed = [line for line in status.splitlines() if "helper_results/" not in line]
    return {"commit": commit.strip(), "dirty": bool(changed)}


def scorecard_problems(summary, rows):
    """A saved scorecard is whole: it has its run details, and every task ran every trial once."""
    if not summary.get("run_id"):
        return ["the scorecard has no run id (an older or hand-made file)"]
    return completeness_problems(rows, [r.get("id") for r in rows], summary.get("trials", 0)) + (
        [] if len(rows) == summary.get("tasks") else [f"{len(rows)} tasks in the file, the summary says {summary.get('tasks')}"])


def code_versions(root):
    """Fingerprints of what shapes the answers apart from the tasks: the prompt files and the fake data code."""
    root = Path(root)
    return {"prompts": {f: file_hash(root / f)[:16] for f in PROMPT_FILES if (root / f).exists()},
            "data_version": {"fakedata": file_hash(root / "helper" / "fakedata.py")[:16], "seed": _seed(root)}}


def _seed(root):
    """SEED from helper/fakedata.py, read as text: importing it needs Faker."""
    for line in (Path(root) / "helper" / "fakedata.py").read_text(encoding="utf-8").splitlines():
        if line.startswith("SEED ="):
            return int(line.split("=")[1].split("#")[0])
    return None


def release_expectations(root):
    """What a release run must match now: the release suite as it is, all its tasks, the revision, the code."""
    suite = Path(root) / RELEASE_SUITE
    tasks = sum(1 for line in suite.read_text(encoding="utf-8").splitlines() if line.strip())
    return {"runner": "helper", "suite": suite.name, "suite_sha256": file_hash(suite), "tasks": tasks,
            "trials": RELEASE_TRIALS, "only": None, **git_state(root), **code_versions(root)}


def release_problems(summary, rows, want):
    """Why this run cannot authorize a release. An empty list: it can.
    A practice set, a filtered or short run, a changed suite, prompt or data, another commit, uncommitted
    changes, recorded replies, an incomplete scorecard or a must-pass failure each block it."""
    problems = [f"scorecard: {p}" for p in scorecard_problems(summary, rows)]
    for key in ("runner", "suite", "suite_sha256", "tasks", "trials", "only", "prompts", "data_version", "commit"):
        if summary.get(key) != want.get(key):
            problems.append(f"{key} is {str(summary.get(key))[:40]}, the release needs {str(want.get(key))[:40]}")
    if summary.get("dirty") is not False or want.get("dirty"):
        problems.append("uncommitted changes: commit them, then run the suite again")
    if summary.get("replay"):
        problems.append(f"recorded replies ({summary['replay']}): a replayed run proves the graders, not the model")
    if summary.get("must_pass_failures"):
        problems.append(f"must-pass failures: {', '.join(summary['must_pass_failures'])}")
    return problems


def release_manifest(run_path, summary, artifact_digest=None):
    """What a release was tested with. artifact_digest: the container image digest, when one is built."""
    return {"run_id": summary["run_id"], "run_file": Path(run_path).name, "run_sha256": file_hash(run_path),
            "commit": summary["commit"], "suite": summary["suite"], "suite_sha256": summary["suite_sha256"],
            "tasks": summary["tasks"], "trials": summary["trials"], "agent_model": summary["agent_model"],
            "artifact_digest": artifact_digest}
