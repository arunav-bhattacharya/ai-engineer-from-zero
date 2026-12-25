# Durable agents with Temporal: storyboard

**Claim:** Save the result of each step, and a crash repeats only the open step.

**The idea:** The program behind Rosa's assistant crashes in the middle of a payment, and after the restart it does not know if the money went out. Rosa knits a large blanket and ticks each row on the pattern. When she hurts her hand, her sister reads the ticks, takes out the half row and knits only that row again. A durable agent does the same: a server keeps the result of each finished step, and a new worker continues at the open one.

| Real thing | In the story |
|---|---|
| The workflow: code that says what comes next | The pattern |
| An activity: one model call or one tool call | One row |
| The history on the server | The ticks |
| The worker: the program that does the steps | The person with the needles |
| A step that the crash stopped | The half row |
| The wait for a yes | The blanket in the bag until the customer picks the colour |
| Changed code under a waiting run | A new pattern with one more row at the top |

## Where the comparison stops

1. A half row leaves nothing outside the room. A payment that a crash stopped can be out already, so it needs a key. Steps 12 and 13 say it.
2. A tick says only that a row is finished. The history keeps the full result. Step 7 says it.
3. The blanket, its rows and the wool bill are examples. The runs with the crash, the key, the changed code and the waits come from our computer with a local model and example money; the 28 tries come from the lesson.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The payment stops halfway | Software | 32 s |
| 2 | The memory is empty | Flat | 30 s |
| 3 | A tick for each row | 3D | 28 s |
| 4 | Another pair of hands | 3D | 27 s |
| 5 | The half row | 3D | 32 s |
| 6 | Pattern, row, tick, worker | Both | 32 s |
| 7 | What the history keeps | Flat | 29 s |
| 8 | A new worker reads from the top | Flat | 32 s |
| 9 | The same way each time | Both | 32 s |
| 10 | The last colour | 3D | 28 s |
| 11 | The run waits, not the worker | Flat | 30 s |
| 12 | Half a payment | Both | 29 s |
| 13 | One key for one payment | Flat | 31 s |
| 14 | A model that is down | Flat | 30 s |
| 15 | When you need it | Flat | 30 s |
| 16 | Try it | Both | 30 s |

Total: about 8:03.

### 1. The payment stops halfway

**Picture:** Rosa with the chat of her bill app at the left, the model behind it, the payment service at the right. The bill, the yes, the payment goes out. Then the program crashes, and the end of the payment stays open.

1. Rosa knits at home, and she needs more wool for a large blanket.
2. First she must pay her last wool bill, so she asks the assistant in her bill app.
3. The assistant is a program, and a model in it chooses each next step.
4. The model finds the bill: ninety-six dollars and fifty cents.
5. Rosa taps yes, and the program starts the payment.
6. Then the program crashes: it stops in the middle of the payment.
7. After a minute it runs again, but did the money go out?

### 2. The memory is empty

**Picture:** At the left the memory of the program with four finished things; the crash empties it. At the right the second start, step by step, and the table of payments with two rows.

1. The program kept everything in its memory: the question, the bill and the yes.
2. A crash empties this memory, so the program starts with nothing.
3. Rosa asks again, and the program does each step again from the start.
4. It asks the model again, and then it sends the payment again.
5. We tried this on our computer with example money.
6. After the second start, the table had two payments for one bill.
7. So how does a program find the place where it stopped?

### 3. A tick for each row

**Picture:** The room of Rosa: she knits a striped blanket. At the right her pattern from near, with a row, a colour and a tick for each row.

1. Rosa has the same question when she knits.
2. A customer ordered a large blanket, and it has one hundred and twenty rows.
3. The pattern is a sheet of paper, and it says the colour of each row.
4. Rosa knits one row, and then she puts a tick next to it.
5. The blanket takes three weeks, and nobody remembers the right row for so long.
6. So each evening, she looks at the ticks and knits the next row.

### 4. Another pair of hands

**Picture:** The room again. Rosa has a bandage on her hand. Her sister comes in. At the right the half row on the needle, and the question where to start.

1. One evening, Rosa is in the middle of row sixty-four, and the doorbell rings.
2. She stands up too fast, falls, and hurts her hand.
3. The doctor says: do not knit for two weeks.
4. But the customer needs the blanket before that, for a wedding.
5. So Rosa calls her sister, because she can knit too.
6. Her sister sees this blanket for the first time.
7. Must she start again with row one?

### 5. The half row

**Picture:** The blanket from near with the needle at the top, and the pattern beside it. A finger goes down the ticks to row 64. The half row comes off, the full row goes on, and the tick comes.

1. The sister does not start again, because the pattern has the ticks.
2. She reads it from the top: row one has a tick, so she does not knit it.
3. She goes on in this way until row sixty-three.
4. Row sixty-four has no tick, but half of it is on the needle.
5. She does not know if this half is right, so she takes it out.
6. Then she knits the full row and puts a tick next to it.
7. The accident costs half a row, and the other sixty-three rows stay.

### 6. Pattern, row, tick, worker

**Picture:** Four pairs, one below the other. At the left the thing of Rosa, at the right the part of the program.

1. The assistant can work in the same way, with four parts.
2. The pattern is the workflow: code that says which step comes next.
3. One row is an activity: one call to the model or to a tool.
4. The ticks are the history: a list of the finished steps.
5. And the person with the needles is the worker: the program that does the steps.
6. A separate server keeps the history, so it stays when the worker crashes.
7. Temporal is such a server, and this method is called durable execution.

### 7. What the history keeps

**Picture:** The history of a real run with the wool bill: three saved results come in one by one, then the wait for the yes. At the right one tick beside one full reply.

1. This is the history of a real run, and we show only its main lines.
2. The model asks for a search, and the history keeps this reply.
3. Then the tool finds the bill, and the history keeps this result too.
4. Next, the model asks for the payment, and now the run waits for the yes of Rosa.
5. On paper, a tick says only that a row is finished.
6. The history keeps the full result, because the next step needs it.

### 8. A new worker reads from the top

**Picture:** The server in the middle with its history. The first worker goes away, the run stays. A new worker reads the four lines from the top. The model at the right rests.

1. We stopped the worker with force while a run waited for the yes.
2. The worker was gone, but the server still kept the open run.
3. Then we started a new worker, and it did the same as the sister.
4. It runs the code from the top, and for each finished step it takes the saved result.
5. This is called replay.
6. In twenty-eight of twenty-eight tries, the new worker did not ask the model again before the yes.
7. This matters, because a model can give another answer the second time.

### 9. The same way each time

**Picture:** At the left a pattern with one new row at the top: the ticks stand at the wrong rows. At the right the code with a new first step, the history, and the error of Temporal.

1. Replay has one condition: the code must take the same way each time.
2. Think of a new pattern with one more row at the top.
3. Now the old ticks stand next to the wrong rows.
4. We made this mistake in code: a run waited, and we added a new first step.
5. Temporal compared the code with the history, and it stopped with an error.
6. It paid nothing, and with the old code, the same run continued.
7. The clock and random numbers also change the way, so take both from Temporal.

### 10. The last colour

**Picture:** The room with the sister. She asks the customer for the colour of the edge. The blanket and the pattern go into a bag. Two days later the answer comes.

1. Later, only the edge of the blanket is open, and the customer wants to choose its colour.
2. The sister sends a photo of two colours and asks: which one?
3. She does not sit there with the needles until the answer comes.
4. She puts the blanket and the pattern into a bag, and she goes home.
5. Two days later, the customer writes: the blue one, please.
6. The sister opens the bag, looks at the ticks and knits the edge.

### 11. The run waits, not the worker

**Picture:** The phone of Rosa at the left, the server with the waiting run in the middle, the worker at the right. The worker goes, the wait stays. A yes with an old number comes back, the right yes goes in.

1. The payment waits for the yes of Rosa in the same way.
2. The server keeps the wait and its deadline, so no worker must run.
3. Rosa can answer now, or in the evening.
4. Her yes goes to the server with the number of this one request.
5. A worker refuses a yes with an old number, and it does not come into the history.
6. With the right number, the worker continues the run and pays.
7. No answer in twenty-four hours means no.

### 12. Half a payment

**Picture:** At the left the half row that comes off the needle. At the right a line of time: the payment goes out, then the crash, and the result is not saved. The payment runs again.

1. At one point, a payment is different from a row.
2. A half row is still in the room, so the sister can take it out.
3. But a crash can come after the money goes out, and before the history gets the result.
4. Then the server sees an open step, and it does not know about the money.
5. After a time limit, it gives the payment to a worker again.
6. So the history protects each finished step, but not the open one.

### 13. One key for one payment

**Picture:** The key grows from user, bill, amount and day. Below, two rows from real runs: without a key two payments, with the key one.

1. The open step needs its own protection: a key.
2. Our code makes this key from the user, the bill, the amount and the day.
3. The payment tool saves the key together with the payment.
4. We tested it: the worker crashed after the payment, before the result was saved.
5. Without a key, the new worker paid a second time.
6. With the key, the tool found the first payment and sent its result back.
7. So the step ran two times, and the money went out one time.

### 14. A model that is down

**Picture:** A line of time with seven tries; the breaks grow to 30 seconds. Below, the model server comes back and the run continues. At the right a wrong request that stops at once.

1. Sometimes the worker is fine, but the model server is down.
2. Then the step fails, and Temporal tries it again.
3. It waits two seconds, then four, eight and sixteen, and then thirty.
4. In our test, the model server came back, and the same run continued.
5. A wrong request does not get better with time, so our code stops it at once.
6. And switch off the retries in the library of the model.
7. If two layers try again, the number of calls multiplies.

### 15. When you need it

**Picture:** A table that fills with the voice: three kinds of jobs, and what each one needs: a new start, a key, a saved history.

1. Not each agent needs all of this.
2. A short job that only reads can start again, and it costs some model calls.
3. A job that pays or writes needs a key for each write.
4. A job that waits for a person needs a saved history too.
5. Temporal is not the only tool: LangGraph also saves the state after each step.
6. But after a crash, each of them runs the open step again.
7. So with each tool, make the open step safe to repeat.

### 16. Try it

**Picture:** A list with four things to do. At the right Rosa, her sister and the finished blanket.

1. Write a list of the steps in one of your agents.
2. Make each model call and each payment its own step, and save each result outside the program.
3. Then stop the program with force in the middle, and start it again.
4. Count the model calls and the payments: a finished step must not run a second time.
5. The customer has the blanket now, and only half a row was knitted again.
6. So save each finished step, and a crash repeats only the open one.
