"""w14d8: each résumé statement links to a run, synthetic results say so, ten postings give three gaps and a four-week plan,
and nothing leaves the machine."""
import socket

from career import check as C


def quiet(_):
    pass


def test_fixed_resume_passes_and_gives_three_gaps_and_four_weeks():
    r = C.run_all(out=quiet)
    assert r["ok"] and r["gaps"] == ["tracing", "cost", "ci"]
    assert [w["week"] for w in r["plan"]] == [1, 2, 3, 4] and r["plan"][0]["lesson"] == "Tracing"


def test_draft_fails_three_statements_for_three_reasons():
    r = C.run_all("resume_draft.json", out=quiet)
    why = sorted(r["fails"].values())
    assert not r["ok"] and len(why) == 3
    assert why[0] == "no run" and why[1].startswith("number not in the run: 40") and why[2] == "synthetic data not marked"


def test_a_project_that_fails_review_gives_no_evidence(monkeypatch):
    monkeypatch.setattr(C, "reviewed_projects", lambda done, run: {"helper", "research"})
    r = C.run_all(out=quiet)
    assert "rag" in r["gaps"]
    assert list(r["fails"].values()) == ["run retrieval.hybrid is not from a reviewed project"]


def test_no_reviewed_project_no_workshop(monkeypatch):
    monkeypatch.setattr(C, "reviewed_projects", lambda done, run: set())
    assert C.run_all(out=quiet) == {"ok": False, "reviewed": set()}


def test_nothing_is_sent(monkeypatch):
    def refuse(*a, **k):
        raise AssertionError("the career check tried to open a network connection")
    monkeypatch.setattr(socket, "socket", refuse)
    monkeypatch.setattr(socket, "create_connection", refuse)
    assert C.main([]) == 0 and C.main(["--resume", "resume_draft.json"]) == 1
