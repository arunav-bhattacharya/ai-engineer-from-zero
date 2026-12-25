# Why gut feel fails: storyboard

**Claim:** Three good answers are not a test: run a fixed set of questions after each change, more than one time.

**The idea:** Olivia changes the prompt of a help bot, tries three questions, and the answers seem fine. She knows the same mistake from the money of her choir. One test payment through a new app worked, but the list at the end of the month showed two singers whose payments never came. A test set does the job of this list: the same questions after each change, a score for each one, and the failures to read.

| Real thing | In the story |
|---|---|
| Three questions by hand | One test payment |
| The test set | The list with all singers |
| One scored question | One line of the list |
| The failures to read | The two payments that are missing |

## Where the comparison stops

1. A payment has one right value, but an answer can be right in many words. Step 11 says it.
2. The choir, its list and its numbers are examples. The two numbers of step 4 and 5 follow from a rate of 75 %.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Three answers seem fine | Flat | 25 s |
| 2 | A vibe check | Flat | 32 s |
| 3 | One question, four trials | Flat | 21 s |
| 4 | All three must be right | Flat | 18 s |
| 5 | One right answer in three | Flat | 20 s |
| 6 | A fixed test set | Flat | 16 s |
| 7 | One test payment | 3D | 20 s |
| 8 | The list of the month | 3D | 22 s |
| 9 | The list becomes a test set | Both | 22 s |
| 10 | You know these pieces | Flat | 20 s |
| 11 | Check the fact, not the words | Flat | 20 s |
| 12 | A low score is a plan | Flat | 22 s |
| 13 | A drop is a warning | Flat | 18 s |
| 14 | Which one is bad news? | Flat | 16 s |
| 15 | Tasks and checks come early | Flat | 25 s |
| 16 | The judge comes late | Flat | 16 s |
| 17 | Thirty real answers | Flat | 24 s |
| 18 | Read and write a note | 3D | 24 s |
| 19 | Three questions are not a test | Flat | 32 s |

Total: about 6:52.

### 1. Three answers seem fine

**Picture:** Olivia and the help bot. Three questions with a tick. The change goes live, and many customer questions come in from the right.

1. Olivia changes the prompt of the help bot at Acme BillPay.
2. She asks it three questions, and the three answers seem fine.
3. So the change goes live.
4. But customers ask hundreds of other questions.
5. If the change broke some of those answers, no number tells her.
6. Why are three good answers not a test, and what takes their place?
7. Keep that question in mind.

### 2. A vibe check

**Picture:** A field of one hundred questions, three of them have a tick. At the right what the vibe check hides.

1. Three good answers tell Olivia something about three questions, and about no others.
2. This way to test has a name: a vibe check.
3. You try a few questions, and you ship if the answers feel right.
4. It hides a lot.
5. She tried only the questions that were already in her mind.
6. She did not run her old questions again, so she did not see what broke.
7. Good teams make this mistake too, because the bot writes so well.
8. A fluent answer feels like a right answer.

### 3. One question, four trials

**Picture:** One question goes to the bot four times. Three ticks and one cross. The rate of 75 %.

1. Now Olivia asks one question four times.
2. Each run is a trial.
3. Three answers are right, and one is wrong.
4. So the same question can get a right answer now, and a wrong one later.
5. Say that each answer is right seventy-five percent of the time.
6. A customer asks three times.

### 4. All three must be right

**Picture:** A bar of one hundred customers becomes shorter three times: 75, 56, 42.

1. Pause, and make a guess.
2. How likely is it that all three answers are right?
3. Only about forty-two percent.
4. Each answer must be right, so you multiply the rate three times.
5. This number is called pass to the k, where k is the number of trials.

### 5. One right answer in three

**Picture:** A second bar: 98. Two cards with the two numbers. The money answer goes to pass^k.

1. Another number asks for less.
2. How likely is at least one right answer in three?
3. That is about ninety-eight percent.
4. This number is called pass at k.
5. Choose the number that fits the risk.
6. An answer about money must be right every time, so use pass to the k.

### 6. A fixed test set

**Picture:** The sheet with the questions goes through the bot. Each line gets a score, and below them the pass rate.

1. So Olivia needs more than three questions.
2. She writes a test set: fixed questions that run again after each change.
3. A repeatable test like this is called an eval.
4. It scores each answer, and it gives a pass rate.

### 7. One test payment

**Picture:** Olivia at her desk at home with a phone. One payment goes to the bank. Then the singers come, each with another bank.

1. Olivia knows this problem from the money of her choir.
2. One day, the choir gets a new app for the monthly payments.
3. Olivia sends ten dollars from her own account, and the money arrives.
4. So the new app seems fine.
5. But the choir has forty singers, and they use many different banks.

### 8. The list of the month

**Picture:** Olivia at the desk. At the right the list of the singers, line by line, with ticks. Two lines have a cross.

1. At the end of the month, Olivia takes the list with all forty singers.
2. She compares each line of the list with the account of the choir.
3. Thirty-eight payments are there, but two are missing.
4. The two singers use a bank in another country.
5. Her own test payment did not show this problem, but the full list did.

### 9. The list becomes a test set

**Picture:** Four pairs: the choir at the left, the bot at the right.

1. The one test payment is like her three questions: it shows only that something works one time.
2. The full list is the test set, and she uses the same list after each change.
3. One line of the list is one question with its score.
4. And the two missing payments are the wrong answers. She must read them to find the reason.

### 10. You know these pieces

**Picture:** A table with two columns fills: tests for normal code, and the eval.

1. If you write tests for normal code, you know most of the pieces.
2. A small check of one answer is like a unit test.
3. A run of the whole bot, with the real search and the real model, is like an integration test.
4. And each old bug stays in the set as a case.

### 11. Check the fact, not the words

**Picture:** Two right answers with different words. The exact comparison fails one, the check of the fact passes both.

1. One thing is different.
2. Do not compare the full text of an answer.
3. Two days before and two days ahead of are both right, and an exact comparison fails one of them.
4. Check the one fact that matters.
5. Run the same questions after each change, and check facts, not exact words.

### 12. A low score is a plan

**Picture:** Two scores: 40 % and 100 %. The low one gets its name.

1. Olivia now has two scores.
2. One is forty percent, and one is one hundred percent.
3. The low one is not the bad news.
4. The first is a capability eval.
5. It asks what the bot cannot do well yet, such as a question with two parts.
6. It starts low on purpose, and it shows her where to improve.

### 13. A drop is a warning

**Picture:** The line of the high score over some changes. It drops one time.

1. The second is a regression eval.
2. It asks if the bot still does what it did before, such as the correct late fee.
3. It stays near one hundred percent, and any drop is a warning.
4. When the hard cases always pass, they move into the regression set.

### 14. Which one is bad news?

**Picture:** The benchmarks as a third card. Then the verdict on the two scores.

1. Public benchmarks are a third thing.
2. They compare models on general tasks, and they do not know your docs or your fees.
3. A low capability score is a plan.
4. A drop in the regression score is the bad news.

### 15. Tasks and checks come early

**Picture:** A time line from the first day. Two boxes: tasks, checks with three rules.

1. When does Olivia write all this?
2. Experts disagree, but one order fits both sides.
3. First, write tasks early: real questions, each with the result that you expect.
4. Twenty to fifty are enough to start.
5. Second, write checks early for the rules that the bot promises.
6. It names its source.
7. It refuses when the docs are silent.
8. It never repeats a card number.

### 16. The judge comes late

**Picture:** The same time line. The judge is the third box, after the real failures.

1. Third, and much later, comes a judge.
2. A judge is a second model that grades the answers.
3. Olivia adds one only when she knows a real failure that code cannot catch.
4. Write tasks and rule checks early, and write judges late.

### 17. Thirty real answers

**Picture:** Ten questions with three runs each fill the file. Messy questions as examples.

1. Both sides agree on the first step, and it needs almost no code.
2. Read what the bot really says.
3. Olivia collects ten questions, and she runs each one three times.
4. All thirty answers go into one file.
5. Some questions are messy, because real users make typing errors and ask two things at once.
6. Some ask for things that the docs do not cover.

### 18. Read and write a note

**Picture:** Olivia reads at her desk. At the right one answer beside its text, with her note.

1. Then she reads each answer next to the text that the search found.
2. For each one, she writes a short note: fine, or what was wrong.
3. Three runs of one question also show her which answers change.
4. A useful habit is about thirty minutes, with twenty to fifty answers, after every big change.
5. Read real answers before you write any code that scores them.

### 19. Three questions are not a test

**Picture:** The five rules one after the other, then the next action.

1. Three good answers are not a test, because they cover three questions, one time each.
2. A fixed set of questions takes their place, and it runs after every change.
3. Run each question more than one time.
4. For money, every trial must be right.
5. Expect a low score on new skills, and no drop on old ones.
6. And read the answers before you score them.
7. Now go to the lab on the page.
8. Collect thirty or more answers from your bot, and write one note for each.
