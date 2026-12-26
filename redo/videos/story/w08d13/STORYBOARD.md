# Know when a repair loop is stuck: storyboard

**Claim:** Count the open defects after each round, and stop when one comes back or the number stays flat.

**The idea:** Olivia is the developer of a bill app. A model repairs a payment request, and one field gets wrong again. At her own desk, an assistant repairs a function in the same way. The comparison comes one time, near the start: a builder paints over a wet spot, and an inspector counts the open lines. After it, the story is only her work: a name for each defect, two signs to stop, a list in place of fix it, the same loop inside a bill app, and three ways to end.

| Real thing | In the story |
|---|---|
| The model that repairs | The builder |
| The check in code | The inspector |
| A defect | One line on the list |
| A defect that comes back | The wet spot under the paint |

## Where the comparison stops

1. A builder remembers his last visit. A model knows only what you send. Step 4 says it.
2. The repair of the function is a real run of qwen3.5:4b on our Mac, with five tests. Your counts can be different.
3. The payment request is the lab of the page, and its counts are real runs too.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Right, and wrong again |  | 41 s |
| 2 | The same thing at your desk |  | 34 s |
| 3 | A wet spot on the wall |  | 27 s |
| 4 | The flat in your code |  | 28 s |
| 5 | Give each defect a name |  | 34 s |
| 6 | Two signs to stop |  | 38 s |
| 7 | Stop, and find the cause |  | 24 s |
| 8 | A list in place of fix it |  | 34 s |
| 9 | The same loop in an app |  | 37 s |
| 10 | One record for each defect |  | 34 s |
| 11 | One defect is not for the model |  | 31 s |
| 12 | Three ways to end |  | 29 s |
| 13 | How do you repair in a loop? |  | 35 s |
| 14 | Dos and don’ts |  | 36 s |
| 15 | The whole picture, and your turn |  | 34 s |

Total: about 8:16.

### 1. Right, and wrong again

**Picture:** Sam in his kitchen, the phone with his bill app, and behind the scene the payment request with five fields. After each repair some fields turn green, then the pay date is wrong again. A row at the bottom counts: 5, 3, 2, 3. Then the name of the topic.

1. Sam asks his bill app: please pay my water bill.
2. An AI model writes the request for the bank, and code checks it: five things are wrong.
3. The app tells the model: fix it. After one repair, three are wrong. After two repairs, only two.
4. But after the next repair, the pay date is wrong again, and the number goes up to three.
5. Sam waits, each repair costs money, and no error comes.
6. This is a stuck repair loop: it goes on, but it does not get better.
7. In this video, you see how to find a stuck loop, when to stop it, and what to write then.

### 2. The same thing at your desk

**Picture:** The file with the function, the five tests, and the message of Olivia to Claude Code in the dark terminal.

1. Olivia is the developer of this app, and she knows such loops from her own desk.
2. Four of her five tests are red, and an AI assistant repairs the function for late fees.
3. The tests know the rules of the company, for example: a payment two days late has no fee.
4. But she writes only: four of five tests failed, fix it.
5. This names no test and no rule, so the assistant must guess.
6. After five repairs, four tests are red again. One got green, but another one got red.

### 3. A wet spot on the wall

**Picture:** A new flat. The builder paints over a wet spot, and the spot comes back. The inspector counts the open lines.

1. Think of a new flat with five faults on a list.
2. A builder repairs, and an inspector counts the open lines after each visit.
3. First five lines, then three, then two. That is good.
4. Then the wet spot on the wall is back, under the new paint, so three lines are open again.
5. So the inspector says stop: more paint does not help, somebody must find the cause.

### 4. The flat in your code

**Picture:** Four rows: the flat at the left, the repair loop at the right.

1. Your code can have an inspector too.
2. The builder is the model that repairs.
3. The inspector is a check in code, such as your tests.
4. A line on the list is a defect: one rule that fails, such as one red test.
5. The wet spot is a defect that comes back.
6. One thing is different: a builder remembers his last visit, but a model knows only what you send.

### 5. Give each defect a name

**Picture:** A table with five tests as rows and six rounds as columns. Red and green solid blocks show the real run.

1. To see a stuck loop, count after each round. One round is one repair and one check.
2. But the number alone does not show all. Olivia had four red tests after each round.
3. So give each defect a name that stays the same. For tests, take the name of the test.
4. Now look at the real run of Olivia, one column for each round.
5. The test on time was red, then it was green for three rounds.
6. In round four, it is red again: this defect came back.

### 6. Two signs to stop

**Picture:** The two signs as two cards, and the few lines of code that find them.

1. Two signs tell you that a loop is stuck, and one of them is enough.
2. Sign one: a defect comes back.
3. The model breaks what it repaired before, so it goes in a circle.
4. Sign two: for two rounds, the number does not go down.
5. Both are a few lines of code. Keep a list of the names that were repaired, and the lowest number.
6. The loop of Olivia stops after round two: four, four, four, so the number did not go down.
7. Do not ask the model if the code is better now, because it often says yes.

### 7. Stop, and find the cause

**Picture:** Olivia reads one red test in the terminal. The missing rule stands in the test, and not in the message.

1. The loop stops. What does Olivia do now?
2. She does what you do with a colleague: she looks at what he knows.
3. She reads one red test: a payment two days late must cost nothing.
4. This rule is in the test, but the assistant never saw it.
5. So the model is not the problem. The message is the problem.

### 8. A list in place of fix it

**Picture:** The same Claude Code: the new message with one line for each red test, and the real result: the number of red tests goes to zero.

1. She goes back to the first code, and she writes a new message, with one line for each red test.
2. Each line has the name, what came out, what is right, and the rule.
3. On time: the fee was ten, it must be zero, no fee on the due date.
4. Then one more sentence: change only what these tests need, and keep the rest.
5. With this list, the same model had no red test after two repairs.
6. Her code can write this list, because the tests know all of it.

### 9. The same loop in an app

**Picture:** A payment request with seven fields. The check finds five defects, then three, two and three.

1. Now back to the app of Sam. No developer looks at this loop, so the app must see it.
2. The check in code reads the payment request before the bank gets it.
3. It knows six rules. For example, the amount is in cents, and the pay date is not too late.
4. This is the real run with only fix it: five defects, then three, then two, then three.
5. The name pay date was gone, and now it is back, so the code stops the loop.
6. And the app does not send the last draft to the bank.

### 10. One record for each defect

**Picture:** One defect as a record with five fields, next to the payment request.

1. For the app, Olivia writes the list as records, so that code can build it.
2. A record has the name of the defect, and the field where it is.
3. It has the value that the check saw. The model wanted to pay on the third of January.
4. And it has the rule, and a hint: pay on the first, because the bank needs two days.
5. The model did not know this rule, so before, it had to guess.
6. With the records, one repair was enough: from five defects to one.

### 11. One defect is not for the model

**Picture:** The last open field is the approval. The loop stops and asks Sam. His yes closes it.

1. The last of the five defects is the approval: Sam must say yes to his payment.
2. No model can repair this, so the loop stops at once and asks him.
3. In some of our runs, the model wrote a name into this field, such as customer.
4. So the check accepts only a yes that is on record, and not a text from the model.
5. The same is true for a missing key, or for a fact that only a person knows.

### 12. Three ways to end

**Picture:** Three solid blocks: accepted, blocked, exhausted. Each one with what happens to the draft.

1. So each run ends in one of three ways.
2. Accepted: no defect is open, and the draft goes out.
3. Blocked: only a person can go on. Say what is missing, ask, and continue later.
4. Exhausted: the loop is stuck, or it has no rounds left.
5. Then the last draft does not go out, because it still has defects.
6. Many tools can only limit the rounds. You write the other ends in your own code.

### 13. How do you repair in a loop?

**Picture:** Three questions, top to bottom, each with an example and a choice.

1. When do you use a repair loop at work? Ask three questions.
2. Can code check the result, as with tests? If not, build no loop, and let a person look.
3. Do you know which rule fails? Then send the list, and allow a few rounds.
4. Is a defect back, or is the number flat? Then stop, and change something.
5. You can add the missing rule, start again with the list, or ask a person.
6. This is also good for your own day: after two times fix it, stop and read the error.

### 14. Dos and don’ts

**Picture:** Two columns with four rows each.

1. Now some dos and don'ts.
2. Do count in code, after each round.
3. Do give each defect a name that stays the same.
4. Do write the rule into the message, not only the error.
5. Do test your hints, because a wrong hint sends the model the wrong way.
6. Do not write only fix it.
7. Do not ask the model to grade its own repair.
8. Do not use the last draft of a stuck loop.
9. And do not let a model fill in an approval or a key.

### 15. The whole picture, and your turn

**Picture:** The loop as four blocks in a circle: draft, check, list, repair, with the three ends. Then three tasks.

1. Look at the whole loop one more time.
2. The model writes a draft, and code checks it.
3. Each defect gets a name, and the list goes back to the model.
4. A defect comes back, or the number is flat: stop.
5. Olivia writes the fee rules into the file that her assistant reads first, for the next time.
6. Now it is your turn: take a small function with a red test, and write only fix it.
7. Count the red tests after each round, and then send the list.
