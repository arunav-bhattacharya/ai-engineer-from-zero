# w08/long_chain.py: each bill names the next bill, so the model needs one step for each. How many steps go well? (Ollama, free)
import contextlib
import io
import json
import os
import random

from agent_loop import call_model, run_agent, tokens_of

RUNS = int(os.getenv("RUNS", "5"))


def one_run(lookups, seed):
    rnd = random.Random(seed)
    ids = [f"BILL-{n}" for n in rnd.sample(range(1000, 9999), lookups)]
    due = rnd.randrange(1000, 99999) / 100
    bills = {a: {"replaced_by": b} for a, b in zip(ids, ids[1:])} | {ids[-1]: {"replaced_by": None, "amount_due_usd": due}}
    used = []

    def model(messages):
        reply = call_model(messages)
        used.append(tokens_of(reply.usage))
        return reply

    def tool(name, args):
        bill = bills.get(args.get("bill_id"))
        return (json.dumps(bill), False) if bill else ("No such bill.", True)

    question = (f"{ids[0]} was replaced, maybe more than one time. Follow replaced_by to the last bill. "
                "How much is due on the last bill?")
    with contextlib.redirect_stdout(io.StringIO()):
        answer = run_agent(question, steps=lookups + 4, budget=200_000, seconds=300, model=model, tool=tool)
    return f"{due:g}" in answer.replace(",", ""), sum(used)


if __name__ == "__main__":
    for lookups in (2, 5, 9):
        runs = [one_run(lookups, seed) for seed in range(RUNS)]
        print(f"{lookups:2} lookups: {sum(ok for ok, _ in runs)} of {RUNS} right, {sum(t for _, t in runs) // RUNS:,} tokens for each run")
