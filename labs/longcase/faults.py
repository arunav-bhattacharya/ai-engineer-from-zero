# longcase/faults.py
"""Break one thing on purpose. Each fault wraps the tool or the model of a case, and the graph does not know it."""
import json
import time

from longcase.agent import Reply
from longcase.cases import POLICY, tool_for

APPROVED = "f811b685fff6"      # sha of the two policy texts. A person changes it, together with the rules in checker.py


class Crash(BaseException):
    """The process dies. A BaseException, so that no guard of the harness can catch it."""


def slow_tool(case, model, wait=60):
    """The bill service takes the call and does not answer."""
    tool = tool_for(case)

    def slow(name, args):
        if name == "get_bill":
            time.sleep(wait)
        return tool(name, args)
    return slow, model


def empty_tool(case, model):
    """The bill service says ok and sends no data."""
    tool = tool_for(case)
    return lambda name, args: (json.dumps({"id": "BILL", "status": "ok"}), False) if name == "get_bill" else tool(name, args), model


def once(n, broken):
    """A model that does broken(reply) at call n, and is healthy at each other call."""
    def wrap(case, model):
        calls = []

        def call(*args):
            calls.append(1)
            return broken(model, args) if len(calls) == n else model(*args)
        return tool_for(case), call
    return wrap


def die(model, args):
    raise Crash


OLD_POLICY = POLICY["returned-payments"].replace("costs $25", "costs $15").replace("3 days", "1 day")
assert OLD_POLICY != POLICY["returned-payments"]


def wrong_policy(case, model):
    """The policy service sends an old text: a fee of $15, and 1 day after R01. Nothing says that it is old."""
    tables = {**case["tables"], "get_policy": {**POLICY, "returned-payments": OLD_POLICY}}
    return tool_for({**case, "tables": tables}), model


FAULTS = {"no fault": lambda case, model: (tool_for(case), model), "slow tool": slow_tool, "empty tool": empty_tool,
          "empty reply": once(2, lambda model, args: Reply("", [], 0)), "crash": once(3, die), "wrong policy": wrong_policy}
