# rag/claude_cite.py
"""Let the Claude API do the citing: send chunks as search_result blocks, and read the citations in the reply.
Optional, with your own key: LLM_PROVIDER=claude uv run python -m rag.claude_cite "When does AutoPay run?"
The local server does not accept these blocks. For the same idea with no key, use rag/quote_check.py.
"""
import sys

from llm import PROVIDER, claude_client, claude_model
from rag.grounded import REFUSAL, gate1


def search_results(hits):
    """One search_result block per chunk. 'source' can be any stable string, so it is the chunk id."""
    return [{"type": "search_result", "source": h["id"], "title": f"{h['source']} > {h['heading']}",
             "content": [{"type": "text", "text": h["text"]}], "citations": {"enabled": True}}
            for h in hits]


def ask_claude(question):
    """Return (text, [(chunk id, quoted text), ...])."""
    hits, _ = gate1(question)
    if not hits:                                   # gate 1 still runs in your code
        return REFUSAL, []
    resp = claude_client().messages.create(
        model=claude_model(), max_tokens=1024,
        system=f"Answer only from the search results. If they do not answer the question, reply exactly: {REFUSAL}",
        messages=[{"role": "user", "content": search_results(hits) + [{"type": "text", "text": question}]}])
    text, cites = "", []
    for block in resp.content:
        if block.type == "text":
            text += block.text
            for c in block.citations or []:
                if c.type == "search_result_location":
                    cites.append((c.source, c.cited_text))
    return text, cites


if __name__ == "__main__":
    if PROVIDER != "claude":
        sys.exit("This script needs the Claude API. With no key, run: uv run python -m rag.quote_check")
    text, cites = ask_claude(" ".join(sys.argv[1:]) or "When does AutoPay run?")
    print(text)
    for source, quote in cites:
        print(f"  [{source}] \"{quote[:70]}\"")
