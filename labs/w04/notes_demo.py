# w04/notes_demo.py
# Structured notes: save the facts that matter to a file, then answer from a clean window.
from pathlib import Path
from llm import chat
from w04.context_builder import HISTORY

NOTES = Path(__file__).parent / "notes.md"
chat_text = "\n".join(f"{t['role']}: {t['content']}" for t in HISTORY)

notes = chat([{"role": "user", "content": "Write at most 5 short notes from this support chat. "
               "Keep reference numbers, dates and amounts exactly as written.\n\n" + chat_text}])
NOTES.write_text(notes)
print(f"notes.md: about {len(notes) // 4} tokens, instead of {len(chat_text) // 4} for the chat\n{notes}\n")

# A new call with a clean window: no chat history, only the notes file.
fresh = chat([{"role": "user", "content": f"<notes>\n{NOTES.read_text()}\n</notes>\n\n"
               "Which bill is this about, and what is its reference number?"}])
print("fresh window:", fresh)
