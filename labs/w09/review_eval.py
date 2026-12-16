# w09/review_eval.py: how many known faults does the reviewer find, and how many false alarms does it give? (Ollama, free)
#   uv run python w09/review_eval.py                    # the model copies the faulty line, 1 run
#   uv run python w09/review_eval.py --where raw        # the model gives the line number (also: numbers)
#   uv run python w09/review_eval.py --open --verify    # report more, and then check each finding a second time
import argparse
import subprocess
import tempfile
from pathlib import Path

from review_cases import CASES
from review_hunks import git_diff, read_hunks
from review_model import MODEL, review


def git(repo, *args):
    done = subprocess.run(["git", "-C", str(repo), "-c", "user.name=Lab", "-c", "user.email=lab@example.com", *args],
                          capture_output=True, text=True, check=True)
    return done.stdout.strip()


def commit(repo, file, text, message):
    (Path(repo) / file).write_text(text)
    git(repo, "add", file)
    git(repo, "commit", "-q", "-m", message)
    return git(repo, "rev-parse", "HEAD")


def case_hunk(before, after):
    """A real diff: two commits in a new repository, and git writes the change."""
    with tempfile.TemporaryDirectory() as repo:
        git(repo, "init", "-q", "-b", "main")
        filler = "".join(f"LIMIT_{n} = {n}\n" for n in range(40)) + "\n\n"   # so the change is not at line 1
        base = commit(repo, "billing.py", filler + before, "base")
        head = commit(repo, "billing.py", filler + after, "change")
        return read_hunks(git_diff(repo, base, head))[0]


def fault_lines(hunk, fault):
    return {n for mark, n, text in hunk.lines if mark == "+" and any(part in text for part in fault.split("|"))}


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--where", choices=("raw", "numbers", "quote"), default="quote")
    p.add_argument("--open", action="store_true", help="an open prompt, in place of the strict rules")
    p.add_argument("--verify", action="store_true")
    p.add_argument("--runs", type=int, default=1)
    p.add_argument("--model", default=MODEL)
    a = p.parse_args()
    found = faults = alarms = good = other = nowhere = broken = 0
    for name, before, after, fault in CASES:
        hunk = case_hunk(before, after)
        for _ in range(a.runs):
            try:
                findings, dropped = review(hunk, a.model, a.where, not a.open, a.verify)
            except ValueError:       # a reply that is cut at the token limit is not JSON
                findings, dropped, broken = [], [], broken + 1
            nowhere += len(dropped)
            hits = [f for f in findings if fault and f["line"] in fault_lines(hunk, fault)]
            extra = [f for f in findings if f not in hits]
            if fault:
                faults, found, other = faults + 1, found + bool(hits), other + len(extra)
            else:
                good, alarms = good + 1, alarms + bool(extra)
            note = "found" if hits else "MISSED" if fault else "FALSE ALARM" if extra else "ok"
            shown = (hits or extra or dropped or [{"line": "", "problem": ""}])[0]
            print(f"  {name:13} {note:11} {shown['line']} {shown['problem'][:90]}")
    print(f"{a.model}, {a.where}{', open' if a.open else ''}{', verify' if a.verify else ''}: {found} of {faults} faults found, {alarms} of {good} good changes "
          f"with a false alarm, {other} extra findings on faulty changes, {nowhere} findings that point at no new line, {broken} broken replies")


if __name__ == "__main__":
    main()
