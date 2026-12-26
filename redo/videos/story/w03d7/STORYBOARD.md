# Build: CLI chat app: storyboard

**Claim:** Save an answer in the history only when it is complete.

**The idea:** A customer gets half an answer, the app saves it, and the next answer is wrong. Sam builds the small chat app that does this right. A man at the front desk of a hospital phones an interpreter: this shows one time, in steps 3 and 4, why nobody writes half a sentence down. After that, the story is only the work of Sam: two files, six steps, the four ways to fail, a fake server, the tests and the trace file.

| Real thing | In the story |
|---|---|
| The history | The notes of the man at the desk |
| The model | The interpreter, another one in each call |
| The chat loop | The man at the desk |
| The half answer | The half sentence |

## Where the comparison stops

1. An interpreter needs only the main points. The app sends every message again. Step 4 says that the history goes again.
2. The opening shows an example. Its effect is measured: qwen3.5:4b, 20 tries for each history. After the half answer, 12 answers said that there is no extra fee; after the full one, 1.
3. The pieces, the error lines, the wrong date and the tests are from real runs of the labs. The strange answer in the trace file is an example.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The half answer |  | 44 s |
| 2 | Ten lines, and one bad turn |  | 36 s |
| 3 | The interpreter on the telephone |  | 34 s |
| 4 | The desk is the chat loop |  | 35 s |
| 5 | Two files, two jobs |  | 31 s |
| 6 | An answer in pieces |  | 35 s |
| 7 | Six steps in each turn |  | 34 s |
| 8 | Before the first word, or after it |  | 34 s |
| 9 | Four ways to end badly |  | 37 s |
| 10 | Break it on purpose |  | 33 s |
| 11 | Old messages go out in pairs |  | 43 s |
| 12 | Find the strange answer later |  | 33 s |
| 13 | When is this loop enough? |  | 38 s |
| 14 | Dos and don’ts |  | 50 s |
| 15 | The whole picture, and your turn |  | 34 s |

Total: about 9:09.

### 1. The half answer

**Picture:** A customer in a greenhouse, the phone with the question, and behind the scene the answer as two strips. The network drops, and the lower strip falls down in red: but it costs 39 dollars. The upper strip goes into the history as if it is complete. The customer asks for the extra cost, the model reads only the half answer, and the next answer on the phone is wrong. At the title, both strips stand in the history.

1. A customer asks the chat of your app: can I pay my bill after the due date?
2. An AI model writes the answer word by word: yes, you can pay later.
3. Then the network drops, and the last words get lost: but it costs a fee of thirty-nine dollars.
4. The app saves the half answer, and now it looks like a full one.
5. Then the customer asks: does it cost extra?
6. So the next answer is wrong too: no, it costs nothing extra.
7. In this video, you build a chat app that stays correct when an answer breaks.
8. You cut it into two files, you save only complete answers, and you write each turn down.

### 2. Ten lines, and one bad turn

**Picture:** The editor with the first version, the terminal of the demo with half an answer and an error, and the history with one question that has no answer.

1. Sam is a developer, and he starts this chat as a small program in the terminal.
2. His first version has ten lines: read a question, call the model, print the answer.
3. He shows it to his team, and it works, until the network drops in the middle of an answer.
4. The program stops with an error. What is in the history now?
5. The history is the list of all messages. The app sends this list to the model in each turn.
6. So one wrong message in the list goes to the model again and again.

### 3. The interpreter on the telephone

**Picture:** A front desk of a hospital with Sam and the man at the desk; the interpreter on the telephone; the notes.

1. Think of a hospital. Sam is ill on holiday, and he does not speak the language of the doctor.
2. So the man at the front desk phones an interpreter, a person who translates.
3. Each call reaches another interpreter. So the man reads his notes aloud first.
4. The line drops, and he hears only: do not eat. The end is missing: before the blood test.
5. If he writes the half sentence down, the next interpreter reads it as the full advice.
6. So he writes nothing, and he asks again.

### 4. The desk is the chat loop

**Picture:** Four rows: the notes and the history, the interpreter and the model, the man at the desk and the loop, the half sentence and the half answer.

1. In the chat app, the notes are the history, and the interpreter is the model.
2. The model forgets each call, so the app sends the history again.
3. The man at the desk is the chat loop: the code that runs each turn.
4. And the rule is the same: write down only a complete answer.
5. Does it matter? We gave a small model the half answer, and then we asked for the extra cost.
6. In twelve of twenty tries, it said: no extra fee. With the full answer, this came only one time.

### 5. Two files, two jobs

**Picture:** The folder w03/chat with two files. Under each file its job.

1. His ten lines had no place for a turn that fails. So Sam starts again, with two files.
2. The first file is called providers. It talks to the model, and gives the answer in small pieces.
3. The second file is the chat loop. It reads the question, prints the pieces, and keeps the history.
4. The loop does not know which model answers.
5. Today it is a local model. If Sam takes a paid model later, he changes only the first file.

### 6. An answer in pieces

**Picture:** The generator in the editor, the first five pieces of a real answer as blocks, and the two ways it can end.

1. How does an answer arrive in pieces? Look at a real one from a small model.
2. The first five pieces are: you, can, pay, a, credit.
3. The function gives each piece to the loop at once. In Python, such a function is a generator.
4. At the end, it reports the number of tokens, the units that models count.
5. If the answer breaks, the function raises an error with its own name: stream broke.
6. So the loop can see the difference between a broken answer and a wrong password for the model.

### 7. Six steps in each turn

**Picture:** Six rows in two columns, one for each step. A failed turn leaves after step three.

1. Each turn has the same six steps.
2. One: read the line. A command such as reset needs no model.
3. Two: add the question to the history.
4. Three: print each piece as it arrives, and collect the full text.
5. Four: add the full answer to the history.
6. Five: cut the history, so it does not grow without end.
7. Six: print the tokens and the cost of this turn.
8. A turn that fails leaves after step three. So half an answer never gets into the history.

### 8. Before the first word, or after it

**Picture:** A line of time with one answer: before the first piece a new try is safe, after it a second answer comes below the first.

1. What does the app do with a broken answer? That depends on the moment.
2. Suppose that the answer breaks before the first word. The user saw nothing.
3. So the app tries again, but only one time.
4. Now suppose that half of the answer is on the screen.
5. A second try writes a new answer, and it often has other words.
6. Then the user reads two different answers, one below the other.
7. So the app does not try again. It drops the turn and says: ask again.

### 9. Four ways to end badly

**Picture:** A table with four rows: what goes wrong, what the user sees, what is in the history.

1. Sam writes down each way in which a turn can fail, and what the history has after it.
2. No server answers, so the call never starts. The app shows the error and removes the question.
3. The answer breaks before the first word. The app tries again, and often this helps.
4. The answer breaks in the middle. The app removes the question and the half answer.
5. One case is different. The user stops an answer on purpose, and it stays, with a mark.
6. The mark says: stopped by user. So the model knows that the text is not complete.

### 10. Break it on purpose

**Picture:** The terminal with the fake server and the app: a real run with a cut answer, the message, and a cost of zero.

1. Sam does not wait for the next bad network. He breaks the app on purpose.
2. A small fake server on his laptop sends two pieces of text, and then an error.
3. He starts the app, and asks a question.
4. The app prints the two pieces, and then: the reply was cut and is not saved.
5. The fake server counted only one request, so the app did not try again.
6. He also wrote six small tests, one for each rule of the loop. All six pass.

### 11. Old messages go out in pairs

**Picture:** The history with a limit of four messages: the oldest question goes out with its answer. The date of the first turn is gone, and the model names a wrong one.

1. One rule is still open: step five drops old messages. Why does the app always drop two?
2. Suppose that only the oldest question goes. Then the history starts with an answer to nothing.
3. Some providers do not accept such a list. So a question and its answer go out together.
4. But the model forgets what goes out. In our test, the limit was four messages.
5. In the first turn, the user said: my bill is due on the twentieth.
6. In turn five, he asked for the date again. The model answered: the fifth of every month.
7. It did not say that the date was gone. So a real app sends a summary of old turns too.

### 12. Find the strange answer later

**Picture:** The trace file with one JSON line for each turn, a search for one word, and the line with the strange answer.

1. The app is in use now. A week later, a colleague says: one answer was strange.
2. So Sam adds a trace file. For each turn, the app writes one line into it.
3. The line has the question, the answer, the tokens and the cost.
4. He searches the file for one word, and he finds the turn.
5. This file has the words of real users. So it stays out of git, the tool that stores the code.
6. And after some weeks, he deletes the old lines.

### 13. When is this loop enough?

**Picture:** Three questions, one under the other, each with its answer.

1. Does each app need all this? Before you write such a loop, ask three questions.
2. Is each question on its own, such as the summary of one file? Then you need no history at all.
3. Is it a tool for you or your team? Then this loop is enough, and the list stays in memory.
4. Do many users chat at the same time? Then each one needs a history of their own, in a database.
5. A framework can do a part of this work. But look at one thing in its docs.
6. What does it save when an answer breaks?

### 14. Dos and don’ts

**Picture:** Two columns: four rules to follow, three things to leave out, each with its reason.

1. Four things to do, and three things to leave out.
2. Do save an answer only when it is complete, or mark it. Half an answer looks like a full one.
3. Do keep all that belongs to the provider in one file. Then a new model changes nothing else.
4. Do drop a question together with its answer. The history then always starts with a question.
5. Do break your app on purpose. A demo is the wrong place for the first bad network.
6. Do not try again when words are on the screen. The user then reads two answers.
7. Do not leave a question without an answer in the history. The model answers it one turn later.
8. Do not trust the cost of a stopped answer. It shows zero, but a bill can still come.

### 15. The whole picture, and your turn

**Picture:** The two files with the model, the history and the trace file; the good way and the bad way of an answer; two things to do.

1. Now the whole picture. The first file talks to the model, and the second file runs the turn.
2. A complete answer goes into the history, and into the trace file.
3. Half an answer goes into none of them, and the user asks again.
4. So the customer hears about the fee, also after a bad network.
5. Now it is your turn. Find each place in your code that adds a message to a history.
6. Then stop the network in the middle of an answer, and look at the list.
