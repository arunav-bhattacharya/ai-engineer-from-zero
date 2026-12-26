# Review: how to improve a RAG bot: storyboard

**Claim:** Find the stage that lost the right text, repair only this stage, and prove it with the same questions.

**The idea:** The support bot of a bill app gives a wrong answer about a bank code. The team tried three repairs, and nothing helped. Kate follows the right text through the bot, finds the broken stage in the log, adds one repair, and proves it with thirty questions.

| Real thing | In the story |
|---|---|
| A wrong answer | The noise of the car |
| The stages: pages, search, answer | The parts of the car |
| Where is the right text? | When does the noise come? |
| The test with the same questions | The short drive after the repair |

## Where the comparison stops

1. The parts of a car stay the same. The pages, the users and the models of a bot change each month, so the test must run again. Step 4 says it.
2. The questions, the hit rate and the log on the screen are examples, and the notes say so.
3. The two studies are the Contextual Retrieval study of Anthropic (2024) and FinRAG-QA (2026).

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Three repairs, and still wrong |  | 41 s |
| 2 | Many ideas and no reason |  | 24 s |
| 3 | One noise, one part |  | 25 s |
| 4 | Each part gets its place |  | 31 s |
| 5 | The way of the right text |  | 30 s |
| 6 | Where is the right text? |  | 31 s |
| 7 | From the stage to the repair |  | 33 s |
| 8 | When the search is the wrong tool |  | 33 s |
| 9 | Two studies, two results |  | 29 s |
| 10 | One number for the search |  | 26 s |
| 11 | The full job: find the stage |  | 30 s |
| 12 | The full job: one repair |  | 27 s |
| 13 | The full job: prove it |  | 39 s |
| 14 | What do you do first? |  | 27 s |
| 15 | Dos and don’ts |  | 36 s |
| 16 | The whole picture, and your turn |  | 31 s |

Total: about 8:13.

### 1. Three repairs, and still wrong

**Picture:** A customer with a letter from the bank asks what a code means, and the phone gives a wrong answer. Behind the scene, three gears turn together: pages, search, AI model. A larger model, a new prompt and a second search come in, and it is still wrong: the gear in the middle has broken teeth. Then a new gear takes its place, and all turn.

1. A customer asks the support bot of your bill app: what does this bank code mean?
2. The bot searches your help pages, an AI model writes the answer, and the answer is wrong.
3. So your team pays for a larger model. The answer is still wrong.
4. Then you write a new prompt, and you add a second search step. It is still wrong.
5. Three weeks are gone, and nobody knows which part is broken.
6. You must repair a RAG bot: a bot that searches your pages, and then answers from them.
7. In this video, you find the broken part, you choose one repair, and you prove that it works.

### 2. Many ideas and no reason

**Picture:** Kate, an issue on GitHub with ideas of the team, and the log.

1. Kate is a developer, and now this bot is her job.
2. The issue on GitHub has many ideas: a larger model, a new prompt, smaller pieces of text.
3. Each idea helped some other team.
4. But no idea says what is broken in this bot.
5. So Kate does not start with a repair. She starts with one wrong answer.

### 3. One noise, one part

**Picture:** A car, a mechanic and one question: when does the noise come? The mechanic changes one part, and a short drive shows that the noise is gone.

1. Kate knows a better way from her car. One day, it made a loud noise.
2. The mechanic did not change every part. The first question was: when does the noise come?
3. It came only with the brakes.
4. So the mechanic looked at the brakes first, and one part there was worn.
5. One new part, one short drive, and the noise was gone.

### 4. Each part gets its place

**Picture:** A table: the noise is the wrong answer, the parts are the stages, the question of the mechanic is the question about the right text, the short drive is the test.

1. Now put the real parts in their places.
2. The noise is the wrong answer. It tells you that something is broken, but not where.
3. The parts of the car are the stages of the bot: the pages, the search and the answer.
4. The question of the mechanic is now: where is the right text?
5. The short drive is the test after the repair.
6. One thing is different: your pages and your model change each month, so you must test again.

### 5. The way of the right text

**Picture:** The chain of three boxes. A block, the right text, goes from the pages through the search into the prompt of the model, and the lamp gets green.

1. To find the place, follow the right text through the bot.
2. It starts in a help page. Your code cuts each page into chunks, short pieces, and saves them.
3. Then a question comes, and the search brings the chunks with the most similar meaning.
4. The best few go into the prompt, and the model writes an answer from them.
5. So the right text must go through three stages. If one stage loses it, the answer is wrong.

### 6. Where is the right text?

**Picture:** The same chain three times: the block is in no page, the block stops in the search, the block arrives and the answer is still wrong.

1. So ask this about each wrong answer: where is the right text?
2. Is it in no page, or did your code cut it in two? Then repair the pages or the chunks.
3. Is it in a page, but not in the prompt? Then the search lost it. Repair the search.
4. Is it in the prompt, and the answer is still wrong? Then repair the prompt or the model.
5. So one question gives you one stage, and you can leave the other two alone.

### 7. From the stage to the repair

**Picture:** A table with what you see in the log, and the repair that fits.

1. The stage gives you a short list of repairs.
2. The search misses an exact code? Add a search by words next to the search by meaning.
3. It finds the right text, but too low? Read the results again, and give them a new order.
4. A customer asks only: and on weekends? Then write a full question from the chat first.
5. The bot names a source that does not exist? Check each source in code.
6. Old and new facts come together? Delete the old chunks.

### 8. When the search is the wrong tool

**Picture:** A question that needs a count, five bills from the search, all bills in the database, and a query on the database.

1. Sometimes no stage is broken, because the question needs another tool.
2. A customer asks: how many of my bills are late?
3. The search brings a few bills, but a count needs all of them.
4. So the bot must ask the database, with a query that only reads the bills of this customer.
5. Or a customer sees a page that is only for staff. Do not write a rule into the prompt.
6. The search must check the rights first, so this page never comes to the model.

### 9. Two studies, two results

**Picture:** Two cards with the results of two studies, and one card with your own questions.

1. Now you know the stage, but does the repair help?
2. Take reranking: a model reads the results a second time, and gives them a better order.
3. One study says that it makes the results better.
4. Another study says that it makes the results worse, because the first search was already strong.
5. Both can be right, because their texts and their questions are different.
6. So the honest answer is: measure it with your own questions.

### 10. One number for the search

**Picture:** A table with questions, the page that has the answer, and a mark if the page is in the first four results. Then the count.

1. For this, you need a small test.
2. Take twenty to thirty real questions from the log.
3. Next to each question, write the name of the page that has the answer.
4. Then count: for how many questions is this page in the first four results?
5. This number has the name hit rate.
6. Change one thing, run the same questions again, and compare the two numbers.

### 11. The full job: find the stage

**Picture:** The list of the job with four questions, the log of one answer, and a simple text search over the pages.

1. Back to the bank code. Question one: where is the right text?
2. Kate opens the log of this answer: the question, the four chunks from the search, and the reply.
3. The bank code of the customer is in none of the four chunks.
4. Then she looks for the code in the pages, with a simple text search. One page has it.
5. So the text exists, but it never came to the model. The search is the broken stage.

### 12. The full job: one repair

**Picture:** Two lists of results, one by meaning and one by words. The right block is only in the second list, and in the new list it is first.

1. Question two: which repair fits?
2. This search compares only meaning, and a short code has almost no meaning.
3. A search by words is good at this, because it looks for exactly the same code.
4. Kate adds it, and she puts the two lists together. This is called hybrid search.
5. She does not change the prompt or the model. With only one change, she can see what it does.

### 13. The full job: prove it

**Picture:** The terminal with the hit rate before and after, the new question in the test, and the pull request.

1. Question three: does it help the other questions too?
2. Kate runs her thirty questions. The hit rate goes from nineteen of thirty to twenty-six.
3. Question four: how does this fault stay away? The question of the customer goes into the test.
4. She also asks the bot this question again, and now the answer is right.
5. Then she opens a pull request, a page on GitHub that shows her change.
6. It names the stage, the one repair and the two numbers, so a teammate can check it fast.
7. And the larger model? The team does not need it, so that cost goes away.

### 14. What do you do first?

**Picture:** Four cases with their answers.

1. When do you work in this way? Look at your case.
2. A user reports a wrong answer? Open its log, and ask where the right text is.
3. The bot is new, and nobody uses it? Write twenty questions yourself, and start with them.
4. A teammate wants a new technique? Ask which wrong answer it repairs.
5. The numbers are good enough? Then stop, because each new part costs time and money.

### 15. Dos and don’ts

**Picture:** Two columns, each rule with its reason.

1. A few rules keep your work short.
2. Save the question, the chunks and the answer in a log, or you cannot find the stage.
3. Change one thing at a time, so that you know what helped.
4. Put each repaired question into the test, because the same fault can come back.
5. Do not start with a larger model, because it cannot read a text that never came.
6. Do not trust one good answer, because the next question can still fail.
7. Do not choose a repair only from a study, because your texts are different.

### 16. The whole picture, and your turn

**Picture:** The chain with the right block at the end and a green lamp. Below: what to do now.

1. Look at the whole picture one more time.
2. The right text goes from a page, through the search, into the prompt, and then into the answer.
3. For a wrong answer, find the stage where the text got lost.
4. Choose one repair for this stage, and prove it with the same questions.
5. Now take one wrong answer of your own bot, and open its log.
6. Ask where the right text is, and write down one word: pages, search or answer.
