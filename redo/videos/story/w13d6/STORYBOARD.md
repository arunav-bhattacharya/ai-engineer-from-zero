# Fix what evals found: storyboard

**Claim:** Give each failure a price, find out if the rule is missing or broken, and change one thing for each run.

**The idea:** Three tests of the helper fail. A new baker shows the two kinds of failure: a rule that is not on the recipe card needs a line on the card, and a rule that he forgets needs a timer. The helper gets a new rule in the prompt and a repair step in code, and a comparison task by task proves each fix.

| Real thing | In the story |
|---|---|
| The model | The new baker |
| The prompt | The recipe card |
| A specification gap | The card says nothing about nuts |
| A generalization failure | The baker forgets a rule that is on the card |
| A check in code | The timer |
| The baseline | The bread from before the change |

## Where the comparison stops

1. A baker learns from yesterday, but the model knows only its prompt. The video says so.
2. The regression set and the held-out set have no partner in the bakery. They are flat.
3. The counts come from an earlier run of the course with recorded replies. Your counts are different.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Three open failures | Flat | 25 s |
| 2 | A price for each failure | Flat | 31 s |
| 3 | A new baker | 3D | 23 s |
| 4 | The rule is on the card | 3D | 18 s |
| 5 | Two kinds of failure | Both | 25 s |
| 6 | The rule that nobody wrote | Flat | 29 s |
| 7 | The rule that the model breaks | Flat | 21 s |
| 8 | Three possible fixes | Flat | 22 s |
| 9 | One chance to repair | Flat | 21 s |
| 10 | Did it help? | Flat | 19 s |
| 11 | Read the flips first | Flat | 24 s |
| 12 | One change for each batch | 3D | 23 s |
| 13 | Keep each fixed failure | Flat | 21 s |
| 14 | New tasks find new failures | Flat | 28 s |
| 15 | Do not show the test | Flat | 25 s |
| 16 | Write it down | Flat | 25 s |
| 17 | What to remember | Flat | 27 s |

Total: about 6:47.

### 1. Three open failures

**Picture:** The result of the first run: fifteen tasks, three of them fail. Zoe asks which one comes first.

1. Zoe's helper for bill payments has its test results.
2. Fifteen tasks ran, each one three times, and three tasks still fail.
3. The first one refuses a question about the late fee, one time in three.
4. The second one takes a question about the largest payment down the wrong path.
5. The third one takes a question about Bitcoin down the wrong path too.
6. Which one does she fix first?

### 2. A price for each failure

**Picture:** A table: how often a task fails, times what it costs. The order changes.

1. She gives each failure a price: how often it happens, times what it costs.
2. A wrong answer about a policy can bring a complaint, or a fee that you must pay back.
3. In this example, such an answer costs twenty dollars.
4. The late fee fails one time in three, so it costs about six dollars and sixty-seven cents.
5. The other two fail each time, so they cost the full twenty dollars.
6. These two come first.
7. The prices are examples. Real prices come from support and finance.

### 3. A new baker

**Picture:** A small bakery: a new baker, the recipe card, a cake with nuts. The card gets a new rule.

1. Now the order is clear. What is the cheapest fix that works?
2. Zoe thinks of a small bakery with a new baker.
3. One day, he puts nuts in a cake for a guest who cannot eat nuts.
4. The recipe card says nothing about nuts, so he does not know the rule.
5. The fix is cheap: write the rule on the card.

### 4. The rule is on the card

**Picture:** The same bakery. The bread is burnt, the card has the rule. A timer rings.

1. The next day, he burns the bread.
2. This time, the card has the rule: thirty minutes in the oven.
3. He knows the rule, but sometimes he forgets it.
4. The same rule in larger letters does not help much.
5. A timer helps, because it rings each time.

### 5. Two kinds of failure

**Picture:** The same bakery. Each part gets its name of the software.

1. The baker is the model, and the recipe card is the prompt.
2. A rule that is not on the card is a specification gap. You write the rule.
3. A rule that is on the card, and still breaks, is a generalization failure.
4. The timer is a check in the code.
5. One thing is different.
6. A baker learns from yesterday, but the model knows only what its prompt says.

### 6. The rule that nobody wrote

**Picture:** The Bitcoin question goes to the account path. The router prompt has no rule. Zoe writes it.

1. Back to the helper, and to the question about Bitcoin.
2. The router sends it to the account path, but it belongs to the policy path.
3. Zoe searches the prompt of the router for a rule, and she finds nothing.
4. So this is a specification gap, and she writes the rule.
5. A question about what is allowed is policy, even when it mentions a payment.
6. She adds a few examples of the same kind, but not the test question itself.

### 7. The rule that the model breaks

**Picture:** The late fee answer cites a source that the search never found. A check in code refuses.

1. The late fee is the other kind.
2. The prompt already says: use only the sources that you were given.
3. But one time in three, the answer names a source that the search never found.
4. A check in the code sees this, and it refuses the answer.
5. This is safe, but the user gets no help.

### 8. Three possible fixes

**Picture:** A table with three fixes and their costs. The cheapest one that can work wins.

1. Zoe compares three fixes before she writes any code.
2. A larger model needs a paid call for most messages.
3. A second model as a judge needs a hundred examples with labels, or more.
4. One repair step needs one more local call, and only after a failure.
5. She takes the cheapest fix that can work: the repair step.

### 9. One chance to repair

**Picture:** The answer with the wrong source goes back one time. The second answer is right.

1. The repair works like this.
2. The code sends the answer back to the model with one short message.
3. The message names the wrong source, and it lists the right ones.
4. The second answer names a right source, so the user gets it.
5. If the second answer is wrong too, the helper refuses, as before.

### 10. Did it help?

**Picture:** Two runs of fifteen tasks: twelve and thirteen pass. What changed?

1. The fix is in. How do you know that it helped?
2. Before, twelve of the fifteen tasks passed. Now thirteen pass.
3. So the score goes from eighty percent to eighty-seven.
4. Is this one fix? Or is it two fixes and one new fault?
5. Pause, and make a guess.

### 11. Read the flips first

**Picture:** The two runs, task by task. Only one task flips.

1. The score alone cannot say it.
2. So Zoe compares the two runs task by task.
3. A task that goes from fail to pass is fixed.
4. A task that goes from pass to fail is broken.
5. Here one task flips: the late fee, from two passes of three to three of three.
6. No other task flips, so the repair helped, and it broke nothing.

### 12. One change for each batch

**Picture:** The bakery again: two changes on one day, then one change against the old bread.

1. The baker knows this rule too.
2. One day, he changes the flour and the oven time together, and the bread is better.
3. Which change helped? He cannot say.
4. So he now changes one thing, and he compares the new bread with the old one.
5. Zoe does the same. She makes one change for each run, and she compares it with a baseline.

### 13. Keep each fixed failure

**Picture:** The fixed task goes into the suite. Eight new tasks come from real traces: 15 becomes 23.

1. The failure is gone. How do you make sure that it stays gone?
2. Zoe keeps each fixed task in the test suite, which runs at each change of the code.
3. These tasks are the regression set.
4. She also reads real traces, and she makes eight new tasks from them.
5. Now the suite has twenty-three tasks.

### 14. New tasks find new failures

**Picture:** Two tasks fail for new reasons: the answer step and the search.

1. New tasks often bring the score down. This is their job.
2. One new question is about a payment at nine in the evening.
3. The search finds the right text, but the answer uses another one.
4. The question about the largest payment takes the right path now, and it still fails.
5. Its text is number eight in the search, and only four texts reach the model.
6. So the next fixes belong to the search and to the answer step.

### 15. Do not show the test

**Picture:** Left: the test question in the prompt, the score jumps. Right: other examples and a held-out set.

1. One shortcut looks good, but it is wrong.
2. You can put the failed question into the prompt as an example.
3. Then the score jumps, but the test measures nothing, because the model has seen the answer.
4. So use other examples of the same kind.
5. And keep a few tasks that you never look at while you change the prompt.
6. These tasks are the held-out set.

### 16. Write it down

**Picture:** The entry of the failure log with four parts, and a score with its size.

1. The fix is proved. What do you write down?
2. Zoe writes four parts: the symptom, the cause, the fix, and the guard.
3. The guard is the test that stays in the suite.
4. And each score gets its size.
5. It was eighty percent on fifteen tasks, and it is ninety-one percent on twenty-three tasks.
6. The sizes are different, so this is not a clean comparison, and she says so.

### 17. What to remember

**Picture:** Five cards, one for each idea. Then the lab.

1. You can use this loop for each failure.
2. Give it a price before you fix it.
3. If the rule is missing, write the rule.
4. If the rule is there and it still breaks, add a check in the code.
5. Change one thing for each run, and compare task by task.
6. Keep each fixed failure as a test.
7. In the lab, you fix the router, and you compare the two runs.
