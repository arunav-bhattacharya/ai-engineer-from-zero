# w09/rebuild_test.py: checks your w09/rebuild.py against this section's rules, with no model.
# Run: uv run pytest w09/rebuild_test.py -q   (it resets the fake bill-pay data first)
import asyncio
import importlib
import json
import os
import sqlite3
import subprocess
import sys
from datetime import date
from pathlib import Path

import pytest
from mcp import Client

HERE = Path(__file__).resolve().parent
subprocess.run([sys.executable, str(HERE.parent / "w08" / "billpay_db.py")], check=True, capture_output=True)
sys.path.insert(0, str(HERE))
rb = importlib.import_module(os.getenv("REBUILD", "rebuild"))   # REBUILD=rebuild_reference tests the answer
ARGS = {"bill_id": "BILL-1001", "amount_usd": 84.2, "pay_date": str(date.today())}


def payments():
    with sqlite3.connect(rb.bp.DB_PATH) as conn:
        return conn.execute("SELECT COUNT(*) FROM payments").fetchone()[0]


async def call(name, args):
    async with Client(rb.mcp) as client:   # in-process: the same calls a host makes
        tools = {t.name: t for t in (await client.list_tools()).tools}
        return tools, await client.call_tool(name, args)


def test_read_tool_is_marked_read_only():
    tools, _ = asyncio.run(call("find_bills", {"payee": "power"}))
    assert tools["find_bills"].annotations.read_only_hint


def test_bad_bill_is_a_tool_error_the_model_can_read():
    _, res = asyncio.run(call("find_bills", {"payee": "no-such-payee"}))
    assert res.is_error and "payee" in res.content[0].text


def test_request_pays_nothing():
    before = payments()
    _, res = asyncio.run(call("request_payment", ARGS))
    assert payments() == before and "request_id" in res.content[0].text


def test_gate_refuses_changes_and_strangers_then_pays_once():
    _, res = asyncio.run(call("request_payment", ARGS))
    rid = json.loads(res.content[0].text)["request_id"]
    good = rb.digest("billpay_schedule_payment", ARGS)
    with pytest.raises(Exception):
        rb.execute(rid)                                   # no approval yet
    with pytest.raises(Exception):
        rb.approve(rid, "u-999", good)                    # wrong person
    with pytest.raises(Exception):
        rb.approve(rid, rb.USER_ID, rb.digest("billpay_schedule_payment", {**ARGS, "amount_usd": 842.0}))
    rb.approve(rid, rb.USER_ID, good)
    before = payments()
    rb.execute(rid)
    with pytest.raises(Exception):
        rb.execute(rid)                                   # a double click
    assert payments() == before + 1


def test_silence_means_no(monkeypatch):
    _, res = asyncio.run(call("request_payment", {**ARGS, "amount_usd": 10.0}))
    rid = json.loads(res.content[0].text)["request_id"]
    monkeypatch.setattr(rb.time, "time", lambda: 10**12)  # jump far past the deadline
    with pytest.raises(Exception):
        rb.approve(rid, rb.USER_ID, rb.digest("billpay_schedule_payment", {**ARGS, "amount_usd": 10.0}))
