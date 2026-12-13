# w11/check_rebuild.py
# Checks your w11/rebuild.py, one line per function.
#   --reference   check w11/rebuild_reference.py instead
#   --strict      exit with status 1 unless all seven functions say ok (use it in CI)
import importlib.util
import sys
from pathlib import Path

name = "rebuild_reference.py" if "--reference" in sys.argv else "rebuild.py"
spec = importlib.util.spec_from_file_location("rebuild", Path(__file__).parent / name)
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)

QWEN35_2B_MLP = [(2048, 6144), (2048, 6144), (6144, 2048)]   # gate, up, down in one block
# Synthetic test card numbers: 13, 15 and 16 digits, with spaces, dashes, both or no separator.
CARDS = {
    "card 4111 1111 1111 1111 please": "card ****1111 please",
    "use 5555-5555-5555-4444": "use ****4444",
    "mixed 4111-1111 1111-1111.": "mixed ****1111.",
    "raw 4012888888881881 here": "raw ****1881 here",
    "amex 3782 822463 10005 on file": "amex ****0005 on file",
    "old card 4222222222222": "old card ****2222",
}
# Short IDs, a 12 digit reference and a 20 digit tracking number. The text must come back unchanged.
KEEP = [
    "payment ID 2231 on the 15th",
    "order 88412907 shipped",
    "ref 1234 5678 9012 has 12 digits",
    "tracking 94001118992230045670 sent",
    "call 555-0100 after 5",
]


def close(a, b, tol=0.01):
    return abs(a - b) <= tol * max(1.0, abs(b))


def check_kv():
    dense = close(m.kv_cache_gb(32, 8, 128, 32_768), 4.29)                      # Llama 3.1 8B at 32k
    two_users = close(m.kv_cache_gb(8, 4, 256, 32_768, parallel=2), 2.15)       # qwen3.5:4b, 2 requests
    hybrid = m.kv_cache_gb(5, 4, 256, 32_768) + m.kv_cache_gb(29, 4, 256, 1_024)  # Gemma 3 4B at 32k
    return dense and two_users and close(hybrid, 0.793)                         # 756 MiB


def check_mask():
    masked = all(m.mask_card(text) == want for text, want in CARDS.items())
    return masked and all(m.mask_card(text) == text for text in KEEP)


CHECKS = {
    "break_even_messages": lambda: close(m.break_even_messages(1.00, 500, 1460), 2_920_000),
    "weights_gb": lambda: close(m.weights_gb(8, 16), 16.0) and close(m.weights_gb(14, 4.89), 8.56),
    "kv_cache_gb": check_kv,
    "lora_params": lambda: m.lora_params(16, QWEN35_2B_MLP) == 393_216 and m.lora_params(8, [(4096, 4096)]) == 65_536,
    "iters_for": lambda: m.iters_for(2, 192, 4) == 96 and m.iters_for(1, 419, 4) == 105,
    # Claude 5.5 models, high-resolution tier: both images fit 2,576 px and 4,784 tokens as sent.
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
if "--strict" in sys.argv and done < len(CHECKS):
    sys.exit(1)
