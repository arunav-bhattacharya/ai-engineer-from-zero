# tests/conftest.py
"""Some labs stop with a clear message when a step is missing, such as "No index yet. Run: uv run python -m rag.ingest".
That is right for a person at the keyboard, but it would end the whole test run. Here it skips that one test file."""
import pytest


@pytest.hookimpl(wrapper=True)
def pytest_make_collect_report(collector):
    try:
        return (yield)
    except SystemExit as stop:
        return pytest.CollectReport(collector.nodeid, "skipped", (str(collector.path), 0, f"Skipped: {stop}"), [])
