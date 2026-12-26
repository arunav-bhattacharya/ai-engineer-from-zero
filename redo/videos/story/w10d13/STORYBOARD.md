# Prompt experiments with a sealed test: storyboard

**Claim:** Messages that shaped a prompt cannot judge it. Keep one set to repair, one to choose, and one that stays sealed, and set the limits before the first run.

**The idea:** All twenty tests pass, and the next customer lands in the wrong queue. Zoe runs an experiment with three sets, a margin, a pull request, and a way back.

| Real thing | In the story |
|---|---|
| The exercise sheet | The repair set |
| The practice test | The choice set |
| The real test | The holdout |

## Where the comparison stops

1. A person who learns answers by heart also learns some rules. A prompt can hold a test message word for word and learn nothing.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Twenty of twenty |  | 37 s |
| 2 | The change that looked good |  | 28 s |
| 3 | Twenty new messages |  | 25 s |
| 4 | The way to a license |  | 25 s |
| 5 | Three sets of messages |  | 23 s |
| 6 | Why only the score? |  | 28 s |
| 7 | Two versions, one run |  | 28 s |
| 8 | How much better is better? |  | 23 s |
| 9 | Stop before you run out |  | 31 s |
| 10 | No winner is a result too |  | 29 s |
| 11 | Break the seal one time |  | 30 s |
| 12 | A word with a new meaning |  | 33 s |
| 13 | Go back first, then repair |  | 39 s |
| 14 | When do you need this? |  | 30 s |
| 15 | Dos and don'ts |  | 35 s |
| 16 | Ask which twenty |  | 27 s |

Total: about 7:51.

### 1. Twenty of twenty

**Picture:** A customer with a phone. The message flies to a sorter, a block with a green sign: 20 of 20. Under it are two trays, Disputes and Other. The message falls into Other and turns to clay. The green sign stays. Then three trays with messages come up, and the third one is closed with a seal.

1. A customer writes: I think I was overcharged for water. This is work for the team for disputes.
2. But an AI model sorts the messages, and it puts this one into the queue for other things.
3. Zoe, the developer, tested her instructions for the model, the prompt. All twenty messages passed.
4. So why does the next customer land in the wrong queue?
5. The prompt learned the test, and not the job. You need a prompt experiment with a sealed test.
6. In this video, you learn which messages can judge a prompt, when to stop, and how to go back.

### 2. The change that looked good

**Picture:** The pull request with the file prompts/triage.txt: seven green lines with copied phrases. One of them is lit. Beside it the new message with other words.

1. The prompt is a file in Git, like code. It tells the model which team gets which message.
2. In the first test, seven of twenty messages failed.
3. So Zoe copied a phrase from each of them into the prompt, together with its queue.
4. One phrase is: overcharged on the internet. After that, the test says twenty of twenty.
5. But the new customer writes: overcharged for water. This phrase is not in the prompt.

### 3. Twenty new messages

**Picture:** Two bars for the old prompt and two for the new one: on the twenty messages of the test, and on twenty new messages.

1. Zoe takes twenty messages that the prompt never saw.
2. The old prompt gets thirteen of them right. The prompt with the copied phrases gets thirteen too.
3. So all this work changed nothing for the customers.
4. Messages that shaped a prompt cannot judge it.
5. These numbers come from a small lab. Simple code plays the model there, so each run is the same.

### 4. The way to a license

**Picture:** 3D: a driving school. A learner with an exercise sheet, then a practice test, then the real test in a closed envelope.

1. Think of how you learned to drive a car. First, you had an exercise sheet with questions.
2. You saw each mistake, and you read why it was wrong.
3. Then came a practice test. It showed only your score.
4. The real test had questions that you never saw, and you took it one time.
5. Nobody gives you a license for a good exercise sheet.

### 5. Three sets of messages

**Picture:** A table that fills row by row: on the way to the license, in the experiment, what Zoe sees.

1. Zoe makes three sets: the first twenty messages, the twenty new ones, and twenty more.
2. The exercise sheet is the repair set. She reads each failure, and she changes the prompt.
3. The practice test is the choice set. It compares versions, and she sees only the scores.
4. The real test is the holdout. It stays sealed until one version wins.

### 6. Why only the score?

**Picture:** 3D: three trays: the first is open, the second is frosted glass with a number on it, the third has a seal. Work goes from left to right.

1. Why does Zoe not read the failures in the choice set?
2. A message that she reads gives her an idea, and this idea goes into the prompt.
3. Then this set is a second exercise sheet, and it can judge nothing.
4. The holdout is for one decision only. The code opens it one time, and it refuses a second look.
5. What you read in a set decides what it can still prove.

### 7. Two versions, one run

**Picture:** The terminal with the real run: v2 with 19 of 20, v3 with 13 of 20. Beside it the two prompt files.

1. Zoe has a second idea. She writes one short example for each queue, and no copied phrases.
2. She starts the run in the terminal. It compares both ideas with the old prompt, on the choice set.
3. The copied phrases get thirteen, like the old prompt, so this idea is out.
4. The short examples get nineteen.
5. An example shows the model what a dispute is. A copied phrase only shows one message.

### 8. How much better is better?

**Picture:** A scale: 13, 14, 15. The line of the margin at 15. A lucky point does not reach it.

1. With only twenty messages, one more right answer can be luck.
2. So Zoe sets a margin before the first run. A new version must win by at least two messages.
3. Why before? After the run, each small gain looks like a good reason.
4. But two of twenty can still be luck. For a small gain, she needs many more messages.

### 9. Stop before you run out

**Picture:** 3D: three blocks for the rounds, and a glass with one dollar that empties with each run.

1. An experiment can go on and on. With one more idea each day, some version wins by luck.
2. So Zoe sets two more limits. The first one is three rounds, and a round is one such comparison.
3. After many rounds, the prompt fits the choice set too well: she keeps what scores well there.
4. The second one is money: one dollar for the full experiment.
5. The code checks this before each call, and it stops when the money is not enough.

### 10. No winner is a result too

**Picture:** The table of the second round: friendlier 19, no change. Without the line for other: 16. The holdout stays closed.

1. The prompt with the examples is the best one now. In the second round, Zoe tries two more ideas.
2. A friendlier tone gets nineteen, the same as before.
3. Then she takes out one line: when you are not sure, answer other. The score falls to sixteen.
4. So nothing wins, and the prompt with the examples stays. The holdout stays closed.
5. She writes this down. The next person does not try the same ideas again.

### 11. Break the seal one time

**Picture:** The holdout opens: 19 against 13. Then the pull request with the scores, the change, the cost, and a green tick of a teammate.

1. Can the prompt with the examples go live? Now Zoe opens the holdout.
2. It gets nineteen of twenty, and the old prompt gets thirteen. The gain is real in this lab.
3. She puts it into the pull request: the change, the scores of all three sets, and the cost.
4. A teammate reads it and says yes. Only then does the new prompt go live.
5. The old version stays ready, because a prompt can fail in ways that no test knew.

### 12. A word with a new meaning

**Picture:** Six new messages with the word refund. Version two sends five of them to the wrong queue. The bars: 1 of 6 and 4 of 6.

1. After the release, customers begin to write: please refund the late fee. This is for the fee team.
2. But one example says that refund means a dispute. So the new prompt sends them to the wrong team.
3. A small check looks for exactly this. It runs the new and the old prompt on six fresh messages.
4. The new one gets one of six right, and the old one gets four.
5. This check is called a canary. It looks at the messages of today, and not of the past.

### 13. Go back first, then repair

**Picture:** The switch goes from v2 to v1. The six messages go into the repair set, and the way starts again.

1. What does Zoe do first? She does not write a new line in a hurry.
2. She switches back to the old prompt. This takes a minute, and no customer waits for her idea.
3. Then the six messages go into the repair set.
4. Zoe changes the example with the word refund, and the new version goes the same way again.
5. It gets all six right. But these six shaped it, so they cannot judge it.
6. On six other messages about refunds, it gets five, and the version before it got four.
7. That is only one more, so Zoe collects more of these messages first.

### 14. When do you need this?

**Picture:** Three questions, each with yes and what to do.

1. You use this each time when you change a prompt that already works for customers.
2. Do you read the failures and then change the prompt? Then test it on other messages.
3. Do you compare two or more versions? Then set the margin first.
4. Does a wrong answer cost money? Then keep a sealed set, and let a person approve.
5. Is it only a first try, with no customers? Then a few examples and your own eyes are enough.

### 15. Dos and don'ts

**Picture:** Two columns: do and do not, each line with its reason.

1. Keep each version of the prompt in Git, because you want to go back in one minute.
2. Show the count beside each score, because two mistakes in twenty are not two in a thousand.
3. Take messages from real customers, because your own examples are too clean.
4. Do not copy phrases from failed messages into the prompt, because they help only these messages.
5. Do not open the holdout to have a quick look, because then it is not sealed.
6. Do not delete a result with no winner, because somebody tries it again.

### 16. Ask which twenty

**Picture:** The message of the start goes into the right tray. Then one thing to do.

1. With the short examples, the message about the water bill lands in the right queue.
2. And if somebody says that all tests pass, Zoe asks: which tests?
3. Now it is your turn. Take a prompt of your own, and write ten new messages for it.
4. Do not change the prompt before you see the score.
5. Is it lower than your old score? Then your prompt learned the test.
