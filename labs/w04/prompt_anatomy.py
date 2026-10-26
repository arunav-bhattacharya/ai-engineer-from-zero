# w04/prompt_anatomy.py
# Send one ticket with a vague prompt, then with a structured prompt. Run each twice.
from llm import chat

RUNS = 2
TICKET = """Hi, I paid my electric bill of $142.50 on Monday through your app.
The money left my bank but the biller says they never got it.
Now they say I will get a late fee on Friday. Ref number BP-20931. Please help!!"""

VAGUE = "Summarize this ticket."

# The stable parts live in the system prompt: role, task, rules with reasons, format, one example.
SYSTEM = """You are a support analyst for a bill-payment app.
Summarize each ticket for the on-call engineer. A good summary lets them act without opening the ticket.

Rules:
- Use only facts in the ticket. If a fact is missing, write "unknown", because the engineer acts on these values.
- Keep the whole summary under 60 words, because it is shown in a pager alert.
- Write for the engineer. Leave out greetings and advice to the customer.

Output format, exactly four lines:
Issue: <one line>
Amount: <amount or unknown>
Reference: <reference or unknown>
Deadline: <deadline or unknown>

<example>
Issue: Autopay ran twice for the water bill.
Amount: $58.00
Reference: unknown
Deadline: unknown
</example>"""


def main():
    for run in range(1, RUNS + 1):
        print(f"=== Vague prompt, run {run} ===")
        print(chat([{"role": "user", "content": f"{VAGUE}\n\n{TICKET}"}]))

    # This call's data goes last, in the user message, inside tags.
    user = f"<ticket>\n{TICKET}\n</ticket>"
    for run in range(1, RUNS + 1):
        print(f"\n=== Structured prompt, run {run} ===")
        print(chat([{"role": "user", "content": user}], system=SYSTEM))


if __name__ == "__main__":
    main()
