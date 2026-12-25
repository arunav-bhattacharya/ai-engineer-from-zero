# longcase/ship.py
"""The last gate. A report leaves only with a pass for this exact report and this exact data. Then it is a proposal:
the customer approves it in the app. No function here moves money. A run with no accepted report goes to a person.
The Verdict and its rules are the ones of w09/graph_repair.py.
"""
from longcase.wish import all_defects
from w09.graph_repair import Verdict, sha, ship

CHECKER = "longcase-rules-v1"        # change it with each change of a rule: each old pass becomes stale


def seal(report, ev, wish):
    """Check the report now, and write down what the check read."""
    return Verdict(not all_defects(report, ev, wish), sha(report), {k: sha(v) for k, v in ev.items()}, CHECKER)


def propose(report, ev, verdict, checker=CHECKER):
    """The proposal for the customer. It raises Stale if the report, the data or the rules changed after the check."""
    ship(report, ev, verdict, checker)
    return {"digest": verdict.artifact, "status": "WAITING_FOR_CUSTOMER", "action": report["action"],
            "total_usd": report["total_usd"], "pay_date": report["pay_date"], "from_account": report["from_account"],
            "letter": report["letter"]}


def hand_over(state):
    """The note for the person who takes a case that did not finish: the reason, and the last report as a draft."""
    return {"case": state["case"], "status": "FOR_A_PERSON", "end": state["end"], "why": state["stop"],
            "open_defects": (state.get("open") or [None])[-1], "draft_not_accepted": state["report"]}
