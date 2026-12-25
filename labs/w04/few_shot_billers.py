# w04/few_shot_billers.py
# Clean messy bank statement lines into "Biller name | type".
# Score zero-shot and two few-shot styles on the same test lines.
from llm import chat

SYSTEM = """You clean bank statement lines for a bill-payment app.
Reply with one line in this format: <Biller name> | <type>
Types: electric, water, gas, phone, internet, card, loan, other."""

# Example pool: fake billers as (raw line, ideal output). Never copy test lines in here.
EXAMPLES = [
    ("ACH PMT BRTVL PWR 0423 REF88213", "Brightvale Power | electric"),
    ("POS DEBIT AQMR*WTR UTIL 11/02", "Aquamere Water | water"),
    ("ONLINE PMT FERNHILL CC ***4471", "Fernhill Card | card"),
    ("RECUR PINECREST FIBR INTERNET", "Pinecrest Fiber | internet"),
]

# Test set: (raw line, expected type). The model never sees these answers.
TESTS = [
    ("ACH PMT OAKRDG GAS UTIL 0918", "gas"),
    ("WEB PMT LARKSPR MOBILE 5531", "phone"),
    ("AUTOPAY WLWBNK AUTO LN 0007", "loan"),
    ("POS DEBIT BRTVL PWR ONLINE 0501", "electric"),
    ("ONLINE PMT SILVRLK CRDT CARD", "card"),
    ("ACH DEBIT HRBRVW H2O DEPT", "water"),
]


def zero_shot(line):
    return SYSTEM, [{"role": "user", "content": line}]


def pairs(line):
    """Each example becomes a past user turn and assistant turn. The real line is the last user turn."""
    messages = []
    for raw, clean in EXAMPLES:
        messages += [{"role": "user", "content": raw}, {"role": "assistant", "content": clean}]
    return SYSTEM, messages + [{"role": "user", "content": line}]


def inline(line):
    """Examples sit in the system prompt, inside tags."""
    shots = "\n".join(f"<example>\n<input>{raw}</input>\n<output>{clean}</output>\n</example>"
                      for raw, clean in EXAMPLES)
    return SYSTEM + f"\n\n<examples>\n{shots}\n</examples>", [{"role": "user", "content": line}]


def parse(reply):
    """Return (format_ok, type) from the last line of the reply."""
    lines = (reply or "").strip().splitlines()
    last = lines[-1] if lines else ""
    return "|" in last, last.split("|")[-1].strip().lower()


def main():
    for name, build in [("zero-shot", zero_shot), ("pairs", pairs), ("inline", inline)]:
        right = shaped = 0
        for line, want in TESTS:
            system, messages = build(line)
            reply = chat(messages, system=system)
            format_ok, got = parse(reply)
            shaped += format_ok
            right += got == want
            if got != want or not format_ok:
                print(f"  [{name}] {line} -> {(reply or '').strip()!r}, want type {want}")
        print(f"{name:10} type right {right}/{len(TESTS)}   format right {shaped}/{len(TESTS)}\n")


if __name__ == "__main__":
    main()
