# w02/window_steps.py
# Two small calculations: how a chat grows from call to call, and how much memory a window needs. No model call needed.
INSTRUCTIONS, QUESTION, ANSWER = 500, 60, 250   # tokens, the same as in history_growth.py
WINDOW = 4096
# Llama 3.1 8B: 2 lists for each token, 32 layers, 8 groups, 128 numbers in a list, 2 bytes for a number
BYTES_PER_TOKEN = 2 * 32 * 8 * 128 * 2


def call(n):
    """Call n sends the instructions, all earlier questions and answers, and the new question."""
    return INSTRUCTIONS + (n - 1) * (QUESTION + ANSWER) + QUESTION


def together(n):
    return sum(call(i) for i in range(1, n + 1))


def first_too_long(window):
    n = 1
    while call(n) <= window:
        n += 1
    return n


def memory_gb(window):
    return window * BYTES_PER_TOKEN / 1024 ** 3


if __name__ == "__main__":
    for n in (1, 2, 3, 4, 20):
        print(f"call {n:2}: {call(n):6,} tokens   all calls so far: {together(n):6,}")
    n = first_too_long(WINDOW)
    print(f"window {WINDOW:,}: call {n - 1} sends {call(n - 1):,}, call {n} sends {call(n):,} and does not fit")
    print(f"memory for one token: {BYTES_PER_TOKEN // 1024} KB, for 8 tokens: {8 * BYTES_PER_TOKEN // 1024 ** 2} MB")
    for window in (WINDOW, 32 * WINDOW):
        print(f"memory for a window of {window:7,}: {memory_gb(window):4.1f} GB")
