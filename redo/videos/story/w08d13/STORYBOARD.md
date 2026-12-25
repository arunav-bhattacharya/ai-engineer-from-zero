# Know when a repair loop is stuck: storyboard

**Claim:** Count the open faults after each round, and stop when one comes back or the count stays flat.

**The idea:** The bill app of Sam tells a model only: it is wrong, fix it. The model repairs one thing and breaks another. In Sam's new flat, an inspector counts the open lines of a list after each repair. The damp spot comes back through the new paint, so the inspector says stop and finds the cause. In the app, code counts the open faults, stops a loop that is stuck, and sends a list in place of one line.

| Real thing | In the story |
|---|---|
| The model that repairs the draft | The builder |
| The check in code | The inspector |
| The draft of the payment request | The flat |
| One defect record | One line of the list |
| The count of open defects | The number at the bottom of the list |
| A defect that only a person can clear | The signature of the gas company |
| The end state accepted | The keys for Sam |

## Where the comparison stops

1. A builder remembers the last visit, but a model knows only what your code sends. Step 15 says it.
2. A new start has no place in the flat, because nobody builds the flat again. Step 14 shows it as flat rows.
3. The bill is example data of the course. The runs are real runs of qwen3.5:4b on our computer, from the lesson. The approval by Sam is a run of the script of the lab, without a model.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A payment request | Software | 22 s |
| 2 | It is wrong, fix it | Flat | 24 s |
| 3 | The new flat | Flat of Sam | 25 s |
| 4 | One round | Flat of Sam | 19 s |
| 5 | The number goes down | Flat of Sam | 15 s |
| 6 | The spot is back | Flat of Sam | 22 s |
| 7 | A better line | Flat of Sam | 23 s |
| 8 | The same in the app | Both | 27 s |
| 9 | The number from the code | Software | 23 s |
| 10 | Two signs | Code | 25 s |
| 11 | A defect record | Code | 29 s |
| 12 | The same draft again | Software | 22 s |
| 13 | The signature | Both | 28 s |
| 14 | Three kinds of feedback | Flat | 24 s |
| 15 | Three ends | Both | 26 s |
| 16 | Try it | Both | 24 s |

Total: about 6:17.

### 1. A payment request

**Picture:** Sam with his phone and the chat of the bill app. At the right the payment request: seven fields with their real first values.

1. Sam asks his bill app: please pay my water bill from my bank account.
2. The app needs a payment request for the bank, and a model writes it.
3. This is the first draft of the model.
4. It looks good, but five of its seven fields are not right.
5. So the app cannot send it to the bank.

### 2. It is wrong, fix it

**Picture:** A loop between three boxes: the model, the draft, the check in code. One line of feedback goes back to the model. A round counter.

1. A check in code reads the draft and finds the faults.
2. But the app tells the model only one line: it is wrong, fix it.
3. The model writes a new draft, and the check reads it again.
4. This is a repair loop, and each turn of it costs time and money.
5. How does the app know if the loop makes progress, or if it is stuck?

### 3. The new flat

**Picture:** The new flat, open at the front: a door, a bedroom wall with a damp spot, a tile, a socket, a gas pipe. The inspector with a clipboard. At the right the list grows line by line.

1. Sam knows this question from his new flat.
2. Before he gets the keys, an inspector walks through each room and writes a list.
3. The door does not close, and the bedroom wall has a damp spot.
4. A tile is broken, and a socket is loose.
5. And one signature is missing: the gas company must sign that the pipe is safe.
6. So the list has five open lines.

### 4. One round

**Picture:** The builder repairs the door and the socket. The inspector comes back. Two lines get a tick. The number at the bottom changes from 5 to 3.

1. Now the builder gets the list and repairs the flat.
2. Then the inspector comes back and checks each room again.
3. The door closes now, and the socket is firm, so two lines get a tick.
4. Three lines are open.
5. One repair and one check are one round.

### 5. The number goes down

**Picture:** The builder with a paint roller at the bedroom wall. The spot is under the paint. The line gets a tick. The number changes from 3 to 2.

1. In the second round, the builder paints the bedroom wall.
2. The spot is gone, so this line gets a tick too.
3. Now two lines are open.
4. Five, three, two: the number goes down, so the work makes progress.

### 6. The spot is back

**Picture:** The damp spot comes through the new paint. The line opens again. The number changes from 2 to 3. The inspector holds up a hand: stop. Then the wall is open and the pipe behind it drips.

1. In the third round, the inspector looks at the wall again.
2. The damp spot is back, under the new paint.
3. The number goes up, from two to three.
4. More paint only hides the spot, so the inspector says stop.
5. First they must find the cause.
6. They open the wall, and behind it a water pipe leaks.

### 7. A better line

**Picture:** Two versions of one line of the list, old and new: old says only damp spot. New says the room, what is wrong with a photo, and what is right. The builder repairs the pipe, and the wall stays dry.

1. The old line on the list said only: damp spot, repair it.
2. So the builder had to guess, and paint was the guess.
3. Now the inspector writes a better line.
4. It names the room, it has a photo of the leak, and it says what is right: a dry pipe.
5. The builder repairs the pipe first, and then the wall stays dry.

### 8. The same in the app

**Picture:** Two columns, the flat at the left and the app at the right: builder and model, inspector and check in code, flat and draft, one line and one defect, number and count of open defects, signature and approval by a person.

1. The repair loop in the app has the same parts.
2. The builder is the model, and the inspector is the check in code.
3. The flat is the draft of the payment request.
4. One line on the list is one defect, and a defect is a fault that the check found.
5. The number at the bottom is the count of open defects.
6. The signature is an approval, and only a person can give it.

### 9. The number from the code

**Picture:** The real trace with one line of feedback: round 0 with 5 open, round 1 with 3, round 2 with 2, round 3 with 3 and the word BACK. At the right the same number as a falling and rising line.

1. This is a real run of the loop with only one line of feedback.
2. The first draft has five open defects, then three, then two.
3. In round three, the pay date is wrong again, so the count goes up.
4. The code sees that this defect was gone before, and it writes back.
5. So it stops the loop, although one more round was left.

### 10. Two signs

**Picture:** The two stop rules as real code: the ids that were gone and are open again, and the count that did not drop for two rounds.

1. How does the code see that the loop is stuck?
2. Each defect has a fixed name: the rule and the field.
3. First sign: a name that was gone is open again.
4. Second sign: the count did not go down for two rounds.
5. One of these signs is enough to stop.
6. Do not ask the model if its draft is better, because the count must come from code.

### 11. A defect record

**Picture:** The real defect record for the pay date as JSON: id, location, rule, evidence, fix hint, blocking. Next to it the line of the inspector with room, fault, photo and what is right.

1. Now the app sends more than one line.
2. For each defect, it sends a record, like the better line of the inspector.
3. The location is the pay date, and the evidence is the value that the check saw.
4. The hint says what is right: a date on or before January first.
5. Why this day? The bill is due on January third, and the bank needs two days.
6. The model did not know this rule, so before it had to guess.

### 12. The same draft again

**Picture:** The real trace with the defect list: round 0 with 5 open, round 1 with 1 open, BLOCKED. The draft with four changed fields.

1. We give the model the same first draft, but now with the list of defects.
2. In one call, it repairs all four defects on the list.
3. The count goes from five to one.
4. The last open defect is the approval, and no model can repair it.
5. So the loop stops at once and says what it needs.

### 13. The signature

**Picture:** The flat: the builder does not sign for the gas company, Sam calls. The app: a person approves, and the real lines before and after. A made-up name with a cross.

1. In the flat, the builder cannot sign for the gas company.
2. Sam calls the company, a person tests the pipe, and then the paper has its signature.
3. In the app, Sam must approve the payment himself.
4. In some of our runs, the model wrote a name into this field, such as customer.
5. So the code accepts only an approval that is on record.
6. Sam approves, no defect is open, and the payment request can go to the bank.

### 14. Three kinds of feedback

**Picture:** Three rows with counts as squares: one line, new start, defect list, three runs each, from the lesson.

1. We tried three kinds of feedback, three runs for each kind.
2. With one line, each run got stuck with two or three open defects.
3. Then we gave the model a new start each time, with the task but without feedback.
4. Each of these runs got stuck at three.
5. With the list, each run needed one or two repairs, and only the approval was open.

### 15. Three ends

**Picture:** Three doors for a run: accepted with the keys, blocked with the signature, exhausted with a stop sign. Under them the limit: the model knows only what the code sends.

1. So each run ends in one of three states.
2. Accepted: no defect is open, and Sam gets his keys.
3. Blocked: only a person can go on, so ask this person.
4. Exhausted: the loop is stuck or has no rounds left, so do not use the last draft.
5. One thing is different in the app.
6. A builder remembers the last visit, but a model knows only what your code sends.

### 16. Try it

**Picture:** A list with four things to do. At the right the inspector with the list and the number.

1. Take a loop of your own, and count the open defects after each round.
2. Give each defect a fixed name, so that you see which one comes back.
3. Stop when one comes back, or when the count stays flat for two rounds.
4. Send a list that says what is wrong and what is right.
5. And ask a person for each point that only a person can give.
