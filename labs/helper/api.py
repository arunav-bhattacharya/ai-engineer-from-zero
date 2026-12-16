# helper/api.py
"""The helper over HTTP, for the deployed demo. Fake data only.
Run from the repo root: HELPER_DEMO_KEY=letmein uv run uvicorn helper.api:app --host 127.0.0.1 --port 8080
(once first: uv add fastapi uvicorn, if w10d6 did not already add them)
"""
import os
import secrets

from fastapi import FastAPI, Header, HTTPException
from pydantic import BaseModel, Field

from helper import fakedata, guard, main, payments, trace
from rag.retrieve import CHUNKS, META                # the index that the policy path searches

DEMO_USER = os.getenv("HELPER_DEMO_USER", "u-100")   # a real app takes this from login, never from the request
DEMO_KEY = os.getenv("HELPER_DEMO_KEY", "")          # a shared passcode, so strangers cannot spend your budget;
                                                     # not a login: everyone with it acts as DEMO_USER
app = FastAPI(title="Bill-pay helper (fake data)")
_turn_of = {}                                        # request_id -> trace_id of the turn that proposed it (one process)


class Chat(BaseModel):
    message: str = Field(min_length=1, max_length=guard.MAX_CHARS)   # too long: FastAPI answers 422


class Decision(BaseModel):
    request_id: str = Field(max_length=20)
    approve: bool


def check_key(key):
    """Fail closed: no passcode set means no chat and no approval, never an open door."""
    if not DEMO_KEY:
        raise HTTPException(503, "The demo passcode is not set. The owner must set HELPER_DEMO_KEY.")
    if not secrets.compare_digest(key or "", DEMO_KEY):
        raise HTTPException(401, "Ask the owner for the demo passcode.")


@app.get("/health")
def health():                       # liveness: the process is up
    return {"ok": True}


@app.get("/ready")
def ready():                        # readiness: the fake data and the docs index are loaded
    bills = fakedata.connect().execute("SELECT COUNT(*) FROM bills").fetchone()[0]
    if not bills or not CHUNKS:
        raise HTTPException(503, "not ready")
    return {"ok": True, "bills": bills, "chunks": len(CHUNKS), "index": META["embed_model"]}


@app.post("/chat")
def chat(body: Chat, x_demo_key: str | None = Header(default=None)):
    check_key(x_demo_key)
    out = main.handle(body.message, DEMO_USER)
    approvals = [{"request_id": r["request_id"], "summary": r["summary"]} for r in out.get("requests", [])]
    _turn_of.update({a["request_id"]: out["trace_id"] for a in approvals})
    return {"answer": out["answer"], "route": out["route"], "sources": out.get("sources", []),
            "approvals": approvals, "trace_id": out["trace_id"], "ms": out["ms"]}


@app.post("/approve")
def approve(body: Decision, x_demo_key: str | None = Header(default=None)):
    """A person's tap on Approve or Deny. No model is anywhere in this code path."""
    check_key(x_demo_key)
    conn = fakedata.connect()
    try:
        status = payments.decide(conn, body.request_id, DEMO_USER, body.approve)
        done = payments.execute(conn, body.request_id) if status == "APPROVED" else {}
    except payments.Refused as e:
        raise HTTPException(409, str(e)) from None
    trace_id = _turn_of.get(body.request_id)       # so the approval line joins the trace of its turn, as in main.py
    trace.write(user_id=DEMO_USER, route="approval", request_id=body.request_id, approved=body.approve,
                **({"trace_id": trace_id} if trace_id else {}))
    return {"status": status, **done}
