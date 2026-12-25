# w10/recall_w8.py: three agent safety nets from memory: an idempotency key, the amount left, and a turn cap.
# Run: uv run python w10/recall_w8.py
done = {}                                    # idempotency key -> the first result
left = {"BILL-1001": 120.00}                 # the amount still due on each bill


def schedule_payment(key, bill, amount):
    if key in done:                          # a retry with the same key returns the first result
        return done[key] + " (repeat, no new payment)"
    if amount > left.get(bill, 0):           # a repeat with a new key still finds nothing left to pay
        return f"refused: {bill} has ${left.get(bill, 0):.2f} left"
    left[bill] -= amount
    done[key] = f"scheduled ${amount:.2f} for {bill}"
    return done[key]


print(schedule_payment("wf-42-pay", "BILL-1001", 120))
print(schedule_payment("wf-42-pay", "BILL-1001", 120))     # the timeout retry: the same key
print(schedule_payment("wf-43-pay", "BILL-1001", 120))     # a new request on another date: a new key

MAX_TURNS = 5
for turn in range(1, 100):                   # a confused agent that never says it is done
    if turn > MAX_TURNS:
        print(f"stopped after {MAX_TURNS} turns")
        break
