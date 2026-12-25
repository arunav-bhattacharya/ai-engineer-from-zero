# Build the core: storyboard

**Claim:** Build a thin slice that runs from end to end first, and then replace one placeholder at a time.

**The idea:** Zoe has a plan with five new parts, and she does not know which one comes first. She remembers the first evening in her new flat: a box was the table and a mattress lay on the floor, but the whole evening worked. Then she replaced one thing at a time. Her helper starts in the same way, with placeholders, steady fake data, a router that fails safe, and limits in code.

| Real thing | In the story |
|---|---|
| The whole first evening | One run from end to end |
| The box and the mattress | The stubs with a fixed answer |
| The real table and the real bed | The real parts that replace the stubs |
| The walking skeleton | The flat that works each evening |

## Where the comparison stops

1. A box is always a box, but the router is a model and can pick the wrong path. Step 11 says it.
2. The unclear reply, the payment of 20,000 dollars and the user names are examples.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Which part comes first? | Flat | 28 s |
| 2 | The first evening in a flat | 3D | 27 s |
| 3 | The helper starts the same way | Both | 26 s |
| 4 | One message goes through | Flat | 26 s |
| 5 | The line in the trace file | Flat | 28 s |
| 6 | A test fails for no reason | Flat | 21 s |
| 7 | A seed and a pinned version | Flat | 29 s |
| 8 | Only four digits | Flat | 24 s |
| 9 | The router is not sure | Flat | 23 s |
| 10 | Code reads the label | Flat | 25 s |
| 11 | Test the router too | 3D | 27 s |
| 12 | A form with twenty thousand dollars | Flat | 26 s |
| 13 | Shape and rule | Flat | 27 s |
| 14 | A thin slice first | Flat | 38 s |

Total: about 6:15.

### 1. Which part comes first?

**Picture:** Zoe and her plan with five parts. A time line: the first full run comes at the end, with five red marks.

1. Zoe has the plan for her bill helper, and now she must build it.
2. The plan has five new parts, for example the data, the router and the trace.
3. She can finish one part, and then start the next one.
4. But then the first full run comes near the end.
5. All five parts can fail at once, and she does not know where to look.
6. So which part comes first?
7. Keep that question in mind.

### 2. The first evening in a flat

**Picture:** The new flat, first empty. A box, a kettle, a lamp and a mattress come in. Then a real bed and a real table replace them.

1. Zoe remembers the first evening in her new flat.
2. The rooms were empty, but she wanted to eat, to read and to sleep.
3. A box was the table, a kettle made hot water, and a mattress lay on the floor.
4. Nothing was nice, but the whole evening worked.
5. In the next weeks, she replaced one thing at a time: first the bed, then the table.
6. And each evening, the flat still worked.

### 3. The helper starts the same way

**Picture:** Four pairs: the flat at the left, the helper at the right.

1. Zoe builds her helper in the same way.
2. The evening is one full run: a message goes in, and an answer comes out.
3. The box is a stub, a placeholder that gives a fixed answer until the real code exists.
4. The real table that comes later is the real code in place of the stub.
5. The name of this thin version is a walking skeleton: it is not complete, but it runs.

### 4. One message goes through

**Picture:** The line from the message to the router, the stub and the trace file. Each station lights up.

1. Look at one turn of the skeleton.
2. Zoe types a question: when does AutoPay run?
3. The router, one cheap model call, puts a label on it: policy.
4. The label picks a path, and the stub of this path gives its fixed answer.
5. Then the code writes one line in a trace file, with the route and the time.
6. It is a small answer, but the message went through the whole helper.

### 5. The line in the trace file

**Picture:** The terminal of the page with three bills. Below, the trace line with the masked card.

1. Now Zoe puts a fake card number in a message, and she asks what she owes.
2. The router says account, and the code reads three unpaid bills from the fake database.
3. The trace line has the route, the time and the message.
4. But in place of the card number, it has only a mark.
5. A log must never hold a full card number.
6. From now on, she replaces one stub at a time, and the helper still runs.

### 6. A test fails for no reason

**Picture:** The test and the table side by side. The table is built again, and the owner of the bill changes.

1. The helper needs users and bills, and all of them are fake.
2. One test says which user has the bill with the number one thousand and four.
3. Zoe builds the database again, and now this bill belongs to another user.
4. The test fails, but no line of the code changed.
5. Only the data is different.

### 7. A seed and a pinned version

**Picture:** Two runs with the same seed give the same rows. A new version changes them. The pin holds the version.

1. Zoe uses Faker, a library that makes fake names and numbers.
2. It picks them at random, and a seed is the start number for that choice.
3. With the same seed, each run gives the same users and bills.
4. But a new version of the library can give other names, also with the same seed.
5. So she also pins the version: the project file holds its exact number.
6. The seed and the version together keep the data the same on each run.

### 8. Only four digits

**Picture:** One file fills the four tables. The card column has four digits, and the full number has a cross.

1. One file makes all the tables that the helper needs, also those for later.
2. So the next parts add code, and they do not change the tables.
3. Each user has a card, but the table keeps only its last four digits.
4. They come from test numbers that a payments company publishes.
5. A full number that is not in the database can never leak from it.

### 9. The router is not sure

**Picture:** The unclear reply between three doors. After the pause, the third path lights up.

1. The router is a model, and a model can reply in a way that you do not expect.
2. Zoe asks for one word: policy, account or other.
3. But the router replies: this is about policy, or maybe account.
4. Pause, and make a guess.
5. Which path runs now?
6. The third path runs, with the name other, because it takes no action.

### 10. Code reads the label

**Picture:** The real lines of the code. At the right three replies and what the code returns.

1. Look at the code that reads the reply.
2. It makes all letters small, because a model does not always follow the case.
3. Then it looks for each of the three labels in the reply.
4. If it finds one label, it takes this path.
5. If it finds two labels, or none, it returns other.
6. A wrong guess can start a wrong action, but a polite handoff cannot.

### 11. Test the router too

**Picture:** Zoe at her desk with ten messages. A counter for the wrong labels. A box from the flat beside the router.

1. In the new flat, a box is always a box.
2. The router is different, because it is a model, and it can still pick the wrong path.
3. Zoe runs it with temperature zero, the least random setting.
4. This makes the labels steadier, but it does not make them certain.
5. So she sends ten messages of her own, and three of them are tricky.
6. She counts the wrong labels before she builds the next part.

### 12. A form with twenty thousand dollars

**Picture:** The form of the model with an amount. The schema checks each field and says yes.

1. A model can also fill in a form for the code, for example for a payment.
2. A strict schema describes this form, and the API enforces it.
3. Each field must be there, no other field may come, and the amount must be a number.
4. Now the model asks for a payment of twenty thousand dollars.
5. Does the strict schema stop it?
6. No, because twenty thousand is a number like any other.

### 13. Shape and rule

**Picture:** Two gates one after the other: the schema checks the shape, the code checks the limit and stops the payment.

1. The schema checks only the shape of the reply.
2. It can say that the amount is a number, but it cannot set a highest amount.
3. So this rule lives in the code of Zoe.
4. The code compares the amount with the limit of ten thousand dollars.
5. Twenty thousand is too much, so the code returns an error, and no money moves.
6. The schema checks the shape, and the code checks the rules.

### 14. A thin slice first

**Picture:** The five rules beside Zoe, then the next action.

1. Which part comes first?
2. None of them, because Zoe first builds a thin slice of all the parts.
3. It runs from end to end, and it writes a trace line for each turn.
4. Then she replaces one stub at a time.
5. The fake data has a seed and a pinned version.
6. An unclear label goes to the path that takes no action.
7. And each limit lives in the code.
8. Now go to the task on the page.
9. Build the skeleton, and send it five messages, one of them with a fake card number.
10. Then look for this number in the trace file.
