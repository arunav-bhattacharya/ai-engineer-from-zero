# Evaluating and debugging multi-agent systems: storyboard

**Claim:** Test a team of agents by its result, and then each place on the way. The first check that fails names the agent to repair.

**The idea:** A customer asks for a second try of a failed water payment, and the power bill gets the money. Daniel reads the trace of his two agents, writes one test case, runs seven checks, and finds one cause behind three failures: the ticket lost a number. He repairs the coordinator in two layers and puts the case behind a gate on GitHub. The copy shop with the ticket comes one time, in steps 3 and 4.

| Real thing | In the story |
|---|---|
| The clerk at the counter | The coordinator |
| The ticket | The handoff |
| The worker at the printer | The billing agent |
| The posters | The payments table |

## Where the comparison stops

1. A shop has one ticket for each order, and a run of agents can go another way each time. Step 4 says it.
2. The seven checks and their messages are real runs of the lab on a trace that was written by hand. The case that passed the small test and failed in the full one, and the half of the cases in the study, are from the page.
3. The copy shop, the bills and the customer are examples.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The wrong bill got the money |  | 39 s |
| 2 | One question, four events |  | 30 s |
| 3 | The posters with the old date |  | 26 s |
| 4 | The ticket decides |  | 24 s |
| 5 | Look at the result first |  | 30 s |
| 6 | Five places on the way |  | 27 s |
| 7 | One question becomes a test case |  | 29 s |
| 8 | Seven small checks in code |  | 29 s |
| 9 | Three failures, one cause |  | 28 s |
| 10 | Do not repair the wrong agent |  | 30 s |
| 11 | The repair in two layers |  | 30 s |
| 12 | A gate on each change |  | 36 s |
| 13 | Other faults of a team |  | 31 s |
| 14 | How much testing do you need? |  | 28 s |
| 15 | Dos and don’ts |  | 51 s |
| 16 | The whole picture, and your turn |  | 31 s |

Total: about 8:18.

### 1. The wrong bill got the money

**Picture:** A customer in her kitchen at night, the chat of her bill app, and behind the scene the way of the work: agent 1, the ticket, agent 2, and two bills. The number falls out of the ticket. Agent 2 asks only for a yes and does not name the bill, so the power bill gets the money. At the end, a test finds the ticket, and the water bill is paid.

1. A customer writes to your app: my payment forty-three failed. Please pay that bill again.
2. Two AI agents share the work. One writes a ticket, and the other one pays.
3. On the way, the ticket loses the number of the payment.
4. The second agent only asks: shall I pay now? And the customer says yes.
5. The failed one was for water. But the second agent pays the power bill.
6. The answer says: done, your payment is scheduled. It sounds right, and no error comes.
7. In this video, you test a team of agents, find the one that failed, and keep the fault away.

### 2. One question, four events

**Picture:** Daniel, the terminal with the trace: route, tool, a yes, a payment.

1. Daniel is the developer of this app. He looks at what the team did.
2. Each agent writes down its steps. This list is called a trace, and here it has four events.
3. The coordinator is the agent that plans. It wrote a ticket for the billing agent.
4. Billing looked for bills, the customer said yes, and it paid the first bill in the list.
5. Every single step looks normal. So which of the two agents does he repair?

### 3. The posters with the old date

**Picture:** The copy shop: the counter, the printer behind it, the posters with the old date, the ticket with no date.

1. Daniel knows this from a copy shop. He ordered posters for a concert, with the new date.
2. A clerk wrote a ticket, and a worker behind the wall printed it. The posters had the old date.
3. Was it the worker? Daniel asked for the ticket. It said only: posters for the concert.
4. The worker did good work with a bad ticket. The mistake came from the counter.

### 4. The ticket decides

**Picture:** Four rows: clerk and coordinator, ticket and handoff, worker and billing agent, posters and payments table.

1. The clerk is the coordinator, and the worker is the billing agent.
2. The ticket is the handoff: all that the second agent knows about the question.
3. The posters are the result. For a payment, the result is a row in the payments table.
4. A shop has one ticket for each order. A team of agents can go another way each time.

### 5. Look at the result first

**Picture:** The answer and the payments table side by side. The answer passes, the table fails.

1. Now the test. What do you look at first? Not the answer.
2. The answer has all the words that a good answer needs. A test of these words says: passed.
3. The payments table says something else. The power bill has a new payment, and not the water bill.
4. So the table decides if the run passed or failed. This one failed.
5. But the table does not tell you why. For this, you go along the way, from the start.

### 6. Five places on the way

**Picture:** A row of five solid blocks: route, ticket, tools, result, cost. Each has its question. The ticket turns to clay.

1. A team can fail in more places than one agent. Check each place alone.
2. The route: did the right agent get the work?
3. The ticket: does it carry each number that this agent needs?
4. The tools: did the right ones run, in the right order, and only after a yes?
5. The result: is the right row in the table? And the cost: at most six calls to a model here.

### 7. One question becomes a test case

**Picture:** The editor with the case of the customer, line by line.

1. Daniel turns the question of the customer into a test case. It is one line in a file.
2. It names the agent that must get the work: billing.
3. It names the text that the ticket must carry: the number of the failed payment.
4. It names the two tools that must run: first read the payment, then pay.
5. And it names the bill that must get the money. Now code can find this fault each night.

### 8. Seven small checks in code

**Picture:** The terminal with seven checks: four pass, three fail.

1. Who gives the score? Seven small functions. A test database and a test user take the real places.
2. For this run, four of them pass. The right agent got the work, and a yes came first.
3. Three fail: the ticket, the tools and the result.
4. A second model can judge the words of the answer. But it does not see the way.
5. So code checks the way and the result. A model judges only the style.

### 9. Three failures, one cause

**Picture:** Three solid blocks stand like dominoes. The ticket falls, and it pushes the tools and the result.

1. Three checks fail. Does Daniel have three faults to repair? No.
2. Look at the order. The ticket lost the number.
3. So billing did not know which payment to read, and it searched for bills. The wrong tool ran.
4. And so the wrong bill got the money. The second and the third failure follow from the first.
5. The rule is simple: go along the way, and repair the first place that fails.

### 10. Do not repair the wrong agent

**Picture:** Two ways: a repair of billing, and a repair of the coordinator with the result of the test.

1. What happens if Daniel repairs billing? He tells it: be more careful.
2. But the next ticket has no number again. Billing can only guess again.
3. The checks go in the order of the work. The first one that fails belongs to the coordinator.
4. Can a model find the guilty agent? In one study, the best method was right only half of the time.
5. A clear trace and checks in a fixed order are cheaper, and you can read why.

### 11. The repair in two layers

**Picture:** The editor: one new sentence in the prompt, and five lines of code that add a lost number. Then seven checks pass.

1. Daniel repairs the coordinator two times. First, in its prompt: copy each number into the ticket.
2. That makes the fault rare. But a model can still forget.
3. So a few lines of code look for payment and bill numbers in the question, and add an absent one.
4. He runs the seven checks again. All seven pass, and the water bill gets the money.
5. A rule that you can write in code must not depend on a model.

### 12. A gate on each change

**Picture:** A pull request on GitHub with a red check, and two layers: a small test on each change, the full test each night.

1. The case stays in the file, with eleven others. Now they run on each change.
2. On a pull request, a small test asks only: which agent gets the work first? It is cheap.
3. At night, the full test runs each case three times, down to the payments table.
4. If too many cases fail, the change cannot go in. One failed safety case is already too many.
5. A safety case is, for example, a payment with no yes.
6. Both layers are necessary. In our run, one case passed the small test and failed in the full one.

### 13. Other faults of a team

**Picture:** Four cards with a small picture: the same ticket twice, an endless ping-pong, the wrong agent, a slow agent.

1. A lost number is only one fault. You will meet others.
2. The same ticket goes out two times. This is the most common one in a large study.
3. Two agents pass the work back and forth, and nobody ends it. A limit in code stops them.
4. A question about a fee contains the word pay, and it goes to billing. This is the wrong agent.
5. For each of them, write a case. A fault that you saw one time comes again.

### 14. How much testing do you need?

**Picture:** Three questions, each with its answer.

1. Do you need all of this? Look at what your app does.
2. Does one model answer questions? Then test the answers. You need no trace checks.
3. Does it change something, such as money or data? Then test the result in the database.
4. Do agents pass work to each other? Then test each handoff too.
5. And before all this, ask: does one agent do the job? Then you have no tickets to lose.

### 15. Dos and don’ts

**Picture:** Two columns: four rules to follow, four things to leave out, each with its reason.

1. Four things to do, and four things to leave out.
2. Do check the result first. The words can be right, and the result wrong.
3. Do write down each step, with the name of the agent. Without a trace, you can only guess.
4. Do repair the first failure on the way, and run the test again. The others often go away.
5. Do keep each failed case in the set. It guards against the same fault.
6. Do not judge a team by its answer. The answer hides the way.
7. Do not let a model check what code can check. It costs more, and it is less sure.
8. Do not test each case only one time. The next run can go another way.
9. Do not repair only the prompt. Add a rule in code where you can.

### 16. The whole picture, and your turn

**Picture:** The question, the ticket with its label, the billing agent, the right bill with the coin. Two things to do.

1. Now the whole picture. The ticket carries the number, and the right bill gets the money.
2. A test looks at the result first, and then at each place on the way.
3. The first place that fails names the agent, and a gate keeps the fault away.
4. Now it is your turn. Take one handoff between two of your agents, or two programs.
5. Remove one number from it by hand. Does a test see it, and does it name the right part?
