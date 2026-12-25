#!/usr/bin/env python3
"""The text that a chapter name shows.

The scripts of the Listen tracks spell letters, numbers and file names for the voice ("Fast A P I", "B M twenty-five", "bot dot py"), and
media.json keeps that text. shown() gives the text to read ("FastAPI", "BM25", "bot.py"). build_page.py uses it for the
chapter names of the audio lessons; the voice, the audio and the times never see it.
  python3 redo/pipeline/captions.py [LID ...]    list each changed string of the lessons (no LID: every lesson), before and after
A new spelled name with small letters or a number in it needs a line in NAMES. Runs of capitals need nothing."""
import re

DIGIT = {w: str(i) for i, w in enumerate("zero one two three four five six seven eight nine".split())}
TEN = {w: str(i) for i, w in enumerate("ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(), 10)}
TENS = {w: str(i) for i, w in enumerate("twenty thirty forty fifty sixty seventy eighty ninety".split(), 2)}
D = "(?:" + "|".join(DIGIT) + ")"
S = "(?i:one twenty|(?:" + "|".join(TENS) + f")(?:-{D})?|" + "|".join(TEN) + f"|{D})"   # the size of a model or a context
def num(s): return "".join(DIGIT[w] for w in s.split())
def size(s):
    s = s.lower(); tens, _, one = s.partition("-")
    return "120" if s == "one twenty" else TENS[tens] + DIGIT.get(one, "0") if tens in TENS else TEN.get(s) or DIGIT[s]

# (what the voice reads, what the reader sees). The first match wins, so a longer name stands before a shorter one.
NAMES = [
    # one name from letters and words
    ("Fast A P I", "FastAPI"), ("Fast M C P", "FastMCP"), ("Open A I", "OpenAI"), ("Lite L L M", "LiteLLM"), ("V L L M", "vLLM"),
    ("llama (?:C P P|dot cpp)", "llama.cpp"), ("[Pp] [Gg] vector", "pgvector"), ("P G text search", "pg_textsearch"), ("S Q Lite", "SQLite"),
    ("S Q L glot", "sqlglot"), ("H T T P X", "httpx"), ("Q Lora", "QLoRA"), ("Lora", "LoRA"), ("M o E", "MoE"), ("I R C o T", "IRCoT"),
    ("g R P C", "gRPC"), ("O WASP", "OWASP"), ("O Auth", "OAuth"), ("L M Arena", "LMArena"), ("I F (Eval|Bench)", r"IF\1"), ("X S Test", "XSTest"),
    ("S W E bench", "SWE-bench"), ("M M L U Pro", "MMLU-Pro"), ("I V F flat", "IVFFlat"), ("FinRAG Q A", "FinRAG-QA"), ("U S B C", "USB-C"),
    # two names in one run of letters
    ("E U A I", "EU AI"), ("P C I (D S S|F A Q)", lambda m: "PCI " + m[1].replace(" ", "")), ("C I C D", "CI/CD"),
    ("(?:J S O N|JSON) R P C", "JSON-RPC"), ("A B(?= tests?)", "A/B"),
    # names with a number
    ("rank B M twenty-five(?= package)", "rank_bm25"), ("B M twenty-five S", "BM25S"), ("B M twenty-five", "BM25"), ("B F sixteen", "bf16"),
    ("N F four", "NF4"), ("(?:A M D|amd) sixty-four", "amd64"), ("arm sixty-four", "arm64"), ("A two A", "A2A"), ("G S M one K", "GSM1k"),
    ("Deep ?Seek R one", "DeepSeek-R1"), (f"Kimi K ({D}) point ({D})", lambda m: f"Kimi K{num(m[1])}.{num(m[2])}"), ("ViDoRe V three", "ViDoRe V3"),
    ("H one hundred", "H100"), ("M two(?= Mac| builds)", "M2"), ("p ninety-five", "p95"), ("k one", "k1"), ("Database twenty-six A I", "Database 26ai"),
    ("G P T O S S (one twenty|twenty) B", lambda m: f"gpt-oss-{size(m[1])}b"), ("G P T transcribe", "gpt-transcribe"), ("G P T four oh?", "GPT-4o"),
    (f"G P T ({D})(?: point ({D}|x))?", lambda m: f"GPT-{num(m[1])}" + (f".{DIGIT.get(m[2], m[2])}" if m[2] else "")),
    # model sizes: "Llama three eight b", "Qwen three point five, the four B size", "four K tokens"
    (f"([Qq]wen|Llama) three(?: point ({D}))?(?=,? (?:the )?{S} [Bb]\\b)", lambda m: m[1].capitalize() + " 3" + (f".{num(m[2])}" if m[2] else "")),
    (f"({S}) ([BbK])(?! [A-Z]\\b)", lambda m: size(m[1]) + m[2].upper()),
    # codes of the bill-pay course: return codes, error codes, payments, references
    (f"R zero ({D})", lambda m: "R0" + num(m[1])), (f"A S I zero ({D})", lambda m: "ASI0" + num(m[1])),
    (f"(E|P|B P)((?: {D}){{3,5}})", lambda m: m[1].replace(" ", "") + "-" + num(m[2])), ("u two hundred", "u-200"), ("screen v two", "screen-v2"),
    # code and commands
    ("[Uu] v", "uv"), ("ollama [Pp] [Ss]", "ollama ps"), ("num [Cc] [Tt] [Xx]", "num_ctx"), ("J S O N (loads|dumps)", r"json.\1"),
    ("[Mm]odel (validate|dump) J S O N", r"model_\1_json"), ("T S rank C D", "ts_rank_cd"), ("T S rank", "ts_rank"),
    ("web search to T S query", "websearch_to_tsquery"), ("plain to T S query", "plainto_tsquery"), ("example env R C file", ".envrc.example file"),
    ("claude M C P add", "claude mcp add"), ("g cloud", "gcloud"), ("slash M C P", "/mcp"), ("variable L L M provider", "variable LLM_PROVIDER"), ("helper U R L variable", "HELPER_URL variable"),
    ("percent two e", "%2e"),
    # times: "nine p m"
    ("(six|seven|eight|nine|ten|eleven|twelve|one|two|three|four|five) ([AaPp]) [Mm]", lambda m: f"{m[1]} {m[2].lower()}m"),
] + [(re.sub(r"(?<=[a-z])(?=[A-Z])", " ", n), n) for n in ("PyTorch", "DeepSeek", "LangChain", "LangGraph", "LangSmith", "OpenTelemetry", "PayRiver", "ZeroEntropy")]
# a name is whole words, and one that starts with a single letter does not start inside a longer run of letters
NAMES = [(re.compile(r"(?<![\w'’-])" + (r"(?<!\b[B-Z] )" if re.match(r"\W*[A-Z] ", p) else "") + f"(?:{p})" + r"(?![\w'’])"), r) for p, r in NAMES]

# A capital A that starts a sentence is the article ("A G P U"), but not in these words.
A_WORDS = {"AI", "API", "ADK", "ADR", "AIME", "AMD", "ARG", "ARM", "ASI", "AWS"}
RUN = re.compile(r"(?<![\w'’.-])([A-Z](?: [A-Z])+)(s?)(?![\w'’-])")
def run(m):
    word, before = m[1].replace(" ", ""), m.string[:m.start()].rstrip(" \"'“‘")
    article = word[0] == "A" and word not in A_WORDS and (not before or before[-1] in ".?!:")
    return ("A " + word[1:] if article else word) + m[2]

# File names that the plain rule (the last word, in small letters) gets wrong: names of more than one word, and FAILURES.md.
FILES = {re.sub("[_-]", " ", f): f for f in (
    "agent_loop_local", "agent_loop", "billpay_agent_local", "billpay_agent", "billpay_tools", "ci_local", "evaluator_optimizer", "failed-payments",
    "good_tools", "late-fees", "memory_paths", "plan_check", "reference_scores", "retrieval_eval", "synth_retrieval", "test_checks")}
FILES |= {"lint test set": "lint_testset", "test set": "testset", "failures": "FAILURES"}
FILE = re.compile(r"\b(" + "|".join(FILES) + r"|\w+) dot (p ?y|pie|m ?d|sh|jsonl)\b", re.I)
def file(m):
    return FILES.get(m[1].lower(), m[1].lower()) + "." + {"p y": "py", "pie": "py", "m d": "md"}.get(m[2].lower(), m[2].lower())


def shown(text):
    """The text to read from the text to speak."""
    for pat, new in NAMES:
        text = pat.sub(new, text)
    text = FILE.sub(file, RUN.sub(run, text))
    return re.sub(r"\bdot (env|git)\b", lambda m: "." + m[1].lower(), text, flags=re.I)


if __name__ == "__main__":
    import collections, difflib, json, pathlib, sys
    sample, changed = pathlib.Path(__file__).resolve().parents[1] / "sample", collections.Counter()
    for f in sorted(sample.glob("*/media.json")):
        if sys.argv[1:] and f.parent.name not in sys.argv[1:]: continue
        media = json.loads(f.read_text())
        for t in [c["title"] for v in media.get("listen", {}).get("voices", {}).values() for c in v["chapters"]]:
            a, b = t.split(" "), shown(t).split(" ")
            for op, i, j, k, l in difflib.SequenceMatcher(None, a, b, False).get_opcodes():
                if op != "equal": changed[" ".join(a[max(0, i - 1):j + 1]) + "  ->  " + " ".join(b[max(0, k - 1):l + 1])] += 1
    for s, n in sorted(changed.items(), key=lambda x: x[0].lower()): print(f"{n:3} {s}")
    print(len(changed), "distinct changes in", sum(changed.values()), "places")
