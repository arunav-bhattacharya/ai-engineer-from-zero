# Streaming: storyboard

**Claim:** A stream shows the first words early, but only the end mark proves that the answer is complete.

**The idea:** Daniel asks his chat app how to paint the baby's room and looks at an empty screen for six seconds. He knows such a wait from the supermarket: a voice message with the full shopping list comes only at the end, and on the phone he takes each thing when he hears it. But a phone line can drop. His wife did not say that is all, so he knows that something is missing. A stream has the same end mark, and the app must check it before it saves the answer.

| Real thing | In the story |
|---|---|
| The model that writes | His wife, who reads the list |
| A token | One thing on the list |
| A blocking call | A voice message with the full list |
| A stream | The phone call |
| The time to first token | The wait for the first thing |
| The end mark | The words: that is all |

## Where the comparison stops

1. On the phone, she continues at the place where the line dropped. A new model call starts from the first word. Step 14 says it.
2. The events, the status and the buffer have no place in the supermarket. They stay flat.
3. The answer, the times and the broken streams are real runs of qwen3.5:4b on our computer. The breaks were made on purpose. The times of the buffer and of the thinking model come from the lesson.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | An empty screen | Software | 22 s |
| 2 | The model was busy | Software | 27 s |
| 3 | The list on the fridge | Supermarket | 31 s |
| 4 | Each part has its place | Both | 25 s |
| 5 | The same question as a stream | Software | 26 s |
| 6 | Who reads the answer? | Software | 26 s |
| 7 | One open line | Software | 33 s |
| 8 | From the start to the end mark | Software | 27 s |
| 9 | Something holds the words | Software | 32 s |
| 10 | The line drops | Supermarket | 27 s |
| 11 | Nine steps look complete | Software | 25 s |
| 12 | Two hundred, and then a break | Software | 32 s |
| 13 | Ask for the end mark | Software | 30 s |
| 14 | Start again or continue | Both | 33 s |
| 15 | Try it | Software | 24 s |

Total: about 7:00.

### 1. An empty screen

**Picture:** Daniel and the chat window of his app. His question. The screen stays empty while a clock counts six seconds. Then the full answer with ten steps.

1. Daniel and his wife soon have their first child, and he wants to paint the baby's room.
2. He asks his chat app for the steps, from the empty room to the first night of the baby.
3. The screen stays empty.
4. After six seconds, the full answer comes at one time.
5. What did the app do in these six seconds?

### 2. The model was busy

**Picture:** The model writes tokens one after the other into a tray in front of the app. The app holds them until the last one.

1. The app was not frozen, because the model was busy.
2. A model writes its answer in small pieces, and such a piece is called a token.
3. On our computer, it wrote about fifty tokens in one second.
4. This answer has about three hundred tokens, so it needs about six seconds.
5. The first words were ready at once, but the app waited for the last one.
6. Software has a name for this: a blocking call.

### 3. The list on the fridge

**Picture:** The supermarket at the left with Daniel and an empty cart. At the right the kitchen with his wife and the list on the fridge. First the voice message, then the call.

1. Daniel waits for each long answer of his app, and he knows such a wait from the supermarket.
2. He stands between the shelves, but the shopping list hangs on the fridge at home.
3. His wife can read the full list into a voice message, and he waits until she sends it.
4. But he calls her, and she reads the list to him on the phone.
5. She says flour, and he takes the flour.
6. She says sugar, and he takes the sugar while she reads the next thing.

### 4. Each part has its place

**Picture:** Rows: at the left the picture from the shopping trip, at the right the part of the software.

1. In the chat app, each part has the same job.
2. His wife, who reads the list, is the model that writes the answer.
3. One thing on the list is one token.
4. The voice message with the full list is the blocking call.
5. The phone call is a stream: each piece comes when it is ready.
6. And the wait for the first thing is the time to first token.

### 5. The same question as a stream

**Picture:** The chat window fills step by step. At the right two time lines on one scale: the blocking call and the stream.

1. Now the app asks the same question as a stream.
2. In our test, the first words came after less than half a second.
3. Daniel reads the first step while the model writes the next one.
4. Both calls needed about six seconds to the last word.
5. The answer has the same number of tokens, so the price is also the same.
6. A stream makes only the wait for the first word shorter.

### 6. Who reads the answer?

**Picture:** Three rows: a person, a program, a model that thinks first. Each row says what to do.

1. When does a stream help?
2. It helps when a person waits and reads.
3. If a program reads the answer, wait for the end, because half of a data file has no use.
4. Some models think before they answer, and then the screen is empty again.
5. In our test, the first word of such an answer came after twenty-six to sixty-one seconds.
6. So the app must show Daniel that the model works.

### 7. One open line

**Picture:** The app at the left, the server with the model at the right. One closed message, then one open line with many small events. One event close up.

1. What does the app get from the server while the model writes?
2. In a blocking call, it gets one large message at the end.
3. In a stream, the line stays open, as in a phone call.
4. The server sends many small messages on this line, and each one is called an event.
5. The first row of an event says its type, and the second row holds its data.
6. In this event, the data is one small piece of text: Clear.
7. Many companies use this format, and its name is server-sent events.

### 8. From the start to the end mark

**Picture:** The real events of the answer, from the first to the last, with the count of the text pieces.

1. These are the real events for the question of Daniel.
2. The first one says that a message starts.
3. Then come about three hundred events with the text, piece by piece.
4. Near the end, one event says why the model stopped.
5. End turn means that the model finished its answer.
6. Another reason is max tokens, and then a limit cut the answer.
7. The last event is the end mark: message stop.

### 9. Something holds the words

**Picture:** The way of the words: model, server, app, screen. In the middle a box collects the words. Below two bars with the measured times.

1. Sometimes the app uses a stream, and the screen is still empty.
2. The words of the model go through some programs before Daniel sees them.
3. One of these programs can collect the words and send them on later.
4. Such a store is called a buffer.
5. In our test with a buffer, the first word was on the screen after three and a half seconds.
6. Without the buffer, it was there in less than one second.
7. So each program on the way must send each piece on at once.

### 10. The line drops

**Picture:** The supermarket with Daniel and four things in his cart. The list of the things that he heard. The line to the kitchen breaks.

1. Daniel is in the supermarket, and his wife reads the shopping list to him on the phone.
2. He has four things in his cart, and then the line drops.
3. Are these four things the full list?
4. At the end of a list, his wife always says: that is all.
5. Daniel did not hear these words, so he knows that something is missing.
6. So he calls her again before he goes to the cash desk.

### 11. Nine steps look complete

**Picture:** The chat window with nine steps. No error on the screen. At the right the tenth step, which never came.

1. The same thing can happen in the chat app.
2. For a test, we stopped the stream of this answer after step nine.
3. Step nine is the final cleanup, so the answer looks complete.
4. But the full answer has a tenth step.
5. It says: open the windows for one or two days before the baby moves in.
6. Daniel does not know this, and nothing on the screen tells him.

### 12. Two hundred, and then a break

**Picture:** A time line of the stream: the status 200 at the start, then the words, then the break. Below two tests with their real results.

1. Each answer from a server starts with a status, and two hundred means: all is well.
2. In a stream, the server sends this status before the first word, and it cannot take it back.
3. In our first test, the server sent an error after step nine.
4. The program stopped with this error, but the status was still two hundred.
5. In our second test, the line closed after step nine, and no error came.
6. The program ended as if the answer was complete.
7. Only the reason for the stop was empty.

### 13. Ask for the end mark

**Picture:** Real code: collect the pieces, look for the end mark, save or mark as not complete. At the right the three real results.

1. A stream can stop in the middle, so the app needs a check at the end.
2. This code collects each piece of text and shows it to Daniel.
3. It also remembers the reason for the stop and the end mark.
4. Did the end mark come, and is the reason end turn?
5. Then the code saves the answer.
6. If not, it marks the text on the screen: this answer is not complete.
7. With this check, our program found both broken streams.

### 14. Start again or continue

**Picture:** At the left Daniel and his wife: she continues at the fifth thing. At the right the two ways of the app.

1. What can the app do after the break?
2. The wife of Daniel holds the list, so she continues with the fifth thing.
3. The model does not hold the old answer, and a new call starts from the first word.
4. If Daniel saw no words, the app sends the question again.
5. If he saw some words, the app removes them and then starts again.
6. Or it sends the saved words to the model and asks for the rest.
7. The new words can be different, so the check runs again at the end.

### 15. Try it

**Picture:** The answer with nine steps, the end mark, and three things to do.

1. A stream shows the first words early, but only the end mark proves that the answer is complete.
2. Now test an app of your own.
3. Ask for a long answer, and switch the network off in the middle.
4. Then look at the screen: does the app say that the answer is not complete?
5. If it says nothing, add the check for the end mark.
