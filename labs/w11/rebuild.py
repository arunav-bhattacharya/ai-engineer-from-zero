# w11/rebuild.py
# Rebuild this section from memory. Replace each `raise NotImplementedError` with your code,
# then run:  uv run python w11/check_rebuild.py
# Try not to look back at the lessons until every check says ok.
import math  # noqa: F401  (you will need it)
import re  # noqa: F401


def break_even_messages(api_price_per_m, tokens_per_message, gpu_dollars_per_month):
    """Lesson 1: messages a month at which a rented GPU costs the same as the API."""
    raise NotImplementedError


def weights_gb(params_billion, bits_per_weight):
    """Lesson 2: GB for the weights alone (1 GB = 1e9 bytes)."""
    raise NotImplementedError


def kv_cache_gb(cache_layers, kv_heads, head_dim, tokens, parallel=1, bytes_per_value=2):
    """Lesson 2: GB for the KV cache. One key and one value per token, per layer that keeps a cache."""
    raise NotImplementedError


def lora_params(rank, shapes):
    """Lesson 4: trainable numbers for LoRA on layers given as [(d_in, d_out), ...]."""
    raise NotImplementedError


def iters_for(epochs, rows, batch_size):
    """Lesson 6: the --iters value for mlx_lm.lora that gives this many passes over the data."""
    raise NotImplementedError


def image_tokens(width, height):
    """Lesson 7: Claude tokens for an image already within its tier's limits (28 by 28 patches)."""
    raise NotImplementedError


def mask_card(text):
    """Lesson 7: replace a 13 to 16 digit card number, spaces or dashes allowed, with **** and its last 4."""
    raise NotImplementedError
