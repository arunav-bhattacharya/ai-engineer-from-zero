# pya/solutions/ex4.py: model answers for exercise set 4 (pyd4)
from dataclasses import dataclass


def get_str(env, name, default):
    return env.get(name, default)


def get_float(env, name, default):
    raw = env.get(name)
    if raw is None:
        return default
    try:
        return float(raw)
    except ValueError as e:
        raise ValueError(f"{name} must be a number, got {raw!r}") from e


def get_bool(env, name, default=False):
    raw = env.get(name)
    if raw is None:
        return default
    return raw.strip().lower() in ("1", "true", "yes", "on")


@dataclass(frozen=True)
class Settings:
    api_url: str
    timeout: float
    debug: bool


def load_settings(env):
    return Settings(
        api_url=get_str(env, "PAYMENTS_API_URL", "http://127.0.0.1:8765"),
        timeout=get_float(env, "PAYMENTS_TIMEOUT", 5.0),
        debug=get_bool(env, "DEBUG"),
    )


if __name__ == "__main__":
    import os
    print(load_settings(os.environ))
