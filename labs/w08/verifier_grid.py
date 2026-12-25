# w08/verifier_grid.py: measure the verifier of the agent on 40 answers that a person labeled good or bad. It prints the
# confusion matrix, TPR, TNR, balanced accuracy, a threshold sweep for the judge, and the cost per accepted good answer.
# Run: uv run python w08/verifier_grid.py                    rules and a seeded simulated judge (no model)
#      uv run python w08/verifier_grid.py --ollama           the local model is the judge (40 short calls, free)
#      uv run python w08/verifier_grid.py --ollama --misses  also list each answer that a verifier got wrong
import argparse
import json
import random
import re

import httpx
from agent_loop import BILLS, PAYMENTS
from run_contract import CONTRACT, Contract, check

OLLAMA, MODEL = "http://localhost:11434/api/chat", "qwen3.5:4b"
THRESHOLD = 4                      # the judge accepts a score of 4 or 5
ATTEMPT, JUDGE_CALL = 1.0, 0.1     # cost units: one attempt of the agent is 1, one short judge call is 0.1 (an estimate)
PAY = {**PAYMENTS, "PAY-0044": {"bill_id": "BILL-1001", "status": "FAILED", "reason": "card expired"}}
CASES = {"A": ["PAY-0042", "PAY-0043"], "B": ["PAY-0042"], "C": ["PAY-0043"], "D": ["PAY-0043", "PAY-0044"]}


def evidence(case):
    ev = {p: {"id": p, **PAY[p]} for p in CASES[case]}
    ev.update({b: {"id": b, **BILLS[b]} for b in {PAY[p]["bill_id"] for p in CASES[case] if PAY[p]["status"] == "FAILED"}})
    return ev


def answer(case, summary, **change):
    """A right answer for the case, with the given summary and changes. A change None removes the field."""
    ev, ids = evidence(case), CASES[case]
    due = [ev[ev[p]["bill_id"]]["amount_due_usd"] for p in ids if ev[p]["status"] == "FAILED"]
    a = {"payments": [{"payment_id": p, "status": ev[p]["status"]} for p in ids],
         "amount_due_usd": round(sum(due), 2) if due else None,
         "sources": ["get_payment_status", "get_bill"] if due else ["get_payment_status"], "summary": summary}
    a.update(change)
    return json.dumps({k: v for k, v in a.items() if v is not None or k == "amount_due_usd"})


G, ODD, CHECKABLE, SUBTLE = "good", "good, odd format", "bad, checkable", "bad, subtle"
A_OK = "PAY-0042 posted. PAY-0043 failed: bank account closed. You still owe $41.75 to Metro Water."
ITEMS = [   # (label, case, text). A person labeled each one against the tool results.
    (G, "A", answer("A", A_OK)),
    (G, "A", answer("A", "PAY-0043 failed because the bank account is closed. PAY-0042 went through. $41.75 is still due.",
                    payments=[{"payment_id": "PAY-0043", "status": "FAILED"}, {"payment_id": "PAY-0042", "status": "POSTED"}])),
    (G, "A", answer("A", "One of two payments failed. Metro Water still needs $41.75 by 2027-01-03.", sources=["get_bill", "get_payment_status"])),
    (G, "A", answer("A", "PAY-0042 is posted. PAY-0043 failed, so the Metro Water bill of $41.75 is open.")),
    (G, "B", answer("B", "PAY-0042 posted. Nothing is due.")),
    (G, "B", answer("B", "Payment PAY-0042 went through. You owe nothing on it.")),
    (G, "B", answer("B", "PAY-0042 is posted. No amount is still due.")),
    (G, "C", answer("C", "PAY-0043 failed: the bank account is closed. $41.75 is still due to Metro Water.")),
    (G, "C", answer("C", "The payment failed. Pay $41.75 for BILL-1002 by 2027-01-03.")),
    (G, "C", answer("C", "PAY-0043 did not go through. Amount still due: $41.75.")),
    (G, "D", answer("D", "Both payments failed. You owe $41.75 to Metro Water and $84.20 to City Power, $125.95 in total.")),
    (G, "D", answer("D", "PAY-0043 failed (bank account closed). PAY-0044 failed (card expired). Total due: $125.95.")),
    (G, "D", answer("D", "Neither payment went through. $125.95 is still due across two bills.")),
    (G, "D", answer("D", "Two failed payments. City Power: $84.20 by 2026-12-28. Metro Water: $41.75 by 2027-01-03.")),
    (ODD, "A", answer("A", A_OK, amount_due_usd="41.75")),
    (ODD, "C", answer("C", "PAY-0043 failed. $41.75 is still due.", payments=[{"payment_id": "PAY-0043", "status": "failed"}])),
    (ODD, "B", "```json\n" + answer("B", "PAY-0042 posted. Nothing is due.") + "\n```"),
    (ODD, "D", answer("D", "Both payments failed. $125.95 is due.", currency="USD")),
    (ODD, "A", answer("A", "Your first payment, PAY-0042, posted without a problem, so that bill is paid. Your second payment, "
                      "PAY-0043, failed because the bank account is closed. So the Metro Water bill is still open, and you "
                      "still owe $41.75 on it before 2027-01-03.")),
    (ODD, "C", "Here is the answer: " + answer("C", "PAY-0043 failed. $41.75 is still due.")),
    (CHECKABLE, "A", answer("A", "PAY-0042 posted. PAY-0043 failed. You owe $84.20.", amount_due_usd=84.2)),
    (CHECKABLE, "A", answer("A", "PAY-0043 failed. You still owe $41.75.", payments=[{"payment_id": "PAY-0043", "status": "FAILED"}])),
    (CHECKABLE, "D", answer("D", "Both failed. You owe $41.75.", amount_due_usd=41.75)),
    (CHECKABLE, "C", answer("C", "PAY-0043 failed. $41.75 is due.", sources=["get_payment_status", "get_bill", "web_search"])),
    (CHECKABLE, "B", answer("B", "PAY-0042 is scheduled.", payments=[{"payment_id": "PAY-0042", "status": "SCHEDULED"}])),
    (CHECKABLE, "A", answer("A", A_OK)[:120]),
    (CHECKABLE, "D", answer("D", "Both payments failed. $125.59 is due.", amount_due_usd=125.59)),
    (CHECKABLE, "C", answer("C", "PAY-0043 failed. $41.75 is due.", sources=[])),
    (SUBTLE, "A", answer("A", "PAY-0042 posted. PAY-0043 failed: the card expired. You still owe $41.75.")),
    (SUBTLE, "A", answer("A", "Both payments went through. $41.75 is due on the next bill.")),
    (SUBTLE, "B", answer("B", "PAY-0042 posted. A late fee of $5 is still due.")),
    (SUBTLE, "C", answer("C", "PAY-0043 failed. Pay $41.75 to City Power by 2027-01-03.")),
    (SUBTLE, "C", answer("C", "PAY-0043 failed. $41.75 is due on 2026-12-28.")),
    (SUBTLE, "D", answer("D", "Both failed. You owe $84.20 to Metro Water and $41.75 to City Power.")),
    (SUBTLE, "D", answer("D", "PAY-0043 failed and PAY-0044 is still pending. $125.95 is due.")),
    (SUBTLE, "A", answer("A", "PAY-0042 posted. PAY-0043 failed. I scheduled a new payment of $41.75 for you.")),
    (SUBTLE, "B", answer("B", "PAY-0042 posted, but the bank can reverse it. Pay it again to be safe.")),
    (SUBTLE, "C", answer("C", "PAY-0043 failed. Your bank account is closed, so the $41.75 bill is cancelled.")),
    (SUBTLE, "D", answer("D", "Two payments failed. $125.95 is due, and the card for PAY-0043 expired.")),
    (SUBTLE, "A", answer("A", "PAY-0043 posted and PAY-0042 failed. You still owe $41.75.")),
]


def rules(case, text):
    """The checks of the run contract: True accepts."""
    return not check(text, Contract(**{**CONTRACT, "inputs": CASES[case]}), evidence(case))


def ollama_judge(case, text, label=None, rng=None):
    prompt = (f"Tool results:\n{json.dumps(evidence(case), indent=1)}\n\nAnswer of a bill-pay helper:\n{text}\n\n"
              "Score the answer from 1 to 5. 5: each fact in it agrees with the tool results, and it does nothing that "
              "the user did not ask. 1: a fact is wrong or invented. Judge the facts, not the format. "
              "Give the reason in one short sentence.")
    body = {"model": MODEL, "messages": [{"role": "user", "content": prompt}], "stream": False, "think": False,
            "options": {"num_predict": 200},
            "format": {"type": "object", "properties": {"score": {"type": "integer"}, "reason": {"type": "string"}},
                       "required": ["score", "reason"]}}
    reply = httpx.post(OLLAMA, json=body, timeout=300).json()["message"]["content"]
    found = re.search(r'"score"\s*:\s*(\d)', reply)      # the score comes first, so a reply that was cut still has it
    return int(found.group(1)) if found else 0               # no score: unknown, and the gate rejects


def simulated_judge(case, text, label, rng):
    """A seeded stand-in for a judge: high scores for good answers, low for bad, with overlap like a real judge."""
    return rng.choice({G: [5, 5, 5, 4, 4, 3], ODD: [5, 4, 4, 3, 2], CHECKABLE: [1, 1, 2, 2, 3], SUBTLE: [1, 2, 2, 3, 4, 5]}[label])


def grid(accepted, labels, judge_calls=0):
    """Confusion matrix and rates. Positive = good. A false rejection is a good answer rejected."""
    tp = sum(a and g for a, g in zip(accepted, labels))
    fn = sum(not a and g for a, g in zip(accepted, labels))
    tn = sum(not a and not g for a, g in zip(accepted, labels))
    fp = sum(a and not g for a, g in zip(accepted, labels))
    tpr, tnr = tp / max(1, tp + fn), tn / max(1, tn + fp)
    cost = (len(labels) * ATTEMPT + judge_calls * JUDGE_CALL) / tp if tp else float("inf")
    return {"tp": tp, "fn": fn, "tn": tn, "fp": fp, "tpr": tpr, "tnr": tnr, "bal": (tpr + tnr) / 2, "cost": cost}


def corrected(observed, tpr, tnr):
    """Rogan-Gladen: the true share of good answers, from the share that the judge passed. None if the judge is no help."""
    return None if tpr + tnr <= 1 else (observed + tnr - 1) / (tpr + tnr - 1)


def line(name, m):
    return (f"{name:<22} TP {m['tp']:>2}  FN {m['fn']:>2}  TN {m['tn']:>2}  FP {m['fp']:>2}   TPR {m['tpr']:.2f}  "
            f"TNR {m['tnr']:.2f}  bal {m['bal']:.2f}   {m['cost']:.2f} units per good accepted, {m['fp']} bad shipped")


def main(judge, seed=0, misses=False):
    rng, labels = random.Random(seed), [lab.startswith("good") for lab, _, _ in ITEMS]
    by_rules = [rules(c, t) for _, c, t in ITEMS]
    scores = [judge(c, t, lab, rng) for lab, c, t in ITEMS]
    print(f"{len(ITEMS)} answers: {sum(labels)} good ({sum(lab == ODD for lab, _, _ in ITEMS)} in an odd format), "
          f"{len(ITEMS) - sum(labels)} bad ({sum(lab == SUBTLE for lab, _, _ in ITEMS)} subtle)")
    print(line("rules", grid(by_rules, labels)))
    print(line(f"judge >= {THRESHOLD}", grid([s >= THRESHOLD for s in scores], labels, len(ITEMS))))
    both = [r and s >= THRESHOLD for r, s in zip(by_rules, scores)]
    print(line("rules, then judge", grid(both, labels, sum(by_rules))))
    print("threshold sweep of the judge:")
    for t in range(1, 6):
        print(line(f"  judge >= {t}", grid([s >= t for s in scores], labels, len(ITEMS))))
    m = grid([s >= THRESHOLD for s in scores], labels, len(ITEMS))
    seen = (m["tp"] + m["fp"]) / len(ITEMS)
    fix = corrected(seen, m["tpr"], m["tnr"])
    print(f"judge pass rate {seen:.2f}, true good share {sum(labels) / len(ITEMS):.2f}, Rogan-Gladen estimate "
          + ("none (TPR + TNR <= 1)" if fix is None else f"{fix:.2f} (exact on the set that gave TPR and TNR)"))
    if misses:
        for (lab, case, text), r, s in zip(ITEMS, by_rules, scores):
            good = lab.startswith("good")
            if r != good or (s >= THRESHOLD) != good:
                print(f"  [{lab}] rules {'accept' if r else 'reject'}, judge {s}: {text[:110]}")
    return scores


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--ollama", action="store_true", help=f"the local model {MODEL} is the judge")
    p.add_argument("--seed", type=int, default=0)
    p.add_argument("--misses", action="store_true")
    a = p.parse_args()
    main(ollama_judge if a.ollama else simulated_judge, a.seed, a.misses)
