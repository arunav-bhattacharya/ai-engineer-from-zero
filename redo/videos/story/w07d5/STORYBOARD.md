# LLM as judge: storyboard

**Claim:** A second model can grade what code cannot see, but only with one clear rule, and only after you measured its two kinds of mistake on answers that you graded yourself.

**The idea:** The help bot adds an invented sentence to a right answer, and the test in code is green. Olivia lets a second model compare each answer with its source, gives it one rule, and then tests this judge on forty answers with a known grade. The comparison comes one time: a farmer who tests a new helper with apples that he already checked.

| Real thing | In the story |
|---|---|
| The answers of the bot | The apples |
| The judge | The new helper |
| Your labels | The notebook of Peter |
| A missed fault | A bad apple at the market |
| A false alarm | A good apple in the wrong crate |

## Where the comparison stops

1. The farm is in step 3, and step 4 gives each part its place. All other steps show software.
2. Peter can teach his helper by talking. A judge learns nothing: you change its prompt, and you measure again.
3. The company and its help pages are the story. The grades come from real runs on our computer (qwen3.5:4b and qwen3.5:9b, forty labeled answers of the course). The hundred and the thousand answers are calculated examples.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The sentence that nobody wrote |  | 42 s |
| 2 | What code can check |  | 39 s |
| 3 | A new helper on the farm |  | 35 s |
| 4 | What each part means |  | 23 s |
| 5 | One call with one rule |  | 34 s |
| 6 | The judge reads the answer |  | 30 s |
| 7 | Forty answers with a known grade |  | 32 s |
| 8 | One number hides the problem |  | 33 s |
| 9 | A clear rule helps |  | 30 s |
| 10 | Read the reason |  | 41 s |
| 11 | When faults are rare |  | 30 s |
| 12 | Two answers and no rule |  | 29 s |
| 13 | When to use a judge |  | 36 s |
| 14 | Dos and don’ts |  | 43 s |
| 15 | The whole picture, and your turn |  | 29 s |

Total: about 8:27.

### 1. The sentence that nobody wrote

**Picture:** A customer on the stairs of a house, the phone with the help bot, and behind the scene the two sentences of the answer. The test is a cover with one window: it sees only the 30 dollars and says pass. Without the cover, the second sentence is red: invented. At the title, the judge compares both sentences with the help page and says fail.

1. A customer pays a bill too late, and asks your help bot about the fee.
2. The bot says: the late fee is thirty dollars, and it doubles after sixty days.
3. Your test looks for the thirty dollars, finds them, and lets the answer pass.
4. But no help page says that the fee doubles: the bot invented it.
5. Now the customer is afraid of a fee that does not exist, and your test is green.
6. The cure is an LLM judge: a second model that reads each answer and compares it with the source.
7. In this video, you write one clear rule, you test the judge itself, and you compare two answers.

### 2. What code can check

**Picture:** The editor with the check in code, and the terminal with a green result. Then two lists: what code sees, what needs a reader.

1. Olivia is a developer, and she wrote this test for the help bot of a bill app.
2. It is one line of code: is the text with the thirty dollars in the answer?
3. Such a check is fast, it costs nothing, and it gives the same result each time.
4. So use code for all that has a fixed form: an amount, a date, a link, a length.
5. But is each fact in the answer also on the help page?
6. For this question, somebody must read and understand the two texts.
7. Olivia can do it for ten answers, but the bot writes thousands.

### 3. A new helper on the farm

**Picture:** The sorting table of an apple farm: twelve apples with numbers, two crates, and the notebook of Peter.

1. Peter has the same problem on his farm, because he cannot look at each apple himself.
2. He has a new helper, and she puts the good apples and the bad ones into two crates.
3. Before he trusts her, he gives her twelve apples that he already checked.
4. Six are good, and six are bad, and his notebook says which.
5. She finds five of the six bad ones, but one bad apple goes to the market.
6. And she put three good apples to the bad ones, because she thought that they were too small.

### 4. What each part means

**Picture:** A table with four rows: on the farm, in your tests.

1. The apples are the answers of your bot, and the helper is the judge.
2. The notebook of Peter is a set of answers that you graded yourself, and each grade is a label.
3. A bad apple at the market is a fault that the judge does not see.
4. And a good apple in the wrong crate is a false alarm.

### 5. One call with one rule

**Picture:** A tray of glass, the prompt of the judge: rule, source, question, answer as solid blocks. Out comes the verdict: a reason and pass or fail.

1. A judge is one more call to a model, and its prompt, the text that you send, has four parts.
2. First comes the rule: each fact in the answer must be in the source.
3. Then come the source, the question of the customer, and the answer of the bot.
4. Write only one rule, because then you know what a fail means.
5. The judge sends back a short reason, and then pass or fail.
6. Do not ask for a grade from one to five, because nobody knows what a three means.

### 6. The judge reads the answer

**Picture:** The real terminal: the first answer passes, the second one fails, with the reason of the judge.

1. Olivia gives the judge two answers to the same question.
2. The first one says only that the late fee is thirty dollars, and it passes.
3. The second one is the answer from the start, with the sixty days.
4. This time, the result is a fail, and the reason names the invented part.
5. So the judge sees what the check in code cannot see.
6. But the judge is a model too, so how often is it wrong?

### 7. Forty answers with a known grade

**Picture:** Forty tiles in two glass trays: 20 with a fault, 20 good. The judge grades them. 19 faults are found, one escapes. 15 good ones pass, five turn clay.

1. To find out, you test the judge as Peter tested his helper.
2. We took forty answers and graded each one by hand: twenty good, twenty with a fault.
3. Then a small model on our computer graded the same forty.
4. It found nineteen of the twenty faults, so only one bad answer went through.
5. But it let only fifteen of the twenty good answers pass, and five were false alarms.
6. Count these two numbers apart, because each one tells you about a different mistake.

### 8. One number hides the problem

**Picture:** A judge that passes everything: 95 good answers, 5 with a fault. Agreement 95%, faults found 0.

1. Why not one number, such as the share of answers where you and the judge agree?
2. Take a hundred answers, and only five of them have a fault.
3. Now take a lazy judge that lets each answer pass, and does not read one.
4. It agrees with you ninety-five times out of a hundred, and this looks very good.
5. But it found none of the five faults, so it is worth nothing.
6. The two numbers show this at once: all good answers passed, and no fault found.

### 9. A clear rule helps

**Picture:** A table of four real runs: small and larger model, each with a vague question and with one clear rule.

1. How do you make a judge better? We changed two things, and we counted again.
2. First, we asked with no rule: is this answer good?
3. Then the small model let only eleven of the twenty good answers pass.
4. You saw the result with the clear rule: fifteen. So the rule saved four good answers.
5. After that, we gave the same rule to a larger model.
6. It found all twenty faults, and nineteen good answers passed.

### 10. Read the reason

**Picture:** One answer that is short but true. The judge fails it, and its reason names another rule. A sentence in the prompt changes nothing, an example does.

1. The counts show how often the judge is wrong, and its reasons show why.
2. A customer asked for the late fee, and the bot said only: you pay a fee if you are late.
3. Each word of it is on the help page, but the judge failed it, because the amount was missing.
4. That is a different rule: our rule looks for invented facts, and not for missing ones.
5. So we wrote into the prompt that a short answer is fine, but the judge failed it again.
6. Then we added an example: a short answer, with the result pass.
7. Now it passed, so show the judge what you mean.

### 11. When faults are rare

**Picture:** A big glass box with 1,000 answers. Out of it comes a pile of 67 flags: 18 clay, 49 white.

1. In real use, most answers are good, and this brings a surprise.
2. Take a thousand answers, and twenty of them have a fault.
3. Say that your judge finds eighteen of the twenty, which is good.
4. It is wrong for only five percent of the good answers, but that is forty-nine false alarms.
5. So a person gets sixty-seven answers to read, and most of them are fine.
6. If faults are rare, work on the false alarms first.

### 12. Two answers and no rule

**Picture:** Two solid cards A and B on two places. The judge picks the first place. Then the cards change places.

1. Sometimes you cannot write a rule: which of two answers is more friendly?
2. Then show the judge both answers, and ask which one is better.
3. But a judge can prefer the first place, only because it reads it first.
4. This is called position bias, so ask two times, and change the order.
5. If the same answer wins both times, it is really better.
6. If each place wins one time, call it a tie.

### 13. When to use a judge

**Picture:** Three questions with an answer: a fixed form, a rule in words, a decision of a person.

1. When do you use a judge? Ask three questions about your rule.
2. Can code check this rule, such as an amount or a link?
3. Then write a check in code, because it is fast, and it is always the same.
4. Does somebody have to read the text, but you can write the rule in one sentence?
5. Then use a judge, and measure it before you trust it.
6. Do two people in your team grade the same answer in different ways?
7. Then talk about the rule first, because no judge can guess it.

### 14. Dos and don’ts

**Picture:** Two columns, each line with its reason.

1. Four things help.
2. Grade some answers yourself first, because you need them to test the judge.
3. Give each rule its own judge, because then a fail has one meaning.
4. Read the reason of each wrong grade, because it shows which rule the judge used.
5. Measure again after each new model or prompt, because the numbers change.
6. And do not do these three things.
7. Do not report one number for the judge, because it can hide a blind one.
8. Do not let a new judge stop a release, because you do not know its mistakes yet.
9. Do not test on the examples from the prompt, because the judge already knows the result.

### 15. The whole picture, and your turn

**Picture:** The full track as solid blocks: answer, code check, judge, person. Under it, one task for the project of the viewer.

1. So each answer passes two gates, first the code and then the judge.
2. The code looks at the form, and the judge looks at the meaning.
3. And your own labels tell you how much you can trust the judge.
4. Now take one rule from your own project that code cannot check.
5. Grade ten real answers by hand, and write down why each one fails.
6. This list is the first test for your judge.
