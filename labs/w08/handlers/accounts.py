# w08/handlers/accounts.py: the code behind the operations with the tag "accounts". Fake data.
def list_bank_accounts(user_id):
    return [{"accountId": "A-1", "bank": "First Bank", "lastFour": "8841"}] if user_id == "u-100" else []
