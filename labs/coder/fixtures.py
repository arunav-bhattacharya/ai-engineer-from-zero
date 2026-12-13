# coder/fixtures.py
"""Six small fixture tasks for the coding agent (w09d12). Each one is a tiny repo: one source file with a bug,
one test file that fails, and a task line. sandbox.make() writes a fresh copy for each run. Fake data only."""

TASKS = {
    "late-fee": {
        "task": "late_fee() must charge 2% of the amount, rounded half up to the cent.",
        "src": {"billing.py": "def late_fee(amount_cents):\n    return int(amount_cents * 0.02)\n"},
        "tests": {"test_billing.py": "from billing import late_fee\n\ndef test_rounds_half_up():\n    assert late_fee(8425) == 169\n\ndef test_zero():\n    assert late_fee(0) == 0\n"},
    },
    "parse-due": {
        "task": "parse_due() reads dates as YEAR-MONTH-DAY.",
        "src": {"billing.py": "from datetime import date\n\ndef parse_due(text):\n    y, d, m = (int(p) for p in text.split('-'))\n    return date(y, m, d)\n"},
        "tests": {"test_billing.py": "from datetime import date\nfrom billing import parse_due\n\ndef test_month_then_day():\n    assert parse_due('2026-12-05') == date(2026, 12, 5)\n"},
    },
    "format-cents": {
        "task": "money() shows cents as dollars with a thousands comma: 123456 -> $1,234.56.",
        "src": {"billing.py": "def money(cents):\n    return f'${cents // 100}.{cents % 100:02d}'\n"},
        "tests": {"test_billing.py": "from billing import money\n\ndef test_comma():\n    assert money(123456) == '$1,234.56'\n\ndef test_small():\n    assert money(5) == '$0.05'\n"},
    },
    "dedupe-payees": {
        "task": "payees() drops repeated names, ignoring case, and keeps the first spelling.",
        "src": {"billing.py": "def payees(names):\n    return list(dict.fromkeys(names))\n"},
        "tests": {"test_billing.py": "from billing import payees\n\ndef test_case():\n    assert payees(['City Power', 'city power', 'Aqua']) == ['City Power', 'Aqua']\n"},
    },
    "sort-due": {
        "task": "due_order() sorts bills by due date, then by amount, largest first.",
        "src": {"billing.py": "def due_order(bills):\n    return sorted(bills, key=lambda b: b['due'])\n"},
        "tests": {"test_billing.py": "from billing import due_order\n\ndef test_ties():\n    bills = [{'due': '2026-12-05', 'cents': 100}, {'due': '2026-12-05', 'cents': 900}, {'due': '2026-12-01', 'cents': 5}]\n    assert [b['cents'] for b in due_order(bills)] == [5, 900, 100]\n"},
    },
    "validate-amount": {
        "task": "check_amount() refuses zero, negative and over-limit amounts (limit $10,000.00).",
        "src": {"billing.py": "LIMIT = 1_000_000\n\ndef check_amount(cents):\n    return cents >= 0\n"},
        "tests": {"test_billing.py": "from billing import check_amount\n\ndef test_bounds():\n    assert [check_amount(c) for c in (0, -5, 1, 1_000_000, 1_000_001)] == [False, False, True, True, False]\n"},
    },
}
