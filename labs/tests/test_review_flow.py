# tests/test_review_flow.py
"""The review workflow of w09 with false activities, on a Temporal dev server. It needs the temporal command and temporalio:
uv run --with temporalio pytest tests/test_review_flow.py -q"""
import asyncio
import pathlib
import shutil
import sys

import pytest

pytest.importorskip("temporalio")
if not shutil.which("temporal"):
    pytest.skip("the temporal command is not installed", allow_module_level=True)

from temporalio import activity  # noqa: E402
from temporalio.testing import WorkflowEnvironment  # noqa: E402
from temporalio.worker import Worker  # noqa: E402

sys.path.insert(0, str(pathlib.Path(__file__).parents[1] / "w09"))   # the labs of w09 import each other by name
import review_hook  # noqa: E402
from review_flow import MAX_HUNKS, ReviewPullRequest  # noqa: E402

REQUEST = {"repo": "acme/billpay", "number": 7, "base": "a" * 40, "head": "b" * 40}


def run_with(hunks, test, fail_first=False):
    """Runs `test` with a worker whose activities are false. `calls` counts each activity."""
    calls = {"read": 0, "review": 0, "save": 0}

    @activity.defn(name="read_change")
    async def read(request: dict) -> list[dict]:
        calls["read"] += 1
        return [{"file": f"f{n}.py"} for n in range(hunks)]

    @activity.defn(name="review_hunk")
    async def look(hunk: dict) -> list[dict]:
        calls["review"] += 1
        if fail_first and calls["review"] == 1:
            raise RuntimeError("the model is not ready")
        return [{"file": hunk["file"], "line": 1, "problem": "p"}]

    @activity.defn(name="save_review")
    async def save(review_id: str, findings: list[dict]) -> str:
        calls["save"] += 1
        return f"{review_id}: {len(findings)}"

    async def main():
        async with await WorkflowEnvironment.start_local(dev_server_existing_path=shutil.which("temporal")) as env:
            review_hook.app.state.client = env.client
            async with Worker(env.client, task_queue="review", workflows=[ReviewPullRequest], activities=[read, look, save]):
                await test(env.client)
    try:
        asyncio.run(main())
    finally:
        del review_hook.app.state.client
    return calls


async def result(client):
    return await client.get_workflow_handle(review_hook.review_id(REQUEST)).result()


def test_one_commit_gets_one_review():
    async def test(client):
        assert await review_hook.start_review(REQUEST) is True
        assert await review_hook.start_review(REQUEST) is False          # the first one runs or is complete
        assert (await result(client)).endswith(": 3")
        assert await review_hook.start_review(REQUEST) is False
    assert run_with(3, test) == {"read": 1, "review": 3, "save": 1}


def test_only_the_failed_step_runs_again():
    async def test(client):
        await review_hook.start_review(REQUEST)
        await result(client)
    assert run_with(3, test, fail_first=True) == {"read": 1, "review": 4, "save": 1}


def test_a_very_large_change_goes_to_a_person():
    async def test(client):
        await review_hook.start_review(REQUEST)
        assert (await result(client)).startswith("not reviewed")
    assert run_with(MAX_HUNKS + 1, test) == {"read": 1, "review": 0, "save": 0}
