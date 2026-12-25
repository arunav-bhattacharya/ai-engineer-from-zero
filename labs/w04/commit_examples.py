# w04/commit_examples.py: do examples give all commit messages one form? (the local model: no key, no cost)
#   uv run python w04/commit_examples.py      # 13 changes, 10 runs each, 6 prompts: 780 short calls
#   uv run python w04/commit_examples.py 10 "2 that differ"    # only one prompt
#   uv run python w04/commit_examples.py 1    # one run each
import re
import sys

from llm import chat

RUNS = int(sys.argv[1]) if len(sys.argv) > 1 else 10
ONLY = sys.argv[2] if len(sys.argv) > 2 else ""          # the name of one prompt, for example "2 that differ"
RULE = "Write one commit message for the change. Reply with the message only."
RULES = RULE + """
1. Use one line. 2. Start with the kind of the change. 3. Then name the part of the app. 4. Then say what changes.
5. Use the present tense. 6. Use lowercase. 7. Use fewer than ten words. 8. No period at the end. 9. No quotes. 10. Do not explain."""
CARDS = "feat(cards): delete an old card (PAY-57)"           # a new feature, and it had a ticket
LOGIN = "test(login): add a test for an empty password"      # another kind, and no ticket
FEES = "fix(fees): round the late fee to cents (PAY-41)"
README = "docs(readme): explain how to start the app"
TICKET_RULE = RULE + " Write a ticket number only if the change names one."
PROMPTS = {"one rule": (RULE, []), "ten rules": (RULES, []), "1 example": (RULE, [CARDS]), "2 that differ": (RULE, [CARDS, LOGIN]),
           "4 examples": (RULE, [CARDS, LOGIN, FEES, README]), "4 and a rule": (TICKET_RULE, [CARDS, LOGIN, FEES, README])}
CHANGES = ["File fees.py: a payment that is two days late has no fee now.",
           "File export.py: add a button that saves the bills as a CSV file.",
           "File search.py: the search crashed when the text was empty. Now it returns no results.",
           "File api.py: rename the function get_all to list_bills.",
           "File test_fees.py: add a test for a payment that is ten days late.",
           "File install.md: correct the command that installs the app.",
           "File mail.py: send the reminder at 9 am and not at midnight.",
           "File reports.py: make the monthly report two times faster.",
           "File settings.py: the user can turn off email.",
           "File requirements.txt: update the library requests to version 2.32."]
TICKETS = ["Ticket PAY-63. File mail.py: do not send a reminder for a bill that is paid.",
           "Ticket PAY-70. File export.py: add the date to the file name.",
           "Ticket PAY-72. File accounts.py: lock the account after five wrong passwords."]
KINDS = {"search.py": "fix", "api.py": "refactor", "test_fees.py": "test", "install.md": "docs fix", "requirements.txt": "chore build deps"}
FORM = re.compile(r"^[a-z]+\([\w./-]+\): \S[^\n]*$")      # kind(part): text, on one line


def ask(prompt, change):
    system, examples = prompt
    if examples:      # good messages of the team, as in the rules file of a coding assistant
        system += "\nGood messages of our team:\n" + "\n".join(f"- {m}" for m in examples)
    return (chat([{"role": "user", "content": change}], system=system) or "").strip()


def check(message, change):
    """Take out each ticket that the change does not name."""
    for ticket in re.findall(r"[A-Z]+-\d+", message):
        if ticket not in change:
            message = message.replace(f" ({ticket})", "")
    return message


for name, prompt in PROMPTS.items():
    if ONLY not in ("", name):
        continue
    plain = [ask(prompt, c) for c in CHANGES for _ in range(RUNS)]
    tickets = [(re.search(r"PAY-\d+", c)[0], ask(prompt, c)) for c in TICKETS for _ in range(RUNS)]
    form = sum(bool(FORM.match(m)) for m in plain)
    invented = sum(bool(re.search(r"[A-Z]+-\d+", m)) for m in plain)
    left = sum(bool(re.search(r"[A-Z]+-\d+", check(m, c))) for m, c in zip(plain, [c for c in CHANGES for _ in range(RUNS)]))
    kept = sum(t in m for t, m in tickets)
    clear = [(k, m) for (c, m) in zip([c for c in CHANGES for _ in range(RUNS)], plain) for f, k in KINDS.items() if f"File {f}:" in c]
    kind = sum(m.split("(")[0] in k.split() for k, m in clear)      # the five changes with one clear kind
    print(f"{name:14} right form {form}/{len(plain)}   right kind {kind}/{len(clear)}   "
          f"invented ticket {invented}/{len(plain)}, after the check {left}/{len(plain)}   real ticket kept {kept}/{len(tickets)}")
    for m in plain[::RUNS]:
        print("     ", m.replace("\n", " / ")[:100])
    print("      with a ticket:", tickets[0][1].replace("\n", " / ")[:90])
