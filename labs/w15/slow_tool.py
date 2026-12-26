# w15/slow_tool.py: what the model reads when a tool hangs, or says ok with no data. No model, no network.
import time

from longcase.harness import guarded

state = {"seen": [], "repeats": 0, "trace": []}
hangs = guarded(lambda name, args: time.sleep(2), state, 0.2)
empty = guarded(lambda name, args: ('{"id": "BILL-702", "status": "ok"}', False), state, 0.2)
print(hangs("get_bill", {"bill_id": "BILL-702"})[0])
print(empty("get_bill", {"bill_id": "BILL-702"})[0])
