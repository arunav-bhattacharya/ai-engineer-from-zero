# w06/self_query.py
"""Self-query: the model turns a request into a search query plus metadata filters.
Code checks the filters, applies them BEFORE ranking, then ranks what is left by meaning.
Run: uv run python w06/self_query.py "bills from last March over $200"
"""
import re
import sys
from datetime import date

import numpy as np
from pydantic import BaseModel, ConfigDict, ValidationError

from llm import chat, embed

TODAY = date(2026, 12, 11)   # fixed so the demo repeats; real code uses date.today()
PAYEES = ["City Power", "Metro Water", "Northside Gas", "FastNet Mobile"]
BILLS = [  # FAKE bill statements: text to search, plus metadata to filter on
    {"id": "bill-01", "payee": "City Power", "date": "2026-03-04", "amount": 212.40, "text": "Electricity bill, heating season."},
    {"id": "bill-02", "payee": "Metro Water", "date": "2026-03-18", "amount": 64.10, "text": "Water and sewer bill."},
    {"id": "bill-03", "payee": "FastNet Mobile", "date": "2026-03-22", "amount": 240.00, "text": "Phone bill with a new handset."},
    {"id": "bill-04", "payee": "City Power", "date": "2025-03-05", "amount": 230.75, "text": "Electricity bill, heating season."},
    {"id": "bill-05", "payee": "Northside Gas", "date": "2026-04-02", "amount": 205.30, "text": "Gas bill, cold April."},
    {"id": "bill-06", "payee": "Northside Gas", "date": "2026-02-27", "amount": 198.00, "text": "Gas bill, late winter."},
]
PROMPT = """Today is {today}. Turn the request into one JSON object with exactly these keys:
"query": the words to search for, without dates, amounts or payee names
"date_from", "date_to": dates as YYYY-MM-DD, or null
"min_amount", "max_amount": US dollars as numbers, or null
"payee": one of {payees}, or null
Reply with the JSON only.

Request: {request}"""


class Plan(BaseModel):
    model_config = ConfigDict(extra="forbid")   # an unknown key is an error, never a new filter
    query: str
    date_from: date | None = None
    date_to: date | None = None
    min_amount: float | None = None
    max_amount: float | None = None
    payee: str | None = None


def plan_for(request):
    """Ask the model for a plan. A broken plan means no filters, so search still runs."""
    reply = chat([{"role": "user", "content": PROMPT.format(today=TODAY, payees=PAYEES, request=request)}], temperature=0)
    try:
        plan = Plan.model_validate_json(re.search(r"\{.*\}", reply, re.S).group(0))
    except (AttributeError, ValidationError) as err:
        return Plan(query=request), f"fallback, no filters ({type(err).__name__})"
    if plan.payee not in PAYEES:
        plan.payee = None                          # check the values too, not only the shape
    return plan, "ok"


def keep(plan, bill):
    """The filter. Same job as keep() in hybrid(), or a WHERE clause in pgvector."""
    d = date.fromisoformat(bill["date"])
    return ((plan.date_from is None or d >= plan.date_from) and (plan.date_to is None or d <= plan.date_to)
            and (plan.min_amount is None or bill["amount"] >= plan.min_amount)
            and (plan.max_amount is None or bill["amount"] <= plan.max_amount)
            and (plan.payee is None or bill["payee"] == plan.payee))


def rank(query, rows, k=3):
    """Rank rows by meaning with the local embedding model (nomic needs its task prefixes)."""
    if not rows:
        return []
    docs = np.array(embed([f"search_document: {b['payee']}. {b['text']}" for b in rows], provider="ollama"))
    q = np.array(embed([f"search_query: {query}"], provider="ollama")[0])
    sims = docs @ q / (np.linalg.norm(docs, axis=1) * np.linalg.norm(q))
    return [rows[i] for i in np.argsort(-sims)[:k]]


if __name__ == "__main__":
    request = " ".join(sys.argv[1:]) or "bills from last March over $200"
    plan, note = plan_for(request)
    print("plan:", plan.model_dump_json(exclude_none=True), f"({note})")
    print("vector only: ", [b["id"] for b in rank(request, BILLS)])
    print("filter first:", [b["id"] for b in rank(plan.query, [b for b in BILLS if keep(plan, b)])])
