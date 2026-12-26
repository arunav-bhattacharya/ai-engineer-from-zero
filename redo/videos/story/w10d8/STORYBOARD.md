# A chat UI with sources and streaming: storyboard

**Claim:** A chat page must show how each answer ended and what the bot searched for, so that a person knows what to trust.

**The idea:** Zoe builds the chat page of a help bot. The bot said that a gift card is fine, but its help page says the opposite, and the page showed no source. At a pharmacy, a box has a label, a missing medicine is named, and each order has a number. The page needs the same: sources, a clear end for each answer, and a trace id that leads from a vote to the cause.

| Real thing | In the story |
|---|---|
| The chat page | The counter of the pharmacy |
| The source of an answer | The label on the box |
| The status line | The pharmacist says that she still looks |
| A refusal | The pharmacy does not have the medicine |
| The trace id | The order number |

## Where the comparison stops

1. A pharmacist checks a box before she gives it to Zoe. A chat shows words before anybody checks them. Step 4 says it.
2. The runs come from the lab with a small local model. The page in the drawings is a drawing.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The gift card that did not work |  | 42 s |
| 2 | The page is one Python file |  | 34 s |
| 3 | The counter of a pharmacy |  | 27 s |
| 4 | The same on the page |  | 29 s |
| 5 | Messages with names |  | 36 s |
| 6 | Each name gets its place |  | 33 s |
| 7 | And on weekends? |  | 34 s |
| 8 | Are the words still there? |  | 33 s |
| 9 | Four endings, four looks |  | 33 s |
| 10 | Save it before it starts |  | 45 s |
| 11 | A vote with a number |  | 33 s |
| 12 | The record shows the wrong step |  | 36 s |
| 13 | Which page for whom? |  | 30 s |
| 14 | Dos and don’ts |  | 33 s |
| 15 | The whole picture, and your turn |  | 32 s |

Total: about 8:30.

### 1. The gift card that did not work

**Picture:** A customer in his workshop asks the help chat for a crypto wallet. The bot says that a gift card is fine, and the pay page does not accept the gift card. Behind the scene: the help page says no, the model turns this around, and the chat page shows no source. At the title, the line of the help page stands below the answer as its source.

1. A customer asks the help chat of a bill app: how do I add a crypto wallet?
2. The bot says: this is not possible, but a gift card is fine.
3. So the customer buys a gift card, and the app does not take it.
4. The bot found the right help page, and this page says: you cannot pay with a gift card.
5. The AI model turned this around, and the chat page showed no source to check.
6. This page is the chat UI, the only part of your bot that people see.
7. You learn how to show the sources, how to stream an answer, and how to find a wrong one.

### 2. The page is one Python file

**Picture:** Zoe, her server that is ready, and her page with the empty chat in a browser.

1. Zoe is a developer, and she builds the chat page of this bill app.
2. The server is ready. It searches the help pages, it asks the model, and it sends the answer.
3. The page must do the rest: show the words, the sources, and how the answer ended.
4. Zoe writes it in one Python file, with a library: Streamlit.
5. Streamlit turns the script into a web page, with a message box and chat bubbles.
6. Each time the customer sends a message, Streamlit starts this script again from the top.

### 3. The counter of a pharmacy

**Picture:** The pharmacy with the pharmacist and Zoe at the counter, a box with a label, a bag with a number.

1. Zoe knows good service from the counter of a pharmacy.
2. The pharmacist gives her a box, and the label says what it is and where it comes from.
3. While the pharmacist still looks for the next box, she says so.
4. If the pharmacy does not have a medicine, she says that too.
5. And the bag has an order number. If something is wrong, this number leads back to the order.

### 4. The same on the page

**Picture:** A table with two columns: at the pharmacy, on the chat page.

1. Now the same on the page. The counter is the page, and the label is the source of an answer.
2. The pharmacist still looks: on the page, this is the status line.
3. The medicine is not there: on the page, this is a refusal, and it is not an error.
4. The order number is the trace id, the number of one request.
5. One thing is different: a chat shows its words before anybody checks them.

### 5. Messages with names

**Picture:** Solid blocks slide from the server to a glass tray, the page: start, status, sources, words, done.

1. A customer asks: when does AutoPay run?
2. The server does not wait for the full answer. It streams: it sends many small messages.
3. Each message has a name, so the page knows what to do with it.
4. First comes start, with the trace id. Then come the status and the sources.
5. Then the words arrive as tokens, small pieces of text.
6. The last message is done. It says how the answer ended, and which sources it used.
7. In our test, the first word came after about a tenth of a second.

### 6. Each name gets its place

**Picture:** The code of the page in the editor, and the chat page beside it.

1. In the code, the page looks at the name of each message.
2. A status goes into a small line above the answer: we search the help docs.
3. The sources wait until the answer is complete. A token goes into the chat bubble at once.
4. At the end, done says that the answer used source number two.
5. So the page shows only this source, with the same number as in the text.
6. One click opens it, and the customer reads the exact text of the help page.

### 7. And on weekends?

**Picture:** The chat with the short question, the thread as a tray with the last messages, and the full question that comes out.

1. The customer goes on, and types only: and on weekends?
2. Alone, these words do not name AutoPay. A search with them finds the wrong help page.
3. So the page sends a thread id with each question. It is the name of this chat.
4. The server keeps the last six messages of the chat, and a small model call writes a full question.
5. In three runs, this question was about AutoPay each time, and the search found the right page.
6. So this step helps. But it can also change a question.

### 8. Are the words still there?

**Picture:** The words of the customer as solid blocks, and the new question. The blocks football and world find no place, and the code takes the first question.

1. In one test, we asked about football after two questions about AutoPay, in the same chat.
2. So the model wrote a question about AutoPay again, in three runs of three.
3. The cure is a small check in the server code.
4. Each word of the customer with four letters or more must still be in the new question.
5. Football is not there. So the server searches with the words of the customer.
6. The help pages say nothing about football, and the bot says: I do not know.

### 9. Four endings, four looks

**Picture:** The chat page with a line for the search question, and four cards: refused, error, weak, stopped.

1. The check cannot find each fault. So the page also shows the question that the bot searched for.
2. And each ending of an answer gets its own look.
3. A refusal is a calm note: the help docs do not cover this.
4. A real error keeps the words that are there, and it shows the number of the request.
5. A weak answer has no good source. It gets a warning in words, with no score in percent.
6. And a stopped answer says that it is not complete.

### 10. Save it before it starts

**Picture:** The page with a stopped answer, the code with the state running, and the order of three moments.

1. The stopped answer is hard. A customer asks for a long one, and presses stop in the middle.
2. The words must stay, because a part of an answer can still help.
3. But in Streamlit, a stop ends the script. No line after the answer can add the note.
4. So Zoe saves each turn before the answer starts: the question, and an answer that is still empty.
5. At this moment, the state of the turn is: running.
6. With the next message, the script starts again, and it finds a turn that still says running.
7. Now it knows that the customer stopped this answer, and it writes the note.
8. The server sees the closed connection too, and it stops the model.

### 11. A vote with a number

**Picture:** The chat with the wrong answer and the thumbs down, then the terminal with the vote and the record.

1. Now the question from the start comes again: how do I add a crypto wallet?
2. The bot says: this is not possible, but a gift card is fine. And this is wrong.
3. The customer clicks thumbs down.
4. The page sends this vote to the server, together with the trace id of the answer.
5. So Zoe searches the log for this one id, and she finds the full record of the request.
6. Without the id, she has only a thumb, and no answer to look at.

### 12. The record shows the wrong step

**Picture:** A glass tray with the four steps of the request as solid blocks: question, search, text, answer. The last one turns to clay. Then a test block comes out.

1. The record has each step: the question, the search, the text, and the answer.
2. The search was right. The help page says that you cannot pay with a gift card.
3. The model turned it around. In our test, this happened in one of thirty-one runs.
4. So Zoe makes a test from this question. The help pages do not name crypto, so it must refuse.
5. The test must ask the model with the same settings as the page, or it can miss the mistake.
6. From now on, the team sees it if this mistake comes back.

### 13. Which page for whom?

**Picture:** Three questions from top to bottom, each with its choice at the right.

1. The server sends the same stream to each page. So choose the page by the people who use it.
2. Is it a tool for your team, or a demo? Then Streamlit is enough.
3. Is it for your customers? Then write HTML and JavaScript, because you control each part.
4. There, read the stream with fetch. This browser function can also send the question.
5. Does another program read the answer? Then it needs no page and no stream, only one reply.

### 14. Dos and don’ts

**Picture:** Two columns: four things to do and three things not to do, each with its reason.

1. Do show the sources that the answer used, with the same numbers.
2. Do show what the bot searched for, if it changed the question.
3. Do save each turn before the answer starts.
4. Do send the trace id with each vote.
5. Do not show a refusal as an error. The bot did the right thing.
6. Do not leave an empty bubble, or the customer waits for nothing.
7. And do not write card numbers into the log. Hide them before the model gets the question.

### 15. The whole picture, and your turn

**Picture:** The server, the stream with its names, the page, the vote and the test. Then three things to do.

1. Look at the whole picture one more time.
2. The server sends messages with names, and the page gives each one its place.
3. The trace id leads from a vote to the record, and from the record to a test.
4. Now start the chat page of this lesson, and ask two questions about AutoPay.
5. Then ask about football in the same chat, and read what the page shows.
6. At the end, click thumbs down, and find your trace id in the log.
