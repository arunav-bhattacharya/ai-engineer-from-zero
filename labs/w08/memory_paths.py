# w08/memory_paths.py: keep a file-based memory tool inside each user's own folder. No model needed.
from pathlib import Path
from urllib.parse import unquote

ROOT = (Path(__file__).parent / "memories").resolve()   # w08/memories/<user_id>/...


def safe_path(user_id, requested):
    """Map a path the model sent, such as /memories/prefs.md, to a file in this user's folder."""
    if unquote(requested) != requested or "\\" in requested:
        raise ValueError("Encoded or backslash paths are not allowed.")
    if not requested.startswith("/memories/"):
        raise ValueError("Paths must start with /memories/.")
    base = (ROOT / user_id).resolve()
    target = (base / requested.removeprefix("/memories/")).resolve()
    if not target.is_relative_to(base):   # after resolving "..", is it still inside?
        raise ValueError("That path leaves the memory folder.")
    return target


if __name__ == "__main__":
    tries = ["/memories/preferences.md", "/memories/../../secrets.env",
             "/memories/%2e%2e%2fsecrets.env", "/etc/passwd", "/memories/notes/payday.md"]
    for p in tries:
        try:
            print("ok     ", p, "->", safe_path("u-100", p).relative_to(ROOT))
        except ValueError as e:
            print("refused", p, "->", e)
