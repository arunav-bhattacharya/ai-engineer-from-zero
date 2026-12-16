# w09/review_worker.py: runs the review workflow and its activities.
# First, in another terminal: temporal server start-dev   (UI at http://localhost:8233)
#   uv run --with temporalio python w09/review_worker.py
import asyncio
import logging
from concurrent.futures import ThreadPoolExecutor

from temporalio.client import Client
from temporalio.worker import Worker

from review_activities import read_change, review_hunk, save_review
from review_flow import ReviewPullRequest


async def main():
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(message)s", datefmt="%H:%M:%S")
    logging.getLogger("httpx").setLevel(logging.WARNING)
    client = await Client.connect("localhost:7233")
    # Two activities at one time: the local model answers one request after the other.
    worker = Worker(client, task_queue="review", workflows=[ReviewPullRequest], max_concurrent_activities=2,
                    activities=[read_change, review_hunk, save_review], activity_executor=ThreadPoolExecutor(2))
    print("worker running; stop it with Ctrl+C")
    await worker.run()


if __name__ == "__main__":
    asyncio.run(main())
