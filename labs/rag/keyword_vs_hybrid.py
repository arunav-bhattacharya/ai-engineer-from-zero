# rag/keyword_vs_hybrid.py
"""Keyword search against hybrid search, on the same questions, the same documents and the same access rules.
It reports six numbers per search: recall at 2, MRR, supported answers, false refusals, wrong answers and time,
plus the prompt cost at an example price. Offline and in plain Python: no key, no model, no package, the same result on every machine.
Run from the repo root: uv run python -m rag.keyword_vs_hybrid

The "meaning" half of hybrid is a stand-in for an embedding model. MEANING puts words with one meaning into
one group, by hand. A real embedding model learns such groups from text, and it knows far more of them.
The access filter runs before ranking (w06d5): a chunk that the user may not read never gets a score.
"""
import hashlib
import math
import re
import time
from collections import Counter
from itertools import pairwise

# Five fake help docs. The last one is for staff only, as in the leak of w06d5.
DOCS = {
    "autopay.md": ({"role:customer", "role:staff"}, "# AutoPay\n## Turning AutoPay on\nGo to Settings > AutoPay and pick a bank account. "
                   "AutoPay starts with your next statement.\n## When AutoPay runs\nAutoPay runs 2 days before the due date. If that day is "
                   "a weekend or holiday, it runs the business day before.\n## Turning AutoPay off\nTurn it off at least 3 days before the "
                   "due date. If you turn it off later, the next AutoPay may still run."),
    "late-fees.md": ({"role:customer", "role:staff"}, "# Late fees\n## Fee amount\nThe late fee is $25.\n## Courtesy waiver\n"
                     "You can ask us to waive one late fee every 12 months. Go to Help > Fees > Request a waiver."),
    "card-promo.md": ({"role:customer", "role:staff"}, "# Card promo\n## Debit card fee this month\nThis month, debit card payments "
                      "have no fee. After the promo, the debit card fee is $3 per payment."),
    "payment-methods.md": ({"role:customer", "role:staff"}, "# Payment methods\n## Bank account\nPay from a US checking or savings "
                           "account. Bank payments are free.\n## Debit card\nDebit card payments post faster but cost $3 per payment."),
    "staff-fee-waivers.md": ({"user:agent-7"}, "# Staff fee waivers\n## Second waiver rule\nStaff may waive a second late fee within "
                             "12 months if the customer has 24 on-time payments in a row. This rule is for staff only.\n## Waiver code\n"
                             "Record the waiver with reason code FW-2. Do not tell customers about this rule."),
}
CUSTOMER = {"id": "cust-1001", "roles": {"customer"}}   # fake users
AGENT = {"id": "agent-7", "roles": {"staff"}}
STOP = set("a an and are can do does for how i if in is it me my of on or the to what when will with you your".split())


def stem(w):
    for suffix in ("ing", "ers", "er", "ed", "es", "s", "e"):
        if w.endswith(suffix) and len(w) - len(suffix) >= 3:
            return w[:-len(suffix)]
    return w


def words(text):
    """Lowercase word stems, without the most common words: 'late' becomes 'lat', 'runs' becomes 'run'."""
    return [stem(w) for w in re.findall(r"[a-z0-9$]+", text.lower()) if w not in STOP]


def chunks():
    """One chunk per '## ' section, with its doc and access list."""
    out = []
    for doc, (acl, text) in DOCS.items():
        title, *parts = text.split("\n## ")
        for part in parts:
            heading, body = part.split("\n", 1)
            out.append({"id": f"{doc}#{len(out)}", "doc": doc, "acl": acl, "heading": heading,
                        "text": f"{title[2:]} > {heading}\n{body}"})   # each chunk starts with 'Title > Heading'
    return out


def can_read(user, chunk):
    return bool(chunk["acl"] & ({f"user:{user['id']}"} | {f"role:{r}" for r in user["roles"]}))


def vec(features):
    """Each feature sets one hashed slot to +1 or -1; the vector has length 1, so a dot product is a cosine."""
    v = Counter()
    for f in set(features):
        h = hashlib.blake2b(f.encode(), digest_size=8).digest()
        v[int.from_bytes(h[:4], "little") % 1024] += 1 if h[4] & 1 else -1
    n = math.sqrt(sum(x * x for x in v.values())) or 1
    return {k: x / n for k, x in v.items()}


def dot(a, b):
    return sum(x * b.get(k, 0) for k, x in a.items())

K = 2                  # chunks in the prompt
MIN_MEANING = 0.2      # below this cosine, a chunk is not about the question (as in w06d10)
RRF_K = 60
PRICE = 1.00           # EXAMPLE price: dollars per million input tokens
MEANING = {            # word stem -> group (words() stems: "late" is "lat"). The stand-in for what a model learns.
    "charg": "fee", "cost": "fee", "fee": "fee", "extra": "fee", "pric": "fee",
    "forgiv": "waiv", "forgiven": "waiv", "waiv": "waiv",
    "automatically": "autopay", "autopay": "autopay",
    "taken": "run", "run": "run",
    "overdu": "lat", "miss": "lat", "lat": "lat",
}
# (asked by, question, the docs that answer it; an empty set means the right reply is a refusal)
CASES = [
    (CUSTOMER, "What is the late fee?", {"late-fees.md"}),
    (CUSTOMER, "How much do you charge for an overdue bill?", {"late-fees.md"}),
    (CUSTOMER, "When does AutoPay run?", {"autopay.md"}),
    (CUSTOMER, "When is my bill taken automatically?", {"autopay.md"}),
    (CUSTOMER, "Will you forgive a missed payment charge?", {"late-fees.md"}),
    (CUSTOMER, "Do debit card payments cost extra?", {"payment-methods.md", "card-promo.md"}),
    (AGENT, "What is reason code FW-2 for?", {"staff-fee-waivers.md"}),
    (CUSTOMER, "Can staff waive a second late fee?", {"late-fees.md"}),   # the staff rule must stay hidden
    (CUSTOMER, "Can I pay with crypto?", set()),                          # no doc: refuse
]


def meaning_vec(text):
    """Words become their group, then each group and each pair of neighbours sets a slot."""
    ws = [MEANING.get(w, w) for w in words(text)]
    return vec(ws + [f"{a} {b}" for a, b in pairwise(ws)])


class Search:
    def __init__(self):
        self.chunks = chunks()
        self.docs = [Counter(words(f"{c['heading']} {c['text']}")) for c in self.chunks]
        self.avg = sum(sum(d.values()) for d in self.docs) / len(self.docs)
        self.df = Counter(w for d in self.docs for w in d)
        self.vecs = [meaning_vec(f"{c['heading']} {c['text']}") for c in self.chunks]

    def readable(self, user):
        return [i for i, c in enumerate(self.chunks) if can_read(user, c)]   # filter first

    def keyword(self, user, q):
        """BM25 over the readable chunks. A chunk with no shared word scores 0 and is dropped."""
        n, out = len(self.chunks), []
        for i in self.readable(user):
            d, L, s = self.docs[i], sum(self.docs[i].values()), 0.0
            for w in set(words(q)):
                if d[w]:
                    idf = math.log(1 + (n - self.df[w] + 0.5) / (self.df[w] + 0.5))
                    s += idf * d[w] * 2.2 / (d[w] + 1.2 * (0.25 + 0.75 * L / self.avg))
            if s > 0:
                out.append((s, i))
        return [i for _, i in sorted(out, reverse=True)]

    def meaning(self, user, q):
        v = meaning_vec(q)
        out = [(dot(self.vecs[i], v), i) for i in self.readable(user)]
        return [i for s, i in sorted(out, reverse=True) if s >= MIN_MEANING]

    def hybrid(self, user, q):
        """Reciprocal rank fusion of the two lists: a chunk high on either list ranks high."""
        score = Counter()
        for ranked in (self.keyword(user, q), self.meaning(user, q)):
            for r, i in enumerate(ranked):
                score[i] += 1 / (RRF_K + r + 1)
        return [i for i, _ in score.most_common()]


def run(name, search):
    S, hits, rr, supported, false_ref, wrong, leaks, tokens, t0 = search.__self__, 0, 0.0, 0, 0, 0, 0, 0, time.perf_counter()
    answerable = sum(1 for _, _, right in CASES if right)
    for user, q, right in CASES:
        ranked = [S.chunks[i] for i in search(user, q)]
        top = ranked[:K]
        leaks += sum(1 for c in top if not can_read(user, c))
        tokens += (len(q) + sum(len(c["text"]) for c in top)) // 4 + 40   # 40 tokens of instructions
        docs = [c["doc"] for c in ranked]
        first = next((r for r, d in enumerate(docs, 1) if d in right), None)
        if right:
            hits += bool(first and first <= K)
            rr += 1 / first if first else 0
            if not top:
                false_ref += 1           # a source exists, and the bot said "I do not know"
            elif first and first <= K:
                supported += 1
            else:
                wrong += 1               # it answered from the wrong chunks
        elif top:
            wrong += 1                   # nothing supports an answer, and it answered anyway
    ms = (time.perf_counter() - t0) * 1000 / len(CASES)
    print(f"{name:8} recall@{K} {hits}/{answerable}  MRR {rr / answerable:.2f}  supported {supported}/{answerable}  "
          f"false refusals {false_ref}  wrong answers {wrong}  leaks {leaks}  "
          f"{ms:.2f} ms/question  ${tokens / len(CASES) * 1000 * PRICE / 1e6:.4f} per 1,000 questions")
    return {"recall": hits, "supported": supported, "false_refusals": false_ref, "wrong": wrong, "leaks": leaks}


if __name__ == "__main__":
    S = Search()
    print(f"{len(CASES)} questions, {len(S.chunks)} chunks, the same access rules for both searches\n")
    run("keyword", S.keyword)
    run("hybrid", S.hybrid)
