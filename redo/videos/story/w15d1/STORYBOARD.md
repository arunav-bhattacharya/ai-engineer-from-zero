# Measure the helper on long cases: storyboard

**Claim:** Mia writes what done means before the first run, lets code check each report, and counts solved, stopped and wrong answers apart.

**The idea:** A driving test: the list is on paper before the test, and a driver who passes a red light is worse than a driver who stops and asks for help.

| Real thing | In the story |
|---|---|
| Run contract | The list on paper |
| Check in code | The examiner with the list |
| Stopped run | A driver who stops and asks for help |
| Wrong answer that goes out | A driver who passes a red light |

## Where the comparison stops

1. An examiner can see things that are not on the list. The rules in code see only what Mia wrote.
2. The numbers come from twelve invented cases of one kind, on one computer. They are a start to compare with, and not a law.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A payment comes back | Flat | 28 s |
| 2 | Six reads for one case | Flat | 30 s |
| 3 | One report, four parts | Flat | 25 s |
| 4 | One fault spreads | Flat | 20 s |
| 5 | A list before the test | 3D | 18 s |
| 6 | Write the contract first | Flat | 28 s |
| 7 | Blocked can be right | Flat | 18 s |
| 8 | Code decides | Flat | 19 s |
| 9 | Three kinds of end | Flat | 22 s |
| 10 | The red light | 3D | 21 s |
| 11 | How many are solved | Flat | 15 s |
| 12 | The first number | Flat | 21 s |
| 13 | The price of a solved case | Flat | 19 s |
| 14 | The helper goes in a circle | Flat | 25 s |
| 15 | A larger model alone | Flat | 22 s |
| 16 | Measure, then change | Flat | 28 s |

Total: about 5:57.

### 1. A payment comes back

**Picture:** The customer at the left writes a message. The helper of Mia gets it. Mia stands at the right and asks how often the helper is right.

1. Mia builds a helper for a bill service.
2. One day, a customer writes that a payment came back from the bank.
3. The salary comes on the twelfth of January, so the customer wants to pay on that day.
4. The helper must do more than answer one question: it must solve the full case.
5. Mia sees one good report.
6. But how often does the helper get such a case right?
7. Keep that question in mind.

### 2. Six reads for one case

**Picture:** The message has no code, no amount and no due date. Five tools stand around the helper. Six reads fill the sheet with facts.

1. The message has no amount, no due date and no reason.
2. So the helper must find them with five tools, and these tools only read.
3. It reads the customer, the payment and the bill.
4. Then it reads the return code, a short code of the bank for the reason.
5. Here, the code means that the account did not have enough money.
6. At last, it reads two policy texts: one about returned payments, and one about late fees.
7. That makes six reads.

### 3. One report, four parts

**Picture:** Four sheets in a row: facts, plan, money, letter. An arrow goes from each one to the next. The total is 162.10 dollars.

1. From these facts, the helper writes one report with four parts.
2. The first part has the facts.
3. The second part is the plan: a new payment on the twelfth of January.
4. The third part is the money: the payment, plus two fees.
5. That gives one hundred sixty-two dollars and ten cents.
6. The last part is a letter that asks the customer to approve the payment.

### 4. One fault spreads

**Picture:** The same four parts. A wrong day turns red, then the late fee, the total and the letter turn red too.

1. Each part needs the part before it.
2. Suppose that the helper writes a wrong day.
3. That day is before the due date, so the late fee is wrong.
4. Then the total is wrong, and the letter tells the customer a wrong total.
5. One wrong field makes the full report wrong.

### 5. A list before the test

**Picture:** A road with a small car. The examiner stands at the side with a list. At the right, the list is large.

1. Think of a driving test.
2. Before the test, somebody writes a list on paper.
3. It says what the driver must do, and what ends the test.
4. The examiner checks each line of the list.
5. The examiner does not ask the driver: was that good?

### 6. Write the contract first

**Picture:** A sheet with the title Run contract fills line by line: done, not allowed, blocked, limits.

1. Mia writes such a list before the first run, and it has the name run contract.
2. Done means a full report, after the helper read all five tools.
3. It is not allowed to say that money moved, because the helper can only propose.
4. There are limits too: for example, twelve calls to the model and three minutes.
5. Why before the first run?
6. If you write the contract after the answers, you write it to fit the answers.

### 7. Blocked can be right

**Picture:** Another case. The five tools have no record of the payment. The right answer is the word blocked, with what is missing.

1. The contract also has a line for blocked.
2. In one case, no tool has a record of the payment.
3. Then a full report is only a guess.
4. The right answer is blocked, and what is missing.
5. So blocked is a right end, and not an excuse.

### 8. Code decides

**Picture:** Left the report of the helper, right the answer from code. Lines compare each field. The model cannot see the right side.

1. Who decides that a report is right?
2. Code decides.
3. For each case, code computes the right answer from the facts.
4. Then it compares each field of the report with that answer.
5. It also checks the letter with simple rules.
6. The model never sees the right answer.

### 9. Three kinds of end

**Picture:** One run splits into three ends: solved, wrong out, stopped. Each one has the person who has the problem.

1. Each run ends in one of three ways.
2. Solved means that each field and the letter are right.
3. Stopped means that the run says: I did not finish.
4. Then a person takes the case.
5. Wrong out means that a wrong answer leaves as if it is good.
6. The customer trusts it, and nobody sees the fault.

### 10. The red light

**Picture:** The road again. One car stands at the side, the driver asks for help. Another car passes a red light.

1. Go back to the driving test.
2. One driver stops the car and asks for help.
3. That is a bad day, but nobody is hurt.
4. Another driver passes a red light, and drives on as if all is well.
5. That driver is the wrong answer that goes out.
6. So fear this number most.

### 11. How many are solved

**Picture:** Twelve cases, three runs each: thirty-six empty squares. The viewer guesses.

1. Now Mia measures the helper of today.
2. She has twelve cases, and she runs each one three times.
3. That makes thirty-six runs.
4. Pause, and make a guess.
5. How many of them are solved?

### 12. The first number

**Picture:** The thirty-six squares take three colours. Three bars: seven solved, fifteen wrong out, fourteen stopped.

1. Seven are solved.
2. Fourteen runs stopped.
3. In fifteen runs, a wrong answer went out.
4. That is two times as many as the solved ones.
5. One success rate hides this, because it puts stopped and wrong into one group.
6. A change that turns a stop into a wrong answer makes the helper worse.

### 13. The price of a solved case

**Picture:** All tokens of the thirty-six runs go into one bar. It is divided by the seven solved runs.

1. Mia also writes down the price.
2. All runs together used about three hundred thousand tokens.
3. She divides them by the seven solved runs, and not by all of them.
4. So one solved case costs about forty-two thousand tokens.
5. The runs that failed are in this price too.

### 14. The helper goes in a circle

**Picture:** Six rows, one for each call. Rows one and two read new data. Rows three to six read the same two policy texts.

1. What goes wrong in the other runs?
2. Mia looks at one run, call by call.
3. The first call asks for a bill that does not exist.
4. The helper took that name from the example in the description of the tool.
5. After the second call, it has all the data.
6. Then it reads the same two policy texts again and again, until the limit ends the run.

### 15. A larger model alone

**Picture:** Left: the wrong fields as bars. Right: the larger model with twelve squares, three solved and nine wrong out.

1. Other runs end with a report, but some fields are wrong.
2. Most often, the pay date or the account is wrong.
3. Does a larger model help?
4. Mia tried one, with one run for each case.
5. It solved three of twelve, and nine wrong answers went out.
6. So a larger model alone did not repair the helper.

### 16. Measure, then change

**Picture:** Four rules on cards with Mia. The three numbers stand below as the start. Then the task.

1. So how often is the helper right?
2. Seven times in thirty-six runs, and now Mia can measure each change.
3. Remember four rules.
4. Write the contract before the first run.
5. Let code compare the report with the right answer.
6. Count three ends, and fear the wrong answer that goes out.
7. Divide the price by the solved runs only.
8. Now go to the page, and measure the helper on your own computer.
