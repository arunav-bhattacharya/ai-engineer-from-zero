# Build the core: storyboard

**Claim:** Build a thin version of all parts that runs from the first day, and then replace one placeholder at a time.

**The idea:** Five parts work alone, and nothing runs when they come together. On the first evening in a new flat, a box is the table, but the whole evening works, and then one thing at a time is replaced. Zoe builds her helper in this way: stubs, one full run, a log line, the same false data each time, a router that does nothing when it is not sure, and limits in code.

| Real thing | In the story |
|---|---|
| One full run | The whole evening |
| A stub | The box |
| The real code | The real table |
| The walking skeleton | The flat that works each evening |
| A run after each change | You see on the same day what does not fit |

## Where the comparison stops

1. A box is always a box. The router is a model, and it can give another label tomorrow.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Five good parts, and nothing runs |  | 41 s |
| 2 | Which part comes first? |  | 30 s |
| 3 | The first evening in a new flat |  | 20 s |
| 4 | One thing at a time |  | 20 s |
| 5 | Each part has its place |  | 29 s |
| 6 | The full job: four small files |  | 36 s |
| 7 | One message goes through |  | 23 s |
| 8 | The full job: the first run |  | 33 s |
| 9 | Replace one stub |  | 27 s |
| 10 | A test fails for no reason |  | 25 s |
| 11 | The full job: the same data each time |  | 29 s |
| 12 | The router is not sure |  | 31 s |
| 13 | The full job: ten test messages |  | 31 s |
| 14 | The form is right, the amount is not |  | 37 s |
| 15 | When a skeleton helps |  | 28 s |
| 16 | Dos and don'ts |  | 34 s |
| 17 | The whole picture, and your turn |  | 28 s |

Total: about 8:21.

### 1. Five good parts, and nothing runs

**Picture:** A rail of five thick blocks: data, router, answers, payments, log. A message rolls over the first one, hits the higher edge of the second one, turns to clay and falls. The blocks do not fit.

1. You build an AI helper for a bill app, and your plan has five parts.
2. You finish the first part, then the second one, and each part works alone.
3. After six weeks, you connect them, and you send the first message.
4. It stops between the first two parts, because the second one expects another form.
5. Behind it, more faults of this kind wait. And tomorrow you must show the helper.
6. The better way is a walking skeleton: a thin version of all parts that runs from the first day.
7. In this video, you see how to build it, how to keep data the same, and what code must do.

### 2. Which part comes first?

**Picture:** Zoe at her plan: five parts with a time of some days for each. Two messages of customers, and the router that decides who answers.

1. Zoe is a developer, and she has such a plan: data, router, answers, payments and log.
2. A customer can write: when does AutoPay run? Another one writes: what do I owe?
3. The router is one small call to an AI model. It decides which part gets the message.
4. If Zoe begins with the payments, no message can reach them for weeks.
5. So she does not finish one part first. She builds a thin piece of each part.

### 3. The first evening in a new flat

**Picture:** An empty flat. A box is the table, a mattress lies on the floor, a kettle stands on the box. Three needs get a tick.

1. Think of the first evening in a new flat.
2. The rooms are empty, but you want to eat, to read and to sleep.
3. So a box is the table, a lamp stands on the floor, and a mattress is the bed.
4. Nothing is nice, but the whole evening works.

### 4. One thing at a time

**Picture:** The same flat some weeks later. First a real bed comes, then a real table. After each change, the evening still works.

1. In the next weeks, you replace one thing at a time: first the bed, then the table.
2. Each evening, the flat still works.
3. And if the new table is too large for the door, you know it on the same day.
4. You also know the cause, because nothing else changed.

### 5. Each part has its place

**Picture:** Two columns: the flat and the helper. Five rows come in one after the other.

1. In the helper, the whole evening is one full run: a message goes in, and an answer comes out.
2. The box is a stub: a small function that gives one fixed answer.
3. The real table is the real code, and it comes later to the same place.
4. The flat that works each evening is the walking skeleton.
5. And if a new part does not fit, a full run shows it on the same day.

### 6. The full job: four small files

**Picture:** The folder helper in the editor with four files, and the code of one stub.

1. On the first day, Zoe makes one folder with four small files.
2. One file builds a small database with false users, bills and payments.
3. One file is the router. One file writes the log.
4. And the main file connects them, with three paths.
5. Policy is for the rules of the app. Account is for the bills of a user. Other is the rest.
6. The path for policy is only a stub: it always says, I cannot answer questions about rules yet.
7. All of this has less than two hundred lines of code.

### 7. One message goes through

**Picture:** A rail of five thin plates. The message rolls from end to end, and a small answer comes out.

1. Now a message can go through the whole helper.
2. The router reads it, and gives it one label.
3. The label picks a path, and the stub on this path answers.
4. Then the code writes one line into the log.
5. The answer is still small and fixed, but each place where two parts meet is tested.

### 8. The full job: the first run

**Picture:** The terminal with the real output, and the log line with route, message, answer and time.

1. Zoe runs it in the terminal: when does AutoPay run?
2. The label is policy, and the stub gives its fixed answer.
3. Then she writes a harder message: a card number, and the question, what do I owe?
4. The label is account, and the code reads three unpaid bills from the database.
5. The log has a line for each message. Before the code writes it, a filter takes card numbers out.
6. So the log has only the word card in this place, and it keeps no secret.

### 9. Replace one stub

**Picture:** The same rail. One thin plate goes out, and a thick block of the same width comes to its place. The message rolls again.

1. From now on, Zoe replaces one stub at a time.
2. The stub for the rules goes out, and real code comes in: it searches the help pages.
3. Both work in the same way: a message goes in, a text comes out.
4. So the main file changes in one line.
5. Then she runs the same messages again.
6. If something breaks now, it is the new part.

### 10. A test fails for no reason

**Picture:** The bill 1001 with its amount, a rebuilt database, and the same test in red. No line of the code changed.

1. One thing can still destroy this: false data that changes.
2. The users and bills are random, made by a library with the name Faker.
3. One test says: the power bill of the first user is two hundred and thirty-five dollars.
4. Zoe builds the database again, and now this bill has another amount.
5. The test fails, but no line of the code changed.

### 11. The full job: the same data each time

**Picture:** Two settings: the seed in the code, the exact version in the project file. Below them four real rows, two times the same.

1. So she fixes two things.
2. The first one is the seed, the start number for the random choice.
3. With the same seed, Faker makes the same users and the same bills.
4. The second one is the version of Faker. A new version can give other names for the same seed.
5. So the project file holds the exact version.
6. Now each run gives the same rows, on her Mac and on each other computer.

### 12. The router is not sure

**Picture:** A router block with three ways out. A reply with two labels falls on the way with no action.

1. The router needs care too, because it is a model.
2. Zoe asks for one word: policy, account or other.
3. But a model can answer: this is about policy, or maybe account.
4. Which path is right? The code cannot know, and a wrong path can start a wrong action.
5. So the rule is simple: exactly one label, or the message goes to the third path, other.
6. This path starts no action. It only tells the customer how to reach a person.

### 13. The full job: ten test messages

**Picture:** The code of the check, and ten real messages with their labels. The wrong ones have a cross.

1. The rule is one line of code. It looks for the three labels in the reply, and it counts them.
2. Then Zoe sends ten messages to the router, and she looks at each label.
3. Eight labels are right. One wrong label is for this message: I moved, my address is new.
4. Zoe keeps all ten, with the right label for each one. This is the first test of the router.
5. And she runs it again after each change of the prompt.

### 14. The form is right, the amount is not

**Picture:** A form with three fields. The schema gives a tick to each one. Then a check in code stops the amount of $20,000 and the old date.

1. One more check belongs to the skeleton, because later this helper prepares payments.
2. For a payment, the model fills in a form: the bill, the amount and the date.
3. A strict schema describes this form, and the API enforces it. So the amount must be a number.
4. But a model can make a mistake: twenty thousand dollars, and a date in the past.
5. The schema accepts both, because a number is a number, and a date is a date.
6. Only code knows the rules: ten thousand dollars at most, and no old date. So code must check them.

### 15. When a skeleton helps

**Picture:** A table with four cases and what to build first in each of them.

1. When do you begin with a walking skeleton?
2. Your app has some parts that must work together: begin with the skeleton.
3. You do not know if the idea can work: first try the hard part alone, in a small test.
4. The app is one script with one model call: write it directly.
5. And you add one feature to an app that runs: you have a skeleton already. Put a stub there first.

### 16. Dos and don'ts

**Picture:** Two columns with three rules each, each with its reason.

1. Run the full helper each day, because a broken joint is cheap on the same day.
2. Replace one stub at a time, because then you know what broke.
3. Write the log from the first day, because you need it for the first fault.
4. Do not let the code guess a label, because a wrong path can start an action.
5. Do not leave the seed or the version open, because tests then fail for no reason.
6. And do not trust a schema with your limits, because it knows only the form.

### 17. The whole picture, and your turn

**Picture:** The rail with five parts: some are thick, some are still thin, and the message rolls through. Below it the task.

1. This is a walking skeleton: thin, but complete.
2. The message goes through each part, and each part can grow at its place.
3. The data stays the same, an unclear label does nothing, and code holds the limits.
4. Now it is your turn: think of an app that you want to build, and name its parts.
5. Write one function for each part, with a fixed answer. Then send a message through all of them.
