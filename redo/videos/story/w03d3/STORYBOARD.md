# Streaming: storyboard

**Claim:** A stream shows the first words early, but only the end mark proves that the answer is complete.

**The idea:** Daniel, a developer, gets an issue: the chat shows nothing for six seconds. A shopping list on the phone shows the difference between a full message and a call, and the words 'that is all' show the end mark. Then Daniel turns on the stream in FastAPI, finds a buffer in the nginx proxy, and adds a check for the end mark.

| Real thing | In the story |
|---|---|
| The model that writes | The person who reads the list |
| A token | One thing on the list |
| A blocking call | A voice message with the full list |
| A stream | The phone call |
| The time to first token | The wait for the first thing |
| The end mark | The words: that is all |

## Where the comparison stops

1. On the phone, the person can continue at the place where the line dropped. A new model call starts from the first word. Step 14 says it.
2. The answer, the events and the broken streams are real runs of qwen3.5:4b on our computer. The breaks were made on purpose.
3. The times of the proxy are from our own test of nginx 1.28 with a test server that sends 300 words, one word each 20 milliseconds.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Six seconds of nothing |  | 41 s |
| 2 | Six empty seconds |  | 27 s |
| 3 | The model was busy |  | 30 s |
| 4 | The list on the phone |  | 26 s |
| 5 | That is all |  | 19 s |
| 6 | The same question as a stream |  | 32 s |
| 7 | One event is two lines |  | 36 s |
| 8 | From the start to the end mark |  | 28 s |
| 9 | Daniel changes the server |  | 28 s |
| 10 | First test: the terminal |  | 29 s |
| 11 | The browser still waits |  | 33 s |
| 12 | One line in the proxy |  | 34 s |
| 13 | The line drops |  | 32 s |
| 14 | Two hundred, and then a break |  | 34 s |
| 15 | Ask for the end mark |  | 33 s |
| 16 | When do you need a stream? |  | 38 s |
| 17 | Dos and don’ts |  | 45 s |
| 18 | The whole picture, and your turn |  | 31 s |

Total: about 9:34.

### 1. Six seconds of nothing

**Picture:** A phone with an empty chat counts six seconds, and the customer goes away. The words were ready and waited behind a gate in the server. Then the gate goes up, and the words jump into the phone one by one. The line breaks, and the last piece is missing.

1. A customer asks your chat a question, and then nothing happens.
2. One second, two, three, four, five, six: the screen stays empty.
3. The customer thinks that your app is broken, and goes away.
4. But the AI model wrote the first words at once, and your server kept them until the end.
5. The cure is called streaming: the app shows each piece of the answer as soon as it is ready.
6. But the connection can break in the middle, and then half an answer looks like a full one.
7. In this video, you turn a stream on, find what holds it back, and check for a complete answer.

### 2. Six empty seconds

**Picture:** Daniel, a GitHub issue, the chat of a paint shop with an empty screen, then the full answer

1. Daniel is a developer, and he works on the chat of a shop that sells paint.
2. Today the same complaint comes as an issue on GitHub.
3. So he asks the question of the customer: how do I paint the baby's room?
4. The full answer comes at one time, after six seconds.
5. The log of the server shows no error, so what did the app do in these six seconds?

### 3. The model was busy

**Picture:** The model writes pieces, the app holds them, a time line of six seconds

1. The app waited, because the model was busy.
2. A model writes its answer in small pieces, and such a piece is called a token.
3. On our computer, it wrote about fifty tokens in one second.
4. This answer has about three hundred tokens, so it needs about six seconds.
5. The first words were ready at once, but the app waited for the last one.
6. A call that waits for the full answer is called a blocking call.

### 4. The list on the phone

**Picture:** The supermarket and the kitchen at home; a voice message, then a phone call

1. You know this wait from the supermarket: your shopping list hangs on the fridge at home.
2. Somebody at home can read the full list into a voice message, and you wait until it comes.
3. Or you call, and you take each thing when you hear it: flour, then sugar.
4. Both ways need the same time for the full list, but with the call, you start at once.

### 5. That is all

**Picture:** The line drops, four things in the cart, the missing words

1. But a phone line can drop, and now you have four things in your cart.
2. Is this the full list?
3. At the end of a list, a person says: that is all.
4. You did not hear these words, so you know that something is missing.

### 6. The same question as a stream

**Picture:** Two time lines: blocking call and stream, first words and last word

1. The phone call has a name in software too: a stream.
2. With a stream, the model sends each piece when it is ready.
3. In our test, the first words came after less than half a second, and not after six.
4. This wait is called the time to first token, and it is the wait that the customer feels.
5. Both ways needed about six seconds to the last word.
6. The number of tokens is the same, so the price is the same too.

### 7. One event is two lines

**Picture:** The open line, one event with its two rows

1. What does the server send on such a line?
2. In a blocking call, it sends one large message, and then it closes the line.
3. In a stream, the line stays open, and the server sends many small messages.
4. Each one is called an event, and a real one has only two lines of text.
5. The first line says the type: a piece of the answer comes.
6. The second line holds the data, and in this event, it is one word: Clear.
7. This format is called server-sent events, and many companies use it.

### 8. From the start to the end mark

**Picture:** The real events top to bottom

1. Look at the real events for the question about the baby's room.
2. The first event says that a message starts.
3. Then come about three hundred events with the text, piece by piece.
4. Near the end, one event says why the model stopped.
5. End turn means that the model finished its answer, and max tokens means that a limit cut it.
6. The last event is the end mark: message stop.

### 9. Daniel changes the server

**Picture:** Editor: the endpoint in FastAPI before and after

1. Daniel knows the format now, so he opens the server of the shop: a Python program with FastAPI.
2. Now it asks the model, waits for the full text, and returns it.
3. Daniel changes three things in this code.
4. He asks the model for a stream.
5. He passes each piece on at once: the Python word for this is yield.
6. And he names the format of the answer: an event stream.

### 10. First test: the terminal

**Picture:** Terminal with curl -N, the events come one after another

1. Daniel tests the server in his terminal, with curl, a program that sends web requests.
2. Curl has a buffer: a store that collects small pieces, and passes them on later.
3. He switches this buffer off with one option, and he sends the request directly to the server.
4. Now the words come one after another, and the first one is there at once.
5. So the server is right, and Daniel opens the chat in the browser.

### 11. The browser still waits

**Picture:** The way from the model to the browser; the Network tab; two lumps

1. But in the browser, the first words come only after three seconds.
2. And they come in two large blocks, with about a hundred fifty words in each one.
3. Daniel draws the way of a word: model, server, proxy, browser.
4. The proxy is a program in front of the server, and here it is nginx.
5. His first test went directly to the server, so it did not see the proxy.
6. So he sends the same request through the proxy, and now the terminal shows the two blocks too.

### 12. One line in the proxy

**Picture:** The buffer fills to four kilobytes; the config line; the numbers before and after

1. The proxy has a buffer too, and in its standard settings, this buffer is on.
2. It collects events until it has about four thousand characters: about a hundred fifty events.
3. For a normal web page, this is useful, but for a stream, it brings the wait back.
4. Daniel adds one line to the settings for the chat, and it switches this buffer off.
5. Now the first word is on the screen after a tenth of a second.
6. So each program on the way must pass each piece on at once.

### 13. The line drops

**Picture:** The chat with nine steps, the tenth step missing

1. The issue looks solved, but Daniel does one more test: what if the line drops?
2. With a small test program, he closes the line after step nine of the answer.
3. Step nine is the final cleanup, so the answer looks complete.
4. But the full answer has a tenth step, and it is important.
5. It says: open the windows for one or two days before the baby moves in.
6. The customer does not know this, and nothing on the screen says it.

### 14. Two hundred, and then a break

**Picture:** The status before the first word; two tests side by side

1. Can the status of the answer show the break?
2. Each answer from a server starts with a status, and two hundred means: all is well.
3. In a stream, this status comes before the first word, and the server cannot take it back.
4. In our first test, the server sent an error after step nine, and the status was still two hundred.
5. In our second test, the line closed, and no error came.
6. The program ended as if the answer was complete, but the last two events never came.

### 15. Ask for the end mark

**Picture:** Editor: the loop and the check at the end; three results

1. So the code must look for the words that say: that is all.
2. The code shows each piece of text, and it remembers two events: the reason and the end mark.
3. Did the end mark come, and is the reason end turn? Then it saves the answer.
4. If not, it marks the text on the screen: this answer is not complete.
5. With this check, our program found both broken streams.
6. Then the customer can ask again, and a new call starts from the first word.

### 16. When do you need a stream?

**Picture:** Three questions with a choice

1. Not each call needs a stream, so ask who reads the answer.
2. Does a person wait in front of the screen?
3. Then use a stream, as in a chat or in your coding assistant.
4. Does a program read the answer, for example as JSON?
5. Then wait for the end, because half of a JSON file has no use.
6. Some models write their thoughts first, and only then the answer: is this such a model?
7. Then a stream is not enough: the first word can come after a minute.
8. So also show that the model works.

### 17. Dos and don’ts

**Picture:** Two columns

1. Some rules make a stream safe.
2. Test each part of the way alone: first the server, then the proxy, then the browser.
3. Check the end mark before you save an answer.
4. Write two times to your log: the first word and the last word.
5. Stop the call when the customer closes the page, or you pay for words that nobody reads.
6. Do not trust the status, because it comes before the text.
7. Do not start again without a mark, because the new answer can have other words.
8. Do not use half of a JSON text: wait for the last piece.
9. And do not promise a shorter answer time, because only the first word comes earlier.

### 18. The whole picture, and your turn

**Picture:** Map: model, server, proxy, browser, end mark; three things to do

1. The model writes in pieces, and a stream sends each piece at once.
2. No program on the way may hold the pieces back.
3. And only the end mark proves that the answer is complete.
4. Now it is your turn: open a chat app in your browser, and open its Network tab.
5. Send a long question, and look at the events of the answer.
6. Then switch the network off in the middle: does the app say that something is missing?
