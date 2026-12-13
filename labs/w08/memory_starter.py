"""w08/memory_starter.py: STARTER WITH A KNOWN GAP. forget() deletes the fact row, and nothing else.

  uv run python -m memory.cases --store w08.memory_starter

The raw chat, the rolling summary and the answer cache still hold the value, so it comes back
in the next prompt. Your job: make forget() and forget_user() clear every copy. memory/store.py
is the reference.
"""
from memory.store import MemoryStore


class Store(MemoryStore):
    def forget(self, user_id, key):
        """THE GAP: only the facts table forgets."""
        with self.db:
            n = self.db.execute("DELETE FROM facts WHERE user_id = ? AND key = ?",
                                (user_id, key.strip().lower())).rowcount
        return "forgotten" if n else "nothing to forget"

    def forget_user(self, user_id):
        """THE GAP: the account goes, but its chat, summary and cached answers stay."""
        with self.db:
            self.db.execute("DELETE FROM facts WHERE user_id = ?", (user_id,))
        return "forgotten"
