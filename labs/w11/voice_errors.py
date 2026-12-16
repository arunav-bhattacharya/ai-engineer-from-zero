# w11/voice_errors.py: how often is an amount or a bill number wrong after speech to text, and what does a read-back change?
# It replays w11/voice_heard.jsonl, the recorded transcripts, so it needs no speech model and takes a second.
#   uv run python w11/voice_errors.py                 the table
#   uv run python w11/voice_errors.py --show          also each wrong value
#   uv run --with faster-whisper==1.2.1 python w11/voice_errors.py --record     make the transcripts again
import json
import random
import sys
from pathlib import Path

from w11.voice_values import ONES, amount, bill, in_words, is_yes, say_amount

FILE = Path(__file__).with_name("voice_heard.jsonl")
VOICES = ["Samantha", "Daniel", "Karen", "Rishi", "Moira", "Tessa"]      # six synthetic voices of macOS
LINES = ["quiet room", "phone line", "loud street"]
POLICIES = ["pay what you heard", "check the records", "check and read back"]
YESES = ["Yes.", "Yes, that is right.", "Correct.", "Yes, please.", "Go ahead."]


def commands(n=48, seed=7):
    """What the callers say. Half of the dollar amounts are easy to confuse: 13 and 30, 14 and 40, to 19 and 90."""
    rnd = random.Random(seed)
    for i in range(n):
        dollars = rnd.choice([*range(13, 20), *range(30, 100, 10)]) if i % 2 else rnd.randint(20, 250)
        cents = dollars * 100 + (rnd.randint(10, 99) if i % 3 else 0)
        number = str(rnd.randint(1000, 9999))
        short = cents % 100 and i % 4 > 1                                # "forty-one seventy-five"
        money = f"{in_words(dollars)} {in_words(cents % 100)}" if short else say_amount(cents)
        yield {"n": i, "cents": cents, "bill": number, "voice": VOICES[i % 6], "short": bool(short),
               "due": cents if i % 2 else cents + rnd.randint(100, 9000),
               "others": [str(rnd.randint(1000, 9999)) for _ in range(2)],
               "say": {"ask": f"I want to pay {money} on bill {' '.join(ONES[int(d)] for d in number)}.",
                       "fix_amount": f"No. The amount is {say_amount(cents)}.",
                       "fix_bill": f"No. The bill is {' '.join(ONES[int(d)] for d in number)}.",
                       "yes": YESES[i % 5], "again": "Yes, that is right.", "no": "No, that is wrong."}}


def record():
    from w11.voice_speech import add_noise, hear, phone_line, speak
    with FILE.open("w") as out:
        for c in commands():
            sounds = {k: speak(t, c["voice"]) for k, t in c["say"].items()}
            for line in LINES:
                for model in ("base.en", "small.en"):
                    heard = {}
                    for k, s in sounds.items():
                        if model == "base.en" or k == "ask":
                            if line != "quiet room":
                                seed = c["n"] + (100 if k == "again" else 0)        # new noise for the second try
                                s = add_noise(phone_line(s), 10 if line == "phone line" else 0, seed)
                            heard[k] = hear(s, model)
                    out.write(json.dumps({**c, "line": line, "model": model, "heard": heard}) + "\n")
                    out.flush()
            print(c["n"], end=" ", flush=True)


def outcome(got, true):
    return "right" if got == true else "none" if got is None else "wrong"


def run(row, policy):
    """One call. Returns ('right' | 'wrong' | 'person', the turns of the caller)."""
    heard, true = row["heard"], (row["cents"], row["bill"])
    got = [amount(heard["ask"]), bill(heard["ask"])]

    def bad():                                                           # which values code can refuse with the records
        out = [0] if got[0] is None or not 0 < got[0] <= row["due"] else []
        return out + ([1] if got[1] not in (row["bill"], *row["others"]) else [])

    def paid(turns):
        return ("right" if tuple(got) == true else "wrong"), turns

    if policy == "pay what you heard":
        return paid(1) if None not in got else ("person", 1)
    if policy == "check the records":
        return paid(1) if not bad() else ("person", 1)
    turns = 1
    for _ in range(2):                                                   # one correction, then a person
        if not bad():                                                    # read back. The caller knows the true values.
            turns += 1
            if tuple(got) == true:
                if is_yes(heard["yes"]):
                    return paid(turns)                                   # if not: "Please say: yes, that is right."
                return paid(turns + 1) if is_yes(heard["again"]) else ("person", turns + 1)
            if is_yes(heard["no"]):
                return paid(turns)
        again = [i for i in (0, 1) if i in bad() or got[i] != true[i]]   # the caller says these values again
        asked = 1 in bad()
        for i in again:
            turns += 1
            got[i] = bill(heard["fix_bill"], asked) if i else amount(heard["fix_amount"])
    return "person", turns


if __name__ == "__main__":
    if "--record" in sys.argv:
        record()
    rows = [json.loads(line) for line in FILE.read_text().splitlines()]
    print(f"{'model':10}{'line':13}{'calls':>5}   amount wrong, none   bill wrong, none   both right")
    for model in ("base.en", "small.en"):
        for line in LINES:
            part = [r for r in rows if r["model"] == model and r["line"] == line]
            a = [outcome(amount(r["heard"]["ask"]), r["cents"]) for r in part]
            b = [outcome(bill(r["heard"]["ask"]), r["bill"]) for r in part]
            both = sum(x == y == "right" for x, y in zip(a, b))
            print(f"{model:10}{line:13}{len(part):5}{a.count('wrong'):15}{a.count('none'):6}{b.count('wrong'):13}{b.count('none'):6}{both:13}")
            if "--show" in sys.argv:
                for r, x, y in zip(part, a, b):
                    if "wrong" in (x, y):
                        print(f"    said {r['cents'] / 100:.2f} on {r['bill']}, heard: {r['heard']['ask']}")
    print("\na yes that code can read (base.en)" + "".join(f"{line:>13}" for line in LINES))
    for yes in YESES:
        part = [r for r in rows if r["model"] == "base.en" and r["say"]["yes"] == yes]
        ok = [sum(is_yes(r["heard"]["yes"]) for r in part if r["line"] == line) for line in LINES]
        print(f"  {yes:33}" + "".join(f"{f'{n} of {sum(r["line"] == line for r in part)}':>13}" for n, line in zip(ok, LINES)))
    false = sum(is_yes(r["heard"]["no"]) for r in rows if r["model"] == "base.en")
    print(f"  a no that code reads as a yes: {false}")
    long = [r for r in rows if not r["short"]]
    for name, part in (("with the words dollars and cents", long), ("short: forty-one seventy-five", [r for r in rows if r["short"]])):
        print(f"  amounts {name}: {sum(amount(r['heard']['ask']) == r['cents'] for r in part)} of {len(part)} right (both models)")
    print(f"\n{'':22}{'policy':22}paid right  paid wrong  to a person  turns for each call")
    for model, line in ((m, x) for m in ("base.en", "small.en") for x in LINES):
        part = [r for r in rows if r["model"] == model and r["line"] == line]
        for policy in POLICIES[:3 if model == "base.en" else 2]:                # the other replies have no small.en transcript
            ends = [run(r, policy) for r in part]
            count = [sum(e == k for e, _ in ends) for k in ("right", "wrong", "person")]
            print(f"{model:9}{line:13}{policy:22}{count[0]:10}{count[1]:12}{count[2]:13}{sum(t for _, t in ends) / len(ends):21.1f}")
