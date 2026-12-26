# Evaluating RAG: storyboard

**Claim:** Score the search and the answer apart, because one total score cannot tell you which of the two to repair.

**The idea:** The support bot of a bill app says that a customer can pay 5,000 dollars at once, but the help page says 10,000. One developer blames the model, another one the search. A larger model gives the same number. Jack prints the four texts: the right one is missing. The comparison comes one time: a tent falls down because the ropes are not in the bag. Then he scores the search with 18 questions, repairs it, and shows both numbers in the pull request.

| Real thing | In the story |
|---|---|
| The help pages | The store room |
| The search | The person who packs the bag |
| The texts in the prompt | The bag |
| The model | The person who builds the tent |
| The answer | The tent |
| The texts that a question needs, written down before | The parts list of the tent |

## Where the comparison stops

1. The packer can learn from the parts list. A search never sees the list of right texts: you use it only to check.
2. All numbers come from real runs of the lab on a laptop: 9 help pages, 34 chunks, nomic-embed-text, 18 questions. The answers come from qwen3.5:4b (three runs, the same answer) and qwen3.5:9b (two runs). In a test set of 18, one question is more than five percent.
3. The faithfulness of step 8 is counted by hand. A small judge model made mistakes in this count.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Two opinions, and no proof |  | 44 s |
| 2 | Four texts, and one is missing |  | 38 s |
| 3 | The tent falls down |  | 17 s |
| 4 | The bag and the list |  | 19 s |
| 5 | The bot has the same two jobs |  | 20 s |
| 6 | A score for the search |  | 34 s |
| 7 | The full job: eighteen questions |  | 31 s |
| 8 | A score for the answer |  | 24 s |
| 9 | Faithful, but wrong |  | 28 s |
| 10 | Four cases |  | 34 s |
| 11 | The full job: repair the search |  | 33 s |
| 12 | The full job: show both numbers |  | 28 s |
| 13 | When no text fits |  | 36 s |
| 14 | When do you need which score? |  | 30 s |
| 15 | Dos and don’ts |  | 32 s |
| 16 | The whole picture, and your turn |  | 28 s |

Total: about 7:53.

### 1. Two opinions, and no proof

**Picture:** A customer in a hotel room, the phone with the support bot, and behind the scene its two halves: the search and the AI model. Two developers blame two halves. A door closes over both, and there is only one score. At the title the door opens, each half has its own score, and the search is the half to repair.

1. A customer asks your support bot: how much can I pay at once?
2. The bot says five thousand dollars, but the help page says ten thousand.
3. This bot first searches the help pages, and then an AI model writes the answer.
4. One developer says: the model is wrong. Another one says: no, the search is wrong.
5. They score only the final answer. So nobody can prove who is right, and the customer waits.
6. Such a bot is called RAG. RAG evaluation opens it and gives each half its own score.
7. Here, the search is the half to repair.
8. In this video, you learn to measure both halves, so you know what to repair first.

### 2. Four texts, and one is missing

**Picture:** Jack, the issue on GitHub, the four texts that the search gave to the model. No text is about the limit.

1. Jack is one of the developers of this bot, and the issue is on his list.
2. His team already tried a larger model. It costs more, and it gives the same wrong number.
3. The customer had asked two things: how far ahead can I plan a payment, and how much can I pay?
4. So Jack prints what the search gave to the model: four short texts from the help pages.
5. One text says sixty days, and this part of the answer is right.
6. No text is about the most for one payment. The five thousand come from a text about AutoPay.

### 3. The tent falls down

**Picture:** Two people of a youth group: one packs a bag in the store room, one builds the tent. The tent falls down.

1. Jack knows such a mistake from his youth group.
2. One person packs the bag for the tent, and another person builds the tent.
3. The tent falls down, and Jack wants to teach the builder.
4. But first he looks into the bag.

### 4. The bag and the list

**Picture:** The open bag next to the parts list. Three parts have a tick, the ropes are missing.

1. Jack has a list of all parts of the tent, and he compares the bag with it.
2. The poles, the cloth and the pegs are there, but the ropes are not.
3. More practice for the builder does not help, because the mistake was in the store room.

### 5. The bot has the same two jobs

**Picture:** Four rows: the packer and the search, the bag and the prompt, the builder and the model, the parts list and the right texts.

1. The bot has the same two jobs.
2. The search is the person who packs, and the four texts are the bag.
3. The model is the builder, and the answer is the tent.
4. And the parts list? For each test question, a person writes down which texts it needs.

### 6. A score for the search

**Picture:** The four texts that came back, the two texts that the question needs, and the two scores one half and one quarter.

1. Now Jack gives the search its own score.
2. The question needs two texts: the one about planning, and the one about limits.
3. The search brought four texts, and only one of these two is in them.
4. The recall asks: how much of what you need is there? Here it is one of two.
5. The precision asks: how much of what came is useful? Here it is one of four.
6. A third score looks at the place: a right text in first place is better than one in fourth place.

### 7. The full job: eighteen questions

**Picture:** The terminal with the real result, and three bars: hit rate, recall and place.

1. One question is only one question, so Jack takes eighteen from his test set.
2. For each one, the right texts are written down, so code can compare the names.
3. No chat model has to run, so all eighteen searches take less than one second.
4. For all questions, at least one right text came back, and the recall is ninety-four percent.
5. Two questions miss a text, and the program prints their names.
6. One of them is the question of the customer.

### 8. A score for the answer

**Picture:** The answer is cut into two claims. Each claim has a line to a text. Then the check of the facts: one right, one wrong.

1. The second half gets its own score too.
2. Cut the answer into claims, and look for each one in the four texts. A model can help here.
3. The share of claims with a source is called faithfulness.
4. Sixty days ahead: this is in the first text.
5. For AutoPay, up to five thousand dollars: this is in a text too.

### 9. Faithful, but wrong

**Picture:** Two scores next to each other: faithfulness two of two, and the facts one of two.

1. So this answer is faithful, but the customer did not ask about AutoPay, so it does not help.
2. Faithfulness only finds claims that the model made up.
3. So Jack also writes down the facts of a right answer: sixty days and ten thousand dollars.
4. Code looks for them in the answer, and it finds one of two.
5. This check is called correctness, and for clear facts like these, code is enough.

### 10. Four cases

**Picture:** A square with four fields: search good or bad, answer good or bad, and what to do in each one.

1. Now put the two scores side by side, and you get four cases.
2. Search good, answer bad: repair the prompt, or try a stronger model.
3. Search bad, answer bad: repair the search first. No model can use a text that it never saw.
4. Search bad, answer good: this was luck, or old knowledge of the model. Repair the search too.
5. Both are good: keep the question for the next change.
6. The question of the customer is in the second case, so a larger model was the wrong repair.

### 11. The full job: repair the search

**Picture:** The terminal with two repairs and their numbers, and two columns before and after.

1. Jack tries two repairs, and he runs the same eighteen questions after each one.
2. First, the search brings six texts in place of four, and the recall goes to ninety-seven percent.
3. But two more texts in each question also cost more, and more texts can confuse the model.
4. Until now, the search looked at the words and the meaning. Now it uses only the meaning.
5. With four texts, the recall is ninety-seven percent again, and a right text is always first.
6. So he takes this repair.

### 12. The full job: show both numbers

**Picture:** The pull request with the numbers before and after, and the chat with the right answer.

1. He asks the bot again, with the small model: now it says ten thousand dollars.
2. In the pull request, he writes the recall before and after, and the answer before and after.
3. He also writes down what is open: one other question still misses a text.
4. His teammate approves it, and the larger model is not necessary.
5. The question stays in the test set, so this mistake cannot come back in silence.

### 13. When no text fits

**Picture:** A line with a limit. Real questions stand above it, a question about football below it.

1. Some questions have no answer in your pages, for example a question about football.
2. The right result is then: no text, and the bot says that it does not know.
3. But a search always finds something that is a little similar, so you set a lowest score.
4. If this line is too high, real questions get no text.
5. If it is too low, weak texts go to the model, and it can answer from them.
6. So try some values, and count the real questions with a text and the strange ones without a text.

### 14. When do you need which score?

**Picture:** Three questions in a column, and the answer to each one at the right.

1. You changed the search or the texts? Run the search score first. It is fast.
2. You changed the prompt or the model? Then the search is the same, and you need the answer scores.
3. You do not know where a mistake is? Start with the search.
4. And if your app has no search, you need only the scores for the answer.
5. Libraries such as Ragas bring these scores ready to use, and the idea is the same.

### 15. Dos and don’ts

**Picture:** Two columns: four things to do, and three things not to do.

1. Do write down the right texts for each test question.
2. Do look at the search first, because it takes only seconds.
3. Do read each question that misses a text.
4. Do write both scores into the pull request.
5. Do not buy a larger model before you look at the texts.
6. Do not trust one total score, because it hides which half failed.
7. Do not copy the words of the page into a test question, or the search looks too good.

### 16. The whole picture, and your turn

**Picture:** The question goes through the search and the model, with one score under each half. Under it, the table for the own project.

1. So this is the whole picture.
2. The search gets a score for its texts, and the model gets a score for its answer.
3. Only the two together show you which half to repair.
4. Now it is your turn.
5. Take one wrong answer of a bot, and print the texts that the search gave to the model.
6. Was the right text there? If not, you know where to start.
