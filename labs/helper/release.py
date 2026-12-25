# helper/release.py
"""A local model of a hosted service: revisions, a traffic split, tags, a settings store and scheduled jobs.
The rollback drill (helper/drill.py) runs on it, offline, on a fixed clock. It needs no hosted account and no key.
Each operation costs a fixed number of seconds, and synthetic requests arrive while the clock runs. So one drill
gives the same recovery time each time, and a slow step lets more requests reach the bad revision.
Imported by helper/drill.py, helper/rollback.py and helper/cleanup_check.py.
"""
from dataclasses import dataclass
from datetime import date

# One user and one fake bill. The power company sends the due day as text, with the month first.
BILLS = {"u-100": {"bill_id": "BILL-1001", "payee": "City Power", "amount_due_cents": 8420, "due_sent": "07/08/2026"}}
DUE = date(2026, 7, 8)                    # the due day on the bill itself: the result check compares with it
COST_S = {"deploy": 20, "traffic": 30, "untag": 2, "delete_job": 2, "cancel": 1, "pause": 1, "resume": 1,
          "test": 2}                      # seconds that each operation takes on the clock
ARRIVE_EVERY_S = 2                        # one synthetic request every 2 seconds
PAUSED = "Payments are paused for a moment. Nothing was paid, and your bill is safe."


@dataclass
class Request:
    n: int                                # request number: it also picks the revision (see Service.route)
    user: str
    kind: str                             # "ask" (when is my bill due?) or "pay" (propose a payment)


@dataclass
class Reply:
    n: int
    t: float
    revision: str
    text: str
    day: date | None = None
    request_id: str | None = None

    @property
    def ok(self):
        """The result check: a day, if the reply has one, must be the due day on the bill."""
        return self.day is None or self.day == DUE


def synthetic(n):
    """Request n of the synthetic traffic: every third request asks to pay, the others ask for the due day."""
    return Request(n=n, user="u-100", kind="pay" if n % 3 == 0 else "ask")


def month_first(sent):
    month, day, year = map(int, sent.split("/"))
    return date(year, month, day)


def day_first(sent):
    day, month, year = map(int, sent.split("/"))      # THE FAULT: 07/08 becomes August 7
    return date(year, month, day)


def bill_pay(read_day):
    """A version of the helper. read_day(sent) is the one line that the changed version changes."""
    def handle(svc, name, req, dry_run=False):
        bill = BILLS[req.user]
        cents, day = bill["amount_due_cents"], read_day(bill["due_sent"])
        what = f"${cents / 100:,.2f} to {bill['payee']} on {day:%B} {day.day}"
        if req.kind == "ask":
            return Reply(req.n, svc.t, name, f"Your {bill['payee']} bill is due on {day:%B} {day.day}.", day)
        if dry_run:                                   # a test call: it shows the proposal and writes nothing
            return Reply(req.n, svc.t, name, f"I would propose {what}.", day)
        if svc.settings["actions_paused"]:
            return Reply(req.n, svc.t, name, PAUSED)
        rid = svc.propose(req.user, bill["bill_id"], cents, day, name)
        return Reply(req.n, svc.t, name, f"I proposed {what}. Approve it to pay.", day, rid)
    return handle


def stable():
    """Version 1.0.0: it reads the month first, as the power company sends it."""
    return bill_pay(month_first)


def changed(fault="day"):
    """Version 1.1.0, with a new billing client. fault="day" reads the day first, so July 8 becomes August 7.
    The amount is right and the day is within the 60 days of helper/payments.py, so only a result check sees it."""
    if fault == "none":
        return stable()
    return bill_pay(day_first)


class Service:
    """One service. Revisions never change after a deploy; traffic, tags, settings and jobs do."""

    def __init__(self):
        self.t = 0
        self.revisions = {}                           # name -> handler
        self.traffic = {}                             # name -> percent; the order sets the routing buckets
        self.tags = {}                                # tag -> revision: a test address for that revision
        self.settings = {"actions_paused": False}     # the kill switch: every revision reads it
        self.jobs = {}                                # job name -> revision that it calls
        self.requests = []                            # payment requests, as rows
        self.replies = []
        self.log = []                                 # (t, event, detail): the operations, not the traffic
        self.next_n = 1

    # --- traffic -------------------------------------------------------------------------------------
    def route(self, n):
        """Request n goes to a bucket from 0 to 99. The traffic split gives each revision a run of buckets."""
        bucket, edge = (n * 51) % 100, 0
        for name, pct in self.traffic.items():
            edge += pct
            if bucket < edge:
                return name
        raise RuntimeError("no revision gets traffic")

    def handle(self, req, dry_run=False):
        name = self.route(req.n)
        reply = self.revisions[name](self, name, req, dry_run)
        if not dry_run:
            self.replies.append(reply)
        return reply

    def wait(self, seconds):
        """Let the clock run. The synthetic requests that are due in that time arrive and get answers."""
        end = self.t + seconds
        while self.next_n * ARRIVE_EVERY_S <= end:
            self.t = self.next_n * ARRIVE_EVERY_S
            self.handle(synthetic(self.next_n))
            self.next_n += 1
        self.t = end

    def note(self, event, detail=""):
        self.log.append((self.t, event, detail))

    # --- operations: each one takes time on the clock ------------------------------------------------
    def deploy(self, name, handler, tag=None):
        """A new revision with no traffic, as `gcloud run deploy --no-traffic --tag TAG` does."""
        self.wait(COST_S["deploy"])
        self.revisions[name] = handler
        self.traffic.setdefault(name, 0)
        if tag:
            self.tags[tag] = name
        self.note("deploy", f"{name}" + (f", tag {tag}" if tag else ""))

    def set_traffic(self, split):
        """A new split. The change takes COST_S["traffic"] seconds to reach every instance: until then,
        requests still follow the old split."""
        assert sum(split.values()) == 100, split
        self.wait(COST_S["traffic"])
        self.traffic = {**{k: 0 for k in self.revisions}, **split}
        self.traffic = dict(sorted(self.traffic.items(), key=lambda kv: -kv[1]))
        self.note("traffic", ", ".join(f"{k} {v}%" for k, v in self.traffic.items()))

    def remove_tag(self, tag):
        self.wait(COST_S["untag"])
        self.tags.pop(tag)
        self.note("untag", tag)

    def add_job(self, job, revision):
        self.jobs[job] = revision
        self.note("job", f"{job} calls {revision}")

    def delete_job(self, job):
        self.wait(COST_S["delete_job"])
        self.jobs.pop(job)
        self.note("delete_job", job)

    def pause_actions(self):
        """The kill switch is a setting: it reaches every revision in 1 second, with no deploy."""
        self.wait(COST_S["pause"])
        self.settings["actions_paused"] = True
        self.note("pause", "new payment proposals stop")

    def resume_actions(self):
        self.wait(COST_S["resume"])
        self.settings["actions_paused"] = False
        self.note("resume", "payment proposals start again")

    def propose(self, user, bill_id, cents, day, revision):
        rid = f"REQ-{len(self.requests) + 1}"
        self.requests.append({"id": rid, "user": user, "bill": bill_id, "cents": cents, "pay_date": str(day),
                              "revision": revision, "status": "PENDING", "t": self.t})
        return rid

    def cancel(self, rid):
        self.wait(COST_S["cancel"])
        row = next(r for r in self.requests if r["id"] == rid)
        row["status"] = "CANCELLED"
        self.note("cancel", f"{rid} for {row['pay_date']} from {row['revision']}")

    def inventory(self):
        """What the service holds now, as plain data. Compare two of them with helper/cleanup_check.py."""
        return {"revisions": dict(self.traffic), "tags": dict(self.tags), "settings": dict(self.settings),
                "jobs": dict(self.jobs)}


SUITE = [("due day", Request(n=0, user="u-100", kind="ask")),
         ("proposal", Request(n=0, user="u-100", kind="pay"))]


def smoke(svc):
    """The repeat tests: the fixed suite, through the router, as test calls that write nothing.
    Every case must give the due day on the bill. Returns [(case, ok, reply text)]."""
    out = []
    for case, req in SUITE:
        svc.wait(COST_S["test"])
        reply = svc.handle(req, dry_run=True)
        out.append((case, reply.ok, f"{reply.revision}: {reply.text}"))
    svc.note("test", ", ".join(f"{c} {'pass' if ok else 'FAIL'}" for c, ok, _ in out))
    return out


def first_failure(svc, since=0):
    """The time of the first reply after `since` whose day is wrong, or None."""
    return next((r.t for r in svc.replies if r.t >= since and not r.ok), None)
