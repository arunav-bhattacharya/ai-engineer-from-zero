"""w10d11: an evidence ledger. A quote counts only if it is on the current page, word for word, and carries the claim."""
from pathlib import Path

import pytest

from research import ledger as L
from research.pages import P, write

ROWS = L.load(Path(__file__).parents[1] / "research/ledger_agent.jsonl")


def row(claim, page, version, stance, quote):
    return {"claim": claim, "page": page, "version": version, "stance": stance, "quote": quote}


def test_thirty_pages_two_with_old_versions():
    assert len(P) == 30
    assert sorted(pid for pid, p in P.items() if len(p["versions"]) > 1) == ["P03", "P08"]


def test_fabricated_quote_is_rejected():
    assert L.check_row(row("C02", "P05", 1, "supports", "Aqua Water never charges a fee for card payments.")) == "quote not found on the page"


def test_genuine_quote_that_does_not_support_is_rejected():
    assert L.check_row(row("C10", "P15", 1, "supports", "The Board reviews fee rules each year.")) == "the quote does not support the claim"


def test_stale_version_is_rejected():
    assert L.check_row(row("C01", "P03", 1, "supports", "A late fee of 1.5% applies after 10 days past the due date.")).startswith("stale")


@pytest.mark.parametrize("bad", [row("C04", "P99", 1, "refutes", "x"), row("C04", "P11", 3, "refutes", "x"), row("C99", "P11", 1, "refutes", "x")])
def test_unknown_page_version_or_claim(bad):
    assert L.check_row(bad) != "ok"


def test_verdicts():
    v = L.verdict(ROWS)
    assert [c for c, x in v.items() if x == "supported"] == ["C02", "C03", "C05", "C08", "C10"]
    assert [c for c, x in v.items() if x == "refuted"] == ["C01", "C04", "C11", "C12"]
    assert [c for c, x in v.items() if x == "unresolved"] == ["C06", "C07", "C09"]


def test_conflict_stays_unresolved():
    ok = [r for r in ROWS if r["claim"] == "C07" and L.check_row(r) == "ok"]
    assert {r["stance"] for r in ok} == {"supports", "refutes"}


def test_pages_write_for_any_tool(tmp_path):
    assert write(tmp_path) == 32
    assert "(old version)" in (tmp_path / "P03-v1.md").read_text()
