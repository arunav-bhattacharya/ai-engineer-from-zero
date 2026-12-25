# w09/worker.py: runs the workflow and activities.
# First, in another terminal: temporal server start-dev --db-filename temporal.db   (UI at http://localhost:8233)
# Run: uv run python w09/worker.py
import asyncio
import logging
from concurrent.futures import ThreadPoolExecutor

from activities import call_llm, run_tool
from temporalio import activity, workflow
from temporalio.client import Client
from temporalio.worker import Worker
from workflow import BillPayAgent

TASK_QUEUE = "billpay-agent"


async def main():
    logging.basicConfig(format="%(asctime)s %(message)s", datefmt="%H:%M:%S")
    activity.logger.base_logger.setLevel(logging.INFO)   # only our own lines, with no extra fields
    activity.logger.activity_info_on_message = False
    workflow.logger.base_logger.setLevel(logging.INFO)   # the approval line; replay keeps it silent
    workflow.logger.workflow_info_on_message = False
    client = await Client.connect("localhost:7233")
    worker = Worker(client, task_queue=TASK_QUEUE, workflows=[BillPayAgent], activities=[call_llm, run_tool],
                    activity_executor=ThreadPoolExecutor(8))   # the activities are plain (sync) functions
    print("worker running; stop it with Ctrl+C and start it again to see a run survive")
    await worker.run()


if __name__ == "__main__":
    asyncio.run(main())
