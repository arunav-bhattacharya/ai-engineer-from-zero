# w09/review_sender.py: a false GitHub on your computer. It makes a small repository, and sends a signed event.
#   uv run python w09/review_sender.py                 # one delivery
#   uv run python w09/review_sender.py --twice         # the same delivery, two times
#   uv run python w09/review_sender.py --forged        # an event that somebody else signed
import json
import os
import sys
import uuid
from pathlib import Path

import httpx

from review_cases import CASES
from review_eval import commit, git
from review_hook import REPOS, signature

URL = "http://127.0.0.1:8020/hooks/github"
NAMES = ("skips-first", "sql-text", "docstring")       # two faults and one good change


def make_repo(repo):
    """Two commits: the base, and a pull request that changes three files."""
    if (Path(repo) / ".git").exists():
        return git(repo, "rev-parse", "HEAD~1"), git(repo, "rev-parse", "HEAD")
    Path(repo).mkdir(parents=True, exist_ok=True)
    git(repo, "init", "-q", "-b", "main")
    cases = [c for c in CASES if c[0] in NAMES]
    for version, message in ((1, "base"), (2, "change three files")):
        for case in cases:
            (Path(repo) / f"{case[0].replace('-', '_')}.py").write_text(case[version])
        git(repo, "add", ".")
        git(repo, "commit", "-q", "-m", message)
    return git(repo, "rev-parse", "HEAD~1"), git(repo, "rev-parse", "HEAD")


def event(base, head, action="opened"):
    """The fields of a pull_request event that the hook reads. A real event has many more."""
    return {"action": action, "number": 7, "repository": {"full_name": "acme/billpay"},
            "pull_request": {"base": {"sha": base}, "head": {"sha": head}}}


def deliver(body, secret, delivery):
    headers = {"Content-Type": "application/json", "X-GitHub-Event": "pull_request", "X-GitHub-Delivery": delivery,
               "X-Hub-Signature-256": signature(secret, body)}
    return httpx.post(URL, content=body, headers=headers, timeout=10)   # GitHub waits 10 seconds too


if __name__ == "__main__":
    secret = "wrong-words" if "--forged" in sys.argv else os.environ["WEBHOOK_SECRET"]
    body = json.dumps(event(*make_repo(REPOS["acme/billpay"]))).encode()
    delivery = str(uuid.uuid4())                       # a redelivery has the same ID
    for _ in range(2 if "--twice" in sys.argv else 1):
        reply = deliver(body, secret, delivery)
        print(reply.status_code, reply.json())
