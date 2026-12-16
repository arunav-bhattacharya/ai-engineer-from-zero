"""rag_agent/tools.py: two searches over different sources, plus the bill-pay tools from w08/billpay_tools.py.
Run from the repo root: uv run python -m rag_agent.tools   (tries the searches with no chat model)
"""
import json

from w08 import billpay_tools   # the bill-pay agent's tools; they open w08/billpay.db, so run w08/billpay_db.py first
from rag.acl import CUSTOMER, allowed_for
from rag.grounded import TOP_K
from rag.hybrid import BM25, hybrid, rrf
from rag.retrieve import MIN_SCORE

MAX_QUERIES = 3                 # phrasings per policy search
KEEP = allowed_for(CUSTOMER)    # docs are filtered by role; account tools by user ID
FAQ = [  # a second, FAKE source: short help-center answers about using the app
    ("faq#1", "How do I change my due date?", "Go to Settings > Due date. You can move it once every 6 months."),
    ("faq#2", "How do I download a statement?", "Open Statements, pick the month and tap Download PDF."),
    ("faq#3", "Can I get a text before my due date?", "Yes. Turn on Settings > Alerts > Payment due. It comes 3 days before."),
    ("faq#4", "Why is my payment not in Activity?", "New payments show within 1 hour. Scheduled ones are under Activity > Scheduled."),
    ("faq#5", "How do I remove a bank account?", "Settings > Bank accounts > Remove. An account used by AutoPay cannot be removed."),
]
FAQ_INDEX = BM25([f"{q} {a}" for _, q, a in FAQ])


def obj(props):
    return {"type": "object", "properties": props, "required": list(props), "additionalProperties": False}


DOC_TOOLS = [
    {"name": "docs_search_policies", "strict": True,
     "description": "Search the Acme BillPay policy docs: fees, limits, cutoff times, AutoPay, failed payments, "
                    "return codes and security. Give 1 to 3 short queries in help-doc words, one per part of the "
                    "question. Returns up to 4 chunks with ids such as late-fees.md#1, or a WEAK note.",
     "input_schema": obj({"queries": {"type": "array", "items": {"type": "string"},
                                      "description": "For example [\"returned payment fee\"]"}})},
    {"name": "docs_search_faq", "strict": True,
     "description": "Search the help-center FAQ about using the app: due date changes, statements, alerts, "
                    "Activity and bank accounts. Returns up to 2 answers with ids such as faq#3.",
     "input_schema": obj({"query": {"type": "string", "description": "For example 'change due date'"}})},
]
TOOLS = DOC_TOOLS + billpay_tools.TOOLS          # the account route gets all five
NEEDS_APPROVAL = billpay_tools.NEEDS_APPROVAL    # still only billpay_schedule_payment


def search_policies(queries):
    """Hybrid search for each query, fused with RRF. Weak results are held back, as gate 1 did."""
    queries = [q for q in queries if q.strip()][:MAX_QUERIES]
    if not queries:
        raise ValueError("Give at least one query.")
    lists = [hybrid(q, k=TOP_K, keep=KEEP) for q in queries]
    best = {}
    for h in (h for hits in lists for h in hits):          # keep each chunk's best cosine
        if h["cos"] > best.get(h["id"], {"cos": -1.0})["cos"]:
            best[h["id"]] = h
    top = [best[i] for i, _ in rrf([[h["id"] for h in hits] for hits in lists])[:TOP_K]]
    score = max((h["cos"] for h in top), default=0.0)
    if score < MIN_SCORE:   # The pipeline refused here. The agent gets one more try with better words.
        return {"note": f"WEAK: best similarity {score:.2f} is under {MIN_SCORE}. "
                        "Try other words or split the question."}, []
    return {"note": "ok", "results": [{"id": h["id"], "text": h["text"]} for h in top]}, top


def search_faq(query):
    """Keyword (BM25) search over the FAQ. A small, clean source needs no embeddings."""
    scores = FAQ_INDEX.scores(query)
    found = [i for i in scores.argsort()[::-1][:2] if scores[i] > 0]
    hits = [{"id": FAQ[i][0], "source": "faq", "heading": FAQ[i][1],
             "text": f"FAQ > {FAQ[i][1]}\n{FAQ[i][2]}"} for i in found]
    if not hits:
        return {"note": "No FAQ entry shares a word with that query. Try other words."}, []
    return {"note": "ok", "results": [{"id": h["id"], "text": h["text"]} for h in hits]}, hits


SEARCHES = {"docs_search_policies": search_policies, "docs_search_faq": search_faq}


def run(name, args, user_id):
    """Run one call. Returns (text, is_error, chunks). chunks: the doc chunks the model now sees."""
    if name in SEARCHES:
        try:
            out, chunks = SEARCHES[name](**args)
        except (ValueError, TypeError) as e:
            return f"Error: {e}", True, []
        return json.dumps(out), False, chunks
    text, is_error = billpay_tools.run_tool(name, args, user_id)   # bill-pay tools, user ID out of band
    return text, is_error, []


if __name__ == "__main__":
    print(run("docs_search_policies", {"queries": ["returned payment fee", "retry a returned payment"]}, "u-100")[0][:240])
    print(run("docs_search_policies", {"queries": ["who won the world cup"]}, "u-100")[0])   # off-topic: WEAK
    print(run("docs_search_policies", {"queries": ["crypto wallet"]}, "u-100")[0][:160])   # 0.56 on our test Mac: not WEAK
    print(run("docs_search_faq", {"query": "change my due date"}, "u-100")[0])
    print(run("billpay_get_payment_status", {"payment_id": "PAY-0043"}, "u-100")[0])
