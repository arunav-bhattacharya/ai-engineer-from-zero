# Errors, HTTP and async: storyboard

**Claim:** Catch each error by its name, give each call a time limit, repeat only what can get better, and let slow calls wait together.

**The idea:** A support screen asks a partner about three payments, one answer is an error, and the screen stays empty. Victor, a Kotlin developer, repairs it: he catches errors by name, closes what he opens, sets a limit, tries again, and lets three calls wait together. The comparison comes one time: his breakfast.

| Real thing | In the story |
|---|---|
| The kettle, the toaster and the pan | Three calls |
| Start all three, then wait | gather |
| A new slice for the burnt one | A retry |
| The end of the wait | A timeout |

## Where the comparison stops

1. The breakfast is in step 3, and step 4 gives each part its place. All other steps show software.
2. Each thing at breakfast takes four minutes, so the numbers are easy. Real calls take different times.
3. The partner is a small fake service on your own Mac (pya/fake_api.py).

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The screen stays empty |  | 40 s |
| 2 | Read the error from the bottom |  | 32 s |
| 3 | Breakfast for one |  | 29 s |
| 4 | What each part means |  | 21 s |
| 5 | Catch the error that you expect |  | 35 s |
| 6 | Give the problem a name |  | 27 s |
| 7 | Close what you open |  | 27 s |
| 8 | A bad answer is not an error |  | 32 s |
| 9 | An answer that comes too late |  | 32 s |
| 10 | Try again, and wait longer |  | 30 s |
| 11 | Some errors never get better |  | 31 s |
| 12 | Three calls wait together |  | 31 s |
| 13 | The word that you must not forget |  | 28 s |
| 14 | The full job |  | 28 s |
| 15 | Do you need async? |  | 29 s |
| 16 | Dos and don’ts |  | 39 s |
| 17 | The whole picture, and your turn |  | 35 s |

Total: about 8:46.

### 1. The screen stays empty

**Picture:** A customer with a phone. At the right, the support screen as a solid board with three places. The first answer lands, the second one comes as a red block with 503. The board falls flat, and the first answer slides off. At the name of the topic, three blocks come at the same time, the red one goes back and comes again in green, and all three places are full.

1. A customer calls your support team and asks about three payments.
2. The support screen asks a partner about the first payment, and the answer comes after a second.
3. Then it asks about the second one, but the partner is busy, and it answers with an error.
4. Nobody planned for this error, so the script stops, and the screen stays empty.
5. Even the first answer is lost, and the customer hears: please call again later.
6. This lesson is about errors, web calls and async code in Python.
7. You catch each error by its name, set a time limit, try again, and let three calls wait together.

### 2. Read the error from the bottom

**Picture:** Victor at the left. The real error report in a terminal, with three parts from the bottom up.

1. Victor is the developer of this screen, and he opens the log.
2. He writes Kotlin in his daily work, and this script is in Python.
3. Python prints a long report, the traceback, and he reads it from the bottom.
4. The last line has the name of the error: here, the partner answered with the number five oh three.
5. Above it is the line of code where it happened.
6. So the script got one bad answer, and it had no plan for it.

### 3. Breakfast for one

**Picture:** The kitchen of Victor with a kettle, a toaster and a pan. At the right, three bars: one after the other twelve minutes, all at once four minutes.

1. Victor knows a better plan from his breakfast: water, toast and eggs, four minutes for each.
2. One after the other, he waits twelve minutes, and the water is cold.
3. So he starts all three, and then he waits for them together: four minutes.
4. If a slice of bread burns, he does not stop the breakfast, he puts in a new slice.
5. And if the kettle is still cold after ten minutes, he stops the wait.

### 4. What each part means

**Picture:** A table with four rows: in the kitchen, in the code.

1. The kettle, the toaster and the pan are three calls to the partner.
2. Start all of them and then wait: this is the function gather.
3. The new slice is a retry: the script tries one more time.
4. And the end of the wait is a timeout: after this time, the call stops.

### 5. Catch the error that you expect

**Picture:** The code with try, except, else and finally. At the right, what each part does. Under it, the real output.

1. First the errors, with a small file: each row has an amount, but one amount is only letters.
2. Python cannot make a number from letters, so it raises a value error, and the script stops.
3. Kotlin has try and catch, and in Python the second word is except.
4. Victor writes the name of the one error that he expects, and he skips this row.
5. The part else runs only when nothing went wrong, so the sum goes there.
6. The part finally runs each time, and the script now prints a total.

### 6. Give the problem a name

**Picture:** Two solid blocks: ValueError, InvalidAmount. The second one carries the first one inside. The real last lines of the report.

1. A value error can come from many places, and the name says nothing about payments.
2. So Victor makes his own error, a small class with the name invalid amount.
3. With the word raise, he throws it, as with throw in Kotlin.
4. And with the word from, the new error keeps the first one as its cause.
5. The report then shows both, so the next developer sees what happened and why.

### 7. Close what you open

**Picture:** A solid block of work between open and close. An error jumps over the close. With the word with, the close always comes.

1. A web call opens a connection, and at the end, somebody must close it.
2. But an error in the middle jumps over the last line, and the connection stays open.
3. After many such errors, no connection is free.
4. Kotlin has the function use for this, and Python has the word with.
5. The block under it does the work, and then Python closes the connection, also after an error.

### 8. A bad answer is not an error

**Picture:** Three solid blocks for three answers: 200, 404, 503. A small check turns the bad ones into errors. The real output.

1. Now the call itself, with a library that works like a web client in Kotlin.
2. The partner sends a number with each answer: two hundred is good, and four oh four is not found.
3. But Python does not raise an error for a four oh four: it is only an answer.
4. If you forget this, your screen shows an error text as if it were a payment.
5. So Victor calls one more method, raise for status, and now he can catch a bad number.

### 9. An answer that comes too late

**Picture:** A solid bar for the time. The answer comes after the limit, and the call stops at the limit.

1. An answer can also come too late.
2. Without a word from you, this library waits five seconds at each step, and then it gives up.
3. For a customer on the phone, that is a long time.
4. So Victor writes his own limit into the code: two seconds.
5. When the time is over, he gets a timeout error, and the screen can say: no answer yet.
6. A limit that you can read in the code is better than a limit that nobody knows.

### 10. Try again, and wait longer

**Picture:** Three solid blocks for three tries: 503, 503, 200, with a wider gap each time. The real output.

1. Five oh three means: this service is busy now, so a second try can help.
2. Victor writes a loop with at most four tries.
3. Between two tries it waits, and each wait is double the one before.
4. So a busy partner gets time to recover.
5. In our test, the first two tries fail, and the third one gets the answer.
6. Without a last try, the loop can run for hours, so it always needs a limit.

### 11. Some errors never get better

**Picture:** A row of solid answers before a gate: timeout, 429 and 503 go through to a retry, 404 and 422 stop. A second row for a payment with a key.

1. But do not repeat each error.
2. A wrong request stays wrong: four oh four is the same answer again tomorrow.
3. Repeat only a timeout, a lost connection, too many requests, and an error of the server.
4. And be careful when a call changes something, such as a payment.
5. If the answer gets lost and you try again, the partner can pay two times.
6. So send one unique key with each try of this payment, and the partner sees the repeat.

### 12. Three calls wait together

**Picture:** Two groups of solid bars: one by one, together. The real output: 3.2 seconds, 1.0 second.

1. Now the time: three calls, one after the other, took more than three seconds in our test.
2. But the computer does almost nothing in this time, it only waits.
3. With async, one thread starts all three calls, and then it waits for all of them.
4. In Kotlin, this is a suspend function, and in Python, you write async def.
5. The function gather starts them together, and the answers come in the same order.
6. The same three calls took one second.

### 13. The word that you must not forget

**Picture:** Two solid blocks: with await, without await. Three calls behind a blocked thread. The real warning.

1. Async code in Python has two traps.
2. What happens if Victor calls an async function, and he forgets the word await? Make a guess.
3. The call never goes out, and Python only prints a warning.
4. So read the warnings, because the script goes on as if all were well.
5. The second trap is a normal sleep in async code.
6. It stops the one thread, so all the other calls stop too.

### 14. The full job

**Picture:** The new code of the screen in short, and the real output: the simple screen is empty, the new one has three rows.

1. Now Victor puts all of it into the support screen.
2. Each call has its limit, its loop with four tries, and its own except.
3. A payment that the partner does not know is no error here: the row says unknown.
4. And gather runs the three calls together.
5. In our test, the simple screen stays empty after the busy answer.
6. The new screen shows all three rows, in about half a second.

### 15. Do you need async?

**Picture:** Three rows as a decision: one call, many calls that wait, a long calculation.

1. Async is not always better, so ask three questions.
2. Does your script make one call at a time?
3. Then write normal code, because it is easier to read.
4. Do many slow calls wait at the same time, such as calls to a model?
5. Then use async and gather.
6. Is your code slow because it calculates, and not because it waits?
7. Then async does not help, and you need more processes.

### 16. Dos and don’ts

**Picture:** Two cards with a list each.

1. Do these four things.
2. Catch the smallest error that fits, and write its name.
3. Set a time limit for each call, so that each developer can see it.
4. Give each loop a last try, and a longer wait each time.
5. Open files and connections with the word with.
6. And do not do these three things.
7. Do not write an except for all errors, because it also hides your own mistakes.
8. Do not repeat a request that is wrong, because it stays wrong.
9. Do not use a normal sleep in async code, because it stops all the calls.

### 17. The whole picture, and your turn

**Picture:** The full path as solid blocks: start together, time limit, try again, named error, one row for each payment. Under it, one task for the viewer.

1. So the customer from the start gets three answers, and nobody must call again.
2. The three calls start together, and each one has its time limit.
3. A busy partner gets a second try, and a wrong request gets none.
4. And one bad answer costs one row, and not the full screen.
5. Now open a script of your own that calls a service.
6. Find the place where a call has no limit, or no plan for a bad answer.
7. Add it, turn the service off, and look what your user sees.
