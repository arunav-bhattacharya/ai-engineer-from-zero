# tests/test_review_agent.py
"""The code-review agent of w09: the signature, the second delivery, git diff and the hunks, and the line check. No model."""
import json
import pathlib
import sys

import pytest
from fastapi.testclient import TestClient

sys.path.insert(0, str(pathlib.Path(__file__).parents[1] / "w09"))   # the labs of w09 import each other by name
import review_eval  # noqa: E402
import review_hook  # noqa: E402
import review_hunks  # noqa: E402
import review_model  # noqa: E402
import review_sender  # noqa: E402

SECRET, BASE, HEAD = "practice-only", "a" * 40, "b" * 40


@pytest.fixture
def send(monkeypatch):
    """Sends one event to the hook. A false Temporal remembers each ID and refuses the second one."""
    known = []

    async def start(request):
        new = review_hook.review_id(request) not in known
        known.append(review_hook.review_id(request))
        return new
    monkeypatch.setenv("WEBHOOK_SECRET", SECRET)
    monkeypatch.setattr(review_hook.app.state, "start", start)
    client = TestClient(review_hook.app)

    def post(event, secret=SECRET, kind="pull_request", body=None):
        raw = json.dumps(event).encode()
        return client.post("/hooks/github", content=body or raw, headers={
            "X-GitHub-Event": kind, "X-Hub-Signature-256": review_hook.signature(secret, raw)})
    post.known = known
    return post


def test_the_signature_agrees_with_the_example_in_the_github_docs():
    want = "sha256=757107ea0eb2509fc211221cce984b8a37570b6d7586c22c46f4379c8b043e17"
    assert review_hook.signature("It's a Secret to Everybody", b"Hello, World!") == want


def test_a_forged_or_changed_event_starts_nothing(send):
    good = review_sender.event(BASE, HEAD)
    assert send(good, secret="other-words").status_code == 403
    assert send(good, body=json.dumps({**good, "number": 8}).encode()).status_code == 403
    assert not review_hook.signed_by_us(SECRET, b"x", None) and send.known == []


def test_a_second_delivery_starts_no_second_review(send):
    event = review_sender.event(BASE, HEAD)
    first, second = send(event), send(event)
    assert (first.status_code, first.json()["status"]) == (202, "started")
    assert (second.status_code, second.json()["status"]) == (200, "already known")
    assert send(review_sender.event(BASE, "c" * 40, "synchronize")).json()["status"] == "started"   # new commits: a new review


def test_a_lost_start_is_not_a_success(send, monkeypatch):
    async def down(request):
        raise RuntimeError("no server")
    monkeypatch.setattr(review_hook.app.state, "start", down)
    assert send(review_sender.event(BASE, HEAD)).status_code == 503   # the sender shows it as a failed delivery


def test_other_events_are_ignored(send):
    assert send({"zen": "hello"}, kind="ping").json() == {"status": "ignored"}
    assert send(review_sender.event(BASE, HEAD, "labeled")).json() == {"status": "ignored"}


def test_the_event_cannot_choose_a_folder_or_a_git_option(send):
    event = review_sender.event(BASE, "--output=/tmp/x")
    assert send(event).status_code == 422
    assert send({**review_sender.event(BASE, HEAD), "repository": {"full_name": "../../etc"}}).status_code == 422
    with pytest.raises(ValueError):
        review_hunks.git_diff(".", BASE, "--output=/tmp/x")


def test_a_removed_line_that_looks_like_a_file_name(tmp_path):
    review_eval.git(tmp_path, "init", "-q", "-b", "main")
    base = review_eval.commit(tmp_path, "q.sql", "SELECT 1;\n-- total\nSELECT 2;\n", "base")
    head = review_eval.commit(tmp_path, "q.sql", "SELECT 1;\n++ total\nSELECT 2;\n", "change")
    diff = review_hunks.git_diff(tmp_path, base, head)
    assert "\n--- total\n+++ total" in diff           # git writes the mark and then the text
    hunk, = review_hunks.read_hunks(diff)
    assert hunk.file == "q.sql" and hunk.added() == [2]


def test_line_numbers_agree_with_the_new_file(tmp_path):
    review_eval.git(tmp_path, "init", "-q", "-b", "main")
    old = [f"line {n}\n" for n in range(1, 61)]
    new = old[:9] + ["new ten\n"] + old[9:49] + ["new fifty-one"]
    base = review_eval.commit(tmp_path, "a.txt", "".join(old), "base")
    head = review_eval.commit(tmp_path, "a.txt", "".join(new), "change")
    hunks = review_hunks.read_hunks(review_hunks.git_diff(tmp_path, base, head))
    assert len(hunks) == 2
    for hunk in hunks:
        for mark, number, text in hunk.lines:
            assert mark == "-" or new[number - 1].rstrip("\n") == text


def test_one_hunk_with_a_count_of_one():
    hunk, = review_hunks.read_hunks("--- a/x\n+++ b/x\n@@ -1 +1 @@\n-a\n+b\n")
    assert hunk.lines == [["-", None, "a"], ["+", 1, "b"]]


def test_a_finding_must_point_at_a_new_line(monkeypatch):
    hunk, = review_hunks.read_hunks("--- a/x\n+++ b/x\n@@ -5,2 +5,2 @@\n same\n-old\n+    new\n")
    reply = {"findings": [{"code": "new", "problem": "p1"}, {"code": "old", "problem": "p2"}, {"code": "", "problem": "p3"}]}
    monkeypatch.setattr(review_model, "ask", lambda *a, **k: reply)
    good, dropped = review_model.review(hunk)
    assert [f["line"] for f in good] == [6] and len(dropped) == 2


def test_each_case_has_its_fault_on_a_new_line():
    for name, before, after, fault in review_eval.CASES:
        hunk = review_eval.case_hunk(before, after)
        assert hunk.added() and (fault is None or review_eval.fault_lines(hunk, fault)), name
