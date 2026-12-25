# Code checks: storyboard

**Claim:** If a plain rule can find a fault, let a small piece of code find it, and test that code too.

**The idea:** A help bot names a source that does not exist, and Victor cannot read thousands of answers. At a fair, a bar in front of a ride does such a job: each child must be taller than it, and a man looks at the rest. A code check is the bar, and a second model is the man. The bar can hang in the wrong place, so somebody must test it.

| Real thing | In the story |
|---|---|
| A code check | The bar in front of the ride |
| The rule | The height of the bar |
| One answer | One child |
| The second model | The man who asks if the child is afraid |
| The tests of a check | Three sticks under the bar |

## Where the comparison stops

1. The bar measures one thing only, and it is always in front of the ride. A code check can also run later and only count.
2. A child has no words, so the traps of text (three dollars in thirty dollars, two and 2) have no partner at the fair. They are flat.
3. The answers, the code and the scores 0.12 and 0.80 come from the page. The rates of the checks and the numbers of the report are examples.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A source that does not exist | Flat | 15 s |
| 2 | Thousands of answers | Flat | 18 s |
| 3 | A few lines find it | Flat | 17 s |
| 4 | Code, a model, a person | Flat | 29 s |
| 5 | The bar in front of the ride | 3D | 24 s |
| 6 | The bar is the check | Both | 18 s |
| 7 | Rules that code can read | Flat | 25 s |
| 8 | Look at the end result | Flat | 15 s |
| 9 | One check, one rule | Flat | 25 s |
| 10 | Test the check itself | Flat | 25 s |
| 11 | A bar in the wrong place | 3D | 22 s |
| 12 | Three dollars in thirty dollars | Flat | 32 s |
| 13 | Right words, wrong check | Flat | 27 s |
| 14 | The score that likes copies | Flat | 34 s |
| 15 | In front of the customer | Flat | 26 s |
| 16 | Later, over many replies | Flat | 20 s |
| 17 | What to remember | Flat | 34 s |

Total: about 6:46.

### 1. A source that does not exist

**Picture:** The chat of the help bot: the answer with [5]. At the right the four sources of the search, and an empty fifth place.

1. Victor looks after a help bot for bills.
2. One answer says that the late fee is thirty dollars, and it names source five.
3. But the search sent only four sources to the bot.
4. Source five does not exist.

### 2. Thousands of answers

**Picture:** Victor in front of a wall of answers. One of them is red. A customer opens a wrong page.

1. The bot gives thousands of answers, and Victor cannot read them all.
2. A customer who trusts a wrong source reads the wrong page.
3. Which faults can a few lines of code find for him, and which faults can they not find?
4. Keep that question in mind.

### 3. A few lines find it

**Picture:** The real code reads the number 5 and compares it with 4. The result is a fail with its reason.

1. A few lines of code find this fault at once.
2. They read the number of the source, and they compare it with the number of sources in the search.
3. This is a code check: a small piece of code that tests one rule in an answer.

### 4. Code, a model, a person

**Picture:** A table with three graders fills row by row, then the order one, two, three.

1. An answer can have three kinds of grader.
2. Code is fast, and it gives the same result each time.
3. A second model understands more, but it costs more, and its result can change.
4. A person is the best grader, but slow and expensive.
5. So Victor uses them in that order.
6. If code can decide a rule, he needs no model and no person for it.
7. Code first, a model second, and a person at the root of both.

### 5. The bar in front of the ride

**Picture:** The fair: a ride, a fence with a bar, children. One child is too small. A man at the ride asks a child.

1. Victor knows such a rule from a fair with his daughter.
2. In front of a fast ride stands a bar, and each child must be taller than this bar.
3. It is fast, and it gives the same result for each child.
4. But the bar does not know if a child is afraid.
5. A man at the ride looks at the face of the child, and he asks.

### 6. The bar is the check

**Picture:** The same place. The bar gets the name code check, the child gets the name answer, the man gets the name second model.

1. The bar is the code check, and its height is the rule.
2. Each child is one answer of the bot.
3. The man is the second model: he understands more, but he needs more time.
4. So the bar comes first, and the man looks only at the children who pass.

### 7. Rules that code can read

**Picture:** Victor and his list of failures. One row after the other gets its example from an answer.

1. Victor goes through his list of failures.
2. Many of them break a plain rule.
3. Code can check the form of an answer.
4. Code can check that the answer names a source, and that this source is the right one.
5. It can check that a fact is there, such as the fee of thirty dollars.
6. And it can find what must never appear, such as a card number.

### 8. Look at the end result

**Picture:** The bot says: paid. An arrow goes to the database, where the row is missing.

1. If the bot takes actions, check the end result.
2. Is the payment really in the database?
3. The order of the steps matters less.
4. For each failure, first ask if a plain rule can find it.

### 9. One check, one rule

**Picture:** The real function with its rule and its reason. Then four checks with a rate each, and one average that hides the bad one.

1. Victor writes each check as one small function.
2. It tests one rule, and it returns pass or fail, with a short reason.
3. So each failure has one meaning.
4. An answer passes only if every check passes.
5. Do not mix the checks into one average score.
6. In an average, one rule can get much worse, and nobody sees it.
7. Report a rate for each check instead.

### 10. Test the check itself

**Picture:** Three answers go into one check: good, bad, difficult. The test run is green.

1. A check is code, so it can have bugs.
2. A wrong check reports wrong results with full confidence.
3. So Victor tests each check with three answers.
4. A good one must pass, a bad one must fail, and one is difficult on purpose.
5. These tests need no model, and they run in less than a second.
6. Write one function for one rule, and test the check itself.

### 11. A bar in the wrong place

**Picture:** The bar at the fair hangs too low, a small child goes in. Then three sticks stand below the bar.

1. At the fair, the bar can also be wrong.
2. One morning, it hangs ten centimeters too low.
3. It lets a small child into the ride, and nobody sees a problem.
4. So the man tests the bar each morning with three sticks.
5. One stick is long enough, one is too short, and one is only a little too short.

### 12. Three dollars in thirty dollars

**Picture:** The answer with $30. The search for $3 finds its first two signs. The guard looks at the next sign.

1. Now Victor writes a check for a fee of three dollars.
2. The answer of the bot says thirty dollars.
3. Pause, and make a guess.
4. Does a simple text search find three dollars in that answer?
5. Yes, it does.
6. The dollar sign and the digit three are the start of thirty dollars.
7. So the check passes a wrong answer.
8. Victor adds a guard: no other digit can stand directly before or after the number.
9. For money, he compares the amounts in cents.

### 13. Right words, wrong check

**Picture:** The answer has the word two, the check wants the digit. Then two forms are allowed. Friday goes to a model.

1. The opposite fault is also common.
2. The check wants the digit two in "two days", and the bot writes the word.
3. The answer is right, and the check fails it.
4. So he allows both forms.
5. Some facts are not text at all.
6. "Friday" and "the business day before" can both be right.
7. A model must judge those.
8. When a check fails a good answer, repair the check.

### 14. The score that likes copies

**Picture:** The reference and two answers. The shared words light up. Two bars: 0.12 and 0.80.

1. Some test cases have a reference answer, a good answer that a person wrote before.
2. It seems easy to score each new answer against it.
3. One such score counts the words that both answers share.
4. Victor tries it.
5. A right answer in new words gets only zero point one two.
6. The wrong answer says three hundred dollars, and it gets zero point eight.
7. It copied almost every word of the reference, and changed only the number.
8. Use such scores as cheap signals.
9. When a fact matters, check the fact in code.

### 15. In front of the customer

**Picture:** The check stands between the bot and the customer. The card number stops. An order number stops too, and it goes into the log.

1. One check finds card numbers in a reply.
2. Victor can use it in two places.
3. He can run it before the customer sees the reply.
4. Then it is a guardrail, and it blocks the reply.
5. It must be fast, and a false alarm now hurts a real customer.
6. For example, a long order number can seem like a card number.
7. So he logs each time that it blocks.

### 16. Later, over many replies

**Picture:** The same check reads a pile of replies and fills a report. One leak stops the release.

1. He can also run it later, over many replies.
2. Then it is an evaluator.
3. It blocks nothing, and it counts the failures for a report.
4. In his tests, one leaked card number stops the release, whatever the rate.
5. Decide for each check if it stops a reply, or counts it.

### 17. What to remember

**Picture:** Five cards, one for each idea. Then the lab.

1. Code finds faults that break a plain rule such as a false source, a wrong amount or a card number.
2. It cannot judge meaning.
3. A model or a person must do that.
4. Write one small check for each rule, and test the check.
5. Guard your numbers, and allow different words for the same fact.
6. Do not trust a score that only counts shared words.
7. And decide which checks stop a reply.
8. Now go to the lab on the page.
9. Write one check of your own, and then break it on purpose.
