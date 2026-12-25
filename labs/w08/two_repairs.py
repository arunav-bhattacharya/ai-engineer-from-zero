# w08/two_repairs.py: ask the agent one question three times, first as it is, then with two repairs of its checks (Ollama, free)
import re

from rag_agent import agent

QUESTION = "My payment PAY-0043 failed. Will you try it again?"
RULE = re.compile(r"\b(fee|fees|retry|again|limit|late|when|how much|can i)\b", re.I)   # words of a question about a rule
CHECK = ("Does the evidence hold everything needed to answer the question? Do not answer the question. "
         "Reply with one word: ENOUGH, or MISSING and what is missing, in one line.")
old_finish, old_chat = agent.finish, agent.chat


def finish(question, draft, hits, evidence, used_account, checked, steps):
    """Repair 1: a reply about a rule needs a source from the docs. One time, the agent must search for it."""
    cited = [c for c in agent.cited_ids(draft) if "#" in c]
    asked = any(s["kind"] == "rule" for s in steps)
    if RULE.search(question) and used_account and not cited and not asked and agent.REFUSAL not in draft:
        steps.append({"kind": "rule"})
        return None, "This question is about a rule, and your reply cites no doc. Search the policy docs, then answer with the id."
    return old_finish(question, draft, hits, evidence, used_account, checked, steps)


def chat(messages, system=None, **kw):
    """Repair 2: the checker says ENOUGH or MISSING, so its word cannot be the answer to the customer."""
    out = old_chat(messages, system=system, **kw)
    return ("YES " if out.strip().upper().startswith("ENOUGH") else "NO ") + out if system == CHECK else out


def ask(name):
    for _ in range(3):
        text, hits, steps = agent.ask_agent(QUESTION, approve=lambda tool, args: False)
        print(f"{name:9} calls {sum(s['kind'] in ('route', 'model', 'check') for s in steps)}  "
              f"cited {[h['id'] for h in hits if h['cited']]}  {text[:70]!r}")


ask("as it is")
agent.finish, agent.chat, agent.CHECK = finish, chat, CHECK
ask("repaired")
