#!/usr/bin/env python3
"""The concept video of w02d1, "Tokens": writes redo/content/concept/w02d1.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: a support bot of a bill-pay app that answers in English, Hindi and Bengali. The same floor as the lesson
  stage: the customer, your app, the tokenizer and the LLM; the training text of the tokenizer; a card mask between
  your app and the tokenizer at the end.
- The people: Emma, the product manager who asks for a cost estimate, and Nina, a customer who writes in Bengali.
  You build the bot.
- The stake: the estimate counts words, but the bill counts tokens. The estimate is low, and lower still for Hindi
  and Bengali.
- The steps of the idea: the round trip from text to IDs and back; the pieces of four texts; byte pair encoding and its
  merges; the same sentence in three languages on two tokenizers; the count of the model that you ship; tokens as the
  meter of price, window, cap and speed; the strange answers and the card number (the six parts of the lesson, in order).
- The first fix that fails: add the product name as one token. Each model family trains its own tokenizer, and it is
  fixed before the model trains.
- The turn: count tokens, never words, with the tokenizer that you ship, for each language that you serve.
- The cost or the limit: output costs about 5 times as much as input; the chat format adds tokens that you do not see;
  an LLM token protects nothing.
- The return: Emma gets an estimate measured for each language. In your code, find each place that estimates size in
  words, and each place that sends a raw card number to a model.

Real panels: each line is copied from the lesson text (content/w02d1.json) or from a lab run on the 32 GB test Mac
(labs/w02/peek_tokens.py, tiny_bpe.py, count_tokens.py, claude_count.py with qwen3.5:4b, cost_per_request.py). A line
can be shortened, never typed new.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent

HUB = ["cust", "app", "tok", "llm"]
EN = ["Your", " bill", " is", " due", " on", " Friday", "."]


def B(say, voice=None, **kw):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(kw)
    return b


PANELS = {
    "peek": {"title": "w02/peek_tokens.py", "kind": "output",
             "src": "labs/w02/peek_tokens.py, run on the test Mac; lesson part 1 try box",
             "lines": ["$ uv run python w02/peek_tokens.py",
                       "' bill'                   1 tokens  ids=[6713]  pieces=[' bill']",
                       "' Payment'                1 tokens  ids=[26873]  pieces=[' Payment']",
                       "' payment'                1 tokens  ids=[9277]  pieces=[' payment']",
                       "' idempotency'            3 tokens  ids=[1211, 189183, 2799]  pieces=[' id', 'empot', 'ency']"]},
    "bpe": {"title": "w02/tiny_bpe.py", "kind": "output",
            "src": "labs/w02/tiny_bpe.py, run on the test Mac; lesson worked example and part 2 try box",
            "lines": ["$ uv run python w02/tiny_bpe.py",
                      "start: [97, 97, 97, 98, 100, 97, 97, 97, 98, 97, 99]",
                      "merge 1: (97, 97) -> 256 b'aa'  now [256, 97, 98, 100, 256, 97, 98, 97, 99]",
                      "merge 2: (256, 97) -> 257 b'aaa'  now [257, 98, 100, 257, 98, 97, 99]",
                      "merge 3: (257, 98) -> 258 b'aaab'  now [258, 100, 258, 97, 99]",
                      "decoded: aaabdaaabac | round trip ok: True"]},
    "langs": {"title": "w02/count_tokens.py · o200k_base", "kind": "output",
              "src": "labs/w02/count_tokens.py, run on the test Mac (the lines of the pieces and of the other texts left out); lesson part 3 try box",
              "lines": ["$ uv run python w02/count_tokens.py",
                        "English        7 tokens   3.9 chars/token   1.0x English",
                        "Hindi          9 tokens   3.1 chars/token   1.3x English",
                        "Bengali        7 tokens   4.0 chars/token   1.0x English"]},
    "count": {"title": "w02/claude_count.py", "kind": "output",
              "src": "labs/w02/claude_count.py, run on the test Mac with the local model; lesson part 4 (the same lines are in the lesson text)",
              "lines": ["$ uv run python w02/claude_count.py",
                        "model: qwen3.5:4b",
                        "English   44 chars   23 input tokens",
                        "Hindi     55 chars   38 input tokens",
                        "Bengali   39 chars   32 input tokens"]},
    "cost": {"title": "w02/cost_per_request.py", "kind": "output",
             "src": "labs/w02/cost_per_request.py, run on the test Mac (example prices: $1 and $5 for each million tokens); lesson part 5",
             "lines": ["$ uv run python w02/cost_per_request.py",
                       "per request: $0.0035  (input $0.0020, output $0.0015)",
                       "per day at 100,000 requests: $350"]},
    "card": {"title": "w02/count_tokens.py · a card number", "kind": "output",
             "src": "labs/w02/count_tokens.py, run on the test Mac (the card number line and its pieces); lesson part 6",
             "lines": ["Card number   11 tokens   1.7 chars/token   1.6x English",
                       "             pieces: ['411', '1', ' ', '111', '1', ' ', '111', '1', ' ', '111', '1']"]},
}

STEPS = [
    # ---------------- part 1: what the model really reads
    {"part": 0, "beat": "QUESTION", "title": "An estimate in words, a bill in tokens",
     "base": {"show": HUB, "parts": []},
     "beats": [
         B("Your support bot answers in English, Hindi and Bengali. Emma, your product manager, asks for a cost estimate.",
           mark=["app"], notes=[["r1", "English · Hindi · Bengali", "mint"]]),
         B("You count the words of a typical chat, and you multiply by the price on the pricing page.",
           mark=["app"], notes=[["r2", "words × price", "sand"]]),
         B("But the price is in dollars for each million tokens. So the estimate is wrong.",
           mark=["llm"], notes=[["r3", "price: per million tokens", "danger"]]),
         B("What does a model count, and why does the language change the bill?",
           mark=["tok"]),
     ]},
    {"part": 0, "beat": "NAME", "title": "The model reads numbers, never words",
     "base": {"show": HUB, "parts": []},
     "beats": [
         B("A model is one large math formula, and math works only on numbers. So a model never sees letters or words.",
           mark=["llm"], notes=[["r1", "a model reads numbers", "ink"]]),
         B("A tokenizer divides your text into pieces. Each piece is a token.",
           mark=["tok"], parts=[EN], move=[["at", "req", 0]]),
         B("The tokenizer replaces each token with its ID number. The model reads the list of numbers.",
           "The tokenizer replaces each token with its I D number. The model reads the list of numbers.",
           mark=["tok"], parts=[EN], move=[["tl", "msg", 0]], notes=[["r2", "token → ID number", "mint"]]),
         B("The model writes new numbers, one at a time. The tokenizer changes them back into text.",
           mark=["llm"], parts=[EN], move=[["tl", "back", 0, "back"], ["at", "back", 1100, "back"]], notes=[["r3", "numbers back into text", "mint"]]),
     ]},
    {"part": 0, "beat": "SHOW", "title": "A common word is one piece",
     "base": {"show": HUB, "parts": []},
     "beats": [
         B("A common word, such as bill, is one token. The space before the word is a part of the token.",
           mark=["tok"], parts=[[" bill"]], notes=[["r1", "common word: one token", "mint"]]),
         B("A rare word, such as idempotency, divides into two or more pieces.",
           mark=["tok"], parts=[[" bill"], [" id", "empot", "ency"]], notes=[["r2", "rare word: pieces", "sand"]]),
         B("Payment with a capital letter and payment in lower case get different IDs.",
           "Payment with a capital letter, and payment in lower case, get different I Ds.",
           mark=["tok"], panel="peek"),
         B("The full list of the tokens of a tokenizer is its vocabulary. It has tens of thousands of entries or more.",
           mark=["tok"], notes=[["r3", "vocabulary: all tokens", "ink"]]),
     ]},
    {"part": 0, "beat": "MORAL", "title": "One hundred words are about 130 tokens",
     "base": {"show": HUB, "parts": []},
     "beats": [
         B("Back to the estimate for Emma. In English, 100 words are about 130 tokens.",
           "Back to the estimate for Emma. In English, one hundred words are about one hundred thirty tokens.",
           mark=["app"], notes=[["r1", "100 words ≈ 130 tokens", "mint"]]),
         B("So the real cost is about 30 percent higher than the estimate. Code, numbers and other languages make the gap larger.",
           "So the real cost is about thirty percent higher than the estimate. Code, numbers and other languages make the gap larger.",
           mark=["app"], notes=[["r2", "the real cost: about 30% higher", "danger"]]),
         B("A token is a different unit from a word. Count tokens, never words.",
           mark=["tok"], notes=[["r3", "count tokens, never words", "ink"]]),
     ]},
    # ---------------- part 2: how a tokenizer learns its pieces
    {"part": 1, "beat": "FAMILIAR", "title": "Pieces of words sit between letters and words",
     "base": {"show": HUB + ["docs"], "parts": []},
     "beats": [
         B("A tokenizer learns its pieces from text, before the model trains. Why pieces of words?",
           mark=["docs"], move=[["dt", "write", 0]]),
         B("Single letters keep the vocabulary small, but each text becomes long. A long text is slow and expensive.",
           mark=["tok"], notes=[["r1", "letters: long texts", "danger"]]),
         B("Full words keep a text short, but the vocabulary becomes very large. A new product name has no entry.",
           mark=["tok"], notes=[["r2", "words: a huge vocabulary", "danger"]]),
         B("Pieces of words are between the two.",
           mark=["tok"], notes=[["r3", "pieces: the middle way", "mint"]]),
     ]},
    {"part": 1, "beat": "NAME", "title": "Byte pair encoding merges the most frequent pair",
     "base": {"show": HUB + ["docs"], "parts": []},
     "beats": [
         B("The most common method is byte pair encoding, or BPE. It works on bytes, small numbers from 0 to 255.",
           "The most common method is byte pair encoding, or B P E. It works on bytes, small numbers from zero to two hundred fifty-five.",
           mark=["tok"], notes=[["r1", "BPE: byte pair encoding", "ink"]]),
         B("In the UTF-8 format, an English letter is one byte. A Hindi or Bengali letter is three bytes.",
           "In the U T F eight format, an English letter is one byte. A Hindi or Bengali letter is three bytes.",
           mark=["docs"], notes=[["r2", "UTF-8: English 1 byte, Bengali 3", "sand"]]),
         B("Start with the 256 byte values. Count each pair of neighbors in the training text.",
           "Start with the two hundred fifty-six byte values. Count each pair of neighbors in the training text.",
           mark=["docs"], move=[["dt", "write", 0]], notes=[["r3", "1. 256 bytes · 2. count pairs", "mint"]]),
         B("Join the most frequent pair into one new token. Then count again, tens of thousands of times.",
           mark=["tok"], notes=[["r4", "3. merge the top pair · repeat", "mint"]]),
     ]},
    {"part": 1, "beat": "SHOW", "title": "Three merges make 11 bytes into 5 tokens",
     "base": {"show": HUB + ["docs"], "parts": []},
     "beats": [
         B("Take the toy string a a a b d a a a b a c. In the first round, the pair a a wins and becomes token 256.",
           "Take a toy string of eleven letters. In the first round, the pair A A wins and becomes token two hundred fifty-six.",
           mark=["tok"], panel="bpe"),
         B("After three merges, 11 bytes become 5 tokens. Decode them, and you get the original string back.",
           "After three merges, eleven bytes become five tokens. Decode them, and you get the original string back.",
           mark=["tok"], panel="bpe"),
         B("The base is bytes, so a tokenizer can encode each text. No word is unknown.",
           mark=["tok"], notes=[["r1", "bytes underneath: nothing unknown", "mint"]]),
         B("GPT-2 has 50,257 tokens. That is 256 bytes, 50,000 merges and one end token.",
           "G P T two has fifty thousand two hundred fifty-seven tokens. That is two hundred fifty-six bytes, fifty thousand merges, and one end token.",
           mark=["tok"], notes=[["r2", "GPT-2: 256 + 50,000 + 1", "sand"]]),
     ]},
    {"part": 1, "beat": "OBVIOUS FIX", "title": "Your product name cannot become one token",
     "base": {"show": HUB + ["docs"], "parts": []},
     "beats": [
         B("So you try a quick fix. You add your product name to the vocabulary as one token.",
           mark=["tok"], notes=[["r1", "add a token?", "sand"]]),
         B("It does not work. Each model family trains its own tokenizer, and Qwen and Llama use BPE too.",
           mark=["docs"], notes=[["r2", "each family: its own tokenizer", "danger"]]),
         B("The tokenizer is fixed before the model trains. The model learns the meaning of each ID, so a new ID means nothing to it.",
           "The tokenizer is fixed before the model trains. The model learns the meaning of each I D, so a new I D means nothing to it.",
           mark=["llm"], notes=[["r3", "a new ID: no meaning", "danger"]]),
     ]},
    # ---------------- part 3: the same sentence, a different bill
    {"part": 2, "beat": "PAIN + PREDICT", "title": "The same reply costs more in Bengali",
     "base": {"show": ["cust"] + HUB, "parts": []},
     "beats": [
         B("Nina writes in Bengali. Your bot sends one reply in three languages: Your bill is due on Friday.",
           mark=["cust"], bubble=["cust", "Nina", "আপনার বিল শুক্রবার দিতে হবে।"], move=[["ca", "req", 0]]),
         B("The training text of a tokenizer is mostly English, so most frequent pairs come from English.",
           mark=["tok"], notes=[["r1", "training text: mostly English", "sand"]]),
         B("English gets long pieces, and other scripts get short pieces. On an older OpenAI tokenizer, the reply takes 7, 29 and 35 tokens.",
           "English gets long pieces, and other scripts get short pieces. On an older Open A I tokenizer, the reply takes seven, twenty-nine, and thirty-five tokens.",
           mark=["tok"], parts=[EN], notes=[["r2", "older: 7 · 29 · 35 tokens", "danger"]]),
         B("Make a guess. Does a newer tokenizer close the gap?",
           mark=["tok"]),
     ]},
    {"part": 2, "beat": "SHOW + MORAL", "title": "A newer tokenizer closes most of the gap",
     "base": {"show": ["cust"] + HUB, "parts": []},
     "beats": [
         B("For this sentence, it does. A newer OpenAI tokenizer gives 7, 9 and 7 tokens.",
           "For this sentence, it does. A newer Open A I tokenizer gives seven, nine, and seven tokens.",
           mark=["tok"], panel="langs"),
         B("A study of Indian languages found 8 times the tokens of English on an older tokenizer. Newer tokenizers removed about three quarters of that.",
           "A study of Indian languages found eight times the tokens of English on an older tokenizer. Newer tokenizers removed about three quarters of that.",
           mark=["tok"], notes=[["r1", "older: 8 times English", "danger"], ["r2", "newer: about 3/4 less", "mint"]]),
         B("And newer Claude models make about 30 percent more tokens for the same text.",
           "And newer Claude models make about thirty percent more tokens for the same text.",
           mark=["llm"], notes=[["r3", "newer Claude: about 30% more", "sand"]]),
         B("More tokens cost more, and they fill the context window faster. Trust only the number that you measure, on your text.",
           mark=["app"], notes=[["r4", "measure each language", "ink"]]),
     ]},
    # ---------------- part 4: count with the tokenizer you ship
    {"part": 3, "beat": "MAP", "title": "Count with the model that you ship",
     "base": {"show": HUB, "parts": []},
     "beats": [
         B("For a budget or a limit, count with the model that you ship. A rule of thumb gives only a rough size.",
           mark=["llm"], notes=[["r1", "count with the model you ship", "ink"]]),
         B("Ollama gives the token counts in the usage part of each response. Claude has a count tokens endpoint.",
           mark=["llm"], notes=[["r2", "Ollama: usage · Claude: count_tokens", "mint"]]),
         B("For older OpenAI models, the tiktoken package counts on your Mac. GPT-6 has no public tokenizer.",
           "For older Open A I models, the tick token package counts on your Mac. G P T six has no public tokenizer.",
           mark=["tok"], notes=[["r3", "tiktoken: older OpenAI models", "mint"]]),
         B("Ollama has no count endpoint. So the lab asks for an answer of 1 token, and reads the input count.",
           "Ollama has no count endpoint. So the lab asks for an answer of one token, and reads the input count.",
           mark=["app"], panel="count"),
         B("On the test Mac, the English prompt takes 23 tokens, Hindi 38 and Bengali 32.",
           "On the test Mac, the English prompt takes twenty-three tokens, Hindi thirty-eight, and Bengali thirty-two.",
           mark=["app"], panel="count"),
     ]},
    {"part": 3, "beat": "BREAK", "title": "The chat format adds tokens that you never see",
     "base": {"show": HUB, "parts": []},
     "beats": [
         B("The count of a prompt is higher than the count of its text. A chat format puts markers around each message.",
           mark=["tok"], parts=[["<|im_start|>", "user"]], notes=[["r1", "chat markers: extra tokens", "sand"]]),
         B("Send a prompt of one word, Hi. The local model counts 13 tokens, and only one is your text.",
           "Send a prompt of one word, hi. The local model counts thirteen tokens, and only one is your text.",
           mark=["llm"], notes=[["r2", "\"Hi\": 13 tokens, 1 is yours", "danger"]]),
         B("Two tools give two counts for the same text, as two rulers do. Compare only numbers from the same tool.",
           mark=["app"], notes=[["r3", "one tool, one ruler", "ink"]]),
     ]},
    # ---------------- part 5: tokens are the meter
    {"part": 4, "beat": "NAME", "title": "Tokens are the meter of each limit",
     "base": {"show": HUB, "parts": []},
     "beats": [
         B("Tokens set four things. First, the price: one price for each million input tokens, and one for output.",
           mark=["llm"], notes=[["r1", "1. price: input and output", "mint"]]),
         B("Output costs about 5 times as much as input. Second, the context window, a token limit on the input and the output together.",
           "Output costs about five times as much as input. Second, the context window, a token limit on the input and the output together.",
           mark=["llm"], notes=[["r2", "2. the context window", "mint"]]),
         B("Third, max_tokens, the cap on the tokens that the model can write. The cap includes hidden thinking.",
           "Third, max tokens, the cap on the tokens that the model can write. The cap includes hidden thinking.",
           mark=["app"], notes=[["r3", "3. max_tokens, with thinking", "mint"]]),
         B("Fourth, the speed. The model writes one token at a time, so a long reply takes more time.",
           mark=["llm"], notes=[["r4", "4. speed: one token at a time", "mint"]]),
     ]},
    {"part": 4, "beat": "SHOW", "title": "Output tokens cost five times as much",
     "base": {"show": HUB, "parts": []},
     "beats": [
         B("Do the math for one request. Take $1 for each million input tokens and $5 for each million output tokens.",
           "Do the math for one request. Take one dollar for each million input tokens, and five dollars for each million output tokens.",
           mark=["app"], notes=[["r1", "$1 in · $5 out, per million", "sand"]]),
         B("Two thousand input tokens cost $0.0020. Three hundred output tokens cost $0.0015.",
           "Two thousand input tokens cost two tenths of a cent. Three hundred output tokens cost fifteen hundredths of a cent.",
           mark=["app"], panel="cost"),
         B("At 100,000 requests a day, that is $350 a day.",
           "At one hundred thousand requests a day, that is three hundred fifty dollars a day.",
           mark=["app"], panel="cost"),
         B("With 1,200 output tokens, the daily bill grows to $800. And a long system prompt goes out again on each call.",
           "With twelve hundred output tokens, the daily bill grows to eight hundred dollars. And a long system prompt goes out again on each call.",
           mark=["llm"], notes=[["r2", "1,200 output tokens: $800 a day", "danger"]]),
     ]},
    # ---------------- part 6: why tokens explain strange answers
    {"part": 5, "beat": "BREAK", "title": "The model sees pieces, not letters",
     "base": {"show": ["cust"] + HUB, "parts": []},
     "beats": [
         B("A customer asks: How many times does the letter e appear in idempotency?",
           mark=["cust"], bubble=["cust", "Nina", "How many e's are in idempotency?"], move=[["ca", "req", 0], ["at", "req", 1000]]),
         B("The correct answer is 2. On the test Mac, the local model answered 3 on each of six runs.",
           "The correct answer is two. On the test Mac, the local model answered three on each of six runs.",
           mark=["llm"], bubble=["bot", "Bot", "3", "bad"], notes=[["r2", "correct: 2 · the model: 3", "danger"]]),
         B("The model gets three pieces, and no single letters.",
           mark=["tok"], parts=[[" id", "empot", "ency"]]),
         B("Numbers divide into irregular pieces too. In GPT-2, 127 was one token, and 677 became two.",
           "Numbers divide into irregular pieces too. In G P T two, one twenty-seven was one token, and six seven seven became two.",
           mark=["tok"], parts=[[" id", "empot", "ency"], ["127"], [" 6", "77"]], notes=[["r3", "digit math: do it in code", "ink"]]),
     ]},
    {"part": 5, "beat": "TURN + MORAL", "title": "An LLM token protects nothing",
     "base": {"show": ["cust"] + HUB, "parts": []},
     "beats": [
         B("One word has two meanings in your work. In payments, tokenization replaces a card number with a stand-in value.",
           mark=["app"], notes=[["r1", "payments: a stand-in value", "mint"]]),
         B("In LLMs, tokenization divides text into pieces. The two ideas have no relation.",
           "In L L Ms, tokenization divides text into pieces. The two ideas have no relation.",
           mark=["tok"], panel="card"),
         B("A card number that you send to a paid model is still a card number, in the logs of a different company.",
           mark=["llm"], notes=[["r2", "logs: up to 30 days", "danger"]]),
         B("So your code masks card numbers before each model call.",
           show=["cust", "app", "gate", "tok", "llm"], mark=["gate"], move=[["ag", "req", 0], ["gt", "req", 1000]], notes=[["r3", "mask card numbers first", "ink"]]),
     ]},
    {"part": 5, "beat": "RECAP", "title": "Emma gets an estimate in tokens",
     "base": {"show": ["cust", "app", "gate", "tok", "llm"], "parts": []},
     "beats": [
         B("Back to Emma. This time, you count tokens with the model that you ship, for each language.",
           mark=["app"], notes=[["r1", "tokens, per language, your model", "mint"]], move=[["ag", "req", 0], ["gt", "req", 1000], ["tl", "req", 2000]]),
         B("You price input and output apart, and the card mask stays in front of the tokenizer.",
           mark=["gate"], notes=[["r2", "input and output priced apart", "mint"]]),
         B("In your code, find each place that estimates size in words or characters.",
           mark=["app"], notes=[["r3", "look for: size in words", "ink"]]),
         B("Then find each place that sends a raw card number to a model.",
           mark=["gate"], notes=[["r4", "look for: a raw card number", "ink"]]),
     ]},
]

STORY = {
    "slug": "w02d1-concept", "lesson": "w02d1", "kind": "concept",
    "title": "Tokens",
    "claim": "A model reads tokens, not words: count them with the model that you ship, in each language that you serve.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w02d1.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
