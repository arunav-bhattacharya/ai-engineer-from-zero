# billsum: model answer for the appendix mini project (pyd7)

A small command-line tool. It reads a JSON file of fake bill payments, validates each row with Pydantic,
prints a summary, and can POST the summary to the course's fake API with httpx.

```zsh
cd ~/code/ai-from-zero-labs/pya/solutions/billsum
uv run billsum data/payments.json
uv run billsum data/payments.json --json
uv run billsum data/payments.json --post http://127.0.0.1:8765/summaries   # start pya/fake_api.py first
uv run pytest -q
```

This is its own uv project (its own `pyproject.toml`, `uv.lock` and `.venv`), so you run it from this folder.
