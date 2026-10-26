# w02/history_growth.py
# How many input tokens a chat sends as it grows. No model call needed.
SYSTEM_TOKENS = 500    # system prompt size
USER_TOKENS = 60       # average user message
REPLY_TOKENS = 250     # average model reply
TURNS = 20

total_input = 0
for turn in range(1, TURNS + 1):
    history = (turn - 1) * (USER_TOKENS + REPLY_TOKENS)   # every earlier turn is resent
    sent = SYSTEM_TOKENS + history + USER_TOKENS
    total_input += sent
    if turn == 1 or turn % 5 == 0:
        print(f"turn {turn:2d}: sends {sent:6,} input tokens")

print(f"\ninput tokens over {TURNS} turns: {total_input:,}")
print(f"if each turn sent only its own message: {TURNS * (SYSTEM_TOKENS + USER_TOKENS):,}")
