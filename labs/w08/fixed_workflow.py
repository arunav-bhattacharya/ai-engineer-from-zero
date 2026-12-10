# w08/fixed_workflow.py: a late-fee waiver request as a fixed workflow. Code owns the path.
import re
import sys
from llm import chat

WAIVERS_LAST_YEAR = {"ACC-1001": 0, "ACC-1002": 1}      # fake data

def classify(email):
    """Step 1 (model): what kind of request is this?"""
    label = chat([{"role": "user", "content": email}],
                 system="Label this customer email with one word: waiver, dispute or other.")
    return next((w for w in ("waiver", "dispute") if w in label.lower()), "other")

def handle(email):
    kind = classify(email)
    if kind != "waiver":                                # step 2 (code): the gate
        return f"[sent to the {kind} queue for a person]"
    match = re.search(r"ACC-\d{4}", email)              # step 3 (code): find the account
    if not match:
        return "[reply: please send your account ID]"
    used = WAIVERS_LAST_YEAR.get(match.group(), 0)
    decision = "approved" if used == 0 else "declined"  # step 4 (code): the business rule
    return chat(                                        # step 5 (model): write the reply
        [{"role": "user", "content": email}],
        system=f"Write a polite 3-sentence reply. The late fee waiver is {decision}. "
               "Do not promise anything else.")

if __name__ == "__main__":
    print(handle(sys.argv[1] if len(sys.argv) > 1 else
                 "Hi, I paid one day late on ACC-1001. Can you remove the late fee? Thanks, Sam"))
