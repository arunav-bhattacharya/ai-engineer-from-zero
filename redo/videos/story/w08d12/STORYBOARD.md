# Harness engineering: storyboard

**Claim:** The model picks the next step, and the code around it, the harness, decides how a run ends. So give each tool call its own limit, and turn silence into a clear FAILED.

**The idea:** Kate is a developer on call. The chat of a customer stays empty, because a payment service never answers. The office of her lawyer comes one time, near the start: the secretary ends a silent call and writes a red note. After that, the story is only the work of Kate: a limit in the code, a test with a false silent service, a check for empty answers, a saved state, faults on purpose, then when to use it, and the dos and don’ts.

| Real thing | In the story |
|---|---|
| The model | The lawyer, who says what to ask next |
| The harness | The secretary |
| A tool, such as the payment service | The bank on the telephone |
| The time limit for one tool call | The five minutes on the display of the telephone |
| The clock of the run | The clock on the wall |
| The FAILED result | The red note |

## Where the comparison stops

1. The office is in steps 3 to 5, and step 6 gives each part its place in the app. All other steps show software.
2. A lawyer writes no amount that nobody gave, but a model can. Step 13 shows it.
3. The bills and payments are example data of the course. The runs are real runs of qwen3.5:4b on our computer, from the lesson, and the test of step 10 ran there too.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The answer that never comes |  | 42 s |
| 2 | An empty chat |  | 34 s |
| 3 | A clock that does not help |  | 28 s |
| 4 | The office of the lawyer | Office | 24 s |
| 5 | Only music | Office | 19 s |
| 6 | The red note | Office | 21 s |
| 7 | The same in the app |  | 25 s |
| 8 | The harness |  | 38 s |
| 9 | A limit for each call |  | 29 s |
| 10 | The same question again |  | 36 s |
| 11 | A test with a silent service |  | 34 s |
| 12 | An okay with no data |  | 29 s |
| 13 | Save before each call |  | 36 s |
| 14 | Break it on purpose |  | 33 s |
| 15 | When do you need a harness? |  | 35 s |
| 16 | Dos and don’ts |  | 49 s |
| 17 | The whole picture, and your turn |  | 36 s |

Total: about 9:06.

### 1. The answer that never comes

**Picture:** A customer on a station platform, his phone with a chat that stays empty, and behind the scene the AI model and the payment service. The question goes into the service, nothing comes back, and the minutes go from 0 to 60. Then the code stands around the model, and a clear answer comes.

1. A customer asks your app: did my payment go through?
2. An AI model writes the answer, and for this fact, your app must ask the payment service.
3. One minute goes by, then ten, and the payment service does not answer.
4. The chat stays empty. The customer does not know if the bill is paid, and your team sees no error.
5. The model cannot end this wait, because it does not run this call. Your code does.
6. All the code around the model has a name, the harness, and it decides when to stop.
7. In this video, you set a time limit, you test it, and you turn silence into a clear answer.

### 2. An empty chat

**Picture:** Kate, the chat of the customer with no answer, and the trace in her terminal: one call to the model, then nothing.

1. Kate is a developer, and today she is on call: when the app breaks, she repairs it.
2. Her team builds a bill app with an assistant, a chat that answers questions about payments.
3. A customer asks: did both payments go through, and how much do I still owe?
4. Kate runs the same question on her laptop and reads the trace, the list of all calls in one run.
5. It shows one call to the model, and then nothing.
6. The app called the payment service, and the service never answered.

### 3. A clock that does not help

**Picture:** The loop in the code of the app at the top. Below: a time line of the run with a mark at 60 seconds that nobody reads, and a mark at 120 seconds where we stopped it.

1. The app has a clock, and each run must end after sixty seconds.
2. Kate reads the code. It is a loop: call the model, run a tool, and start again.
3. The code reads its clock only before it calls the model.
4. But this run waits for the payment service, so it never comes back to that line.
5. In our test, we stopped such a run by hand after one hundred twenty seconds.

### 4. The office of the lawyer

**Picture:** A law office. The lawyer sits at the desk with Kate. The secretary sits at the front desk with a telephone. At the right the flat of Kate and the part that she still owes the bank.

1. Kate knows the same problem from the office of her lawyer.
2. She sells her flat, but she still owes the bank a part of its price.
3. The lawyer needs the exact amount for the contract.
4. So the lawyer says: ask the bank how much Kate still owes.
5. The secretary makes this call, because the lawyer talks with Kate.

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

**Picture:** Two columns, the office at the left and the app at the right: lawyer and model, secretary and code, bank and tool, five minutes and the time limit, red note and FAILED.

1. An AI app can work like this office.
2. The lawyer is the model, because it says what to ask next.
3. The secretary is the code around the model.
4. The bank is a tool, such as the payment service.
5. The five minutes are the time limit for one tool call.
6. The red note is a result that starts with the word failed.

### 8. The harness

**Picture:** The harness as a box of code, with the model inside and the tools at the right. Its four jobs appear one after the other.

1. The code around the model has a name: the harness.
2. The model only picks the next step, such as: ask the payment service.
3. The harness does this step: it starts the tool and gives the result back to the model.
4. The harness also saves the state, so a stopped run can go on.
5. It writes the trace, one line for each call.
6. And it decides when a run ends.
7. The model and its harness together are an agent.
8. Claude Code in your terminal has a harness too, and it sets a time limit for each command.

### 9. A limit for each call

**Picture:** The editor of Kate with the real lines of the harness. Under it a time line: the main code waits five seconds and goes on, the tool stays silent.

1. Kate now adds the part that ends the wait.
2. The harness starts the tool in its own thread, a second line of work in the same program.
3. The main code waits for the result, but only for five seconds.
4. If no result comes, the harness writes one itself.
5. It says: failed, no answer in five seconds, do not call it again.
6. The payment service is still silent, but the app goes on.

### 10. The same question again

**Picture:** The real trace of the run: call 1, two tool lines with 5.0 s and error, call 2, stop. Then the real answer of the model.

1. Kate runs the question of the customer again, now with this limit.
2. The model asks for both payments, and each call stops after five seconds.
3. The model reads the two errors, and it does not call the service again.
4. It writes that this data is not available now.
5. The customer hoped for more, but this answer is true.
6. This run ends like each normal run, and only the trace shows the two errors.
7. So Kate also counts the tool errors on the dashboard, the page where her team watches the app.

### 11. A test with a silent service

**Picture:** The test file in the editor. The terminal: red without the limit, green with it. Then the pull request.

1. The limit works, but a later change can break it, so Kate writes a test.
2. She cannot wait until the real service is silent again, so she builds a false one.
3. The false service takes the call, and then it sleeps for sixty seconds.
4. The test checks two things: the run ends in less than five seconds, and the result says failed.
5. Without the limit, the test fails.
6. With the limit, the test passes.
7. Kate opens a pull request, and a teammate reads her change on GitHub.

### 12. An okay with no data

**Picture:** The result of a tool: status ok and no amount. Two bars from a study: 45.3 and 0.0 of 100. Then the check in the harness.

1. The next weak point is an empty answer, because it is not easy to see.
2. A tool can say that its status is okay, but the amount is not there.
3. In a large study, models invented an answer in about forty-five percent of such cases.
4. After a clear error, they invented no answer.
5. So Kate adds a check: the harness looks for data in each result.
6. If it finds none, it writes failed.

### 13. Save before each call

**Picture:** Start 1 with a save before each call, a stop at call 2, and start 2 that goes on at call 2. Below: two payments with one number.

1. The next weak point is the app itself: it can stop in the middle of a run.
2. The harness saves the state, all messages so far, before each call to the model.
3. In our test, we stopped the program at call two, five times.
4. Each new start went on at call two, so nobody paid for call one again.
5. But the call that was open at the stop runs again, and a payment must not run two times.
6. So each payment gets its own number, and the service pays each number only one time.

### 14. Break it on purpose

**Picture:** A table that fills row by row: four faults, five runs each. Then two answers with an invented amount.

1. Does each part of the harness work? To find out, Kate breaks one thing on purpose.
2. She takes four faults: a silent service, an error, an empty answer and a crash.
3. We ran each fault five times, with a small model on our computer.
4. The harness reacted in each run where the fault came up.
5. But two of the twenty answers had an amount that no tool gave.
6. So the code must also compare each amount in the answer with the results of the tools.

### 15. When do you need a harness?

**Picture:** Three questions from top to bottom, and the best choice for each one at the right.

1. Not each app needs all these parts, so ask three questions.
2. Does your code call the model only one time, with no tools?
3. Then a time limit for this call is enough.
4. Does a framework, a ready package of code, run the loop for you?
5. Then use its harness, but read its limits. One stops after ten model calls, and another has none.
6. Does your own code run the loop, and does the model use tools?
7. Then build each part: limits, clear errors, a saved state and a trace.

### 16. Dos and don’ts

**Picture:** Two columns: four things to do, four things not to do, each with its reason.

1. Follow a few rules when you build a harness.
2. Give each tool call its own time limit, because one silent tool stops the whole run.
3. Turn silence, errors and empty results into a clear failed, so the model does not guess.
4. Save the state before each call to the model, so no finished call runs again.
5. Break each part on purpose, and run each fault five times, because one good run proves nothing.
6. Do not trust the clock of the run, because a silent tool blocks it.
7. Do not trust the word okay, because the data can still be missing.
8. Do not show an amount that no tool gave.
9. And do not let a payment run without its own number, because a new start can pay it again.

### 17. The whole picture, and your turn

**Picture:** The question of the customer goes through the harness to the model and to the payment service. The limit, FAILED, the saved state and the trace stand at their places.

1. Look at the whole picture one more time.
2. The customer asks, and the harness saves the state and calls the model.
3. The model asks for the payment service, and the harness waits five seconds for it.
4. No answer comes, so the harness writes failed, and the trace keeps this line.
5. The model tells the customer the truth, and the chat is not empty.
6. Now open your own app, and find one tool call that has no time limit.
7. Make this tool silent on purpose, and look at what your app does.
