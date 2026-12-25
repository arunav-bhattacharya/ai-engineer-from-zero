"""w13d11: every selected portfolio project passes in a clean folder; the third project unlocks after E4 and E5."""
import copy

from portfolio import check as C


def quiet(_):
    pass


def test_research_is_locked_until_e4_and_e5():
    assert C.locked(C.PROJECTS["research"], frozenset()) == ["Research with an evidence ledger", "Research when pages lie"]
    assert C.check("research", frozenset({"w10d11"}), quiet)["locked"]
    assert C.locked(C.PROJECTS["research"], frozenset({"w10d11", "w10d12"})) == []


def test_three_projects_pass_in_a_clean_folder():
    done = frozenset({"w10d11", "w10d12"})
    assert [C.check(n, done, quiet)["ok"] for n in ("helper", "retrieval", "research")] == [True, True, True]


def test_draft_fails_every_check_but_the_copy():
    r = C.check("draft", out=quiet)
    assert not r["ok"] and sorted(r["fails"]) == ["deps", "docs", "results", "secrets", "tests"]
    assert any("settings.env" in m for m in r["fails"]["secrets"]) and any("key-like" in m for m in r["fails"]["secrets"])


def test_repo_is_not_importable_in_the_clean_run(monkeypatch):
    """A file left out of the manifest fails, even though it exists in the repo."""
    p = copy.deepcopy(C.PROJECTS["helper"])
    p["files"].remove("helper/protected_starter.py")
    monkeypatch.setitem(C.PROJECTS, "helper", p)
    r = C.check("helper", out=quiet)
    assert r["fails"]["tests"] and "deps" not in r["fails"]   # importlib hides it from the scan; the clean run finds it


def test_readme_must_quote_the_result_line(monkeypatch, tmp_path):
    p = copy.deepcopy(C.PROJECTS["retrieval"])
    readme = tmp_path / "r.md"
    readme.write_text((C.LABS / p["readme"]).read_text().replace("8/8  MRR 0.94", "9/8  MRR 0.94"))
    p["readme"] = str(readme)
    monkeypatch.setitem(C.PROJECTS, "retrieval", p)
    r = C.check("retrieval", out=quiet)
    assert list(r["fails"]) == ["docs"]
