# w11/cost_shape.py
# The cost shape of an API (pay per token) versus a rented GPU (pay per hour), with example prices.
API_PRICE_PER_M = 1.00      # example price: dollars per million input tokens
TOKENS_PER_MESSAGE = 500
GPU_PER_HOUR = 2.00         # example price for one rented GPU
HOURS_PER_MONTH = 730

gpu_month = GPU_PER_HOUR * HOURS_PER_MONTH
for messages in (10_000, 1_000_000, 3_000_000, 10_000_000, 100_000_000):
    api = messages * TOKENS_PER_MESSAGE / 1e6 * API_PRICE_PER_M
    cheaper = "API" if api < gpu_month else "GPU"
    print(f"{messages:>11,} messages a month: API ${api:>9,.0f}   GPU ${gpu_month:,.0f}   cheaper: {cheaper}")
break_even = gpu_month / (TOKENS_PER_MESSAGE / 1e6 * API_PRICE_PER_M)
print(f"break-even: about {break_even:,.0f} messages a month, if one GPU can serve them all")
