# The agent loop: storyboard

**Claim:** The model picks the next step, but your code owns the loop: it runs the tools, limits the run, and checks the answer.

**The idea:** Max gives a coding agent one red test. The agent runs the tests, reads a file, changes a line and runs the tests again, and nobody planned these steps. In a car workshop, a mechanic also picks each test from the last result, and the service desk owns the job. Max writes the same loop, first for a small coding agent, then for his bill app. He adds four limits and a check of the answer.

| Real thing | In the story |
|---|---|
| The model | The mechanic |
| Your code, which owns the loop | The service desk |
| The list of messages | The job card, with one line for each result |
| The tools | The tests of the workshop |
| The limits of the run | The two hours that Max agreed to |
| The check of the answer | The price list |

## Where the comparison stops

1. A mechanic does the test with their own hands, but a model only asks. Step 5 says it.
2. The run of the small coding agent and the runs of the bill app are real runs of qwen3.5:4b. The counts of steps 9 and 12 come from the lesson.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | An agent that never stops |  | 43 s |
| 2 | One red test |  | 41 s |
| 3 | No plan before the start |  | 30 s |
| 4 | A noise in the car |  | 23 s |
| 5 | The service desk owns the job |  | 29 s |
| 6 | The same in the app |  | 32 s |
| 7 | One turn of the loop |  | 37 s |
| 8 | The loop in code |  | 35 s |
| 9 | One real run |  | 41 s |
| 10 | The list grows |  | 31 s |
| 11 | Four limits |  | 29 s |
| 12 | The same loop in the bill app |  | 35 s |
| 13 | A normal end, a wrong answer |  | 28 s |
| 14 | Check the amount |  | 38 s |
| 15 | When to use a loop |  | 32 s |
| 16 | Dos and don’ts |  | 40 s |
| 17 | The whole picture, and your turn |  | 36 s |

Total: about 9:41.

### 1. An agent that never stops

**Picture:** Max in the office at night, and a dark terminal with a short script: until the test is green, start the coding agent again. Behind the scene, a big wheel: in its middle is the AI agent, at its rim hang three steps: read, change, test. The test is red, so the terminal shows turn after turn, from 20:00 to 07:00, and the wheel turns again and again. Below it, turns and cost grow. At the end the name of the topic stands at the left, and a limit stops the wheel.

1. In the evening, Max gives an AI agent one order: work until the red test is green.
2. The agent, a program with an AI model, reads the code, changes a line, runs the test, and again.
3. The test stays red, so it goes around again and again, and each turn costs money.
4. In the morning, the test is still red, and the bill is large.
5. No error came, and nothing stopped the agent, because nobody gave it a limit.
6. This circle is the agent loop: a model picks a step, your code does it, and the model picks again.
7. In this video, you write this loop, stop it in time, and check its work.

### 2. One red test

**Picture:** Max at his laptop, the terminal with the red test, then the coding agent and its four actions.

1. The next day, Max gives an agent a new job, and this time he watches it.
2. His app pays bills, and a payment that is two days late must cost no fee.
3. He writes a test for this rule and runs it with pytest in his terminal, and it is red.
4. So he starts Claude Code, a coding agent: a program that uses a model to work on your code.
5. The agent runs the tests, reads a file, changes one line, and runs the tests again.
6. Now the test is green, and the agent stops.
7. Max did not tell it which file to open. So who picked these steps?

### 3. No plan before the start

**Picture:** A chain of four cards; each arrow has the thing that the step before found.

1. Can a program plan all these steps before the start?
2. First the agent runs the tests, and only the error says which file is wrong.
3. Then it reads this file, and only the file shows which line to change.
4. It changes the line, and only a new test run shows if the change was right.
5. If the test is still red, the work goes on.
6. So nobody knows the number of steps before the start.

### 4. A noise in the car

**Picture:** The workshop with the car, the mechanic, the service desk and Max.

1. Max knows the same problem from a car workshop.
2. His car makes a noise, and nobody knows the cause.
3. The mechanic picks the first test, a short drive: the noise comes only with the brakes.
4. This result shows what to test next, the front wheel.
5. The brake pads are thin, and this is the cause.

### 5. The service desk owns the job

**Picture:** The same workshop, now the desk with the job card, the clock and the price list.

1. But the mechanic does not work alone, because the service desk owns the job.
2. The desk writes each result on a job card, and the mechanic reads the full card again.
3. The desk stops the work after two hours, because Max agreed to this limit.
4. The mechanic says the price of new pads from memory, but the desk looks in the price list.
5. Only then does the desk call Max, with the right price.

### 6. The same in the app

**Picture:** A table with two columns: workshop and software, row by row.

1. An app can work in the same way.
2. The mechanic is the model, because it picks the next step.
3. The desk is your code, because it owns the job.
4. The job card is the list of messages, and the tests of the car are the tools.
5. The two hours are the limits of the run.
6. And the price list is the check of the answer.
7. One thing is different: a mechanic does the test, but a model only asks for it.

### 7. One turn of the loop

**Picture:** The two messages of one turn as data: the request of the model and the result of the code.

1. Start with one turn. The model must repair the code, but it cannot open a file.
2. So it writes a request: a tool name, read file, and the name of the file.
3. With the request comes a stop reason. It says why the model stopped, and here it says tool use.
4. Your code sees this, opens the file, and puts the text into a new message.
5. Then it calls the model again, and now the model can read the file.
6. If the model needs no tool, the stop reason is end turn, and its text is the answer.

### 8. The loop in code

**Picture:** The editor with the short loop, line by line, and the list of messages beside it.

1. Now put this turn into a loop. In Python, the core is this short.
2. The list of messages starts with the question.
3. The loop calls the model with the full list, and it adds the reply to the list.
4. If the stop reason is not tool use, the loop returns the text and ends.
5. If it is tool use, your code runs the tool, and the result goes into the list too.
6. Then the next turn starts.
7. A model that uses tools in such a loop is called an agent.

### 9. One real run

**Picture:** The terminal with the real output of the small agent, turn by turn, and the changed line.

1. Max writes a small coding agent with this loop and three tools: run tests, read file, edit file.
2. It runs the tests, and one is red: the fee is thirty, but it must be zero.
3. So it reads the file with the fee, and it changes one number in the code.
4. It runs the tests again, but the test is still red, because two days still cost thirty dollars.
5. So it reads the file again, and it changes the number one more time.
6. Now both tests are green, and the model writes its answer.
7. No code planned these steps. The model picked each one from the last result.

### 10. The list grows

**Picture:** Three calls as bars that grow, then the sum.

1. But each turn has a price, because the model keeps nothing between two calls.
2. So each call sends the full list again, and you pay for it again.
3. We count the text in tokens, and a token is a small piece of text.
4. Look at a run with three calls. The first call used four hundred ninety-five tokens.
5. The second used six hundred sixty-six, and the third used seven hundred eighty-one.
6. So three short calls used nearly two thousand tokens.

### 11. Four limits

**Picture:** The editor with four constants at the top of the file, and a counter that stops.

1. What if the model asks for tools again and again?
2. Then the loop never ends, and the bill grows. So your code has four limits.
3. For a short question, a run has at most six calls to the model.
4. It uses at most twenty thousand tokens and sixty seconds.
5. And an exact copy of a request does not run a second time.
6. The model cannot change these limits, because they are in your code.

### 12. The same loop in the bill app

**Picture:** The chat of the bill app, and the terminal with the real run on the two payments.

1. Now Max puts the same loop into his bill app. Its two tools read a payment and read a bill.
2. A user asks about two payments: did both go through, and if one failed, how much is still due?
3. First the model asks for both payments.
4. One went through, and one failed, and the result names its bill.
5. Now the model asks for this bill, and no code planned that step.
6. The bill says forty-one dollars and seventy-five cents.
7. So the model writes the right answer, and the loop ends.

### 13. A normal end, a wrong answer

**Picture:** Thirty squares, twelve marked, and the wrong answer next to the bill.

1. But a run can also stop too early.
2. We ran this question thirty times with a small model.
3. In twelve runs, the model did not read the bill.
4. It invented an amount, for example five hundred dollars.
5. Each run ended normally, with the stop reason end turn, so no limit found the mistake.
6. A normal end says that the model stopped. It does not say that the answer is right.

### 14. Check the amount

**Picture:** The amount from the answer goes to the tool results; not found; ask again; right.

1. So your code checks the answer before the user sees it, as the desk checked the price.
2. It takes each amount from the answer, here five hundred dollars.
3. Is this amount in a tool result?
4. It is not, so your code asks the model again, with one more sentence: read the bill first.
5. If the second answer is wrong too, the user gets a text with no amount.
6. With this check, no invented amount came through in thirty runs.
7. A coding agent has such a check too: your code runs the tests, and does not trust the word done.

### 15. When to use a loop

**Picture:** Three questions with a choice at the right.

1. Not every job needs an agent, so ask three questions.
2. Can the model answer from the text that you send? Then one call is enough.
3. Are the steps always the same? Then write them in your code, because this costs less.
4. Does each step depend on the result before it? Then use the loop.
5. For example: repair a red test, look for an error in a log, or answer a question about a bill.
6. The lesson Workflow or agent shows how to choose.

### 16. Dos and don’ts

**Picture:** Two columns that fill row by row.

1. A few rules keep the loop safe.
2. Limit the full run, and not only one reply.
3. Write one log line for each step, so you can see why a run went wrong.
4. Check the result with code: run the tests, or compare the amount.
5. Let the model ask for both payments in one step, because a short run fails less.
6. Do not trust a normal end, because it only says that the model stopped.
7. Do not copy a loop from the web that has no limit.
8. Do not give the loop a tool that pays or deletes, if no person approves it.

### 17. The whole picture, and your turn

**Picture:** The loop as one picture, and the work for today.

1. Look at the whole picture one more time.
2. The question goes into the list, and your code calls the model.
3. The model picks a tool, your code runs it, and the result goes into the list.
4. The limits stop a run that is too long, and the check stops a wrong answer.
5. The model picks the next step, but your code owns the loop.
6. Now write this loop one time by hand, with the code of the lesson.
7. Then set the limit to one step, and look at how your code stops the run.
