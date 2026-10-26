# w11/check_rebuild.py
# Checks your w11/rebuild.py, one line per function.
# Add --reference to check w11/rebuild_reference.py instead.
import importlib.util
import sys
from pathlib import Path

name = "rebuild_reference.py" if "--reference" in sys.argv else "rebuild.py"
spec = importlib.util.spec_from_file_location("rebuild", Path(__file__).parent / name)
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)

QWEN35_2B_MLP = [(2048, 6144), (2048, 6144), (6144, 2048)]   # gate, up, down in one block


def close(a, b, tol=0.01):
    return abs(a - b) <= tol * max(1.0, abs(b))


def check_mask():
    ok = m.mask_card("card 4111 1111 1111 1111 please") == "card ****1111 please"
    ok = ok and m.mask_card("use 5555-5555-5555-4444") == "use ****4444"
    return ok and m.mask_card("payment ID 2231 on the 15th") == "payment ID 2231 on the 15th"


CHECKS = {
    "break_even_messages": lambda: close(m.break_even_messages(1.00, 500, 1460), 2_920_000),
    "weights_gb": lambda: close(m.weights_gb(8, 16), 16.0) and close(m.weights_gb(14, 4.89), 8.56),
    "kv_cache_gb": lambda: close(m.kv_cache_gb(32, 8, 128, 32_768), 4.29)
    and close(m.kv_cache_gb(8, 4, 256, 32_768, parallel=2), 2.15),
    "lora_params": lambda: m.lora_params(16, QWEN35_2B_MLP) == 393_216 and m.lora_params(8, [(4096, 4096)]) == 65_536,
    "iters_for": lambda: m.iters_for(2, 192, 4) == 96 and m.iters_for(1, 419, 4) == 105,
    "image_tokens": lambda: m.image_tokens(1000, 1000) == 1296 and m.image_tokens(2400, 800) == 2494,
    "mask_card": check_mask,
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
