# Code checks: storyboard

**Claim:** When plain code can decide a rule, let a small tested function read every answer, and keep the model and the person for what code cannot see.

**The idea:** Victor has a wrong answer that sounds right. He writes one function for one rule, tests it with pytest, runs it over twenty-one answers, and sees where words are not enough.

| Real thing | In the story |
|---|---|
| Each child | One answer of the bot |
| The bar and its height | The code check and its rule |
| The man who looks at the face | The second model |

## Where the comparison stops

1. The bar stops a child before the ride. A check in your tests reads the answer after it is written.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The answer that sounds right |  | 36 s |
| 2 | One issue on GitHub |  | 32 s |
| 3 | Who can grade an answer? |  | 29 s |
| 4 | The bar in front of the ride |  | 34 s |
| 5 | The same order for the bot |  | 25 s |
| 6 | The first check |  | 34 s |
| 7 | Twenty-one answers at once |  | 27 s |
| 8 | Which rules can code read? |  | 36 s |
| 9 | One check for one rule |  | 30 s |
| 10 | Test the check |  | 30 s |
| 11 | Three dollars in thirty dollars |  | 35 s |
| 12 | A right answer that fails |  | 42 s |
| 13 | The score that likes copies |  | 35 s |
| 14 | Stop it, or count it |  | 33 s |
| 15 | Do you need a code check? |  | 32 s |
| 16 | Dos and don'ts |  | 35 s |
| 17 | The whole picture, and your turn |  | 31 s |

Total: about 9:15.

### 1. The answer that sounds right

**Picture:** A customer on a park bench, the phone with the help bot, and behind the scene a shaft: the answers fall down to the customers, and nobody reads them. The wrong one brings a late fee. At the title, one rule closes the shaft as a bar: the wrong answer stops on it, and right answers come out below.

1. A customer writes to your help bot: I paid at nine in the evening. Is that late?
2. The bot says: no, your payment is not late.
3. But it is late. After eight, a payment counts for the next day. So the customer pays a late fee.
4. The bot writes hundreds of answers, and nobody can read them all.
5. This needs a code check: a few lines of plain code that test one rule in an answer.
6. In this video, you write a check, you test it, and you learn which faults it cannot see.

### 2. One issue on GitHub

**Picture:** The issue, Victor, and the list of test questions with the facts that a right answer needs.

1. Victor is the developer of this bot, and the wrong answer is now an issue on GitHub.
2. He can repair this one answer. But his next change to the bot can break another one.
3. He has a list of twenty-one test questions. Each one has the facts that a right answer needs.
4. For this question, the fact is: next business day.
5. After each change, somebody must compare twenty-one answers with this list.
6. Victor does not want to do that by hand.

### 3. Who can grade an answer?

**Picture:** A table with three graders: code, a second model, a person. Speed, result, limit.

1. Three kinds of graders can read an answer and say pass or fail.
2. Code is fast, it costs almost nothing, and its result is always the same. But it reads only words.
3. A second model understands more. But it costs money, and its result can change.
4. A person understands most, but a person is slow.
5. So start with code. When code can decide a rule, you need no model and no person for it.

### 4. The bar in front of the ride

**Picture:** 3D: a fair with a fast ride. In front of it stands a post with a bar, and a man looks at the children.

1. First the fast one, then the one who understands: Victor knows this order from a fair.
2. In front of a fast ride stands a bar, and each child must be taller than this bar.
3. The bar takes one second, and it is the same for each child.
4. But the bar does not see that a tall child is afraid.
5. A man at the ride sees it. He looks at the face, and he asks.
6. So the bar comes first, and the man looks only at the children who pass it.

### 5. The same order for the bot

**Picture:** A table that fills row by row: at the fair, in the bot, what it does.

1. Now give each part its real name.
2. Each child is one answer of the bot.
3. The bar is the code check, and its height is the rule.
4. The man is the second model: he sees more, but he needs more time.
5. A code check is one small function. It gets an answer, and it returns pass or fail with a reason.

### 6. The first check

**Picture:** The editor: a function with one rule. Beside it the test case and the answer. Below it the result with its reason.

1. This is the check for the wrong answer, in a short form.
2. The function gets the test case and the answer of the bot.
3. The test case has the facts that must be in the answer.
4. For each fact, the code looks for the words in the answer.
5. If a fact is missing, the check fails, and it returns the reason: missing, next business day.
6. If all facts are there, it returns pass.
7. This reason is important. Victor reads one line, and he knows what to repair.

### 7. Twenty-one answers at once

**Picture:** 3D: the answers fly to the gate. Seventeen pass, and four stay in a tray in front of it. Two of them get larger.

1. Victor sends all twenty-one questions to the bot. The answers take almost two minutes.
2. Then the checks read all of them in two milliseconds.
3. Seventeen answers pass, and four fail.
4. One is the payment at nine. Another one says that autopay is still on, but it is paused.
5. The other two miss the highest amount, and the late fee.
6. Victor reads only four answers, and not twenty-one.

### 8. Which rules can code read?

**Picture:** A list that fills line by line: the fault and the check for it. Then the end result in the database.

1. A fact is only one kind of rule. Which other faults can plain code see?
2. This bot gets help texts from a search, and it names its source by number.
3. One answer names source five, but the search sent only four. Code can count that.
4. An answer shows a card number. Code can find a long row of digits.
5. An answer must be JSON for the next program. Code can read it and look for each key.
6. And if the bot takes an action, check the end result: is the payment really in the database?

### 9. One check for one rule

**Picture:** Left: one large check with one number. Right: a small check for each rule with its own rate.

1. Do not put all rules into one large check with the name: answer is good.
2. When it fails, you do not know why.
3. Write one small function for each rule, and give it the name of the rule.
4. An answer passes only if each check passes.
5. And count each check alone, because an average can hide a fault.
6. Here, one answer has no source, and four miss a fact. So Victor starts with the facts.

### 10. Test the check

**Picture:** The editor with three tests, and the terminal with pytest. Then a fault in the check: one test fails.

1. A check is code, so it can have a fault too. Then it gives a wrong result each time.
2. So Victor writes three small tests for each check, in pytest.
3. A good answer must pass. A bad answer must fail. And one answer is difficult on purpose.
4. The tests need no model, and they run in less than a second.
5. Then he breaks the check on purpose, and one test fails. Now he knows that the tests work.

### 11. Three dollars in thirty dollars

**Picture:** 3D: the answer as a row of blocks. The search for dollar three finds the start of thirty. Then a guard block stands on each side.

1. This case is difficult. A debit card payment costs three dollars, so the check looks for that.
2. But the bot says thirty dollars. Does the check pass or fail?
3. It passes, because thirty dollars also starts with a dollar sign and a three.
4. So the check lets a wrong answer through.
5. Victor adds a guard: no other digit can stand directly before or after the number.
6. Now the check fails, and that is right.
7. For money, he compares amounts and not letters. So the bot can also write the cents.

### 12. A right answer that fails

**Picture:** Three pairs: what the check wants and what the bot writes. Two get a repair, and the last one goes to a model.

1. The other fault is just as bad: the answer is right, and the check says fail.
2. The check looks for the digit two, and the bot writes the word two. So allow both forms.
3. It can also go the other way. The bot says: the fee is not thirty dollars. The amount is there.
4. But the meaning is the opposite. So the check also looks for a no or a not before the amount.
5. This finds the usual cases, and not all of them.
6. But some facts have no fixed words. Friday, or the day before the weekend: both can be right.
7. Code cannot decide that. Give this rule to a second model.

### 13. The score that likes copies

**Picture:** One reference answer, and two answers with their scores: right with new words, low. Wrong with copied words, high.

1. Some teams do not write rules. They have one good answer, and they score all others against it.
2. A usual score counts the words that both answers share.
3. Victor tries it. The good answer says: the late fee is thirty dollars.
4. The best score is one. A right answer in new words gets only zero point one two.
5. A wrong answer says three hundred dollars, and it gets zero point eight. It copied the rest.
6. So use such a score only as a hint, and test each important fact with its own check.

### 14. Stop it, or count it

**Picture:** Two places on one track: in front of the customer the check blocks, after it the check counts.

1. You can run the same check in two places.
2. Before the customer sees the answer, it is a guardrail. It can block the answer.
3. A card number needs this.
4. But a false alarm hurts a real customer: here, a long order number is blocked too.
5. After the answer, or in your tests, it is an evaluator. It blocks nothing, and it counts.
6. A missing fact belongs there, because the list of right facts exists only for the test questions.
7. Decide this for each check.

### 15. Do you need a code check?

**Picture:** Three questions, each with yes and what to do.

1. You meet code checks in help bots, in agents, and where a program reads the output of a model.
2. Can you write the rule in one sentence, with no word like good or friendly? Then use code.
3. Must the answer have a fixed form, such as JSON? Then use code, on each answer.
4. Is it about meaning or tone? Then use a second model, and check that model with people.
5. Did the fault happen only one time? First add a test question, and then decide.

### 16. Dos and don'ts

**Picture:** Two columns: do and do not, each line with its reason.

1. Return a reason with each fail, because you read many of them.
2. Test each check with a good, a bad and a difficult answer, because a check can be wrong too.
3. Run the checks on each pull request, because they are fast and need no model.
4. Do not mix the results into one average, because it hides the rule that got worse.
5. Do not change the bot when the check is wrong, because then you repair the wrong thing.
6. Do not write a rule for meaning, because code reads only words.

### 17. The whole picture, and your turn

**Picture:** A track: pull request, test questions, checks, reasons. Then one thing to do.

1. Look at the full way one more time.
2. Victor opens a pull request. The bot answers the test questions, and the checks read each answer.
3. A new fail stops the pull request and shows the reason.
4. Now take one wrong answer of your own bot, and write its rule in one sentence.
5. Write a small function for it, and three tests.
6. Then run it over all answers that you have. You will probably find the same fault again.
