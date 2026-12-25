# w04/context_builder.py
# Build a context that fits a token budget, in a good order:
# rules, top docs, a summary of older chat, recent turns, then the question last.
from llm import chat

BUDGET = 1500     # max input tokens we allow for this call (example number)
KEEP_TURNS = 4    # recent messages kept word for word (even, so they start with a user turn)

RULES = ("You are a support assistant for a bill-payment app. Answer only from the docs. "
         "If the docs do not cover the question, say so.")
DOCS = [  # (id, text), most relevant first, as a retriever would return them
    ("late-fees", "A late fee of $30 applies if the minimum payment is not received by the "
                  "due date. One late fee per year can be waived on request."),
    ("autopay", "Autopay runs at 6 a.m. on the chosen date. If that date is a weekend, "
                "it runs on the next business day."),
    ("refunds", "Duplicate payments are refunded to the original account within 5 business days."),
]
HISTORY = [
    {"role": "user", "content": "Hi, I set up autopay last month for my phone bill, ref BP-5521."},
    {"role": "assistant", "content": "Thanks. I see autopay set for the 15th of each month."},
    {"role": "user", "content": "The 15th was a Saturday and nothing ran that day."},
    {"role": "assistant", "content": "Autopay moves to the next business day when the date is a weekend."},
    {"role": "user", "content": "It ran on Monday the 17th, but my bill was due on the 16th."},
    {"role": "assistant", "content": "I understand. That can happen when the due date is a Sunday."},
    {"role": "user", "content": "Now I have a $30 late fee on my statement."},
    {"role": "assistant", "content": "I am sorry about that. Let me check the fee rules."},
]
QUESTION = "Can you remove the late fee? I have never had one before."


def tokens(text):
    return len(text) // 4  # rough: about 4 characters per token in English


def summarize(turns):
    chat_text = "\n".join(f"{t['role']}: {t['content']}" for t in turns)
    ask = ("Summarize this support chat in at most 4 bullets. Keep amounts, dates and "
           "reference numbers exactly as written.\n\n" + chat_text)
    return chat([{"role": "user", "content": ask}])


def build_context(rules, docs, history, question):
    recent, older = history[-KEEP_TURNS:], history[:-KEEP_TURNS]
    summary = summarize(older) if older else ""
    counts = {"rules": tokens(rules), "docs": 0, "summary": tokens(summary),
              "recent": sum(tokens(t["content"]) for t in recent), "question": tokens(question)}
    kept = []
    for doc_id, text in docs:  # add docs in order until the budget is full
        if sum(counts.values()) + tokens(text) > BUDGET:
            break
        kept.append(f'<doc id="{doc_id}">{text}</doc>')
        counts["docs"] += tokens(text)
    system = rules + "\n\n<docs>\n" + "\n".join(kept) + "\n</docs>"
    if summary:
        system += "\n\n<earlier_chat>\n" + summary + "\n</earlier_chat>"
    print("tokens per part:", counts, "total:", sum(counts.values()))
    print(f"{len(kept)}/{len(docs)} docs kept, {len(older)} old turns summarized")
    return system, recent + [{"role": "user", "content": question}]


if __name__ == "__main__":
    system, messages = build_context(RULES, DOCS, HISTORY, QUESTION)
    print(chat(messages, system=system))
