# Query rewriting: storyboard

**Claim:** A search sees only the words that you send, so turn a follow-up into a full question before you search.

**The idea:** Helen asks the help bot about a payment time, and then she types: and on weekends? The bot sends only these words to its search. In the library, Helen does the same. She asks for a book about tomatoes, and then she says: and for a balcony? The librarian does not type these words. She knows the first question, so she types: tomatoes in pots.

| Real thing | In the story |
|---|---|
| The follow-up of the user | "And for a balcony?" |
| The chat history | What Helen said before at the desk |
| The rewrite step (a model call) | The librarian |
| The search | The catalogue on her computer |
| The words of the documents | The words in the catalogue: plant diseases |
| Many versions of a question | Two or three tries in the catalogue |
| A filter | The field for the year |

## Where the comparison stops

1. A librarian asks when she is not sure. A model often picks one meaning and does not ask. Step 7 says it.
2. The made-up answer (HyDE) has no partner at the desk. It is shown flat.
3. The rewritten questions are examples of the lesson, and another model writes other words. The lesson has no count for these steps, so the video gives none.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | And on weekends? | Software | 27 s |
| 2 | The search has no memory | Flat | 34 s |
| 3 | At the library | Library | 20 s |
| 4 | What the librarian types | Library | 24 s |
| 5 | A librarian for the bot | Both | 26 s |
| 6 | The full question | Software | 30 s |
| 7 | Tomatoes or roses? | Both | 34 s |
| 8 | Other words for the same thing | Both | 23 s |
| 9 | Three more tries | Software | 33 s |
| 10 | Search with a made-up answer | Flat | 35 s |
| 11 | The filter in the question | Both | 33 s |
| 12 | Does it always help? | Flat | 27 s |
| 13 | Helen's question again | Software | 28 s |
| 14 | Try it | Both | 25 s |

Total: about 6:39.

### 1. And on weekends?

**Picture:** Helen with her phone and the chat of the bill app. Her first question and the answer: before 8 pm Eastern on a business day. Then: and on weekends? At the right only these three words go to the search.

1. Helen wants to pay a bill on the last day.
2. She asks the help bot: how late can I pay, so that the payment still counts today?
3. The bot answers: before eight in the evening, on a business day.
4. Then Helen types three more words: and on weekends?
5. For her, this question is clear.
6. But the bot sends exactly these three words to its search.
7. What can a search find with them?

### 2. The search has no memory

**Picture:** The chat in a frame, and the search outside of it. One line of text goes through a small slot. Then the real test: How much is it? An empty list. And the full question, with the right text near the top.

1. The search is a separate program.
2. It does not see the chat. It gets one line of text, and nothing else.
3. We tried this with another follow-up: how much is it? The chat before it was about debit cards.
4. The search by words found nothing, because no word in this line is useful.
5. The search by meaning brought some texts, but they were about other things.
6. With the full question, how much a debit card payment costs, the right text came near the top.
7. So the search works well, but it gets a bad question.

### 3. At the library

**Picture:** A library room with a desk. Helen in front of it, the librarian behind it with her computer. The first question and the first book. Then the second question as a short bubble.

1. Helen has a balcony now, and she wants to grow tomatoes on it.
2. She goes to the library, and she asks: do you have a book about tomatoes?
3. The librarian types the word tomatoes, and she shows Helen a shelf.
4. Then Helen asks: and for a balcony?
5. What does the librarian type now?

### 4. What the librarian types

**Picture:** The screen of the librarian, large. First the wrong line: and for a balcony, with books about balcony floors and chairs. It goes away. Then the right line: tomatoes in pots, with one fitting book.

1. She does not type: and for a balcony.
2. The computer then shows books about balcony floors and garden chairs.
3. She types: tomatoes in pots.
4. She heard the first question, so she knows what the second one means.
5. The computer did not hear it. It sees only the line that she types.
6. And Helen does not have to learn how the catalogue works.

### 5. A librarian for the bot

**Picture:** Above: Helen, the librarian, the catalogue. Below in the same places: the chat, a new step, the search. The new step gets its name.

1. The help bot needs somebody at this desk too.
2. The catalogue is the search, and the short words of Helen are the message in the chat.
3. The librarian is a new step between them.
4. In this step, a model reads the chat, and it writes a better question for the search.
5. This is called query rewriting: a query is a question to a search.
6. To rewrite means to write it again.

### 6. The full question

**Picture:** The real request to the model: the last messages, the new question, and the order. The new question comes out. It goes to the search, and the chat keeps the words of Helen.

1. The step sends the last messages and the new question to a model.
2. It says: rewrite the last question so that it makes sense on its own.
3. The model answers with something like this: do payments on weekends count on the same day?
4. This is a standalone question, because it can stand alone, without the chat.
5. Only the search gets it. In the chat, Helen still sees her own words.
6. If a question is the first one in a chat, the bot skips this step.

### 7. Tomatoes or roses?

**Picture:** At the desk: a book about tomatoes, then a book about roses, then: and for a balcony? The librarian asks back. At the right a log with two columns: raw and rewritten. One line has the wrong subject.

1. This step can also go wrong.
2. Say that Helen asked about tomatoes, and then about roses.
3. Now she says: and for a balcony? Which of the two does she mean?
4. The librarian asks her, but a model often picks one and says nothing.
5. So write the old and the new question into your log, side by side.
6. There you see a wrong subject at once.
7. A short history also helps. We send only the last six messages.
8. And if the question is really not clear, let the bot ask the user.

### 8. Other words for the same thing

**Picture:** At the desk: brown spots, and the catalogue card: plant diseases. Then the user text: my payment bounced. The help texts with the word returned. The word bounced finds no text.

1. Full questions can still fail, because people use other words.
2. Helen says: my tomatoes have brown spots.
3. But the book has the title: plant diseases. The librarian knows both.
4. In the bill app, a user writes: my payment bounced.
5. No help text has the word bounced. They all say: returned.
6. So a search by words does not find the right text.

### 9. Three more tries

**Picture:** The question and its three other versions come in as four lines. Each line gives its own lists, and the lists go into one. A text that is on many lists goes to the top.

1. Brown spots finds no book, so the librarian tries other words, one after the other.
2. Your bot can do this too: the model writes three other versions of the question.
3. One of them is: bank returned my payment. Now the right word is there.
4. The question of the user stays in the set, in case the others are wrong.
5. Each version goes to the search, and then one merge puts the lists together.
6. A text that is on many lists goes to the top.
7. This is called multi-query: multi means many.

### 10. Search with a made-up answer

**Picture:** The question: fees? One word, very small beside a full help text. The model writes a false help text with the real words. It goes to the search only. Two closed ways: to the user, and to the answer.

1. Some questions have only one word, for example: fees?
2. One word looks very different from a help text.
3. So a model writes a short help text that answers the question, and it guesses the numbers.
4. Then a search by meaning looks for real texts that are similar to this false one.
5. The numbers can be wrong, but the words are right, and so it finds the real help text.
6. This is called HyDE. The H stands for hypothetical, and that means: only supposed.
7. Never show the false text to a user, and never use it as a source.

### 11. The filter in the question

**Picture:** At the desk: a book about roses, from last year. The librarian fills in two fields: word and year. At the right: bills from last March over 200 dollars, and its plan with four fields.

1. Some parts of a question are filters, and not search words.
2. Helen asks for a book about roses from last year.
3. The librarian types roses, and she sets the field for the year.
4. A user of the app asks for bills from last March over two hundred dollars.
5. The model makes a plan from it: the word bills, two dates and an amount.
6. Give it the date of today, or it cannot know which March you mean.
7. Then code checks each value, and code decides whose bills this user can see.

### 12. Does it always help?

**Picture:** A table with three rows: full question, more versions, made-up answer. The columns: what it repairs, and when to use it. Then two groups of search models, weak and strong, with an arrow up and an arrow down.

1. Do you need all these steps?
2. The full question for a follow-up is always useful, because without it the subject is gone.
3. For more versions and made-up answers, you must measure.
4. A study from two thousand twenty-four tried eleven such methods on twenty-four search models.
5. They helped the weak ones, but they often made the strong ones worse.
6. And each step is one more call to a model, so your user waits longer.

### 13. Helen's question again

**Picture:** The full way in the same places: chat, new step, search, four texts, answer. The question of Helen goes through. The texts about payment times light up, with the real sentence from the help page.

1. Now look at the way of the three words of Helen.
2. She types: and on weekends?
3. The new step reads the chat, and it writes the full question about payments on weekends.
4. The search gets this question, and the texts about payment times come to the top.
5. One text says: payments on weekends count on the next business day. That is her answer.
6. If the answer is wrong, look first at the question that the search got.

### 14. Try it

**Picture:** A chat log with ten marked lines. Beside each one the first four texts, before and after. At the left the desk of the library.

1. Take ten follow-up questions from the log of your bot.
2. Send each one to your search as it is, and read the first four texts.
3. Then write the full question by hand, and search again.
4. If the texts are better now, add the new step.
5. Keep both versions in the log, so that you can see a wrong one.
6. A good search needs a good question first.
