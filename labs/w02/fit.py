# w02/fit.py: keep the rules and the newest messages of a chat inside a budget of tokens
import tiktoken

ENC = tiktoken.get_encoding("o200k_base")


def count(messages):
    return sum(len(ENC.encode(m["content"])) for m in messages)


def fit(messages, budget):
    rules, chat = messages[0], messages[1:]
    while len(chat) > 1 and count([rules] + chat) > budget:
        chat = chat[1:]          # the oldest message goes first
    return [rules] + chat
