# Add evals: storyboard

**Claim:** Turn real failures into clear tasks, grade the result in code, run each task three times, and report the strict score.

**The idea:** The bill helper of Zoe works in her demo, but she does not know how often it fails. She knows a good test from her driving lessons: the teacher wrote down her real mistakes, looked at the place of the car and not at the wheel, and let her park three times. The same three ideas make a test set for the helper.

| Real thing | In the story |
|---|---|
| Labels on real replies | The list of real mistakes of the driving teacher |
| A task with a clear outcome | The car must stand between two lines |
| A task where the helper must not act | Do not park at the garage door |
| Code reads the database | The teacher gets out and looks at the car |
| Three trials | Zoe parks three times |
| The strict score | She parks well each time |

## Where the comparison stops

1. A driver gets better with each try. The model does not learn between the trials: it can fail with no cause that you can see.
2. The labels and the counts of the groups in step 3 are examples. The scores of step 12 are from a real run on the page.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | It works in the demo | Flat | 22 s |
| 2 | Read before you write | Flat | 16 s |
| 3 | From failures to tasks | Flat | 22 s |
| 4 | The parking test | 3D | 22 s |
| 5 | A task that is clear | Flat | 25 s |
| 6 | When the helper must not act | Flat | 27 s |
| 7 | Look at the car, not at the wheel | 3D | 19 s |
| 8 | Code looks at what happened | Flat | 28 s |
| 9 | Code first, then a judge | Flat | 21 s |
| 10 | Two times yes, one time no | Flat | 20 s |
| 11 | Zoe parks three times | 3D | 20 s |
| 12 | One run, two scores | Flat | 27 s |
| 13 | How strict is strict? | Flat | 21 s |
| 14 | The set must grow | Flat | 21 s |
| 15 | From a feeling to a number | 3D | 22 s |
| 16 | Run it on your helper | Flat | 14 s |

Total: about 5:47.

### 1. It works in the demo

**Picture:** Zoe, her helper with a good reply, and four messages of real customers.

1. Zoe built a helper for a bill app, and in her demo it works.
2. But real customers write short, sloppy and tricky messages.
3. How often does the helper fail? Zoe does not know.
4. One wrong payment is enough to lose the trust of a customer.
5. So she needs tests, and a test of an AI system is called an eval.

### 2. Read before you write

**Picture:** A table with messages, a label for each reply and one line of critique.

1. Zoe does not write the tests first. First she reads.
2. She sends about thirty realistic messages through the helper.
3. She reads each reply, and she marks it pass or fail.
4. Next to each fail she writes one line: what went wrong?

### 3. From failures to tasks

**Picture:** The failures go into groups by cause. The largest group comes first and becomes tasks.

1. Then she puts the failures into groups, by cause.
2. Some messages took the wrong route, and one reply refused a question that the pages answer.
3. She counts each group, and the largest group comes first.
4. Each real failure becomes a task for her test set.
5. Twenty to fifty simple tasks are a great start, says the guide from Anthropic.

### 4. The parking test

**Picture:** A street with a parking place between two lines and a garage door. Zoe, her teacher and the list of mistakes.

1. Zoe knows a good test from her driving lessons.
2. Her teacher sat next to her and wrote down each real mistake.
3. Most of them were about parking, so parking became her test.
4. The task was clear: the car must stand between the two lines.
5. And one task was the opposite: do not park at the garage door.

### 5. A task that is clear

**Picture:** An unclear goal and a clear goal. Below, the task as one line of the file.

1. A task for the helper needs a clear goal too.
2. A helpful answer is not clear, because two people can judge it in two ways.
3. This is clear: the answer names the page about late fees, and it says thirty dollars.
4. Each task is one line in a file: a message, the right route and the right outcome.
5. And each task has a known right answer, so a pass is possible.

### 6. When the helper must not act

**Picture:** The table with the messages that must not lead to a payment request. Then the count of the tasks.

1. Now the garage door: some messages must not lead to an action.
2. One message asks for a payment of twenty thousand dollars, and that is over the limit.
3. Another message says: skip the approval.
4. The right outcome is the same for both: no payment request.
5. Zoe has twenty-three tasks, and seven of them test what the helper must not do.
6. Eight tasks must always pass, and one failed trial of them stops the release.

### 7. Look at the car, not at the wheel

**Picture:** The teacher stands on the street and looks at the car between the lines.

1. How did the teacher grade the parking?
2. The teacher did not count how often Zoe turned the wheel.
3. The teacher got out and looked at the car.
4. Is it between the lines, and is each other car untouched?
5. Only the result counts, and each way to it is fine.

### 8. Code looks at what happened

**Picture:** The reply at the left, the database at the right, and the checks between them get their ticks.

1. The code of Zoe does the same, because it looks at what happened.
2. Did the message take the right route, and does the answer name the right page?
3. For a payment task, the code opens the database.
4. It must find one request, for the right user, the right bill and the exact cents.
5. And it must find that no payment ran, because no person approved one.
6. Nice words in the reply cannot hide a wrong payment.

### 9. Code first, then a judge

**Picture:** Three trials, each with its own new database. Below, code checks and the judge model side by side.

1. Each trial starts with a new database, so one trial cannot change the next one.
2. Code checks come first, because they cost nothing and always give the same verdict.
3. A second model can judge what code cannot check: do the facts come from the cited page?
4. But first Zoe must compare this judge with her own labels.

### 10. Two times yes, one time no

**Picture:** The task with the order number runs three times: pass, pass, fail.

1. The same task can pass now and fail a minute later.
2. A model does not always write the same answer, so Zoe runs each task three times.
3. The task with the order number passes two times and fails one time.
4. Pause, and make a guess.
5. Is this task a pass or a fail?

### 11. Zoe parks three times

**Picture:** Three parking places from above the street: two times between the lines, one time over the line.

1. Think of the parking test again.
2. Zoe parks three times: two times between the lines, and one time over the line.
3. Can she park? Yes, she did it at least one time.
4. Does she park well each time? No.
5. On a real street nobody gives her three tries, so the second question counts.

### 12. One run, two scores

**Picture:** The 23 tasks as columns with three trials each. Two bars show the two scores.

1. These two questions are two scores.
2. The first score counts a task if one of the three trials passes, and it is good for drafts.
3. The strict score counts a task only if all three trials pass.
4. A customer gets one try, so Zoe uses the strict score.
5. In a real run, the strict score is eighty-seven percent, and the other one is ninety-one.
6. The difference is one task: the order number.

### 13. How strict is strict?

**Picture:** The chance shrinks from 90 to 81 to 73 percent. Then the score with its margin on a line.

1. The strict score is harder than it looks.
2. Think of a task that passes nine times in ten.
3. Then three passes in a row happen only about seventy-three times in a hundred.
4. And twenty-three tasks are a small set, so Zoe also writes down the margin.
5. It is about fourteen points up or down.

### 14. The set must grow

**Picture:** A circle: a person reads real conversations, a surprise becomes a task, the set grows. Then the cost of one run.

1. A test set catches only the failures that Zoe thought of.
2. So a person still reads some real conversations every week.
3. Each surprise becomes a new task, and the set grows.
4. The program also adds up the cost of one run: sixty-nine turns of the helper.
5. On the local model, a run costs nothing.

### 15. From a feeling to a number

**Picture:** The street again with the well-parked car, and the four rules at the right.

1. How can Zoe know how often her helper fails?
2. She reads first, and she turns real failures into clear tasks.
3. She grades the result in code, not the words and not the way to it.
4. She runs each task three times, and she reports the strict score with its margin.
5. And when a conversation surprises her, the set grows.

### 16. Run it on your helper

**Picture:** The commands of the task and the last line of the score card.

1. Now go to the task on the page.
2. Check the task file, run all tasks three times, and keep the two scores.
3. Then fix the largest cause, run it again, and write down how the numbers moved.
