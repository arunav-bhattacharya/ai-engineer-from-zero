# w11/image_tokens.py
# Estimate how many input tokens Claude charges for an image. No model call, no key.
# From the vision docs of Claude: one token per 28x28 patch, after the image is shrunk to fit its tier.
#   uv run python w11/image_tokens.py              the examples
#   uv run python w11/image_tokens.py 2880 1800    your own width and height
import math
import sys

TIERS = {                      # (max long edge in px, max tokens per image)
    "standard": (1568, 1568),
    "high-res": (2576, 4784),  # Claude 4.7 and later models
}
PRICE_PER_M = 1.00             # example price: USD per million input tokens. Check the pricing page.


def tokens(w, h):
    return math.ceil(w / 28) * math.ceil(h / 28)


def fit(w, h, tier):
    """Largest size with the same shape that fits the limits of the tier."""
    max_edge, max_tokens = TIERS[tier]
    long_side, short_side = max(w, h), min(w, h)
    for L in range(min(long_side, max_edge), 0, -1):
        S = math.ceil(L * short_side / long_side)
        if tokens(L, S) <= max_tokens:
            return (L, S) if w >= h else (S, L)


if __name__ == "__main__":
    SIZES = [tuple(map(int, sys.argv[1:3]))] if len(sys.argv) > 2 else [(1000, 1000), (1920, 1080), (4032, 3024), (1200, 400)]
    for w, h in SIZES:
        for tier in TIERS:
            fw, fh = fit(w, h, tier)
            t = tokens(fw, fh)
            cost = t * PRICE_PER_M / 1e6 * 1000
            print(f"{w}x{h} {tier:8}: sent as {fw}x{fh}, {t:,} tokens, ${cost:.2f} per 1,000 images")
