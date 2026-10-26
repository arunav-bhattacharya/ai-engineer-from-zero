# w11/rebuild_reference.py
# One answer for w11/rebuild.py. Read it only after your own version passes.
import math
import re


def break_even_messages(api_price_per_m, tokens_per_message, gpu_dollars_per_month):
    cost_per_message = tokens_per_message / 1e6 * api_price_per_m
    return gpu_dollars_per_month / cost_per_message


def weights_gb(params_billion, bits_per_weight):
    return params_billion * 1e9 * bits_per_weight / 8 / 1e9


def kv_cache_gb(cache_layers, kv_heads, head_dim, tokens, parallel=1, bytes_per_value=2):
    per_token = 2 * cache_layers * kv_heads * head_dim * bytes_per_value   # 2 = one K and one V
    return per_token * tokens * parallel / 1e9


def lora_params(rank, shapes):
    return sum(rank * (d_in + d_out) for d_in, d_out in shapes)


def iters_for(epochs, rows, batch_size):
    return math.ceil(epochs * rows / batch_size)


def image_tokens(width, height):
    return math.ceil(width / 28) * math.ceil(height / 28)


def mask_card(text):
    return re.sub(r"\b(?:\d[ -]?){9,12}(\d{4})\b", r"****\1", text)
