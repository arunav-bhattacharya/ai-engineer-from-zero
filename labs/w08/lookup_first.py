# w08/lookup_first.py: the two steps are known, so code does them: look up the payment, then ask the pipeline (Ollama, free)
import re
import sys

from rag.ask import answer, show
from w08.billpay_tools import run_tool

USER_ID = "u-100"   # from login, never from the message
question = " ".join(sys.argv[1:]) or "My payment PAY-0043 failed. Will you try it again?"

found = re.search(r"PAY-\d+", question)                                              # step 1: the payment, by its id
if found:
    record, error = run_tool("billpay_get_payment_status", {"payment_id": found[0]}, USER_ID)
    print("record>", record)
    if not error:
        question += f"\n\nRecord of this payment, from the account of the customer: {record}"
show(*answer(question))                                                              # step 2: one search, one answer
