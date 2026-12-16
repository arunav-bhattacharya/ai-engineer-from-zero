# w08/handlers/payees.py: the code behind the operations with the tag "payees". Fake data.
DIRECTORY = ["City Power", "Metro Water", "Net Co", "North Gas"]


def list_payees(user_id):
    return [{"payee": p} for p in ("City Power", "Metro Water")] if user_id == "u-100" else []


def search_directory(user_id, q):
    return [{"payee": p} for p in DIRECTORY if q.lower() in p.lower()]
