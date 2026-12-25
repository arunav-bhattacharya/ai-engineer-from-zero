# Reranking: storyboard

**Claim:** Search fast first, then read a few texts with care, but the second step sees only what the first step found.

**The idea:** The support bot of Emma's bill app does not know why her payment came back, although the right help text exists. The search put it at place six, and the model reads only four texts. Emma knows this problem: for her second café she needs four waiters, and two hundred people send a CV. A quick look keeps twenty, and a talk with each of the twenty makes a new order.

| Real thing | In the story |
|---|---|
| The question | The job sheet of Emma |
| A help text | A person who wants the job |
| The numbers of a text, made before the question | The CV, written before the person knew this café |
| The fast search | The quick look at two hundred CVs |
| The pool of twenty texts | The twenty people who come to a talk |
| The second step (cross-encoder or chat model) | The talk, with the job sheet and one person together |
| The four places in the prompt | The four jobs |

## Where the comparison stops

1. Prices, seconds and the names bi-encoder and cross-encoder have no partner in the café. They are shown flat.
2. Emma can go back to the pile of CVs, but a reranker never sees a text outside its pool. Step 16 says it.
3. All numbers come from a test with 20 texts and 20 questions that we wrote (BM25 of the course, nomic-embed-text, qwen3.5:4b as the judge). A cross-encoder was not run for this video.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A vague answer | Software | 29 s |
| 2 | Place six | Flat | 26 s |
| 3 | Why the order is rough | Flat | 29 s |
| 4 | Why not all twenty? | Flat | 27 s |
| 5 | Two hundred CVs | Café | 24 s |
| 6 | The quick look | Café | 26 s |
| 7 | The talk | Café | 24 s |
| 8 | A new order | Café | 21 s |
| 9 | The same in search | Both | 29 s |
| 10 | Two ways to read | Flat | 32 s |
| 11 | Emma's question again | Software | 29 s |
| 12 | Twenty questions | Flat | 26 s |
| 13 | The price is time | Flat | 28 s |
| 14 | Three kinds of second step | Flat | 29 s |
| 15 | Points are not percent | Flat | 25 s |
| 16 | Not in the pool | Both | 29 s |
| 17 | When to leave it out | Flat | 26 s |
| 18 | Try it | Both | 26 s |

Total: about 8:03.

### 1. A vague answer

**Picture:** Emma with her phone. The bill in the app: agreed 40 dollars, tried 60 dollars, sent back. Then the chat: her text and the real answer of the bot. At the right, the help page with the text that fits.

1. Emma has a small café, and she pays its electricity bill with an app.
2. She agreed to forty dollars, but the app tried to take sixty.
3. So the bank sent the payment back.
4. Emma tells the support bot what happened.
5. The bot says: this error does not match any of your help texts.
6. But the help pages have a text for exactly this case.
7. We asked a small model five times, and no answer had the right reason.

### 2. Place six

**Picture:** Twenty small text cards in a row, in the order of the search. A line after place four. The right card stands at place six. The model reads four cards.

1. The app has twenty short help texts, one for each reason of the bank.
2. A search puts them in order, and the model reads only the first four.
3. The right text is at place six.
4. It says: the amount is not the one that you approved.
5. So the search found the text, but the model never saw it.
6. For the model, place six is the same as not found.

### 3. Why the order is rough

**Picture:** Before the question: each text turns into a row of numbers. Then the question of Emma turns into its own row. The search compares the two rows. The two texts stay apart, with a wall between them.

1. This search is fast, because most of its work is ready before a question comes.
2. One day, a model turned each help text into a list of numbers.
3. On that day, nobody knew the question of Emma.
4. Now her question also becomes a list of numbers, and the search compares the lists.
5. But no part of the search reads the question and a text together.
6. So the order is rough, and a good text can land some places too low.

### 4. Why not all twenty?

**Picture:** The row of twenty cards from step 2. All twenty go to the model for a moment. Then the row grows into many long pages, and the prompt becomes a tall pile with the right text in the middle, grey. At the end only four empty places stay, with a question mark over them.

1. The simple repair is to give the model all twenty texts.
2. That is possible for twenty short texts, but a real help center has thousands of long ones.
3. Each text costs money and time, and a model can miss a fact in the middle of a long prompt.
4. So the model must get only a few texts, and they must be the right ones.
5. Who can read each text with care, when a search has thousands of texts?

### 5. Two hundred CVs

**Picture:** The new café of Emma with chairs on the tables. A job sheet: 4 waiters. Then a pile of 200 CVs on the counter. A sum: 200 talks of half an hour are 100 hours.

1. Emma knows a problem like this from her own work.
2. She opens a second café, and she needs four waiters.
3. Two hundred people send a CV, a page about their work.
4. They wrote this page before they knew her café.
5. A talk with one person takes half an hour.
6. So two hundred talks take one hundred hours, and Emma does not have them.

### 6. The quick look

**Picture:** Emma at the counter with the pile. She looks at each CV for ten seconds. Twenty go to a small pile, in order. The CV at place six: kiosk in a train station.

1. So she looks at each CV for only ten seconds.
2. After about half an hour, she has seen all two hundred.
3. She keeps the twenty that look best, and she puts them in order.
4. First are the people who write that they worked in a café.
5. At place six is a man, and his CV says: kiosk in a train station.
6. This order is rough, because ten seconds are short.

### 7. The talk

**Picture:** Emma and the man at a table. Between them the job sheet: early shift, many guests, coffee. What he tells: 200 guests before 8 o'clock.

1. Then Emma talks to the twenty people, one at a time.
2. The sheet with the exact job is on the table: early shift, many guests, good coffee.
3. She asks each person about this job.
4. The man from the kiosk served two hundred people each day before eight o'clock.
5. His CV did not say that.
6. Only the talk brings the job and the person together.

### 8. A new order

**Picture:** The list of twenty with points. The man goes from place six to place one. The line after place four. A sum: 20 talks are 10 hours.

1. After each talk, Emma writes points from zero to ten.
2. The man from the kiosk gets nine points, and he moves from place six to place one.
3. Some people from the top get only two points, so they move down.
4. The best four get the jobs.
5. Twenty talks took ten hours, not one hundred.

### 9. The same in search

**Picture:** Two columns, the café at the left and the search at the right. The job sheet and the question, the CV and the help text, the quick look and the fast search, the talk and the second step, the four jobs and the four texts for the model.

1. A search for your bot can work in the same two steps.
2. The job sheet is the question, and each person is a help text.
3. The quick look is the fast search, and it keeps about twenty texts.
4. The talk is the second step: a model reads the question and one text together.
5. The four jobs are the four texts that the chat model gets.
6. The name of the second step is reranking: rank means place, and re means again.

### 10. Two ways to read

**Picture:** At the left two small models: one reads the question, one reads the text, and two rows of numbers meet. At the right one model reads both, with lines from 60 dollars to the amount.

1. The two steps use two kinds of model.
2. In the fast step, the model reads the question alone, and each text alone.
3. Its name is bi-encoder: bi means two, for the two separate texts.
4. In the second step, the model reads the question and one text at the same time.
5. So the words forty and sixty can meet the words: the amount is not the one.
6. Its name is cross-encoder, because it reads across both texts.
7. It gives one number: how well this text answers this question.

### 11. Emma's question again

**Picture:** The twenty texts with their real points. The right text goes from place six to place one. The chat with the real new answer.

1. We ran a second step on the question of Emma.
2. A chat model can also do this work, so we used a small one on our computer.
3. It read each of the twenty texts together with her question, and it gave points.
4. The right text got nine points, and it moved from place six to place one.
5. Now the bot says: the amount or the date is not the one that you approved.
6. All five answers had the right reason.

### 12. Twenty questions

**Picture:** Twenty small fields in two rows, one for each question. Before: 13 are full. After: 19 are full. One field that was full is empty now.

1. One question proves little, so we tried twenty.
2. We counted how often the right text was in the first four.
3. The fast search alone was right thirteen times.
4. With the second step, it was right nineteen times.
5. But one question got worse: its right text fell from place one to place five.
6. The small model gave four other texts more points, so a second step can also be wrong.

### 13. The price is time

**Picture:** Two bars for the time. Then one card: a small cross-encoder gives one number, and 1,800 texts in one second. (The card of the rented one and its price go away.)

1. The second step can start only after the question comes, so your user waits for it.
2. Our fast search took less than one tenth of a second.
3. Our chat model read twenty texts, one at a time, and that took about twenty seconds.
4. This is too long for a chat.
5. A cross-encoder is much smaller, and it gives only one number.
6. The makers of a small one list one thousand eight hundred texts in one second.

### 14. Three kinds of second step

**Picture:** A table with three rows that fills with the voice: the chat model, a small cross-encoder, a rented one. Columns: what you need, how long it takes, where the texts go. No names and no prices on the screen.

1. You can choose from three kinds of second step.
2. The first kind is the chat model that you already have: nothing new to install, but slow.
3. The second kind is a small cross-encoder on your own computer.
4. The third kind is a rented one: another company runs it, and it gets your texts.
5. Each company says that its own model is the best.
6. So try two of them with your own questions, and keep the one that finds more.

### 15. Points are not percent

**Picture:** The new order of Emma's question with the real points: R11 has nine, R24 has eight. Card R24 opens: Paid two times. A sign '8 of 10 = 80 %' is crossed out. Then the question of the salary: its right text has two points.

1. Be careful with the points: they are not a percent.
2. For Emma's question, a text about a double payment got eight points, and it is wrong.
3. For a question about a late salary, the right text got only two points.
4. So points can put the texts of one question in order, but they do not prove an answer.
5. Now the second step is chosen, but one thing can still stop it.

### 16. Not in the pool

**Picture:** The list with a line after place five. The right text at place six is outside. The second step sorts the five and cannot take it.

1. The second step has one hard limit: it reads only the texts that the first step gives it.
2. This group of texts is the pool.
3. If our pool has only five texts, the right text at place six stays outside.
4. Then the best second step cannot help, because it never sees that text.
5. Emma can go back to the big pile, but a reranker cannot.
6. So make the pool wide, for example twenty texts, and look at it first.

### 17. When to leave it out

**Picture:** The two rows of twenty fields from step 'Twenty questions'. The nine fields that had place one before light up. One of them moves down to place five. At the right two small cards: one study with worse results, one study with fewer misses.

1. A second step does not always help.
2. If the right text is already at place one, it can only stay there or fall.
3. That happened to one of our twenty questions.
4. One study of bank reports got worse results, because its first search was already strong.
5. Another study got fewer misses with a second step.
6. So nobody can tell you the answer: you must count it with your own questions.

### 18. Try it

**Picture:** A list with four things to do. At the right the full way: question, fast search, pool, second step, four texts, model.

1. Take ten real questions of your users, and print the first twenty texts for each one.
2. If the right text is not there, repair the search first.
3. If it is there, but too low, add a second step.
4. Then count the right answers with it and without it.
5. And if the second step fails or is late, use the order of the first step.
6. So your user always gets an answer.
