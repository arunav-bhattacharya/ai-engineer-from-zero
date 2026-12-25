# helper/rollback_starter.py
"""Your task: the recovery from a bad release. Copy this file to helper/rollback.py and finish recover().
Check it with: uv run python -m helper.drill --recover helper.rollback

recover() starts at the moment the drill sees the first wrong result. Synthetic requests keep coming while the
clock runs, so the order of the steps matters. Follow helper/RUNBOOK.md:
  1. Stop new actions first: svc.pause_actions(). It takes effect now, on every revision.
  2. Restore the previous version: svc.set_traffic({good: 100}). This takes 30 seconds on the clock.
  3. Clean up what the release added: the tags and the jobs that point at the bad revision.
     Keep the bad revision itself with 0% traffic, so that you can debug it later.
  4. Cancel the payment requests that the bad revision proposed and that are still PENDING.
  5. Repeat the tests: release.smoke(svc). If a case fails, stop here and leave actions paused.
  6. Resume actions only after the tests pass: svc.resume_actions().
  7. Return the record: {"detected_at": ..., "recovered_at": svc.t, "recovery_s": ..., "cancelled": [...],
     "tests": [...]}.
"""
from helper import release  # noqa: F401  (you need release.smoke in step 5)


def recover(svc, good, bad, detected_at):
    """Recover the service from the bad revision. Returns the recovery record (a dict)."""
    # TODO: this only moves the traffic back. Do every step of the runbook, in order.
    svc.set_traffic({good: 100})
    # Step 7 is yours too: this version returns no record.
