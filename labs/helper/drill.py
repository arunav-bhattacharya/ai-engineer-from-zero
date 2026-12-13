# helper/drill.py
"""The rollback drill, offline. It releases a changed version to a share of the synthetic traffic, waits for the
first wrong result, runs your recover(), then checks the result against helper/RUNBOOK.md.
Run from the repo root:
  uv run python -m helper.drill --recover helper.rollback_starter     (the starter: 1 of 7 checks pass)
  uv run python -m helper.drill                                       (your helper/rollback.py: 7 of 7)
  uv run python -m helper.drill --fault none                          (a good release: no rollback)
  uv run python -m helper.drill --save DIR    (also writes DIR/before.json, DIR/after.json and DIR/drill.json)
No hosted account, no key and no network: the service, the clock and the traffic are all local.
"""
import argparse
import importlib
import json
import sys
from dataclasses import dataclass
from pathlib import Path

from helper import release
from helper.cleanup_check import compare

GOOD, BAD = "helper-00001", "helper-00002"     # revision names in the same form as Cloud Run uses
CANARY_PCT = 25                                # the share of traffic that the changed version gets
WATCH_S = 120                                  # how long the drill watches the canary for a wrong result
ALERT_EVERY_S = 10                             # the result check looks at the new replies every 10 seconds
SETTLE_S = 20                                  # traffic that runs after the recovery, before the inventory
RTO_S = 300                                    # the recovery time limit in the runbook
ALLOWED = {f"revisions.{BAD}": 0}              # keep the bad revision for debugging, with no traffic


@dataclass
class Drill:
    svc: release.Service
    before: dict
    after: dict
    released_at: float
    detected_at: float | None
    record: object


def run_drill(recover, fault="cents", canary=CANARY_PCT):
    svc = release.Service()
    svc.revisions[GOOD], svc.traffic = release.stable(), {GOOD: 100}
    svc.note("start", f"{GOOD} gets 100%")
    before = svc.inventory()                                     # save it before the release, every time
    svc.deploy(BAD, release.changed(fault), tag="canary")
    svc.add_job("reminder-sweep", BAD)
    svc.set_traffic({GOOD: 100 - canary, BAD: canary})
    released = svc.t
    wrong = None
    while wrong is None and svc.t < released + WATCH_S:
        svc.wait(ALERT_EVERY_S)
        wrong = release.first_failure(svc)
    if wrong is None:                                         # a good release: promote it
        svc.set_traffic({BAD: 100})
        svc.remove_tag("canary")
        return Drill(svc, before, svc.inventory(), released, None, None)
    detected = svc.t                                             # the alert: the first check after the wrong reply
    bad = next(r for r in svc.replies if r.t == wrong and not r.ok)
    svc.note("alert", f"request {bad.n} on {bad.revision} at {wrong - released:+g} s: {bad.text}")
    record = recover(svc, GOOD, BAD, detected)
    svc.wait(SETTLE_S)
    return Drill(svc, before, svc.inventory(), released, detected, record)


def first(svc, event, after=-1.0):
    return next((t for t, e, _ in svc.log if e == event and t > after), None)


def checks(d):
    """The seven checks of the runbook: (name, must, ok, saw)."""
    svc, t0 = d.svc, d.detected_at
    paused, restored = first(svc, "pause", t0 - 1), first(svc, "traffic", t0)
    late = [r for r in svc.requests if r["revision"] == BAD and r["t"] > t0]
    pending = [r["id"] for r in svc.requests if r["revision"] == BAD and r["status"] == "PENDING"]
    tested = [(t, x) for t, e, x in svc.log if e == "test" and restored is not None and t > restored]
    green = next((t for t, x in tested if "FAIL" not in x), None)
    resumed = first(svc, "resume", t0)
    diff = compare(d.before, d.after, ALLOWED)
    rec = d.record if isinstance(d.record, dict) else {}
    want_s = resumed - t0 if resumed is not None else None
    out = [
        ("stop new actions", "kill switch on within 2 s; no new proposal from the bad revision",
         paused is not None and paused - t0 <= 2 and not late,
         (f"kill switch {'at +%g s' % (paused - t0) if paused is not None else 'never used'}; "
          f"{len(late)} new proposal(s) from {BAD}")),
        ("restore the previous version", f"{GOOD} gets 100%",
         svc.traffic.get(GOOD) == 100, ", ".join(f"{k} {v}%" for k, v in svc.traffic.items())),
        ("repair the data", f"no PENDING request from {BAD}",
         not pending, "none pending" if not pending else "still pending: " + ", ".join(pending)),
        ("repeat the tests", "the suite runs after the restore, and it passes",
         green is not None, tested[-1][1] if tested else "no test run after the restore"),
        ("resume after the tests", "actions resume only after the tests pass",
         resumed is not None and green is not None and resumed >= green and not svc.settings["actions_paused"],
         "no resume step" if resumed is None else f"resumed at +{resumed - t0:g} s"),
        ("clean inventory", "same as before the release, except the bad revision at 0%",
         not diff, "matches" if not diff else "; ".join(diff)),
        ("record the recovery time", f"recovery_s in the record, at most {RTO_S} s",
         want_s is not None and rec.get("recovery_s") == want_s and want_s <= RTO_S,
         f"recovery_s = {rec.get('recovery_s')}" if rec else f"no record (got {d.record!r})"),
    ]
    return out


def summary(d):
    svc = d.svc
    wrong = [r for r in svc.replies if not r.ok]
    bad_rows = [r for r in svc.requests if r["revision"] == BAD]
    return {"requests": len(svc.replies), "wrong_replies": len(wrong), "bad_proposals": len(bad_rows),
            "detected_after_release_s": None if d.detected_at is None else d.detected_at - d.released_at}


def main(argv=None):
    ap = argparse.ArgumentParser(description="The rollback drill, offline.")
    ap.add_argument("--recover", default="helper.rollback", help="module with recover() (default helper.rollback)")
    ap.add_argument("--fault", default="cents", choices=["cents", "none"])
    ap.add_argument("--save", help="a folder for before.json, after.json and drill.json")
    a = ap.parse_args(argv)
    d = run_drill(importlib.import_module(a.recover).recover, a.fault)
    t0 = d.released_at
    print(f"drill: {a.recover}, fault {a.fault}, canary {CANARY_PCT}%")
    for t, e, x in d.svc.log:
        print(f"  {t - t0:+5g} s  {e:<10} {x}")
    s = summary(d)
    print(f"traffic: {s['requests']} requests, {s['wrong_replies']} wrong replies, "
          f"{s['bad_proposals']} proposal(s) from {BAD}")
    result = {"fault": a.fault, **s}
    if d.detected_at is None:
        print(f"no wrong result in {WATCH_S} s: {BAD} promoted to 100%")
        code = 0
    else:
        rows = checks(d)
        for name, must, ok, saw in rows:
            print(f"{'PASS' if ok else 'FAIL'}  {name:<28} must: {must}\n      {'':<28} saw:  {saw}")
        passed = sum(ok for *_, ok, _ in rows)
        rec = d.record if isinstance(d.record, dict) else {}
        print(f"{a.recover}: {passed} of {len(rows)} checks pass")
        print(f"runbook log line: fault {a.fault}, found {s['detected_after_release_s']:g} s after the release, "
              f"recovery {rec.get('recovery_s')} s, {len(rec.get('cancelled', []))} request(s) cancelled")
        result.update(recovery_s=rec.get("recovery_s"), cancelled=rec.get("cancelled"), checks_passed=passed)
        code = 0 if passed == len(rows) else 1
    if a.save:
        out = Path(a.save)
        out.mkdir(parents=True, exist_ok=True)
        for name, data in (("before", d.before), ("after", d.after), ("drill", result)):
            (out / f"{name}.json").write_text(json.dumps(data, indent=1) + "\n")
        print(f"saved: {out}/before.json, after.json, drill.json")
    return code


if __name__ == "__main__":
    sys.exit(main())
