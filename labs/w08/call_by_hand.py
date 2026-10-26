# w08/call_by_hand.py: play the model yourself. A tool call is only data, and your code runs it. No model.
import json

from bills import DESCRIPTION, NAME, PARAMETERS, get_bill

print("The model sees only this:")
print(json.dumps({"name": NAME, "description": DESCRIPTION, "input_schema": PARAMETERS}, indent=1))

# This is what a model sends back. Edit the name or the ID, then run the file again.
call = {"type": "tool_use", "id": "toolu_by_hand", "name": "get_bill", "input": {"bill_id": "BILL-1001"}}

TOOLS = {"get_bill": get_bill}   # your code decides which names can run
result = TOOLS[call["name"]](**call["input"])
print("\nYour code ran it. This goes back to the model:")
print(json.dumps({"type": "tool_result", "tool_use_id": call["id"], "content": result}, indent=1))
