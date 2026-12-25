# w09/hidden_tool.py
"""A handoff in a framework is one more tool with a text that you did not write. What does this text do? (Ollama, free)
The default text is the one of the OpenAI Agents SDK, for an agent with the name "Refunds".
Run: uv run python w09/hidden_tool.py        with -v at the end, it prints each wrong pick.
"""
import sys

from openai import OpenAI

import llm

DEFAULT = "Handoff to the Refunds agent to handle the request. "
WRITTEN = DEFAULT + "Only when the user asks for money back. All questions about a bill stay here."
CLEAR = ["How much is BILL-1001?", "Why is BILL-1001 so high?", "BILL-1001 looks wrong. Can you check it?",
         "When is BILL-1001 due?", "I do not understand BILL-1001.", "Is BILL-1001 paid?",
         "I think BILL-1001 has a mistake.", "Is there a late fee on BILL-1001?",
         "My neighbor pays less. Is BILL-1001 correct?", "What is BILL-1001 for?"]
COMPLAINTS = ["I think you charged me two times for BILL-1001.", "BILL-1001 is too high. I want to complain.",
              "I already paid BILL-1001. Why is it open?", "BILL-1001 has a wrong amount. Please repair it.",
              "I canceled my contract. Why do I get BILL-1001?", "BILL-1001 is not my bill.",
              "You took too much for BILL-1001.", "The price on BILL-1001 is wrong.",
              "I do not agree with BILL-1001.", "I paid BILL-1001 too early. What now?"]


def tool(name, description, **fields):
    return {"type": "function", "function": {"name": name, "description": description, "parameters": {
        "type": "object", "properties": {k: {"type": "string", "description": v} for k, v in fields.items()},
        "required": list(fields)}}}


GET_BILL = tool("get_bill", "Look up one bill by its ID.", bill_id="The bill ID, such as BILL-1001.")
CASES = {"your loop, one tool": [GET_BILL],
         "handoff, default text": [GET_BILL, tool("transfer_to_refunds", DEFAULT)],
         "handoff, your own text": [GET_BILL, tool("transfer_to_refunds", WRITTEN)]}
client = OpenAI(base_url=llm.local_url(), api_key="ollama")

for group, questions in (("clear questions", CLEAR), ("complaints", COMPLAINTS)):
    print(group)
    for label, tools in CASES.items():
        picks, tokens = [], 0
        for question in questions * 2:
            reply = client.chat.completions.create(model="qwen3.5:4b", tools=tools, reasoning_effort="none", messages=[
                {"role": "system", "content": "You answer questions about bills."},
                {"role": "user", "content": question}])
            calls = reply.choices[0].message.tool_calls
            picks.append(calls[0].function.name if calls else "no tool")
            tokens = reply.usage.prompt_tokens
            if "-v" in sys.argv and picks[-1] != "get_bill":
                print(f"      {picks[-1]}: {question}")
        print(f"   {label:24} get_bill {picks.count('get_bill'):2} of {len(picks)}, "
              f"handed off {picks.count('transfer_to_refunds'):2}, {tokens} tokens in the last request")
