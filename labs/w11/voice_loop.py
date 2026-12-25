# w11/voice_loop.py: a voice agent for bills. Speech in, tools, speech out. All on this computer (Ollama, free).
# The model decides what the caller wants. Code checks the values, reads them back, and pays only after a yes.
#   uv run python w11/voice_loop.py                                        you type what the caller says
#   uv run --with faster-whisper==1.2.1 python w11/voice_loop.py --voice   a synthetic caller speaks (no sound is played)
#   uv run --with faster-whisper==1.2.1 python w11/voice_loop.py --times   the time of each stage, 5 runs
import json
import re
import statistics
import sys
import time

import llm
from w11.voice_values import amount, bill, is_yes, say_amount, say_digits

BILLS = {"1001": {"payee": "City Power", "due": 8420}, "1002": {"payee": "Metro Water", "due": 4175},
         "1003": {"payee": "Acme Phone", "due": 6000}}                      # invented data, amounts in cents
ASK_YES = "If so, say: yes, that is right."       # this long yes was heard best in voice_errors.py
SYSTEM = ("You are a voice agent for bill payments. Your words are spoken, so answer in one or two short sentences with no "
          "symbols and no lists. Bills of this caller: "
          + "; ".join(f"bill {n} is {b['payee']}" for n, b in BILLS.items())
          + ". If the caller wants to pay, call request_payment at once, also when a value looks wrong. Do not ask for a "
          "confirmation: code does that. For an amount due, call get_bill. The text comes from speech to text.")
BILL = {"type": "string", "description": "Four digits, for example 1001"}
TOOLS = [
    {"name": "get_bill", "description": "Get the payee and the amount due of one bill. Read only.",
     "input_schema": {"type": "object", "required": ["bill"], "properties": {"bill": BILL}}},
    {"name": "request_payment", "description": "Start a payment. Code asks the caller for a yes before it pays.",
     "input_schema": {"type": "object", "required": ["bill", "amount_usd"],
                      "properties": {"bill": BILL, "amount_usd": {"type": "number"}}}},
]


def ask_model(messages):
    return llm.claude_client().messages.create(model=llm.claude_model(), max_tokens=300, system=SYSTEM, tools=TOOLS,
                                               messages=messages, **llm.claude_extras())


class VoiceAgent:
    """turn() takes the transcript and returns phrases to speak. Then spoken() says how many the caller heard."""

    def __init__(self, model=ask_model):
        self.model, self.history, self.paid = model, [], []
        self.phrases, self.values = [], None     # the last reply, and the last read-back
        self.pending, self.tries = None, 0       # the payment that waits for a yes, and the corrections so far

    def turn(self, heard):
        self.history.append({"role": "user", "content": heard})
        self.phrases = self.confirm(heard) if self.pending else self.think(heard)
        return self.phrases

    def spoken(self, count):
        """Keep only the phrases that the caller heard. A read-back that was cut off cannot get a yes."""
        text = " ".join(self.phrases[:count]) or "(The caller interrupted before the first phrase.)"
        self.history.append({"role": "assistant", "content": text})
        if self.pending and self.phrases is self.values:
            self.pending["heard"] = count == len(self.phrases)

    def think(self, heard):
        messages = list(self.history)
        for _ in range(3):                       # the agent loop, with a limit
            reply = self.model(messages)
            calls = [b for b in reply.content if b.type == "tool_use"]
            payment = next((c for c in calls if c.name == "request_payment"), None)
            if payment:                          # the model can also ask for a read in the same reply
                return self.request(heard, payment.input)
            if not calls and re.search(r"\bpay\b", heard, re.I) and "?" not in heard and amount(heard) and bill(heard):
                return self.request(heard, {})   # a clear command, but the model only talked about it
            if not calls:
                text = "".join(b.text for b in reply.content if b.type == "text")
                known = {None, amount(heard), *(b["due"] for b in BILLS.values()), *(c for _, c in self.paid)}
                return [text] if amount(text) in known else ["I do not know that amount. Which bill do you mean?"]
            results = []
            for c in calls:
                found = BILLS.get(str(c.input.get("bill")))
                out = {"payee": found["payee"], "due": say_amount(found["due"])} if found else {"error": "No such bill."}
                results.append({"type": "tool_result", "tool_use_id": c.id, "content": json.dumps(out)})
            messages += [{"role": "assistant", "content": reply.content}, {"role": "user", "content": results}]
        return ["I cannot answer that. I will connect you to a person."]

    def request(self, heard, args):
        """Take a value only if the caller said it, or if it is the amount due or the payee of a record."""
        number, cents = bill(heard), amount(heard)
        guess = str(args.get("bill"))
        if number is None and guess in BILLS and BILLS[guess]["payee"].split()[-1].lower() in heard.lower():
            number = guess                       # "my water bill"
        if cents is None and number in BILLS and round(args.get("amount_usd", 0) * 100) == BILLS[number]["due"]:
            cents = BILLS[number]["due"]         # "pay it in full"
        self.pending, self.tries = {"bill": number, "cents": cents, "heard": False}, 0
        return self.read_back()

    def read_back(self):
        p = self.pending
        if p["bill"] not in BILLS:
            return ["Which bill do you want to pay?", "Please say bill, and then the four digits."]
        if p["cents"] is None or not 0 < p["cents"] <= BILLS[p["bill"]]["due"]:
            return [f"How much do you want to pay on bill {say_digits(p['bill'])}?"]
        self.values = [f"You want to pay {say_amount(p['cents'])},",
                       f"on bill {say_digits(p['bill'])}, to {BILLS[p['bill']]['payee']}.", ASK_YES]
        return self.values

    def confirm(self, heard):
        p, cents = self.pending, amount(heard)
        number = bill(heard, asked=p["bill"] not in BILLS)
        ready = p["bill"] in BILLS and p["cents"] and 0 < p["cents"] <= BILLS[p["bill"]]["due"]
        if is_yes(heard) and ready and p["heard"]:
            self.pending = None                  # first this, then pay: a second yes finds nothing to pay
            self.paid.append((p["bill"], p["cents"]))
            return [f"Done. I paid {say_amount(p['cents'])} to {BILLS[p['bill']]['payee']}."]
        if "cancel" in heard.lower() or "stop" in heard.lower():
            self.pending = None
            return ["I stopped the payment. Nothing was paid."]
        if number or cents:
            p.update(bill=number or p["bill"], cents=cents or p["cents"], heard=False)
        self.tries += 1
        if self.tries > 3:
            self.pending = None
            return ["I do not hear you well. Nothing was paid. I will connect you to a person."]
        if p["heard"]:                           # the caller heard the values, but the reply was not clear
            return ["Is the payment correct?", ASK_YES]
        return self.read_back()


# What the synthetic caller says in --voice and --times.
CALL = ["How much is due on my water bill?", "I want to pay forty-one dollars on bill one zero zero two.",
        "No. The amount is forty-one dollars and seventy-five cents.", "Yes, that is right."]


def voice_call():
    from w11.voice_speech import add_noise, hear, phone_line, speak
    agent = VoiceAgent()
    for said in CALL:
        heard = hear(add_noise(phone_line(speak(said, "Daniel")), 10, 1))
        phrases = agent.turn(heard)
        agent.spoken(len(phrases))
        print(f"heard:  {heard}\nspeaks: {' '.join(phrases)}")
    print("paid:", agent.paid)


def times(runs=5):
    """The stages of three turns. The pause is a setting (see voice_interrupt.py). The other numbers are measured."""
    from w11.voice_speech import STT_MODEL, hear, speak
    pause, rows = 0.8, {}

    def clock(turn, stage, fn, *args):
        start = time.perf_counter()
        out = fn(*args)
        rows.setdefault(turn, {}).setdefault(stage, []).append(time.perf_counter() - start)
        return out

    def explain(heard, first_only):
        """The model as a stream. With first_only, stop at the end of the first sentence."""
        text, messages = "", [{"role": "user", "content": heard}]
        with llm.claude_client().messages.stream(model=llm.claude_model(), max_tokens=300, messages=messages,
                                                 system=SYSTEM.replace("one or two short", "five"), **llm.claude_extras()) as stream:
            for piece in stream.text_stream:
                text += piece
                if first_only and ". " in text:
                    return text.split(". ")[0] + "."
        return text

    long = "Why is a power bill higher in winter?"
    sounds = {"question": speak(CALL[0]), "payment": speak(CALL[1]), "long answer": speak(long)}
    hear(sounds["question"]), VoiceAgent().turn(CALL[0])                      # load both models first
    for _ in range(runs):
        for turn in ("question", "payment"):
            heard = clock(turn, "speech to text", hear, sounds[turn])
            phrases = clock(turn, "model and tools", VoiceAgent().turn, heard)
            clock(turn, "text to speech", speak, " ".join(phrases))
        for turn, first in (("long answer, all of it first", False), ("long answer, sentence by sentence", True)):
            heard = clock(turn, "speech to text", hear, sounds["long answer"])
            clock(turn, "text to speech", speak, clock(turn, "model and tools", explain, heard, first))
    print(f"seconds, median of {runs} runs ({STT_MODEL}, {llm.claude_model()})\n{'turn':36}pause  speech to text  model  text to speech   wait")
    for turn, stages in rows.items():
        a, b, c = (statistics.median(v) for v in stages.values())
        print(f"{turn:36}{pause:5.2f}{a:16.2f}{b:7.2f}{c:16.2f}{pause + a + b + c:7.2f}")


if __name__ == "__main__":
    if "--times" in sys.argv:
        times()
    elif "--voice" in sys.argv:
        voice_call()
    else:
        agent = VoiceAgent()
        print("Type what the caller says. End with an empty line. Put ! at the end to interrupt the next reply.")
        while said := input("caller: ").strip():
            phrases = agent.turn(said.rstrip("!"))
            count = 1 if said.endswith("!") else len(phrases)
            agent.spoken(count)
            print("agent: ", " ".join(phrases[:count]) + (" [cut off]" if count < len(phrases) else ""))
        print("paid:", agent.paid)
