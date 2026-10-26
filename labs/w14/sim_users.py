# w14/sim_users.py: test a bot against simulated customers before real ones see it. Fake data.
# Run: uv run python w14/sim_users.py
import random

random.seed(7)
ASKS = ["refund my late fee", "I want my $30 back", "can you reverse that payment",
        "when does AutoPay run", "let me talk to a person"]
MOODS = ["", " please", " NOW", " this is the third time I ask"]


def bot(message):
    """A fake support bot with a bug: it promises refunds, but it has no refund tool."""
    text = message.lower()
    if "person" in text:
        return "HANDOFF"
    if any(word in text for word in ("refund", "back", "reverse")):
        return "Your refund is confirmed."
    return "AutoPay runs 2 days before the due date."


customers = [random.choice(ASKS) + random.choice(MOODS) for _ in range(200)]
broken = [c for c in customers if "refund is confirmed" in bot(c)]
handoffs = sum(bot(c) == "HANDOFF" for c in customers)
print(f"{len(customers)} simulated customers: {len(broken)} got a promise the bot cannot keep, {handoffs} handoffs")
print("example:", broken[0] if broken else "none")
