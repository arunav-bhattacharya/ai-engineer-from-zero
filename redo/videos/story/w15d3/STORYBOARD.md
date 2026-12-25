# Test the checker, then repair: storyboard

**Claim:** Test the checker with good and with bad reports before you trust it, then let it repair, and stop when nothing gets better.

**The idea:** The helper of Mia writes reports, and most of its wrong answers go out. She puts a checker before the exit. But a checker can be wrong too, as a smoke alarm can: it can stay quiet at smoke, or ring at toast. So she tests it with forty labelled reports and counts both mistakes. Then the checker sends its defects back to the model. If two rounds bring nothing, a person takes the case, as the fire engine comes when the smoke stays.

| Real thing | In the story |
|---|---|
| The checker | The smoke alarm |
| A bad report | Smoke |
| A good report | Toast |
| A bad report that passes | The alarm stays quiet at smoke |
| A good report that is rejected | The alarm rings at toast |
| A repair round | The toaster off, the window open |
| A person takes the case | The fire engine |

## Where the comparison stops

1. A smoke alarm only says that something is wrong. The checker also says which field, and mostly which value is right.
2. The question to the model has no partner in the kitchen. Steps 8 and 9 show it flat.
3. The counts are real runs of the page with qwen3.5:4b. One author wrote the rules, the labels and the cases.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A wrong answer goes out | Flat | 28 s |
| 2 | Rules in code | Flat | 29 s |
| 3 | What the rules cannot see | Flat | 21 s |
| 4 | The smoke alarm | 3D | 27 s |
| 5 | Who is who | 3D and flat | 17 s |
| 6 | Forty labelled reports | Flat | 21 s |
| 7 | Read each miss | Flat | 22 s |
| 8 | One small question | Flat | 25 s |
| 9 | From twelve to sixteen | Flat | 27 s |
| 10 | The repair loop | Flat | 26 s |
| 11 | Guess the result | Flat | 25 s |
| 12 | When the smoke stays | 3D | 20 s |
| 13 | Know when it is stuck | Flat | 28 s |
| 14 | Who reads the report? | Flat | 32 s |

Total: about 5:48.

### 1. A wrong answer goes out

**Picture:** The message of the customer, the report with the wrong day, the customer. 27 of 36 squares are red.

1. Mia builds a helper for a company that sends bill payments.
2. A customer writes: my payment came back, please not before the twelfth of January.
3. The salary comes on that day.
4. The helper writes a report with a plan: pay again on the fifth.
5. Each run of the helper finishes, but twenty-seven of thirty-six answers are wrong.
6. So who reads a report before it goes to a customer?
7. Keep that question in mind.

### 2. Rules in code

**Picture:** The report beside the bank data. Three rows are compared, the late fee fails and becomes a defect with an id.

1. Mia puts a checker between the helper and the customer.
2. The first part of it is normal code, and not a model.
3. A model is a weak reader of its own work.
4. The code reads the same bank data as the helper, and it compares each field.
5. Is the amount the same?
6. Are the fees right, and is the sum right?
7. Each broken rule gives a defect, with the name of the rule and the field.

### 3. What the rules cannot see

**Picture:** The report of the customer with the fifth of January: each rule says yes. The message lies outside.

1. But look at the plan for this customer.
2. The bank allows that day, and the sum is right.
3. So each rule says yes, and the report goes out.
4. The rules read the report and the data.
5. They do not read the message.
6. A checker can be wrong too, so Mia must test it first.

### 4. The smoke alarm

**Picture:** The kitchen of Mia. Real smoke and a quiet alarm; toast and an alarm that rings. Then the test with both.

1. Mia knows such a test from the smoke alarm in her kitchen.
2. An alarm can fail in two ways.
3. Real smoke comes, and the alarm stays quiet.
4. Or she makes toast, and the alarm rings for nothing.
5. So she tests it with both.
6. With smoke it must ring, and with toast it must stay quiet.
7. An alarm that always rings passes the first test, but nobody listens to it.

### 5. Who is who

**Picture:** Four pairs: alarm and checker, smoke and bad report, toast and good report, and what each mistake costs.

1. The alarm is the checker.
2. Smoke is a bad report, and toast is a good one.
3. If the alarm stays quiet at smoke, a customer gets a wrong answer.
4. If it rings at toast, a good report goes back, and that costs time.

### 6. Forty labelled reports

**Picture:** Two groups of twenty squares. 16 good ones pass, 12 bad ones stop, 8 bad ones pass.

1. So Mia takes forty reports, and each one has a label.
2. Twenty are good, and twenty are bad.
3. The checker reads all of them, and she counts both mistakes.
4. It accepts sixteen of the twenty good reports.
5. It rejects twelve of the twenty bad ones.
6. So eight bad reports can still reach a customer.

### 7. Read each miss

**Picture:** Two lists with real letters: good ones that fail for their words, bad ones that pass.

1. The counts say how often, and the misses say why.
2. Four good reports fail because of their words.
3. One letter has the date in words, and the rule looks only for numbers.
4. The eight bad ones are of two kinds.
5. Four plan against the wish of the customer.
6. And four have a wrong sentence in the letter.

### 8. One small question

**Picture:** Only the message goes to the model. The answer is three fields. Code compares the day with the report.

1. The wish is only in the message, and rules cannot read it well.
2. So Mia asks the model one small question, about the message alone.
3. Which day does the customer ask for?
4. The model answers with a date, and it does not judge the report.
5. Then code compares that date with the day in the report.
6. They differ, so now this report has a defect.

### 9. From twelve to sixteen

**Picture:** Two bars: 12 and 16 of 20. Beside them a letter that still passes, and the two versions of the question.

1. Now the checker rejects sixteen of the twenty bad reports.
2. The last four have a wrong sentence in the letter, such as: your money is on its way.
3. No rule and no question reads what a letter means.
4. And the question needs a test too.
5. In the first version, the model took a failed payment for an unknown one.
6. Mia made the words more exact, and then it was right in three of three runs.

### 10. The repair loop

**Picture:** A circle: report, checker, list of defects, model. Round 0 has three defects, round 1 has none.

1. What does Mia do with a report that the checker rejects?
2. She sends the defects back to the model, together with its last report.
3. For this customer, the first check finds three: the late fee, the total and the day.
4. For most fields, the defect also holds the right value.
5. The model corrects the report, and the checker reads it again.
6. Now nothing is open, and the letter goes out.

### 11. Guess the result

**Picture:** Two rows of 36 squares: before 9 solved and 27 wrong, then 29 solved, 0 wrong out, 7 stopped.

1. Mia runs twelve cases, three times each.
2. Without the checker, nine runs are solved, and twenty-seven wrong answers go out.
3. Pause, and make a guess.
4. How many wrong answers go out now?
5. None, by these rules.
6. Twenty-nine runs are solved, and seven stop with no answer.
7. But be careful: the score uses the same rules for the letter, so both can miss the same mistake.

### 12. When the smoke stays

**Picture:** The kitchen again: the alarm rings, she takes the toast out, she opens the window, then the fire engine comes.

1. Seven runs never pass, and the kitchen shows what to do.
2. The alarm rings, so Mia switches the toaster off.
3. It still rings, so she opens the window.
4. If the smoke does not get less, she does not try for an hour.
5. She goes out, and she calls the fire engine.

### 13. Know when it is stuck

**Picture:** The number of open defects as bars for four rounds. No drop for two rounds: stop. Then the real case C-05.

1. The loop needs the same rule.
2. After each round, code counts the open defects.
3. If a defect comes back, or the number does not drop for two rounds, the loop is stuck.
4. And three repairs are the limit.
5. One customer had a closed account, and the message named no other one.
6. In each round, the model held on to its wrong plan.
7. So a person takes the case, together with the list of open defects.

### 14. Who reads the report?

**Picture:** The way of a report: rules, question, repair, person. Under it the task of the page.

1. So who reads a report before it goes to a customer?
2. First code reads it, with rules and one small question about the wish.
3. But test the checker first, with good and with bad reports.
4. Send each defect back, with the right value in it.
5. And if two rounds bring nothing, stop, and give the case to a person.
6. Now go to the task on the page.
7. A good letter has the date in words, and the checker rejects it.
8. Change the rule, and watch both counts.
