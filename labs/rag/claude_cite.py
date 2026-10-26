# rag/claude_cite.py
"""Let Claude do the citing: send chunks as search_result blocks, get citations back with your chunk ids.
Needs ANTHROPIC_API_KEY, which direnv loads from the Keychain (see the setup lesson).
Run from the repo root: uv run python -m rag.claude_cite "When does AutoPay run?"
"""
import sys

import anthropic

from rag.grounded import REFUSAL, gate1

MODEL = "claude-haiku-5-5"


def search_results(hits):
    """One search_result block per chunk. 'source' may be any stable string, so it is the chunk id."""
    return [{"type": "search_result", "source": h["id"], "title": f"{h['source']} > {h['heading']}",
             "content": [{"type": "text", "text": h["text"]}], "citations": {"enabled": True}}
            for h in hits]


def ask_claude(question):
    """Return (text, [(chunk id, quoted text), ...])."""
    hits, _ = gate1(question)
    if not hits:                                   # gate 1 still runs in your code
        return REFUSAL, []
    resp = anthropic.Anthropic().messages.create(
        model=MODEL, max_tokens=1024,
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
    text, cites = ask_claude(" ".join(sys.argv[1:]) or "When does AutoPay run?")
    print(text)
    for source, quote in cites:
        print(f"  [{source}] \"{quote[:70]}\"")
