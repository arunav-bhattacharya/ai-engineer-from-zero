# w11/rebuild.py
# Rebuild this section from memory. Replace each `raise NotImplementedError` with your code,
# then run:  uv run python w11/check_rebuild.py   (add --strict to fail until all seven pass)
# Try not to look back at the lessons until every check says ok.
import math  # noqa: F401  (you will need it)
import re  # noqa: F401


def break_even_messages(api_price_per_m, tokens_per_message, gpu_dollars_per_month):
    """w11d1: messages a month at which a rented GPU costs the same as the API."""
    raise NotImplementedError


def weights_gb(params_billion, bits_per_weight):
    """w11d2: GB for the weights alone (1 GB = 1e9 bytes)."""
    raise NotImplementedError


def kv_cache_gb(cache_layers, kv_heads, head_dim, tokens, parallel=1, bytes_per_value=2):
    """w11d2: GB for the KV cache. One key and one value per token, per layer that keeps a cache."""
    raise NotImplementedError


def lora_params(rank, shapes):
    """w11d4: trainable numbers for LoRA on layers given as [(d_in, d_out), ...]."""
    raise NotImplementedError


def iters_for(epochs, rows, batch_size):
    """w11d5: the --iters value for mlx_lm.lora that gives this many passes over the data."""
    raise NotImplementedError


def image_tokens(width, height):
    """w11d6: Claude 5.5 tokens (high-resolution tier) for an image already resized to fit
    2,576 px on the long edge and 4,784 tokens. One token per 28 by 28 patch."""
    raise NotImplementedError


def mask_card(text):
    """w11d6: replace a 13 to 16 digit card number, spaces or dashes allowed, with **** and its last 4.
    Leave shorter numbers, such as a 4 digit payment ID or a 12 digit reference, unchanged."""
    raise NotImplementedError
