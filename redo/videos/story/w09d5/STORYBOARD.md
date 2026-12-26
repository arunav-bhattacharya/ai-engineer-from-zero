# Durable agents with Temporal: storyboard

**Claim:** Save the result of each step outside the program, and a crash repeats only the open step. A key makes this step safe.

**The idea:** A deploy stops a program in the middle of a payment. It forgets its steps, starts again, and the customer pays two times. Nina, the developer, knows a good answer from her mother, who puts a tick on her knitting pattern after each row, so that another person can take over. She moves the agent to Temporal: a server keeps the result of each finished step, and a new worker goes on at the open one. The payment gets a key, because an open step can run two times.

| Real thing | In the story |
|---|---|
| The workflow: code that says what comes next | The pattern |
| An activity: one model call or one payment | One row |
| The history on the server | The ticks |
| The worker: the program that does the steps | The person with the needles |
| The step that the crash stopped | The half row |

## Where the comparison stops

1. A half row leaves nothing outside the room. A payment that a crash stopped can be out already, so it needs a key. Steps 5, 11 and 12 say it.
2. The issue, the customer and the deploy are examples. The runs with the crash, the key, the changed code and the waits come from our computer with a local model and example money.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Paid two times |  | 46 s |
| 2 | Two rows for one bill |  | 32 s |
| 3 | An agent in the memory |  | 31 s |
| 4 | Ticks on a pattern |  | 37 s |
| 5 | The same parts in the program |  | 31 s |
| 6 | A server that remembers |  | 28 s |
| 7 | The code in two parts |  | 29 s |
| 8 | Stop it on purpose |  | 30 s |
| 9 | A new worker reads from the top |  | 33 s |
| 10 | The same way each time |  | 31 s |
| 11 | The open step |  | 29 s |
| 12 | One key for one payment |  | 34 s |
| 13 | A yes that comes in the evening |  | 28 s |
| 14 | When the model is down |  | 31 s |
| 15 | The full job: from issue to deploy |  | 31 s |
| 16 | When you need it |  | 29 s |
| 17 | Dos and don’ts |  | 38 s |
| 18 | The whole picture, and your turn |  | 29 s |

Total: about 9:36.

### 1. Paid two times

**Picture:** A customer in his armchair, the chat with an AI assistant, and behind the scene the four steps of the run. A new version comes, and the ticks of the finished steps fall out of the memory. The customer gets no answer and asks one more time, so the new program pays the same bill again. At the end, the steps are saved, and there is one payment.

1. A customer tells an AI assistant: pay my bill. It finds the bill, it asks, and it sends the money.
2. In this moment, the team puts a new version online, and the old program stops.
3. All that it knew was in its memory, and now this memory is empty.
4. The customer gets no answer, and asks for the payment one more time.
5. The new program starts from the first step, and it pays the same bill again.
6. No error comes. Each program did its work, but the customer paid two times.
7. The cure is called durable execution: a run that goes on where it stopped.
8. You see who remembers the finished steps, and what protects the one step that was open.

### 2. Two rows for one bill

**Picture:** Nina with the issue, the payments table with two rows, and the log that ends in the middle.

1. Nina is the developer of this program, and she gets an issue: a customer paid two times.
2. She looks into the payments table, and she finds two rows for the same bill.
3. Then she reads the log. The first run ends in the middle, in the same minute as the deploy.
4. A deploy stops the old program and starts the new one, so for this run, it is like a crash.
5. The second run starts with step one, because nobody saved what was finished.

### 3. An agent in the memory

**Picture:** The four steps of the agent, and the variable that holds them.

1. The program is an agent: a model picks the next tool, and the program runs it.
2. It asks the model, it looks for the bill, it waits for a yes, and then it pays.
3. After each step, it puts the result into a list, and the model reads this list.
4. This list is a variable, so it goes away together with the program.
5. Nina can save it in a file. But who then starts the run again, and at which step?

### 4. Ticks on a pattern

**Picture:** The room of Rosa with the blanket, the pattern with its ticks, and the sister who takes over.

1. Nina knows a good answer from her mother Rosa, who knits large blankets.
2. A blanket has one hundred and twenty rows, and Rosa puts a tick on the pattern after each row.
3. The work takes three weeks, and nobody can remember the right row for so long.
4. One day she hurts her hand in the middle of row sixty-four, and her sister takes over.
5. The sister reads the ticks from the top, and she does not knit these rows again.
6. Row sixty-four has no tick, so she takes the half row out, and she knits only this one again.

### 5. The same parts in the program

**Picture:** A table with two columns: with the blanket, in the program.

1. Now the same in the program. The pattern is the workflow: code that says what comes next.
2. One row is an activity: one call to the model, or one payment.
3. The ticks are the history: a list of the finished steps, and it does not lie in the program.
4. The person with the needles is the worker: the program that does the steps.
5. One thing is different: a half row is still in the room, but half a payment can be out already.

### 6. A server that remembers

**Picture:** Two terminals, the server and the worker, and a glass tray on the server that keeps each result as a solid block.

1. Nina does not write this list by hand. She takes Temporal, an open source program for such runs.
2. It has two sides. The server keeps the history, and the worker is her own program.
3. She starts both on her computer, each in its own terminal.
4. The worker does a step, and then it sends the result to the server.
5. So if the worker stops, all finished results are still on the server.

### 7. The code in two parts

**Picture:** The workflow in the editor with two calls to execute activity, and the two activities next to it.

1. Her code now has two parts.
2. The workflow is the loop: ask the model, wait for a yes, run the tool, and ask the model again.
3. It does not call the model or a tool by itself. Each call goes to Temporal, with execute activity.
4. An activity does one thing in the outside world, and the server saves its result.
5. So the rule is short: the workflow holds the order, and the activities do the work.

### 8. Stop it on purpose

**Picture:** The web page of Temporal: the run is open with no worker, and its history has the finished steps.

1. Now she makes the accident on purpose: she starts a payment, and the run waits for a yes.
2. Then she stops the worker with force, and no program of hers runs now.
3. She opens the web page of Temporal, and it says that the run is still open.
4. She clicks on it and reads the history: what the model said, and which bill the tool found.
5. Nothing is lost, and nothing goes on, because a worker is missing.

### 9. A new worker reads from the top

**Picture:** The tray of the server with three solid blocks. The new worker goes along, takes each result, and stops at the open place.

1. She starts a new worker, and it runs the workflow code from the top.
2. At each finished step, it gets the saved result from the server, and the step does not run again.
3. This is called replay.
4. We ran this test thirty times. In two of them, the model only asked a question and paid nothing.
5. In the other twenty-eight, the new worker did not ask the model again before the decision.
6. This is important, because a model can give another answer the second time.

### 10. The same way each time

**Picture:** The history and the changed code side by side, and the real error.

1. Replay has one condition: the code must take the same way each time.
2. We broke this on purpose: a run waited, and we added a new first step to the code.
3. Temporal compared the code with the history, and the worker stopped with an error.
4. It paid nothing, and with the old code, the same run went on.
5. So give new code only to new runs.
6. The clock and random numbers also change the way, so take both from Temporal.

### 11. The open step

**Picture:** The payment block leaves the tray, the money is out, and the worker stops before the result is saved. The server gives the step out again.

1. But the history protects only the finished steps.
2. Think of the payment: the worker sends the money, and it stops before it can send the result.
3. The server sees an open step, and it does not know about the money.
4. It waits until the time limit of this step is over, and then a worker gets the step again.
5. So a step that was open can run two times, and this is the step that pays.

### 12. One key for one payment

**Picture:** The tool in the editor, and the payments table with two rows without a key, and one row with a key.

1. The payment tool needs its own protection: a key.
2. Nina makes it from the user, the bill, the amount and the payment day. It is the same each time.
3. The tool looks for the key first, and it saves it with the payment. Payment services do this too.
4. We stopped the worker after the payment. Without a key, the table had two rows.
5. With the key, the tool found the first payment and sent its result back.
6. The step ran two times, and the money went out one time.

### 13. A yes that comes in the evening

**Picture:** The wait on the server with a clock, the phone of the customer, and the message with a request number.

1. A customer does not always answer at once, so who waits for the yes?
2. The server does. It keeps the wait and a time limit, and no worker must run.
3. The yes comes as a message with the number of this one request.
4. A yes with an old number is refused, and it does not go into the history.
5. And no answer in twenty-four hours means no, so nothing is paid.

### 14. When the model is down

**Picture:** The tries of one step on a line of time, with longer and longer waits.

1. Sometimes the worker is fine, but the model server is down.
2. Then Temporal tries the step again: after two seconds, then four, eight, sixteen, and then thirty.
3. In our test, the worker reached the model again after about a minute, and the same run went on.
4. A request with a mistake does not get better with time, so her code stops it at once.
5. And she switches off the retries in the model library, or each try here becomes three calls there.

### 15. The full job: from issue to deploy

**Picture:** The pull request, the deploy in the middle of a payment, the history that goes on, and one row in the table.

1. Nina opens a pull request with the workflow, the activities, and the key.
2. Her test starts a payment, stops the worker, starts a new one, and counts the rows in the table.
3. The count must be one, also when the worker stops after the money went out.
4. Then comes the next deploy, and it stops the worker in the middle of a payment.
5. The new worker takes over, and the customer pays one time.
6. She closes the issue.

### 16. When you need it

**Picture:** Three questions from top to bottom, each with the best choice at the right.

1. Not each agent needs all of this.
2. Does the job only read, and is it short? Then start it again. It costs some model calls.
3. Does it pay, write, or send something? Then each of these steps needs a key.
4. Does it wait for a person, or run for hours? Then it needs a saved history too.
5. Temporal is one tool for this. Another one is LangGraph, which saves the state after each step.

### 17. Dos and don’ts

**Picture:** Two columns: four things to do and three things not to do, each with its reason.

1. Do make each model call and each write its own activity.
2. Do give each write a key, because an open step can run two times.
3. Do set a time limit for each step, or the server waits too long for a dead worker.
4. Do stop the worker on purpose, in a test, before a deploy does it.
5. Do not call the model or the database from the workflow code.
6. Do not put an API key into the input of a run, because the history keeps it.
7. And do not change the order of the steps while old runs wait.

### 18. The whole picture, and your turn

**Picture:** The workflow, the worker, the server with its history, and the key at the payment. Then three things to do.

1. Look at the whole picture one more time.
2. The workflow decides, the worker does the steps, and the server keeps each result.
3. After a crash, a new worker takes the saved results, and it goes on at the open step.
4. And a key makes this open step safe.
5. Now write down the steps of one program of yours.
6. Then ask at each step: what happens if my program stops here, and starts again?
