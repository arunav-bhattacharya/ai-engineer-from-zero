# w08/call_by_hand.py: you play the model. A tool call is only data, and your code runs it. No model.
import json

from bills import DESCRIPTION, NAME, PARAMETERS, run_tool

print("The model sees only this:")
print(json.dumps({"name": NAME, "description": DESCRIPTION, "input_schema": PARAMETERS}, indent=1))

# A model sends back something like this. Change the name or the ID, then run the file again.
call = {"type": "tool_use", "id": "toolu_by_hand", "name": "get_bill", "input": {"bill_id": "BILL-1001"}}

text, is_error = run_tool(call["name"], call["input"])
print("\nYour code ran it. This goes back to the model:")
print(json.dumps({"type": "tool_result", "tool_use_id": call["id"], "content": text, "is_error": is_error}, indent=1))
