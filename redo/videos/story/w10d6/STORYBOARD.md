# Serving behind an API: storyboard

**Claim:** Stream for people, and report each failure inside the stream, because the status code is already gone.

**The idea:** Mia asks the chat of her bill app, and she waits two seconds for the full answer. So the server sends the words one after the other. But the model can stop in the middle, and the status code already said success. A radio report of a match shows the same: the station cannot take back what you heard, so it comes back and tells you what broke.

| Real thing | In the story |
|---|---|
| An answer in pieces, the stream | The radio report |
| One complete JSON object | The report in the newspaper |
| The connection to the model | The line to the stadium |
| The error event | The reporter who comes back |

## Where the comparison stops

1. A listener notices when the radio is quiet. A program does not notice it, so each stream must end with done or with error. Step 13 says it.
2. The times are from one test Mac. The part about Quarkus is from its documentation, and it was not run.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Two seconds of nothing | Flat | 20 s |
| 2 | Piece by piece | Flat | 16 s |
| 3 | The radio and the newspaper | 3D | 16 s |
| 4 | A stream for Mia | Flat | 20 s |
| 5 | One object for a service | Flat | 16 s |
| 6 | Check the question first | Flat | 23 s |
| 7 | One response, many events | Flat | 23 s |
| 8 | Mia closes the page | Flat | 23 s |
| 9 | Stop the model | Flat | 13 s |
| 10 | Which status code? | Flat | 17 s |
| 11 | The status is already gone | Flat | 31 s |
| 12 | The radio goes quiet | 3D | 19 s |
| 13 | Done, error, or nothing | Flat | 18 s |
| 14 | Two layers try again | Flat | 25 s |
| 15 | Five times three | Flat | 22 s |
| 16 | Not every error | Flat | 10 s |
| 17 | The same on Quarkus | Flat | 28 s |
| 18 | Four rules for one answer | Flat | 26 s |

Total: about 6:05.

### 1. Two seconds of nothing

**Picture:** Mia and the chat on her phone. The question goes to the server and to the model. A clock bar runs, and the chat stays empty.

1. Mia opens the help chat of her bill app, and she types a question.
2. When does AutoPay run?
3. Her question goes to your server, and your server asks a model.
4. The model needs about two seconds for the full answer.
5. Two seconds feel long to Mia, because her screen stays empty.

### 2. Piece by piece

**Picture:** The same chat. Words arrive one after the other. Then they stop in the middle of a sentence.

1. So your server can send the answer piece by piece.
2. But then a new problem comes.
3. What does Mia see when the model stops in the middle?
4. Keep that question in mind.
5. We come back to it.

### 3. The radio and the newspaper

**Picture:** Mia in her living room with a radio. The reporter tells each moment. The newspaper brings the whole report the next morning.

1. Mia knows both ways from a football match.
2. The radio tells her each moment when it happens.
3. The newspaper brings the whole report, but only the next morning.
4. An answer in pieces is the radio, and a full answer is the newspaper.

### 4. A stream for Mia

**Picture:** One bot with two doors. The first door sends a stream to Mia, and the first word comes at 57 ms.

1. The server has two endpoints for the same bot, because the bot has two kinds of readers.
2. Mia is the first kind.
3. She is a person, and she reads while the words arrive.
4. For her, the server sends a stream.
5. On our test Mac, the first word came after fifty-seven milliseconds.

### 5. One object for a service

**Picture:** The second door waits, and then it sends one JSON object. Two bars on one time line: 57 ms and 2.1 s.

1. A billing service is the second kind.
2. It cannot use half an answer, so it calls the other endpoint.
3. That endpoint waits for the model, and then it sends one complete JSON object.
4. This took two point one seconds.

### 6. Check the question first

**Picture:** A gate before the model: an empty question gets a 422. Each request gets an id. Then the first rule.

1. Both endpoints check the question first.
2. If the question is empty or too long, the server refuses it, and the model never runs.
3. Each request also gets an id of its own.
4. You need that id later, when something fails.
5. So this is the first rule.
6. Stream for people.
7. Send one complete object to services.

### 7. One response, many events

**Picture:** One long open response. Small messages come into it: start, 23 pieces, done.

1. Now follow the answer on its way to Mia.
2. The whole answer is one HTTP response that stays open.
3. Inside it, the server sends small messages, and each message is an event.
4. The first event says start, and it carries the request id.
5. Then twenty-three events carry the words, one small piece in each.
6. The last event says done.

### 8. Mia closes the page

**Picture:** The headers of the response. Then the page of Mia closes, and the model still writes.

1. This format has a name: server-sent events.
2. Fast API, the Python web framework of this lesson, supports it directly.
3. It also tells caches and proxies not to hold the words back.
4. But Mia can close the page before the end.
5. Then nobody reads the answer, and each new word still costs time or money.
6. So the server must stop the model.

### 9. Stop the model

**Picture:** Two bars: the full answer, and the answer that stopped when the reader left.

1. We measured this.
2. A full answer took almost twenty seconds.
3. When the reader left after twenty events, the model stopped after half a second.
4. If the reader leaves, stop the model.

### 10. Which status code?

**Picture:** The line to the model breaks after eight pieces. Three codes to choose from.

1. Now the question from the start.
2. The connection to the model breaks after eight pieces.
3. Mia reads the first half of a sentence, and then nothing more comes.
4. Pause, and make a guess.
5. Which status code does her browser get?

### 11. The status is already gone

**Picture:** The order of the stream: the status first, then the words, then the break. The error event with its id, and the same id in the server log.

1. It gets two hundred, the code for success.
2. The status goes out first, before the first word.
3. After that, the server cannot change it.
4. Your access log says two hundred too, so the failure hides there.
5. So the server must report the failure inside the stream.
6. It sends one more event, with the name error.
7. That event has a short message for Mia, and the request id.
8. The server log has the same id, so you can find the failed request.

### 12. The radio goes quiet

**Picture:** The living room again. The radio is quiet. Then the reporter comes back and tells why.

1. On the radio, the same thing happened to Mia.
2. In the middle of the match, the sound stopped.
3. A station cannot take back the words that Mia heard.
4. So the reporter came back, and told her that the line to the stadium broke.
5. That message is the error event.

### 13. Done, error, or nothing

**Picture:** Three streams with three ends: done, error, nothing. Only the first one is good.

1. Now the browser has a simple test.
2. A good answer ends with done.
3. A failed answer ends with error.
4. If neither comes, the connection broke, and that is also a failure.
5. A two hundred on a stream says only that the stream started.

### 14. Two layers try again

**Picture:** Three boxes inside each other: the workflow tool, the client library, the busy model. Each layer has its own number of tries.

1. Next, the model is busy, and it refuses the call.
2. A second try can help.
3. But which part of your system makes it?
4. The client library of the model tries again by itself, three times in all.
5. Around it, many teams run a workflow tool such as Temporal, and that tool also tries again.
6. In our test, the outer loop started the call five times.

### 15. Five times three

**Picture:** A grid of fifteen calls. Then the library makes one try only, and five calls stay.

1. Five times three is fifteen.
2. One question from Mia became fifteen calls to a model that was already busy.
3. So choose one layer.
4. Turn off the retries in the library, and leave them to the outer tool.
5. Then only five calls are left.
6. Also give the outer tool a limit, because Temporal has none by default.

### 16. Not every error

**Picture:** Two errors and two answers: busy, so try again. Too large, so do not.

1. And do not retry every error.
2. A busy model is worth a second try.
3. A request that is too large fails each time.

### 17. The same on Quarkus

**Picture:** A stream of items from a Quarkus endpoint. The error handler at the side stays silent. The last item carries the error.

1. Perhaps your team does not use Fast API, but Quarkus.
2. This part comes from the documentation, because we did not run it.
3. The design stays the same.
4. The endpoint returns a stream of items.
5. When the model fails, your usual error handler does not run.
6. A part of the answer is already on its way.
7. So the stream itself must catch the failure.
8. It sends Mia one last item with the error.

### 18. Four rules for one answer

**Picture:** Mia and the four rules as a list. Then the lab.

1. Mia asked one question, and your server needs four rules to answer it well.
2. Stream for people, and send one complete object to services.
3. Stop the model when the reader leaves.
4. Report a failure inside the stream, because the status is already gone.
5. And let only one layer retry.
6. Now go to the lab on the page.
7. Cut a stream on purpose, and read what the client gets.
