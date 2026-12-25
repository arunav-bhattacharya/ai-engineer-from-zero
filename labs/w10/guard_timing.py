# w10/guard_timing.py: how much does each guardrail layer cost? Code checks versus one model call.
# Run: uv run python w10/guard_timing.py
import time

from w10.guards import check_input, on_topic

QUESTION = "When does AutoPay run?"

t0 = time.perf_counter()
for _ in range(10_000):
    check_input(QUESTION)
code_ms = (time.perf_counter() - t0) * 1000 / 10_000

t0 = time.perf_counter()
on_topic(QUESTION)
model_ms = (time.perf_counter() - t0) * 1000

print(f"layer 1, code checks:  {code_ms:.4f} ms per call")
print(f"layer 2, model check:  {model_ms:.0f} ms per call  (about {model_ms / code_ms:,.0f} times slower)")
