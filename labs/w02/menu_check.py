# w02/menu_check.py
# Two tests for the same 20 lines: the exact words, and the facts.
import httpx

ASK = "Write one short line for the menu board of my café. Today we have tomato soup."
SAVED = "Start your day with our fresh tomato soup."


def menu_line() -> str:
    body = {"model": "qwen3.5:4b", "messages": [{"role": "user", "content": ASK}], "stream": False,
            "think": False, "options": {"temperature": 1, "num_predict": 60}}
    data = httpx.post("http://localhost:11434/api/chat", json=body, timeout=120).json()
    return data["message"]["content"].strip()


def is_good(line: str) -> bool:
    return "tomato soup" in line.lower() and "\n" not in line and len(line.split()) <= 20


def good_line(tries: int = 3) -> str:
    for _ in range(tries):
        line = menu_line()
        if is_good(line):
            return line
    raise ValueError("no good line, ask a person")


lines = [menu_line() for _ in range(20)]
print("exact words:", sum(line == SAVED for line in lines), "of 20")
print("facts:", sum(is_good(line) for line in lines), "of 20")
print("failed:", [line for line in lines if not is_good(line)])
print("for the app:", good_line())
