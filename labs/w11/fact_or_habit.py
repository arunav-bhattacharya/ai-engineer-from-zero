# w11/fact_or_habit.py
# Facts versus habits, on the local model. A fact the model cannot know gets invented;
# put it in the prompt (as RAG would) and the answer is right. A habit, like a fixed label set,
# is what a fine-tune would teach.
from llm import chat

DOC = "Docs: Acme BillPay charges a $15 late fee when a payment arrives after 5 pm Eastern on the due date."
QUESTION = "What is the late fee at Acme BillPay? One sentence."   # Acme BillPay is made up

print("1. no docs:  ", chat([{"role": "user", "content": QUESTION}]).strip())
print("2. with docs:", chat([{"role": "user", "content": f"{DOC}\n\n{QUESTION}"}]).strip())
print("3. habit?    ", chat([{"role": "user", "content": "Label this message: 'Stop my water payment.'"}]).strip())
