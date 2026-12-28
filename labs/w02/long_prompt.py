# w02/long_prompt.py
# The same question with nine help pages and with two. How long does the model read before the first word?
import statistics
import time

import httpx

PAGES = {   # short help pages of an invented app that pays bills
    "autopay": "Go to Settings > AutoPay and pick a bank account. AutoPay runs 2 days before the due date. "
               "Turn it off at least 3 days before the due date. If you turn it off later, it can still run.",
    "cutoff-times": "Payments made before 8 pm Eastern on a business day post the same day. Later payments post "
                    "the next business day. Your available credit can take 3 business days to update.",
    "failed-payments": "Your bank can return a payment for low funds, a closed account or an expired card. We do not "
                       "retry a returned payment. Fix the payment method, then make a new payment.",
    "late-fees": "If the minimum due has not posted by the due date, we charge a late fee of $30. You can ask us to "
                 "waive one late fee every 12 months. Go to Help > Fees > Request a waiver.",
    "payment-methods": "Pay from a US checking account for free, or with a debit card for $3. To replace an expired "
                       "card, go to Settings > Payment methods, remove the old card and add the new one.",
    "scheduled-payments": "You can schedule a payment up to 60 days ahead. Edit or cancel it in Activity > Scheduled "
                          "until 8 pm Eastern on the business day before it runs. The limit is $10,000.",
    "security": "The app shows only the last 4 digits of your card. A new device needs a one-time code. If you see a "
                "payment that you did not make, lock your card in Settings > Security and call support.",
    "disputes": "If you do not recognize a charge, open a dispute in Activity > Charges within 60 days. Add photos. "
                "You do not have to pay the disputed amount while we review it.",
    "statements": "A new statement comes each month in Activity > Statements. You can download it as a PDF. We keep "
                  "statements for 7 years. For paper statements, go to Settings > Mail.",
}
QUESTION = "The card was declined because it had expired. What can I do now?"


def read_time(names):
    """Send the pages and the question. Return the prompt tokens and the seconds that the model needs to read them."""
    pages = "\n\n".join(f"<doc>\n{PAGES[name]}\n</doc>" for name in names)
    prompt = f"Request {time.time_ns()}\n{pages}\n\n{QUESTION}"   # a new first line, so no cache can help
    body = {"model": "qwen3.5:4b", "messages": [{"role": "user", "content": prompt}], "think": False,
            "stream": False, "options": {"num_predict": 1}}       # one token is enough: we time the reading only
    reply = httpx.post("http://localhost:11434/api/chat", json=body, timeout=300).raise_for_status().json()
    return reply["prompt_eval_count"], reply["prompt_eval_duration"] / 1e9


for names in (list(PAGES), ["failed-payments", "payment-methods"]):
    runs = [read_time(names) for _ in range(3)]
    print(f"{len(names)} pages   {runs[0][0]:4} tokens   read: {statistics.median(s for _, s in runs):.1f} s")
