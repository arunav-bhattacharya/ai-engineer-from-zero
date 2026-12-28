# Appendix A: Python for Kotlin developers

Run everything from the repo root (`~/code/ai-from-zero-labs`) unless a line says `cd`. The tools come from the
"Set up your Mac" lesson. Every file here uses fake data only, needs no API key and runs offline.
The repo's Python is 3.13; all of this also runs on 3.12.

| Lesson | Files | Main commands |
|---|---|---|
| pyd1 Reading Python as a Kotlin developer | `basics.py`, `late_fee.py`, `truthy.py`, `loops.py`, `exercises/ex1.py` | `uv run python` (the REPL)<br>`uv run python pya/basics.py`<br>`uv run pytest pya/exercises/test_ex1.py -q` |
| pyd2 Data every day | `data/bills.json`, `bills_report.py`, `bill.py`, `exercises/ex2.py` | `uv run python pya/bills_report.py`<br>`uv run pytest pya/exercises/test_ex2.py -q` |
| pyd3 Types and validation | `hints_demo.py`, `narrow_demo.py`, `three_records.py`, `models.py`, `payment_demo.py`, `read_errors.py`, `exercises/ex3.py` | `uv run --with mypy mypy pya/hints_demo.py`<br>`uv run python pya/payment_demo.py`<br>`uv run pytest pya/exercises/test_ex3.py -q` |
| pyd4 Projects and tooling | `billing/`, `use_fees.py`, `pay.py`, `settings.py`, `demo.env`, `test_billing_fees.py`, `exercises/ex4.py` | `uv run python pya/use_fees.py`<br>`uv run --env-file pya/demo.env python pya/settings.py`<br>`uv run pytest pya/test_billing_fees.py -q` |
| pyd5 Errors, HTTP and async | `errors_demo.py`, `raise_demo.py`, `timer.py`, `fake_api.py`, `http_demo.py`, `retry_http.py`, `sleep_steps.py`, `async_demo.py`, `exercises/ex5.py` | `uv run python pya/fake_api.py` (second tab)<br>`uv run python pya/http_demo.py`<br>`uv run python pya/sleep_steps.py` (no server)<br>`uv run pytest pya/exercises/test_ex5.py -q` |
| pyd6 Drills day | `drills/drills.py`, `drills/test_pya_drills.py`, `drills/extra_checks.py`, `drills/drill.py` | `uv run python pya/drills/drill.py warmup`<br>`uv run pytest pya/drills -q -k d07`<br>`uv run python pya/drills/drill.py --log`<br>`uv run python pya/drills/drill.py extra` |
| pyd7 Build: a bill-summary CLI | `quick.py`, `project/payments.json`, `project/starter/`, model answer in `solutions/billsum/` | `uv init --python 3.13 --no-workspace pya/billsum`<br>`cd pya/billsum && uv run billsum data/payments.json`<br>`uv run pytest -q` |

## Exercises, drills and model answers

- `exercises/` and `drills/` hold the files you edit. Each function says what to return, then raises
  `NotImplementedError` until you type the body. The tests next to them tell you when you are done.
- `solutions/` holds model answers. Open them only after you have tried. `PYA=solutions` runs the same
  tests on the model answers: `PYA=solutions uv run pytest pya/exercises -q`.
- `drills/drill.py` shows one drill, times you, runs its test and logs the time in `drills/drill_log.jsonl`
  (git-ignored). Redo slow or failed drills the next day.

## The fake API (lessons 5 and 7)

`fake_api.py` is a tiny HTTP server from the standard library on `127.0.0.1:8765`. Start it in a second
Terminal tab and leave it running; Ctrl+C stops it.

| Path | What it does |
|---|---|
| `GET /status/P-1001` | 200 with a status (`P-1001`, `P-1002`, `P-1003`), 404 for any other id |
| `GET /slow?seconds=2` | waits, then answers: for timeouts and async |
| `GET /flaky` | 503, 503, then 200, and again: for retries |
| `POST /summaries` | 201 with a new id; the same `Idempotency-Key` header returns the same id |

## The mini project (lesson 7)

`pya/billsum/` is its own uv project, made with `uv init --no-workspace`, so it has its own `pyproject.toml`,
`uv.lock` and `.venv`. You work inside its folder (`cd pya/billsum`). Its tests run with `uv run pytest -q`
from that folder, not from the repo root. The model answer in `solutions/billsum/` works the same way.

Commit at the end of each lesson: `git add -A && git commit -m "pyd3"`.
