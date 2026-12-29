# tests/test_threads.py
"""w08/threads.py: secrets leave a message before the message goes into the database. No model, no network.
Run from the repo root: uv run pytest tests/test_threads.py -q
"""
import importlib
import sqlite3

import pytest


@pytest.fixture
def threads(monkeypatch):
    real = sqlite3.connect
    monkeypatch.setattr(sqlite3, "connect", lambda *_: real(":memory:"))   # do not touch w08/threads.db
    module = importlib.reload(importlib.import_module("w08.threads"))
    monkeypatch.setattr(module, "chat", lambda *_, **__: "I cannot use your PIN 4321.")
    return module


def test_card_number_and_pin_are_not_saved(threads):
    threads.turn("T-1", "My card is 4111 1111 1111 1111 and my PIN is 4321. When does AutoPay run?")
    saved = [content for _, _, content in threads.load("T-1")[2]]
    assert saved == ["My card is [card number removed] and my PIN is [PIN removed]. When does AutoPay run?",
                     "I cannot use your PIN [PIN removed]."]


@pytest.mark.parametrize("text", ["The bill is $84.20, due on June 5.", "Pin this chat, please.", "My order number is 4321."])
def test_other_text_stays(threads, text):
    assert threads.clean(text) == text
