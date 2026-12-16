"""rag_agent/agent.py: a router, then a loop that searches, checks its evidence and answers with citations.
Run from the repo root: uv run python -m rag_agent.agent "My payment PAY-0043 failed. Will you retry it?"
All three model calls (router, loop, checker) go through llm.py, so they run on the local model, free.
For the loop, use the 9b model: LLM_MODEL=qwen3.5:9b. LLM_PROVIDER=claude uses Claude with your own key.
"""
import os
import sys
from datetime import date

import llm
from llm import chat
from rag.grounded import REFUSAL, cited_ids
from rag_agent.tools import DOC_TOOLS, NEEDS_APPROVAL, TOOLS, run

MODEL = os.getenv("RAG_AGENT_MODEL") or llm.claude_model()   # the model of the loop; LLM_MODEL sets it too
MAX_STEPS = 6            # model calls of the loop per question
MAX_SEARCHES = 4         # doc searches per question
MAX_RUN_TOKENS = 30_000  # input plus output tokens per question
USER_ID = "u-100"        # from login, never from the model
DOC_NAMES = {t["name"] for t in DOC_TOOLS}
SORRY = "Sorry, I could not finish that. A person from support can help."

SYSTEM = f"""You answer Acme BillPay customers. Today is {date.today()}.
- For rules, fees, limits and how-to questions, search. Never answer them from memory.
- Write queries in help-doc words. Search each part of a two-part question.
- If a search says WEAK, try other words once.
- For the user's own bills and payments, use the billpay tools.
- End each sentence that uses a doc with its id in brackets, like [late-fees.md#1].
- If the docs do not answer the question, reply exactly: {REFUSAL}"""
ROUTER = ("Label the customer's message with one word: account (their own bills or payments), "
          "docs (rules, fees, how to use the app) or direct (greetings, thanks, anything off-topic).")
DIRECT = f"You are the Acme BillPay assistant. Reply to a greeting or thanks in one sentence. Otherwise reply exactly: {REFUSAL}"
CHECK = "Does the evidence hold everything needed to answer the question? Reply YES, or NO and what is missing, in one line."


def route(question):
    """One cheap call picks the path. When unsure, search: a wasted search costs less than a guess."""
    label = chat([{"role": "user", "content": question}], system=ROUTER, temperature=0).lower()
    return next((r for r in ("account", "direct", "docs") if r in label), "docs")


def finish(question, draft, hits, evidence, used_account, checked, steps):
    """The last gates before a reply leaves. Returns (text, feedback); feedback means 'try once more'."""
    if REFUSAL in draft:
        return REFUSAL, None
    cited = {c for c in cited_ids(draft) if "#" in c}       # doc ids look like file#n
    if cited - set(hits) or not (cited or used_account):    # unknown ids, or nothing grounds the reply
        return REFUSAL, None
    if cited:   # the "do I have enough?" check: a second opinion on the evidence
        verdict = chat([{"role": "user", "content": f"Question: {question}\n\nEvidence:\n" + "\n\n".join(evidence)}],
                       system=CHECK, temperature=0).strip()
        steps.append({"kind": "check", "verdict": verdict[:80]})
        if not verdict.upper().startswith("YES"):
            return (REFUSAL, None) if checked else (None, f"A checker says: {verdict}. Search for what is "
                                                          f"missing, or reply exactly: {REFUSAL}")
    return draft, None


def ask_human(name, args):
    print(f"  APPROVAL NEEDED: {name} {args}")
    return input("  approve? [y/N] ").strip().lower() == "y"


def ask_agent(question, history=None, approve=ask_human):
    """Return (text, hits, steps). hits: every chunk the model saw, marked cited True or False,
    the same shape as rag.ask.answer. steps: one dict per call, in order, for logs and evals."""
    route_to = route(question)
    steps = [{"kind": "route", "route": route_to}]
    if route_to == "direct":
        return chat([{"role": "user", "content": question}], system=DIRECT, temperature=0), [], steps
    tools = TOOLS if route_to == "account" else DOC_TOOLS   # doc questions get no account tools
    messages = list(history or []) + [{"role": "user", "content": question}]
    hits, evidence, used, searches, used_account, checked, text = {}, [], 0, 0, False, False, SORRY
    for _ in range(MAX_STEPS):
        if used > MAX_RUN_TOKENS:
            steps.append({"kind": "stop", "why": f"run budget spent ({used} tokens)"})
            break
        resp = llm.claude_client().messages.create(model=MODEL, max_tokens=1024, system=SYSTEM, tools=tools,
                                                   messages=messages, **llm.claude_extras())
        used += resp.usage.input_tokens + resp.usage.output_tokens
        steps.append({"kind": "model", "stop": resp.stop_reason, "tokens": used})
        messages.append({"role": "assistant", "content": resp.content})
        if resp.stop_reason != "tool_use":
            draft = "".join(b.text for b in resp.content if b.type == "text").strip()
            final, feedback = finish(question, draft, hits, evidence, used_account, checked, steps)
            if feedback is None:
                text = final
                break
            checked = True
            messages.append({"role": "user", "content": feedback})
            continue
        results = []
        for b in (b for b in resp.content if b.type == "tool_use"):
            if b.name in DOC_NAMES and searches >= MAX_SEARCHES:
                out, err, chunks = "Not run: search budget used up. Answer from what you have, or refuse.", True, []
            elif b.name in NEEDS_APPROVAL and not approve(b.name, b.input):
                out, err, chunks = "Not executed: the user declined this payment. Ask what they want instead.", True, []
            else:
                out, err, chunks = run(b.name, b.input, USER_ID)
            searches += b.name in DOC_NAMES
            used_account |= b.name not in DOC_NAMES and not err
            hits.update({c["id"]: c for c in chunks})
            evidence.append(out)
            steps.append({"kind": "tool", "name": b.name, "args": b.input, "result": out[:70]})
            results.append({"type": "tool_result", "tool_use_id": b.id, "content": out, "is_error": err})
        messages.append({"role": "user", "content": results})   # every result, one message
    else:
        steps.append({"kind": "stop", "why": f"step cap ({MAX_STEPS})"})
    cited = cited_ids(text)
    return text, [{**h, "cited": h["id"] in cited} for h in hits.values()], steps


if __name__ == "__main__":
    text, hits, steps = ask_agent(" ".join(sys.argv[1:]) or "My payment PAY-0043 failed. Will you retry it?")
    for s in steps:
        print(" ", s)
    print("bot>", text)
    for h in hits:
        print(f"     {'cited' if h['cited'] else 'seen '} [{h['id']}] {h['heading']}")
