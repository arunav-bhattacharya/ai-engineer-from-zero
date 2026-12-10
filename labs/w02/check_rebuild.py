# w02/check_rebuild.py
# Checks your w02/rebuild.py, one line per function.
# Add --reference to check w02/rebuild_reference.py instead.
import importlib.util
import sys
from pathlib import Path

name = "rebuild_reference.py" if "--reference" in sys.argv else "rebuild.py"
spec = importlib.util.spec_from_file_location("rebuild", Path(__file__).parent / name)
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)

SCORES = {"received": 3.0, "declined": 2.0, "lost": 0.0}   # from the worked example of Next-token prediction
KEYS = [[1.0, 0.0, 0.0], [0.0, 0.1, 1.0], [0.2, 1.0, 0.0], [0.0, 0.2, 0.8], [0.5, 0.0, 0.3]]
VALUES = [[1.0, 0.0], [0.0, 0.2], [0.1, 1.0], [0.0, 0.1], [0.4, 0.0]]   # from toy_attention.py


def close(a, b, tol=0.005):
    return abs(a - b) <= tol


def check_attention():
    weights, out = m.attention([3.0, 0.4, 0.0], KEYS, VALUES)
    return close(weights[0], 0.476) and close(out[0], 0.57) and close(out[1], 0.18)


CHECKS = {
    "count_tokens": lambda: m.count_tokens("Your bill is due on Friday.") == 7,
    "cost": lambda: close(m.cost(2_000, 300, 1.00, 5.00), 0.0035, 1e-9),
    "softmax": lambda: close(m.softmax(SCORES)["received"], 0.705) and close(m.softmax(SCORES, 0.5)["received"], 0.879),
    "top_p": lambda: set(m.top_p(m.softmax(SCORES), 0.9)) == {"received", "declined"}
    and close(sum(m.top_p(m.softmax(SCORES), 0.9).values()), 1.0),
    "notes_that_fit": lambda: m.notes_that_fit(4096, 500, 680, 450) == 6,
    "cosine": lambda: close(m.cosine([0.9, 0.1, 0.0], [0.8, 0.2, 0.0]), 0.991) and close(m.cosine([1, 0], [0, 1]), 0.0),
    "attention": check_attention,
}

done = 0
for fn, check in CHECKS.items():
    try:
        status = "ok" if check() else "WRONG"
    except NotImplementedError:
        status = "todo"
    except Exception as e:   # show the error and move on to the next check
        status = f"ERROR ({type(e).__name__}: {e})"
    done += status == "ok"
    print(f"{status:6} {fn}")
print(f"\n{done} of {len(CHECKS)} ok")
