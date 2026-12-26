# Citations and grounding: storyboard

**Claim:** Each sentence points to a real piece of text, code checks that the text is there, and a person or a second model checks that it says the same.

**The idea:** The help bot of a bill app names a help page that does not exist. Its developer, Victor, repairs this. A list of travel costs has the same problem: a line proves nothing without the number of a receipt, somebody must look for this number in the envelope, and somebody must read the receipt.

| Real thing | In the story |
|---|---|
| One sentence of the answer | One line of the list |
| A chunk with its id | A receipt with its number |
| The refusal | The line: I lost the receipt |
| Gate two | The colleague who looks for the number |
| The comparison | The colleague who reads the receipt |

## Where the comparison stops

1. Gate one has no partner: nobody checks a trip before the list is written.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The page that does not exist |  | 42 s |
| 2 | An issue for Victor |  | 28 s |
| 3 | A list of travel costs |  | 26 s |
| 4 | A real number, a wrong line |  | 21 s |
| 5 | Each part has its place |  | 27 s |
| 6 | A name for each chunk |  | 29 s |
| 7 | One example in the rules |  | 31 s |
| 8 | Refuse before the model |  | 36 s |
| 9 | The full job: check each id |  | 33 s |
| 10 | The full job: read the log |  | 26 s |
| 11 | A sentence with no id |  | 30 s |
| 12 | Ask for the exact words |  | 31 s |
| 13 | Real words, wrong sentence |  | 27 s |
| 14 | The customer opens the source |  | 32 s |
| 15 | When you need it |  | 25 s |
| 16 | Dos and don'ts |  | 33 s |
| 17 | The whole picture, and your turn |  | 30 s |

Total: about 8:28.

### 1. The page that does not exist

**Picture:** A customer at a bus stop. The source of the bot hangs over a box with the real help pages, and a rope goes from it into the box. The customer pulls it up, and nothing is on it. Then the rope takes the real page and brings it up.

1. A customer asks your help bot: can I get my late fee back?
2. The bot says no, and it names its source: the help page Refunds and Credits.
3. The customer looks for this page, but your app has no page with that name.
4. The AI model made it up. It looks like a proof, and it proves nothing.
5. And the answer is wrong too: a customer can ask you to drop one late fee every twelve months.
6. What was missing is a citation: a pointer from a sentence to the real text behind it.
7. In this video, you see how to get citations, how code checks them, and what they cannot prove.

### 2. An issue for Victor

**Picture:** Victor, the issue of the support team, and the call to the model: it has the question and no help page.

1. Victor is a developer, and his team builds this help bot.
2. Support opens an issue: the bot sends customers to a page that does not exist.
3. Victor opens the call to the model, and he sees only the question in it.
4. The call has no help pages, so the model wrote the answer from its memory.
5. He needs two things: real text in the call, and a check that finds a false source.

### 3. A list of travel costs

**Picture:** A list with four costs after a work trip, the numbers of the receipts, and an envelope. Number seven is not in it.

1. Think of a work trip: after it, you write a list with one line for each cost.
2. A line alone proves nothing, because everybody can write: hotel, one hundred and forty dollars.
3. So you write the number of a receipt behind each line.
4. A colleague in the finance team looks for each number in your envelope.
5. Number seven is not there, so this line gets no money.

### 4. A real number, a wrong line

**Picture:** The receipt with the number three is a lunch, and the line says hotel. Below it a line with the words: I lost the receipt.

1. Number three is in the envelope, but the colleague also reads it.
2. The receipt says: a lunch for twelve dollars. The line says: hotel.
3. So the number is real, and it still does not prove the line.
4. And if you lost a receipt, you write that. It is better than a false number.

### 5. Each part has its place

**Picture:** Two columns: the list of costs and the answer of the bot. Five rows come in one after the other.

1. An answer of the bot is such a list, and each sentence is one line.
2. The receipts are chunks: short pieces of the help pages. A search finds them for each question.
3. The number behind a line is the citation: it points to one chunk.
4. If each sentence stands on a chunk, the answer is grounded.
5. And the words, I lost the receipt, are the refusal: I do not know.

### 6. A name for each chunk

**Picture:** The prompt as a tray of glass: the rules, four chunks with an id, and the question drop in.

1. First, your code gives each chunk a name, the id.
2. The id has the name of the file and the place in it: late fees, number two.
3. The same id points to the same text until the page changes, so you can read an old log.
4. The rules stand above the chunks: use only these sources, and end each sentence with an id.
5. The question comes last, and all this text together is the prompt.

### 7. One example in the rules

**Picture:** Two rules and two bars: how many sentences had an id with each rule.

1. Does the model really write an id behind each sentence?
2. We tested ten questions with a small model, three times each.
3. The first rule said only: cite your sources.
4. Then only twenty-eight of one hundred and seventeen sentences had an id.
5. The second rule showed one example: a sentence with an id at its end.
6. Now ninety-six of one hundred and six sentences had one.
7. So show the model the form, and do not only ask for it.

### 8. Refuse before the model

**Picture:** The question about the train, four chunks with weak scores, the first gate, and the model that does not run.

1. Some questions need no model.
2. A customer asks: which train goes to the concert hall?
3. A search always brings something, and here it brings four chunks about bills.
4. The score says how near a chunk is to the question. The best one has only zero point four five.
5. The limit is zero point five, so the code answers: I do not know. The model does not run.
6. This check is called gate one. It stops only the clear cases.
7. For the others, the rules allow the model to say the same sentence.

### 9. The full job: check each id

**Picture:** The check in the editor, and one reply whose id flies to the list of the ids that were sent.

1. For all other questions the model writes a reply, with ids in square brackets.
2. Victor takes out the ids with one regular expression, a pattern for text.
3. His code knows the ids that it sent, and it compares both lists.
4. A reply with an id that was never sent does not go to the customer.
5. A reply with no id at all does not go out either. Only the refusal needs no id.
6. This check is called gate two, and it needs no second model.

### 10. The full job: read the log

**Picture:** The log with two stopped replies and their reasons, and the count of the test.

1. Victor writes each stopped reply into the log, with the reason.
2. In one test with a hundred replies, eight had an id that was never sent.
3. Four of them had a wrong letter in the name of the file.
4. The other four copied the example from the rules, so the check is always necessary.
5. The customer sees only the refusal, and never the false source.

### 11. A sentence with no id

**Picture:** A real reply with two sentences: one with an id, one without. A second function finds the second kind.

1. But gate two has a hole: one real id is enough for the full reply.
2. In another test, forty-six replies passed, and twelve of them had a sentence with no id.
3. One reply starts so: no, you cannot pay with Bitcoin. This sentence has no id.
4. No help page says anything about Bitcoin.
5. So a second function looks for an id in each sentence.
6. Then you decide: mark the sentence for the reader, or refuse.

### 12. Ask for the exact words

**Picture:** One line of a reply as three blocks: the sentence, the id and the quote. The code checks two of them.

1. An id can also be real, and the sentence can still be wrong, as with the hotel and the lunch.
2. So ask the model for more: behind each id, the exact words of the source.
3. Now the code can check two things.
4. Did we send this id, and are these words really in that chunk?
5. In a test with fifty replies, forty-six had only right lines.
6. The code can drop a wrong line, or ask the model again.

### 13. Real words, wrong sentence

**Picture:** The sentence and its quote side by side. The code says ok, and a person sees the fault.

1. One fault still passes. Look at this example.
2. The sentence says: a debit card is free.
3. The quote says: debit card payments post faster.
4. The id is real and the words are real, so the code finds no fault.
5. But now the sentence and its source stand side by side.
6. So a person can compare them, and for many replies, a second model can do it.

### 14. The customer opens the source

**Picture:** The chat with the new answer and its link, and the help page with the same words.

1. Now Victor makes each id a link in the chat.
2. The customer asks again: can I get my late fee back?
3. The new answer says: you can ask us to waive one late fee every twelve months.
4. To waive a fee means that the company does not take it.
5. A tap on the link opens this piece of the help page, and the same words stand there.
6. Victor shows only the sources that the answer names, and no source under a refusal.

### 15. When you need it

**Picture:** A table with four kinds of answers and what each one needs.

1. When does a bot need citations?
2. The answer comes from your documents: give each sentence its id.
3. A wrong answer costs money or health: check the exact words too.
4. The answer is one value from a database, such as a balance: show the value, with no citation.
5. The bot writes a new text, such as a birthday poem: it needs no source.

### 16. Dos and don'ts

**Picture:** Two columns with three rules each, each with its reason.

1. Give each chunk an id that stays the same, so an old log is still useful.
2. Show one example of the id in the rules, because a wish is not enough.
3. Write each stopped reply into the log, because you must see the fault.
4. Do not trust the prompt alone, because it can only ask. Code can check.
5. Do not take a real id as a proof, because the chunk can say something else.
6. And do not show sources under a refusal, because nothing stands on them.

### 17. The whole picture, and your turn

**Picture:** The way of one answer through four checks, each with its question. Below it the task.

1. This is the way of one answer, with one question at each stop.
2. Gate one: is a chunk near the question?
3. Gate two: did we send this id?
4. The quote: are these words in the chunk?
5. And a person or a second model: do these words support the sentence?
6. Now it is your turn: take one answer of your own bot, and open its source.
7. Read both, and ask if they say the same.
