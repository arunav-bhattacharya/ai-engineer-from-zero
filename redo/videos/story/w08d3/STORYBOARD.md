# The agent loop: storyboard

**Claim:** The model picks the next step, but your code owns the loop. It limits the run, and it checks the answer before the user sees it.

**The idea:** The assistant of Max's bill app cannot plan its lookups, because the second one depends on the first result. In a car workshop, the mechanic also picks each test from the last result. The service desk owns the job: it keeps the job card, it stops at two hours, and it checks the price before it calls Max.

| Real thing | In the story |
|---|---|
| The question of the user | The noise in Max's car |
| The model | The mechanic |
| Your code, which owns the loop | The service desk |
| The list of messages | The job card, with one line for each result |
| The tools | The tests of the workshop |
| The limits of the run | The two hours that Max agreed to |
| The check of the answer | The price list |

## Where the comparison stops

1. A mechanic does the test with their own hands, but a model only asks, and your code runs the tool. Step 8 says it.
2. The hint in the tool result (7 of 30) and the other stop reasons are only in the lesson.
3. The bills and payments are example data of the course. The two runs are real runs of qwen3.5:4b on our computer. The counts of steps 12 to 14 come from the lesson.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A wrong amount | Software | 24 s |
| 2 | No plan before the start | Flat | 21 s |
| 3 | A noise in the car | Workshop | 21 s |
| 4 | The service desk | Workshop | 19 s |
| 5 | One test after the other | Workshop | 24 s |
| 6 | The price | Workshop | 20 s |
| 7 | The same in the app | Both | 24 s |
| 8 | The loop | Flat | 24 s |
| 9 | One real run | Software | 23 s |
| 10 | The list grows | Flat | 25 s |
| 11 | Four limits | Flat | 24 s |
| 12 | A normal end, a wrong answer | Flat | 21 s |
| 13 | Check the amount | Flat | 27 s |
| 14 | Keep it short | Flat | 26 s |
| 15 | Try it | Both | 18 s |

Total: about 5:39.

### 1. A wrong amount

**Picture:** Max with his phone. The chat: his question and the real wrong answer, 500 dollars. At the right the two payments, and the bill that the app did not read, 41.75 dollars.

1. Max pays two bills with an app, and he asks its assistant about them.
2. Did both payments go through, and if one failed, how much is still due?
3. The assistant says that one payment failed, and that five hundred dollars are due.
4. But the real amount is forty-one dollars and seventy-five cents.
5. The app looked up both payments, but it did not read the bill.

### 2. No plan before the start

**Picture:** A path with a fork: look up both payments, then either the answer, or the bill and then the answer.

1. Can the app plan all its lookups before the start?
2. First it looks up both payments.
3. If both went through, the answer is ready.
4. If one failed, the app must also read the bill.
5. Only the first result says which bill that is.
6. So nobody knows the number of steps before the start.

### 3. A noise in the car

**Picture:** The workshop: Max's car, the mechanic, and a desk at the front. Max stands at the desk.

1. Max knows the same problem from a car workshop.
2. His car makes a noise, and nobody knows the cause.
3. The mechanic cannot list all the tests in the morning.
4. The result of the first test shows what to test next.
5. But somebody must stop the work in time, and somebody must check the price.

### 4. The service desk

**Picture:** The service desk writes the job card: the noise, and the limit of two hours. The card goes to the mechanic.

1. This is the job of the service desk.
2. The desk writes the noise on a job card.
3. It also writes a limit: two hours, because Max agreed to two.
4. Then the card goes to the mechanic.
5. The mechanic picks the tests, but the desk owns the job.

### 5. One test after the other

**Picture:** The job card grows by one line for each result. A clock at the desk shows the time. The mechanic drives the car, then takes off the wheel.

1. The mechanic reads the card and picks the first test, a short drive.
2. The result goes on the card: the noise comes only with the brakes.
3. The desk looks at the clock: twenty minutes, so the work can go on.
4. The mechanic reads the full card again, and the next test is the front wheel.
5. The brake pads are thin, and this is the cause.

### 6. The price

**Picture:** The mechanic says about 150 dollars. The desk looks in the price list: 180 dollars. Then the desk calls Max.

1. How much are new brake pads?
2. About one hundred fifty dollars, the mechanic says from memory.
3. The desk does not trust a price from memory, and it looks in the price list.
4. The list says one hundred eighty dollars.
5. Only then does the desk call Max, with the right price.

### 7. The same in the app

**Picture:** Two columns, the workshop at the left and the app at the right: the mechanic and the model, the desk and your code, the job card and the list of messages, the tests and the tools, two hours and the limits, the price list and the check.

1. An app can work in the same way.
2. The mechanic is the model, because it picks the next step.
3. The desk is your code, because it owns the job.
4. The job card is the list of messages, and the tests are the tools.
5. The two hours are the limits of the run.
6. And the price list is the check of the answer.

### 8. The loop

**Picture:** The loop as a circle: the list of messages, the model, the tool, and back to the list. One way leads out of the circle: the answer.

1. This is the loop in your code.
2. It calls the model with the list of messages.
3. If the model asks for a tool, your code runs it.
4. The result goes into the list, and your code calls the model again.
5. If the model writes an answer, the loop ends.
6. A model that uses tools in such a loop is called an agent.

### 9. One real run

**Picture:** The list of messages of a real run, line by line: the question, two payments, their results, the bill, its amount, and the answer.

1. This is a real run with the question of Max.
2. First the model asks for both payments.
3. One went through, and one failed, and the result names its bill.
4. Now the model asks for this bill, and no code planned that step.
5. The bill says forty-one dollars and seventy-five cents.
6. So the model writes the right answer, and the loop ends.

### 10. The list grows

**Picture:** Three bars for the tokens of the three calls: 495, 666, 781. Under them the sum: 1,942.

1. The model keeps nothing between two calls.
2. So each call sends the full list again, and you pay for it again.
3. We count the text in tokens, and a token is a small piece of text.
4. The first call used four hundred ninety-five tokens.
5. The second used six hundred sixty-six, and the third used seven hundred eighty-one.
6. So three short calls used nearly two thousand tokens.

### 11. Four limits

**Picture:** Four rows with the limits: 6 calls, 20,000 tokens, 60 seconds, no request twice. Next to them the desk with its clock.

1. What if the model asks for tools again and again?
2. The desk has its two hours, and your code has four limits.
3. A run has at most six calls to the model.
4. It uses at most twenty thousand tokens and sixty seconds.
5. And the same request does not run a second time.
6. The model cannot change these limits, because they are in your code.

### 12. A normal end, a wrong answer

**Picture:** A row of 30 runs. 12 of them have an invented amount. All 30 have the same end: end_turn.

1. But a run can also stop too early.
2. We ran the question of Max thirty times with a small model.
3. In twelve runs, the model did not read the bill.
4. It invented an amount, and this is where the five hundred dollars came from.
5. Each run ended normally, so no limit found the mistake.

### 13. Check the amount

**Picture:** The answer with 500 dollars at the left, the tool results at the right. The code looks for the amount in the results and does not find it. A second try, then a text with no amount. A row of 30 runs, none invented.

1. So your code checks the answer, as the desk checked the price.
2. It takes each amount from the answer, here five hundred dollars.
3. Is this amount in a tool result?
4. It is not, so your code asks the model again, and it adds: read the bill first.
5. If the second answer is wrong too, the user gets a text with no amount.
6. With this check, no invented amount came through in thirty runs.

### 14. Keep it short

**Picture:** Two bars: 2 lookups, 18 of 20 right; 13 lookups, 14 of 20 right. Then two ways to make a run shorter.

1. Each step can go wrong, so a short run is better.
2. We gave the model a chain of bills, and each bill named the next one.
3. With two lookups, eighteen of twenty answers were right.
4. With thirteen lookups, only fourteen of twenty were right.
5. So let the model ask for both payments in one step.
6. And if the order is always the same, write the steps in your code.

### 15. Try it

**Picture:** A list with four things to do. At the right the loop with its limits and its check.

1. Write the loop one time by hand, because it has only about thirty lines.
2. Set a limit for the full run, and not only for one reply.
3. Compare each amount in the answer with the tool results.
4. The model picks the next step, but your code owns the loop.
