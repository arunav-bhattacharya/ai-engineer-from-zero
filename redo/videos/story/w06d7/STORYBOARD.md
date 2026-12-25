# Review: how to improve a RAG bot: storyboard

**Claim:** Measure first, find the stage that failed, and repair only that stage.

**The idea:** In an interview, Kate gets one question: how do you improve a RAG bot that gives wrong answers? She does not list all repairs. She measures, and for each wrong answer she asks where the right text is. A mechanic works in the same way: he asks when the noise comes, and then he looks at one part. When studies disagree, she names both and measures on her own data.

| Real thing | In the story |
|---|---|
| The symptom of the bot | The noise of the car |
| The stage: docs, search or answer | The part of the car |
| The repair of one stage | The new brake pad |

## Where the comparison stops

1. The parts of a car stay the same. The docs, the users and the models of a bot change each month, so the test must run again. Step 4 says it.
2. The questions, the counts and the scores on the screen are examples, if the note says so.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One question in the interview | Both | 30 s |
| 2 | Measure first | Flat | 16 s |
| 3 | The search, step by step | Flat | 22 s |
| 4 | The answer, and the log | Flat | 20 s |
| 5 | Where is the right text? | Flat | 25 s |
| 6 | One noise, one part | 3D | 25 s |
| 7 | From the symptom to the repair | Flat | 23 s |
| 8 | Faults before the search | Flat | 13 s |
| 9 | Two studies disagree | Flat | 23 s |
| 10 | Three steps for an honest answer | Flat | 27 s |
| 11 | Older ideas in the prompt | Flat | 24 s |
| 12 | A lowest score, and a first test set | Flat | 20 s |
| 13 | A real source is not enough | Flat | 10 s |
| 14 | A count needs every row | Flat | 22 s |
| 15 | A framework and a cache | Flat | 28 s |
| 16 | Each technique has a price | Flat | 8 s |
| 17 | Kate chooses one repair | Both | 31 s |

Total: about 6:06.

### 1. One question in the interview

**Picture:** Kate at the table of the interviewer. The question. A RAG bot: docs, bot, model. Then a long list of repairs without an order.

1. Kate has a job interview, and she gets one question.
2. Your RAG bot gives wrong answers.
3. How do you improve it?
4. A RAG bot searches your docs, and a model answers from the pieces of text that it finds.
5. Kate knows many ways to repair such a bot.
6. But if she names them all, she only shows that she can remember a list.
7. How does she show that she can choose the right one?
8. Keep that question in mind.

### 2. Measure first

**Picture:** The log. Real questions come out of it, and each one gets the doc with its answer. Then the number to beat.

1. Kate starts with a measurement, and not with a repair.
2. She collects twenty to thirty real questions from the logs.
3. For each question, she notes the doc that holds the answer.
4. Now each later step has a number to beat.

### 3. The search, step by step

**Picture:** A follow-up becomes a full question. Docs with a lock go away. Two lists become one, and a second model sorts it.

1. Then she walks through the search.
2. The bot turns a follow-up into a full question.
3. It keeps only the docs that this user can see.
4. It searches wide, by keywords and by meaning, and it joins the two lists.
5. If the numbers support it, a second model sorts the results again.
6. This is called reranking.

### 4. The answer, and the log

**Picture:** The answer step: refuse, name the source, check it in code, log. At the right the whole list grows.

1. Last comes the answer.
2. The bot refuses when nothing fits.
3. If not, it answers and names its sources, and code checks that these sources exist.
4. It also logs every step.
5. Say these steps aloud until you need no notes.
6. Measure first, and measure again after every change.

### 5. Where is the right text?

**Picture:** One wrong answer and one question. Three ways: write the doc, repair the search, repair the answer step.

1. Now Kate gets one wrong answer.
2. Before she changes any code, she asks a single question: where is the right text?
3. Three answers are possible.
4. If no doc has the text, she writes the doc.
5. If a doc has it, but the search did not bring it to the model, she repairs the search.
6. If the model had it and still failed, she repairs the answer step.

### 6. One noise, one part

**Picture:** A car workshop. Kate and the mechanic. The noise comes only at the brakes, so he looks at the brakes first.

1. Kate knows this way of work from her own car.
2. One day the car made a loud noise, so she drove it to a mechanic.
3. He did not change every part of the car.
4. He asked one question: when does the noise come?
5. It came only when Kate used the brakes.
6. So he looked at the brakes first, and he found a worn brake pad.

### 7. From the symptom to the repair

**Picture:** A table that fills: symptom, stage, repair. Three rows from the page.

1. In the bot, the symptom is the noise, and the stage is the part.
2. Then the symptom points to the repair.
3. The bot misses an exact error code?
4. Add a keyword search.
5. The right text comes only in place eight?
6. Search wider, and rerank.
7. The bot invents sources?
8. Check them in code.

### 8. Faults before the search

**Picture:** An index with an old page, an answer that is cut across two pieces, and a page that nobody wrote.

1. Some faults start before the search runs.
2. An old page can still be in the index, or an answer can sit across two pieces.
3. No search can find a page that nobody wrote.

### 9. Two studies disagree

**Picture:** The question of the interviewer. Then two studies side by side: one with fewer failures, one with a worse result.

1. The interviewer goes on with the next question.
2. Does reranking help every search?
3. Pause, and make a guess.
4. What is the honest answer?
5. The honest answer is that it depends on your data.
6. One study, from Anthropic, saw that reranking cut the failures of the search.
7. Another study saw that reranking hurt a search that was already strong.

### 10. Three steps for an honest answer

**Picture:** Name both, say what differs, measure. Below it her own questions run two times, with reranking and without it.

1. Kate does not choose the study that she likes.
2. She names both results.
3. She says what differs between them: here, how strong the first search was.
4. Then she says how she measures it.
5. She runs her own questions with reranking and without it, and she compares the scores.
6. The same three steps work for every topic where experts disagree.
7. Name both results, say what differs, and say how you measure it.

### 11. Older ideas in the prompt

**Picture:** A long prompt: sources with ids, the refusal sentence, the question at the end. The middle gets less attention.

1. Kate also explains why her fixes work, because each one uses an older idea.
2. From the lessons on prompts, she takes the source ids.
3. She also takes one exact sentence for a refusal.
4. Code can find that sentence, because it never changes.
5. And a model gives less attention to text in the middle of a long prompt.
6. That is one reason to rerank.

### 12. A lowest score, and a first test set

**Picture:** Search results on a scale with a lowest score. Then the log gives the questions of the test set.

1. From the first RAG lessons, she takes a lowest score for the search.
2. Below that score, the bot refuses.
3. Her work also helps with the next step, the evals.
4. An eval is a repeatable test for an AI feature.
5. The questions in her log become the start of a test set.

### 13. A real source is not enough

**Picture:** The answer and its source. Code finds the id. Only an eval compares the claim with the text.

1. One limit stays.
2. Code can check that a source exists.
3. It takes an eval to check that the source supports the answer.

### 14. A count needs every row

**Picture:** All bills as a table. The search takes four of them. A database query counts all, with walls around it.

1. Some questions need another tool.
2. A user asks how many bills are overdue.
3. The search brings back a few rows, but a count needs every row.
4. So the bot needs a database query.
5. The model writes that query, and code puts walls around it.
6. It can only read, and it has a limit on rows and time.

### 15. A framework and a cache

**Picture:** Two bars for the code, the hidden choices. Then the cache with its three checks.

1. The second tool is a framework.
2. It saves about half of the code, but it hides choices, such as how many pieces the model reads.
3. Kate checks these choices before she uses it.
4. The third is a cache, a store of earlier answers.
5. An old answer is safe only when three things are true.
6. The question is close enough.
7. The reader has the same rights.
8. And each source is still current.

### 16. Each technique has a price

**Picture:** Parts come onto a line one by one, and time and cost grow. Only a failure opens the door for the next part.

1. Each new technique adds time, cost and parts.
2. Add one only when a failure asks for it.

### 17. Kate chooses one repair

**Picture:** The interview again. The short answer of Kate as a list, then the lab.

1. Kate does not list every fix.
2. She shows how she chooses one.
3. Measure first, on real questions.
4. For each wrong answer, ask where the right text is, because that names the stage to repair.
5. When studies disagree, name both, and measure on your own data.
6. And add a new technique only for a failure that you saw.
7. Now go to the lab on the page.
8. Rebuild the core of the search from memory, and run the check until all nine tests pass.
