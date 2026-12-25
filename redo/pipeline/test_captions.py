#!/usr/bin/env python3
"""Short tests for captions.py. Run: python3 redo/pipeline/test_captions.py   (or pytest on this file)"""
import json, pathlib, re, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from captions import shown  # noqa: E402

SAMPLE = pathlib.Path(__file__).resolve().parents[1] / "sample"


def same(pairs):
    for spoken, want in pairs.items():
        assert shown(spoken) == want, f"{spoken!r} gives {shown(spoken)!r}, not {want!r}"


def test_letters_join():
    same({"the H N S W index, in S Q L.": "the HNSW index, in SQL.",
          "Hosted A P Is, U U I Ds and C V Vs.": "Hosted APIs, UUIDs and CVVs.",
          "an M C P session I D. A user": "an MCP session ID. A user",
          "the user I D is gone": "the user ID is gone"})


def test_article_before_letters():
    same({"A C P U computes it. A J S O N file.": "A CPU computes it. A JSON file.",
          "The rate. A P I I case holds": "The rate. A PII case holds",
          "A g R P C exporter sends": "A gRPC exporter sends",
          "with a G P U or a K V cache": "with a GPU or a KV cache"})


def test_words_that_start_with_a():
    same({"A I engineers ship. A I is": "AI engineers ship. AI is",
          "A P I design maps to A P Is.": "API design maps to APIs.",
          "Google A D K, in an A D R.": "Google ADK, in an ADR."})


def test_two_names_in_one_run():
    same({"The E U A I Act": "The EU AI Act", "P C I D S S is": "PCI DSS is", "a P C I F A Q lists": "a PCI FAQ lists",
          "in C I C D, eval": "in CI/CD, eval", "The Open A I S D K.": "The OpenAI SDK.", "J S O N R P C messages": "JSON-RPC messages",
          "an A B test": "an A/B test"})


def test_product_names():
    same({"Fast A P I turns plain functions into endpoints.": "FastAPI turns plain functions into endpoints.",
          "imports Fast M C P from": "imports FastMCP from", "Py Torch and Open A I": "PyTorch and OpenAI",
          "The Lite L L M proxy, the llama C P P runner": "The LiteLLM proxy, the llama.cpp runner",
          "with p g vector or P G vector": "with pgvector or pgvector", "up to S Q Lite": "up to SQLite", "The V L L M paper": "The vLLM paper",
          "Lora. Q Lora also": "LoRA. QLoRA also", "a Lang Graph graph": "a LangGraph graph", "sparse M o E. The": "sparse MoE. The",
          "The O WASP list, an O Auth login": "The OWASP list, an OAuth login"})


def test_names_with_a_number():
    same({"called B M twenty-five.": "called BM25.", "B M twenty-five S is": "BM25S is", "A B M twenty-five score": "A BM25 score",
          "G P T four o and G P T six models": "GPT-4o and GPT-6 models", "G P T four point x, G P T six point one Terra": "GPT-4.x, GPT-6.1 Terra",
          "measured G P T four on one task": "measured GPT-4 on one task", "G P T O S S one twenty B from": "gpt-oss-120b from",
          "in B F sixteen, N F four": "in bf16, NF4", "has A two A built in": "has A2A built in", "Oracle A I Database twenty-six A I has": "Oracle AI Database 26ai has", "Deep Seek R one, an open": "DeepSeek-R1, an open",
          "the p ninety-five latency": "the p95 latency", "one H one hundred, roughly": "one H100, roughly"})


def test_codes():
    same({"R zero three and R zero one.": "R03 and R01.", "error code E four zero one two, match": "error code E-4012, match",
          "on P one zero zero two.": "on P-1002.", "reference B P four eight two one three, and": "reference BP-48213, and",
          "risk as A S I zero six: memory": "risk as ASI06: memory"})


def test_sizes():
    same({"a seven B model, the four B bot": "a 7B model, the 4B bot", "Thirty-two K suits, seventy B, twenty-four K.": "32K suits, 70B, 24K.",
          "Qwen three point five, nine B, judges": "Qwen 3.5, 9B, judges", "Llama three eight b has": "Llama 3 8B has",
          "Llama three point one eight b has": "Llama 3.1 8B has"})


def test_code_and_files():
    same({"The file agent loop local dot p y treats": "The file agent_loop_local.py treats", "Compare dot p y runs": "compare.py runs",
          "called test set dot J S O N L.": "called testset.jsonl.", "called J S O N dot pie hides": "called json.py hides",
          "autopay dot m d, chunk two": "autopay.md, chunk two", "so dot E N V and dot git never": "so .env and .git never",
          "U v add writes, and u v run": "uv add writes, and uv run", "run ollama P S, and num C T X": "run ollama ps, and num_ctx",
          "through claude M C P add.": "through claude mcp add.", "and runs g cloud run deploy": "and runs gcloud run deploy", "in failures dot M D.": "in FAILURES.md.", "variable L L M provider.": "variable LLM_PROVIDER.",
          "one U R L that ends in slash M C P.": "one URL that ends in /mcp.", "the helper U R L variable set": "the HELPER_URL variable set",
          "T S rank C D, plain to T S query": "ts_rank_cd, plainto_tsquery", "with J S O N loads.": "with json.loads.",
          "the eight P M cutoff, at nine p m.": "the eight pm cutoff, at nine pm."})


def test_true_single_letters_stay():
    for t in ("So the ranking is A, then B, then C.", "Matrix A is one row, and D is the number.", "Hit at k: the top k, with k equals four.",
              "Pass to the K is zero point seven.", "I think A wins, and I do too.", "Now the a b c row raises", "q, k and v, each three by",
              "The dot product of two vectors.", "about six times N times D.", "It asks y or n.", "a B-tree index", "e to the two is seven",
              "Llama three uses five hundred thousand.", "Control C during a reply", "a vitamin K is a set"):
        assert shown(t) == t, f"{t!r} became {shown(t)!r}"


def test_every_lesson():
    """No chapter name of the site shows loose letters, and a second pass changes nothing."""
    loose = re.compile(r"(?<![\w'’.-])(?:[A-Za-z] )+(?:[A-Z]s?|[b-z])(?![\w'’-])")
    for f in sorted(SAMPLE.glob("*/media.json")):
        m = json.loads(f.read_text())
        for t in [c["title"] for v in m.get("listen", {}).get("voices", {}).values() for c in v["chapters"]]:
            s = shown(t)
            assert not loose.search(s.replace("a b c", "")), f"{f.parent.name}: {s!r}"
            assert shown(s) == s, f"{f.parent.name}: a second pass changes {s!r}"


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn(); print("ok", name)
