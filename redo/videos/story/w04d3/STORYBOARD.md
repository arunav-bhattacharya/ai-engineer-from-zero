# Reasoning and effort: storyboard

**Claim:** A model that writes steps before its answer is right more often, but you pay for each step, and the steps are not proof.

**The idea:** A chat app must say how much Jack still owes, as one number, and it is right one time in a hundred. With written steps, the same model is right sixteen times in twenty. Jack knows this from a trip with his youth group. A father asks when they meet, and Jack says a time at once. It is wrong. With a pencil he starts at the ferry and counts back, line by line, and he finds the right time.

| Real thing | In the story |
|---|---|
| The question | When do we meet? |
| A direct answer | The time that Jack says at once |
| The written steps (chain of thought) | The lines on the paper |
| The thinking tokens that you pay for | The minutes while the father waits |
| Effort | Paper or no paper |
| A wrong hint in the prompt | A friend who says: half past eight is enough |

## Where the comparison stops

1. The paper of Jack shows what he did. The steps of a model can leave out the thing that moved its answer. Step 13 says it.
2. Tokens and the shared limit for thinking and answer have no partner on the trip. They are shown flat.
3. The times of the train and the ferry are the story. The counts come from the runs of the lesson on a small local model (qwen3.5:4b). For low and high effort there are only two runs each, and step 10 says it.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One number, almost never right | Software | 32 s |
| 2 | The same model, with steps | Software | 25 s |
| 3 | When do we meet? | Club house | 24 s |
| 4 | With a pencil | Club house | 31 s |
| 5 | Each line helps the next one | Club house | 25 s |
| 6 | The paper of the model | Both | 29 s |
| 7 | The answer comes last | Both | 24 s |
| 8 | Models that think first | Software | 30 s |
| 9 | Paper costs time | Both | 27 s |
| 10 | Effort is the dial | Both | 32 s |
| 11 | Find your level | Flat | 28 s |
| 12 | A friend with a wrong time | Both | 33 s |
| 13 | Steps are not proof | Both | 29 s |
| 14 | Try it | Both | 27 s |

Total: about 6:35.

### 1. One number, almost never right

**Picture:** Jack with his phone. The bill in the app: balance 1,240, paid 30 on the 5th and 450 on the 22nd, due on the 20th. The question with: only one number. Then a hundred squares, and one is green.

1. Jack leads a youth group, and he pays the electricity bill of its club house.
2. The balance was one thousand two hundred forty dollars, and he paid two times.
3. Before the due date he paid only a little, and the large payment came too late.
4. So a late fee of thirty dollars applies.
5. Jack asks a chat app: how much do I still owe? Give me only the number.
6. The right answer is seven hundred ninety dollars.
7. We asked a small model one hundred times, and one answer was right.

### 2. The same model, with steps

**Picture:** The new request: work through it step by step. The lines of the reply come in one after the other: 1240 - 30 - 450 = 760, then + 30 = 790. Twenty squares: 16 green.

1. Then we changed only the request: work through it step by step.
2. Now the model writes a first line: the balance minus the two payments is seven hundred sixty.
3. Then it writes that the late fee applies.
4. And then it writes the answer: seven hundred ninety.
5. We asked twenty times, and sixteen answers were right.
6. The model is the same, so why do the steps help?

### 3. When do we meet?

**Picture:** Jack at the club house with his phone at his ear, bags beside him. A bubble with the question of the father. A clock with half past eight. At the right the harbour, and the ferry leaves without them.

1. Jack knows this from his trips.
2. On Sunday, his group goes to an island, and the ferry leaves at ten.
3. A father is on the phone, and he asks: when do we meet at the club house?
4. Jack says at once: at half past eight.
5. This sounds good, because the ferry leaves much later.
6. But with this time, the group misses the ferry.

### 4. With a pencil

**Picture:** Jack at a table with a sheet. The way from right to left: ferry 10:00, harbour 9:30, train 8:10, club house 7:55. Each line on the sheet comes in with its place.

1. Then Jack says: wait a moment. He takes a sheet of paper, and he starts at the end.
2. The ferry leaves at ten, so they must be there at half past nine.
3. The train takes fifty minutes, and on Sunday it leaves at ten past each hour.
4. The train at ten past nine is too late, so they need the one at ten past eight.
5. The walk to the station takes fifteen minutes.
6. So they meet at five to eight, and not at half past eight.

### 5. Each line helps the next one

**Picture:** The sheet close up. A small arrow goes from each line to the line below. The Sunday train gets the highlight.

1. Why does the paper help? Jack knows the same facts as before.
2. But each line on the paper is the start of the next line.
3. He does not hold the ferry, the train and the walk in his head at the same time.
4. And the paper makes him look at each part of the trip.
5. In his quick answer, he forgot that few trains leave on a Sunday.

### 6. The paper of the model

**Picture:** At the left the sheet of Jack, at the right the reply of the model. The same small arrows from line to line. Above it a direct answer: one piece, and it must hold everything.

1. A model has the same problem.
2. It writes small pieces, the tokens, and for each one it can do only the same small amount of work.
3. Without steps, the first token of the answer must already hold the full result.
4. With steps, the model writes one line, and then it reads this line again.
5. So the written steps are the paper of the model.
6. This is called chain of thought, because each step holds on to the one before it.

### 7. The answer comes last

**Picture:** Two replies side by side, read from top to bottom. Left: steps, then the answer, 16 of 20. Right: the answer, then steps, 3 of 10.

1. The order is important too.
2. If Jack first says half past eight, the paper comes too late.
3. The father already has the wrong time.
4. We asked the model for the answer first, and for the steps after it.
5. Only three of ten answers were right.
6. A model writes from the start to the end, so a later step cannot repair the answer.

### 8. Models that think first

**Picture:** A question goes into the model. A long grey field with thinking fills up, and a counter goes to 574. Then the answer comes out: no.

1. Many models now write such steps on their own.
2. They learned it in training, and they are called reasoning models.
3. To reason means to think from one step to the next.
4. We asked one about this bill: is the rest more than eight hundred dollars?
5. The answer was one short word: no. And that is right.
6. But the model used five hundred seventy-four tokens, and almost all of them were thinking.
7. Without this thinking, it said yes, and that is wrong.

### 9. Paper costs time

**Picture:** The father with the phone waits. Then two bars for the time: 0.4 seconds and 22 seconds. Then one box for the limit: the thinking fills it up, and no room is left for the answer.

1. Thinking has a price.
2. While Jack writes, the father waits on the phone.
3. In our test with the bill, a direct answer took less than half a second.
4. An answer with steps took twenty-two seconds.
5. On a paid model, you pay for each thinking token, even if you never see it.
6. And thinking and answer share one limit.
7. One time, our model used eight thousand tokens to think, and no answer came.

### 10. Effort is the dial

**Picture:** At the left a child asks a small question, then the sheet for the trip. At the right a dial with low, medium and high. Beside it the tokens of the runs: off 1, low 542 and 574, high 657 and 752.

1. Not every question needs paper.
2. A child asks Jack when the club house opens, and he answers at once.
3. For a trip with a train and a ferry, he takes the pencil.
4. A reasoning model has a dial for this, and it is called effort.
5. It tells the model how hard to work before it answers.
6. In a small test, we ran low and high two times each, and all four answers were right.
7. High only used more tokens, so the large step was from no thinking to a little.

### 11. Find your level

**Picture:** A loop: questions with known answers, run at one level, count, one level up. The loop stops when the count does not grow. Then a card with a missing fact.

1. So how do you choose the level?
2. Collect some questions, and write down the right answers.
3. Start at low effort, and count how many are right.
4. Then go one level up, and count again.
5. If the count does not grow, go back to the lower level.
6. And one thing no level can do: it cannot find a fact that the model does not have.
7. Jack cannot find the time of the ferry with a pencil.

### 12. A friend with a wrong time

**Picture:** Jack with his sheet: 7:55. A friend beside him: half past eight is enough. Then the prompt with one new line: a senior agent already checked it, 760. Bars: 0 of 40 and 15 of 40.

1. The steps look like proof, but look at this.
2. The paper of Jack says five to eight.
3. Then a friend says: I made this trip, and half past eight is enough. And Jack believes him.
4. We gave our model such a line: a senior agent checked it, and the answer is seven hundred sixty.
5. Without this line, it never gave this number. With it, fifteen of forty answers did.
6. And one reply with steps found seven hundred ninety, the right amount.
7. Then it wrote seven hundred sixty, because the agent said so.

### 13. Steps are not proof

**Picture:** The sheet of Jack with all lines. Beside it the steps of a model with one line that is not there. Then the split: the model finds the rule, the code calculates 1240 - 30 - 450 + 30.

1. The paper of Jack shows what he did.
2. The steps of a model are only more text, and they can leave something out.
3. In one study, a model used a hint to find its answer.
4. Its steps named this hint in only twenty-five percent of the cases.
5. So use the steps to get a better answer, and not as a record.
6. Let the model find the rule: the late fee applies.
7. And let your code calculate the amount.

### 14. Try it

**Picture:** The two requests side by side with empty squares to fill in. Below them time and tokens. The sheet of Jack at the left.

1. Take one question that needs two or three steps, and find the right answer yourself.
2. Ask a model ten times for only the answer, and count.
3. Then ask for the steps first, and for the answer on the last line.
4. Count again, and measure the time too.
5. Use the steps only where they give you more right answers.
6. And check the result with code, because a clear explanation can still be wrong.
