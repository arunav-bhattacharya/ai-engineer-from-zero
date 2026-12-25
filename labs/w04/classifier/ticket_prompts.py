# w04/classifier/ticket_prompts.py
# Three prompts with the same rules. Only the examples change. NAMES is the weak start: labels without rules.
import json
import math
from llm import embed
from w04.classifier.tickets import EXAMPLE_POOL

CATEGORIES = ["payment_failed", "duplicate_charge", "autopay", "account_access", "fees", "fraud", "general"]
PRIORITIES = ["high", "medium", "low"]

RULES = """You classify support tickets for a bill-payment app.
Pick exactly one category and one priority for each ticket.

Categories:
- payment_failed: a payment was declined, showed an error, or never reached the biller
- duplicate_charge: one bill payment was taken more than once
- autopay: setting up, changing, cancelling, or a problem with automatic payments
- account_access: login, password, codes, or a locked account
- fees: questions about fees, or disputes about fees charged
- fraud: activity the customer did not make or allow, or a scam attempt
- general: anything else
If a ticket fits fraud and another category, choose fraud, because a missed fraud case costs the customer money.

Priority:
- high: fraud or a scam, a payment taken twice or without the customer's action, or a bill at risk of being missed within 2 days
- medium: a problem that needs our action, such as a failed payment, a fee dispute or a login problem, with no bill at risk in the next 2 days
- low: a question, a how-to, a simple change request, or feedback

Reply with JSON only, no other text:
{"category": "<category>", "priority": "<priority>", "reason": "<under 15 words>"}"""

NAMES = """You sort support tickets for a bill-payment app. Give each ticket one category and one priority.
Categories: """ + ", ".join(CATEGORIES) + """
Priorities: high, medium, low
Reply with JSON only: {"category": "...", "priority": "...", "reason": "<under 15 words>"}"""

FIXED = EXAMPLE_POOL[::2]  # one hand-picked example per category, 7 in all


def examples_block(examples):
    shots = []
    for text, category, priority, reason in examples:
        answer = json.dumps({"category": category, "priority": priority, "reason": reason})
        shots.append(f"<example>\n<ticket>{text}</ticket>\n<answer>{answer}</answer>\n</example>")
    return "<examples>\n" + "\n".join(shots) + "\n</examples>"


def names_only(ticket):
    return NAMES, [{"role": "user", "content": f"<ticket>{ticket}</ticket>"}]


def zero_shot(ticket):
    return RULES, [{"role": "user", "content": f"<ticket>{ticket}</ticket>"}]


def fixed_few_shot(ticket):
    # The same examples on every call, so they belong in the fixed system prompt.
    return RULES + "\n\n" + examples_block(FIXED), [{"role": "user", "content": f"<ticket>{ticket}</ticket>"}]


def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    return dot / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


_pool_vectors = []


def retrieved_few_shot(ticket, k=4):
    """Pick the k pool examples most like this ticket. Needs nomic-embed-text in Ollama (w00s)."""
    if not _pool_vectors:  # embed the pool once, on first use
        _pool_vectors.extend(embed([row[0] for row in EXAMPLE_POOL]))
    [query] = embed([ticket])
    ranked = sorted(zip(EXAMPLE_POOL, _pool_vectors), key=lambda pair: cosine(query, pair[1]), reverse=True)
    closest = [row for row, _ in ranked[:k]]
    # These examples change per ticket, so they go after the fixed rules. The cached prefix stays the same.
    user = examples_block(closest) + f"\n\n<ticket>{ticket}</ticket>"
    return RULES, [{"role": "user", "content": user}]


PROMPTS = {"names-v0": names_only, "zero-v1": zero_shot, "fixed-v1": fixed_few_shot, "retrieved-v1": retrieved_few_shot}
