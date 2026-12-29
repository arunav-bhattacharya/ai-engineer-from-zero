"""w08/threads.py: save every chat turn in a database, so a conversation survives a restart.
  uv run python w08/threads.py T-1001 "When does AutoPay run?"    one turn; run it again with a follow-up
  uv run python w08/threads.py T-1001 --delete                    the user deletes this chat
  uv run python w08/threads.py --purge                            apply the retention rule to old threads
"""
import re
import sqlite3
import sys
import time
from pathlib import Path

from llm import chat

DB_PATH = Path(__file__).parent / "threads.db"   # w08/threads.db, wherever you run it from
USER_ID = "u-100"       # in a real app this comes from the login session, never from the request
FOLD_AT = 10            # unsummarized messages that trigger a summary update
KEEP_LAST = 6           # newest messages kept word for word after a fold
RETENTION_DAYS = 90     # example policy; use your company's real retention rule
CARD = re.compile(r"\b\d(?:[ -]?\d){12,18}\b")
PIN = re.compile(r"(\bpin\b\D{0,12})\d{4,8}\b", re.I)     # "my PIN is 4321": the word, then 4 to 8 digits
SYSTEM = "You help users of a bill-payment app. Be brief. Check balances and payment status with tools."

db = sqlite3.connect(DB_PATH)
db.execute("PRAGMA foreign_keys = ON")   # SQLite needs this for ON DELETE CASCADE
db.executescript("""
CREATE TABLE IF NOT EXISTS threads (
  thread_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, summary TEXT NOT NULL DEFAULT '',
  summarized_upto INTEGER NOT NULL DEFAULT 0, updated REAL NOT NULL);
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  thread_id TEXT NOT NULL REFERENCES threads (thread_id) ON DELETE CASCADE,
  role TEXT NOT NULL, content TEXT NOT NULL, created REAL NOT NULL);
CREATE INDEX IF NOT EXISTS messages_by_thread ON messages (thread_id, id);
""")


def load(thread_id):
    """The summary plus every message after it, oldest first. This is all the model sees."""
    row = db.execute("SELECT user_id, summary, summarized_upto FROM threads WHERE thread_id = ?",
                     (thread_id,)).fetchone()
    if row is None:
        return "", 0, []
    if row[0] != USER_ID:
        raise PermissionError("That thread belongs to another user.")
    msgs = db.execute("SELECT id, role, content FROM messages WHERE thread_id = ? AND id > ? ORDER BY id",
                      (thread_id, row[2])).fetchall()
    return row[1], row[2], msgs


def clean(text):
    """Take card numbers and PINs out of a message before it goes into the database."""
    return PIN.sub(r"\1[PIN removed]", CARD.sub("[card number removed]", text))


def turn(thread_id, text):
    summary, _, msgs = load(thread_id)
    print(f"(loaded {len(msgs)} saved messages{' and a summary' if summary else ''})")
    system = SYSTEM + (f"\n\nSummary of the earlier conversation:\n{summary}" if summary else "")
    history = [{"role": r, "content": c} for _, r, c in msgs]
    reply = chat(history + [{"role": "user", "content": text}], system=system)
    now = time.time()
    with db:   # one transaction: the question and the reply are saved together, or not at all
        db.execute("INSERT INTO threads (thread_id, user_id, updated) VALUES (?, ?, ?) "
                   "ON CONFLICT (thread_id) DO UPDATE SET updated = excluded.updated", (thread_id, USER_ID, now))
        for role, content in (("user", text), ("assistant", reply)):
            db.execute("INSERT INTO messages (thread_id, role, content, created) VALUES (?, ?, ?, ?)",
                       (thread_id, role, clean(content), now))
    fold(thread_id)
    return reply


def fold(thread_id):
    """When the unsummarized part grows past FOLD_AT, fold the oldest messages into the summary."""
    summary, _, msgs = load(thread_id)
    if len(msgs) <= FOLD_AT:
        return
    old = msgs[:-KEEP_LAST]
    lines = "\n".join(f"{r}: {c}" for _, r, c in old)
    new = chat([{"role": "user", "content": f"Old summary:\n{summary}\n\nNew lines:\n{lines}"}],
               system="Update the summary in under 80 words. Keep facts, decisions and open questions. "
                      "Leave out card numbers and anything secret.")
    with db:
        db.execute("UPDATE threads SET summary = ?, summarized_upto = ? WHERE thread_id = ?",
                   (new, old[-1][0], thread_id))


def delete_thread(thread_id):
    """The user deleted the chat: the thread row, its summary and (by cascade) every message go."""
    with db:
        sql = "DELETE FROM threads WHERE thread_id = ? AND user_id = ?"
        return db.execute(sql, (thread_id, USER_ID)).rowcount


def purge(days=RETENTION_DAYS):
    with db:
        return db.execute("DELETE FROM threads WHERE updated < ?", (time.time() - days * 86400,)).rowcount


if __name__ == "__main__":
    args = sys.argv[1:]
    if args == ["--purge"]:
        print("threads purged:", purge())
    elif len(args) == 2 and args[1] == "--delete":
        print("threads deleted:", delete_thread(args[0]))
    elif len(args) >= 2:
        print("bot>", turn(args[0], " ".join(args[1:])))
    else:
        sys.exit(__doc__)
