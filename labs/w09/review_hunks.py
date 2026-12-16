# w09/review_hunks.py: run `git diff` through subprocess, and read its hunks and their @@ headers. No model.
#   uv run python w09/review_hunks.py <repo folder> <base commit> <head commit>
import re
import subprocess
import sys
from dataclasses import dataclass, field

SHA = re.compile(r"[0-9a-f]{7,40}")
# @@ -old_start,old_count +new_start,new_count @@ the function around it. A count of 1 is left out.
HEADER = re.compile(r"^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@ ?(.*)$")


@dataclass
class Hunk:
    file: str
    header: str
    lines: list = field(default_factory=list)   # [mark, line number in the new file or None, text]

    def added(self):
        return [number for mark, number, _ in self.lines if mark == "+"]

    def numbered(self):
        """The hunk as text, with the line number of the new file before each line."""
        return "\n".join(f"{number or '':>5} {mark} {text}" for mark, number, text in self.lines)


def git_diff(repo, base, head):
    """The change that a pull request shows: from the last common commit of base and head, to head."""
    for sha in (base, head):
        if not SHA.fullmatch(sha):                  # a value such as "--output=x" is an option for git
            raise ValueError(f"not a commit ID: {sha!r}")
    done = subprocess.run(
        ["git", "-C", str(repo), "diff", "--no-color", "--no-ext-diff", "--no-textconv", f"{base}...{head}", "--"],
        capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=30)   # a list: no shell reads it
    if done.returncode != 0:
        raise RuntimeError(f"git diff ended with code {done.returncode}: {done.stderr.strip()[:200]}")
    return done.stdout


def read_hunks(diff):
    """The header gives the number of lines. So a line such as '--- total' inside a hunk is not a file name."""
    hunks, file, old_left, new_left, number = [], None, 0, 0, 0
    for line in diff.splitlines():
        if old_left > 0 or new_left > 0:            # we are inside a hunk
            mark, text = line[:1] or " ", line[1:]
            if mark == "\\":                        # "\ No newline at end of file"
                continue
            hunks[-1].lines.append([mark, None if mark == "-" else number, text])
            old_left -= mark in " -"
            new_left -= mark in " +"
            number += mark in " +"
        elif line.startswith("+++ "):
            file = None if line == "+++ /dev/null" else line[4:].removeprefix("b/").rstrip("\t")
        elif (m := HEADER.match(line)) and file:    # a deleted file has no new lines to review
            old_left, new_left, number = int(m[2] or 1), int(m[4] or 1), int(m[3])
            hunks.append(Hunk(file, line))
    return hunks


if __name__ == "__main__":
    if len(sys.argv) != 4:
        raise SystemExit("usage: review_hunks.py <repo folder> <base commit> <head commit>")
    for hunk in read_hunks(git_diff(*sys.argv[1:])):
        print(hunk.file, hunk.header)
        print(hunk.numbered())
