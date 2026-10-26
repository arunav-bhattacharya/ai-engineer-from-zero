# w10/recall_w8.py: two Week 8 safety nets from memory: an idempotency key and a turn cap.
# Run: uv run python w10/recall_w8.py
done = {}                                    # idempotency key -> the first result


def schedule_payment(key, payee, amount):
    if key in done:                          # a retry with the same key returns the first result
        return done[key] + " (repeat, no new payment)"
    done[key] = f"scheduled {amount} to {payee}"
    return done[key]


print(schedule_payment("wf-42-pay", "ELECTRIC-CO", 120))
print(schedule_payment("wf-42-pay", "ELECTRIC-CO", 120))   # the timeout retry

MAX_TURNS = 5
for turn in range(1, 100):                   # a confused agent that never says it is done
    if turn > MAX_TURNS:
        print(f"stopped after {MAX_TURNS} turns")
        break
