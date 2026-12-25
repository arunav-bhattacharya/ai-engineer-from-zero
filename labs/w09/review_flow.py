# w09/review_flow.py: the review as a Temporal workflow. It only decides; the activities do the work.
import asyncio
from datetime import timedelta

from temporalio import workflow
from temporalio.common import RetryPolicy

with workflow.unsafe.imports_passed_through():
    from review_activities import read_change, review_hunk, save_review

MAX_HUNKS = 30          # a very large change goes to a person


@workflow.defn
class ReviewPullRequest:
    @workflow.run
    async def run(self, request: dict) -> str:
        hunks = await workflow.execute_activity(read_change, request, start_to_close_timeout=timedelta(seconds=40))
        if len(hunks) > MAX_HUNKS:
            return f"not reviewed: {len(hunks)} hunks, the limit is {MAX_HUNKS}"
        # After a crash, Temporal waits for the time limit of a step, and then it runs that step again.
        found = await asyncio.gather(*(workflow.execute_activity(
            review_hunk, hunk, start_to_close_timeout=timedelta(minutes=2), retry_policy=RetryPolicy(maximum_attempts=3))
            for hunk in hunks))
        return await workflow.execute_activity(save_review, args=[request["id"], [f for group in found for f in group]],
                                               start_to_close_timeout=timedelta(seconds=10))
