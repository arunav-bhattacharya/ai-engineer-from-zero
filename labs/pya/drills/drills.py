# pya/drills/drills.py: 30 short drills (pyd6), and 4 extra ones at the end. Type each body by hand; do not paste.
# One drill:   uv run python pya/drills/drill.py 7        (shows it, times you, checks it)
# One tier:    uv run python pya/drills/drill.py warmup   (or core, stretch, extra)
# Just test:   uv run pytest pya/drills -q -k d07
# Answers:     pya/solutions/drills.py (only after a timed try)
# Add the imports you need at the top as you go (json, dataclasses, pydantic, httpx, asyncio ...).
# BILLS in the tests is the list from pya/data/bills.json.


# Warm-up: lessons 1 and 2, about 1 minute each ---------------------------------------------

def money(amount):
    """d01: money(1234.5) returns "$1,234.50"."""
    raise NotImplementedError


def is_blank(text):
    """d02: True for None, "" and "   ". False for "x"."""
    raise NotImplementedError


def evens_below(n):
    """d03: evens_below(7) returns [0, 2, 4, 6]. Use range with a step."""
    raise NotImplementedError


def mask(card):
    """d04: mask("4000123412341234") returns "************1234"."""
    raise NotImplementedError


def greet(name, greeting="Hi"):
    """d05: greet("Asha") returns "Hi, Asha!". greet("Asha", greeting="Hello") returns "Hello, Asha!"."""
    raise NotImplementedError


def word_counts(text):
    """d06: word_counts("Pay now pay") returns {"pay": 2, "now": 1}. Lower-case the words first."""
    raise NotImplementedError


def swap(pair):
    """d07: swap((1, 2)) returns (2, 1). Use tuple unpacking."""
    raise NotImplementedError


def numbered(items):
    """d08: numbered(["rent", "power"]) returns ["1. rent", "2. power"]. Use enumerate(start=1)."""
    raise NotImplementedError


def big_ids(bills, limit):
    """d09: the ids of bills with amount above limit, as a list comprehension.
    big_ids(BILLS, 80) returns ["B-101", "B-103", "B-105"]."""
    raise NotImplementedError


def backoff(attempts, base):
    """d10: backoff(3, 0.5) returns [0.5, 1.0, 2.0]: each wait doubles."""
    raise NotImplementedError


# Core: lessons 2 to 4, about 2 minutes each --------------------------------------------------

def totals_by_biller(bills):
    """d11: {biller: total amount}, each total rounded to 2 places.
    For BILLS: {"Power Co": 175.3, "Water Co": 41.75, "Net Co": 119.98, "Card Co": 1250.0}."""
    raise NotImplementedError


def sort_ids(bills):
    """d12: ids by amount, largest first; equal amounts by id.
    For BILLS: ["B-105", "B-103", "B-101", "B-104", "B-106", "B-102"]."""
    raise NotImplementedError


def merge(defaults, overrides):
    """d13: a new dict where overrides win. merge({"timeout": 5.0, "retries": 3}, {"timeout": 2.0})
    returns {"timeout": 2.0, "retries": 3}. Do not change either input."""
    raise NotImplementedError


def to_json(obj):
    """d14: JSON text with sorted keys. to_json({"b": 1, "a": 2}) returns '{"a": 2, "b": 1}'."""
    raise NotImplementedError


def from_json(text):
    """d15: the parsed value, or {} when text is not valid JSON (catch json.JSONDecodeError)."""
    raise NotImplementedError


def mark_paid(bill):
    """d16: first write a frozen dataclass Bill with fields id (str), amount (float) and status (str, default "due").
    Then mark_paid(Bill("B-1", 9.5)) returns Bill("B-1", 9.5, "paid") and leaves the input as it was."""
    raise NotImplementedError


def pair_up(ids, amounts):
    """d17: pair_up(["a", "b"], [1, 2]) returns {"a": 1, "b": 2}. Lists of different length raise ValueError."""
    raise NotImplementedError


def unique_billers(bills):
    """d18: the billers, each once, sorted. For BILLS: ["Card Co", "Net Co", "Power Co", "Water Co"]."""
    raise NotImplementedError


def next_due(bills):
    """d19: the id of the bill with status "due" and the earliest due date, or None if no bill is due.
    For BILLS: "B-101"."""
    raise NotImplementedError


def env_int(env, name, default):
    """d20: int(env[name]) when the name is set, else default. env_int({"RETRIES": "4"}, "RETRIES", 3) returns 4."""
    raise NotImplementedError


def chunks(items, size):
    """d21: chunks([1, 2, 3, 4, 5], 2) returns [[1, 2], [3, 4], [5]]. Use slicing in a comprehension."""
    raise NotImplementedError


def safe_div(a: float, b: float) -> float | None:
    """d22: a / b, or None when b is 0."""
    raise NotImplementedError


# Stretch: lessons 3 to 5, about 3 minutes each -----------------------------------------------

class Payment:
    """d23: make this a Pydantic BaseModel with id (str matching P- and 4 digits),
    amount (Decimal above 0) and status ("settled", "pending" or "failed")."""


def parse_payment(text):
    """d24: Payment.model_validate_json(text), or None when the text fails validation."""
    raise NotImplementedError


def error_types(text):
    """d25: the sorted "type" of each validation error for text, or [] when it is valid.
    '{"id": "P-1001", "amount": -1, "status": "done"}' gives ["greater_than", "literal_error"]."""
    raise NotImplementedError


def to_cents(raw):
    """d26: first write class AmountError(ValueError). Then to_cents("84.20") returns 8420 (use Decimal).
    Text that is not a number raises AmountError, chained with `from e`."""
    raise NotImplementedError


def log_block(log, name):
    """d27: a context manager (@contextmanager). `with log_block(log, "pay"):` appends "start pay" before the
    block and "end pay" after it, even when the block raises. The error still escapes."""
    raise NotImplementedError


def get_json(client, path):
    """d28: GET path with the httpx client, raise for a 4xx or 5xx, and return the JSON body."""
    raise NotImplementedError


def retry(fn, attempts=3, sleep=None):
    """d29: call fn() and return its result. On ConnectionError, call sleep(0.1), sleep(0.2), ... and try again.
    After the last attempt, raise the last ConnectionError. sleep defaults to time.sleep."""
    raise NotImplementedError


async def double_all(nums):
    """d30: write async def double(x) that awaits asyncio.sleep(0.01) and returns x * 2. Then run double for
    every number at the same time with asyncio.gather. asyncio.run(double_all([1, 2, 3])) returns [2, 4, 6]."""
    raise NotImplementedError


# Extra: start a program, and load code by name. About 3 minutes each, optional -------------------
# Check:  uv run pytest pya/drills/extra_checks.py -q

def run_text(args):
    """d31: run the program in the list args with subprocess.run, and return its output text with no spaces at the
    ends. No shell. run_text(["git", "--version"]) returns text such as "git version 2.50.1".
    An exit code that is not 0 raises subprocess.CalledProcessError."""
    raise NotImplementedError


def run_or_none(args, seconds):
    """d32: like run_text, but return None when the program takes longer than `seconds`.
    Catch subprocess.TimeoutExpired."""
    raise NotImplementedError


def load_function(name):
    """d33: load_function("json:dumps") returns the function json.dumps. Use importlib.import_module and getattr."""
    raise NotImplementedError


def load_allowed(name, allowed):
    """d34: like load_function, but the module must be in the set allowed. If not, raise ValueError before the import.
    load_allowed("os:system", {"json"}) raises ValueError."""
    raise NotImplementedError
