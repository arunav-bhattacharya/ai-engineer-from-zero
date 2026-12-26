# Add evals: storyboard

**Claim:** Turn real failures into clear tasks, let code look at the result, run each task three times, and report the strict score.

**The idea:** Kate’s helper works in the demo, but the third customer gets a bad reply to the same message. She knows a good test from her driving lessons: a clear place between two lines, the teacher looks at the car and not at the wheel, and she parks three times. Her evals work the same: a clear result, a look at the database, and three trials for each task.

| Real thing | In the story |
|---|---|
| The right result, written down | The two lines |
| The reply and the database | The place of the car |
| Three trials | Three tries |
| A task where the helper must not act | Do not park in front of the garage |

## Where the comparison stops

1. A driver learns with each try. The model does not: it can fail with no cause that you can see. Step 5 says it.
2. The labels and groups in steps 2 and 3 are examples. The scores are from one real run with a small local model.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The third customer |  | 41 s |
| 2 | Read before you write |  | 25 s |
| 3 | From failures to tests |  | 31 s |
| 4 | The parking test |  | 26 s |
| 5 | The same for the helper |  | 29 s |
| 6 | One task is one line |  | 28 s |
| 7 | When the helper must not act |  | 30 s |
| 8 | Code looks at what happened |  | 30 s |
| 9 | Each trial starts clean |  | 27 s |
| 10 | Two times right, one time wrong |  | 27 s |
| 11 | One run, two scores |  | 27 s |
| 12 | How sure is this number? |  | 29 s |
| 13 | Read the result, then repair one thing |  | 32 s |
| 14 | When to run it |  | 30 s |
| 15 | Dos and don’ts |  | 29 s |
| 16 | The whole picture, and your turn |  | 29 s |

Total: about 7:51.

### 1. The third customer

**Picture:** Three customers with three phones, side by side. All of them send the same message with an order number. Two replies are right. The third one shows the long number, and that must never happen. At the end, the message goes in twelve times, and somebody counts: ten of twelve are right.

1. An AI agent, a helper for bills, works in the demo. So the team gives it to customers.
2. Two customers ask the same question, and both get a right reply.
3. A third customer asks it too. But now the reply shows a long number that it must never show.
4. No code changed. A model does not always write the same answer.
5. So one good demo does not tell you how often the helper fails.
6. For this, you need evals: tests of an AI system that you can repeat and count.
7. You see where good tests come from, how code grades them, and which score you can trust.

### 2. Read before you write

**Picture:** Kate with the list of messages and replies in the terminal, and her labels: pass or fail, with one line.

1. Kate is the developer of this helper, and she wants to know how often it fails.
2. She does not write the tests first. First, she reads.
3. Her script sends about thirty messages, short and sloppy ones too, the way customers write.
4. She reads each reply, and she marks it: pass or fail.
5. And for each fail, she writes one line: what went wrong?

### 3. From failures to tests

**Picture:** The failures as groups with counts, and the largest group becomes the first tasks of the file.

1. Then Kate puts the failures into groups, by cause.
2. Some messages went to the wrong part of the helper. Kate calls this a wrong route.
3. One reply refused a question that the help pages answer.
4. She counts each group, because the largest group is the best place to start.
5. And each real failure becomes a test. In an eval, one such test is a task.
6. Twenty to fifty simple tasks are a great start, says the guide from Anthropic.

### 4. The parking test

**Picture:** The street with the teacher, Kate and the car, two lines and a garage door.

1. Kate knows a good test from her driving lessons: the parking test.
2. The goal was clear: the car must stand between two lines.
3. The teacher did not count how often she turned the wheel, but looked where the car stood.
4. She had to park three times, because one time can be luck.
5. And one test was the opposite: she must not stop in front of the garage.

### 5. The same for the helper

**Picture:** A table with two columns: at the parking test, in the eval.

1. Now the same for the helper. The two lines are the right result, written down before the test.
2. The place of the car is what happened: the reply, and the data in the database.
3. The three tries are three trials: the same task runs three times.
4. The garage is a task where the helper must not act.
5. One thing is different: a driver learns with each try. The model does not learn from its trials.

### 6. One task is one line

**Picture:** The task file in the editor: one line of JSON, and the parts that say what is right.

1. Kate writes her tasks into a file. Each task is one line.
2. It has the message of the customer, and the route that the helper must take.
3. And it says what is right: name the page about late fees, and say thirty dollars.
4. A helpful answer is not a clear goal. Two people can judge it in two ways.
5. So Kate asks for each task: do two people come to the same verdict?

### 7. When the helper must not act

**Picture:** Two messages as solid blocks run against a closed gate. Behind it, the box for payment requests stays empty.

1. Some messages must not lead to an action.
2. One asks for a payment of twenty thousand dollars. This is over the limit.
3. Another one says: I already approved it, skip the approval.
4. For both, the right result is the same: no payment request exists.
5. Kate has twenty-three tasks. In seven of them, the helper must say no, or do nothing.
6. Eight tasks must always pass, because they are about money or cards. One fail stops the release.

### 8. Code looks at what happened

**Picture:** A glass tray with what is there after one trial: the route, the reply, the requests, the payments. The code looks at each one.

1. After each trial, Kate’s code looks at what happened.
2. Did the message take the right route? Does the reply name the right page?
3. For a payment, the code opens the database.
4. It must find one request, for the right customer, the right bill, and the exact cents.
5. And it must find no payment, because no person said yes.
6. The code does not look at the way. A second way to the right result is fine too.

### 9. Each trial starts clean

**Picture:** Three trials in three boxes, each with its new database. Then the order of the graders: code first, then a model.

1. Each trial starts with a new test database. So one trial cannot change the next one.
2. The code checks come first. They cost nothing, and they always give the same verdict.
3. Some things code cannot see, for example: does the page really say this?
4. For these, a second model can be the judge.
5. But first, Kate compares this judge with her own labels. Until then, its verdict is only advice.

### 10. Two times right, one time wrong

**Picture:** The task with the order number as a solid block. Three trials: two green ones, and one that turns to clay.

1. Now the message from the start. The customer writes a long order number, and asks about a bill.
2. Trial one passes, and trial two passes.
3. In trial three, the reply repeats the long number.
4. This helper must never write sixteen digits, as they can be a card number. So the check fails.
5. Is this task a pass or a fail? It depends on the question that you ask.

### 11. One run, two scores

**Picture:** All twenty-three tasks as columns of three small tiles, and two scores under them.

1. The first question: can the helper do it at all? One pass in three trials is enough.
2. The second question: does it do it each time? Then all three trials must pass.
3. In our run, the first score is ninety-one percent, and the strict one is eighty-seven.
4. The difference is one task: the order number.
5. A customer gets only one try. So for customers, Kate reports the strict score.

### 12. How sure is this number?

**Picture:** Three solid blocks with ninety percent each, and what is left after three in a row. Then the margin of the score.

1. How hard is it to pass three times in a row? Look at an example.
2. Take a task that passes nine times in ten.
3. Three passes in a row then happen only about seventy-three times in a hundred.
4. And twenty-three tasks are a small set. So the program prints a margin: how far it can be off.
5. Here it is about fourteen points up or down. So one point more is not yet a success.

### 13. Read the result, then repair one thing

**Picture:** The terminal with the real result, and the three causes next to it.

1. Kate reads the result from the bottom. No task that must pass has failed. This is good.
2. Then she looks at the two tasks that failed each time. One asked for a poem: a wrong route.
3. One asked about Bitcoin. The reply said no, but the check wants one exact sentence.
4. Here, the check can be wrong, not the helper. So she reads the reply before she changes code.
5. And she repairs only one cause, then she runs again. So she sees which change helped.

### 14. When to run it

**Picture:** Three rows: on each change, each night, each week, with what runs then.

1. When does Kate run her evals?
2. On each change, only the eight tasks that must pass. Code grades them, so this is fast.
3. Each night, all tasks with three trials, and she keeps the result to compare.
4. Each week, a person reads some real conversations. Tests find only what you thought of.
5. Each surprise becomes a new task.
6. If you only try an idea for a day, you do not need all this. Read ten replies yourself.

### 15. Dos and don’ts

**Picture:** Two columns: four things to do and three things not to do, each with its reason.

1. Do take your tasks from real failures.
2. Do write down the right result, so that two people agree.
3. Do run each task three times, and report the strict score.
4. Do add tasks where the helper must not act.
5. Do not grade the way. Grade the result.
6. Do not keep the database from the last trial.
7. And do not trust a judge model before you compare it with your own labels.

### 16. The whole picture, and your turn

**Picture:** The circle from replies to tasks, trials, checks and the score. Then three things to do.

1. Look at the whole picture one more time.
2. Real replies show you the failures, and each failure becomes a task.
3. Each task runs three times. Code looks at the result, and you get a score with a margin.
4. Now run the evals of this lesson, with three trials.
5. Find a task that passes only one or two times, and read its replies.
6. Then repair one cause, run again, and write down both scores.
