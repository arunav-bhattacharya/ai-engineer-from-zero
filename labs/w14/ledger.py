# w14/ledger.py: a progressive-spec drill, levels 1 to 3. Each level adds rules to the same class.
# Run: uv run python w14/ledger.py   (it runs the tests at the bottom). Levels 4 and 5 are a stretch drill:
#   Level 4: two clients may pay the same bill at the same moment. Write a test that calls pay() from
#            several threads, then make pay() safe with a lock, so a bill never drops below zero.
#   Level 5: a bank may return a payment. Add returned(key): it adds the amount back to the bill and
#            charges a $25 returned-payment fee once, even if the same return is reported twice.
from datetime import date


class LedgerError(Exception):
    pass


class Ledger:
    def __init__(self):
        self.due = {}          # bill_id -> cents still owed
        self.by_key = {}       # idempotency key -> (request, result)
        self.scheduled = {}    # key -> (on_date, bill_id, cents)

    # Level 1: bills and payments, with every rule checked.
    def add_bill(self, bill_id, cents):
        if bill_id in self.due or cents <= 0:
            raise LedgerError(f"bad bill {bill_id}")
        self.due[bill_id] = cents

    def _apply(self, bill_id, cents):
        if bill_id not in self.due:
            raise LedgerError(f"unknown bill {bill_id}")
        if not 0 < cents <= self.due[bill_id]:
            raise LedgerError(f"amount {cents} is not in 1..{self.due[bill_id]}")
        self.due[bill_id] -= cents
        return self.due[bill_id]

    # Level 2: the same key again returns the first result. A key reused for another request fails.
    def pay(self, bill_id, cents, key):
        request = (bill_id, cents)
        if key in self.by_key:
            first, result = self.by_key[key]
            if first != request:
                raise LedgerError(f"key {key} was used for a different payment")
            return result
        result = self._apply(bill_id, cents)
        self.by_key[key] = (request, result)
        return result

    # Level 3: scheduled payments run in date order, and can be cancelled before they run.
    def schedule(self, bill_id, cents, on_date, key):
        if bill_id not in self.due:
            raise LedgerError(f"unknown bill {bill_id}")
        self.scheduled.setdefault(key, (on_date, bill_id, cents))

    def cancel(self, key):
        return self.scheduled.pop(key, None) is not None

    def run_due(self, today):
        ran = []
        for key, (on_date, bill_id, cents) in sorted(self.scheduled.items(), key=lambda kv: kv[1][0]):
            if on_date <= today:
                del self.scheduled[key]
                try:
                    self.pay(bill_id, cents, key)
                    ran.append(key)
                except LedgerError as e:
                    ran.append(f"{key} failed: {e}")
        return ran


def fails(fn, *args):
    try:
        fn(*args)
    except LedgerError:
        return True
    return False


if __name__ == "__main__":
    book = Ledger()
    book.add_bill("BILL-1", 10_000)
    assert book.pay("BILL-1", 2_500, "k1") == 7_500
    assert book.pay("BILL-1", 2_500, "k1") == 7_500          # a retry: no second charge
    assert fails(book.pay, "BILL-9", 100, "k2") and fails(book.pay, "BILL-1", 0, "k3")
    assert fails(book.pay, "BILL-1", 99_999, "k4") and fails(book.pay, "BILL-1", 100, "k1")
    book.schedule("BILL-1", 1_000, date(2027, 2, 1), "s1")
    book.schedule("BILL-1", 500, date(2027, 1, 30), "s2")
    book.schedule("BILL-1", 700, date(2027, 2, 5), "s3")
    assert book.cancel("s3") and not book.cancel("s3")
    assert book.run_due(date(2027, 2, 1)) == ["s2", "s1"]
    assert book.due["BILL-1"] == 6_000 and not book.scheduled
    print("levels 1 to 3: all tests pass")
