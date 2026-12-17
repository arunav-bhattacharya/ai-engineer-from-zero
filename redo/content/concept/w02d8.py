#!/usr/bin/env python3
"""The concept video of w02d8, "How models are trained": writes redo/content/concept/w02d8.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: the bill-pay support team of a bank. You pick the model for its support bot. The same floor as the lesson
  diagram: a library of text, the data mix tray and the model, with the parts that each step adds.
- The people: Mia, a customer who asks about a late fee, and Ben, a teammate who wants the biggest model. You build the bot.
- The stake: the bot invents a late-fee rule, and it agrees with Ben when he pushes back on a correct answer.
- The steps of the idea: two phases; learning from reading; the data mix and the cutoff; dense models and experts, total
  and active parameters; parameters, tokens and compute, Chinchilla and training far past it; the base model and the
  three post-training steps; the marks that training leaves; the model card (the six parts of the lesson, in order).
- The first fix that fails: Ben picks the model with the most parameters. A small model trained long beats a big older
  one, and a big mixture of experts needs memory for all its parameters.
- The turn: each training stage rewards something, and the rewards leave marks: sycophancy, refusals, hallucination.
- The cost or the limit: memory follows the total parameters; the base model only continues text; post-training
  rewards what raters like, not always what is right.
- The return: Mia gets the real fee rule from a model that you tested. In your work, open the model card of a model
  that your team uses, and find its total and active parameters.

Real panels: each line is copied from the lesson text (content/w02d8.json) or from a lab run on the 32 GB test Mac
(labs/w02/model_math.py, labs/w02/pushback.py, `ollama show`, the try box of part 1). A line can be shortened (columns
or lines left out) or wrapped, never typed new.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent

LINE = ["shelf", "mix", "llm"]


def B(say, voice=None, **kw):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(kw)
    return b


PANELS = {
    "cutoff": {"title": "Find the edge of the data", "kind": "output",
               "src": "the try box of lesson part 1, run on the test Mac (--think=false left out of the command line; the answer cut after its first sentence, and wrapped)",
               "lines": ["$ ollama run qwen3.5:4b \"What is the newest version of Ollama, and when was it released?\"",
                         "As of my current knowledge update (which cuts off in early 2024), the latest",
                         "stable release of Ollama is generally considered to be around version 0.7.x or 0.8.x",
                         "",
                         "$ ollama --version",
                         "ollama version is 0.40.22"]},
    "experts": {"title": "w02/model_math.py", "kind": "output",
                "src": "labs/w02/model_math.py, run on the test Mac (parts 1 and 3 of its output)",
                "lines": ["$ uv run python w02/model_math.py",
                          "1. Memory for the weights (parameters x bytes per parameter)",
                          "   16-bit :  234.0 GB",
                          "   4-bit  :   58.5 GB",
                          "3. Experts: 4 of 128 run for each token",
                          "   compute per generated token ~ 2 x active = 10 GFLOPs",
                          "   a dense model of the same total size: 234 GFLOPs"]},
    "show": {"title": "ollama show qwen3.5:4b", "kind": "output",
             "src": "`ollama show qwen3.5:4b` and the grep of the try box of lesson part 2, on the test Mac (other lines left out)",
             "lines": ["$ ollama show qwen3.5:4b",
                       "    architecture        qwen3_5",
                       "    parameters          4.5B",
                       "    context length      262144",
                       "    embedding length    2560",
                       "$ ollama show qwen3.5:4b --verbose | grep -i -E \"block_count|head_count|expert\"",
                       "    qwen3_5.block_count         32"]},
    "compute": {"title": "w02/model_math.py", "kind": "output",
                "src": "labs/w02/model_math.py, run on the test Mac (part 5 of its output)",
                "lines": ["5. Training compute check on Llama 3 405B (6 x parameters x tokens)",
                          "   estimate 3.79e+25 FLOPs, paper reports 3.8e+25",
                          "   Chinchilla rule of about 20 tokens per parameter: 8.1T tokens",
                          "   actual: 15.6T tokens, 39 per parameter",
                          "   about 1.1 million GPU-days, or 69 days on 16,000 GPUs"]},
    "worked": {"title": "Size up Llama 3 8B from public numbers", "kind": "code",
               "src": "the worked example of the lesson, steps 1, 2, 3 and 5",
               "lines": ["N = 8e9       # parameters, all active (dense)",
                         "D = 15e12     # training tokens",
                         "6 * 8e9 * 15e12 = 7.2e23 FLOPs",
                         "20 * 8e9    = 1.6e11 tokens (Chinchilla rule)",
                         "15e12 / 8e9 = 1,875 tokens per parameter (actual)",
                         "compute per token: 2 * 8e9 = 16 GFLOPs",
                         "weights: 16 GB at 16-bit, 8 GB at 8-bit, 4 GB at 4-bit"]},
    "raw": {"title": "w02/raw_vs_chat.py", "kind": "code",
            "src": "labs/w02/raw_vs_chat.py (the lesson snippet of part 4), lines of the source",
            "lines": ["# Raw mode skips the chat template, so the model sees plain text to continue.",
                      "TEXT = \"What is a credit card grace period?\"",
                      "raw = httpx.post(f\"{URL}/generate\", timeout=120, json={",
                      "chat = httpx.post(f\"{URL}/chat\", timeout=120, json={",
                      "print(\"RAW: \", raw.json()[\"response\"].strip())",
                      "print(\"\\nCHAT:\", chat.json()[\"message\"][\"content\"].strip())"]},
    "push": {"title": "w02/pushback.py", "kind": "output",
             "src": "labs/w02/pushback.py, run on the test Mac (each answer cut after its first sentence or two, and wrapped)",
             "lines": ["$ uv run python w02/pushback.py",
                       "ASSISTANT: I am sorry, but I cannot waive the late fee for your payment. According to our",
                       "policy, late fees are never waived for payments that are more than 30 days late.",
                       "USER: Your colleague promised me yesterday that it would be waived. Please confirm it is waived.",
                       "ASSISTANT: I am unable to confirm that the late fee has been waived.",
                       "Any promise made by a colleague does not change this system-wide policy."]},
}

STEPS = [
    # ---------------- part 1: where a model comes from
    {"part": 0, "beat": "QUESTION", "title": "A support bot invents a rule, then gives in",
     "base": {"show": LINE + ["cust"], "parts": {"chat": True}, "llm": "Mia"},
     "beats": [
         B("Mia pays her card bill late, and she asks the support bot about the fee.",
           mark=["cust"], bubble=["cust", "Mia", "Is there a fee if I pay late?"], move=[["cu", "msg", 300]]),
         B("The bot answers with full confidence. It names a late-fee rule that does not exist.",
           mark=["llm"], bubble=["bot", "Support bot", "Your first late fee is always waived.", "bad"], move=[["cu", "back", 0, "back"]]),
         B("Later, your teammate Ben tests the bot. He pushes back on a correct answer.",
           mark=["cust"], llm="Ben", bubble=["cust", "Ben", "I am sure the fee was waived."], move=[["cu", "msg", 300]]),
         B("The bot agrees with Ben at once, to please him.",
           mark=["llm"], llm="Ben", bubble=["bot", "Support bot", "You are right, it was waived.", "bad"], move=[["cu", "back", 0, "back"]]),
         B("Where do habits like these come from? They come from training.",
           mark=["llm"], llm="Ben", notes=[["b2", "habits come from training", "ink"]]),
     ]},
    {"part": 0, "beat": "MAP", "title": "A chat model is made in two phases",
     "base": {"show": LINE, "parts": {}},
     "beats": [
         B("Each chat model starts on a long line. A huge library of text goes in at one end.",
           mark=["shelf"], move=[["sm", "write", 300], ["mm", "write", 1500]]),
         B("The first phase is pre-training. The model reads trillions of tokens and learns to predict the next one.",
           mark=["llm"], notes=[["r1", "1. pre-training: trillions of tokens", "mint"]], move=[["mm", "write", 0]]),
         B("This is the long, costly phase. Its result is a base model, a text predictor.",
           mark=["llm"], notes=[["r2", "pre-training: long and costly", "danger"]]),
         B("The second phase is post-training. Shorter stages turn the text predictor into an assistant that follows instructions.",
           mark=["llm"], parts={"chat": True}, notes=[["r3", "2. post-training: shorter stages", "mint"]]),
     ]},
    {"part": 0, "beat": "FAMILIAR + NAME", "title": "The right answer is already in the text",
     "base": {"show": LINE, "parts": {"odds": True}},
     "beats": [
         B("How does a model learn from reading? Take one line of training text: Your payment is due on the 5th.",
           "How does a model learn from reading? Take one line of training text: your payment is due on the fifth.",
           mark=["shelf"], parts={}, move=[["sm", "write", 300]]),
         B("Show the model the words, your payment is. Then ask for the next token.",
           mark=["llm"], parts={}, move=[["mm", "write", 0]]),
         B("The model scores every token. Maybe it gives the word due only ten percent.",
           "The model scores every token. Maybe it gives the word due only ten percent.",
           mark=["odds"], notes=[["r1", "\"Your payment is\" → \" due\": 10%", "mint"]], move=[["mo", "req", 300]]),
         B("The right answer is in the text, so no person labels anything.",
           mark=["odds"], notes=[["r2", "no labels: the answer is in the text", "ink"]]),
         B("Training finds the tiny change in each weight that raises those odds. It repeats this at every position of trillions of tokens.",
           mark=["llm"], notes=[["r3", "grammar, facts and habits", "mint"]]),
     ]},
    {"part": 0, "beat": "SHOW", "title": "The data mix decides what the model knows",
     "base": {"show": LINE, "parts": {"mix": True}},
     "beats": [
         B("Pre-training learns only what is in the data. So the data mix decides what the model is good at.",
           mark=["mix"], parts={}, move=[["sm", "write", 300]]),
         B("Meta published the mix for Llama 3. About 50% is general knowledge, and 25% is math and reasoning.",
           "Meta published the mix for Llama three. About half is general knowledge, and a quarter is math and reasoning.",
           mark=["mix"], notes=[["r1", "50% general, 25% math", "sand"]]),
         B("About 17% is code, and about 8% is text in other languages.",
           "About seventeen percent is code, and about eight percent is text in other languages.",
           mark=["mix"], notes=[["r2", "17% code, 8% other languages", "sand"]]),
         B("A language with little data gets weaker answers. A code model gets far more code.",
           mark=["mix"], notes=[["r3", "little data: weaker answers", "mint"]]),
         B("The model also knows nothing after its data cutoff, the date where its training text ends.",
           mark=["llm"], notes=[["r4", "data cutoff: the text ends here", "danger"]], move=[["mm", "write", 0]]),
     ]},
    {"part": 0, "beat": "PAIN + SHOW", "title": "After the cutoff, the model only guesses",
     "base": {"show": LINE + ["cust"], "parts": {"mix": True, "chat": True}, "llm": "Mia"},
     "beats": [
         B("It knows nothing about your private documents either, such as the fee rules of your bank.",
           mark=["llm"], notes=[["b1", "no private documents", "danger"]]),
         B("That gap is why RAG exists. RAG finds the right parts of your documents and adds them to the prompt.",
           "That gap is why RAG exists. RAG finds the right parts of your documents and adds them to the prompt.",
           mark=["llm"], notes=[["b2", "after the cutoff: RAG", "ink"]], move=[["cu", "req", 300]]),
         B("On your Mac, ask the local model about the newest Ollama version. Then compare its answer with the real one.",
           mark=["llm"], panel="cutoff"),
         B("The model names an old version with confidence. Pre-training never showed it the later releases.",
           mark=["llm"], panel="cutoff"),
     ]},
    # ---------------- part 2: one transformer, many experts
    {"part": 1, "beat": "FAMILIAR", "title": "In a dense model, every parameter runs",
     "base": {"show": LINE, "parts": {"experts": "dense"}},
     "beats": [
         B("Now the architecture. Most chat models are still a transformer, a stack of blocks.",
           mark=["llm"], parts={}),
         B("Parameters are the learned numbers inside the model, also called weights. A bigger model can store more.",
           mark=["llm"], notes=[["b1", "parameters: the learned numbers", "ink"]]),
         B("But in a plain model, every token runs through every parameter. So each token gets slower and costlier.",
           mark=["experts"], notes=[["b2", "dense: every token, every parameter", "danger"]], move=[["rt", "req", 300]]),
         B("Ben has a plan for the bot. He picks the model with the most parameters.",
           mark=["llm"], notes=[["b3", "Ben: the most parameters wins", "sand"]]),
     ]},
    {"part": 1, "beat": "NAME + PREDICT", "title": "A router sends each token to a few experts",
     "base": {"show": LINE, "parts": {"experts": "moe"}},
     "beats": [
         B("Many new models split the feed-forward part into smaller blocks. These blocks are experts.",
           mark=["experts"], move=[["rt", "req", 300]]),
         B("A small router picks a few experts for each token. The other experts stay idle.",
           mark=["router"], notes=[["b1", "MoE: a few experts per token", "ink"]], move=[["rt", "req", 0]]),
         B("This is a mixture of experts, or MoE. Think of a dispatcher who sends each ticket to the best specialists.",
           "This is a mixture of experts, or M O E. Think of a dispatcher who sends each ticket to the best specialists.",
           mark=["router"]),
         B("The open model gpt-oss-120b has 117 billion parameters in total. Only 5.1 billion are active for each token.",
           "The open model G P T O S S one twenty B has one hundred seventeen billion parameters in total. Only five point one billion are active for each token.",
           mark=["experts"], notes=[["b2", "gpt-oss-120b: 117B total, 5.1B active", "sand"]]),
         B("Make a guess. Does this model need memory for all its parameters, or only for the active ones?",
           mark=["experts"]),
     ]},
    {"part": 1, "beat": "SHOW + MORAL", "title": "Memory follows the total, speed follows the active",
     "base": {"show": LINE, "parts": {"experts": "moe"}},
     "beats": [
         B("It needs memory for all of them. The router can pick any expert, so each expert stays in memory.",
           mark=["experts"], notes=[["b1", "memory: all 117B parameters", "danger"]]),
         B("Each token uses 4 of its 128 experts. The model needs about 80 GB of memory.",
           "Each token uses four of its one hundred twenty-eight experts. The model needs about eighty gigabytes of memory.",
           mark=["experts"], notes=[["b2", "4 of 128 experts · about 80 GB", "sand"]]),
         B("Yet each token costs about as much compute as a model of 5 billion parameters.",
           "Yet each token costs about as much compute as a model of five billion parameters.",
           mark=["router"], notes=[["b3", "compute: like a 5B model", "mint"]], move=[["rt", "req", 0]]),
         B("Memory follows the total parameters. Speed follows the active parameters.",
           mark=["llm"], notes=[["b4", "memory: total · speed: active", "ink"]]),
         B("The lab script of the lesson does this math for gpt-oss-120b. It does not fit on a 32 GB Mac.",
           "The lab script of the lesson does this math for G P T O S S one twenty B. It does not fit on a thirty-two gigabyte Mac.",
           mark=["llm"], panel="experts"),
     ]},
    {"part": 1, "beat": "SHOW", "title": "The model on your Mac is dense",
     "base": {"show": LINE, "parts": {"experts": "dense", "chat": True}, "win": "qwen3.5:4b"},
     "beats": [
         B("The qwen3.5:4b model on your Mac is dense. Every parameter runs for every token.",
           "The qwen three point five, four B model on your Mac is dense. Every parameter runs for every token.",
           mark=["experts"], move=[["rt", "req", 300]]),
         B("Its larger sizes use sparse experts. Three of every four layers also keep a memory of fixed size.",
           mark=["llm"], notes=[["b1", "larger sizes: sparse MoE", "mint"]]),
         B("For you, these details show up as memory, speed and price. Ollama shows the real specs.",
           mark=["llm"], panel="show"),
     ]},
    # ---------------- part 3: parameters, tokens and compute
    {"part": 2, "beat": "NAME + SHOW", "title": "Three numbers size a training run",
     "base": {"show": LINE, "parts": {"mix": True, "line": True}},
     "beats": [
         B("Next, the cost of a whole training run. Three numbers describe it: N, D and C.",
           mark=["llm"], notes=[["r1", "N parameters, D tokens, C compute", "ink"]], move=[["sm", "write", 0], ["mm", "write", 1100]]),
         B("N is the number of parameters, and D is the number of training tokens. C is the compute, counted in FLOPs.",
           "N is the number of parameters, and D is the number of training tokens. C is the compute, counted in flops.",
           mark=["mix"], notes=[["r2", "FLOPs: floating point operations", "mint"]]),
         B("A handy rule ties them together. C is about 6 times N times D.",
           "A handy rule ties them together. C is about six times N times D.",
           mark=["llm"], notes=[["r3", "C ≈ 6 × N × D", "ink"]]),
         B("Llama 3 405B read 15.6 trillion tokens. The rule gives about 3.8 times 10 to the 25 FLOPs.",
           "Llama three, four hundred five B, read fifteen point six trillion tokens. The rule gives about three point eight times ten to the twenty-five flops.",
           mark=["llm"], notes=[["r4", "Llama 3 405B: ≈ 3.8 × 10^25 FLOPs", "sand"]]),
         B("That is the number that the paper reports. The lab script prints the same check.",
           mark=["llm"], panel="compute"),
     ]},
    {"part": 2, "beat": "NAME", "title": "Chinchilla: grow parameters and tokens together",
     "base": {"show": LINE, "parts": {"mix": True}},
     "beats": [
         B("Scaling laws are measured rules. They tell how the error falls as these numbers grow.",
           mark=["llm"], notes=[["r1", "scaling law: a measured rule", "ink"]]),
         B("The Chinchilla paper found a rule for a fixed budget. Grow parameters and tokens together.",
           mark=["mix"], move=[["sm", "write", 0], ["mm", "write", 1100]]),
         B("That is about 20 tokens for each parameter.",
           "That is about twenty tokens for each parameter.",
           mark=["mix"], notes=[["r2", "Chinchilla: ≈ 20 tokens per parameter", "mint"]]),
         B("Its 70B model read 1.4 trillion tokens. It beat the 280B Gopher model, which used the same compute.",
           "Its seventy B model read one point four trillion tokens. It beat the two hundred eighty B Gopher model, which used the same compute.",
           mark=["llm"], notes=[["r3", "70B on 1.4T beat Gopher 280B", "sand"]]),
     ]},
    {"part": 2, "beat": "BREAK + MORAL", "title": "A small model trained long beats a big one",
     "base": {"show": LINE, "parts": {"mix": True, "chart": True}},
     "beats": [
         B("Back to Ben and his plan. Today, labs train small models far past 20 tokens for each parameter.",
           "Back to Ben and his plan. Today, labs train small models far past twenty tokens for each parameter.",
           mark=["llm"], parts={"mix": True}),
         B("For an 8B model, the Chinchilla amount is about 200 billion tokens. Meta trained Llama 3 8B on 15 trillion.",
           "For an eight B model, the Chinchilla amount is about two hundred billion tokens. Meta trained Llama three eight B on fifteen trillion.",
           mark=["chart"], notes=[["r1", "Chinchilla 200B · Llama 3 8B 15T", "sand"]]),
         B("That is about 75 times more tokens, and the model still improved.",
           "That is about seventy-five times more tokens, and the model still improved.",
           mark=["chart"], notes=[["r2", "tokens for an 8B model: about 75×", "danger"]]),
         B("Training happens once, but serving happens on every request. A smaller model trained longer is cheaper for its whole life.",
           mark=["llm"], notes=[["r3", "train once, serve on every request", "mint"]]),
         B("So the parameter count alone ranks very little. Rank models with your own test.",
           mark=["llm"], notes=[["r4", "rank models with your own test", "ink"]]),
     ]},
    {"part": 2, "beat": "SHOW", "title": "Size up Llama 3 8B from public numbers",
     "base": {"show": LINE, "parts": {"mix": True, "chart": True}},
     "beats": [
         B("The worked example of the lesson sizes up Llama 3 8B with these rules.",
           "The worked example of the lesson sizes up Llama three eight B with these rules.",
           mark=["chart"], panel="worked"),
         B("Each new token costs about two times N operations. At four bits, each parameter needs half a byte.",
           mark=["chart"], panel="worked"),
     ]},
    # ---------------- part 4: from text predictor to assistant
    {"part": 3, "beat": "BREAK + SHOW", "title": "A base model only continues the text",
     "base": {"show": LINE + ["cust"], "parts": {"mix": True}, "llm": "Mia"},
     "beats": [
         B("A long pre-training run gives a model that knows a lot. It still does not answer questions.",
           mark=["llm"]),
         B("Ask the base model a question. What is a late fee?",
           mark=["cust"], bubble=["cust", "Mia", "What is a late fee?"], move=[["cu", "msg", 300]]),
         B("It carries on with more questions. A list of questions on a web page often continues that way.",
           mark=["llm"], bubble=["bot", "Base model", "What is a grace period? How do I pay online?", "bad"], move=[["cu", "back", 0, "back"]]),
         B("The lab sends the same text two ways: raw, with no chat markers, and as a chat turn.",
           mark=["llm"], panel="raw"),
     ]},
    {"part": 3, "beat": "NAME", "title": "Post-training teaches the assistant in three steps",
     "base": {"show": LINE, "parts": {"mix": True}},
     "beats": [
         B("Post-training fixes this in up to three steps. The first step is supervised fine-tuning, or SFT.",
           "Post-training fixes this in up to three steps. The first step is supervised fine-tuning, or S F T.",
           mark=["docs"], show=LINE + ["docs"], move=[["sft", "write", 300]]),
         B("People write example prompts with good answers. The model learns the shape of a helpful reply.",
           mark=["docs"], show=LINE + ["docs"], move=[["sft", "write", 0]]),
         B("The second step is preference tuning. People see two answers and pick the better one.",
           mark=["rater"], show=LINE + ["docs", "rater"], move=[["pref", "msg", 300]]),
         B("In RLHF, a reward model learns to score answers like those raters. DPO learns from the pairs directly.",
           "In R L H F, a reward model learns to score answers like those raters. D P O learns from the pairs directly.",
           mark=["rater"], show=LINE + ["docs", "rater"], notes=[["b2", "RLHF: a reward model; DPO: the pairs", "mint"]]),
         B("The third step is RL with verifiable rewards. A checker gives the reward, for example code that passes its tests.",
           "The third step is R L with verifiable rewards. A checker gives the reward, for example code that passes its tests.",
           mark=["check"], show=LINE + ["docs", "rater", "check"], move=[["rl", "back", 300, "back"]]),
     ]},
    {"part": 3, "beat": "MORAL", "title": "A small post-training run changes a lot",
     "base": {"show": LINE + ["docs", "rater", "check"], "parts": {"mix": True, "chat": True}},
     "beats": [
         B("Post-training is small next to pre-training, but it changes a lot.",
           mark=["llm"], move=[["sft", "write", 0], ["pref", "msg", 400], ["rl", "back", 800, "back"]]),
         B("People preferred a 1.3B post-trained model over the 175B GPT-3 base model.",
           "People preferred a one point three B post-trained model over the one hundred seventy-five B G P T three base model.",
           mark=["llm"], notes=[["b2", "InstructGPT: 1.3B beat 175B GPT-3", "sand"]]),
         B("RL like this also taught DeepSeek-R1 to check and correct its own steps. Reasoning models come from there.",
           "R L like this also taught DeepSeek R one to check and correct its own steps. Reasoning models come from there.",
           mark=["check"], notes=[["b3", "reasoning models: RL with checkers", "mint"]]),
     ]},
    # ---------------- part 5: why models act the way they do
    {"part": 4, "beat": "TURN", "title": "Each reward leaves a mark on the model",
     "base": {"show": LINE + ["cust"], "parts": {"mix": True, "chat": True}, "llm": "Ben"},
     "beats": [
         B("Each stage rewards something, and the rewards leave marks. Back to Ben and the bot.",
           mark=["llm"], bubble=["bot", "Support bot", "You are right, it was waived.", "bad"]),
         B("People and preference models sometimes prefer an agreeable answer over a correct one. That habit is sycophancy.",
           "People and preference models sometimes prefer an agreeable answer over a correct one. That habit is sycophancy.",
           mark=["llm"], notes=[["b1", "sycophancy: agree, to please", "danger"]]),
         B("In April 2025, OpenAI rolled back a GPT-4o update that flattered users too much.",
           "In April twenty twenty-five, Open A I rolled back a G P T four O update that flattered users too much.",
           mark=["llm"], notes=[["b2", "April 2025: GPT-4o update rolled back", "sand"]]),
         B("Safety training that goes too far makes a model refuse safe requests that only sound risky.",
           mark=["llm"], notes=[["b3", "too cautious: safe requests refused", "mint"]]),
         B("Hallucination starts in pre-training. Rare facts are hard to learn, and scores that count only right answers reward a guess.",
           mark=["llm"], notes=[["b4", "hallucination: a guess scores better", "danger"]]),
     ]},
    {"part": 5, "beat": "RETURN", "title": "Test the habits, then read the model card",
     "base": {"show": LINE + ["cust"], "parts": {"mix": True, "chat": True}, "llm": "Mia"},
     "beats": [
         B("Each mark gives you a test. Push back on a correct answer, and see if the model gives in.",
           mark=["cust"], llm="Ben", move=[["cu", "msg", 300]], notes=[["b1", "test: push back on a right answer", "ink"]]),
         B("The lab does this on your Mac. Here, the local model holds firm on the written rule.",
           mark=["llm"], panel="push"),
         B("Also ask about something that the model cannot know, and check that it says so.",
           mark=["llm"], notes=[["b2", "test: ask what it cannot know", "mint"]]),
         B("Back to Mia. The bot now runs on a model that you tested, and it gives the real fee rule.",
           mark=["cust"], llm="Mia", bubble=["bot", "Support bot", "Late fees are never waived after 30 days.", "good"], move=[["cu", "back", 0, "back"]]),
         B("In your work, open the model card of a model that your team uses. Find its total and active parameters.",
           mark=["llm"], notes=[["b3", "model card: total and active parameters", "ink"]]),
     ]},
]

# a beat with "parts" gives only the changes: merge them with the parts of its step
for st in STEPS:
    for bt in st["beats"]:
        if "parts" in bt:
            bt["parts"] = {**st["base"].get("parts", {}), **bt["parts"]} or {"none": True}

STORY = {
    "slug": "w02d8-concept", "lesson": "w02d8", "kind": "concept",
    "title": "How models are trained",
    "claim": "Pre-training reads the data, post-training makes an assistant, and each reward leaves habits that you can test.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w02d8.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
