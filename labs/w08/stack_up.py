# w08/stack_up.py: errors and tokens stack up over a run. Plain arithmetic, no model.
PER_STEP_OK = 0.95      # example: each step is right 95% of the time
FIRST_CALL = 1_500      # example: tokens in the first call (system prompt, tools, question)
ADDED_PER_STEP = 400    # example: tokens each tool call and result adds to the message list

for steps in (1, 3, 5, 10, 20):
    all_ok = PER_STEP_OK ** steps
    tokens = sum(FIRST_CALL + ADDED_PER_STEP * i for i in range(steps))   # every call resends everything
    print(f"{steps:2} steps: all right {all_ok:4.0%}   input tokens for the run {tokens:7,}")
