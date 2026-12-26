# Put the helper in a harness: storyboard

**Claim:** A harness gives each run limits, a clear word for failed tools, a stop for repeats and a saved state. It makes a run end, but it does not make the answer right.

**The idea:** The helper of Mia goes in a circle in 14 of 36 runs. She puts a harness around the loop, tests it with a crash, and counts again: all runs end, but the wrong answers go from 15 to 27, because nobody reads them.

| Real thing | In the story |
|---|---|
| The cook | The model |
| The kitchen | The harness |
| The timer | A limit |
| The orders on the board | The saved state |

## Where the comparison stops

1. A cook tastes the food, but no part of this harness reads the answer. Step 4 says it.
2. All counts are real runs of the course: 12 cases, 3 times each, with qwen3.5:4b. The trace in step 10 and the crash in step 11 are real runs of one case.
3. The bank, the customer and the letter are invented.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The repair that made it worse |  | 43 s |
| 2 | Thirty-six runs, fourteen in a circle |  | 30 s |
| 3 | The cook and the kitchen |  | 29 s |
| 4 | Each part gets its place |  | 26 s |
| 5 | Four limits for each run |  | 33 s |
| 6 | Three answers from a tool |  | 35 s |
| 7 | The same call again |  | 35 s |
| 8 | Save before each call |  | 36 s |
| 9 | Write first, then swap |  | 33 s |
| 10 | The full job: does the circle stop? |  | 32 s |
| 11 | The full job: pull the plug |  | 32 s |
| 12 | The full job: count again |  | 32 s |
| 13 | A stop is safer than a wrong answer |  | 35 s |
| 14 | When do you need a harness? |  | 32 s |
| 15 | Dos and don’ts |  | 36 s |
| 16 | The whole picture, and your turn |  | 33 s |

Total: about 8:52.

### 1. The repair that made it worse

**Picture:** A customer on the street, the phone with the AI helper, and behind the scene 36 cells, one for each test run. At first 14 cells are empty, after the repair all are full. Then the wrong answers get a cross: 15 before, 27 now. Then the name of the topic.

1. You have an AI helper that writes to bank customers. In your test, many runs give no answer.
2. You repair this. Now all thirty-six runs come to an end, and the number looks perfect.
3. Then a customer writes: I paid my bill, and you say that you have no payment.
4. So you also count the wrong answers. Before the repair, fifteen were wrong.
5. Now twenty-seven are wrong. All runs end, but nobody reads what they say.
6. Your repair has a name: a harness, all the code around the model. It does not read the answers.
7. In this video, you build a harness, you test it with a crash, and you see what it cannot do.

### 2. Thirty-six runs, fourteen in a circle

**Picture:** The score of the test as solid cells: 7 solved, 15 wrong, 14 stopped. Below, the same call three times.

1. Mia is a developer, and this helper is hers. It works on long payment cases.
2. It asks for the customer, the bill and the rules, and then it writes a report.
3. Mia tests twelve cases, and each one three times.
4. Seven runs are right, and fifteen have a wrong report.
5. Fourteen go in a circle: the model asks for the same rule, until its six calls are used up.
6. A bigger limit only makes the circle longer.

### 3. The cook and the kitchen

**Picture:** A kitchen with a cook, a timer, order slips on a board, and a store.

1. Think of a good cook. Without a good kitchen, the evening still goes wrong.
2. A timer rings when a pan stays on the fire for too long.
3. The orders hang on a board. If the light goes out, the cook reads them and goes on.
4. And the store gives out each thing only one time for an order.
5. The cook does the same work as before. The kitchen around the cook makes it safe.

### 4. Each part gets its place

**Picture:** A table: the cook is the model, the kitchen is the harness, the timer is a limit, the orders on the board are the saved state.

1. Now put the real parts in their places.
2. The cook is the model, and the kitchen is the harness.
3. The timer is a limit, and the store is the stop for repeats.
4. The orders on the board are the saved state: all that the run knows so far.
5. One thing is different: a cook tastes the food, but no part of this harness reads the answer.

### 5. Four limits for each run

**Picture:** A glass box, the harness, around the block with the loop. Four solid blocks come in as limits: calls, tokens, time, tool time.

1. Mia does not change the loop of the helper. She puts the harness around it.
2. Each run gets four limits. The first one is twelve calls to the model.
3. The second one is forty thousand tokens, so one run cannot cost too much.
4. The third one is three minutes for the full run.
5. And each tool gets five seconds. After this, the harness stops the wait.
6. When a limit is reached, the run ends with a clear reason, and a person takes the case.

### 6. Three answers from a tool

**Picture:** Three rows. The bill is there; no record of this bill; the tool gives nothing back. What the model reads in each case.

1. What does the model read when a tool has a problem? There are three cases.
2. In the first case, the tool finds the bill, and the model gets the data.
3. In the second case, the bank has no such bill. This is a real answer: no record.
4. In the third case, the tool hangs, or it says OK and sends no data. So nobody knows the answer.
5. Then the harness writes: failed, do not guess the data.
6. Without this word, a model can invent an amount, and it sounds just as sure.

### 7. The same call again

**Picture:** A list of calls. A call that is already in the list goes back. After two repeats, the tools go away, and the model must write.

1. Now the circle. The harness keeps a list of each call that gave a result.
2. The model asks for a rule that is already in the list. The harness does not run this call again.
3. It answers: you already have this, so write the report.
4. But a text is only a request, and the model can ask again.
5. So after two repeats, the harness takes the tools away. Now the model can only write.
6. A call that failed is not in the list. It can run again, because a second try can work.

### 8. Save before each call

**Picture:** Three thick cards go into a file, one before each call. The program stops, and a new program reads the file.

1. A long run can also stop in the middle, for example when the server starts again.
2. So before each call to the model, the harness writes all that it knows into a file.
3. In the file are the messages, the results of the tools, and the used tokens.
4. A new program reads the file, and it goes on at the open call.
5. The calls before it do not run again. Only the open call runs a second time.
6. But a tool that writes, such as a payment, needs more: a key that stops the second payment.

### 9. Write first, then swap

**Picture:** Two solid files. The new one is half full when the program stops. The old one is still complete. Then the swap in one step.

1. What if the program stops while it writes the file? Half a file stays, and nobody can read it.
2. So the harness never writes into the good file.
3. It writes a new file beside it, and the old one stays as it is.
4. Only when the new file is complete, it takes the place of the old one.
5. This swap is one step: it happens fully, or not at all. The word for this is atomic.
6. So at each moment, one good file is there.

### 10. The full job: does the circle stop?

**Picture:** The list of the job with four questions, and the terminal with one real run, call by call.

1. Mia now has four questions for her harness. Question one: does the circle stop?
2. She runs one case that went in a circle before.
3. In the first call, the model asks for six things, and in the second one for the missing bill.
4. In the third call, it asks for two rules again. The harness runs neither of them.
5. So the fourth call comes without tools, and the model writes its report.
6. The circle is gone: four calls, and the run ends.

### 11. The full job: pull the plug

**Picture:** The terminal: the run stops before the answer of call three. The second command goes on, and two calls come from the file.

1. Question two: what is lost in a crash? Mia makes one herself, in a new run.
2. Her test ends the program in the third call, with no warning.
3. Then she starts it again with one more word: resume.
4. The first two calls come from the file, and only the third one runs again.
5. Almost half of the tokens were already paid, and she keeps them.
6. A crash test is a normal test. Write it on the day when you write the save.

### 12. The full job: count again

**Picture:** The score before and after as solid cells: stopped goes from 14 to 0, solved from 7 to 9, wrong from 15 to 27.

1. Question three: do all runs end? Mia runs the same twelve cases again, three times each.
2. Yes. Before, fourteen runs stopped in the circle. Now it is zero.
3. Question four: are the answers right? The right ones go from seven to nine.
4. And the wrong ones go from fifteen to twenty-seven.
5. Most of the runs that stopped before now end with a wrong report.
6. So Mia does not give this version to customers. She writes both numbers into the pull request.

### 13. A stop is safer than a wrong answer

**Picture:** Two ways. A run that stops goes to a person. A run that ends with a wrong report goes to the customer.

1. Why is this worse than before? Follow two runs to the end.
2. The first one stops at a limit. A person gets the case, and the customer waits a little longer.
3. The second one says: no payment found. This is wrong, and the letter goes to the customer.
4. For the harness, this second run is good: it has an end and a report.
5. It cannot know if the report is right, because it never reads it.
6. So one part is missing: a check that compares each report with the data of the bank.

### 14. When do you need a harness?

**Picture:** Four cases with their answers.

1. When do you need a harness? Look at what your code does around the model.
2. One question, one answer, no tools? A time limit for the call is enough.
3. A model that calls tools in a loop? Take the limits, the clear failed, and the stop for repeats.
4. A run of many minutes, or a run that waits for a person? Save it before each call.
5. A result that goes out with no person between? Add a check, or let a person read it.

### 15. Dos and don’ts

**Picture:** Two columns, each rule with its reason.

1. A few rules keep a long run safe.
2. Set the limits in code, because a text in the prompt is only a request.
3. Tell the model when a tool failed, because it fills a gap with a guess.
4. Test the crash yourself, because a save that nobody tested often does not work.
5. Do not count only the runs that end, because a wrong answer also ends.
6. Do not save only at the end, because the crash comes before.
7. Do not run a payment again without a key, because the customer can pay two times.

### 16. The whole picture, and your turn

**Picture:** The board on its stand again, with both sides beside each other: 36 of 36 end, 27 are wrong. Below: what to do now.

1. Look at the whole picture one more time.
2. The harness goes around the loop: limits, a clear failed, a stop for repeats, and a saved state.
3. Each run now has an end, and a crash costs only the open call.
4. But the board has two sides. Always read both: how many runs end, and how many are right.
5. Now start the harness of this lesson, and end the program in the third call.
6. Then resume it, and find the two calls that came from the file.
