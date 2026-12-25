# helper/rollback.py
"""Reference recovery for the rollback drill: every step of helper/RUNBOOK.md, in order.
Check it with: uv run python -m helper.drill
"""
from helper import release


def recover(svc, good, bad, detected_at):
    """Recover the service from the bad revision. Returns the recovery record (a dict)."""
    svc.pause_actions()                                          # 1. stop new actions: no more harm from now
    svc.set_traffic({good: 100})                                 # 2. restore the previous version
    for tag in [t for t, rev in svc.tags.items() if rev == bad]:     # 3. clean up what the release added
        svc.remove_tag(tag)
    for job in [j for j, rev in svc.jobs.items() if rev == bad]:
        svc.delete_job(job)
    cancelled = [r["id"] for r in svc.requests if r["revision"] == bad and r["status"] == "PENDING"]
    for rid in cancelled:                                        # 4. repair the data that the bad revision wrote
        svc.cancel(rid)
    tests = release.smoke(svc)                                   # 5. repeat the tests on the restored version
    record = {"detected_at": detected_at, "cancelled": cancelled, "tests": tests}
    if not all(ok for _, ok, _ in tests):
        record.update(recovered_at=None, recovery_s=None)        # still broken: actions stay paused
        return record
    svc.resume_actions()                                         # 6. resume only after the tests pass
    record.update(recovered_at=svc.t, recovery_s=svc.t - detected_at)    # 7. record the recovery time
    return record
