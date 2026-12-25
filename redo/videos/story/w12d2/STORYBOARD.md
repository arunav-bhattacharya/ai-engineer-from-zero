# Design: storyboard

**Claim:** Let the model propose a payment, and let the code check each money rule before money moves.

**The idea:** Zoe designs a helper that can pay bills. In a bank, a greeter sends you to a desk, a clerk fills in a form, and only the back office moves money. The helper has the same parts: a router, a workflow for the rules, one small agent for the bills, and an executor that checks each money rule in code.

| Real thing | In the story |
|---|---|
| The router | The greeter at the door |
| The policy path, a workflow | The information desk with the printed rules |
| The agent | The clerk at the account desk |
| The executor | The back office with the safe |
| The approval | The signature on the form |

## Where the comparison stops

1. A clerk understands the rules, but a model only predicts text. The video says so.
2. The decision record and the budget have no partner in the bank. They are flat.
3. The prices and the counts come from the page, read in October 2026. Prices change.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Every part on the first day | Flat | 19 s |
| 2 | One layer at a time | Flat | 27 s |
| 3 | Three messages | Flat | 20 s |
| 4 | The desks of a bank | 3D | 22 s |
| 5 | The bank is the helper | Both | 25 s |
| 6 | One workflow, one agent | Flat | 27 s |
| 7 | Keep the agent small | Flat | 19 s |
| 8 | A payment that is too large | Flat | 13 s |
| 9 | A prompt is only a request | Flat | 18 s |
| 10 | Four money rules in code | Flat | 22 s |
| 11 | The back office reads the form | 3D | 24 s |
| 12 | Why this model? | Flat | 24 s |
| 13 | A short note for each choice | Flat | 22 s |
| 14 | Never delete an old note | Flat | 17 s |
| 15 | Price it before you build | Flat | 28 s |
| 16 | From a guess to a budget | Flat | 20 s |
| 17 | What to remember | Flat | 28 s |

Total: about 6:15.

### 1. Every part on the first day

**Picture:** Zoe and her plan with all parts at once. A test run fails, and nobody knows which part broke.

1. Zoe plans a helper for a bill payment app.
2. It must answer questions about the rules, look up bills, and prepare a payment.
3. She wants every part on the first day.
4. Then a test run fails. Which part broke?
5. With so many new parts, nobody can say.

### 2. One layer at a time

**Picture:** A stack of layers that grows from the bottom to the top. Traces stand beside it from the start.

1. So Zoe adds one layer at a time, and she measures after each one.
2. First comes the context: the text of the policy docs.
3. Then guardrails check what goes in and what comes out.
4. After them come a router and a cache.
5. The last layer is the write action, the one that moves money.
6. A mistake there costs the most.
7. Traces are not a late layer. They run from the first day.

### 3. Three messages

**Picture:** Three messages in the chat, and the question if each one needs an agent.

1. Now three messages come in.
2. How much is the late fee? What do I owe? And what is the weather today?
3. An agent is a model that uses tools in a loop and picks its own next step.
4. Does each of these messages need an agent?
5. Pause, and make a guess.

### 4. The desks of a bank

**Picture:** A bank: a greeter at the door, the information desk, the account desk, the back office with the safe.

1. Zoe knows the answer from her bank.
2. At the door, a greeter asks what she needs and sends her to the right desk.
3. The information desk answers from the printed rules.
4. At the account desk, a clerk looks up her bills and fills in a payment form.
5. Only the back office moves money, and only with her signature.

### 5. The bank is the helper

**Picture:** The same bank. Each part gets its name of the helper.

1. The greeter is the router: one cheap call that puts a label on each message.
2. The information desk is the policy path.
3. The account desk is the agent.
4. The back office is the executor, the only code that moves money.
5. Her signature is the approval of a person.
6. One thing is different.
7. A clerk understands the rules, but a model only predicts text.

### 6. One workflow, one agent

**Picture:** Three paths from the router: fixed steps, a loop with tools, a polite handoff.

1. Back to the software.
2. A question about a rule always has the same steps: search, answer, check.
3. The code sets these steps. This is a workflow.
4. A question about a bill is different, because the steps depend on the user and the data.
5. The model picks each next step. This is the agent.
6. Everything else gets a polite handoff, with no model call.
7. So Zoe needs only one small agent.

### 7. Keep the agent small

**Picture:** The loop of the agent with three tools and a hard limit of six calls.

1. This agent has only three tools.
2. Two of them read: the bills and the payment status.
3. The third one only requests a payment.
4. The model writes the request, and the code runs it.
5. The code also holds the loop, with a hard limit of six model calls.

### 8. A payment that is too large

**Picture:** The agent proposes 12,500 dollars. The prompt has a limit of 10,000.

1. Now the agent proposes a payment of twelve thousand five hundred dollars.
2. The prompt says: never pay more than ten thousand dollars.
3. Which part says no?
4. Pause, and make a guess.

### 9. A prompt is only a request

**Picture:** Left: the prompt, which the model can ignore. Right: the check in code, which stops the payment.

1. The model follows the prompt most of the time.
2. This hides the problem until the day when the model does not follow it.
3. A check in the code is different, because the model cannot skip it.
4. The executor compares the amount with the limit, and it refuses the payment.

### 10. Four money rules in code

**Picture:** The request passes four gates: amount, date, owner, approval. Then the payment runs once.

1. So Zoe puts four money rules in the code.
2. The amount: from one dollar to ten thousand dollars.
3. The date: not in the past, and not more than sixty days ahead.
4. The owner: the bill belongs to this user.
5. The approval: a person says yes in fifteen minutes or less.
6. If one check fails, no money moves.

### 11. The back office reads the form

**Picture:** The same bank. The form goes to the back office and comes back. The safe stays closed.

1. The bank does the same.
2. The clerk can write any amount on the form.
3. But the back office checks the form against its own list of rules.
4. This amount is too high, so the form goes back, and the safe stays closed.
5. The clerk has no key to the safe.
6. Each part gets only the access that it needs. This is least privilege.

### 12. Why this model?

**Picture:** A reviewer asks for the reason of an old choice. Zoe starts a design doc.

1. Months later, a reviewer asks why the agent uses Haiku, the cheaper model.
2. Zoe made this choice long ago, and she does not remember the reason.
3. So she keeps two kinds of record.
4. The first is a design doc of one page.
5. It says why she builds the helper, what it does, and how.
6. It also says what is out of scope.

### 13. A short note for each choice

**Picture:** The decision record: context, decision, consequences, with a good and a bad one.

1. The second is an architecture decision record, a short note for one choice.
2. It gives the context, the decision, and the consequences.
3. Here the good one: Haiku is about twenty times cheaper for each turn.
4. And the bad one: wrong tool arguments are more likely.
5. Zoe writes both down, because a note with only good news reads like an advert.

### 14. Never delete an old note

**Picture:** The old note gets the mark superseded and a link to the new one.

1. What if the payment tests get worse, and Zoe moves to Sonnet?
2. She does not delete the old note.
3. She writes a new one, and she marks the old one as superseded.
4. Then she links the two, so the history of the choice stays.

### 15. Price it before you build

**Picture:** The sum of one test run: 200 cases, tokens in and out, the cost on two models.

1. One question is left: what does it cost?
2. Zoe finds the price of one test run before she builds the agent.
3. She takes two hundred cases.
4. Each case has about six thousand tokens in and five hundred tokens out.
5. Output is more expensive: each output token costs five times as much as an input token.
6. On Sonnet, the run costs about three dollars and forty cents.
7. On Haiku, the same run costs about seventeen cents.

### 16. From a guess to a budget

**Picture:** The budget table of the script: one turn and one month, for three models.

1. A small script does the same sum for one chat turn and for one month.
2. The token counts are guesses at first.
3. When the traces give real counts, Zoe puts them in.
4. A local model costs nothing for each token.
5. So it does the work of the router and of the policy path.

### 17. What to remember

**Picture:** Five cards, one for each idea. Then the lab.

1. The whole design now fits on one page.
2. Add one layer at a time, with the write action last.
3. Use a workflow where you know the steps, and a small agent only where you do not.
4. Put each money rule in code.
5. Write each choice down, with its bad side too.
6. Know the price before you build.
7. In the lab, a script checks your own design, and it shows what is still missing.
