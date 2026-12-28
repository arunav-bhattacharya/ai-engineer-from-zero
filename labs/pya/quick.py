# pya/quick.py: the quick script of the video. It adds up the settled payments, and checks nothing.
import json

rows = json.load(open("pya/project/payments.json"))
total = sum(float(r["amount"]) for r in rows if r["status"] == "settled")
print("settled total:", total)
