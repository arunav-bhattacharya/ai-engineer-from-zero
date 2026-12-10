# w09/billpay_crew.py: the bill-pay helper from w08/ as a CrewAI crew with two agents.
# The crew only PROPOSES a payment. Your code checks it, asks a person, then calls the w08/ tool.
# CrewAI lives in envs/crewai (it needs openai<3 and mcp<2). Run it as a module from the repo root:
#   uv run --project envs/crewai python -m w09.billpay_crew   (check the current CrewAI docs; the API moves fast)
import os
import sqlite3
import sys

os.environ.setdefault("CREWAI_DISABLE_TELEMETRY", "true")   # CrewAI sends anonymous usage data unless told not to
os.environ.setdefault("CREWAI_TRACING_ENABLED", "false")    # and offers hosted traces; keep both off for practice

from crewai import LLM, Agent, Crew, Process, Task
from crewai.tools import tool
from pydantic import BaseModel

from w08.billpay_tools import DB_PATH, run_tool   # the w08/ tools; run w08/billpay_db.py first

USER_ID = "u-100"     # comes from login, never from the model
MAX_STEPS = 4         # step cap per agent: model calls before it must answer (CrewAI's default is 25)
MODEL_NAME = "ollama/qwen3.5:4b"   # or "openai/gpt-6-luna", or "anthropic/claude-haiku-5-5"


def model():   # one LLM object per agent: a shared one gets its calls counted once per agent
    no_think = {"reasoning_effort": "none"} if MODEL_NAME.startswith("ollama/") else {}   # as llm.py does
    return LLM(model=MODEL_NAME, max_tokens=1024, **no_think)


class Proposal(BaseModel):
    bill_id: str
    amount_usd: float
    pay_date: str
    reason: str


@tool("billpay_find_bills")
def find_bills(payee: str) -> str:
    """Search the user's bills by payee name, for example 'power'. Use '' for all. Read only."""
    return run_tool("billpay_find_bills", {"payee": payee}, USER_ID)[0]


@tool("billpay_get_payment_status")
def payment_status(payment_id: str) -> str:
    """Get one payment's status by its ID, for example PAY-0042. Read only."""
    return run_tool("billpay_get_payment_status", {"payment_id": payment_id}, USER_ID)[0]


clerk = Agent(role="Bills clerk", goal="Find the exact bills the user means, using the tools.",
              backstory="You work for a FAKE bill-payment app. You never guess an amount or an ID.",
              tools=[find_bills, payment_status], llm=model(), max_iter=MAX_STEPS)
planner = Agent(role="Payment planner", goal="Propose one payment, based only on the clerk's findings.",
                backstory="You cannot pay anything. You write a proposal that a person will approve or reject.",
                llm=model(), max_iter=MAX_STEPS)
find = Task(description="User request: {request}\nFind the bills this request is about.",
            expected_output="The matching bills, with the JSON copied exactly from the tool.", agent=clerk)
propose = Task(description="Propose one payment for this request: {request}",
               expected_output="bill_id, amount_usd, pay_date (YYYY-MM-DD) and a one-line reason.",
               agent=planner, context=[find], output_pydantic=Proposal)
crew = Crew(agents=[clerk, planner], tasks=[find, propose], process=Process.sequential)


def check(p):
    """Plain-code checker: the bill is this user's, unpaid, and the amount is above 0 and at most what is due."""
    with sqlite3.connect(DB_PATH) as conn:
        row = conn.execute("SELECT amount_due_cents FROM bills WHERE bill_id = ? AND user_id = ? AND status = 'UNPAID'",
                           (p.bill_id, USER_ID)).fetchone()
    if row is None:
        return f"{p.bill_id} is not an unpaid bill of this user"
    return None if 0 < round(p.amount_usd * 100) <= row[0] else f"amount {p.amount_usd} is not allowed"


if __name__ == "__main__":
    request = sys.argv[1] if len(sys.argv) > 1 else "Pay my power bill in full on its due date"
    p = crew.kickoff(inputs={"request": request}).pydantic
    print("proposal:", p.model_dump(), "| model calls:", crew.usage_metrics.successful_requests)
    if problem := check(p):
        sys.exit(f"blocked by the checker: {problem}")
    if input(f"Pay ${p.amount_usd:.2f} for {p.bill_id} on {p.pay_date}? yes/no: ").strip().lower() != "yes":
        sys.exit("not paid")   # the human said no, so nothing runs
    args = {"bill_id": p.bill_id, "amount_usd": p.amount_usd, "pay_date": p.pay_date}
    print(run_tool("billpay_schedule_payment", args, USER_ID)[0])   # the same exact request the person saw
