# w04/classifier/tickets.py
# Fake data for a fake bill-payment app. Two lists that must never mix:
# TICKETS is the test set with gold labels. EXAMPLE_POOL is where examples come from.

# Test set. Each row: (id, ticket text, category, priority)
TICKETS = [
    (1, "My payment to the electric company failed with error E102 and the bill is due tomorrow.", "payment_failed", "high"),
    (2, "Your app took my rent payment twice today. I only clicked pay once. Now my account is overdrawn.", "duplicate_charge", "high"),
    (3, "How do I change the date my autopay runs?", "autopay", "low"),
    (4, "I can't log in. The code you text me never arrives.", "account_access", "medium"),
    (5, "What is the convenience fee for paying with a debit card?", "fees", "low"),
    (6, "There is a $600 payment to a phone company I have never used. I did not make this.", "fraud", "high"),
    (7, "Autopay did not run for my internet bill and it is due today.", "autopay", "high"),
    (8, "Your app is great, but please add a dark mode.", "general", "low"),
    (9, "I got a $35 late fee but I paid on the 3rd, before the due date. Please remove it.", "fees", "medium"),
    (10, "My card was declined when I tried to pay my gas bill. The card works everywhere else.", "payment_failed", "medium"),
    (11, "Someone changed the email on my account last night. It wasn't me and now I can't log in.", "fraud", "high"),
    (12, "I forgot my password and the reset link has expired.", "account_access", "medium"),
    (13, "How do I add a second bank account to pay from?", "general", "low"),
    (14, "The same $89.99 phone payment shows twice in my bank account. I only paid once.", "duplicate_charge", "high"),
    (15, "Please cancel autopay for my phone bill. I switched providers.", "autopay", "low"),
    (16, "My payment has said 'processing' for 5 days and the biller says they never got it.", "payment_failed", "medium"),
    (17, "I'm locked out after too many tries and my mortgage payment is due tomorrow.", "account_access", "high"),
    (18, "Can I get a paper statement mailed to me each month?", "general", "low"),
    (19, "The late fee shows up two times on my statement for the same bill. Please remove the extra one.", "fees", "medium"),
    (20, "I got an email saying my payment failed, asking me to confirm my card number on a link. Is this you?", "fraud", "high"),
]

# Example pool, written from the rules: two per category. (ticket, category, priority, reason)
EXAMPLE_POOL = [
    ("The pay button shows 'error 500' for my water bill, and it is due in two days.", "payment_failed", "high", "Payment errors and the bill is due within 2 days."),
    ("My bank says the payment to my gas company bounced back last week.", "payment_failed", "medium", "Payment was returned and needs follow-up."),
    ("I see two identical $120 payments to my water company from this morning.", "duplicate_charge", "high", "The same bill payment was taken twice."),
    ("My insurance bill was paid twice last month and I am still waiting for the extra money.", "duplicate_charge", "high", "A payment was taken twice and not yet returned."),
    ("My autopay paid last month's amount instead of the new bill amount.", "autopay", "medium", "Autopay used the wrong amount and needs a fix."),
    ("Can autopay pay the full statement balance instead of the minimum?", "autopay", "low", "Question about autopay settings."),
    ("How do I turn on two-step login?", "account_access", "low", "How-to question about login."),
    ("The app says my account is disabled and I cannot sign in.", "account_access", "medium", "Customer cannot sign in."),
    ("You charged me a returned-payment fee, but my bank says the payment went through.", "fees", "medium", "Customer disputes a fee."),
    ("Is there a fee to pay a bill on the same day?", "fees", "low", "Question about fees."),
    ("There is a bill payment to a company I have never heard of. I did not set this up.", "fraud", "high", "Customer did not make this payment."),
    ("Someone called saying they were from your app and asked for my login code.", "fraud", "high", "Scam attempt by phone."),
    ("Do you support paying bills in other currencies?", "general", "low", "Feature question."),
    ("Your new app update makes the text too small to read.", "general", "low", "Feedback about the app."),
]
