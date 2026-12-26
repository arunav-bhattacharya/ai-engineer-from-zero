# Build: first RAG bot, part 2: storyboard

**Claim:** A model answers well only from the pages that you give it, so your code sends numbered chunks, refuses when nothing fits, and prints the sources from its own list.

**The idea:** Nina has a search, but the model that writes the answer never gets the page that the search found, so it says yes where the page says no. She joins the two halves with one function, gives the model rules and numbered chunks, lets the code refuse first, and prints the sources from her own list. The comparison comes one time: a new receptionist with a binder.

| Real thing | In the story |
|---|---|
| The help pages | The binder on the counter |
| The search | He opens the right page |
| The model | The new receptionist |
| The source | The page that he shows |
| The refusal | He says that he does not know |

## Where the comparison stops

1. The hotel is in step 3, and step 4 gives each part its place. All other steps show software.
2. A receptionist knows when he guesses. A small model does not: in our run it answered the Bitcoin question.
3. The company and its help pages are the story. The answers, the scores and the test come from real runs of the lab code on our computer (qwen3.5:4b, nomic-embed-text).

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The page that never arrived |  | 46 s |
| 2 | The first half works |  | 35 s |
| 3 | A binder at the reception |  | 34 s |
| 4 | What each part means |  | 22 s |
| 5 | One function joins the halves |  | 32 s |
| 6 | What the prompt says |  | 40 s |
| 7 | The same question again |  | 28 s |
| 8 | Nothing similar: the code refuses |  | 30 s |
| 9 | Similar, but no answer |  | 31 s |
| 10 | A number is not proof |  | 34 s |
| 11 | The full job: eight questions |  | 38 s |
| 12 | How many chunks fit |  | 30 s |
| 13 | When to build such a bot |  | 34 s |
| 14 | Dos and don’ts |  | 42 s |
| 15 | The whole picture, and your turn |  | 35 s |

Total: about 8:31.

### 1. The page that never arrived

**Picture:** A customer on a garden bench. At the right a search with a cable, and below it the AI model with an empty socket. The right page goes down the cable, but the plug is not in the socket, and the page falls to the floor in clay. The model answers from its memory: yes, and that is wrong. On the last day, the app refuses the card, a bank account takes two days, and the payment is late. Then the name of the topic: the plug goes in, the page goes into the model, and the answer is no.

1. A customer asks your help bot: can I pay with a credit card?
2. The search of the bot finds the right help page, and this page says no.
3. But the page never reaches the AI model, which writes the answers.
4. So the model answers from its memory: yes, with a Visa or a Mastercard.
5. It sounds sure, but it is wrong: on the last day, the app refuses the card.
6. Now the customer must add a bank account. This takes up to two days, and the payment is late.
7. The cure is a grounded answer: the model writes only from the pages that you give it.
8. In this video, you connect the two, let the bot refuse, and show its real sources.

### 2. The first half works

**Picture:** Nina at her terminal: the search, four chunks with their scores. The second half of the bot is empty.

1. Nina is a developer, and she builds such a help bot for a company that pays bills.
2. The first half is ready: her search gets a question, and it finds pieces of the help pages.
3. Such a piece is a chunk, and its score says how similar it is to the question.
4. In the terminal, the best chunk has the rule: you cannot pay with another credit card.
5. But the model does not see this chunk yet.
6. We asked the model four times with no chunks, and four times it said yes.

### 3. A binder at the reception

**Picture:** A hotel reception with a binder on the counter. The receptionist finds the page about dogs and shows it. For the cat, he finds no page.

1. A person has the same job in a hotel, where a guest asks: can I bring my dog?
2. The receptionist is new, and he does not know the rules of the house.
3. So he opens the binder at the right page, and he reads it before he answers.
4. He says yes, small dogs can stay, and he shows the page to the guest.
5. Then the guest asks about a cat, but no page has a word about cats.
6. He does not guess, and he says that he does not know.

### 4. What each part means

**Picture:** A table with four rows: in the hotel, in the bot.

1. The binder is your help pages, and the search opens it at the right place.
2. The receptionist is the model, and he reads the open page before he writes.
3. The page that he shows is the source.
4. And his answer about the cat is the refusal: the bot says that it does not know.

### 5. One function joins the halves

**Picture:** The track of the opening with a new piece in the gap: the prompt. Chunks travel from the search to the model, and an answer comes back.

1. Now Nina writes one function with the name answer, and it joins the search and the model.
2. First, the function calls the search, and it gets the chunks.
3. Then it puts the chunks and the question into one prompt, the text for the model.
4. The model reads this prompt, and it writes the answer.
5. The function returns two things: the text of the answer, and the list of the chunks.
6. Keep the two together, because your page and your tests need this list.

### 6. What the prompt says

**Picture:** The prompt as a tray of glass with three kinds of solid blocks: rules, numbered chunks, question. Next to it the real rule from the code.

1. The prompt has three parts: the rules, the chunks and the question.
2. The rules are the same each time: use only these chunks, and name each one that you use.
3. Each chunk has a number and the name of its page, so the model can point to it.
4. The question of the customer comes last.
5. One rule is for the hard case: if the chunks have no answer, it must write one exact sentence.
6. The sentence says that the bot does not know, and its words are always the same.
7. So your code can find this sentence, and it can count how often the bot refuses.

### 7. The same question again

**Picture:** The real terminal: the answer with its numbers, and four sources with their scores. The help page next to it.

1. Nina asks the same question again, but now through her new function.
2. The answer says: no, you cannot pay with another credit card, and it names chunk one.
3. Under the answer, the bot prints its sources, and each one has a page and a score.
4. Source one is the page about payment methods, and its score is zero point seven eight.
5. The customer opens this page, and the same rule stands there.

### 8. Nothing similar: the code refuses

**Picture:** The minimum score as a gate on the track. The four chunks for the World Cup question are too low and stay outside. The model gets no call.

1. Then somebody asks the bot who won the World Cup in nineteen ninety-eight.
2. No help page is about football, so each chunk gets a low score.
3. Nina has set a minimum of zero point five, and here no chunk reaches it.
4. So the list is empty, and the code gives the refusal with no call to the model.
5. This refusal is fast, it costs nothing, and it works each time.
6. Let the code refuse when it can.

### 9. Similar, but no answer

**Picture:** The question about Bitcoin. Three chunks pass the gate, and no one has the word. The real reply of the small model, and what the rule asks for.

1. The next question is harder: do you accept Bitcoin?
2. The page about payment methods is similar, so its chunks pass the minimum.
3. But no chunk has the word Bitcoin, so now only the model can refuse.
4. In our test, the small model did not refuse, and it wrote: no, we do not accept Bitcoin.
5. This is a guess from other rules, and no page says it.
6. So test such questions, and read what your model does with them.

### 10. A number is not proof

**Picture:** The answer names chunk seven. The list of the code has only four. The number seven falls off the track.

1. The answer names its chunks by number, so can the customer trust the number?
2. Not yet, because a model writes a number in the same way as each other word.
3. For example, it can name chunk seven, but you sent only four.
4. But your code knows exactly what it sent, because it has the list.
5. So print the sources from this list, and never from the text of the model.
6. And if the answer names a number that is not in the list, take it as a warning.

### 11. The full job: eight questions

**Picture:** The table of the smoke test: question, expected page, result. Then the last line of the terminal.

1. Does the whole bot work? Nina runs a smoke test, a fast run over a few known questions.
2. She has eight of them, and for each one she knows the page that must come back.
3. Seven are real questions of customers, and the last one is about the World Cup.
4. A miss on a real question means that the right chunk scored too low.
5. If the question about the World Cup finds a page, the minimum is too low.
6. In our run, all eight pass.
7. But a pass checks only the search, so Nina reads each answer too.

### 12. How many chunks fit

**Picture:** A glass box is the limit of one call. Four chunks lie in it with much room. With twenty chunks it is full, and the first blocks fall out.

1. Why does Nina send only four chunks?
2. A model reads tokens, small pieces of text, and a server has a limit for one call.
3. Four chunks need about eight hundred tokens, so they fit on each computer.
4. Twenty chunks need about four thousand, and this is the full limit of a small server.
5. Then the server can cut the prompt, and nobody gets a warning.
6. So raise the limit first, and send more chunks after that.

### 13. When to build such a bot

**Picture:** Three questions with an answer: a text of yours, one value of one customer, a few short pages.

1. When do you build a bot like this? Ask three questions.
2. Do the answers stand in long texts of yours, such as help pages, contracts or team notes?
3. Then use a search, and give the model the best chunks.
4. Is the answer one value of one customer, such as the amount of a bill?
5. Then ask the database, because no help page has this value.
6. Do you have only a few short pages?
7. Then put all of them into the prompt, and you need no search.

### 14. Dos and don’ts

**Picture:** Two columns, each line with its reason.

1. Four things help.
2. Give each chunk a number and the name of its page, because a person must find it.
3. Refuse in code first, because this works each time.
4. Use one exact sentence for each refusal, because then you can count them.
5. Test a question that is similar but has no answer, because models guess there.
6. And do not do these three things.
7. Do not print sources from the text of the model, because it can invent a number.
8. Do not send many chunks to a small server, because it can cut them.
9. Do not trust a passed search test alone, because the answer can still be wrong.

### 15. The whole picture, and your turn

**Picture:** The full track: question, search, gate, prompt, model, answer with sources. Under it, one task for the project of the viewer.

1. Look at the whole path one more time.
2. The search finds the chunks, and the minimum score stops a question with no good page.
3. The prompt gives the model rules, numbered chunks and the question.
4. The customer gets the answer, and the sources come from your own list.
5. Now open a bot or a search of your own.
6. Ask it one question that your pages do not answer, and read what it says.
7. Then find the place where your code prints the sources, and check where they come from.
