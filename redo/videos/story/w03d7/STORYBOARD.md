# Build: CLI chat app: storyboard

**Claim:** Save a reply in the history only when it is complete.

**The idea:** A chat app sends its history to the model in each turn. If the network drops, the app has half a reply, and in the history it looks like a full answer. The front desk of a hospital has the same problem: a man phones an interpreter for Sam, and the line drops in the middle of a sentence. He writes nothing into his notes, and he asks again.

| Real thing | In the story |
|---|---|
| The chat loop | The man at the front desk |
| The history | His notes |
| The model | The interpreter on the phone |
| The file providers.py | The telephone |
| The half reply | The half sentence |

## Where the comparison stops

1. An interpreter needs only the main points. The chat loop sends every message again. The video does not say more about this.
2. The cost line, the limit of twenty messages and the trace file have no partner at the desk. They are flat.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Half a reply on the screen | Flat | 16 s |
| 2 | What is in the history now? | Flat | 17 s |
| 3 | The turn that goes wrong | Flat | 18 s |
| 4 | A reply, its tokens, its cost | Flat | 18 s |
| 5 | Two files, two jobs | Flat | 20 s |
| 6 | Change the model, keep the loop | Flat | 24 s |
| 7 | A front desk with a telephone | 3D | 24 s |
| 8 | The desk is the app | 3D and flat | 20 s |
| 9 | One turn: the first three steps | Flat | 21 s |
| 10 | One turn: the last three steps | Flat | 23 s |
| 11 | Old messages go out in pairs | Flat | 29 s |
| 12 | What did the model forget? | Flat | 25 s |
| 13 | The half reply is not saved | Flat | 20 s |
| 14 | Half a sentence at the desk | 3D | 23 s |
| 15 | Before the first text, or after it | Flat | 21 s |
| 16 | A stop on purpose | Flat | 18 s |
| 17 | One line for each turn | Flat | 21 s |
| 18 | Private words, and your own code | Flat | 24 s |
| 19 | Save only complete replies | Flat | 30 s |

Total: about 6:53.

### 1. Half a reply on the screen

**Picture:** Sam and the chat window. The reply grows piece by piece, then the line to the model breaks.

1. You show your new chat app to your team, and Sam types a question.
2. The reply appears word by word, while the model writes it.
3. Then the network drops.
4. Half a reply is on the screen, and nothing more comes.

### 2. What is in the history now?

**Picture:** The chat window, the history as a list, and the model that gets the list. The half reply waits with a question mark.

1. Your app keeps a history of the chat, and it sends that history to the model in each turn.
2. So what is in the history now?
3. Does the app save the half reply, or does it drop it?
4. Keep that question in mind.

### 3. The turn that goes wrong

**Picture:** Ten lines of a loop, then the turn that breaks. The terminal of the finished app.

1. A loop that calls a model looks complete after ten lines.
2. The hard part is the turn that goes wrong.
3. In this lesson, you build one small app that is ready for that turn.
4. It runs in the terminal, on a local model, and it needs no key.

### 4. A reply, its tokens, its cost

**Picture:** The terminal with a reply and the cost line. Each number gets its name.

1. The app shows each reply while it arrives.
2. After each reply, it prints the tokens and an estimate of the cost.
3. Tokens are the small pieces of text that a model reads and writes.
4. A chat app is complete only when it can survive a bad turn.

### 5. Two files, two jobs

**Picture:** The two files side by side, with the model behind the first one. The pieces cross from one to the other.

1. Cut the app into two files, and give each file one job.
2. The first file talks to the model.
3. It hands over the reply in small pieces of text.
4. The second file is the chat loop.
5. It reads the question, keeps the history, prints the pieces, and counts the cost.

### 6. Change the model, keep the loop

**Picture:** The model behind the first file changes. A broken stream becomes one special error.

1. The loop does not ask which model answers.
2. If you change from the local model to a paid one, you change only the first file.
3. The first file has one more duty.
4. When a stream fails after its start, it reports a special error.
5. So the loop can tell a broken stream from other errors.
6. Keep the details of the provider in one file.

### 7. A front desk with a telephone

**Picture:** The hospital desk with Sam, the notes and the telephone. The interpreter comes in, and then another one.

1. A front desk in a hospital has the same two jobs.
2. Sam is on holiday, he is ill, and he does not speak the language of the doctor.
3. So the man at the desk phones an interpreter, a person who translates.
4. Each call reaches another interpreter, who knows nothing about Sam.
5. So the man first reads his notes aloud, and then he asks the new question.

### 8. The desk is the app

**Picture:** The desk above, the app below. Each real part comes under its object at its word.

1. The man at the desk is the chat loop.
2. His notes are the history of the chat.
3. The interpreter is the model, which forgets each call.
4. The telephone is the first file, because it only carries the words.
5. If the hospital changes to another interpreter, the desk and the notes stay the same.

### 9. One turn: the first three steps

**Picture:** The six steps at the left fill one by one. The history at the right gets the question, the reply streams.

1. Now Sam types a question again.
2. Each turn has the same six steps.
3. First, the app reads the line.
4. If the line is a command, such as reset, no model runs.
5. Second, the app adds the question to the history.
6. Third, it streams the reply, prints each piece, and collects the full text.

### 10. One turn: the last three steps

**Picture:** The same picture goes on: the reply enters the history, the cut, the cost line. A failed turn leaves after step three.

1. Fourth, it adds the full reply to the history.
2. Fifth, it cuts the history to the last twenty messages.
3. Sixth, it adds up the tokens and the cost, and it prints the cost line.
4. A turn that fails leaves this path after step three.
5. So the failed reply never reaches the history.
6. A loop with no surprises is easy to debug.

### 11. Old messages go out in pairs

**Picture:** A table of the turns: each turn adds a pair, and the oldest pair goes out.

1. Step five drops old messages.
2. The app always drops two together: the oldest question and its answer.
3. If only the question goes, the history starts with an answer to nothing.
4. And a provider expects a question first.
5. In our test, we set the limit to four messages.
6. In the first turn, the user said that a bill was due on the twentieth.
7. Then came more questions, and in turn five the user asked for the due date.

### 12. What did the model forget?

**Picture:** The question about the due date, the list without turn one, and the wrong reply.

1. Pause, and make a guess.
2. What did the model answer?
3. It answered: the fifth of every month.
4. The date was no longer in the request, and the model did not say that it did not know.
5. A real app keeps a short summary of the old turns, or it always sends the important facts.
6. A limit on the history keeps the cost low, but it also forgets.

### 13. The half reply is not saved

**Picture:** The half reply and the question leave the history. Then the danger: the next turn with the half reply inside.

1. Now the question from the start.
2. Sam has half a reply on the screen.
3. The app does not save it.
4. It drops the question also, and it tells Sam to ask again.
5. Why not keep the half reply?
6. On the next turn, the model reads it as a full answer.

### 14. Half a sentence at the desk

**Picture:** The desk and the interpreter, the line breaks. The half sentence, its end, and the note that stays empty.

1. At the hospital, the line also drops in the middle of a sentence.
2. The man heard: do not eat.
3. He did not hear the end: before the blood test.
4. If he writes the half sentence down, the next interpreter reads it as the full advice.
5. Then Sam eats nothing for days.
6. So the man writes nothing, and he asks again.

### 15. Before the first text, or after it

**Picture:** Two time lines: the break before the first text gives a retry, the break after some text gives none.

1. The moment of the failure decides what the app does.
2. If the stream breaks before the first text, the app tries one more time.
3. Sam saw nothing, so a retry is safe.
4. If some text is already on the screen, a retry prints a second, different answer under the first.
5. So the app does not retry.

### 16. A stop on purpose

**Picture:** Sam presses Ctrl and C. The text stays with its mark, and the model reads the mark.

1. One case is different.
2. If Sam stops the reply on purpose, the app keeps the text, with a mark that says it was stopped.
3. The model then knows that the reply was cut.
4. Do not save half a reply as if it is a full one.

### 17. One line for each turn

**Picture:** The chat at the left, the trace file at the right. One record opens into its fields.

1. The chat is over, and Sam tells you that one answer was strange.
2. How do you find it?
3. Write each turn to a trace file.
4. Each line of the file is one record.
5. It holds the question, the reply, the tokens and the cost.
6. In our test, two turns wrote two lines.

### 18. Private words, and your own code

**Picture:** The trace file outside of git. The lines of the loop that add a message.

1. A trace file contains the words of your users.
2. So keep it out of git, the tool that stores your code.
3. Then do one more thing in your own code.
4. Find each place that adds a message to a chat history.
5. Check what the history contains after a failed call.
6. After a bad turn, read its line in the trace file first.

### 19. Save only complete replies

**Picture:** The whole app one more time, and one thing to do now.

1. Sam saw half a reply, and the history does not contain it.
2. The app saves a reply only when it is complete.
3. Keep the provider in one file, and the loop in another.
4. Drop old messages in pairs, and remember that the model then forgets them.
5. Retry a broken stream only when no text is on the screen.
6. Now go to the task on the page.
7. Build the app, stop a long reply in the middle, and ask the model what you asked.
