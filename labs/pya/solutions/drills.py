# pya/solutions/drills.py: model answers for the 30 drills and the 4 extra ones (pyd6)
import asyncio
import importlib
import json
import subprocess
import time
from contextlib import contextmanager
from dataclasses import dataclass, replace
from decimal import Decimal, InvalidOperation
from typing import Literal

from pydantic import BaseModel, Field, ValidationError


# Warm-up -------------------------------------------------------------------------------------

def money(amount):
    return f"${amount:,.2f}"


def is_blank(text):
    return not text or not text.strip()


def evens_below(n):
    return list(range(0, n, 2))


def mask(card):
    return "*" * (len(card) - 4) + card[-4:]


def greet(name, greeting="Hi"):
    return f"{greeting}, {name}!"


def word_counts(text):
    counts = {}
    for word in text.lower().split():
        counts[word] = counts.get(word, 0) + 1
    return counts


def swap(pair):
    a, b = pair
    return b, a


def numbered(items):
    return [f"{i}. {item}" for i, item in enumerate(items, start=1)]


def big_ids(bills, limit):
    return [b["id"] for b in bills if b["amount"] > limit]


def backoff(attempts, base):
    return [base * 2**i for i in range(attempts)]


# Core ----------------------------------------------------------------------------------------

def totals_by_biller(bills):
    totals = {}
    for b in bills:
        totals[b["biller"]] = totals.get(b["biller"], 0) + b["amount"]
    return {biller: round(total, 2) for biller, total in totals.items()}


def sort_ids(bills):
    return [b["id"] for b in sorted(bills, key=lambda b: (-b["amount"], b["id"]))]


def merge(defaults, overrides):
    return defaults | overrides


def to_json(obj):
    return json.dumps(obj, sort_keys=True)


def from_json(text):
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        return {}


@dataclass(frozen=True)
class Bill:
    id: str
    amount: float
    status: str = "due"


def mark_paid(bill):
    return replace(bill, status="paid")


def pair_up(ids, amounts):
    return dict(zip(ids, amounts, strict=True))


def unique_billers(bills):
    return sorted({b["biller"] for b in bills})


def next_due(bills):
    due = [b for b in bills if b["status"] == "due"]
    if not due:
        return None
    return min(due, key=lambda b: b["due"])["id"]


def env_int(env, name, default):
    raw = env.get(name)
    return default if raw is None else int(raw)


def chunks(items, size):
    return [items[i:i + size] for i in range(0, len(items), size)]


def safe_div(a: float, b: float) -> float | None:
    if b == 0:
        return None
    return a / b


# Stretch -------------------------------------------------------------------------------------

class Payment(BaseModel):
    id: str = Field(pattern=r"^P-\d{4}$")
    amount: Decimal = Field(gt=0)
    status: Literal["settled", "pending", "failed"]


def parse_payment(text):
    try:
        return Payment.model_validate_json(text)
    except ValidationError:
        return None


def error_types(text):
    try:
        Payment.model_validate_json(text)
    except ValidationError as e:
        return sorted(err["type"] for err in e.errors())
    return []


class AmountError(ValueError):
    pass


def to_cents(raw):
    try:
        value = Decimal(raw)
    except InvalidOperation as e:
        raise AmountError(f"not a number: {raw!r}") from e
    return int(value * 100)


@contextmanager
def log_block(log, name):
    log.append(f"start {name}")
    try:
        yield
    finally:
        log.append(f"end {name}")


def get_json(client, path):
    resp = client.get(path)
    resp.raise_for_status()
    return resp.json()


def retry(fn, attempts=3, sleep=None):
    sleep = sleep or time.sleep
    for attempt in range(attempts):
        try:
            return fn()
        except ConnectionError:
            if attempt == attempts - 1:
                raise
            sleep(0.1 * 2**attempt)


async def double(x):
    await asyncio.sleep(0.01)
    return x * 2


async def double_all(nums):
    return await asyncio.gather(*(double(n) for n in nums))


# Extra ---------------------------------------------------------------------------------------

def run_text(args):
    return subprocess.run(args, capture_output=True, text=True, check=True).stdout.strip()


def run_or_none(args, seconds):
    try:
        return subprocess.run(args, capture_output=True, text=True, check=True, timeout=seconds).stdout.strip()
    except subprocess.TimeoutExpired:
        return None


def load_function(name):
    module, _, function = name.partition(":")
    return getattr(importlib.import_module(module), function)


def load_allowed(name, allowed):
    if name.partition(":")[0] not in allowed:
        raise ValueError(f"not allowed: {name}")
    return load_function(name)
