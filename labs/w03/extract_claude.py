# w03/extract_claude.py: a typed object with messages.parse of the Claude SDK
#   uv run python w03/extract_claude.py                       # the local model: no key, no cost
#   LLM_PROVIDER=claude uv run python w03/extract_claude.py   # the paid API: your choice
# Measured with Ollama 0.40.22: its Messages API ignores the schema, so the local run ends in the except branch.
from pydantic import ValidationError

import llm
from w03.payment_schema import MESSAGE, PaymentRequest  # the folder of the labs is on the import path

client = llm.claude_client()  # the Claude SDK, on the local model or on the paid API

try:
    resp = client.messages.parse(
        model=llm.claude_model(),
        max_tokens=1024,  # room for the full JSON object (and for thinking on the paid API)
        system="Extract the payment request from the customer message.",
        messages=[{"role": "user", "content": MESSAGE}],
        output_format=PaymentRequest,  # the SDK sends this class as a JSON schema in output_config.format
        **llm.claude_extras(),  # on the local model: no thinking step
    )
except ValidationError as e:
    # parse() validates at once. A cut reply, a refusal in text, or a server that ignores the schema comes here.
    start = str(e.errors()[0]["input"])[:60]
    raise SystemExit(f"Reply did not match the schema ({e.error_count()} error). The reply starts with: {start!r}")

if resp.stop_reason != "end_turn" or resp.parsed_output is None:
    raise SystemExit(f"No usable output: stop_reason={resp.stop_reason}")

req = resp.parsed_output  # a PaymentRequest object that Pydantic checked
print(req)
print(f"intent={req.intent} amount={req.amount} date={req.pay_date}")
