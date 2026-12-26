# Why gut feel fails: storyboard

**Claim:** One change can break old answers without an error: run a fixed set of questions after each change, more than one time, and read the answers.

**The idea:** Olivia makes the prompt of a help bot friendly. Everybody likes it, but old answers break, and no error comes. One question asked twenty times shows how weak its answer was before too. A test set with known answers shows the score before the merge.

| Real thing | In the story |
|---|---|
| Three questions by hand | One test payment |
| The eval | The list with all singers |
| One line of the test set | One line of the list |

## Where the comparison stops

1. A payment is right or wrong, but an answer can be right in many words. Step 11 says it.
2. The choir and its numbers are examples. The answers and the scores of the bot are real runs of qwen3.5:4b on our computer, with all help pages in the prompt.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One new line, and old answers break |  | 42 s |
| 2 | The pull request |  | 36 s |
| 3 | A vibe check |  | 25 s |
| 4 | One test payment |  | 22 s |
| 5 | The list of the month |  | 22 s |
| 6 | One question, twenty trials |  | 35 s |
| 7 | The reason, and the repair |  | 32 s |
| 8 | Is ninety percent enough? |  | 36 s |
| 9 | The test set is a file |  | 29 s |
| 10 | The score before the merge |  | 36 s |
| 11 | Check the fact, then read |  | 32 s |
| 12 | A low score can be a plan |  | 30 s |
| 13 | What you write first |  | 27 s |
| 14 | When you need an eval |  | 37 s |
| 15 | Dos and don'ts |  | 34 s |
| 16 | The whole picture, and your turn |  | 31 s |

Total: about 8:24.

### 1. One new line, and old answers break

**Picture:** Olivia at the white board, and her help bot with one new line in the prompt. Everybody likes it. Behind the scene, some answers that were right yesterday break with no error, and one of them is the payment at 9 pm. Then the eval asks each question again and counts: 3 of 6 right.

1. Your help bot must sound friendlier, so you change one line of its prompt.
2. Now each answer sounds warm, and the whole team likes it.
3. But some answers that were right yesterday are wrong today, and no error message comes.
4. One customer paid at nine in the evening on the last day, and asks: is that late?
5. The AI model in the bot says no. Wrong: after eight is late, so a fee of thirty dollars follows.
6. You need an eval: fixed questions with known answers, that you run again after each change.
7. In this video, you build one, read its score, and find broken answers before your customers do.

### 2. The pull request

**Picture:** The pull request with one red and one green line, all tests green, three easy questions with a tick, then the page Cutoff times and the real wrong answer.

1. This happened to Olivia, a developer at a company that pays bills for its customers.
2. Her pull request on GitHub is small: one red line, and one green line.
3. All tests pass, because they test the code, and not the answers of the model.
4. She also asks the bot three easy questions, and each answer is right, so she merges.
5. But look at the help page: a payment after eight in the evening counts for the next business day.
6. So nine in the evening is late, but the bot only says: it must arrive before midnight.

### 3. A vibe check

**Picture:** The wall of questions again: three ticks, all other blocks are open. At the right what the vibe check hides.

1. This way to test has a name: a vibe check.
2. You try a few questions, and you ship if the answers feel right.
3. But Olivia tried only the questions that were already in her mind.
4. She did not run her old questions again, so she cannot see what broke.
5. And the bot writes so well that a wrong answer also feels right.

### 4. One test payment

**Picture:** Olivia at her desk at home. One payment goes to the bank. Then forty singers with many banks.

1. Olivia knows this mistake from the choir where she sings, because she takes care of its money.
2. The choir gets a new app for the monthly payments.
3. She sends ten dollars from her own account, and the money arrives.
4. So the app seems fine, but the choir has forty singers with many different banks.

### 5. The list of the month

**Picture:** The list of the singers with ticks and two crosses. Then three pairs: choir and bot.

1. At the end of the month, she compares the list of all forty singers with the bank account.
2. Two payments are missing, and her own test did not show it.
3. The one test payment is like her three questions.
4. The list is the eval: the same lines each month, and each line is right or wrong.

### 6. One question, twenty trials

**Picture:** Two glass trays with twenty blocks each: friendly prompt 2 right, old prompt 6 right.

1. Back at the bot, Olivia asks the question of the customer again.
2. She asks it twenty times, because a model can give a different answer each time.
3. Each run is called a trial.
4. With the friendly prompt, only two of twenty answers are right.
5. Then she tries the old prompt, and only six are right.
6. So her change made it worse, but the answer was weak before too, and nobody knew it.
7. With one trial, you can see one of the six good answers, and believe that all is well.

### 7. The reason, and the repair

**Picture:** The page cutoff-times.md in the editor with two rules, then one new line. The third tray: 18 of 20.

1. Why does the model fail here?
2. The help page has two rules, and the model must connect them.
3. Rule one: a payment is on time if the bank books it before midnight on the last day.
4. Rule two: if you pay after eight in the evening, the bank books it one business day later.
5. Olivia adds one sentence: a payment after eight in the evening on the last day is late.
6. She runs the twenty trials again, and now eighteen are right.

### 8. Is ninety percent enough?

**Picture:** Three blocks in a row, each 90 %. All three right: 73 %. At least one right: 99.9 %.

1. Eighteen of twenty is ninety percent, and this sounds good.
2. But say that a customer asks three times.
3. How likely is it that all three answers are right?
4. You multiply ninety percent three times, and only about seventy-three percent are left.
5. This number is called pass to the k, and k is the number of trials, here three.
6. Another number is pass at k: at least one of three is right, and this is almost sure to happen.
7. An answer about money must be right each time, so look at pass to the k.

### 9. The test set is a file

**Picture:** The file testset.jsonl with three real lines. The parts of one line: question, fact, source.

1. One question is not enough, so Olivia writes a test set.
2. It is a file with twenty-one questions, and each question has one line.
3. The line holds the question, and the fact that the answer must contain.
4. It also names the help page where this fact stands.
5. Some questions have typing errors, and some ask for things that the pages do not cover.
6. For these, the right answer is: I do not know.

### 10. The score before the merge

**Picture:** Two bars: old prompt 60 of 63, friendly prompt 46 of 63. Then the football question with both real answers.

1. A script asks each question three times, and it looks for the fact in each answer.
2. With the old prompt, sixty of sixty-three answers pass.
3. With the friendly prompt, only forty-six pass.
4. This is the number that Olivia needed before the merge.
5. One question asks who won a football cup, and the help pages say nothing about it.
6. The old prompt says: I do not know, but the friendly one often tells the winner.
7. So she takes her change back, and she merges only the new sentence for the help page.

### 11. Check the fact, then read

**Picture:** Two real answers. The check looks for two words: not late. The first answer is right and fails. The second has the number 30, passes, and is wrong.

1. The script is fast, but it can be wrong too.
2. One check looks for the words: not late.
3. The bot says the same in a shorter form, so a right answer fails the check.
4. A second question: I paid ten days late, so does this go into my credit report?
5. No, only after thirty days, but one answer says yes. It also contains thirty, so it passes.
6. So allow more than one way to say a fact, and read the answers yourself.

### 12. A low score can be a plan

**Picture:** Two boxes of glass: new skills with some open blocks, old skills full. A hard case that always passes moves over. One block falls out of the old skills.

1. Not each low score is bad news.
2. A capability eval asks what the bot cannot do well yet, such as a question with two parts.
3. It starts low on purpose, and it shows you where to improve.
4. A regression eval asks if the bot still does what it did before, so it stays near one hundred.
5. When a hard question always passes, it moves into the regression eval.
6. There, a lower score is a warning.

### 13. What you write first

**Picture:** A time line: questions and rule checks early, the judge late.

1. You do not need all of this on the first day.
2. First, write twenty to fifty real questions with known answers.
3. Then write checks for the rules that your bot must always obey.
4. It names its source, and it never repeats a card number.
5. Much later comes a judge: a second model that grades the answers.
6. Add one only for a mistake that code cannot find.

### 14. When you need an eval

**Picture:** Three places. Then three questions from top to bottom.

1. You need this each time when a model writes text in your product: a help bot, a summary, an email.
2. Three questions tell you how much to do.
3. Do you only try an idea on your own computer?
4. Then a vibe check is fine, because nobody else gets the answers.
5. Will other people use the answers?
6. Then run your test set before each change of the prompt, the model or the pages.
7. Can a wrong answer cost money or do harm?
8. Then run more trials, and expect the right answer each time.

### 15. Dos and don'ts

**Picture:** Two columns.

1. Some habits keep your score honest.
2. Run each question more than one time.
3. Use the messy questions that real people type.
4. Add each wrong answer from your customers to the test set.
5. Read twenty to fifty answers after each large change.
6. Do not test only the questions that you know by heart.
7. Do not compare the full text of an answer.
8. Do not merge when an old question fails.
9. And do not trust a score if nobody reads the answers.

### 16. The whole picture, and your turn

**Picture:** The wall one more time: a change comes, all blocks are checked, one fails and stops the merge. Then three steps.

1. Look at the whole picture one more time.
2. You change the prompt, and the script asks each question again.
3. One old question fails, so the change does not go live.
4. You repair it, the wall is complete, and now you merge.
5. Your turn: collect ten questions, and run each one three times.
6. Read all thirty answers next to the text that your bot found.
7. Then write one note for each answer: fine, or what was wrong.
