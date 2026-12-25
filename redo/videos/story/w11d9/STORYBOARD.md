# Dataset engineering for fine-tuning: storyboard

**Claim:** Good training data shows the many ways in which real people write, with labels that people agree on, and no copies.

**The idea:** Olivia's training set is correct and balanced, but it holds only twenty-four wordings. Her friend Jack had the same problem in Rome: he knew twenty-four sentences from a small book, and the waiter used none of them. So she takes real messages, hides the personal data, checks the labels, removes the copies, and keeps the test apart.

| Real thing | In the story |
|---|---|
| The training set with few wordings | The small book with twenty-four sentences |
| The small model | Jack |
| The copies of one wording | The eight rounds with each sentence |
| A real customer | The waiter in Rome |
| The test set | The test in the closed envelope |

## Where the comparison stops

1. Jack can ask what a word means, and he can doubt his book. A model copies a wrong label as firmly as a right one.
2. The steps on labels, on the teacher model and on the pipeline have no partner in the story of Jack. They are flat.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Correct, but too few wordings | Flat | 31 s |
| 2 | Quality, coverage, quantity | Flat | 29 s |
| 3 | Quality first, then coverage | Flat | 16 s |
| 4 | Jack goes to Rome | 3D | 25 s |
| 5 | The book is the training set | 3D and flat | 24 s |
| 6 | Fifty rows, then a curve | Flat | 23 s |
| 7 | Does more data help? | Flat | 26 s |
| 8 | Two jobs for the logs | Flat | 27 s |
| 9 | Chance explains the agreement | Flat | 26 s |
| 10 | A model writes more rows | Flat | 22 s |
| 11 | Check, drop, and mark | Flat | 26 s |
| 12 | The teacher and the student | Flat | 17 s |
| 13 | Read the terms, twice | Flat | 24 s |
| 14 | One pipeline, in order | Flat | 25 s |
| 15 | Split last, by customer | Flat | 24 s |
| 16 | The test in the envelope | 3D | 27 s |
| 17 | Four rules for good data | Flat | 23 s |
| 18 | Run the pipeline | Flat | 10 s |

Total: about 7:05.

### 1. Correct, but too few wordings

**Picture:** Olivia, the set with twenty-four wordings, and the real customers with their own words.

1. Olivia wants to train a small model that labels support messages.
2. Her one hundred ninety-two examples are all correct.
3. But a script wrote them from fixed patterns.
4. They hold only about twenty-four different wordings.
5. A real customer writes in many more ways.
6. A model that trains on thin or copied data fails on real people.
7. So Olivia needs better data.
8. Where does it come from, and how does she know that it is good?
9. Keep that question in mind.

### 2. Quality, coverage, quantity

**Picture:** The set at the left with its copies. Three properties come one by one.

1. Olivia's set has six labels, and each label has thirty-two rows.
2. The set is balanced, and it has no mistakes.
3. Still, each wording comes back eight times, and only the company name changes.
4. Good training data has three properties.
5. The first is quality: each example is correct and has the right format.
6. The second is coverage: the examples show the many ways in which real people write.
7. The third is quantity: the set has enough rows for the goal.

### 3. Quality first, then coverage

**Picture:** A small team with one thousand examples. Then the order of the three checks.

1. Quality comes first.
2. One research team got a strong chat assistant from only one thousand careful examples.
3. So Olivia does not miss quality.
4. She misses coverage.
5. Check quality first, then coverage, and only then the number of rows.

### 4. Jack goes to Rome

**Picture:** Jack at his desk with the small book. Then the café, and a waiter who speaks in another way.

1. Olivia knows this problem from her friend Jack.
2. Before a trip to Italy, he learned twenty-four sentences from a small book.
3. He said each sentence eight times, and each time he changed only the name of the town.
4. He made no mistake.
5. Then he sat in a real café in Rome.
6. The waiter spoke fast, he joked, and he used none of the sentences of the book.

### 5. The book is the training set

**Picture:** The objects above, the parts of the training below. Each pair comes at its word.

1. The book of Jack is the training set, and Jack is the small model.
2. Each sentence is correct, so the quality is good.
3. He repeated it eight times, so the number looks good too.
4. The waiter is the real customer, with his own words.
5. More rounds with the same book do not help Jack.
6. He needs to hear many people, and that is coverage.

### 6. Fifty rows, then a curve

**Picture:** Fifty rows as a start, and then three runs with a quarter, a half and all of the rows, on one test.

1. How many rows does she need?
2. For a narrow job, fifty good examples are a start.
3. If they change nothing, she fixes the task or the prompt before she adds more.
4. After that, she draws a learning curve.
5. She trains on a quarter of her rows, then on half, then on all of them.
6. Each run takes the same test.

### 7. Does more data help?

**Picture:** The curve with three points. A question, then the reading of the slope.

1. The page has an example with made-up scores: seventy-one percent, then eighty, then eighty-six.
2. Pause, and make a guess.
3. Does more data help here?
4. It probably does, because the score still climbs.
5. If the curve is flat, more rows of the same kind do not help.
6. Then the problem is the coverage, or the labels are wrong.
7. Let the curve tell you if you need more rows.

### 8. Two jobs for the logs

**Picture:** A message with a card number that gets hidden. Then two people with the same messages.

1. Olivia gets a year of support logs.
2. They bring new wordings.
3. But two jobs come first.
4. The first job is to hide personal data, such as card numbers.
5. A model can repeat what it saw in training.
6. The second job is the labels.
7. Two people label the same fifty to one hundred messages, and they do not talk about them.
8. Then Olivia measures how often they agree.

### 9. Chance explains the agreement

**Picture:** Twenty messages in two rows, almost all with the same label. Then the score that takes the chance away.

1. Simple agreement can fool her.
2. In the lab, two people agree on eighty-five percent of the messages.
3. But almost all messages have the same common label, so chance explains most of that.
4. A score with the name kappa takes the chance away.
5. Here, kappa is only about zero point two.
6. A model cannot learn a label that people do not agree on.
7. Fix the definition first.

### 10. A model writes more rows

**Picture:** New messages from the model. One wrong row in the test, one wrong row in the training.

1. Some labels have only a few messages.
2. A language model can write more of them.
3. It can write angry ones, short ones, or ones with many mistakes.
4. But a wrong training row is worse than a wrong test case.
5. The test case gives one wrong score.
6. The training row teaches the mistake to the model.

### 11. Check, drop, and mark

**Picture:** Three checks, the near copies, and the rare cases that vanish from round to round.

1. So check each new row with a rule, with a second model, or with a person on a sample.
2. Then drop the rows that are almost copies of others.
3. One more risk is slow.
4. Models write common cases more often than rare ones.
5. If you train on such text again and again, the rare cases vanish.
6. Keep real messages as the core, and mark each row that a model wrote.

### 12. The teacher and the student

**Picture:** Many messages, the large model, the check, and the small model.

1. A large model can also be the teacher.
2. It answers many real messages, and Olivia keeps only the answers that pass her checks.
3. Then the small model trains on them.
4. This method is distillation, and it gives a small, cheap model for one job.

### 13. Read the terms, twice

**Picture:** Two sheets: the terms of the teacher, and the license of the small model.

1. But first, she reads the terms of the teacher.
2. Open AI, Anthropic and Google do not let you use their services to build competing models.
3. Does a small internal tool compete with them?
4. The terms do not define the word, so ask your legal team.
5. She also reads the license of the small model.
6. These are two separate checks, and both must pass.

### 14. One pipeline, in order

**Picture:** The first steps of the pipeline as a list, with the near copies and their number.

1. Now all the rows go through one pipeline, and the order matters.
2. First, Olivia counts what she has.
3. Then she hides the personal data, so it never reaches a later file.
4. Next, she removes the exact copies, the broken rows and the near copies.
5. A near copy differs only a little, such as one extra "thanks".
6. In the lab, the near copies alone are three hundred five rows.

### 15. Split last, by customer

**Picture:** The rows near the test leave. Then the split, where each customer stays on one side.

1. Then she drops each row that is close to a test message.
2. With a test message in the training, the score looks too good.
3. The split into training and test comes last, and she splits by customer.
4. So one customer never lands on both sides.
5. The lab ends with four hundred nineteen clean training rows.
6. Remove the copies before you split, and never after.

### 16. The test in the envelope

**Picture:** The language school: Jack at his desk, two papers with the same questions, and then the closed envelope.

1. Think of Jack in a language school.
2. The teacher gives him a practice sheet, and later he writes the test.
3. If the same questions are on both papers, Jack gets a very good mark.
4. But he only remembers the answers, and the mark says nothing about his Italian.
5. So the teacher keeps the test in a closed envelope.
6. The test messages of Olivia stay out of the training in the same way.

### 17. Four rules for good data

**Picture:** The path from the real messages to the clean set, and four rules.

1. Where does good data come from?
2. It comes from real messages, with hidden personal data and labels that people agree on.
3. Remember four rules.
4. Coverage matters more than a large number of similar rows.
5. Let a learning curve decide if you need more.
6. Check each row that a model writes.
7. And remove copies before the split.

### 18. Run the pipeline

**Picture:** The commands of the task, and the twelve rows to look at.

1. Now go to the task on the page.
2. Run the pipeline, and find out why it dropped twelve rows that still held personal data.
