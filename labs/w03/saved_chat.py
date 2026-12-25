# w03/saved_chat.py: one row for each message, so the chat is still there after a restart
#   uv run python w03/saved_chat.py    # the local model: no key, no cost
import sqlite3

from llm import chat

SYSTEM = "You are a support assistant for a fake bill-payment app. Reply in at most two sentences."
db = sqlite3.connect("w03/chat.db")  # one file on your disk
db.execute("CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY, chat_id TEXT, role TEXT, content TEXT)")


def load(chat_id):
    rows = db.execute("SELECT role, content FROM messages WHERE chat_id = ? ORDER BY id", (chat_id,))
    return [{"role": role, "content": content} for role, content in rows]


def ask(chat_id, text):
    turn = [{"role": "user", "content": text}]
    reply = chat(load(chat_id) + turn, system=SYSTEM)  # the saved messages and the new one
    turn.append({"role": "assistant", "content": reply})
    with db:  # save the question and the reply together, or none of them
        db.executemany("INSERT INTO messages (chat_id, role, content) VALUES (?, ?, ?)",
                       [(chat_id, m["role"], m["content"]) for m in turn])
    return reply


if __name__ == "__main__":
    old = len(load("sam"))
    text = "What is my name, and when is my bill due?" if old else "My name is Sam and my card bill is due on the 20th."
    print(f"{old} messages in the table\nyou> {text}\nbot> {ask('sam', text)}")
    print(f"another customer: {len(load('kim'))} messages")
