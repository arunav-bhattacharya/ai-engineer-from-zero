# LLM as judge: storyboard

**Claim:** A judge model can grade answers that code cannot, but first count its two kinds of mistake against your own labels.

**The idea:** A bot adds one invented sentence to a right answer, and nobody can read all its answers. So a second model reads them, but it makes mistakes too. Peter has a new helper who sorts the apples of his farm. First he gives her twelve apples that he already checked. She misses one soft spot, and she throws three good apples out because they are small. Now he knows what to explain.

| Real thing | In the story |
|---|---|
| The answers of the bot | The apples |
| The judge model | The new helper |
| The rule in the prompt | The rule: no soft spot, no hole |
| Your labels | The notebook of Peter |
| The critique | Her reason: they are small |
| A fault that the judge misses | A soft apple in the good crate |
| A good answer that the judge fails | A good apple in the crate for juice |
| An example in the prompt | The small good apple that Peter shows her |
| Two answers, asked in both orders | Two apples to taste, in both orders |

## Where the comparison stops

1. The helper learns from one talk. A judge makes the same mistake again until you change its prompt.
2. The late fee answer in step 1 is a test answer that the lesson wrote, not a reply of a live bot. Step 1 says that it is a test.
3. The twelve apples are the story. The 40 answers and all their counts come from the lesson (qwen3.5:4b and qwen3.5:9b). Step 12 is calculated, not measured.
4. The names true positive rate and true negative rate are only on the screen, because positive means here that a fault was found.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One invented sentence | Software | 32 s |
| 2 | A second model reads | Software | 34 s |
| 3 | A new helper | Farm | 28 s |
| 4 | Twelve known apples | Farm | 27 s |
| 5 | Two kinds of mistake | Farm | 28 s |
| 6 | Ask for the reason | Farm | 28 s |
| 7 | The same for the judge | Both | 28 s |
| 8 | Forty answers | Flat | 26 s |
| 9 | A rule and a larger model | Flat | 25 s |
| 10 | One example helps more | Both | 35 s |
| 11 | The prompt of the judge | Software | 28 s |
| 12 | When faults are rare | Both | 29 s |
| 13 | Which one is better? | Both | 34 s |
| 14 | Try it | Both | 30 s |

Total: about 6:52.

### 1. One invented sentence

**Picture:** The help bot of a bill app, with a mark: test. The question about the late fee, and the answer: The late fee is $30, and it doubles after 60 days. At the right the help text: The late fee is $30. The second half of the answer gets a red line. Peter reads it. Then many answers come in.

1. Peter pays the electricity bill of his farm in an app, and the app gets a new help bot.
2. He is one of the people who test it.
3. One test answer says: the late fee is thirty dollars, and it doubles after sixty days.
4. The help page says only that the fee is thirty dollars.
5. The second part is invented, and simple code does not see it, because the thirty is right.
6. Peter sees it at once, but a busy bot gives thousands of answers.
7. Who can read them all?

### 2. A second model reads

**Picture:** The question, the answer and the help text go to a second model. A rule lies on top: each fact must be in the help text. Out comes a card: fail, and the reason. A question mark over the judge.

1. You can give this work to a second model.
2. It gets the question, the answer, the help text and one clear rule.
3. The rule is: each fact in the answer must be in the help text.
4. Then it says pass or fail, and it writes one sentence with the reason.
5. This is called an LLM judge: a language model that grades the text of another one.
6. Our judge failed this answer, and it named the part about the sixty days.
7. But the judge is also a model, and it makes mistakes. Who checks the judge?

### 3. A new helper

**Picture:** The barn of the farm with a long table and crates of apples. Peter and the new helper. One apple close up: a soft brown spot. Beside it a crate where the spot has moved to the other apples.

1. Peter has this question on his own farm.
2. Before he sells his apples, somebody must look at every one.
3. One apple with a soft spot goes bad, and then it spoils the full crate.
4. Until now, Peter did this alone. This year he has a new helper.
5. She puts each apple into the crate for the market or into the crate for juice.
6. She works with care, but does she see the same faults as Peter?

### 4. Twelve known apples

**Picture:** Twelve apples with small number stickers. The notebook of Peter, closed: 6 good, 6 with a fault. The helper puts each apple into one of two crates. Then the notebook opens.

1. So on the first day, they do a test.
2. Peter takes twelve apples that he checked himself: six are good, and six have a fault.
3. He puts a number on each one, and he writes his answers into a notebook.
4. He tells her that it is a test, but he does not show her the notebook.
5. She sorts the twelve apples into the two crates.
6. Then the two compare the crates with the notebook.

### 5. Two kinds of mistake

**Picture:** The two crates. One apple in the market crate gets a red mark: soft spot. Three in the juice crate get a grey mark: good. Two counts come in, one under each crate: 5 of 6, and 3 of 6.

1. She found five of the six bad apples.
2. But one apple with a soft spot is in the crate for the market, and it can spoil the others.
3. And three good apples are in the crate for juice.
4. They spoil nothing, but Peter gets much less money for them.
5. The two mistakes are very different, so Peter counts them apart.
6. If he says only that eight of twelve were right, nobody knows what to do better.

### 6. Ask for the reason

**Picture:** The bad apple turns, and its soft spot is below. Then the three good apples, all small. A bubble of the helper: they are too small. The rule of Peter on a card: a soft spot or a hole. One small apple moves to the market crate.

1. The spot on the bad apple was below, so now she turns each apple one time.
2. Then Peter asks about the three good ones. She says: they are too small.
3. But the size is not the rule. The rule is a soft spot or a hole.
4. Peter thought that this was clear, but he never said it.
5. So he writes the rule on a card.
6. And he shows her one small apple that is good, as an example.

### 7. The same for the judge

**Picture:** Two columns. Apple and answer, helper and judge, notebook and labels, card and prompt, her reason and the critique. The lines come in one by one.

1. You can test a judge in the same way.
2. The apples are the answers of your bot, and the helper is the judge.
3. The card with the rule is the prompt of the judge: the text that tells it what to do.
4. The notebook is a set of answers that you graded yourself.
5. Your grade for one answer is called a label.
6. And the reason of the helper is the critique: one sentence that says why.

### 8. Forty answers

**Picture:** Two rows of twenty squares: 20 answers with a fault, 20 good ones. The small judge marks them: 19 found, 1 missed; 15 passed, 5 failed. On the screen only: TPR 95%, TNR 75%.

1. We did this with forty answers: twenty were good, and twenty had one fault.
2. The judge was a small model on our computer, with one clear rule.
3. It found nineteen of the twenty faults.
4. But it passed only fifteen of the twenty good answers.
5. So this judge finds faults well, but it also fails many good answers.
6. One total number does not show you this, so always write down both.

### 9. A rule and a larger model

**Picture:** A table with three rows: small model with no rule, small model with a rule, larger model with a rule. Two columns: faults found, good answers passed. 19 and 11, 19 and 15, 20 and 19.

1. What makes a judge better? We changed two things.
2. First, we took the rule away, and we asked only: is this answer good?
3. Then the small model passed only eleven of the twenty good answers.
4. So the rule alone saved four good answers.
5. Then we gave the same rule to a larger model.
6. It found all twenty faults, and it passed nineteen of the good answers.

### 10. One example helps more

**Picture:** The answer: There is a fee if you pay late. The verdict: fail, it does not specify the amount. A new sentence comes into the prompt, and the verdict stays. Then one example comes in, and it changes to pass. Beside it the small apple.

1. The larger judge also failed one good answer for a wrong reason.
2. The answer said only: you pay a fee if you are late.
3. Nothing in it is false, but the judge failed it, because the amount was not there.
4. That is a different rule, like the size of the apples, and only the critique shows it.
5. We wrote into the prompt: do not fail an answer because it is not complete. Nothing changed.
6. Then we added one example of a short answer that passes, and now the judge passed it.
7. So show the judge an example, as Peter did.

### 11. The prompt of the judge

**Picture:** The real prompt of the lesson, shortened: Criterion, PASS, FAIL, one example for each. Each part lights up at its word. At the end the two fields of the reply: critique, passed.

1. This is the prompt of our judge.
2. At the top is one rule, and only one.
3. Then it says when an answer passes, and when it fails.
4. Next come some examples: a wrong amount fails, and the same fact in other words passes.
5. It also says what the judge must ignore: the tone and the length.
6. The reply has two fields: the critique and the verdict.
7. For a second rule, write a second judge.

### 12. When faults are rare

**Picture:** A field with a thousand small dots, twenty are red. The judge lifts 67 dots out: 18 red ones and 49 grey ones. Beside it the juice crate, nearly full of good apples.

1. In a good year, almost all the apples are good, and this brings a new problem.
2. Take a thousand answers, and only twenty have a fault.
3. Say that your judge finds ninety percent of the faults: that is eighteen.
4. But it also fails five percent of the good answers, and that is forty-nine.
5. So a person must read sixty-seven answers, and only eighteen of them have a fault.
6. Most of this pile is good answers, so repair that kind of mistake first.

### 13. Which one is better?

**Picture:** The market stall. A guest tastes two apples, and the first one wins. Then the plates change places. At the right two answers, A and B, do the same: the first place wins both times, so it is a tie.

1. Sometimes you have no clear rule. Which of two apples tastes better?
2. At the market, a hungry guest often likes the first one, just because it comes first.
3. So Peter lets the guest taste again, and he changes the order.
4. A judge that compares two answers can have the same habit. It is called position bias.
5. In tests from two thousand twenty-three, a new order changed half the decisions of one model.
6. So ask two times, and change the order.
7. If the same answer wins both times, it wins. If not, it is a tie.

### 14. Try it

**Picture:** A sheet with forty lines and two columns: you and the judge. The lines where the two disagree light up. At the left the market crate, full of good apples of all sizes.

1. Take forty answers of your bot, and grade each one yourself: pass or fail.
2. Write one rule, and let a judge grade the same forty.
3. Count the faults that it found, and count the good answers that it passed.
4. Read each critique where you and the judge disagree.
5. Then change the rule or add an example, and count again.
6. Do the test again when you change the model, the prompt or the bot.
7. Check the judge first, and only then believe its numbers.
