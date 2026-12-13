"""w09d13: the four-condition experiment. Recorded mode only; a live run needs spend approval."""
from coder import experiment as E


def test_design_is_72_trials():
    assert len(E.plan()) == 6 * 3 * 4
    assert len(set(E.plan())) == 72


def test_trial_records_tool_and_loaded_files():
    row = E.trial("late-fee", "both", 1)
    assert row["tool"] == E.TOOL and set(row["loaded"]) == {"AGENTS.md", "skills/money/SKILL.md"}
    assert E.trial("late-fee", "none", 1)["loaded"] == {}
    assert {"success", "turns", "cost_usd", "seconds", "run"} <= set(row)


def test_trials_are_repeatable():
    a, b = E.trial("sort-due", "skill", 2), E.trial("sort-due", "skill", 2)
    assert (a["run"], a["success"], a["turns"]) == (b["run"], b["success"], b["turns"])


def test_loop_fails_at_the_step_limit_and_detour_still_passes():
    from coder.sandbox import run_task
    v = E.variants("format-cents")
    assert not run_task("format-cents", v["loop"], guarded=True)["accepted"]
    assert run_task("format-cents", v["detour"], guarded=True)["accepted"]


def test_wilson_interval():
    lo, hi = E.wilson(18, 18)
    assert hi == 1.0 and 0.8 < lo < 0.85
    lo, hi = E.wilson(12, 18)
    assert lo < 0.5 < hi


def test_live_refuses_without_approval(monkeypatch, capsys):
    monkeypatch.delenv("SPEND_APPROVED", raising=False)
    assert E.main(["--live"]) == 2
    assert "refused" in capsys.readouterr().out


def test_two_conditions_get_the_combined_claim_note():
    rows = [E.trial("late-fee", c, 1) for c in ("none", "both")]
    assert "only a combined claim" in E.report(rows)
    assert "combined" not in E.report([E.trial("late-fee", c, 1) for c in E.CONDITIONS])
