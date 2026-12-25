# A chat UI with sources and streaming: storyboard

**Claim:** A chat page must show how each answer ended and what the bot searched for, so that a person knows what to trust.

**The idea:** Mia asks about football, and the chat gives a sure answer about AutoPay. At a pharmacy, a box has a label, a missing medicine is named, and each order has a number. A chat page needs the same: sources, a clear end for each answer, and a trace id that leads from a vote to the cause.

| Real thing | In the story |
|---|---|
| The chat page | The counter of the pharmacy |
| The source of an answer | The label on the box |
| The status line | The pharmacist says that she still looks |
| A refusal | The pharmacy does not have the medicine |
| The trace id | The number of the order |

## Where the comparison stops

1. A pharmacist checks a box before she gives it to Mia. A chat shows words before its checks end. The video says so.
2. The stop in the middle of an answer and the changed question have no partner in the pharmacy. They are flat.
3. The answers, the times and the counts come from the page. The order number in the pharmacy is an example.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A sure answer to another question | Flat | 16 s |
| 2 | Mia sees only the page | Flat | 16 s |
| 3 | The counter of the pharmacy | 3D | 22 s |
| 4 | The counter is the chat page | Both | 21 s |
| 5 | Small messages with names | Flat | 32 s |
| 6 | And on weekends? | Flat | 25 s |
| 7 | Mia presses stop | Flat | 15 s |
| 8 | Keep the words, add a mark | Flat | 22 s |
| 9 | Save the turn first | Flat | 25 s |
| 10 | The question that changed | Flat | 19 s |
| 11 | Are her words still there? | Flat | 17 s |
| 12 | Show what the bot did | Flat | 29 s |
| 13 | A thumbs down with an id | Flat | 24 s |
| 14 | The number of the order | 3D | 20 s |
| 15 | The record shows the cause | Flat | 32 s |
| 16 | One stream, many pages | Flat | 19 s |
| 17 | Choose the page by its users | Flat | 22 s |
| 18 | What to remember | Flat | 30 s |

Total: about 6:47.

### 1. A sure answer to another question

**Picture:** The chat window: Mia asks about football, the answer has an AutoPay rule and a source chip.

1. Mia opens the help chat of Acme BillPay, and she asks who won a football World Cup.
2. The chat answers with the rules of AutoPay, and it shows a source.
3. The answer looks sure.
4. But Mia did not ask that question.

### 2. Mia sees only the page

**Picture:** Mia in front of the page. Behind it, hidden, the search question and the end of the answer.

1. Mia sees only what the page shows her.
2. She does not see what the bot searched for, or how an answer ended.
3. So what must a chat page show, so that Mia knows what she can trust?
4. Keep that question in mind.

### 3. The counter of the pharmacy

**Picture:** A pharmacy: shelves, a counter, the pharmacist, Mia. A box with a label, an empty place on the shelf, an order number.

1. Mia knows a good answer from the counter of a pharmacy.
2. The pharmacist gives her a box, and the label says what it is and where it comes from.
3. While the pharmacist still looks for the next box, she says so.
4. If the pharmacy does not have a medicine, she says that too.
5. And each order has a number.

### 4. The counter is the chat page

**Picture:** The same pharmacy. Each part gets its name of the chat page.

1. The counter is the chat page.
2. The label on the box is the source of an answer.
3. A missing medicine is a refusal.
4. The number of the order is the trace id of the answer.
5. One thing is different.
6. A pharmacist checks a box first, but a chat shows words before its checks end.

### 5. Small messages with names

**Picture:** The server sends start, sources, token, done. The page fills with each message.

1. Start with a normal question.
2. Mia asks the help chat when AutoPay runs.
3. The server does not send one block of text.
4. It sends small messages, and each message has a name.
5. First comes the start.
6. Then come the sources that the search found.
7. Then the words arrive, one small piece at a time.
8. The last message is called done, and it tells the page how the answer ended.
9. For example, it says if the bot refused, and which sources it used.

### 6. And on weekends?

**Picture:** The short follow-up, the last six messages, a small model call, the full question.

1. Next, Mia types: and on weekends?
2. Alone, these words do not name AutoPay.
3. So the server keeps the last six messages of her chat.
4. A small model call uses them to write a full question.
5. In three runs of three, that question was about AutoPay, and the search found the right document.
6. So the page reads the names of the messages, and the chat remembers what came before.

### 7. Mia presses stop

**Picture:** A long answer streams. Mia presses stop in the middle.

1. Now Mia asks for a long answer.
2. She has what she needs in the middle, and she presses stop.
3. Pause, and make a guess.
4. What must the page do with the words that are already on the screen?

### 8. Keep the words, add a mark

**Picture:** The words stay with a mark. The script of the page ends at the stop, so the last line never runs.

1. It keeps them, and it marks the answer as stopped.
2. A part of an answer can still help, but Mia must know that it is only a part.
3. The lab builds the page with Streamlit, a tool that turns a Python script into a web page.
4. A stop also ends this script, so no code after the answer can add the mark.

### 9. Save the turn first

**Picture:** The saved turns: a turn with no end gets the note. The server and the model stop.

1. The cure is simple.
2. The page saves each turn before the answer starts.
3. After Mia's next message, the page finds a turn with no end, and it shows the note.
4. The server also sees the closed connection.
5. On our test Mac, it wrote the turn as stopped after one point two seconds.
6. The model stopped with it.
7. Save the turn before it streams.

### 10. The question that changed

**Picture:** The football question goes into the small model call and comes out as an AutoPay question.

1. Back to the football question.
2. Mia asked it after two questions about AutoPay, in the same chat.
3. The small model call tried to help.
4. It changed her question into an AutoPay question, three times of three.
5. The search found an AutoPay document, so the answer had a source.

### 11. Are her words still there?

**Picture:** Each longer word of the question is looked up in the new question. The search takes her own words.

1. The server needs a check in code.
2. Each longer word of Mia's question must still be in the new question.
3. If a word is lost, the server searches her own words.
4. After this change, the football question got a refusal, three times of three.

### 12. Show what the bot did

**Picture:** The line Searched for, and three endings with three looks.

1. The check does not find every fault.
2. So the page also shows the question that the bot searched for.
3. Then Mia can see the mistake herself.
4. Each ending needs its own look.
5. A refusal is a calm note, and it is not an error.
6. A real error shows the request id.
7. A weak answer gets a warning in words, with no score.
8. Show what the bot did, also when it did not go well.

### 13. A thumbs down with an id

**Picture:** The wrong crypto answer, the vote, and the trace id that opens the record.

1. One answer is still wrong.
2. Mia asks how to add a crypto wallet.
3. The bot says that she can pay with a credit card or a gift card.
4. She clicks thumbs down.
5. This vote carries the trace id of the answer.
6. A trace is the full record of one request.
7. So you open the record, and you read what happened.

### 14. The number of the order

**Picture:** Mia is back at the counter with the wrong box. The number opens the record of the order.

1. The pharmacy uses its number in the same way.
2. One day, Mia gets the wrong box, and she brings it back.
3. She shows the number of her order.
4. The pharmacist opens the record of this order, and she finds the step that went wrong.
5. Without the number, nobody can find it.

### 15. The record shows the cause

**Picture:** The record: the search found the right text, the model turned it around. The question becomes a test case.

1. The search found the right text, and that text says that gift cards do not work.
2. The model turned it around.
3. In thirty-one runs of this question, one answer made this error.
4. Now make Mia's question a test case.
5. The right result is a refusal, because the help pages do not name crypto.
6. One more duty comes with these records.
7. Hide card numbers before a question goes to the model or to a log.
8. A vote with a trace id leads you to the cause.

### 16. One stream, many pages

**Picture:** One stream of named messages, and the command line client reads it with no change.

1. Your team can want another page later.
2. What stays the same?
3. The stream of named messages stays the same.
4. We tested this with the command line client from an earlier lesson.
5. It read the new stream with no change, and it skipped the messages that it did not know.

### 17. Choose the page by its users

**Picture:** Streamlit for a team, HTML with JavaScript for customers. The stream between page and server stays.

1. So choose the page by its users.
2. Streamlit is good for an internal tool or a demo.
3. For customers, plain HTML with JavaScript gives you full control of design and accessibility.
4. We did not run such a page.
5. Keep the stream as the contract, and you can change the page and the server one at a time.

### 18. What to remember

**Picture:** Five cards, one for each idea. Then the lab.

1. What must a chat page show, so that Mia knows what she can trust?
2. How each answer ended, and what the bot searched for.
3. Keep the words after a stop, and mark them.
4. Give a refusal, an error and a weak answer different looks.
5. And put the trace id on each vote, so that a bad answer can become a test.
6. Now go to the lab on the page.
7. Ask two AutoPay questions, and then ask about football in the same chat.
