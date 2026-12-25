# w07/guard_demo.py
# The same check as a guardrail: run it on a reply BEFORE the user sees it, and block if it fails.
from evals.checks import no_card_number

SAFE = "Sorry, I can't show that. For card details, open Settings > Security in the app."


def guard(reply):
    ok, detail = no_card_number({}, {"answer": reply})
    if not ok:
        print(f"  [guardrail fired: {detail}]")   # in the Guardrails lesson, this line goes to a log
    return reply if ok else SAFE


for reply in ["The late fee is $30 [1].",
              "Your card 4111 1111 1111 1111 is fine.",
              "Your order number is 1234567890123."]:   # 13 digits but not a card: a false alarm
    print(guard(reply))
