# pya/exercises/ex4.py: exercise set 4 (pyd4). Type each body by hand; do not paste.
# Check:    uv run pytest pya/exercises/test_ex4.py -q
# Answers:  pya/solutions/ex4.py
# Each function takes `env`, a dict of text values. In real code you pass os.environ; tests pass a plain dict.
from dataclasses import dataclass


def get_str(env, name, default):
    """Return env[name], or default when the name is missing. Use .get()."""
    raise NotImplementedError


def get_float(env, name, default):
    """Return env[name] as a float, or default when missing.
    When the text is not a number, raise ValueError("PAYMENTS_TIMEOUT must be a number, got 'abc'")
    (use the real name and the real text). Chain it with `from e`."""
    raise NotImplementedError


def get_bool(env, name, default=False):
    """True for "1", "true", "yes" or "on" in any case, False for anything else, default when missing."""
    raise NotImplementedError


@dataclass(frozen=True)
class Settings:
    api_url: str
    timeout: float
    debug: bool


def load_settings(env):
    """Build Settings from PAYMENTS_API_URL (default "http://127.0.0.1:8765"),
    PAYMENTS_TIMEOUT (default 5.0) and DEBUG (default False)."""
    raise NotImplementedError


if __name__ == "__main__":
    import os
    print(load_settings(os.environ))
