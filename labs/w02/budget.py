# w02/budget.py
# How many case notes fit in the window? Reserve the reply first, then fill what is left.
WINDOWS = [4096, 32768]
SYSTEM = 600          # tokens for the system prompt
QUESTION = 80
REPLY_RESERVE = 500   # room kept for the reply
NOTE_TOKENS = 450     # one case note
NOTES = 12
MARGIN = 0.10   # keep 10% spare, because your count and the server's count can differ

for window in WINDOWS:
    left = window - REPLY_RESERVE - SYSTEM - QUESTION
    fits = int(left * (1 - MARGIN)) // NOTE_TOKENS
    send = min(fits, NOTES)
    print(f"window {window:6,}: {left:6,} tokens left for notes -> send {send} of {NOTES} notes, "
          f"about {SYSTEM + QUESTION + send * NOTE_TOKENS:,} input tokens")
