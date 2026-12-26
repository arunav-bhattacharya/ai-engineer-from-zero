# Reasoning and effort: storyboard

**Claim:** A model that writes steps before its answer is right more often. But you pay for each step, and the steps are not proof.

**The idea:** Jack is the developer of a bill app. The model must give the balance as one number, and it is right one time in a hundred. With written steps, the same model is right sixteen times in twenty. The comparison comes one time: a trip with a ferry, where Jack counts back with a pencil. After it, only his work: the prompt, the limit, the effort in his code and in his coding assistant, the test for the level, and the code that calculates the amount.

| Real thing | In the story |
|---|---|
| The question | When do we meet? |
| A direct answer | The time that Jack says at once |
| The written steps | The lines on the paper |

## Where the comparison stops

1. The paper of Jack shows what he did. The steps of a model can leave out the thing that moved its answer. Step 13 says it.
2. The counts come from the runs of the lesson on a small local model (qwen3.5:4b). For low and high effort there are only two runs each.
3. The counts of step 11 and the talk with Claude Code in step 10 are examples.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One right answer in a hundred |  | 44 s |
| 2 | The wrong amount in an issue |  | 35 s |
| 3 | When do we meet? |  | 20 s |
| 4 | With a pencil |  | 28 s |
| 5 | Why steps help a model |  | 33 s |
| 6 | Steps first, answer last |  | 30 s |
| 7 | Models that think first |  | 31 s |
| 8 | What the thinking costs |  | 29 s |
| 9 | Effort is the dial |  | 33 s |
| 10 | The same dial in your editor |  | 35 s |
| 11 | Find your level with a test |  | 28 s |
| 12 | Five tries, one vote |  | 29 s |
| 13 | Steps are not proof |  | 35 s |
| 14 | The model finds the rule, the code calculates |  | 31 s |
| 15 | When to let a model think |  | 26 s |
| 16 | Dos and don’ts |  | 40 s |
| 17 | The whole path, and your turn |  | 34 s |

Total: about 9:01.

### 1. One right answer in a hundred

**Picture:** A customer in a cafe asks how much is left to pay, and the phone gives a wrong amount. Behind the scene, a ball jumps from the question up to the answer and falls back, again and again. Then three steps with small results fill the way, and the ball goes up over them to the right amount.

1. A customer asks your bill app: how much do I still owe?
2. An AI model answers at once, with only one number: nine hundred seventy-five dollars.
3. It sounds sure, and it is wrong. The right amount is seven hundred ninety.
4. In our test, the model got this question one hundred times, and one answer was right.
5. All the facts were there, but the model had no room to work out the result.
6. Then it wrote some steps first, and most answers were right.
7. This is chain of thought: steps that a model writes before its answer.
8. In this video, you see why steps help, what they cost, and when you must not trust them.

### 2. The wrong amount in an issue

**Picture:** The issue on GitHub, the bill with its two payments and the late fee, and the last line of the prompt in the editor.

1. Jack is the developer of this app, and an issue on GitHub shows him the wrong amount.
2. The bill is one thousand two hundred forty dollars, and the customer paid two times.
3. The customer must pay a minimum of forty dollars before the due date, but only thirty came.
4. So a late fee of thirty dollars applies. The other payment came two days too late.
5. Jack opens the prompt, the text that his code sends to the model. Its end says: only one line.
6. So the model must give the result at once.

### 3. When do we meet?

**Picture:** Jack in the club house with his phone. A father asks for the time. Jack says half past eight at once, and the ferry leaves without the group.

1. Think of a trip. Jack takes a youth group to an island, and the ferry leaves at ten.
2. A father calls and asks: when do we meet at the club house?
3. Jack says at once: at half past eight.
4. But with this time, the group misses the ferry.

### 4. With a pencil

**Picture:** Jack at a table with a sheet. The way from right to left: ferry, harbor, train, club house. Each line on the sheet comes in with its place.

1. So Jack takes a pencil, and he starts at the end.
2. For the ferry at ten, they must be at the harbor at half past nine.
3. The train takes fifty minutes, so they need the one at ten past eight.
4. The walk to the station takes fifteen minutes, so they meet at five to eight.
5. Jack knew the same facts before, but now each line is the start of the next one.

### 5. Why steps help a model

**Picture:** The model at work: each block is one line of text, and each one stands on the line before it. At the top the right amount.

1. The text that a model writes is its sheet of paper.
2. It writes one token at a time. A token is a short word, or a part of a long word.
3. For each token, it can do only the same small amount of work.
4. With no steps, the first tokens of the answer must already hold the full result.
5. With steps, it first takes away the two payments: seven hundred sixty.
6. It reads this line again, and then it adds the late fee: seven hundred ninety.

### 6. Steps first, answer last

**Picture:** The new end of the prompt in the editor. Then two orders of one reply, with the count of right answers.

1. Jack changes only the end of his prompt: work through it step by step.
2. And he asks for the answer on the last line, so his code reads only this line.
3. In our test, sixteen of twenty answers were right.
4. Then we changed the order: first the answer, and the steps after it.
5. Now only three of ten were right.
6. A model writes from the start to the end, so a later step cannot repair the answer.

### 7. Models that think first

**Picture:** A reply of a reasoning model as a tray of glass: a very long block with thinking, and a very small block with the answer.

1. Many new models write such steps with no request, and they are called reasoning models.
2. They learned this in training, and their steps are called thinking.
3. We asked one about the same bill: is the balance more than eight hundred dollars?
4. It said one word: no. And that is right.
5. But the reply had five hundred seventy-four tokens, and almost all of them were thinking.
6. With the thinking off, the same model said yes, and that is wrong.

### 8. What the thinking costs

**Picture:** Two bars for the time. Then the limit as a tray of glass: the thinking fills it, and the answer falls over the edge.

1. Thinking needs time. A direct answer took less than half a second, and steps took twenty-two.
2. It also needs money: you pay for each thinking token, even if you never see it.
3. And thinking and answer share one limit, with the name max tokens.
4. For the question of the customer, thinking used all eight thousand tokens, and no answer came.
5. So leave room for both, and let your code check why the reply stopped.

### 9. Effort is the dial

**Picture:** The setting in the code of Jack, a dial with three levels, and the tokens of the runs as blocks.

1. You can set how much a model thinks, and this setting is called effort.
2. In the code, it is one line, for example low, medium or high.
3. Low is for a simple job, such as a label for a message.
4. High is for a job with many steps, such as a fault in a large program.
5. We ran the same short question at low and at high. Both were right, but high used more tokens.
6. The large step was from no thinking to a little.

### 10. The same dial in your editor

**Picture:** Claude Code with the command for effort. First a small task at low, then a bug at high with a plan and a test.

1. Jack has the same dial in his coding assistant. In Claude Code, the command is slash effort.
2. First he needs a new name for one variable. This is a small task, so low is enough.
3. Then he has a bug that comes only at the end of a month.
4. Here he sets high, and he asks for a plan before any file changes.
5. The plan shows him the steps, and he can correct them early.
6. And a test shows if the repair works, because a long plan can still be wrong.

### 11. Find your level with a test

**Picture:** Three levels as stacks of right answers. The count grows from low to medium, and then it stops.

1. For his app, Jack does not guess the level. He takes twenty questions with known answers.
2. He starts at low, and counts the right answers.
3. Then he goes one level up, and counts again.
4. In this example, medium gives four more right answers, and high gives no more.
5. So he takes medium, and saves it in the settings of the app.
6. For a new model, he does the same test again.

### 12. Five tries, one vote

**Picture:** Five answers as blocks. Without steps they are all different. With steps, three of five agree.

1. If one try is not safe enough, Jack can ask five times, and take the most common answer.
2. With no steps, the vote was wrong, because the right amount almost never came.
3. With steps, three of five answers were right, and the vote found them.
4. If the answers do not agree, a person must look at the case.
5. But five tries cost five times the tokens, so use a vote only where a mistake is expensive.

### 13. Steps are not proof

**Picture:** The question with one wrong line. Two rows of squares: no answer with the wrong amount, then fifteen of forty.

1. The steps look like proof, but look at this test.
2. We gave the model the bill with one wrong line: a senior agent says, it is seven hundred sixty.
3. Without this line, no direct answer gave seven hundred sixty. With it, fifteen of forty did.
4. One reply even found seven hundred ninety in its steps, and then wrote seven hundred sixty.
5. In a study of Anthropic, a model followed a hint, and its steps said so in one of four cases.
6. So the steps can leave out the thing that moved the answer.

### 14. The model finds the rule, the code calculates

**Picture:** The editor with a small function and its test, the terminal, the log and the pull request.

1. So Jack takes only the rule from the model: the late fee applies.
2. A function in his code calculates the amount, and it gives the same result each time.
3. He writes a test for this bill, and it passes.
4. The log gets the bill, the rule and the amount, but not the steps.
5. He opens a pull request, a page that shows his change, and a teammate says yes.
6. Now the customer sees the right amount: seven hundred ninety dollars.

### 15. When to let a model think

**Picture:** A decision list that fills row by row: the job at the left, the right setting at the right.

1. When is more thinking a good idea?
2. Let the model think for a job with more than one step: a rule, a plan or a bug.
3. For a label or a short search, use low effort, or no thinking.
4. Does the model not know a fact? Then thinking cannot find it, so give it the text.
5. And if normal code can calculate the answer, use the code.

### 16. Dos and don’ts

**Picture:** Two columns that fill row by row, four rules in each, each with its reason.

1. Do ask for the steps first, and for the answer on the last line.
2. Do start at low effort, and go up only if your test shows more right answers.
3. Do leave room for the answer, because the thinking uses the same limit.
4. Do check each amount with code.
5. Do not ask a reasoning model for steps, because it already thinks.
6. Do not take the highest level for each job, because you pay for each token.
7. Do not show the raw steps to a customer.
8. And do not use the steps as a record of the reason, because they can leave it out.

### 17. The whole path, and your turn

**Picture:** The gap and the steps of the opening from near: question, steps, answer, check. Then a sheet with three tasks.

1. Look at the whole path one more time.
2. The steps give the model room to work, and you pay for each one.
3. Effort sets how much it thinks, and your test shows which level is enough.
4. The steps are not proof, so your code checks the result.
5. Now take one question of your own work that needs two or three steps.
6. Ask a model ten times for only the answer, and ten times for the steps first.
7. Count the right answers, and measure the time.
