# pya/bills_report.py: load bills from JSON, group them, sort them, print a report (pyd2)
import json
from pathlib import Path

DATA = Path(__file__).parent / "data" / "bills.json"

bills = json.loads(DATA.read_text())           # a list of dicts
print(f"{len(bills)} bills loaded")

open_bills = [b for b in bills if b["status"] != "paid"]
total_open = sum(b["amount"] for b in open_bills)
print(f"open: {len(open_bills)}, total ${total_open:,.2f}")

by_biller = {}
for b in bills:
    by_biller[b["biller"]] = by_biller.get(b["biller"], 0) + b["amount"]

for biller, total in sorted(by_biller.items(), key=lambda kv: kv[1], reverse=True):
    print(f"{biller:<10}{total:>10,.2f}")

latest = max(bills, key=lambda b: b["due"])    # ISO dates sort correctly as text
print("latest due:", latest["id"], latest["due"])
