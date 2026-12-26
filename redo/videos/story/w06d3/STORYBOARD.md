# Query rewriting: storyboard

**Claim:** A search sees only the words that you send it, so turn a follow-up into a full question before you search, and measure each other trick.

**The idea:** Helen builds a help bot. A short follow-up loses its subject on the way to the search. She adds one model call that writes the full question, logs both, and counts ten questions again.

| Real thing | In the story |
|---|---|
| The librarian hears the first question | The new step reads the last messages of the chat |
| She types better words than the ones she hears | A model writes a full question |
| The computer sees only the line she types | The search sees only the query |

## Where the comparison stops

1. A librarian asks when she is not sure. A model picks one meaning and does not say so.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The question lost its subject |  | 37 s |
| 2 | Four words in the log |  | 32 s |
| 3 | Two searches, and no subject |  | 30 s |
| 4 | At the desk of the library |  | 38 s |
| 5 | A librarian for the bot |  | 29 s |
| 6 | The full question |  | 32 s |
| 7 | Ten lines of code |  | 32 s |
| 8 | Two subjects in one chat |  | 39 s |
| 9 | The same ten questions again |  | 32 s |
| 10 | Other words for the same thing |  | 35 s |
| 11 | Search with a made-up answer |  | 35 s |
| 12 | A filter in the question |  | 33 s |
| 13 | Do the other tricks help? |  | 34 s |
| 14 | Which step for which question? |  | 30 s |
| 15 | Dos and don'ts |  | 34 s |
| 16 | The whole picture, and your turn |  | 33 s |

Total: about 8:55.

### 1. The question lost its subject

**Picture:** A customer at a desk with letters, and a rail with the words that go to the search: How much is, and it. The word it says nothing, so its place is a hole, and the arrow goes to the late fee. Then the words a debit card fall into the hole, and the arrow goes to the right text.

1. A customer asks your help bot: can I pay with a debit card? The bot says yes.
2. Then the customer types: how much is it?
3. The bot says that the late fee is thirty dollars. But a debit card payment costs three dollars.
4. The search did not see the chat. It got only these four words, and debit card is not in them.
5. This needs query rewriting: a model turns the short words into a full question before the search.
6. In this video, you build this step, you see where it fails, and you learn what to measure.

### 2. Four words in the log

**Picture:** The issue on GitHub, Helen, and the log of the bot: the chat at the top, and under it the one line that the search got, with the four texts it found.

1. Helen is a developer, and she builds this help bot for a bill app.
2. This morning, the wrong answer waits for her as an issue on GitHub.
3. She opens the log of the bot. It shows the chat, and the one line that went to the search.
4. This line has four words: how much is it.
5. Under it are the four texts that the search found: autopay, limits, late fee and returned payment.
6. The text about debit cards is not one of them.

### 3. Two searches, and no subject

**Picture:** Two columns: the search by words with no result, and the search by meaning with prices of other things. Under them the count of ten follow-ups.

1. The bot searches in two ways, and both have the same problem.
2. The search by words needs a word that is also in a help text. These four words are too common.
3. The search by meaning looks for a similar text. It finds prices, but prices of other things.
4. So the search works well, but it got a bad question.
5. Helen takes ten such short questions from the log. For four of them, the right text is not found.

### 4. At the desk of the library

**Picture:** 3D: a library with a desk. Helen asks a second, short question. The librarian types other words than the ones she hears.

1. Helen knows this problem from the library, and somebody there knows the answer.
2. She has a balcony now, and she wants to grow tomatoes there.
3. She asks for a book about tomatoes, and then she says: and for a balcony?
4. The librarian does not type these words. With them, the computer shows balcony floors and chairs.
5. She types: tomatoes in pots. She heard the first question, so she knows what the second one means.
6. The computer sees only the line that she types.
7. So Helen gets the right shelf, and she did not learn how the catalog works.

### 5. A librarian for the bot

**Picture:** A table that fills row by row: at the desk, in the bot, what it does.

1. The help bot needs somebody at this desk too.
2. The short question is the message in the chat, and the computer is the search.
3. The librarian is a new step between them: a model reads the chat and writes a better question.
4. A question to a search is called a query, so this step has the name query rewriting.
5. Only the search gets the new question. In the chat, the customer still sees the old one.

### 6. The full question

**Picture:** A track from left to right: the last messages and the short question go into the model, and one full question comes out and goes to the search.

1. Follow the four words through the new step.
2. The step takes the last messages of the chat and the new question.
3. A small model gets them with one task: rewrite the last question, so that it makes sense alone.
4. The model writes: how much does it cost to use a debit card?
5. This is a standalone question. It can stand alone, without the chat.
6. Now the search finds the text about debit cards at the top, and the bot says three dollars.

### 7. Ten lines of code

**Picture:** The editor with the function: no history, no call; the last six messages; one task for the model. Beside it the log with two lines.

1. In the code, this is one small function.
2. The first line checks the chat. For a first question, nothing is missing, so it calls no model.
3. Then it takes the last six messages. More of them can bring back an old subject.
4. The task for the model says: keep the meaning, and reply with the question only.
5. Temperature zero makes the answer nearly the same each time.
6. Helen also writes two lines into the log: the question as typed, and the full question.

### 8. Two subjects in one chat

**Picture:** Two chats with the same follow-up and another order. Each one gives another full question. Then the two lines of the log.

1. Where can this step fail? Look at a chat with two subjects.
2. The customer asked about autopay, and then about the last hour for a payment.
3. Now the customer types: and on weekends? The model writes a question about the last hour.
4. Change the order of the two subjects, and the same words become a question about autopay.
5. The model picks one subject and does not tell you. If it picks the wrong one, the answer is wrong.
6. In the log, Helen sees both lines side by side.
7. And when a question is not clear, the bot can ask the customer.

### 9. The same ten questions again

**Picture:** Two trays of glass with ten blocks each: as typed, six are found. As a full question, all ten.

1. Does the new step help? Helen runs the ten short questions again.
2. As typed, the search found the right text for six of them.
3. With the full question, it finds the right text for all ten.
4. One example: what if my card expires? The new question also has the word autopay, so it is found.
5. Ten questions are a small test, so she keeps them, and adds each new mistake from the log.
6. She opens a pull request with both numbers in it.

### 10. Other words for the same thing

**Picture:** One question in the middle, three more versions around it. Each one goes to the search, and one merged list comes out.

1. A full question can still fail, because people use other words than the help texts.
2. A customer writes: my payment bounced. All help texts say: returned.
3. So a model can write three more versions of the question, with other words.
4. Each version goes to the search, and one merge puts all the lists together.
5. A text that is on many lists goes to the top.
6. This is called multi-query.
7. In our test, the right page had two of the first four places. With more versions, it had all four.

### 11. Search with a made-up answer

**Picture:** One word at the left, a made-up help text in the middle, the real help text at the right. The numbers differ, the words are close.

1. Some questions have only one word, such as: fees?
2. One word looks very different from a help text. So a model writes a help text, and it guesses.
3. In our test, it wrote that the late fee is twenty-five dollars. The real one is thirty.
4. But the search by meaning needs a similar text, not right numbers. So it finds the real one.
5. This is called HyDE. The H stands for hypothetical, because the document is not real.
6. Never show this text to a customer, and never use it as a source.

### 12. A filter in the question

**Picture:** The sentence of the customer, the plan as JSON, and a table of bills in which the filter leaves two rows.

1. Some words are not for the search at all.
2. A customer asks for the bills from last March over two hundred dollars.
3. A date and an amount are filters: they say which rows are allowed.
4. So the model writes a small plan: the word bills, a first day, a last day, and an amount.
5. Give it the date of today, or it cannot know which March is meant.
6. Then your code checks each value. And your code decides whose bills this customer can see.

### 13. Do the other tricks help?

**Picture:** A table with four ways and the texts found, and the result of a study: weak search models gain, strong ones lose.

1. The full question repairs a real gap, so keep it for each follow-up.
2. The other tricks are not always good. Helen tries them on four questions.
3. As typed, the search finds three of four. With the full question, it finds all four.
4. With three more versions, it is three again, because an odd version brought in other texts.
5. A study tested eleven such methods on twenty-four search models. They helped the weak ones.
6. But they often made the strong ones worse. So measure each trick with your own questions.

### 14. Which step for which question?

**Picture:** Three questions, each with yes and what to do.

1. You meet this where people talk to a search: in a help bot, in a shop, in a coding assistant.
2. Is the question a follow-up in a chat? Then write the full question first.
3. Does it have a date, an amount or a name? Then make a filter from it.
4. Do people and texts use other words? Then try more versions, and measure.
5. Is the question already long and clear? Then send it as it is, and save the call.

### 15. Dos and don'ts

**Picture:** Two columns: do and do not, each line with its reason.

1. Write both questions into the log, because a wrong subject is easy to see there.
2. Send only the last messages, because an old subject can come back.
3. Test with short questions from your own log, because they are the hard ones.
4. Do not show the new question in the chat, because the customer did not write it.
5. Do not use a made-up answer as a source, because its facts are guesses.
6. Do not add all tricks at once, because each one is one more call, and the customer waits.

### 16. The whole picture, and your turn

**Picture:** The full way from the chat to the answer with the new step in the middle, and one thing to do.

1. Look at the full way one more time.
2. The customer types four words. The new step reads the chat and writes the full question.
3. The search finds the right text, and the model answers from it.
4. Now open the log of your own bot, and take ten short questions.
5. Search each one as typed, and then as a full question that you write by hand.
6. If you find more, add the step. If an answer is wrong, look first at what the search got.
