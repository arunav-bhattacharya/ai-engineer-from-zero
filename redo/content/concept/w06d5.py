#!/usr/bin/env python3
"""The concept video of w06d5, "Where RAG breaks": writes redo/content/concept/w06d5.json (plan: redo/CONCEPT-VIDEOS.md).

The plan:
- The place: the support bot of your bill-payment app, the day after a bad answer. The same floor as the lesson
  diagram: your docs, the chunker, hybrid search, a filter by user, your app, the customer and the LLM.
- The people: Sam, a support lead who forwards a screenshot. You own the bot.
- The stake: the bot told a customer the wrong cutoff time, and the customer missed a payment.
- The steps of the idea: three stages where a bad answer starts; chunks that make no sense alone; missing and old
  docs; questions that need two chunks; a staff doc in a customer answer (the parts of the lesson, in order).
- The first fix that fails: add a stricter rule to the system prompt. The fault lives in the data, and a prompt rule
  is a request, not a control.
- The turn: find the failing stage first, and fix the data there. Check retrieval before the prompt.
- The cost or the limit: two versions of a fact give random answers; one hop of a two-hop question can miss the top
  K; a staff doc in the index can reach any customer, so filter by user before ranking and deny by default.
- The return: the old page is retired, and the bot gives the right cutoff. In your own bot, print the retrieved ids
  for your last wrong answer.

Real panels: each line is copied from the lesson text (content/w06d5.json) or from a lab run on the 32 GB test Mac
(`python -m rag.diagnose`, `python -m rag.acl`). A line can be shortened (columns or lines left out), never typed new.
The pictures are the stage of the lesson (redo/site/scenes/w06d5.js), drawn by the scene file with its own notes.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent


def B(say, voice=None, **kw):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(kw)
    return b


def SB(s, b): return {"s": s, "b": b}


PANELS = {
    "diagnose": {"title": "python -m rag.diagnose", "kind": "output",
                 "src": "labs/rag/diagnose.py, run on the test Mac (the first and the third case; the hint after retrieved left out)",
                 "lines": ["$ uv run python -m rag.diagnose",
                           "What does return code R02 mean?",
                           "  return-codes.md: keyword=1  vector=1  hybrid=1  -> retrieved",
                           "Can I pay my bill with Bitcoin?",
                           "  crypto.md: not indexed -> missing doc, the bot should refuse"]},
    "hops": {"title": "python -m rag.diagnose", "kind": "output",
             "src": "labs/rag/diagnose.py, run on the test Mac (the multi-hop case; the hint after retrieved left out)",
             "lines": ["My AutoPay came back with R01. Will AutoPay still run next month?",
                       "  return-codes.md: keyword=4  vector=7  hybrid=5  -> retrieval miss",
                       "  failed-payments.md: keyword=3  vector=3  hybrid=2  -> retrieved"]},
    "bm25": {"title": "The staff chunk ranks first", "kind": "output",
             "src": "the worked example of the lesson (real BM25 scores from the course docs)",
             "lines": ["9.13  staff-fee-waivers.md#0  Second waiver rule",
                       "6.59  late-fees.md#2          Courtesy waiver",
                       "5.78  late-fees.md#1          Fee amount"]},
    "acl": {"title": "python -m rag.acl", "kind": "output",
            "src": "labs/rag/acl.py, run on the test Mac (the long lists wrapped)",
            "lines": ["$ uv run python -m rag.acl",
                      "no filter: ['staff-fee-waivers.md#0', 'late-fees.md#2', 'late-fees.md#1',",
                      "            'staff-fee-waivers.md#1']",
                      "cust-1001: ['late-fees.md#2', 'late-fees.md#1', 'late-fees.md#0', 'late-fees.md#3']",
                      "agent-7  : ['staff-fee-waivers.md#0', 'late-fees.md#2', 'late-fees.md#1',",
                      "            'staff-fee-waivers.md#1']"]},
}

STEPS = [
    # ---------------- part 1: a wrong answer, and three places it can start
    {"part": 0, "beat": "QUESTION", "title": "A wrong cutoff time, and an urge",
     "base": {"show": [], "parts": SB(0, 0)},
     "beats": [
         B("Sam, a support lead, forwards you a screenshot. The bot told a customer the wrong cutoff time."),
         B("The bot said pay by 8 pm. The customer paid at 7, and missed the payment.",
           "The bot said, pay by eight P M. The customer paid at seven, and missed the payment."),
         B("Your first urge is to open the system prompt and add a stricter rule. The prompt is the one part that you can edit in a minute."),
     ]},
    {"part": 0, "beat": "MAP", "title": "A wrong answer starts in one of three stages",
     "base": {"show": [], "parts": SB(0, 1)},
     "beats": [
         B("Wait. A wrong answer comes from one of three stages, and each stage needs a different fix."),
         B("Ingest: the right text was never indexed, or the chunker cut it badly.",
           parts=SB(0, 2)),
         B("Retrieval: the text is in the index, but it did not reach the top K, the best chunks that go into the prompt.",
           "Retrieval: the text is in the index, but it did not reach the top K, the best chunks that go into the prompt.",
           parts=SB(0, 2)),
         B("Generation: the text reached the prompt, and the model still used it badly.",
           parts=SB(0, 2)),
         B("Think of a bad dish: a taste tells you that something is wrong, but not which step failed. So check each step in order.",
           parts=SB(0, 2)),
     ]},
    {"part": 0, "beat": "SHOW + MORAL", "title": "Find the failing stage before you change anything",
     "base": {"show": [], "parts": SB(0, 3)},
     "beats": [
         B("The lab script checks the first two stages. It prints where the expected doc ranks in each search.",
           panel="diagnose"),
         B("If the doc is not in the index, it says so. If the doc is in the top 4 and the answer is wrong, look at the prompt and the model.",
           "If the doc is not in the index, it says so. If the doc is in the top four and the answer is wrong, look at the prompt and the model.",
           panel="diagnose"),
         B("Check retrieval before the prompt. Write down the stage for each bad answer, and after ten answers, you see which stage fails most."),
         B("A study of RAG projects found that you validate a RAG system only in operation. So the real questions of your logs find most failures."),
     ]},
    # ---------------- part 2: chunks that make no sense alone
    {"part": 1, "beat": "BREAK", "title": "A chunk must make sense alone",
     "base": {"show": [], "parts": SB(1, 0)},
     "beats": [
         B("The first stage is ingest. If the chunker cuts the answer in half, no search method ranks it well."),
         B("A split in mid-thought leaves half of an AutoPay rule in one chunk, and the other half in the next one."),
         B("A lost subject is a chunk that says, turn it off 3 days before. It never names AutoPay.",
           "A lost subject is a chunk that says, turn it off three days before. It never names AutoPay.",
           parts=SB(1, 1)),
         B("The course chunker puts Title and Heading in front of every chunk. Still, read 20 random chunks on their own.",
           "The course chunker puts the title and the heading in front of every chunk. Still, read twenty random chunks on their own.",
           parts=SB(1, 1), notes=[["t1", "read 20 random chunks alone", "ink"]]),
     ]},
    {"part": 1, "beat": "SHOW", "title": "A table row loses its header",
     "base": {"show": [], "parts": SB(1, 2)},
     "beats": [
         B("Fees and cutoff times often live in tables. Split a table by rows, and each row loses its header."),
         B("Debit card, 3, same day, alone does not say that 3 is a fee in dollars.",
           "Debit card, three, same day, alone does not say that three is a fee in dollars."),
         B("Keep small tables whole, repeat the headers in every piece, or turn each row into a sentence."),
         B("A scanned PDF has no text at all until you run OCR. Look at what your loader really extracted.",
           "A scanned P D F has no text at all until you run O C R. Look at what your loader really extracted."),
     ]},
    # ---------------- part 3: missing docs and old docs
    {"part": 2, "beat": "BREAK + NAME", "title": "Two versions of a fact compete",
     "base": {"show": [], "parts": SB(2, 0)},
     "beats": [
         B("Back to the screenshot of Sam. The cutoff moved from 8 pm to 6 pm, and both pages are in the index.",
           "Back to the screenshot of Sam. The cutoff moved from eight P M to six P M, and both pages are in the index."),
         B("The two chunks get almost the same score. So the chunk with the higher rank at that moment wins.",
           parts=SB(2, 1)),
         B("This is stale data, an old version of a fact that is still in the index. Two versions give random answers.",
           parts=SB(2, 2), notes=[["t0", "stale data: random answers", "ink"]]),
         B("A benchmark of messy company knowledge, EnterpriseRAG-Bench, tests near-duplicate docs and conflicting facts.",
           "A benchmark of messy company knowledge, Enterprise RAG bench, tests near duplicate docs and conflicting facts.",
           parts=SB(2, 2)),
     ]},
    {"part": 2, "beat": "FIX", "title": "One source for each fact",
     "base": {"show": [], "parts": SB(2, 2)},
     "beats": [
         B("The fixes are ordinary data hygiene. Rebuild the index when a doc changes, and delete the chunks of removed docs."),
         B("Keep one source for each fact. Retire the old page, and do not add a new one beside it."),
         B("Store a version or an effective date on each chunk, and filter on it.",
           notes=[["t0", "a version or a date on each chunk", "mint"]]),
         B("A missing doc must cause a refusal. Log every refusal, because those questions are your list of docs to write."),
     ]},
    # ---------------- part 4: questions that need two chunks
    {"part": 3, "beat": "BREAK + SHOW", "title": "Some questions need two chunks",
     "base": {"show": [], "parts": SB(3, 0)},
     "beats": [
         B("A customer asks: my AutoPay came back with R01. Will AutoPay still run next month?",
           "A customer asks: my AutoPay came back with R zero one. Will AutoPay still run next month?"),
         B("The answer needs two chunks: the meaning of R01, and the rule that a returned payment pauses AutoPay.",
           "The answer needs two chunks: the meaning of R zero one, and the rule that a returned payment pauses AutoPay.",
           parts=SB(3, 1)),
         B("Search ranks each chunk by its match with the whole question. So one hop can fall outside the top K.",
           parts=SB(3, 1)),
         B("On the test Mac, hybrid search puts the return codes at rank 5, outside the top 4.",
           "On the test Mac, hybrid search puts the return codes at rank five, outside the top four.",
           panel="hops"),
     ]},
    {"part": 3, "beat": "FIX + MAP", "title": "Split the question, or let an agent search",
     "base": {"show": [], "parts": SB(3, 2)},
     "beats": [
         B("The better fix is to decompose. Split the question into sub-questions, and search for each one."),
         B("One half asks what R01 means, and the other asks what happens to AutoPay after a returned payment. Each half finds its own chunk.",
           "One half asks what R zero one means, and the other asks what happens to AutoPay after a returned payment. Each half finds its own chunk.",
           parts=SB(3, 3)),
         B("Longer chains need an agent. It looks something up, and then it decides what to look up next.",
           parts=SB(3, 3)),
         B("The evidence is mixed. Cursor measured that search by meaning raised answer accuracy by 12.5 percent on large codebases.",
           "The evidence is mixed. Cursor measured that search by meaning raised answer accuracy by twelve point five percent on large codebases.",
           parts=SB(3, 3)),
         B("Agents suit small collections that change fast. RAG suits large collections and real-time chat.",
           parts=SB(3, 3)),
     ]},
    # ---------------- part 5: a staff doc in a customer answer
    {"part": 4, "beat": "TURN", "title": "A right answer to the wrong person",
     "base": {"show": [], "parts": SB(4, 0)},
     "beats": [
         B("So far, every failure gave a wrong answer. The last one gives a right answer to the wrong person."),
         B("A customer asks if you can waive a second late fee this year. A staff-only page sits in the same index.",
           parts=SB(4, 1)),
         B("BM25 ranks the staff chunk first, because it shares four rare words with the question.",
           "B M twenty-five ranks the staff chunk first, because it shares four rare words with the question.",
           parts=SB(4, 1), panel="bm25"),
         B("The chunk says, do not tell customers about this rule. The model can repeat it anyway, because that sentence is only a request.",
           parts=SB(4, 2)),
     ]},
    {"part": 4, "beat": "SHOW", "title": "The Copilot bug lived in retrieval",
     "base": {"show": [], "parts": SB(4, 2)},
     "beats": [
         B("This happens to big vendors too. In early 2026, Microsoft confirmed a bug in Microsoft 365 Copilot Chat.",
           "This happens to big vendors too. In early twenty twenty-six, Microsoft confirmed a bug in Microsoft three sixty-five Copilot Chat."),
         B("Copilot summarized emails with confidentiality labels, despite the rules that keep labeled data from spreading."),
         B("Look at where the bug lived: in what retrieval picked up, never in the model.",
           notes=[["t0", "the bug: in retrieval, not the model", "danger"]]),
     ]},
    {"part": 4, "beat": "NAME + SHOW", "title": "Filter by user before ranking",
     "base": {"show": [], "parts": SB(5, 0)},
     "beats": [
         B("The fix is permission-aware retrieval. Store who can read each chunk at ingest, and pass the user into the retriever."),
         B("Filter before ranking, so restricted chunks never enter either list.",
           parts=SB(5, 1)),
         B("Deny by default. A chunk with no audience is visible to nobody.",
           parts=SB(5, 2)),
         B("The lab runs the same question with no filter, as a customer, and as a staff agent. The customer list has no staff chunk.",
           parts=SB(5, 2), panel="acl"),
     ]},
    {"part": 4, "beat": "MORAL", "title": "Why the filter goes before the ranking",
     "base": {"show": [], "parts": SB(5, 2)},
     "beats": [
         B("Why before the ranking? Take the top 4 first and remove staff chunks, and the customer gets 3 chunks, maybe fewer.",
           "Why before the ranking? Take the top four first and remove staff chunks, and the customer gets three chunks, maybe fewer."),
         B("A filter first still fills all 4 places with chunks that the customer can read.",
           "A filter first still fills all four places with chunks that the customer can read."),
         B("A rule in the prompt is not a control, because users can talk a model out of it. OWASP asks for permission-aware stores too.",
           "A rule in the prompt is not a control, because users can talk a model out of it. O WASP asks for permission-aware stores too.",
           notes=[["t0", "a prompt rule is not a control", "ink"]]),
     ]},
    {"part": 4, "beat": "RETURN", "title": "Fix the data where the fault lives",
     "base": {"show": [], "parts": SB(2, 2)},
     "beats": [
         B("Back to Sam. The fault was the old cutoff page, not the prompt, so you retire it and rebuild the index."),
         B("Now the bot says 6 pm, from the one page that is left.",
           "Now the bot says six P M, from the one page that is left.",
           notes=[["t0", "one page left: 6 pm", "mint"]]),
         B("In your own bot, print the retrieved ids for your last wrong answer. Then name its stage."),
     ]},
]

STORY = {
    "slug": "w06d5-concept", "lesson": "w06d5", "kind": "concept",
    "title": "Where RAG breaks",
    "claim": "Find the failing stage before you change the prompt, fix the data where the fault lives, and filter by user before ranking.",
    "plan": [l.strip("- ").replace("\n  ", " ") for l in __doc__.split("The plan:")[1].split("Real panels:")[0].strip().split("\n- ")],
    "panels": PANELS,
    "steps": STEPS,
}

if __name__ == "__main__":
    out = HERE / "w06d5.json"
    out.write_text(json.dumps(STORY, ensure_ascii=False, indent=1) + "\n")
    print("wrote", out, len(STEPS), "steps,", sum(len(s["beats"]) for s in STEPS), "beats")
