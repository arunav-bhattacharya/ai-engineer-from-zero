# w13/free_tier.py
"""How far does Cloud Run's monthly free tier go for the demo? Change the settings to match your service.
Free tier with request-based billing, from Google's Cloud Run pricing page: 2 million requests,
180,000 vCPU-seconds and 360,000 GiB-seconds a month. Run from the repo root: uv run python w13/free_tier.py
"""
VCPU, GIB = 1, 1.0             # the service's CPU and memory (helper/deploy.sh sets --memory 1Gi)
SECONDS_PER_TURN = 3.0         # from your traces: about the p95 of a whole turn
MODEL_COST_PER_TURN = 0.001    # example price: about a tenth of a cent per account turn on Haiku

turns_cpu = 180_000 / (VCPU * SECONDS_PER_TURN)
turns_mem = 360_000 / (GIB * SECONDS_PER_TURN)
turns = min(turns_cpu, turns_mem, 2_000_000)
print(f"CPU allows {turns_cpu:,.0f} turns, memory {turns_mem:,.0f}, requests 2,000,000")
print(f"Free turns a month: about {turns:,.0f}, if every turn runs alone (overlapping turns are billed once)")
print(f"Model cost for those turns: about ${turns * MODEL_COST_PER_TURN:,.2f} (example prices)")
