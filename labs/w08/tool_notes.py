# w08/tool_notes.py: a description for the model, for each operation that becomes a tool. It replaces the summary.
NOTES = {
    "listBills": "Find the user's bills by payee name, with the amount due and the due date. Use it when the user "
                 "names a company, such as 'my water bill', or asks what they owe. Use status UNPAID for open bills.",
    "getBill": "Get one bill by its ID, such as BILL-1001: payee, amount due, due date. Use it when the user gives a bill ID.",
    "listPayments": "List the user's payments, past and planned. Use it when the user asks about payments and gives no payment ID.",
    "getPayment": "Get the status of one payment by its ID, such as PAY-0042: SCHEDULED, POSTED or FAILED, with the "
                  "reason. Use it when the user asks if a payment went through.",
    "getReceipt": "Get the confirmation number of one posted payment. Use it only when the user asks for a receipt or a confirmation number.",
    "createPayment": "Pay one bill, one time, on one date. Needs the bill ID, the amount and the date. The app asks the "
                     "user to approve. For automatic payment each month, use setAutopay.",
    "cancelPayment": "Stop one payment that is still SCHEDULED, by its ID. It does not return money that is already paid.",
    "getAutopay": "Read if automatic monthly payment is on or off for each payee. It changes nothing.",
    "setAutopay": "Turn automatic monthly payment on or off for one payee. Use it when the user wants a bill paid by itself each month.",
    "listAutopayRuns": "List the payments that autopay made in the past. Use it only for questions about past automatic payments.",
    "listPayees": "List the companies that the user already pays. It has no amounts.",
    "searchDirectory": "Search all companies that BillPay can pay. Use it when the user asks if a new company is available.",
    "listReminders": "List the reminders that the user has set. It changes nothing.",
    "createReminder": "Set a reminder for one bill on one date. It does not pay the bill.",
    "listBankAccounts": "List the user's bank accounts: bank name and last four digits.",
    "getUser": "Get the user's profile: name and email.",
}
