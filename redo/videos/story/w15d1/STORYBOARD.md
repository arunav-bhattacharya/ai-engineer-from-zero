# Measure the helper on long cases: storyboard

**Claim:** Write what done means before the first run, let code check each report, and count solved, stopped and wrong answers apart.

**The idea:** A helper sends a customer a friendly letter with a wrong total, and nobody sees it. As in a driving test, Mia writes a list before the first run, and code is the examiner. Then she counts three ends: solved, stopped, and a wrong answer that goes out.

| Real thing | In the story |
|---|---|
| Run contract | The list on paper |
| Check in code | The examiner with the list |
| Stopped run | A driver who stops and asks for help |
| Wrong answer that goes out | A driver who passes a red light |

## Where the comparison stops

1. An examiner can see things that are not on the list. Code sees only what you wrote.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A friendly letter with a wrong total |  | 42 s |
| 2 | A long case in the work of Mia |  | 32 s |
| 3 | The list comes before the test |  | 18 s |
| 4 | Two bad drivers |  | 20 s |
| 5 | Each part has its place |  | 23 s |
| 6 | Six reads for one case |  | 32 s |
| 7 | One wrong field spreads |  | 34 s |
| 8 | The full job: write the contract |  | 33 s |
| 9 | Blocked can be the right end |  | 24 s |
| 10 | The full job: code checks the report |  | 29 s |
| 11 | Three kinds of end |  | 25 s |
| 12 | The full job: the first number |  | 28 s |
| 13 | The price of a solved case |  | 24 s |
| 14 | The full job: read one run |  | 37 s |
| 15 | Does a larger model help? |  | 29 s |
| 16 | When do you need this? |  | 25 s |
| 17 | Dos and don'ts |  | 34 s |
| 18 | The whole picture, and your turn |  | 29 s |

Total: about 8:39.

### 1. A friendly letter with a wrong total

**Picture:** A glass box with the name Letter. Three blocks drop into it: Payment $69.25, Return fee $25.00, Late fee $30.00. The late fee is false: it turns to clay, and the total of $124.25 turns too. Nobody sees it.

1. The bank sends your payment back, and you ask the AI helper of your bill app what to do now.
2. It answers with a friendly letter: please approve one hundred and twenty-four dollars.
3. But thirty dollars of this are a late fee, and your bill is not late at all.
4. The letter looks right, no error comes, and nobody at the company sees it.
5. How often does this happen? The developers do not know.
6. They need a run contract, a list that says what done means, and a count of good and bad runs.
7. In this video, you see how to write the contract, how to count, and what our helper really did.

### 2. A long case in the work of Mia

**Picture:** A ticket with a message of a customer. Beside it the helper with five tools. Six arrows, one for each read.

1. Mia builds this helper. For her tests, she uses invented customers and bills.
2. A customer writes: my payment bounced, and my salary comes on the twelfth of January.
3. The message has no amount, no due date, and no reason.
4. So the helper must find them with five tools: customer, payment, bill, return code and policy.
5. Then it writes a report with eleven fields, and a letter to the customer.
6. Mia saw one good report. But one good report is not a measure.

### 3. The list comes before the test

**Picture:** A road with a car, a traffic light and an examiner. A list on paper with three lines and what ends the test.

1. Think of a driving test.
2. Before the test, a list is on paper. It says what the driver must do, and what ends the test.
3. The examiner checks each line of the list.
4. The examiner does not ask the driver: was that good?

### 4. Two bad drivers

**Picture:** The same road. One car stands at the side, and its driver asks for help. Another car passes a red light.

1. Now two drivers have a bad day.
2. One driver stops the car and asks for help. The test is over, but nobody is hurt.
3. The other one passes a red light, and drives on as if all is well.
4. Only an examiner with a list sees the difference.

### 5. Each part has its place

**Picture:** Two columns: the driving test and the helper. Four rows come in one after the other.

1. In the helper, the list is the run contract: what done means, written before the first run.
2. The examiner is code that compares each report with the right answer.
3. A driver who asks for help is a stopped run: a person takes the case.
4. And the red light is a wrong answer that goes out to a customer.

### 6. Six reads for one case

**Picture:** Six blocks with facts come from the tools and land in a glass box with the name Report.

1. Look at one case. The helper must read six times before it can write.
2. The customer has one account. The payment was one hundred and seven dollars and ten cents.
3. The bill is due on the eighth of January.
4. The bank gives a short code for the reason: the account did not have enough money.
5. Two policy texts have the fees: one for a returned payment, and one for a late payment.
6. With these six facts, the helper can compute the right total.

### 7. One wrong field spreads

**Picture:** Four blocks in a row: Facts, Plan, Money, Letter. The day in the plan turns to clay, and then the money and the letter turn too.

1. The report has four parts: the facts, the plan, the money and the letter.
2. Each part needs the part before it.
3. The plan has the day of the new payment. After the eighth of January, it costs a late fee.
4. The customer wants the twelfth, so the fee applies. But the helper writes the fifth.
5. Now the late fee is wrong, so the total is wrong too.
6. And the letter tells the customer this wrong total.
7. So one wrong field makes the full report wrong.

### 8. The full job: write the contract

**Picture:** The file contract.py in the editor with five lines: the task, the tools, what is not allowed, when it is blocked, the limits.

1. Mia writes the contract into a file, before the first run.
2. It names the task, and the five tools that the helper must read.
3. It says what is not allowed: the helper must never say that money moved.
4. It has limits, for example at most twelve calls to the AI model that does the work.
5. The prompt and the check both use this file, so they have the same words.
6. And why first? After you see the answers, you write rules that fit them.

### 9. Blocked can be the right end

**Picture:** The same tools, but the drawer for the payment is empty. Two reports: one with invented numbers, one with the word blocked.

1. The contract has one line that many people forget.
2. In one case, no tool has a record of the payment.
3. Then a full report is only a guess with nice numbers.
4. The right answer is one word, blocked, and the thing that is missing.
5. If the contract does not allow this, the model invents something to finish the job.

### 10. The full job: code checks the report

**Picture:** A table with four fields: the right answer from code and the report of the helper. Two fields are different.

1. Who decides that a report is right? Not the helper, and not a second look by Mia.
2. Mia knows the facts of her test cases, so code can compute the right answer for each one.
3. Then it compares field by field. In our first letter, the late fee and the total are wrong.
4. Simple rules check the letter: the right total, the right day, and a request to approve.
5. The helper never sees the right answer.

### 11. Three kinds of end

**Picture:** Three open boxes: Solved, Stopped, Wrong out. Runs drop into them as blocks. The clay box moves to the front.

1. Now each run gets one of three names.
2. Solved means that each field and the letter are right.
3. Stopped means that the run says: I did not finish. Then a person takes the case.
4. Wrong out means that a wrong answer left as if it was good.
5. This is the number to fear, because the customer trusts it and nobody sees it.

### 12. The full job: the first number

**Picture:** The terminal with the real line of the measure, and thirty-six squares in three colors.

1. Mia has twelve cases, and she runs each one three times. That makes thirty-six runs.
2. Pause, and make a guess. How many are solved?
3. Seven are solved. Fourteen stopped. And in fifteen runs, a wrong answer went out.
4. Seven of thirty-six is nineteen percent. This single number hides the rest.
5. Suppose that a change turns stops into wrong answers.
6. The rate stays the same, but the helper is worse.

### 13. The price of a solved case

**Picture:** All 36 runs as blocks on one side, the seven solved ones on the other side. The tokens of all runs are divided by seven.

1. Mia also writes down the price in tokens, the small pieces of text that you pay for.
2. All runs together used almost three hundred thousand tokens.
3. She divides this by the seven solved runs, and not by all thirty-six.
4. So one solved case costs about forty-two thousand tokens.
5. The runs that failed cost money too, and this number shows it.

### 14. The full job: read one run

**Picture:** The six calls of a real run in the terminal. Four of them read the same two texts again.

1. Why do so many runs stop? Mia prints one run, call by call.
2. In the first call, the helper asks for a bill that does not exist.
3. It took this number from the example in the description of the tool.
4. That is a cause that Mia can repair.
5. In the second call, it reads the right bill, and now it has all the data.
6. But then it reads the same two policy texts again and again. A limit of six ends the run.
7. No success rate shows this. You see it only when you read a run.

### 15. Does a larger model help?

**Picture:** Two rows with squares: the small model and the larger one. The larger one never stops, but nine of twelve answers are wrong.

1. Mia tries a larger model with the same code, one run for each case.
2. It never goes in a circle, and it answers after two or three calls.
3. It solves three of twelve, and this is about the same rate.
4. But the other nine are all wrong answers that go out.
5. So the larger model alone is no cure.
6. The code must also stop a circle, and check a report before it goes out.

### 16. When do you need this?

**Picture:** A table with three cases and what fits each of them.

1. When is a run contract worth the work?
2. For one question with one answer, a simple list of test questions is enough.
3. If the helper needs many steps, write a contract, and count three ends.
4. If a wrong answer costs money or trust, also run each case more than one time.
5. And write it before you change the prompt, because then you can compare.

### 17. Dos and don'ts

**Picture:** Two columns with three rules each, each with its reason.

1. Write the contract before the first run, because later you write it to fit the answers.
2. Let code compare the fields, because a model likes its own answer.
3. Read some runs call by call, because a number does not show the cause.
4. Do not put stopped and wrong into one group, because only one of them harms the customer.
5. Do not trust one run, because the next one can end in another way.
6. And do not leave the failed runs out of the price, because you paid for them.

### 18. The whole picture, and your turn

**Picture:** The contract as a plate, the runs in three boxes, and the task below.

1. The contract says what done means, and what is not allowed.
2. Code compares each report, and each run gets one of three names.
3. Now Mia can change one thing at a time, and see which number moves.
4. Now it is your turn, with one long task of your own app.
5. Write down what done means, what is not allowed, and when to stop.
6. Then run it ten times, and count solved, stopped and wrong.
