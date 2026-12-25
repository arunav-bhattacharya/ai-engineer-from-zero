# Harness engineering: storyboard

**Claim:** The model picks the next step, and the code around it, the harness, decides how a run ends.

**The idea:** The assistant of Kate's bill app calls a payment service that never answers. The clock of the run does not help, because the code reads it only between two steps. In the office of her lawyer, the secretary ends a call after five minutes on hold, and she gives the lawyer a red note. She is the harness: she limits each call, writes down each failure, and keeps the file and the call book.

| Real thing | In the story |
|---|---|
| The model | The lawyer, who says what to ask next |
| The harness | The secretary |
| A tool, such as the payment service | The bank on the telephone |
| The time limit for one tool call | The five minutes on the display of the telephone |
| The clock of the run | The clock on the wall |
| The FAILED result | The red note |
| The saved state | The file of Kate |
| The trace | The call book |

## Where the comparison stops

1. A lawyer writes no amount that nobody gave, but a model can. Step 14 says it.
2. The pending fault and the silent setup of the fault test are only in the lesson.
3. The bills and payments are example data of the course. The runs are real runs of qwen3.5:4b on our computer, from the lesson.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | An empty chat | Software | 19 s |
| 2 | A clock that does not help | Flat | 22 s |
| 3 | The office of the lawyer | Office | 22 s |
| 4 | Before the call | Office | 17 s |
| 5 | Only music | Office | 17 s |
| 6 | The red note | Office | 20 s |
| 7 | The same in the app | Both | 28 s |
| 8 | The word harness | Both | 27 s |
| 9 | A limit for each call | Code | 22 s |
| 10 | The same question again | Software | 23 s |
| 11 | An empty letter | Both | 29 s |
| 12 | The file | Both | 24 s |
| 13 | The same step again | Flat | 20 s |
| 14 | Break it on purpose | Both | 31 s |
| 15 | Read the default limits | Flat | 20 s |
| 16 | Try it | Both | 20 s |

Total: about 6:01.

### 1. An empty chat

**Picture:** Kate with her phone. The chat with her question and no answer. At the right the app calls the payment service, and no arrow comes back.

1. Kate pays two bills with an app, and she asks its assistant about them.
2. Did both payments go through, and how much does she still owe?
3. The app calls the payment service.
4. The service takes the call, but it never answers.
5. So Kate looks at an empty chat.

### 2. A clock that does not help

**Picture:** A time line of the run: the first call to the model, then the payment service that waits and waits. A mark at 60 seconds that nobody reads, and a mark at 120 seconds where we stopped it.

1. Does the app have no clock?
2. It has one, and each run must end after sixty seconds.
3. But the code reads this clock only before it calls the model.
4. Now the code waits for the payment service, so it never reaches the clock.
5. In our test, we stopped this run by hand after one hundred twenty seconds.

### 3. The office of the lawyer

**Picture:** A law office. The lawyer sits at the desk with Kate. The secretary sits at the front desk with a telephone. At the right the flat of Kate and the part that she still owes the bank.

1. Kate knows the same problem from the office of her lawyer.
2. She sells her flat, but she still owes the bank a part of its price.
3. The lawyer needs the exact amount for the contract.
4. So the lawyer says: ask the bank how much Kate still owes.
5. The secretary makes this call, because the lawyer talks with Kate.

### 4. Before the call

**Picture:** The secretary writes in the file of Kate: the contract is read, next: ask the bank. Then she picks up the telephone, and she starts a line in the call book.

1. But the secretary does more than make a call.
2. First she writes in the file of Kate what is done, and what comes next.
3. Then she calls the bank.
4. And each call gets one line in the call book, because Kate pays for the time.

### 5. Only music

**Picture:** The telephone, large, with its display. The bank says one moment, then music. The clock on the wall is far away. The display counts to five minutes, and the secretary ends the call.

1. The bank says: one moment, please. Then only music plays.
2. A clock hangs on the wall, but nobody looks at it during a call.
3. The telephone helps more, because its display shows the minutes of this call.
4. After five minutes, the secretary ends the call.

### 6. The red note

**Picture:** The secretary writes a red note. The note goes to the desk of the lawyer. The lawyer tells Kate that the amount is not known today.

1. Now the lawyer must know what happened.
2. So the secretary writes a red note: no answer from the bank, do not guess.
3. She puts it on the desk of the lawyer.
4. The lawyer tells Kate that nobody knows the amount today.
5. Kate hoped for a number, but this answer is true.

### 7. The same in the app

**Picture:** Two columns, the office at the left and the app at the right: lawyer and model, secretary and the code around the model, bank and tool, five minutes and the time limit, red note and FAILED, file and saved state, call book and trace.

1. An AI app can work like this office.
2. The lawyer is the model, because it says what to ask next.
3. The secretary is the code around the model.
4. The bank is a tool, such as the payment service.
5. The five minutes are the time limit for one tool call.
6. The red note is a result that starts with the word failed.
7. The file is the saved state, and the call book is the trace.

### 8. The word harness

**Picture:** A horse with its straps in front of a cart, and a driver who holds the straps. Next to it: a model with the code around it.

1. The code around the model has a name: the harness.
2. On a farm, a harness is the set of straps on a horse.
3. The horse has the power, but the straps connect it to the cart.
4. And with the straps, the driver can stop the horse.
5. In the same way, the harness connects the model to its tools, and it can stop the run.
6. So an agent is a model plus its harness.

### 9. A limit for each call

**Picture:** Three real lines of the harness: start the tool in a thread, and wait at most some seconds. Under them the result that the harness writes: FAILED, no answer in 5 seconds.

1. This is the part of the harness that ends the wait.
2. It starts the tool next to the main code, in its own thread.
3. The main code waits for the result, but only for five seconds.
4. If no result comes, the harness writes one itself.
5. It says: failed, no answer in five seconds, do not call it again.

### 10. The same question again

**Picture:** The real trace of the run: call 1, two tool lines with 5.0 s and error, call 2, stop. Then the real answer of the model.

1. We ask the question of Kate again, now with this limit.
2. The model asks for both payments, and each call stops after five seconds.
3. The model reads the two errors, and it does not call the service again.
4. It writes that this data is not available now.
5. The last line looks like a normal end, and only the trace shows the two errors.

### 11. An empty letter

**Picture:** A letter of the bank with OK and an empty amount. Next to it the result of a tool with status ok and no amount. Then two bars: invented answers 45.3 percent and 0.0 percent.

1. A silent bank is easy to see, but an empty letter is not.
2. The bank writes that all is okay, but the letter shows no amount.
3. A tool can do the same: its status is okay, but the amount is not there.
4. In a large study, models invented an answer in about forty-five percent of such cases.
5. After a clear error, they invented no answer.
6. So the harness looks for data in each result, and it writes failed if it finds none.

### 12. The file

**Picture:** The desk of the secretary is empty, and a colleague opens the file of Kate. Under it the run of the app: call 1, a save, a stop at call 2, and a new start at call 2.

1. The next day the secretary is ill, and a colleague takes over.
2. The colleague opens the file of Kate, and goes on at the last line.
3. The harness also saves the state, before each call to the model.
4. In our test, we stopped the program at call two, five times.
5. Each new start went on at call two, so nobody paid for call one again.

### 13. The same step again

**Picture:** A save, then a step with a payment, then a stop in the middle. The new start runs the step again. Two payments with the same number, and the service pays one of them.

1. But a stop in the middle of a step has a price.
2. The last save came before this step, so the full step runs again.
3. A question that runs two times does no harm, but a payment does.
4. So each payment gets its own number.
5. The service pays each number only one time.

### 14. Break it on purpose

**Picture:** A colleague plays a silent bank for a new secretary. Then a table with four faults and five runs each. Two answers with an invented amount.

1. How do we know that the harness works?
2. A new secretary trains with a colleague, who plays a silent bank.
3. We also break one part on purpose, and we look if the harness reacts.
4. We ran each fault five times, with a small model on our computer.
5. The harness reacted each time that the fault came up.
6. A lawyer writes no amount that nobody gave, but the model did it in two of twenty answers.
7. So your code must also check each amount in the answer.

### 15. Read the default limits

**Picture:** Three frameworks with their default limits: 10 turns, no limit, about 10,000 steps.

1. A framework gives you a ready loop, but its limits can surprise you.
2. The OpenAI Agents SDK stops after ten turns.
3. The Claude Agent SDK has no limit until you set one.
4. And LangGraph allows about ten thousand steps in its new versions.
5. So set your own limits in each framework.

### 16. Try it

**Picture:** A list with four things to do. At the right the secretary at her desk with the file, the call book and the red note.

1. Give each tool call its own time limit.
2. Turn silence, errors and empty results into a clear failed.
3. Save the state before each call to the model.
4. Then break each part on purpose, and run each fault five times.
5. The model picks the next step, but the harness decides how the run ends.
