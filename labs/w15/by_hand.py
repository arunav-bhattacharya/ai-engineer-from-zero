# w15/by_hand.py: the small calculations of the five videos about the long cases. No model.
# Run: uv run python -m w15.by_hand
import hashlib

from longcase.cases import build
from longcase.parts import PARENTS, in_code
from longcase.repair import progress

BEFORE = {"solved": 7, "stopped": 14, "wrong out": 15}      # w15.d1_start, 36 runs
HARNESS = {"solved": 9, "stopped": 0, "wrong out": 27}      # w15.d2_harness, the same 36 runs


def money(pay_date, case_id="C-02"):
    """The sum of one case for a pay date: payment, return fee, late fee, total."""
    tables = build(case_id)["tables"]
    pay, bill = next(iter(tables["get_payment"].values())), next(iter(tables["get_bill"].values()))
    m = in_code("money", {"payment": pay, "bill": bill}, {"action": "new_payment", "pay_date": pay_date})
    return pay["amount_usd"], m["return_fee_usd"], m["late_fee_usd"], m["total_usd"]


def no_more_stops(counts):
    """An invented change: the helper may not stop, and each run that stopped before ends with a wrong answer."""
    return {**counts, "stopped": 0, "wrong out": counts["wrong out"] + counts["stopped"]}


def rate(counts):
    return counts["solved"] / sum(counts.values())


def always(answer, good=20, bad=20):
    """A checker that gives one answer and reads nothing. Returns (good reports accepted, bad reports stopped)."""
    return (good, 0) if answer == "yes" else (0, bad)


def rounds(counts):
    """Follow the open defects round by round. Returns (rounds that ran, why the loop ended)."""
    for n in range(1, len(counts) + 1):
        if counts[n - 1] == 0:
            return n, "done"
        why = progress([set(range(c)) for c in counts[:n]])
        if why:
            return n, why
    return len(counts), "goes on"


def runs_again(fault, parents=PARENTS):
    """The failed part, and each part that reads from it."""
    again = [fault]
    for part, reads in parents.items():
        if set(reads) & set(again):
            again.append(part)
    return again


def key(prompt):
    return hashlib.sha256(prompt.encode()).hexdigest()[:4]


def still_clean(fails, runs, helpers=100):
    """How many of 100 such helpers show no fault after so many runs? The runs count as independent."""
    return helpers * (1 - fails) ** runs


if __name__ == "__main__":
    for day in ("2027-01-12", "2027-01-05"):
        print(f"case C-02, paid on {day}: payment %.2f, return fee %d, late fee %d, total %.2f" % money(day))
    for name, c in (("before", BEFORE), ("no more stops", no_more_stops(BEFORE)), ("in the harness", HARNESS)):
        print(f"{name}: {c}, together {sum(c.values())}, solved {rate(c):.0%}")
    for answer in ("no", "yes"):
        print(f"a checker that always says {answer}: accepts %d of 20 good reports, stops %d of 20 bad ones" % always(answer))
    for counts in ([3, 1, 0], [2, 2, 0], [2, 2, 2]):
        print(f"open defects {counts}: {rounds(counts)}")
    plan = "Choose what to propose. The customer pays on the twelfth."
    for total in (125, 155):
        print(f"total {total}: key of the plan {key(plan)}, key of the letter {key(f'Write the letter. The total is {total}.')}")
    model = {"plan": [], "letter": ["plan"]}
    for fault in model:
        print(f"fault in the {fault}: of the two model parts, {runs_again(fault, model)} runs again")
    row = {"one": [], "two": ["one"], "three": ["two"], "four": ["three"]}
    print("four parts in a row:", {fault: len(runs_again(fault, row)) for fault in row})
    for fails, runs in ((0.1, 1), (0.1, 2), (0.1, 16), (0.1, 44), (0.5, 16)):
        print(f"fails in {fails:.0%} of runs, {runs} runs: {still_clean(fails, runs):.1f} of 100 helpers show no fault")
