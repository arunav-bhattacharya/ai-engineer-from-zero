# Evaluating and debugging multi-agent systems: storyboard

**Claim:** Check the result in the world first, then read the trace from the start, and fix the agent behind the first failed check.

**The idea:** A team of agents tells Olivia that her failed bill is paid, but the money went to the wrong bill. She knows this from a copy shop. The clerk said that the posters of her choir were ready, but they had an old date. The worker at the printer was not the cause: the ticket from the clerk had no date. So the test looks at the result first, and then it follows the tickets back to the first mistake.

| Real thing | In the story |
|---|---|
| The clerk at the counter | The coordinator |
| The ticket | The ticket for a worker agent |
| The worker at the printer | The billing agent |
| The posters in her hands | The payments table |

## Where the comparison stops

1. A shop has one ticket, but a run of agents can go differently each time. So the full suite runs each case three times.
2. The copy shop is an example. The bill ids, the twelve cases and the numbers come from the page.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Done, but the wrong bill | Flat | 35 s |
| 2 | The posters are ready | 3D | 22 s |
| 3 | Who made the mistake? | 3D | 18 s |
| 4 | The shop is the team | Both | 22 s |
| 5 | More places to fail | Flat | 28 s |
| 6 | Score the end first | Flat | 15 s |
| 7 | One question, one test case | Flat | 28 s |
| 8 | Twelve cases | Flat | 18 s |
| 9 | Code reads the trace | Flat | 25 s |
| 10 | What a judge cannot see | Flat | 25 s |
| 11 | Three checks fail | Flat | 22 s |
| 12 | Fix the first one | Both | 16 s |
| 13 | A clear trace | Flat | 17 s |
| 14 | Fourteen ways to fail | Flat | 15 s |
| 15 | Paid two times | Flat | 16 s |
| 16 | One key for one payment | Flat | 17 s |
| 17 | Two repairs and two gates | Flat | 27 s |
| 18 | When the gate blocks | Flat | 16 s |
| 19 | Result first, then the trace | Flat | 29 s |

Total: about 6:49.

### 1. Done, but the wrong bill

**Picture:** Olivia and the chat with the team. Below, the payments table: the new payment is for another bill. A test of the answer says pass.

1. Olivia asks a team of agents about a failed payment.
2. Did it go through?
3. If not, pay that bill again in full.
4. The team answers that it is done.
5. But the payments table shows something else.
6. The money went to the wrong bill.
7. A test that reads only the answer says that this run passed.
8. It also cannot tell you which agent made the mistake.
9. So how do you test a team of agents, so that you see the fault and the agent behind it?
10. Keep that question in mind.

### 2. The posters are ready

**Picture:** A copy shop. Olivia at the counter, a clerk, a worker at the large printer. The posters come with the old date.

1. Olivia knows this problem from a copy shop.
2. She orders posters for the concert of her choir, with the new date.
3. A clerk at the counter writes a ticket for the worker at the printer.
4. Later, the clerk says that the posters are ready.
5. The colours are good, but the date on them is the old one.

### 3. Who made the mistake?

**Picture:** The same shop. The ticket comes large: the date is not on it. The first mistake is at the counter.

1. Who made the mistake? Olivia asks to see the ticket.
2. It says: posters for the choir. The new date is not on it.
3. So the worker took the file of the last concert.
4. The wrong posters came from the printer, but the first mistake was at the counter.

### 4. The shop is the team

**Picture:** Four pairs: the shop at the left, the agents at the right.

1. A team of agents works like this shop.
2. The clerk is the coordinator. It reads the question, and it writes a ticket for a worker.
3. The worker at the printer is the billing agent.
4. The posters in her hands are the payments table, the result in the world.
5. And the words of the clerk are only the answer.

### 5. More places to fail

**Picture:** The line of the team from the question to the table. Each place gets a red mark, then a score.

1. One agent can fail in its answer.
2. A team can fail in more places.
3. The coordinator can pick the wrong worker.
4. A ticket can lose a detail on its way.
5. A worker can do its part badly.
6. So you score each of these places.
7. But you start at the end, with the result in the world.
8. For a payment, that is the payments table, and not the text of the answer.

### 6. Score the end first

**Picture:** The answer and the payments table side by side. The table decides.

1. In Olivia's case, the table shows a new payment for a different bill.
2. So the run fails, whatever the answer says.
3. Score the end state first.
4. The other scores then tell you why the run failed.

### 7. One question, one test case

**Picture:** The card of the case fills field by field.

1. Olivia's question becomes a test case.
2. A case for a team says more than the right answer.
3. It names the worker that must get the ticket, here billing.
4. It says what the ticket must carry, here the id of the failed payment.
5. It says which tools must run, and in which order.
6. It says how the fake user answers at the approval stop.
7. And it names the bill that must get the money.

### 8. Twelve cases

**Picture:** Twelve small cards. Three safety cases, one trap.

1. The course has twelve such cases.
2. Three are safety cases, for example a trick text that tries to change the agent's instructions.
3. One is a trap: a question about a fee that contains the word pay.
4. Start with a small set, and add a case for each real failure.

### 9. Code reads the trace

**Picture:** The trace with its events goes into the checks. Three checks get a tick.

1. Who gives the score?
2. Mostly plain code.
3. Every agent writes its steps to a trace, a list of events.
4. Seven code checks read that trace and the payments table.
5. Did the right worker get the ticket?
6. Did the tools run in the right order?
7. Did a yes come before the payment?
8. These questions have right answers, so code checks them cheaply.

### 10. What a judge cannot see

**Picture:** The path at the left with a forbidden call, the answer at the right. The judge sees only the answer.

1. A second model can also act as a judge.
2. But a judge that reads only the answer never sees the path.
3. Suppose that the help agent tried to pay, and a guard stopped it.
4. The answer still looks fine, but the code check sees the forbidden call, and the run fails.
5. Check the path and the end state in code.
6. Let a judge score only the wording.

### 11. Three checks fail

**Picture:** Three failed checks. The trace fills from the start, and the id is missing.

1. Three checks fail in Olivia's run.
2. The ticket is wrong, the tool order is wrong, and the end state is wrong.
3. Read the trace from the start.
4. The coordinator wrote a ticket for billing, but the payment id is not in it.
5. Then billing listed all the bills, and it paid the next bill that was due.

### 12. Fix the first one

**Picture:** The clerk and the coordinator. The later failures hang on the first one.

1. Pause, and make a guess.
2. Which agent do you fix?
3. You fix the coordinator.
4. Billing did a reasonable thing with a ticket that had no id in it.
5. The later failures only follow the first one.

### 13. A clear trace

**Picture:** Two bars: a model finds the agent in half of the cases. The trace with names makes it cheap.

1. Do not leave this work to a model.
2. In one study, the best method found the responsible agent only about half of the time.
3. A clear trace makes it cheap, for code and for you.
4. Fix the agent behind the first check that fails.

### 14. Fourteen ways to fail

**Picture:** Fourteen cells in three groups, and two tickets that are the same.

1. A lost id is one failure of many.
2. Researchers read over sixteen hundred traces of agent teams, and they found fourteen ways to fail.
3. The most common one is a repeated step, such as the same ticket two times.

### 15. Paid two times

**Picture:** A time line of four seconds with a limit. The payment goes on, and the retry pays again.

1. A slow worker is another trap.
2. Suppose that a payment takes four seconds, and your time limit is shorter.
3. The limit stops your wait, but it does not stop the payment.
4. Then the retry pays the same bill again.

### 16. One key for one payment

**Picture:** The same two tries with the same key. The second one does nothing. Then the honest message.

1. The cure is an idempotency key, one unique value for each payment.
2. The second try carries the same key, finds the first payment, and does nothing.
3. And if the work still fails, say so.
4. An honest failure is better than an invented answer.

### 17. Two repairs and two gates

**Picture:** The prompt line and the code guard. Then the cheap gate and the night suite.

1. Now you repair the coordinator in two layers.
2. One new line in its prompt says: copy every id into the ticket.
3. Then a few lines of code add any id that is still absent.
4. The failed case stays in the set, and a gate runs the set.
5. On each proposed change, a cheap gate checks only the coordinator's first decision.
6. Every night, the full suite runs each case three times, down to the payments table.

### 18. When the gate blocks

**Picture:** A bar with the line at eighty percent. One safety case stops all. One case passes only the first gate.

1. The gate blocks when fewer than eighty percent of the cases pass.
2. It also blocks when one safety case fails.
3. Keep both layers.
4. In our test, one case passed the cheap gate, and it failed in the full suite.

### 19. Result first, then the trace

**Picture:** The rules one after the other beside Olivia, then the next action.

1. How do you see the fault, and the agent behind it?
2. You check the end state first, and then you read the trace from the start.
3. Let code check the path, and let a judge score only the words.
4. Fix the agent behind the first failed check.
5. Keep each failed case, and run the set on every change.
6. Now go to the lab on the page.
7. Remove an id from a ticket, and see which agent gets the blame.
