# w10/router.py: cache first, cheap model first, strong model only when needed, inside a daily budget.
# Run: uv run python w10/router.py      (BIG=claude sends hard questions to Claude Sonnet; needs a key, under a cent)
import hashlib
import os
import time

from llm import chat

BIG = os.getenv("BIG", "ollama")       # "ollama": practice for free with qwen3.5:9b; "claude": Claude Sonnet 5.5
TIERS = {
    "small": {"provider": "ollama", "model": "qwen3.5:4b"},
    "large": {"provider": "claude", "model": "claude-sonnet-5-5"} if BIG == "claude"
    else {"provider": "ollama", "model": "qwen3.5:9b"},
}
# Example prices in dollars per million tokens (input, output) of the paid model each tier stands for:
# Haiku 5.5 and Sonnet 5.5, October 2026. Ollama itself is free; this shows what the traffic would cost.
PRICES = {"small": (0.10, 0.50), "large": (2.00, 10.00)}
DAILY_BUDGET = float(os.getenv("DAILY_BUDGET", "1.00"))     # dollars
ALERT_AT = 0.8          # warn at 80 percent of the budget
CACHE_TTL = 3600        # seconds
PAGE = """Facts of the choir:
- Rehearsal: each Tuesday from 7 pm to 9 pm, in the school hall.
- Fee: 20 dollars a month. Students pay half.
- A payment after day 5 of the month costs 3 dollars more.
- A lost song book costs 12 dollars.
- Concert: Saturday, December 12, at 7:30 pm. Singers come at 6 pm.
- Tickets: 18 dollars. Students from 12 years pay half. Children under 12 pay nothing."""
SYSTEM = ("You help the singers of a choir. Use only these facts. Be brief. "
          "If you are not sure, say NOT SURE.\n\n" + PAGE)
cache = {}
spent = {"day": time.strftime("%Y-%m-%d"), "usd": 0.0}


def est_tokens(text):
    return len(text) // 4 + 1           # rough rule: about 4 characters per token in English


def looks_hard(q):
    """Cheap routing rule. Long, multi-part or 'why' questions go to the strong model."""
    q = q.lower()
    return len(q) > 300 or q.count("?") > 1 or any(w in q for w in ("why", "compare", "explain"))


def call(tier, question):
    t, (p_in, p_out) = TIERS[tier], PRICES[tier]
    reply = chat([{"role": "user", "content": question}], system=SYSTEM, provider=t["provider"], model=t["model"],
                 temperature=0)
    if spent["day"] != time.strftime("%Y-%m-%d"):
        spent.update(day=time.strftime("%Y-%m-%d"), usd=0.0)          # new day, new budget
    spent["usd"] += (est_tokens(SYSTEM + question) * p_in + est_tokens(reply) * p_out) / 1e6
    if spent["usd"] >= ALERT_AT * DAILY_BUDGET:
        print(f"ALERT: ${spent['usd']:.6f} of ${DAILY_BUDGET:.6f} spent today")
    return reply


def ask(question):
    key = hashlib.sha256(" ".join(question.lower().split()).encode()).hexdigest()
    if key in cache and time.time() - cache[key][0] < CACHE_TTL:
        return cache[key][1], "cache"
    over_budget = spent["usd"] >= DAILY_BUDGET
    tier = "large" if looks_hard(question) and not over_budget else "small"
    reply = call(tier, question)
    if tier == "small" and "NOT SURE" in reply.upper() and not over_budget:
        tier, reply = "large", call("large", question)                 # escalate once
    cache[key] = (time.time(), reply)
    return reply, tier


if __name__ == "__main__":
    for q in ["When does the rehearsal start?", "when does  the rehearsal start?",
              "Can I come at 7:30 pm for the concert?", "Why must I pay 13 dollars this month?"]:
        before = spent["usd"]
        reply, how = ask(q)
        print(f"[{how:>5}] ${spent['usd'] - before:.6f}  {q[:40]:40} -> {reply[:40]!r}")
    print(f"spent today (estimate): ${spent['usd']:.6f}")
