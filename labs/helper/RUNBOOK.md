# Runbook: a release gives a wrong result

Use this runbook when a new version of the bill-pay helper gives a wrong result: a wrong amount, a wrong
answer, or an action that it must not do. The goal is to stop the harm first, then go back to the last good
version, then prove that the service is clean.

Practise it with the offline drill before you need it. The drill needs no hosted account and no key:

```bash
uv run python -m helper.drill --save /tmp/drill
```

## Before every release

1. Write down the name of the revision that serves 100% now. That is your way back.
2. Save the inventory of the service:
   - Drill: `before.json` (`helper/drill.py` saves it before the release).
   - Cloud Run: `gcloud run services describe bill-pay-helper --region "$REGION" --format export > before.yaml`
3. Deploy the new version with no traffic and a tag, test it at its tag address, then give it a small share:
   - `gcloud run deploy bill-pay-helper --image "$IMAGE" --region "$REGION" --no-traffic --tag canary`
   - `gcloud run services update-traffic bill-pay-helper --region "$REGION" --to-revisions GOOD_REVISION=75,NEW_REVISION=25`

## When a wrong result appears

Do the steps in this order. Each step names the drill call and the Cloud Run command.

1. **Stop new actions.** Turn on the kill switch, so that no version proposes a payment.
   Drill: `svc.pause_actions()`. Keep the switch in a settings store that every revision reads. On Cloud Run,
   a change to the configuration makes a new revision, so an environment variable is too slow for this.
2. Restore the previous version. Send all traffic to the last good revision.
   Drill: `svc.set_traffic({good: 100})`.
   Cloud Run: `gcloud run services update-traffic bill-pay-helper --region "$REGION" --to-revisions GOOD_REVISION=100`
3. Clean up what the release added. Remove the tags and the scheduled jobs that point at the bad revision.
   Keep the bad revision itself with 0% traffic, so that you can debug it.
   Drill: `svc.remove_tag("canary")`, `svc.delete_job("reminder-sweep")`.
   Cloud Run: `gcloud run services update-traffic bill-pay-helper --region "$REGION" --remove-tags canary`
4. Repair the data. Cancel each payment request that the bad revision proposed and that is still pending.
   Do not touch the requests from the good revision.
5. Repeat the tests on the restored version: `release.smoke(svc)` in the drill, `helper/smoke.py URL` on Cloud
   Run. If a test fails, stop here. Actions stay paused.
6. Resume actions only after the tests pass. Turn off the kill switch.
7. Compare the inventories and record the recovery time.
   - `uv run python -m helper.cleanup_check before.json after.json --allow revisions.helper-00002=0`
   - The recovery time runs from the alert to the moment that actions resume. The limit is 300 seconds.

## After the recovery

- After step 2, the traffic stays pinned to the good revision. Later deploys follow that split until you send
  traffic to the latest revision again (`--to-latest`). So the next release needs that step on purpose.
- Write one line in the drill log below, and one line in the release notes for a real incident.

## Drill log

| Drill | Fault | Found after the release | Recovery | Requests cancelled | Checks |
|---|---|---|---|---|---|
| 1 | due day read day first | 10 s | 41 s | 1 | 7 of 7 |
