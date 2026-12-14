# portfolio/check.py
"""Check portfolio projects in a clean folder (w13d11). For each selected project:
  1. clean copy   copy only the files that the manifest lists into a new temporary folder
  2. deps         every import is the standard library, a file of the project, or a declared dependency
  3. results      each result command runs in the clean folder and prints the line that the README quotes
  4. tests        the project's tests pass in the clean folder
  5. docs         the README has Problem, Run it, Results and Limits, and quotes every expected result line
  6. secrets      no key-like literal, private key block or .env file in the copy
The clean run uses `python -S` with only the clean folder and the venv's site-packages on the path: the repo itself
is NOT importable, so a file that the manifest forgets fails here as it fails on a reviewer's machine.
The research project unlocks only after w10d11 and w10d12 (pass them with --done).
Run from the repo root:
    uv run python -m portfolio.check --list
    uv run python -m portfolio.check helper retrieval
    uv run python -m portfolio.check research --done w10d11,w10d12
    uv run python -m portfolio.check draft          # a first draft that fails on purpose
"""
import argparse
import ast
import json
import os
import re
import shutil
import subprocess
import sys
import sysconfig
import tempfile
from pathlib import Path

LABS = Path(__file__).resolve().parents[1]
PROJECTS = json.loads((Path(__file__).parent / "projects.json").read_text())
SECTIONS = ["Problem", "Run it", "Results", "Limits"]
SECRET = [
    (re.compile(r"(?i)\b\w*(api_key|apikey|token|secret|password)\w*\s*=\s*[\"'][^\"']{12,}[\"']"), "key-like literal"),
    (re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----"), "private key block"),
    (re.compile(r"\bsk-[A-Za-z0-9_-]{24,}"), "provider key format"),
    (re.compile(r"\bAKIA[0-9A-Z]{16}\b"), "cloud access key format"),
]
LABELS = {"w10d11": "Research with an evidence ledger", "w10d12": "Research when pages lie"}


def locked(p, done):
    return [LABELS.get(x, x) for x in p.get("after", []) if x not in done]


def clean_copy(name, p, dest):
    root = LABS / p["root"]
    for f in p["files"]:
        src = root / f
        if not src.exists():
            return f"manifest lists a missing file: {f}"
        (dest / f).parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dest / f)
    shutil.copy2(LABS / p["readme"], dest / "README.md")
    return None


def run(dest, args, timeout=120):
    env = {"PATH": os.environ.get("PATH", ""), "HOME": os.environ.get("HOME", ""), "LANG": "C.UTF-8",
           "PYTHONPATH": os.pathsep.join([str(dest), sysconfig.get_paths()["purelib"]]), "PYTHONDONTWRITEBYTECODE": "1"}
    r = subprocess.run([sys.executable, "-S", *args], cwd=dest, env=env, capture_output=True, text=True, timeout=timeout)
    return r.returncode, r.stdout + r.stderr


def imports(dest):
    found = {}
    for f in dest.rglob("*.py"):
        for node in ast.walk(ast.parse(f.read_text())):
            if isinstance(node, ast.Import):
                names = [a.name for a in node.names]
            elif isinstance(node, ast.ImportFrom) and node.level == 0 and node.module:
                names = [node.module]
            else:
                continue
            for n in names:
                found.setdefault(n, str(f.relative_to(dest)))
    return found


def check_deps(dest, p):
    bad = []
    for mod, where in sorted(imports(dest).items()):
        top = mod.split(".")[0]
        if top in sys.stdlib_module_names or top in p["deps"]:
            continue
        parts = mod.split(".")
        local = any((dest.joinpath(*parts[:i]).with_suffix(".py")).exists() or dest.joinpath(*parts[:i]).is_dir()
                    for i in range(len(parts), 0, -1))
        if not local:
            bad.append(f"{mod} (in {where}) is not declared and not a file of the project")
        elif not ((dest.joinpath(*parts).with_suffix(".py")).exists() or dest.joinpath(*parts).is_dir()
                  or (dest.joinpath(*parts[:-1]).with_suffix(".py")).exists()):
            bad.append(f"{mod} (in {where}) is missing from the project")
    return bad


def check_docs(dest, p):
    text = (dest / "README.md").read_text()
    bad = [f"README has no '## {s}' section" for s in SECTIONS if not re.search(rf"^## {re.escape(s)}\s*$", text, re.M)]
    bad += [f"README does not quote the result line: {r['expect']}" for r in p["results"] if r["expect"] not in text]
    return bad


def check_secrets(dest):
    bad = []
    for f in sorted(x for x in dest.rglob("*") if x.is_file()):
        rel = str(f.relative_to(dest))
        if f.name == ".env" or f.suffix == ".env" or f.name.startswith(".env."):
            bad.append(f"{rel}: an env file in the project")
        for line_no, line in enumerate(f.read_text(errors="ignore").splitlines(), 1):
            for pat, what in SECRET:
                if pat.search(line):
                    bad.append(f"{rel}:{line_no}: {what}")
    return bad


def check(name, done=frozenset(), out=print):
    p = PROJECTS[name]
    lock = locked(p, done)
    if lock:
        out(f"{name}: locked until you finish {' and '.join(lock)}")
        return {"project": name, "locked": True, "ok": False, "fails": {}}
    fails = {}
    with tempfile.TemporaryDirectory(prefix=f"clean-{name}-") as tmp:
        dest = Path(tmp)
        miss = clean_copy(name, p, dest)
        if miss:
            fails["clean copy"] = [miss]
        else:
            fails["deps"] = check_deps(dest, p)
            res = []
            for r in p["results"]:
                code, text = run(dest, r["cmd"])
                if code != 0:
                    res.append(f"`{' '.join(r['cmd'])}` exits {code}: {text.strip().splitlines()[-1] if text.strip() else ''}")
                elif r["expect"] not in text:
                    res.append(f"`{' '.join(r['cmd'])}` does not print: {r['expect']}")
            fails["results"] = res
            code, text = run(dest, p["tests"])
            fails["tests"] = [] if code == 0 else [f"tests fail: {text.strip().splitlines()[-1] if text.strip() else code}"]
            fails["docs"] = check_docs(dest, p)
            fails["secrets"] = check_secrets(dest)
    bad = {k: v for k, v in fails.items() if v}
    out(f"{name}: {'PASS' if not bad else 'FAIL'}  ({p['title']})")
    for k in ["clean copy", "deps", "results", "tests", "docs", "secrets"]:
        if k in fails:
            out(f"  {k:8} {'ok' if not fails[k] else 'FAIL'}")
            for msg in fails[k]:
                out(f"           {msg}")
    return {"project": name, "locked": False, "ok": not bad, "fails": bad}


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("projects", nargs="*")
    ap.add_argument("--list", action="store_true")
    ap.add_argument("--done", default="", help="finished lessons, comma separated, e.g. w10d11,w10d12")
    a = ap.parse_args(argv)
    done = frozenset(x for x in a.done.split(",") if x)
    if a.list or not a.projects:
        for name, p in PROJECTS.items():
            lock = locked(p, done)
            print(f"{name:10} {p['title']}" + (f"  [locked: finish {' and '.join(lock)}]" if lock else ""))
        return 0
    results = [check(n, done) for n in a.projects]
    print(f"{sum(r['ok'] for r in results)} of {len(results)} selected project(s) pass in a clean folder")
    return 0 if all(r["ok"] for r in results) else 1


if __name__ == "__main__":
    sys.exit(main())
