"""The rollback drill (helper/drill.py). The reference recovery passes every check of helper/RUNBOOK.md, the
starter keeps its gap, and the cleanup check finds what a release leaves behind. All offline, on a fixed clock.
If a starter test fails, someone finished the starter by mistake, and the exercise has nothing to find.
Run from the repo root: uv run pytest tests/test_drill.py -q
"""
import json

from helper import cleanup_check, drill, release, rollback, rollback_starter


def result(recover, **kw):
    d = drill.run_drill(recover, **kw)
    return d, {name: (ok, saw) for name, _, ok, saw in drill.checks(d)}


def test_reference_passes_every_check():
    d, rows = result(rollback.recover)
    assert all(ok for ok, _ in rows.values()), rows
    assert d.record["recovery_s"] == 41                     # the fixed clock gives the same time every run
    assert d.record["cancelled"] == ["REQ-9"]


def test_reference_stops_actions_before_the_slow_traffic_change():
    d, _ = result(rollback.recover)
    events = [e for _, e, _ in d.svc.log]
    assert events.index("pause") < events.index("traffic", events.index("alert"))
    late = [r for r in d.svc.requests if r["revision"] == drill.BAD and r["t"] > d.detected_at]
    assert late == []


def test_reference_resumes_only_after_green_tests(monkeypatch):
    real = release.smoke
    monkeypatch.setattr(release, "smoke", lambda svc: [(c, False, x) for c, _, x in real(svc)])
    d, rows = result(rollback.recover)
    assert d.svc.settings["actions_paused"] is True        # a failed test leaves the kill switch on
    assert d.record["recovery_s"] is None
    assert rows["resume after the tests"][0] is False


def test_starter_fails_for_the_intended_reason():
    d, rows = result(rollback_starter.recover)
    assert [n for n, (ok, _) in rows.items() if ok] == ["restore the previous version"]
    late = [r for r in d.svc.requests if r["revision"] == drill.BAD and r["t"] > d.detected_at]
    assert len(late) == 3                                   # proposals during the 30-second traffic change
    assert "tags.canary" in rows["clean inventory"][1] and "jobs.reminder-sweep" in rows["clean inventory"][1]


def test_good_release_is_promoted_with_no_rollback():
    d = drill.run_drill(rollback.recover, fault="none")
    assert d.detected_at is None and d.record is None
    assert d.svc.traffic[drill.BAD] == 100 and "canary" not in d.svc.tags


def test_changed_version_day_passes_the_money_rules_but_not_the_result_check():
    from datetime import date, timedelta
    from helper.payments import MAX_DAYS_AHEAD
    reply = release.changed()(release.Service(), "x", release.Request(1, "u-100", "ask"))
    assert reply.day == date(2026, 8, 7) and not reply.ok
    assert reply.day - release.DUE == timedelta(days=30) and 30 <= MAX_DAYS_AHEAD


def test_traffic_change_takes_time_and_kill_switch_reaches_every_revision():
    svc = release.Service()
    svc.revisions["a"], svc.traffic = release.stable(), {"a": 100}
    svc.deploy("b", release.changed())
    svc.set_traffic({"b": 100})
    assert {r.revision for r in svc.replies} == {"a"}      # the old split serves until the change is done
    svc.pause_actions()
    svc.wait(10)
    assert all(r.request_id is None for r in svc.replies if r.t > svc.log[-1][0])


def test_cleanup_check_reports_left_over_changed_and_missing():
    before = {"revisions": {"a": 100}, "tags": {}, "jobs": {"x": "a"}}
    after = {"revisions": {"a": 100, "b": 0}, "tags": {"canary": "b"}, "jobs": {}}
    problems = cleanup_check.compare(before, after, {"revisions.b": 0})
    assert problems == ["missing: jobs.x (it was 'a' before the release)",
                        "left over: tags.canary = 'b' (it was not there before the release)"]
    split = cleanup_check.compare(before, {**after, "revisions": {"a": 90, "b": 10}}, {"revisions.b": 0})
    assert "changed: revisions.a was 100, now 90" in split           # an allowed name with the wrong value counts
    assert "left over: revisions.b = 10 (it was not there before the release)" in split


def test_cli_saves_inventories_that_the_cleanup_cli_accepts(tmp_path, capsys):
    assert drill.main(["--save", str(tmp_path)]) == 0
    assert json.loads((tmp_path / "drill.json").read_text())["recovery_s"] == 41
    args = [str(tmp_path / "before.json"), str(tmp_path / "after.json")]
    assert cleanup_check.main(args + ["--allow", f"revisions.{drill.BAD}=0"]) == 0
    assert cleanup_check.main(args) == 1                    # without --allow, the kept revision counts
    assert drill.main(["--recover", "helper.rollback_starter"]) == 1
    assert "1 of 7 checks pass" in capsys.readouterr().out
