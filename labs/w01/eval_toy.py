# w01/eval_toy.py
# A tiny eval: fake labeled tickets, several trials per case, a code check,
# and three numbers: per-trial pass rate, pass@k and pass^k.
import json
from pathlib import Path

from openai import OpenAI

# Config
MODEL = "qwen3.5:4b"
TRIALS = 3  # outputs vary, so each case runs more than once
TEMPERATURE = 0.7  # use the same setting your app uses
CASES_FILE = Path(__file__).parent / "cases.jsonl"  # one case per line, kept in git
LABELS = ["late_fee", "refund", "autopay", "other"]
PROMPT = (
    "Classify this bill-payment support ticket. "
    f"Reply with exactly one label from {LABELS} and nothing else.\n\nTicket: "
)

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")
CASES = [json.loads(line) for line in CASES_FILE.read_text().splitlines() if line.strip()]


def classify(ticket):
    resp = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": PROMPT + ticket}],
        temperature=TEMPERATURE,
        reasoning_effort="none",  # answer directly, without thinking first
    )
    return (resp.choices[0].message.content or "").strip().lower()


trial_passes = any_pass = all_pass = 0
for case in CASES:
    ticket, expected = case["ticket"], case["label"]
    outputs = [classify(ticket) for _ in range(TRIALS)]
    results = [out == expected for out in outputs]  # code check: exact label
    trial_passes += sum(results)
    any_pass += any(results)
    all_pass += all(results)
    print(f"{sum(results)}/{TRIALS}  expected={expected:<9} ticket={ticket[:40]!r}")
    for out in outputs:
        if out != expected:
            print(f"        miss: {out!r}")

n = len(CASES)
print(f"\nper-trial pass rate: {trial_passes / (n * TRIALS):.0%}")
print(f"pass@{TRIALS} (at least one trial passed): {any_pass}/{n}")
print(f"pass^{TRIALS} (every trial passed):       {all_pass}/{n}")
raise SystemExit(0 if all_pass == n else 1)  # GitHub shows 0 as a green check, and 1 as a red one
