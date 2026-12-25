# Build: 3-tool agent: storyboard

**Claim:** A model can pay a bill safely when your code holds the guards: a yes from a person, and a check of what is left.

**The idea:** Alice wants a bot that pays her power bill once. The bot can look at bills freely, but it must not move money alone. A shop solves this at the desk for returns: a new cashier can read each receipt, but the money drawer opens only when the manager turns a key, and the till shows how much is left on a receipt. The agent gets the same guards in code, and a test reads the table of payments, not the reply.

| Real thing | In the story |
|---|---|
| The model | The new cashier |
| A read tool | A look at the receipt |
| The pay tool | The drawer with the money |
| The approval stop in code | The key of the manager |
| The amount left on the bill | What is left on the receipt |

## Where the comparison stops

1. A new cashier who sees something strange stops. The model writes a wrong request in fluent English.
2. The idempotency key has no partner in the shop. Steps 10 and 11 show it flat.
3. The bills are made up. The counts are real runs of the lesson with qwen3.5:4b and qwen3.5:9b on our computer.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A bot that pays | Flat | 25 s |
| 2 | Two reads, one write | Flat | 19 s |
| 3 | The model asks, your code runs | Flat | 28 s |
| 4 | The desk in the shop | 3D | 27 s |
| 5 | Who is who | 3D and flat | 16 s |
| 6 | Only the bills of Alice | Flat | 18 s |
| 7 | An error that helps | Flat | 21 s |
| 8 | The stop before the payment | Flat | 25 s |
| 9 | What only a person sees | Flat | 28 s |
| 10 | Pay it again tomorrow | Flat | 23 s |
| 11 | The date is new | Flat | 34 s |
| 12 | The receipt with nothing left | 3D | 21 s |
| 13 | Do not trust the reply | Flat | 26 s |
| 14 | Many tries, not one | Flat | 16 s |
| 15 | Which model? | Flat | 24 s |
| 16 | Does it need an agent? | Flat | 28 s |
| 17 | Guards that hold | Flat | 30 s |

Total: about 6:47.

### 1. A bot that pays

**Picture:** Alice, her sentence, the bot. Then the two things that go wrong: another bill, two payments.

1. Alice wants a bot that pays her bills.
2. She types: pay my power bill in full on its due date.
3. A bot that only talks can be wrong, and nobody loses money.
4. A bot that pays can take the wrong bill, or pay the same bill twice.
5. How do you let a model pay the right bill, and only one time?
6. Keep that question in mind.

### 2. Two reads, one write

**Picture:** Three tool cards at their word: two read, one moves money and is red.

1. The bot has three tools.
2. A tool is a function that the model can ask for.
3. The first tool finds bills, and the second reads the status of a payment.
4. Both only read, so they change nothing.
5. The third tool schedules a payment, and it moves money.

### 3. The model asks, your code runs

**Picture:** Model at the left, code in the middle, tools at the right. The trip of the first question, then the stop.

1. The model never runs a tool.
2. It only asks, and your code does the work.
3. For Alice, the model asks for her power bills.
4. Your code finds one, for eighty-four dollars and twenty cents.
5. Then the model asks to pay it.
6. Here your code stops, and it waits for a person.
7. So the two kinds of tools get different rules.
8. Reads run freely, and the write waits for a yes.

### 4. The desk in the shop

**Picture:** Alice with a lamp at the desk, the new cashier, the receipt, the closed drawer, the manager with the key.

1. Alice knows such a stop from a shop.
2. She brings a lamp back, and a new cashier stands at the desk.
3. He can look at her receipt as often as he likes.
4. But the drawer with the money stays closed.
5. First the manager looks at the receipt, and then she turns a key.
6. A sign on the wall can say: ask the manager.
7. But only the key keeps the drawer closed.

### 5. Who is who

**Picture:** Four pairs come one after the other: cashier and model, receipt and read tool, drawer and pay tool, key and stop.

1. The cashier is the model: he is fast, polite and new to the job.
2. The look at the receipt is a read tool.
3. The drawer is the tool that moves money.
4. And the key is the stop in your code.

### 6. Only the bills of Alice

**Picture:** The table of bills. The filter with the user id from the login leaves her rows and hides the row of another user.

1. The read tools need no approval, so they must never show the bills of another person.
2. Can the model ask for them?
3. It cannot, because it never sees a user id.
4. Your code takes the id from the login of Alice, and adds it to each search.

### 7. An error that helps

**Picture:** Two wrong calls and the errors of the tool with the right value in them.

1. Each tool also checks what it receives.
2. If the amount is too high, the error gives the most that Alice can pay.
3. If the date is in the past, the error names the date of today.
4. So the model can correct its request.
5. Take the user from the login, and never from the model.

### 8. The stop before the payment

**Picture:** The approval box with bill, amount and date, the yes and no buttons, and the real line of code.

1. Now the model asks to pay.
2. Your code stops before the payment tool runs.
3. It shows Alice the bill, the amount and the date.
4. Only a clear yes runs the tool.
5. Anything else is a no.
6. This stop is code, and not a sentence in the prompt.
7. A model can ignore a sentence, but it cannot skip a step that your code controls.

### 9. What only a person sees

**Picture:** 5,000 dollars refused, then 84.20 paid in 3 of 240 tries. Alice can say no.

1. The person also sees what code cannot know.
2. In our test, a user asked to pay five thousand dollars on this small bill.
3. The tool refused.
4. In three of two hundred and forty tries, the model then paid the small bill in full.
5. Code found no fault in that, but the user did not ask for it.
6. The person who approves can stop it.
7. Put the approval in code, before the write tool runs.

### 10. Pay it again tomorrow

**Picture:** The key: user, bill, amount, date go into one short code. The same key finds the first payment.

1. Alice is not sure that it worked.
2. So she asks again: pay it tomorrow.
3. She says yes to both requests.
4. The tool has a guard against repeats.
5. It makes a key from the user, the bill, the amount and the date.
6. If the same key comes again, the tool returns the first payment, and it pays nothing new.

### 11. The date is new

**Picture:** Two keys side by side. 12 of 70 chats paid twice; then the second check with the amount left: 0 of 70.

1. Pause, and make a guess.
2. Does this key stop the second payment?
3. It does not.
4. The date is new, so the key is new.
5. With only the key, twelve of seventy test chats paid one bill twice.
6. So the tool needs a second check.
7. It adds up the payments for this bill, and it sees what is left to pay.
8. When nothing is left, it refuses.
9. With both checks, none of the seventy chats paid twice.
10. Check the amount that is left, and not only the key.

### 12. The receipt with nothing left

**Picture:** The desk again, the same receipt, the till shows 0 dollars left, the drawer stays closed.

1. The desk in the shop has the same problem.
2. Say that Alice comes back with the same receipt on another day.
3. The date is new, but the till shows how much is left on this receipt.
4. She has her money already, so nothing is left.
5. The drawer stays closed, also when the cashier wants to help.

### 13. Do not trust the reply

**Picture:** The reply says done, the table is empty. Then the test script: reset, request, yes, read the table.

1. How do you prove that the agent pays once?
2. Do not trust its reply.
3. "Done, your payment is scheduled" can also come after a failed call.
4. So a test script takes the place of Alice.
5. It resets the data, sends a request, and says yes to each payment.
6. Then the script reads the table of payments.
7. It compares the rows with the rows that it expects.

### 14. Many tries, not one

**Picture:** Six requests as rows with twenty squares. Beside them the eight tries of the public test.

1. It runs each of six requests twenty times, because one run proves little.
2. In a public test, an agent repeated each shop task eight times.
3. Only about a quarter of the tasks passed all eight.
4. Check the data, and not the chat.

### 15. Which model?

**Picture:** Two bars: 112 and 106 of 120. Under them the misses, and zero double payments.

1. The test helps with two decisions.
2. The first is the model.
3. The small local model was right in one hundred and twelve of one hundred and twenty tries.
4. A larger one was right in one hundred and six.
5. In most misses, the model asked a question and paid nothing.
6. And neither model paid a bill twice, because the guards are in code.

### 16. Does it need an agent?

**Picture:** A fixed path beside a path that depends on the answer. Then the note with the numbers.

1. The second decision is the design.
2. Does this job need an agent at all?
3. If you know the steps in advance, a fixed program is better.
4. But Alice can ask what she owes, and then ask to pay one of the bills.
5. The next step depends on the last answer, so an agent fits here.
6. Write these numbers down, next to your choice.
7. A person who reviews your work needs the reason before the code.

### 17. Guards that hold

**Picture:** Four guards around the pay tool, then the task of the lab.

1. A model can pay a bill safely when your code holds the guards.
2. Take the user from the login.
3. Stop in code before a payment, and let a person say yes.
4. Check what is left on the bill, because a key stops only an exact repeat.
5. And test the table of payments, many times, and not the reply.
6. Now go to the lab on the page.
7. Ask the agent to pay the same bill again tomorrow, and count the rows.
