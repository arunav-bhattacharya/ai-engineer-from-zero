# Reranking: storyboard

**Claim:** Search fast first, then read a few texts with care, but the second step sees only what the first step found.

**The idea:** Sam runs the support bot of a bill app. The right help text is at place six, and the model gets only four. He puts a second step between the search and the prompt, tests it with twenty questions, writes two numbers into the pull request, and keeps the old order as plan B.

| Real thing | In the story |
|---|---|
| The question | The list for the job |
| A help text | A person who wants the job |
| The fast search | The quick look at two hundred CVs |
| The pool of twenty texts | The twenty people who come to a talk |
| The second step | The talk, with the list for the job and one person together |
| The four places in the prompt | The four jobs |

## Where the comparison stops

1. Sam can go back to the pile of CVs, but a reranker never sees a text outside its pool. Steps 4 and 10 say it.
2. Seconds, prices and the names bi-encoder and cross-encoder have no partner in the comparison. Their steps show the real thing.
3. All results come from a test with 20 texts and 20 questions that we wrote (BM25 of the course, nomic-embed-text, qwen3.5:4b as the judge). A cross-encoder was not run for this video; its speed is the number that its makers list.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The first page sounds right |  | 40 s |
| 2 | Place six in the log |  | 28 s |
| 3 | Two hundred CVs |  | 33 s |
| 4 | Each part gets its place |  | 31 s |
| 5 | Why the first order is rough |  | 35 s |
| 6 | Read both together |  | 29 s |
| 7 | Wide first, then small |  | 27 s |
| 8 | Does it really help? |  | 39 s |
| 9 | The price is time |  | 32 s |
| 10 | Not in the pool |  | 27 s |
| 11 | The full job: look first |  | 31 s |
| 12 | The full job: the place in the code |  | 29 s |
| 13 | The full job: two numbers |  | 30 s |
| 14 | When do you add it? |  | 25 s |
| 15 | Dos and don’ts |  | 33 s |
| 16 | The whole picture, and your turn |  | 31 s |

Total: about 8:21.

### 1. The first page sounds right

**Picture:** A pile of thick help pages, one behind the other, each with its title. The front page comes forward, and the bot answers from it. It turns to clay: a wrong reason. The page with the real reason is further back. At the name of the topic, each page moves up for a short look, and the right page goes to the front.

1. A customer asks your support bot: I agreed to pay forty dollars, but why did you take sixty?
2. The bot searches the help pages, and the first page in its list sounds right.
3. So an AI model tells the customer: you took back your permission to pay. That is wrong.
4. The page with the real reason is in the same list, but it is further down.
5. The search finds pages that sound like the question, and it cannot tell which one answers it.
6. You need reranking: a second step that reads these pages again and finds a better order.
7. In this video, you add this step, you test it, and you see when it cannot help.

### 2. Place six in the log

**Picture:** Sam, the terminal with the ordered list of twenty texts, and the line of code that cuts the list after four.

1. Sam is a developer, and this support bot is his work.
2. He opens the log of the search, and he sees twenty short help texts in their order.
3. The text about a wrong amount is at place six.
4. Then one line in the code cuts the list after four.
5. Sam could send all twenty texts to the model, but then each answer costs more.
6. And a model can miss a fact in the middle of a long text.

### 3. Two hundred CVs

**Picture:** An office with a pile of CVs. Sam looks at each one quickly and keeps twenty. Then he talks to the person at place six, and this person moves to place one.

1. Sam knows this problem. Last year, his team wanted four new developers.
2. Two hundred people sent a CV, a page about their work.
3. They wrote it before they knew this team.
4. Nobody has time for two hundred talks, so Sam looked at each CV for ten seconds and kept twenty.
5. Then he talked to each of the twenty, with the list for the job on the table.
6. The person at place six knew payments best, but the CV did not say it.
7. After the talks, this person was at place one.

### 4. Each part gets its place

**Picture:** A table: the quick look is the fast search, the talk is the second step, the twenty people are the pool, the four jobs are the places for the model.

1. Now put the real parts in their places.
2. The quick look is the fast search: it is rough, but it can go through thousands of texts.
3. The talk is the second step: it takes longer, but it brings the question and one text together.
4. The twenty people are the pool: the texts that the second step gets.
5. The four jobs are the four places for the model that writes the answer.
6. One thing is different: Sam can go back to the pile of CVs, but the second step cannot.

### 5. Why the first order is rough

**Picture:** Two boxes of glass. A help text goes through one of them before the question comes, the question goes through the other one, and two rows of numbers are compared.

1. Why is the right text only at place six? Look at how the fast search works.
2. One part counts equal words. The other part compares meaning, with vectors, long lists of numbers.
3. A model made the vector of each help text long before the question.
4. Now the question gets its own vector, and the search looks for the nearest ones.
5. This is fast, because the work on the texts is ready.
6. But neither part reads the question and the text together, so the order is rough.
7. A model that reads the two apart has the name bi-encoder. Bi means two.

### 6. Read both together

**Picture:** One box of glass. The question and one help text go in together, the numbers forty and sixty meet the words about the amount, and one number comes out.

1. The second step puts the question and one text into the same model, at the same time.
2. So it sees that forty and sixty fit the text: the amount is not the one that you approved.
3. The model gives one number for the two: how well does this text answer this question?
4. Such a model has the name cross-encoder, because it reads across both texts.
5. It needs the question, so it cannot do its work before. And it must run one time for each text.

### 7. Wide first, then small

**Picture:** A line of twenty blocks. The second step gives each one points, the block at place six moves to the front, and the first four go into a box of glass.

1. So you use both. The fast search goes through all texts, and it keeps twenty.
2. The second step reads these twenty with care, and it gives each one points.
3. Then the list gets a new order, and the right text moves from place six to place one.
4. Now the first four go to the model, and the right text is with them.
5. Rank means place, and re means again. So the name of this step is reranking.

### 8. Does it really help?

**Picture:** A table with the results before and after, and twenty small marks for the twenty questions.

1. Sam tests it with a small chat model on his computer, because it can also read both together.
2. The prompt has the question and one help text, and it says: give this text zero to ten points.
3. He asks the bot five times. No old answer has the right reason, but all five new ones have it.
4. Then he takes twenty questions, and he counts how often the right text is in the first four.
5. The fast search alone has it there thirteen times. With the second step, it is nineteen times.
6. But for one question, the right text falls from place one to place five.
7. So the second step can also be wrong.

### 9. The price is time

**Picture:** Bars for the time: the fast search, the chat model one text at a time, the chat model with one call. Then the two other kinds.

1. The second step starts only after the question comes, so your user waits for it.
2. The fast search takes less than a tenth of a second.
3. The chat model reads twenty texts, one at a time, and this takes about twenty seconds.
4. With all twenty texts in one call, it takes six seconds, and it is right eighteen times.
5. A small cross-encoder is much faster: its makers list one thousand eight hundred texts a second.
6. You can also rent one over the internet, but then your texts go to another company.

### 10. Not in the pool

**Picture:** The line of blocks and a tray of glass with only five places. The right block stays outside. The five blocks change their order, and none of them is right.

1. The second step has one hard limit: it reads only what the first step gives it.
2. Make the pool small, with only five texts. The right text at place six stays outside.
3. The second step puts the five in a new order, but none of them has the answer.
4. No error tells you this, and the model still gets four texts.
5. So look at the pool first. If the right text is not there, repair the search.

### 11. The full job: look first

**Picture:** The list of the job with four questions, the terminal with the pool, and the choice of the model.

1. Back to the work. Sam wants the right text in the first four places.
2. Question one: is the text in the pool? He prints the first twenty texts for this question.
3. It is there, at place six. So the search is good enough, but the order is not.
4. Question two: which model reads the twenty texts?
5. His customers write messages, and they do not wait at the screen, so six seconds are fine.
6. Sam takes the chat model that he already has, with all texts in one call.

### 12. The full job: the place in the code

**Picture:** The code of the bot: search, the new line, the prompt. Then the function that falls back to the old order.

1. Question three: where does the new step go? It goes between the search and the prompt.
2. The search now gives twenty texts, not four.
3. The new function gets the question and the twenty texts, and it gives back the best four.
4. Question four: what if the model is late, or its reply is broken?
5. Then the bot uses the old order of the fast search.
6. So the second step can make an answer better, but it can never stop an answer.

### 13. The full job: two numbers

**Picture:** The pull request with a table: right texts and time, before and after. The question of a teammate and the approval.

1. Now Sam runs the twenty questions two times: without the second step, and with it.
2. He opens a pull request, a page on GitHub that shows his change, with two numbers.
3. The first number is the questions with the right text: thirteen before, eighteen with one call.
4. The second number is the time: six seconds more for each answer.
5. A teammate asks: is this worth the wait? For messages, Sam says yes.
6. The change goes live, and the customer gets the right reason.

### 14. When do you add it?

**Picture:** Four cases with their answers.

1. When do you add a second step? Look where the right text is.
2. Not in the first twenty? Repair the search, because a new order does not help.
3. In the pool, but too low? This is the case for a reranker.
4. Already in the first four? Leave the second step out, and save the time.
5. And if your users wait in a chat, take a small cross-encoder, not a chat model.

### 15. Dos and don’ts

**Picture:** Two columns, each rule with its reason.

1. A few rules make this step safe.
2. Print the pool first, because the second step cannot find a lost text.
3. Test with your own questions, because sometimes the new order is worse.
4. Set a time limit and keep the old order, so that each user gets an answer.
5. Do not read the points as a percent, because they only put the texts in order.
6. Do not make the pool very large, because each text takes more time.
7. Do not send private texts to a rented model before your company says yes.

### 16. The whole picture, and your turn

**Picture:** The line of blocks, the box of the second step, and the box with four places. Below: what to do now.

1. Look at the whole picture one more time.
2. The fast search takes twenty texts from thousands, and the second step reads them again.
3. The best four go to the model, and it writes the answer.
4. Reranking gives you a better order, but only for the texts that the search found.
5. Now take ten real questions from your log, and print the first twenty texts for each one.
6. Count how often the right text is there, but not in the first four. A new order can repair these.
