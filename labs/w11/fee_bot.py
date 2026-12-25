# w11/fee_bot.py: the support bot answers a fee question, first with no document, then with one line of the help docs (local model, free)
from llm import chat

BOT = "You are the support bot of Acme BillPay, a bill payment service. Answer each customer in one short sentence."
LINE = "Help docs: Acme BillPay charges a $15 late fee when a payment arrives after 5 pm Eastern on the due date."
QUESTION = [{"role": "user", "content": "How much is the late fee?"}]   # Acme BillPay is made up, so no model can know its fee

for name, system in (("no document", BOT), ("one line", f"{BOT}\n{LINE}")):
    for _ in range(5):
        print(f"{name:12} {chat(QUESTION, system=system).strip()}", flush=True)
