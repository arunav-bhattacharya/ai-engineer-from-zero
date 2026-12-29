# w09/plan_rounds.py
# The order of a plan by hand: in each round, ask each step if all its values are there. A round with no yes is a circle.
#   uv run python w09/plan_rounds.py
PLAN = {"receipt": ["payment"], "payment": ["bill"], "bill": []}          # step: the steps that it reads from
CIRCLE = {"receipt": ["payment"], "payment": ["bill"], "bill": ["receipt"]}
COST = {"find the bill": 4, "find the old payment": 0, "cancel it": 0, "read the balance": 0, "pay": 0, "receipt": 2}


def rounds(needs):
    """Return the answers of each round, and the order. The order is None if no step can start."""
    left, order, answers = list(needs), [], []
    while left:
        ready = {step: all(n in order for n in needs[step]) for step in left}
        answers.append(ready)
        first = next((step for step in left if ready[step]), None)
        if first is None:
            return answers, None
        order.append(first)
        left.remove(first)
    return answers, order


def circle(needs, start):
    """Follow the arrows from one step, until a name comes again. Each step here reads from one step."""
    way = [start]
    while way.count(way[-1]) == 1:
        way.append(needs[way[-1]][0])
    return way


if __name__ == "__main__":
    for title, plan in (("a plan in the wrong order", PLAN), ("a plan with a circle", CIRCLE)):
        answers, order = rounds(plan)
        print(title)
        for number, ready in enumerate(answers, 1):
            print(f"  round {number}:", ", ".join(f"{s} {'yes' if ok else 'no'}" for s, ok in ready.items()))
        print("  order:", order or "none: " + " -> ".join(circle(plan, "bill")))
    print("cost of the six steps:", sum(COST.values()), "cents, limit 5")
