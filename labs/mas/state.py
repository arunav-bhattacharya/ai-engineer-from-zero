# mas/state.py: the shared state, who may write each key, and the limits for one question.
import operator
import time
from typing import Annotated, TypedDict

MAX_HOPS = 4             # tickets the coordinator may hand out per question
MAX_VISITS = 2           # tickets per worker per question: this stops ping-pong
MAX_MODEL_CALLS = 16     # total budget per question, across every agent (help alone makes about 4)
BILLING_STEPS = 6        # step limit: model calls the billing agent may make per ticket
RECURSION_LIMIT = 40     # LangGraph's own backstop on graph steps (its default is 10,007)


class MasState(TypedDict):
    # key                                    written by             read by
    question: str                            # the runner           everyone
    history: Annotated[list, operator.add]   # coordinator (adds)   coordinator, on later turns
    task: str                                # coordinator          the worker it picked
    notes: list                              # workers (add one)    coordinator
    billing_msgs: list                       # billing, approve     billing, approve (private)
    pending: dict | None                     # billing              approve
    hops: int                                # coordinator          coordinator
    model_calls: int                         # every agent          coordinator, billing
    trace: list                              # every agent          you, and the evals
    answer: str                              # coordinator          the user


def new_turn(question):
    """Input for one user message. It resets the per-question keys. history stays on the thread.
    user_id is not in the state: it comes from config, as in lg/graph.py, so no agent can change it."""
    return {"question": question, "task": "", "notes": [], "billing_msgs": [],
            "pending": None, "hops": 0, "model_calls": 0, "trace": [], "answer": ""}


def event(agent, kind, **detail):
    """One trace line: which agent did what. The evals in w09d10 read these lines."""
    return {"t": round(time.time(), 3), "agent": agent, "kind": kind, **detail}
