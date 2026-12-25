# fw/compare.py
"""Compare your hand-built bot with the LangChain and LlamaIndex versions on the same questions.
Each framework lives in its own uv project (envs/), so this script runs them as subprocesses and reads JSON.
Run from the repo root: uv run python -m fw.compare
Needs the saved index (uv run python -m rag.ingest), rag/ask_v1.py, and both envs from this lesson.
"""
import json
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).parent.parent
QUESTIONS = ["When does AutoPay run?", "How much is the late fee?",
             "Who won the 1998 football World Cup?"]   # the last one should get no sources
BOTS = {"hand-built": (None, ["rag/ingest.py", "rag/retrieve.py", "rag/ask_v1.py"]),
        "langchain": ("envs/langchain", ["fw/lc_rag.py"]),
        "llamaindex": ("envs/llamaindex", ["fw/li_rag.py"])}


def code_lines(path):
    """Lines that are not blank and not only a comment. A rough size measure."""
    lines = (ROOT / path).read_text(encoding="utf-8").splitlines()
    return sum(1 for line in lines if line.strip() and not line.strip().startswith("#"))


def run_in_env(env, path):
    """Run one framework bot inside its own uv project. Returns {question: {"text", "ids"}}."""
    module = path.removesuffix(".py").replace("/", ".")
    cmd = ["uv", "run", "--project", env, "python", "-m", module, "--json", *QUESTIONS]
    clean = {k: v for k, v in os.environ.items() if k != "VIRTUAL_ENV"}   # do not hand over this project's venv
    done = subprocess.run(cmd, cwd=ROOT, env=clean, capture_output=True, text=True)
    if done.returncode:
        sys.exit(f"{env} failed. Did you create it (see the setup block)?\n{done.stderr[-600:]}")
    return {r["question"]: r for r in map(json.loads, (x for x in done.stdout.splitlines() if x.startswith("{")))}


def main():
    from rag.ask_v1 import answer as hand_answer   # the main project runs the hand-built bot directly
    results = {}
    for name, (env, files) in BOTS.items():
        print(f"{name:11} {sum(code_lines(f) for f in files):4} lines   {', '.join(files)}")
        if env is None:
            results[name] = {q: {"text": t, "ids": [h["id"] for h in hits]} for q in QUESTIONS for t, hits in [hand_answer(q)]}
        else:
            results[name] = run_in_env(env, files[0])

    for q in QUESTIONS:
        print(f"\n{q}")
        for name in BOTS:
            r = results[name][q]
            print(f"  {name:11} ids={r['ids']}")
            print(f"  {'':11} {r['text'][:100]!r}")


if __name__ == "__main__":
    main()
