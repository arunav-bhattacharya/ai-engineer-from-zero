# w10/cost_per_success.py: what does one task that passes its check cost? Count the tokens of whole agent runs,
# with each retry and each tool result, and divide by the tasks that pass. (Ollama, free)
# Run: uv run python w10/cost_per_success.py        (RUNS=10: each task 10 times in each setup)
#      uv run python w10/cost_per_success.py --one  (one run of the messy task, call by call)
import contextlib
import io
import os
import re
import sys
import time

import llm
from rag.make_docs import DOCS        # the 7 help docs of the RAG lessons (the import writes them again)
from w08.agent_loop import MAX_TOKENS, TOOLS, run_agent, run_tool

RUNS = int(os.getenv("RUNS", "10"))
# EXAMPLE prices in dollars per million tokens (input, output): the Haiku 5.5 and Sonnet 5.5 list prices of this
# lesson. A local run costs $0. The example shows what the same tokens cost on a paid model of each size.
EXAMPLE_PRICES = {"qwen3.5:4b": (0.10, 0.50), "qwen3.5:9b": (2.00, 10.00)}
RULES = "Use the tools. Give an amount only if a tool result shows it. If no tool has the data, say so.\n\n"
ALL_DOCS = RULES + "Help docs:\n" + "\n".join(DOCS.values()) + "\n\n"
SETUPS = [("small model, all docs", "qwen3.5:4b", ALL_DOCS), ("small model, rules only", "qwen3.5:4b", RULES),
          ("large model, rules only", "qwen3.5:9b", RULES)]


def amounts(text):
    """The money in a text: $41.75, $1,250, 41.75 or 84.2."""
    found = re.findall(r"\$\s?(\d[\d,]*(?:\.\d+)?)|\b(\d+\.\d{1,2})\b", text)
    return {float((dollars or plain).replace(",", "")) for dollars, plain in found}


TASKS = [  # (kind, question, the check that says the task passed)
    ("simple", "How much is due on bill BILL-1001?", lambda a: amounts(a) == {84.2}),
    ("messy", "hi so i paid the water thing?? PAY-0043 i think. did it go thru, and whats left to pay",
     lambda a: amounts(a) == {41.75} and "fail" in a.lower()),
    ("no answer", "How much is due on my gas bill?", lambda a: not amounts(a)),
]


def agent_run(model, question, calls=None):
    """One whole agent run. Returns the answer, the text of the tool results and the tokens [input, output].
    calls: a list that gets the [input, output] of each model call."""
    used, results = [0, 0], []

    def call(messages):
        reply = llm.claude_client().messages.create(model=model, max_tokens=MAX_TOKENS, tools=TOOLS,
                                                    messages=messages, **llm.claude_extras())
        u = reply.usage   # Claude reports the cached part of the input in two other fields
        tokens_in = u.input_tokens + (getattr(u, "cache_read_input_tokens", 0) or 0) + (
            getattr(u, "cache_creation_input_tokens", 0) or 0)
        used[0] += tokens_in
        used[1] += u.output_tokens
        if calls is not None:
            calls.append([tokens_in, u.output_tokens])
        return reply

    def tool(name, args):
        text, err = run_tool(name, args)
        results.append(text)
        return text, err

    with contextlib.redirect_stdout(io.StringIO()):
        answer = run_agent(question, model=call, tool=tool)
    return answer, " ".join(results), used


def task_run(model, prefix, question):
    """One task, with one retry when an amount in the answer is in no tool result. The retry costs tokens too."""
    tokens, tries = [0, 0], 0
    for note in ("", "\n\nCheck: give only an amount that a tool result shows."):
        tries += 1
        answer, results, used = agent_run(model, prefix + question + note)
        tokens = [tokens[0] + used[0], tokens[1] + used[1]]
        if amounts(answer) <= {float(n) for n in re.findall(r"\d+\.\d+", results)}:
            break
    return answer, tokens, tries - 1


def measure(model, prefix, runs=RUNS):
    """Each task `runs` times. One row for each kind of task: the counts, the tokens and the seconds."""
    rows = {}
    for kind, question, check in TASKS:
        row = rows.setdefault(kind, dict(runs=0, passes=0, retries=0, tokens_in=0, tokens_out=0, seconds=0.0,
                                         pass_tokens=0))
        for _ in range(runs):
            start = time.monotonic()
            answer, used, retried = task_run(model, prefix, question)
            ok = check(answer)
            row["runs"] += 1
            row["passes"] += ok
            row["retries"] += retried
            row["tokens_in"] += used[0]
            row["tokens_out"] += used[1]
            row["seconds"] += time.monotonic() - start
            row["pass_tokens"] += sum(used) if ok else 0    # only to show the trap: failed runs dropped
    return rows


def price(model, row):
    p_in, p_out = EXAMPLE_PRICES[model]
    return (row["tokens_in"] * p_in + row["tokens_out"] * p_out) / 1_000_000


def per_pass(model, row):
    """Tokens, seconds and example dollars for each task that passed. Every run counts, also a failed one."""
    n = row["passes"] or float("nan")       # no pass: the tokens bought nothing, and the result is nan
    return (row["tokens_in"] + row["tokens_out"]) / n, row["seconds"] / n, price(model, row) / n


if __name__ == "__main__":
    if "--one" in sys.argv:          # one run of the messy task, call by call
        calls = []
        answer = agent_run("qwen3.5:4b", ALL_DOCS + TASKS[1][1], calls)[0]
        for i, (tokens_in, tokens_out) in enumerate(calls, 1):
            print(f"call {i}: {tokens_in:,} input, {tokens_out} output")
        print(f"answer: {answer}")
        sys.exit()
    for name, model, prefix in SETUPS:
        rows = measure(model, prefix)
        total = {k: sum(r[k] for r in rows.values()) for k in next(iter(rows.values()))}
        tokens, seconds, dollars = per_pass(model, total)
        print(f"{name}: {total['passes']} of {total['runs']} pass, {total['retries']} retries, "
              f"{total['tokens_in']:,} input + {total['tokens_out']:,} output tokens")
        print(f"  {tokens:,.0f} tokens and {seconds:.1f} s per pass, ${dollars * 1000:.3f} per 1,000 passes "
              f"at the example price; failed runs dropped: {total['pass_tokens'] / max(total['passes'], 1):,.0f} tokens")
        for kind, row in rows.items():
            print(f"  {kind:10} {row['passes']:2} of {row['runs']} pass, {per_pass(model, row)[0]:,.0f} tokens per pass")
