# Serving behind an API (FastAPI, Quarkus): storyboard

**Claim:** The status code goes out before the first word, so a stream must report its own failure: it ends with done or with error, and one layer makes the retries.

**The idea:** A customer gets half an answer, and the server log says success. A radio report of a match has the same problem: when the line breaks, a good reporter comes back and says so. Max, the developer, builds two endpoints, sends events, reports a failure inside the stream, breaks a stream on purpose, and gives the retries to one layer.

| Real thing | In the story |
|---|---|
| A stream | The radio report |
| One complete answer | The newspaper |
| The connection to the model | The line to the stadium |
| A stream with no end event | A quiet radio |
| The error event | The reporter who comes back |

## Where the comparison stops

1. You notice when a radio goes quiet. A program does not: it needs a done event or an error event.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Half an answer |  | 45 s |
| 2 | The log says success |  | 25 s |
| 3 | The radio and the newspaper |  | 23 s |
| 4 | The line to the stadium breaks |  | 24 s |
| 5 | Each part has its place |  | 27 s |
| 6 | Two endpoints, one bot |  | 27 s |
| 7 | Check the question first |  | 31 s |
| 8 | One answer, many events |  | 30 s |
| 9 | When the reader leaves |  | 26 s |
| 10 | The status is already gone |  | 32 s |
| 11 | The full job: tell it in the stream |  | 31 s |
| 12 | The full job: break it on purpose |  | 30 s |
| 13 | Done, error, or nothing |  | 28 s |
| 14 | Three times five |  | 42 s |
| 15 | The same rule on Quarkus |  | 28 s |
| 16 | Stream or full answer |  | 27 s |
| 17 | Dos and don'ts |  | 33 s |
| 18 | The whole picture, and your turn |  | 29 s |

Total: about 8:58.

### 1. Half an answer

**Picture:** Mia at the tram stop with the help chat of her bill app. The answer stops after four pieces, because the line to the model is cut. She guesses the rest, AutoPay runs earlier, and her account is empty: the payment fails, and a fee comes. The server says 200. At the end, the last piece reports the failure.

1. Mia is a customer. She opens the help chat of your bill app, and asks: when does AutoPay run?
2. The answer comes word by word: AutoPay runs automatically at the end of.
3. Then nothing more comes. The AI model lost its connection in the middle of the sentence.
4. Mia thinks: at the end of the month. But it runs earlier, her account is empty, and a fee comes.
5. And on your side, all looks good. The server says two hundred, the code for success.
6. This topic is serving: your bot stands behind an address, and apps get their answers from it.
7. In this video, you see how to send an answer in pieces, how to report a failure, and who retries.

### 2. The log says success

**Picture:** Max, the issue of the support team, and the access log with a line for each request: all of them say 200.

1. Max is a developer, and he built the server between the app and the model.
2. Support opens an issue: the help chat stops in the middle of a sentence.
3. Max looks into the access log, the list of all requests.
4. The line of Mia says two hundred, and so does each line around it.
5. Which request failed? Max cannot see it here.

### 3. The radio and the newspaper

**Picture:** The living room of Mia with a radio, a sheet with three short calls of the reporter, and a newspaper.

1. Think of a football match, and two ways to follow it.
2. The radio tells you each moment when it happens.
3. The newspaper brings the full report, but only the next morning.
4. At home, you want the radio, because you do not like to wait.
5. But a person who writes a book about the match wants the newspaper.

### 4. The line to the stadium breaks

**Picture:** The same room. The radio goes quiet, then the reporter comes back and says what happened.

1. In the middle of the match, the radio goes quiet.
2. Did the match stop? Is it a pause? You cannot know.
3. The station cannot take back the words that you heard.
4. So a good reporter comes back, and says: we lost the line to the stadium.
5. Now you know that something is missing, and you can look for it.

### 5. Each part has its place

**Picture:** Two columns: the match and the chat. Five rows come in one after the other.

1. The radio is a stream: the answer comes in pieces, while the model writes it.
2. The newspaper is one complete answer, sent when all of it is there.
3. The line to the stadium is the connection from your server to the model.
4. A quiet radio is a stream that stops with no message.
5. And the reporter who comes back is an error event, a message inside the stream.

### 6. Two endpoints, one bot

**Picture:** One bot as a block, two rails. On the upper rail small pieces go to Mia, on the lower rail one large block goes to a billing service.

1. The server of Max has two endpoints, two addresses for the same bot.
2. The first one sends a stream, because a person reads while the words come.
3. In our test, the first word was there after fifty-seven milliseconds.
4. The second one waits for the full answer, and then sends one JSON object.
5. That took two point one seconds. It is for programs, because they cannot use half an answer.

### 7. Check the question first

**Picture:** Three questions go to the server in the terminal: a good one, an empty one, a too long one. Two get the code 422, and the model does not run.

1. Before the model runs, the server looks at the question.
2. Max tests this in the terminal with curl, a small program that sends a request.
3. An empty question gets the code four hundred twenty-two: the input is not valid.
4. A question with more than two thousand characters gets the same code.
5. So a bad question costs nothing, because the model never runs.
6. Each good question gets an ID of its own, the request ID. You need it when something fails.

### 8. One answer, many events

**Picture:** A row of solid blocks: start, the pieces, done. Below it the same events in the terminal and in the browser.

1. How does a stream look on its way to the browser?
2. It is one HTTP response that stays open, with many small messages in it. Each one is an event.
3. The first event says start, and it has the request ID.
4. Then come the pieces of the answer. For this question, it was twenty-three events.
5. The last event says done.
6. The format is called server-sent events. In the browser, you see them in the Network tab.

### 9. When the reader leaves

**Picture:** A page that closes, and two bars: a full answer with 19.7 seconds, and a stop after 0.47 seconds.

1. Mia can close the page before the end.
2. Then nobody reads the answer, but the model still writes, and each word costs time or money.
3. So when the reader leaves, the server must close its connection to the model.
4. In our test, one long answer took almost twenty seconds.
5. Then a reader left after twenty events. The model stopped, and all of it took half a second.

### 10. The status is already gone

**Picture:** A rail from the server to the browser. The block with the status 200 goes first, then the pieces. The connection breaks, and a clay block with 500 comes too late and falls.

1. Back to the broken answer. Why did the server say two hundred?
2. Each HTTP response starts with a status code, and only then comes the content.
3. In a stream, the server sends the two hundred before the first word.
4. Then some pieces go out, and the connection to the model breaks.
5. Now the server wants to say five hundred, the code for a failure. But it is too late.
6. On a stream, two hundred says only one thing: the answer started.

### 11. The full job: tell it in the stream

**Picture:** The function in the editor: the loop with the pieces, the except branch with the error event, the done event.

1. So Max tells the failure inside the stream.
2. His code sends each piece as an event. Its name is token, the usual word for such a piece.
3. If the model fails, the code jumps into the except branch.
4. There it writes a line into the log, with the request ID.
5. Then it sends one more event, with the name error: the answer stopped early, please retry.
6. And only a good answer gets the event with the name done.

### 12. The full job: break it on purpose

**Picture:** Three windows: a small program that cuts the connection, the stream in the terminal, the log of the server. The same request ID is in two of them.

1. Max does not wait for the next failure. He makes one.
2. A small program stands between his server and the model. It cuts each answer after eight pieces.
3. He asks the question of Mia again.
4. The status is still two hundred, and then come start and eight pieces.
5. But now the last event says error, and it has the request ID.
6. The log has a line with the same ID, and with the reason: a connection error.

### 13. Done, error, or nothing

**Picture:** Three streams as rows: one ends with done, one with error, one with nothing. A tick for the first, a cross for the other two.

1. The page in the browser has a job too: it must look at the end of each stream.
2. If the stream ends with done, the answer is complete.
3. If it ends with error, the page says so, and shows a button to try again.
4. And if it stops with no end event, a connection broke on the way. That is a failure too.
5. So Mia never takes half a sentence for an answer.

### 14. Three times five

**Picture:** Fifteen blocks grow from one request: five starts of the workflow tool, three tries of the library in each. Then ten of them fall away.

1. Sometimes the model is only busy, and a second try helps. But who makes it?
2. The library that calls the model tries again by itself: three calls in all.
3. Many teams also run the call in a workflow tool, such as Temporal. It starts a failed call again.
4. With five starts there, and three calls in each, you get fifteen.
5. We counted this in a test: fifteen calls for one question, to a model that was already busy.
6. So let only one of the two retry. With zero retries in the library, five calls are left.
7. And do not repeat each error. A request that is too large fails each time.

### 15. The same rule on Quarkus

**Picture:** Two columns: FastAPI and Quarkus, with the same three parts. A note says that the Quarkus part comes from the docs.

1. Max works with FastAPI, a library for Python. Perhaps your team has Quarkus, in Java or Kotlin.
2. We did not run this part. It comes from the documentation.
3. The endpoint returns a stream of items. Its type is Multi.
4. Your usual error handler does not run there, because a part of the answer is already out.
5. So the stream itself must catch the failure, and send one last item with the error.

### 16. Stream or full answer

**Picture:** A table with four kinds of readers and what each of them needs.

1. When do you need a stream, and when not?
2. A person reads a long answer: send a stream.
3. A program needs a value from the answer: send one JSON object.
4. A filter looks for card numbers in the answer: it must read all of it, so wait for the end.
5. And if the answer is one word, such as yes or no, a stream only makes your code longer.

### 17. Dos and don'ts

**Picture:** Two columns with three rules each, each with its reason.

1. End each good stream with done, because the reader must know that it is complete.
2. Put the request ID into the stream and into the log, because it connects the two.
3. Break a stream on purpose in your tests, because it will break one day.
4. Do not trust the two hundred of a stream, because it goes out before the first word.
5. Do not let the model write for a closed page, because each word costs.
6. And do not retry in two layers, because the calls multiply.

### 18. The whole picture, and your turn

**Picture:** The way of one answer: check, start, pieces, end. Below it the task.

1. This is the way of one answer.
2. The server checks the question, sends the two hundred and the start event, and then the pieces.
3. At the end comes done or error, and nobody has to guess.
4. Now it is your turn: open the Network tab of a chat that you use, and send a question.
5. Look for the events. Then ask of your own bot: what does the user see if the model stops now?
