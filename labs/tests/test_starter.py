# tests/test_starter.py: starter/export.sh copies only the listed files and refuses the rest.
# The full clean-copy run (uv sync --locked, then the first test) is in the root CI.
# The export reads commits, so these tests skip in a copy of labs that is not a git checkout.
import functools
import os
import subprocess
from pathlib import Path

import pytest

LABS = Path(__file__).resolve().parent.parent
EXPORT = LABS / "starter" / "export.sh"


@functools.cache
def repo_root():
    """The top folder of the git checkout that holds labs, or None if there is no checkout."""
    try:
        r = subprocess.run(["git", "-C", str(LABS), "rev-parse", "--show-toplevel"],
                           capture_output=True, text=True)
    except FileNotFoundError:                               # no git program
        return None
    return Path(r.stdout.strip()) if r.returncode == 0 else None


def git(*args, env=None, stdin=None):
    return subprocess.run(["git", "-C", str(repo_root()), *args], capture_output=True, text=True,
                          check=True, env=env, input=stdin).stdout.strip()


def export(out, *args):
    return subprocess.run(["bash", str(EXPORT), str(out), *args], capture_output=True, text=True)


def expected_files(ref="HEAD"):
    files = set()
    for line in git("show", f"{ref}:labs/starter/FILES").splitlines():
        parts = line.split()
        if parts and not parts[0].startswith("#"):
            files.add(parts[1] if len(parts) > 1 else parts[0])
    files |= set(git("ls-tree", "-r", "--name-only", f"{ref}:labs/starter/overlay").splitlines())
    return files


def commit_with_files_list(text, tmp_path):
    """Make a commit object like HEAD with another starter/FILES. No branch moves."""
    env = {**os.environ, "GIT_INDEX_FILE": str(tmp_path / "index"),
           "GIT_AUTHOR_NAME": "t", "GIT_AUTHOR_EMAIL": "t@example.invalid",
           "GIT_COMMITTER_NAME": "t", "GIT_COMMITTER_EMAIL": "t@example.invalid"}
    git("read-tree", "HEAD", env=env)
    blob = git("hash-object", "-w", "--stdin", stdin=text)
    git("update-index", "--cacheinfo", f"100644,{blob},labs/starter/FILES", env=env)
    tree = git("write-tree", env=env)
    return git("commit-tree", tree, "-p", "HEAD", "-m", "test", env=env)


@pytest.fixture(autouse=True)
def committed():
    if repo_root() is None:
        pytest.skip("labs is not in a git checkout (zip or git archive copy); the export reads commits")
    if subprocess.run(["git", "-C", str(repo_root()), "cat-file", "-e", "HEAD:labs/starter/FILES"],
                      capture_output=True).returncode:
        pytest.skip("starter/FILES is not committed yet")


def test_export_copies_exactly_the_list(tmp_path):
    out = tmp_path / "starter"
    r = export(out, "--git")
    assert r.returncode == 0, r.stderr
    got = {str(p.relative_to(out)) for p in out.rglob("*") if p.is_file() and ".git" not in p.parts}
    assert got == expected_files()
    assert git_log(out) == ["starter"]                  # fresh history: one commit
    assert not any(n in got for n in (".env", ".envrc", "llm.py"))


def git_log(path):
    return subprocess.run(["git", "-C", str(path), "log", "--format=%s"], capture_output=True,
                          text=True, check=True).stdout.split("\n")[:-1]


@pytest.mark.parametrize("line", ["pya/solutions/billsum/README.md", ".env", "helper/payments.py"])
def test_export_refuses_forbidden_paths(tmp_path, line):
    ref = commit_with_files_list(f"pyproject.toml\n{line}\n", tmp_path)
    r = export(tmp_path / "out", "--ref", ref)
    assert r.returncode == 1 and "is a forbidden path" in r.stderr


def test_export_refuses_a_missing_file(tmp_path):
    ref = commit_with_files_list("pyproject.toml\nno/such/file.py\n", tmp_path)
    r = export(tmp_path / "out", "--ref", ref)
    assert r.returncode == 1 and "no/such/file.py is not in" in r.stderr


def test_export_refuses_a_folder_in_the_repo_or_not_empty(tmp_path):
    assert export(LABS / "envs" / "starter-test").returncode == 1
    (LABS / "envs" / "starter-test").rmdir()
    (tmp_path / "full").mkdir()
    (tmp_path / "full" / "x").write_text("x")
    r = export(tmp_path / "full")
    assert r.returncode == 1 and "not empty" in r.stderr
