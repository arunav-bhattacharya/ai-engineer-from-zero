# System design: RAG chatbot at scale: storyboard

**Claim:** Plan the fifty minutes, say each number as an assumption, and put the permission filter inside the search.

**The idea:** Zoe must design a support chatbot for one million conversations a day, in fifty minutes. She plans the time, asks questions, counts, draws the path of a message, goes deep on the search, and then breaks her own design. The permission check works like the clerk in a parcel shop: only the parcels with her name come over the counter.

| Real thing | In the story |
|---|---|
| The index | The shelves in the back |
| The search with its filter | The clerk |
| The texts that the model reads | What comes over the counter |
| The customer id | The card |

## Where the comparison stops

1. A clerk can read a name wrong. A filter in code compares it exactly. Step 8 says it.
2. The traffic, the price and the texts are example numbers of the lesson.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Fifty minutes, one empty page | 3D | 26 s |
| 2 | A plan for the time | Flat | 27 s |
| 3 | The usual faults | Flat | 18 s |
| 4 | Questions, then the math | Flat | 24 s |
| 5 | What it costs | Flat | 30 s |
| 6 | Where does the check go? | Flat | 19 s |
| 7 | The filter goes inside | Flat | 24 s |
| 8 | The clerk at the counter | 3D | 32 s |
| 9 | The work behind the scenes | Flat | 15 s |
| 10 | One part in depth | Flat | 22 s |
| 11 | A wrong answer, very fast | Flat | 30 s |
| 12 | The provider is down | Flat | 25 s |
| 13 | A cheap check first | Flat | 23 s |
| 14 | Two real systems | Flat | 23 s |
| 15 | Three lines at the end | Flat | 16 s |
| 16 | Fifty minutes, well spent | 3D | 27 s |

Total: about 6:21.

### 1. Fifty minutes, one empty page

**Picture:** The room for interviews. Zoe stands at the table, and the board is empty. The task is on the right.

1. Zoe sits in a system design round.
2. The interviewer wants a support chatbot for a bill-pay product.
3. It must handle one million conversations a day.
4. Zoe has fifty minutes and an empty page.
5. Many candidates start to draw boxes at once.
6. Then the clock runs out before they talk about failures or tests.
7. So how does she spend these fifty minutes?
8. Keep that question in mind.

### 2. A plan for the time

**Picture:** A time bar of fifty minutes. Each part comes in at its word, with its minutes.

1. Zoe plans her time before she draws anything.
2. About seven minutes go to questions, and five more to the task.
3. She decides what the model does, and what stays plain code.
4. For ten minutes, she draws the path of a message.
5. Then she spends fifteen minutes on the one part that decides success.
6. After that, she tests her design against failures.
7. The last five minutes are for a short close.

### 3. The usual faults

**Picture:** Two time bars: with a plan, and without a plan. Two faults in red.

1. The plan protects her from the usual faults.
2. One fault is to trust the model as a source of truth.
3. Another one is to have no plan for evals, the repeatable tests that score the answers.
4. Give each part its minutes, or the first part takes them all.

### 4. Questions, then the math

**Picture:** The questions of Zoe on the left, and the sum for the calls on the right.

1. Zoe's first question is simple.
2. Does the bot only answer, or can it also move money?
3. Then she asks about languages, speed, budget and private data.
4. Each answer changes the design.
5. Now she does the math out loud.
6. She assumes four turns in a conversation, and she says that this is an assumption.
7. That gives about forty-six model calls each second.

### 5. What it costs

**Picture:** Two bars for the price of one day, and one cached prompt that needs no search.

1. Next comes the price.
2. With no cache, the sample numbers give sixty thousand dollars a day.
3. With a cache, and a small model for most turns, it is about fifteen and a half thousand.
4. One more number can change everything.
5. If all the help texts are under about five hundred pages, they can fit in one cached prompt.
6. Then the bot perhaps needs no search at all.
7. Say each number as an assumption, and then do the math out loud.

### 6. Where does the check go?

**Picture:** The path of a question: service, search, model. Three places with a question mark.

1. A customer asks a question, and the service checks who that customer is.
2. Then the bot searches the documents, and the model writes an answer.
3. The index holds texts of many customers.
4. Pause, and make a guess.
5. Where must the bot check what this customer may see?

### 7. The filter goes inside

**Picture:** Eight texts of two customers. The filter inside the search leaves three good texts, the late filter leaves one.

1. The check goes inside the search itself.
2. The search returns only texts that this customer may read.
3. The model never sees the other texts, so it cannot leak them.
4. A line in the prompt is not enough, because the model can ignore it.
5. A check after the search is also weak.
6. In our small example, it left only one useful text out of three.

### 8. The clerk at the counter

**Picture:** A shop for parcels. The clerk stands between Zoe and the shelves, and brings only her parcels.

1. Zoe knows this rule from the shop where she collects her parcels.
2. The shelves in the back hold the parcels of many people.
3. First, she shows her card at the counter.
4. Then the clerk goes to the shelves, and takes only the parcels with her name.
5. The shelves are the index, and the clerk is the search with its filter.
6. What comes over the counter is all that the model can read.
7. But a clerk can read a name wrong, and a filter in code compares it exactly.

### 9. The work behind the scenes

**Picture:** Below the path of the message, a changed document goes through a queue and a worker into the index.

1. Zoe also draws the work that runs offline.
2. When a document changes, a worker puts the new version into the index.
3. Tests with known answers run on every change.
4. Put the permission filter inside the search.

### 10. One part in depth

**Picture:** Two searches, one merged list, fifty results, then five.

1. The interviewer now asks Zoe to explain one part in depth.
2. She picks the search, because it decides the quality of a support bot.
3. She cuts the documents at their headings.
4. She searches by words and by meaning, and she merges the two lists.
5. Then a second model ranks the best fifty results again, and it keeps five.

### 11. A wrong answer, very fast

**Picture:** The measure for the search, then the cache with two questions that look equal.

1. Then she names her measure.
2. For how many test questions does the right text arrive in the results?
3. If it does not arrive, no prompt can save the answer.
4. She also warns about one kind of cache.
5. It reuses an old answer when a new question seems to mean the same.
6. But "turn on AutoPay" and "turn off AutoPay" look almost equal.
7. In our example, the wrong steps came back, very fast.
8. Measure the search before you touch the prompt.

### 12. The provider is down

**Picture:** A ladder of five steps. Each step stands below the step before it.

1. Then the interviewer turns off the model provider.
2. What does the customer get now?
3. First, the service tries again a few times, with random waits.
4. If the failures go on, it stops its calls to that provider for a while.
5. It tries a second provider.
6. If that fails, the customer still gets the search results.
7. And a customer can always reach a person.

### 13. A cheap check first

**Picture:** All answers go through a cheap check, and only the flagged ones go to the judge.

1. Answers can also be wrong.
2. A second model can judge each answer, but that costs time and money.
3. DoorDash used two steps.
4. A cheap check looked at every answer, and the judge saw only the suspicious ones.
5. The company reported ninety percent fewer hallucinations, the false statements of a model.
6. Plan the failure, and always keep a way to a person.

### 14. Two real systems

**Picture:** Two cards with the choice and the result of each company.

1. At the end, Zoe connects her choices to real systems.
2. Dropbox built a search across the apps of a company.
3. It chose keyword search and a second ranking.
4. More than ninety-five percent of its queries took under one to two seconds.
5. Uber built an assistant for its engineers.
6. It measured first, and then it repaired its documents before the prompt.

### 15. Three lines at the end

**Picture:** Three lines with an example for each of them.

1. Then Zoe closes in three lines.
2. She says what she optimized, with a number.
3. She names the main risk.
4. And she names what she gave up for it.
5. A real system shows that your choice can work.

### 16. Fifty minutes, well spent

**Picture:** The room for interviews again, with the design on the board. The five verbs fill the list, then the task.

1. How does Zoe spend her fifty minutes?
2. She asks, she counts, she draws, she goes deep, and then she breaks her own design.
3. Say each number as an assumption.
4. Put the permission filter inside the search.
5. Measure the search before the prompt.
6. And keep a path to a person.
7. Now go to the first practice on the page.
8. Set the clock, and sketch this chatbot in ten minutes.
