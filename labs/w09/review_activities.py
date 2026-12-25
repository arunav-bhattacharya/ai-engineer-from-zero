# w09/review_activities.py: the steps of a review that touch the world: git, the model and the result file.
import json
from pathlib import Path

from temporalio import activity
from temporalio.exceptions import ApplicationError

from review_hook import REPOS
from review_hunks import Hunk, git_diff, read_hunks
from review_model import review

OUT = Path(__file__).parent / "reviews"


@activity.defn
def read_change(request: dict) -> list[dict]:
    activity.logger.info("read_change: git diff for pull request %s", request["number"])
    try:
        return [vars(h) for h in read_hunks(git_diff(REPOS[request["repo"]], request["base"], request["head"]))]
    except (ValueError, RuntimeError) as e:            # a wrong commit stays wrong, so a retry cannot help
        raise ApplicationError(str(e), non_retryable=True) from e


@activity.defn
def review_hunk(hunk: dict) -> list[dict]:
    activity.logger.info("review_hunk: %s (attempt %d)", hunk["file"], activity.info().attempt)
    findings, _ = review(Hunk(**hunk))
    return [{"file": hunk["file"], **f} for f in findings]


@activity.defn
def save_review(review_id: str, findings: list[dict]) -> str:
    """One file for each review ID. A second run writes the same file, and not a second comment."""
    OUT.mkdir(exist_ok=True)
    path = OUT / f"{review_id}.json"
    path.write_text(json.dumps({"review": review_id, "findings": findings}, indent=1))
    return str(path)
