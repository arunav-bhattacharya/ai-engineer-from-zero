# System design: RAG chatbot at scale: storyboard

**Claim:** Plan the time, say each number as an assumption, put the permission filter inside the search, and plan for each part that fails.

**The idea:** A support bot takes the texts of a stranger into an answer. Zoe designs the bot in fifty minutes: questions, numbers, the path of one message with the filter inside the search, one deep part, and failures. The comparison comes one time: a shop where she collects her parcels.

| Real thing | In the story |
|---|---|
| The shelves in the back | The index |
| The clerk who checks the card | The search with its filter |
| The counter | The text that the model reads |
| A sign on the wall | A rule in the prompt |

## Where the comparison stops

1. The parcel shop is in step 3, and step 4 gives each part its place. All other steps show software.
2. A clerk can read a name wrong. A filter in code compares it exactly.
3. Traffic, prices and texts are example numbers (w14/capacity.py, filter_demo.py, cache_trap.py, guard_cost.py).

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The bill of a stranger |  | 35 s |
| 2 | Fifty minutes, one empty page |  | 31 s |
| 3 | The parcel shop |  | 24 s |
| 4 | What each part means |  | 22 s |
| 5 | A plan for fifty minutes |  | 27 s |
| 6 | Questions first |  | 31 s |
| 7 | Say the numbers out loud |  | 31 s |
| 8 | What it costs |  | 29 s |
| 9 | The path of one message |  | 29 s |
| 10 | The filter goes inside the search |  | 34 s |
| 11 | Go deep on one part |  | 29 s |
| 12 | A wrong answer, very fast |  | 33 s |
| 13 | The provider is down |  | 31 s |
| 14 | A cheap check first |  | 32 s |
| 15 | Which design do you need? |  | 27 s |
| 16 | Dos and don’ts |  | 34 s |
| 17 | The whole picture, and your turn |  | 27 s |

Total: about 8:25.

### 1. The bill of a stranger

**Picture:** A customer with a phone. At the right, a floor with eight solid text blocks: blue ones are of this customer, the others are of another customer. Three blocks jump into the answer tray, and two of them are of the other customer: they turn to clay. At the name of the topic, a solid filter stands in front of the texts, and only blue blocks pass.

1. A customer asks your support bot: when does my automatic payment run?
2. The bot searches its texts, and it takes the three that fit the question best.
3. But two of these texts belong to another customer.
4. The model reads all three, and the payment dates of a stranger go into the answer.
5. Your tests did not show this, because they had only one customer.
6. This lesson is about system design: a chatbot that searches texts for a million chats a day.
7. You plan your time, say the numbers out loud, put the filter in its place, and plan for failures.

### 2. Fifty minutes, one empty page

**Picture:** Zoe at the left. The task on a card. Three solid blocks: search, model, answer, and the name RAG. Under them, the question.

1. Zoe is a developer, and today she must design this bot in fifty minutes.
2. It is an interview, but you get the same task when your team starts a new bot.
3. The idea has a short name, RAG: first search the texts, and then let the model answer from them.
4. Three boxes are easy to draw.
5. But who may read which text, what does it cost, and what happens when a part fails?
6. Her design must answer all three, and the first one is the reason for the leak.

### 3. The parcel shop

**Picture:** The parcel shop: the shelves in the back, the clerk at the counter, and Zoe with her card. Then only her parcels stand on the counter.

1. Zoe knows the correct place for this check from the shop where she collects her parcels.
2. The shelves in the back hold the parcels of many people.
3. Zoe shows her card, and the clerk brings only the parcels with her name.
4. So the parcel of a stranger never comes to the counter.
5. A sign with the words, please take only your own, is much weaker.

### 4. What each part means

**Picture:** A table with four rows: in the shop, in the bot.

1. The shelves are the index: the place with all the texts, cut into small pieces.
2. The clerk is the search, and he checks the name before he takes a thing.
3. The counter is the text that the model reads: only this can go into an answer.
4. And the sign is a rule in the prompt: the model can ignore it.

### 5. A plan for fifty minutes

**Picture:** Six solid blocks in one row, each as wide as its minutes: seven, five, ten, fifteen, eight, five.

1. Many people draw boxes at once, and then the time is over before they talk about failures.
2. So Zoe makes a plan first.
3. Seven minutes for questions and numbers.
4. Five minutes for the task: what does the model do, and what stays normal code?
5. Ten minutes for the path of one message, and fifteen for the one part that decides the quality.
6. Eight minutes for failures, and five for a short close.

### 6. Questions first

**Picture:** Four questions as cards. Next to each one, what it changes in the design.

1. Zoe asks before she draws, because each answer changes the design.
2. Does the bot only answer, or can it also move money? If it moves money, a person must say yes.
3. How fast must the first word come? That decides how many steps you can have.
4. Which private data can come in? Card numbers must not go into the prompt or the log.
5. And how much text is there? A small amount needs no search at all.
6. Then you put all of it into one prompt.

### 7. Say the numbers out loud

**Picture:** The calculation as four solid blocks: one million chats, four turns, calls each second, the peak. Under them, the real output of the script.

1. Now the numbers, and Zoe says each one as an assumption.
2. One million chats a day, with four turns in each chat: this is four million calls to the model.
3. A day has eighty-six thousand seconds, so this is about forty-six calls each second.
4. Already this is eight times more text than the first limit of our example provider permits.
5. And at the busiest time, she plans for three times as many, about a hundred forty.
6. So she must ask for a higher limit before the first customer comes.

### 8. What it costs

**Picture:** Three solid columns: sixty thousand dollars a day, about forty-five thousand, about fifteen and a half thousand.

1. Next, the price: with our example prices, the simple design costs sixty thousand dollars a day.
2. The start of each prompt is always the same, so the provider can keep it in a cache.
3. This brings the price to about forty-five thousand.
4. Then a router, a small step before the model, sends seven of ten questions to a cheaper model.
5. Now it is about fifteen and a half thousand dollars a day.
6. So two decisions make it almost four times cheaper.

### 9. The path of one message

**Picture:** Six solid blocks on one track: sign-in, router, search, ranking, model, check. A small message block moves over them.

1. Now Zoe draws the path of one message.
2. First, the service finds out who the customer is.
3. The router chooses the small model or the large one.
4. Then comes the search, and a second model ranks the results again.
5. The model writes the answer from the best texts, and it names its sources.
6. A last check reads the answer before the customer sees it.
7. And beside this path, a worker brings each changed document into the index.

### 10. The filter goes inside the search

**Picture:** Eight solid text blocks in a row by similarity. Three ways: no filter, filter after the search, filter inside the search. The real output of the script.

1. Where on this path does the permission check go? Make a guess.
2. We tested three places with eight small texts of two customers.
3. Without a filter, the model reads two texts of a stranger.
4. With a filter after the search, only one of three texts is left, and the answer is weak.
5. With the filter inside the search, all three texts belong to this customer.
6. For this, each text holds the id of its customer, and the search gets the id from the login.
7. Text that the model never reads cannot go into an answer.

### 11. Go deep on one part

**Picture:** A funnel of solid blocks: two lists, fifty results, five results. Under it, the measure.

1. The interviewer says: explain one part in depth.
2. Zoe picks the search, because without the correct text, no prompt can save the answer.
3. She searches in two ways, by the same words and by the same meaning, and she merges the two lists.
4. Then the second model ranks the best fifty again, and it keeps five.
5. Her measure is simple: for how many test questions is the correct text in the results?
6. She improves this number first, and only then the prompt.

### 12. A wrong answer, very fast

**Picture:** Two question blocks: turn on, turn off. A cache in the middle that gives the same answer to both. The real output.

1. One idea to save money is a cache of old answers.
2. A new question comes, it looks like an old one, and the old answer goes out again.
3. But turn on and turn off look almost the same.
4. In our small example, a customer wants to turn a payment off, and gets the steps to turn it on.
5. So use such a cache only for a few general questions that you tested, and never for private data.
6. The cache for the start of the prompt is different: there, the model still writes each answer.

### 13. The provider is down

**Picture:** A chain of four solid blocks: try again, second provider, search results, a person. The first ones turn to clay one after the other.

1. Then the interviewer asks: the provider of your model is down, so what does the customer get?
2. First, the service tries again a few times, and each time it waits a little longer.
3. If the failures go on, it stops these calls, and it goes to a second provider.
4. If this one fails too, the customer gets the search results: the same filter, but no model.
5. And a person can always take over.
6. Each step is worse than the one before, but the customer never gets an empty page.

### 14. A cheap check first

**Picture:** Two rows: a judge for each answer, or a cheap check first and the judge only for one of ten. Time and money as solid columns.

1. An answer can also be wrong, so a judge, one more model, can read each answer.
2. In our example, this adds six hundred milliseconds, and sixteen hundred dollars each day.
3. So a cheap check looks at each answer first: does it use the words of the sources?
4. Only one answer of ten looks strange, and only this one goes to the judge.
5. Now both checks take eighty milliseconds on average, and the judge costs a tenth of the money.
6. A delivery company, DoorDash, built its support bot in this way.

### 15. Which design do you need?

**Picture:** Three rows as a decision: little text, private text, an answer about money.

1. Before you build all this, ask three questions.
2. Is there little text, less than about five hundred pages?
3. Then put all of it into one prompt with a cache, and skip the search.
4. Does the correct answer depend on the customer?
5. Then the filter goes inside the search.
6. Can a wrong answer cost money, or hurt a person?
7. Then add a check, and keep a way to a person.

### 16. Dos and don’ts

**Picture:** Two cards with a list each.

1. Do these four things.
2. Ask first, and draw second.
3. Say each number as an assumption, so that others can correct it.
4. Test with two customers, because one customer never shows a leak.
5. Say what you give up: each good choice has a price.
6. And do not do these three things.
7. Do not trust a sentence in the prompt with private data.
8. Do not go deep on each part, because then no time is left for failures.
9. Do not stop at the boxes: say how you measure that the bot is good.

### 17. The whole picture, and your turn

**Picture:** The full design as solid blocks: ask, count, draw, go deep, break it. Under it, one task for the viewer.

1. So the stranger from the start stays out, because the filter is inside the search.
2. Zoe asks, she counts, and she draws the path of one message.
3. She goes deep on the search, and then she breaks her own design.
4. Now take a chatbot that you know, or our support bot.
5. Set a clock to ten minutes, and draw the path of one message.
6. Mark the place where the bot checks who may read what.
