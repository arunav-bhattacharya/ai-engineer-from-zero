# w08/handlers/autopay.py: the code behind the operations with the tag "autopay". Fake data, in memory.
AUTOPAY = {"u-100": {"City Power": True, "Metro Water": False}}


def get_autopay(user_id):
    return [{"payee": p, "enabled": on} for p, on in AUTOPAY.get(user_id, {}).items()]


def set_autopay(user_id, payee, enabled):
    if payee not in AUTOPAY.get(user_id, {}):
        raise ValueError(f"No payee '{payee}'. Use one of: {', '.join(AUTOPAY.get(user_id, {}))}.")
    AUTOPAY[user_id][payee] = enabled
    return {"payee": payee, "enabled": enabled}


def list_autopay_runs(user_id):
    return [{"paymentId": "PAY-0042", "payee": "City Power", "amountUsd": 84.20}] if user_id == "u-100" else []
