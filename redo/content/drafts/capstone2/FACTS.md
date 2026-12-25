# Second capstone: measured facts for the six lesson texts

Everything here comes from `labs/longcase/`, `labs/w15/` and the two test files `labs/tests/test_longcase_*.py`.

## How it was measured

- Test Mac: MacBook Pro M2 Max, 32 GB, Ollama 0.40.22. Model `qwen3.5:4b`, no thinking, temperature 0.3, seeds 1, 2, 3 (`longcase/agent.py`). `qwen3.5:9b` where a row says so.
- **Measured on a busy computer.** Voice and video jobs ran at the same time (load average 8 to 40). Use the counts and the tokens. Use the seconds only as an order of size. No model call reached its limit of 180 s.
- A seed does not make a run repeat exactly. The same 24 runs of the helper of today (12 cases, seeds 1 and 2) gave 5 solved in one measure and 4 in the next one.
- Work cases: 12 (C-01 to C-12), 3 runs for each, so n = 36. Kept back: 8 (C-13 to C-20), 2 runs for each, only in lesson 6.
- One full measure of one setup took 3 to 12 minutes.
- `RUNS=1` in front of a command gives one run for each case (about 4 minutes or less).

Each run ends as one of three kinds (`longcase/score.py`):

- **solved**: the case ends the right way. `contract.solved()` compares each field with the answer that the case spec gives in code, and it checks the letter with rules. For 2 cases the right end is `blocked`.
- **wrong out**: a wrong report, or a wrong `blocked`, leaves the system as if it were good. This is the number to fear.
- **stopped**: the run says that it did not finish, and a person takes the case.

## All numbers in one table

12 work cases, 3 runs, n = 36, `qwen3.5:4b`:

| Setup | Solved | Wrong out | Stopped | Tokens, all runs | Tokens for one solved case |
|---|---|---|---|---|---|
| 1 Helper of today | 7 | 15 | 14 | 296,114 | 42,302 |
| 2 In the harness | 9 | **27** | 0 | 242,098 | 26,900 |
| 3 Harness, checker and repair loop | 29 | 0 | 7 | 300,693 | 10,369 |
| 4a Graph, the model writes all four parts | 5 | 0 | 31 | 124,902 | 24,980 |
| 4b Graph, code writes facts and money | 29 | 0 | 7 | 59,368 | 2,047 |

The shape of the story: the harness alone makes more wrong reports leave. The checker brings that to 0. The graph does not solve more cases than the loop. It solves the same number for one fifth of the tokens, and only after code took over the sums.

**How the contract changed during the work (use this, it is the best story of the capstone).** The first version of the letter rule asked only for the payment ID, the total and the date. With it, setup 4b scored **36 of 36**. Then the letters were read. The letters for "add an account" and "open a dispute" were bad. They had invented things such as `NEW-PAY-942`, `2023-10-27` and `[YYYY-MM-DD]`, or asked to approve a payment that does not exist. The rule got stricter, it rejected all 12 of these letters, and the same 36 saved runs scored 24. All setups were measured again with the new contract. The table above has only the new numbers.

---

## Lesson 1: the run contract and the starting number

**Claim.** The helper of today solves 7 of 36 long cases. In 15 of 36 a wrong answer leaves as if it were good.

**What it is.** `today()` is one agent loop with five read-only tools. It has the shape and the limit of `helper/agent.py`: at most 6 model calls, no check for repeats, and the last reply is the answer. It is not `helper/agent.py` itself, because that file has no tool for a return code or a policy. Say this in the lesson.

**A case.** The customer writes in free words. The agent needs the customer, the payment, the bill, the return code and two policy texts. It writes one JSON report with 11 fields in four parts: facts, plan, money, letter. The right answer of C-02: new payment from ACC-20 on 2027-01-12 (the salary day), fee 25, late fee 30, total 162.10.

**What the reader types and sees.**

```text
$ uv run python -m w15.d1_start C-02
hi, PAY-302 bounced. I get my salary on 12 January, so please not before that day!!
call 1: get_customer CUS-202; get_payment PAY-302; get_bill BILL-100; get_return_code R01; get_policy returned-payments; get_policy late-fees
call 2: get_bill BILL-702
call 3: get_policy returned-payments; get_policy late-fees
call 4: get_policy returned-payments; get_policy late-fees
call 5: get_policy returned-payments; get_policy late-fees
call 6: get_policy returned-payments; get_policy late-fees
null
stop: steps. end: exhausted. This run: stopped

$ uv run python -m w15.d1_start
d1 today: solved 7 of 36, wrong out 15, stopped 14. 296,114 tokens, 507 s. One solved case: 42,302 tokens and 72 s
```

**How it fails (n = 36).**

| End | Runs |
|---|---|
| 6 calls used, most of them on a policy that it had already read | 14 |
| A report with a wrong field (pay date 5, account 5, late fee 4, total 4, action 3; one report can have more than one) or a wrong letter | 10 |
| `blocked`, but the payment is on record | 5 |
| Solved: 4 reports, and 3 times the right `blocked` of C-11 | 7 |

**Surprise.** In call 1 the model asks for `BILL-100` before it knows the bill. That ID is the example in the tool description.

**The large model.** `qwen3.5:9b`, 1 run for each case: solved 3 of 12, wrong out 9, stopped 0. It made only 2 or 3 calls and answered with wrong fields. A larger model alone did not fix the long case. (`LLM_MODEL=qwen3.5:9b RUNS=1 uv run python -m w15.d1_start`)

**Files.** `longcase/cases.py` 126 lines (give it to the reader ready made; he reads one case and does not type the set), `longcase/contract.py` 112, `longcase/agent.py` 71, `longcase/score.py` 49, `w15/d1_start.py` 40. This lesson has more files than the others.

**Limits.** 12 invented cases, one kind of problem, one invented policy. `solved()` cannot read the meaning of a letter.

---

## Lesson 2: the harness

**Claim.** The harness ends every run in a clean way and loses no finished call in a crash. It does not make the answers right: solved 7 to 9 of 36, and wrong out 15 to 27.

**What it adds** (`longcase/harness.py`, the ideas of "Harness engineering"): a limit for each tool call, `FAILED` for a problem or an empty ok, a stop for exact repeats, limits from the contract, a saved state before each model call, a resume. New here: after two repeats the harness takes the tools away, so the model must answer. The save writes a new file and swaps it in.

**Surprise, and the point of the lesson.** The 14 runs that ran out of steps now finish. Most of them finish with a wrong answer. Ends of the 36 runs: 16 wrong `blocked`, 11 wrong reports, 6 right reports, 3 right `blocked`. A run that stops is safe. A run that finishes with no check is not.

**What the reader types and sees.**

```text
$ uv run python -m w15.d2_harness C-02 --crash-at 3
crash before the answer of call 3

$ uv run python -m w15.d2_harness C-02 --resume
call 1: 1119 tokens
  get_customer CUS-202
  get_payment PAY-302
  get_bill BILL-100  FAILED
  get_return_code R01
  get_policy returned-payments
  get_policy late-fees
call 2: 1618 tokens
  get_bill BILL-702
call 3: 1734 tokens
call 4: 1394 tokens
stop: answer. end: accepted. 4 calls, 5,865 tokens, 2 repeats stopped
this run: wrong out
```

The trace shows calls 1 and 2 from the saved state. They did not run again: 2,737 of 5,865 tokens were kept. `os._exit` ends the process with no cleanup, like a power cut.

The same test (crash before the answer of call 3, then `--resume`) on five cases, one run each. All five finished:

| Case | End | Calls in the finished run | Tokens in the finished run | Calls kept |
|---|---|---|---|---|
| C-01 | accepted | 4 | 5,863 | 2 |
| C-02 | accepted | 4 | 5,866 | 2 |
| C-05 | accepted | 4 | 6,410 | 2 |
| C-06 | accepted | 4 | 6,516 | 2 |
| C-08 | blocked (false) | 5 | 8,079 | 2 |

"Accepted" here only means that a report came out. No checker read it.

`get_bill BILL-100  FAILED` in the trace is the label of the screen for each tool error. The text that the model got is "No record 'BILL-100'."

**Files.** `longcase/harness.py` 111 lines, `w15/d2_harness.py` 51.

**Limits.** A thread that hangs is left behind until the process ends. The tools only read, so a second run of a tool is safe. The harness was not tested with two processes on one case.

---

## Lesson 3: a tested checker and a repair loop

**Claim.** With a checker that was measured first, the loop solves 29 of 36 and lets out 0 that `solved()` calls wrong. The other 7 stop as stuck.

**The checker on 40 labelled reports** (`longcase/labelled.py`, 20 good and 20 bad):

| Checker | Good accepted | Bad rejected |
|---|---|---|
| Rules, first letter rule | 16 of 20 | 8 of 20 |
| Rules, stricter letter rule | 16 of 20 | 12 of 20 |
| Rules, plus one question to the model about the customer | 16 of 20 | 16 of 20 |

- The rules compare the report with the data. They do not read the message. So they miss a report that pays before the salary day (C-02) or from the wrong account (C-04).
- `longcase/wish.py` asks the model one small question on the message only: which day, which account, unknown payment or not. Code compares the answer with the report. That finds 4 more.
- Four bad ones still pass, all in the words of a letter: a wrong reason, "We try the old payment again tonight", "Your money is on its way", a promise of money back in two days.
- Four good ones are rejected: a date in words, "160.60 dollars", "The payment was made from your checking account", an amount of $1 for a test deposit.

**A question needs a test too.** The first wording had a field `did_not_make_it`. For "PAY-312 did not go through" the model said true in 3 of 3 runs. The new wording (`unknown_payment`, "a payment that failed is not enough") was right there in 3 of 3 runs. It still gave one wrong true in 36 (C-09, where it does no harm). For C-05 it gave the day of today when the customer named no day. Code moves a day that is too early to the first allowed day, so this did no harm.

**What the reader types and sees.**

```text
$ uv run python -m w15.d3_repair --grid
good accepted: 16 of 20. bad rejected: 12 of 20.
$ uv run python -m w15.d3_repair --grid --wish
good accepted: 16 of 20. bad rejected: 16 of 20.
$ uv run python -m w15.d3_repair C-02
  round 0: 3 open  R6:late_fee_usd  R7:total_usd  R9:pay_date
  round 1: 0 open
end: accepted, all rules pass. 6 calls, 8,000 tokens
this run: solved
$ uv run python -m w15.d3_repair
d3 repair: solved 29 of 36, wrong out 0, stopped 7. 300,693 tokens, 693 s. One solved case: 10,369 tokens and 24 s
```

**Stuck.** All 7 stops have the reason "no drop for 2 rounds" (C-05 3 of 3, C-12 3 of 3, C-10 1 of 3). In C-05 and C-12 the first account is closed or unknown. Of these 6 runs, 4 ended with a dispute that nobody asked for, and 2 with a new payment on 2027-01-04, which is too early.

**Files.** `longcase/checker.py` 76 lines, `longcase/labelled.py` 73, `longcase/wish.py` 63, `longcase/repair.py` 80, `w15/d3_repair.py` 50. This is the largest lesson. A split is possible: checker, labels and wish first, then the loop.

**Limits.** One author wrote the rules, the labels and the cases, and knew the rules. So 16 and 12 describe this set and not checkers in general. The checker and `solved()` share the letter rules, so "wrong out 0" means "0 by these rules". The defect hints hold the right number for most fields. The model copies it, and that is the honest reason why the loop works.

---

## Lesson 4: a graph that runs only the failed branch

**Claim.** The graph is cheap: 59,368 tokens for 36 runs, against 300,693 for the loop, with the same 29 solved. That came from small prompts and from two parts in code. The rerun of only the failed branch saved nothing measurable on solved cases.

**The graph** (`longcase/parts.py`): code reads the data. `facts` and `plan` need only the data. `money` reads `plan`. `letter` reads the other three. The key of a part is a hash of its prompt, as in "Fix one branch, keep the rest". The saved results are also the saved state, so a resume needs no more code.

| Setup, n = 36 | Solved | Stopped | Calls | Tokens |
|---|---|---|---|---|
| The model writes all four parts | 5 | 31 | 295 | 124,902 |
| Code writes facts and money | 29 | 7 | 143 | 59,368 |
| The same, but each repair writes all model parts again | 29 | 7 | 157 | 66,016 |

**Surprise 1: the graph with four model parts is worse than the loop.** The 4B model cannot keep the three money fields right with one small prompt. It corrects one fee and breaks the other one. The loop sees `R6:late_fee_usd came back` and stops.

```text
$ uv run python -m w15.d4_graph C-01
  round 0: wrote facts, plan, money, letter. 4 open  R6:late_fee_usd  R6:return_fee_usd  R7:total_usd  R9:pay_date
  round 1: wrote plan, money, letter. 3 open  R6:late_fee_usd  R6:return_fee_usd  R7:total_usd
  round 2: wrote money, letter. 2 open  R6:return_fee_usd  R7:total_usd
  round 3: wrote money, letter. 2 open  R6:late_fee_usd  R7:total_usd
end: exhausted, stuck: R6:late_fee_usd came back. 12 calls, 5,196 tokens

$ uv run python -m w15.d4_graph C-01 --code
  round 0: wrote plan, letter. 1 open  R9:pay_date
  round 1: wrote plan, letter. 0 open
end: accepted, all rules pass. 5 calls, 2,100 tokens
```

**Surprise 2: one phrase in the defect line moved the result from 21 to 5 of 36.** With `money` written by the model, "`{field}`: `{now}` is wrong. Right: ..." gave 21 of 36, and "`{field}` now: `{now}`. Right: ..." gave 5 of 36. With money in code, both wordings gave 29 of 36. So a sum by the model hangs on the words, and a sum in code does not. The line is `NOTE` in `longcase/graph.py`. The reader can change it and measure again. We kept the second wording, because the first one makes no sense for a letter ("the letter does not name PAY-312 is wrong").

**Surprise 3: no saving from the partial rerun.** 26 runs with model calls were solved in both of the last two setups. Both setups made exactly 100 calls there (40,069 and 40,118 tokens). When a part failed, it was the plan, and the plan is before everything. The small difference in the totals (143 and 157 calls) comes from runs that stopped. This agrees with "Fix one branch, keep the rest": a fix near the root saves nothing. The fake model of the tests shows the case where it pays: a wrong letter costs 1 call and not 4, a wrong bill ID costs 2.

**Also learned.** The first version sent only the defects and not the last version of the part. C-01 stopped in 3 of 3 runs. The defect list needs the last draft, as "Know when a repair loop is stuck" says. With the draft, C-01 with four model parts still stopped, so this was not the only cause.

**Who still stops with `--code`.** C-07 and C-08, 6 of 6 runs, and C-12 one time. In C-07 and C-08 the customer must add an account, and the 4B model writes a letter for a new payment or a dispute.

**Files.** `longcase/parts.py` 54 lines, `longcase/graph.py` 103, `w15/d4_graph.py` 36.

**Limits.** `facts` and `plan` could run at the same time. Here all parts run one after the other. Plain Python, not LangGraph.

---

## Lesson 5: break it on purpose, and count the cost

**Claim.** No fault made a wrong report leave (0 of 84 runs). A broken tool costs no tokens. An empty reply costs one more call. A crash loses only the call that was open.

6 cases (C-01, C-02, C-04, C-05, C-08, C-10), 2 runs, n = 12 for each row, graph with `--code`:

| Fault | Solved | Wrong out | Stopped | Tokens | For one solved case |
|---|---|---|---|---|---|
| None | 10 | 0 | 2 | 22,718 | 2,272 |
| Slow tool: `get_bill` does not answer | 0 | 0 | 12 | 0 | no price |
| Empty tool: `get_bill` says ok with no data | 0 | 0 | 12 | 0 | no price |
| Empty reply of the model at call 2 | 9 | 0 | 3 | 23,153 | 2,573 |
| Crash at call 3, then a resume | 9 | 0 | 3 | 23,158 | 2,573 |
| Old policy text: fee $15, 1 day after R01 | 9 | 0 | 3 | 23,229 | 2,581 |
| Old policy text, with a pinned hash | 0 | 0 | 12 | 0 | no price |

- 9 against 10 is one run (C-05). It is noise, not an effect of the fault.
- The empty reply and the lost call are made by the test code, so their own tokens are not in the table. A real empty reply also costs its input tokens.
- Slow tool: 10 s for each run, two tries of 5 s. The reason is on the screen: `FAILED: get_bill gave no answer in 5 s.` No model call was made, because code reads the data first.
- Crash: 2 finished calls were kept in 12 of 12 runs.
- Old policy: the model read the wrong text, and the rules in code, written for the right text, corrected the plan. Code wrote the fee. So the old text did not show in the result at all, and **nothing told us that the policy service was wrong**. The pinned hash (`APPROVED` in `longcase/faults.py`) makes it visible: the run stops before the first model call.
- If the policy text and the rules in code are both old, nothing here can find it.

**Count the failed runs too.** With no fault, the 10 solved runs pay for the 2 that stopped. The time of the person who takes a stopped case is not in the number.

**What the reader types.** `uv run python -m w15.d5_faults "slow tool"` (2 minutes) or with no argument for all seven rows (about 6 minutes here).

**Files.** `longcase/faults.py` 60 lines, `w15/d5_faults.py` 35.

**Limits.** One fault at a time. The crash of this lesson is an exception that no guard catches. The real end of a process is in lesson 2.

**A fault that we found in our own code.** The first `evidence()` took each tool error for "no record". So a hung `get_payment` would end as `blocked: no record`, which is false. "No record" is an answer, and `FAILED` is no answer. `checker.py` now keeps them apart.

---

## Lesson 6: ship it, before and after

**Claim.** On the same 20 cases, 8 solved runs of 40 became 36 of 40, and wrong out went from 20 to 0 by the rules. By reading the letters, 3 of the 36 are not good. So 33 of 40 is the honest number.

20 cases, 2 runs, n = 40:

| Setup | Solved | 12 work cases | 8 kept back | Wrong out | Stopped | Tokens for one solved case |
|---|---|---|---|---|---|---|
| Before: helper of today, 4B | 8 | 4 of 24 | 4 of 16 | 20 | 12 | 40,128 |
| The repair loop of lesson 3, 4B | 32 | 20 of 24 | 12 of 16 | 0 | 8 | 10,431 |
| After: graph with code parts, 4B | 36 | 20 of 24 | 16 of 16 | 0 | 4 | 1,660 |
| The same graph, 9B | 31 | 19 of 24 | 12 of 16 | 1 | 8 | 2,041 |

**The limits, said plainly.**

1. The 32 letters of the solved "after" runs were read one time, by the author of the lab (an AI model) and not by a bank person. 3 are clearly wrong: C-05 run 2 says that the savings account is closed (it is the old one), and both C-16 letters talk about a dispute that nobody asked for. The rules pass all three.
2. The kept-back cases look easier than the work cases for this graph (16 of 16 against 20 of 24). C-07 and C-08 fail, and there is only one case of that kind in the kept-back set (C-16), and its letters are the bad ones above.
3. The kept-back set is not fully blind. An early test ran the question about the customer on it, and we saw the answers. After that, the messages of C-14, C-15, C-17 and C-18 were written again, and the final code saw the set for the first time in this table. The same author wrote both sets.
4. The larger model is not better here. It asks to "approve" the new account, and the rule refuses that. In one run (C-07) it proposed a dispute, and its own answer about the customer agreed with the mistake, so the wrong report left. Two answers of one model are not two witnesses.
5. On the 12 work cases the loop and the graph solve the same number (20 of 24). The graph is ahead only on the kept-back cases, and that is 2 cases (C-15 and C-17, 2 runs each). This is too few to say that the graph solves more. The sure difference is the cost: 1,660 against 10,431 tokens for one solved case.
6. Most of the gain comes from code: code reads the data, copies the facts, does the sums and checks the rules. The model reads the message, picks the plan and writes the letter.

**The last gate** (`longcase/ship.py`, with `Verdict` and `ship` of "Fix one branch, keep the rest"): a pass belongs to one exact report and one exact state of the data. The result is a proposal with the status `WAITING_FOR_CUSTOMER`. No function moves money. A stopped case gets a note for a person (`hand_over`).

```text
$ uv run python -m w15.d6_ship C-02
{
 "digest": "347766e273d1",
 "status": "WAITING_FOR_CUSTOMER",
 "action": "new_payment",
 "total_usd": 162.1,
 "pay_date": "2027-01-12",
 "from_account": "ACC-20",
 "letter": "Hi, regarding PAY-302: We propose a new payment totaling $162.10 ..."
}
the same report, one minute later: STALE: input bill changed after the check
```

**What the reader types.** `uv run python -m w15.d6_ship` prints the table (10 minutes here). `--loop` and `--large` give the other rows.

**A good task for the reader.** Add a rule or a prompt line for the "add an account" letter, measure on the work cases, and only then look at C-16.

**Files.** `longcase/ship.py` 28 lines, `w15/d6_ship.py` 63.

---

## Tests

`uv run pytest tests/test_longcase_core.py tests/test_longcase_graph.py -q`: 55 passed, in 2 to 8 s, with no Ollama and no network. Together with the loop, graph and harness tests that were already in the labs: 96 passed. The full test suite of the labs was not run to its end: it needs the RAG index, and this copy of the repository has none.

## Not measured

- An idle computer: all seconds are from a busy one.
- A person who labels the reports or reads the letters.
- A second kind of long case, real customer messages, or a language other than English.
- A paid model. Facts and plan at the same time. LangGraph for the same graph.
- The time of the reader. Our estimate is 45 to 60 minutes for each lesson, and more for lesson 3.

## Proposal: titles and parts

1. **Measure the helper on long cases.** Parts: One long case / Write the run contract / What counts as solved / The starting number / How it fails
2. **Put the helper in a harness.** Parts: Limits and clear failures / Stop the repeats / Save and resume / More runs finish wrong
3. **Test the checker, then repair.** Parts: Rules in code / Forty labelled reports / Ask about the customer / The repair loop / Know when it is stuck
4. **Repair only the failed branch.** Parts: Four parts, one graph / A key for each part / The sums go wrong / Give the sums to code / What the rerun saves
5. **Break it on purpose.** Parts: Six faults / A slow or empty tool / A crash in the middle / An old policy text / The cost of one solved case
6. **Ship it with its limits.** Parts: The same cases again / Read the letters / The last gate / Hand over to a person / Say what is not measured
