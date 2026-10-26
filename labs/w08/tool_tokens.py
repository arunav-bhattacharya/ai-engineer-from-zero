# w08/tool_tokens.py: what do tool definitions add to every call? Claude's token counter is free to call.
import anthropic
from good_tools import FIND_BILLS

client = anthropic.Anthropic()   # needs ANTHROPIC_API_KEY, but counting tokens costs nothing
ASK = [{"role": "user", "content": "What do I owe City Power?"}]

for n in (0, 1, 10, 30):
    tools = [{**FIND_BILLS, "name": f"billpay_find_bills_{i}"} for i in range(n)]   # n copies, new names
    extra = {"tools": tools} if tools else {}
    count = client.messages.count_tokens(model="claude-haiku-5-5", messages=ASK, **extra).input_tokens
    print(f"{n:2} tools: {count:6,} input tokens, sent again on every call of a run")
