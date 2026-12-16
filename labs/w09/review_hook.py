# w09/review_hook.py: receive a webhook. Check the signature, start one review, and reply at once. No model here.
#   export WEBHOOK_SECRET=any-words-you-choose            # the sender needs the same value
#   uv run --with temporalio uvicorn --app-dir w09 review_hook:app --port 8020
import hashlib
import hmac
import json
import os
import re
from datetime import timedelta
from pathlib import Path

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

# Your list: the repositories that you review, and the folder of each one. The event cannot choose a folder.
REPOS = {"acme/billpay": Path(__file__).parent / "review_repo"}
ACTIONS = {"opened", "synchronize", "reopened"}       # a new pull request, or new commits in it
MAX_BYTES = 1_000_000
SHA = re.compile(r"[0-9a-f]{40}")
app = FastAPI()


def signature(secret, body):
    return "sha256=" + hmac.new(secret.encode(), body, hashlib.sha256).hexdigest()


def signed_by_us(secret, body, header):
    """compare_digest takes the same time for each wrong value, so the time tells a caller nothing."""
    return bool(header) and hmac.compare_digest(signature(secret, body).encode(), header.encode())


def review_request(event):
    """Read only the fields that we need, and check each one."""
    pull = event["pull_request"]
    request = {"repo": event["repository"]["full_name"], "number": int(event["number"]),
               "base": pull["base"]["sha"], "head": pull["head"]["sha"]}
    if request["repo"] not in REPOS or not all(SHA.fullmatch(request[k]) for k in ("base", "head")):
        raise ValueError("repository or commit is not known")
    return request


def review_id(request):
    """The same commit of the same pull request has the same ID, in each delivery."""
    return f"review-{request['repo'].replace('/', '-')}-{request['number']}-{request['head'][:12]}"


async def start_review(request):
    """Start the workflow. Returns False if this commit has a review already."""
    from temporalio.client import Client
    from temporalio.common import WorkflowIDReusePolicy
    from temporalio.exceptions import WorkflowAlreadyStartedError
    if not hasattr(app.state, "client"):
        app.state.client = await Client.connect("localhost:7233")
    try:   # Temporal accepts an ID one time. A review that failed can start again.
        await app.state.client.start_workflow("ReviewPullRequest", {**request, "id": review_id(request)},
                                              id=review_id(request), task_queue="review",
                                              id_reuse_policy=WorkflowIDReusePolicy.ALLOW_DUPLICATE_FAILED_ONLY,
                                              rpc_timeout=timedelta(seconds=5))   # the sender waits 10 seconds
        return True
    except WorkflowAlreadyStartedError:
        return False


app.state.start = start_review     # a test puts its own function here


@app.post("/hooks/github")
async def hook(request: Request):
    secret = os.environ["WEBHOOK_SECRET"]                       # no default value: no secret, no hook
    if int(request.headers.get("content-length", 0)) > MAX_BYTES:
        return JSONResponse({"error": "too large"}, 413)
    body = await request.body()                                 # the bytes as they came, before any JSON
    if not signed_by_us(secret, body, request.headers.get("x-hub-signature-256")):
        return JSONResponse({"error": "bad signature"}, 403)
    event = json.loads(body)
    if request.headers.get("x-github-event") != "pull_request" or event.get("action") not in ACTIONS:
        return {"status": "ignored"}
    try:
        wanted = review_request(event)
    except (KeyError, TypeError, ValueError) as e:
        return JSONResponse({"error": f"cannot use this event: {e}"}, 422)
    try:
        started = await app.state.start(wanted)                 # only a start, so the reply is fast
    except Exception as e:                                      # never say 2xx for an event that we lost
        print(f"could not start {review_id(wanted)}: {type(e).__name__}")
        return JSONResponse({"error": "cannot start a review now"}, 503)
    return JSONResponse({"status": "started" if started else "already known", "review": review_id(wanted)}, 202 if started else 200)
