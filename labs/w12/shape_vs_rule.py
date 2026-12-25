# w12/shape_vs_rule.py
"""A schema checks shape. Rules need code. No model call, so it is free.
Run from the repo root: uv run python w12/shape_vs_rule.py
"""
import json
from datetime import date

from pydantic import BaseModel


class Proposal(BaseModel):          # the shape a strict tool schema would enforce
    bill_id: str
    amount_usd: float
    pay_date: str


raw = '{"bill_id": "BILL-1001", "amount_usd": 20000, "pay_date": "2020-01-01"}'   # what a model might send
p = Proposal.model_validate_json(raw)
print("shape check:", "ok", p.model_dump())

problems = []                       # the business rules, in plain code
if not 1 <= p.amount_usd <= 10_000:
    problems.append("amount must be from $1 to $10,000")
if p.pay_date < date.today().isoformat():
    problems.append("pay_date is in the past")
print("rule check: ", problems or "ok")
print("schema:     ", json.dumps(Proposal.model_json_schema()["properties"]["amount_usd"]))
