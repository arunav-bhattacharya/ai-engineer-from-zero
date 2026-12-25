# Test the checker, then repair: storyboard

**Claim:** Test the checker with good and with bad reports before you trust it. Then let it repair, and stop when nothing gets better.

**The idea:** The helper of Mia writes reports about payments that came back, and most of its wrong ones go out. She puts a checker before the exit. But a checker can be wrong too, as a smoke alarm can: it can stay quiet at smoke, or ring at toast. So she tests it with forty labelled reports and counts both mistakes. Then the checker sends its defects back to the model, and a run that is stuck goes to a person.

| Real thing | In the story |
|---|---|
| The checker | The smoke alarm |
| A bad report | Smoke |
| A good report | Toast |
| A bad report that passes | The alarm stays quiet at smoke |
| A good report that is rejected | The alarm rings at toast |

## Where the comparison stops

1. A smoke alarm only says that something is wrong. The checker also says which field. Step 5 says it.
2. The counts are real runs of the lab with a small local model. One author wrote the rules, the labels and the cases.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The checker says yes |  | 39 s |
| 2 | Twenty-seven wrong letters |  | 32 s |
| 3 | Rules in code |  | 31 s |
| 4 | The smoke alarm |  | 23 s |
| 5 | The same for the checker |  | 22 s |
| 6 | Forty reports with labels |  | 24 s |
| 7 | Read each miss |  | 26 s |
| 8 | One small question |  | 24 s |
| 9 | Count again |  | 33 s |
| 10 | Let it repair |  | 27 s |
| 11 | Thirty-six runs, before and after |  | 27 s |
| 12 | Know when it is stuck |  | 29 s |
| 13 | When do you need this? |  | 26 s |
| 14 | Dos and don’ts |  | 27 s |
| 15 | The whole picture, and your turn |  | 27 s |

Total: about 6:55.

### 1. The checker says yes

**Picture:** A letter with the wrong day goes as a solid block to a glass gate, the checker. The gate lets it through, and it stays green. At the customer, the block turns to clay. The name of the topic.

1. A bank payment came back. The customer writes: my salary comes on the twelfth, not before, please.
2. But the AI helper of the bill app plans the fifth. On that day, the payment can fail again.
3. A checker reads this plan before it goes out. It compares each number, and it says yes.
4. So the customer gets the wrong day, and no error comes.
5. So the checker is wrong too. Nobody knew this, because nobody tested it.
6. So test the checker first, and only then let it repair the work of a model.
7. You learn how to write a checker, how to count its mistakes, and how to use it for repairs.

### 2. Twenty-seven wrong letters

**Picture:** Mia with the result of thirty-six runs as small squares, and the place for a checker between the helper and the customer.

1. Mia is the developer of this helper. For each payment that came back, it writes a report.
2. A report has eleven fields, for example the pay date, the fees and the total, and a letter.
3. Mia tests it with twelve cases, three times each. Twenty-seven of thirty-six reports are wrong.
4. At this time, nothing stands between the helper and the customer. So Mia needs a reader there.
5. She does not take the same model for this. A model is a weak reader of its own work.
6. The first reader is code.

### 3. Rules in code

**Picture:** The rule of the late fee in the editor, and the defect that comes out when it fails.

1. Her code reads the same bank data as the helper, and it has one rule for each kind of field.
2. Is the account allowed? Are the fees right? Is the total the sum?
3. If a rule fails, the code writes a defect.
4. A defect has the name of the rule, the field, the wrong value, and a hint with the right one.
5. No defects? Then the report passes.
6. But these rules read only the report and the data. They do not read the message of the customer.

### 4. The smoke alarm

**Picture:** The kitchen of Mia with the smoke alarm, once with real smoke and once with toast.

1. Before Mia trusts the checker, she thinks of the smoke alarm in her kitchen.
2. An alarm can fail in two ways. Real smoke comes, and it stays quiet.
3. Or she only makes toast, and it rings for nothing.
4. So a good test needs both: smoke, and toast.
5. An alarm that always rings passes the first test. But soon nobody listens to it.

### 5. The same for the checker

**Picture:** A table with two columns: in the kitchen, in the code.

1. Now the same in the code. The alarm is the checker, and smoke is a bad report.
2. If it stays quiet at smoke, a customer gets a wrong letter.
3. Toast is a good report. If the alarm rings, good work goes back, and this costs time.
4. One thing is different: an alarm only says that something is wrong. A checker also says where.

### 6. Forty reports with labels

**Picture:** Two glass trays with twenty small solid tiles each: good reports and bad reports. The checker marks them, and two counts come out.

1. So Mia collects forty reports. She reads each one, and labels it: twenty good, twenty bad.
2. The checker reads all of them. It does not see the labels.
3. Then she counts two things. How many good ones does it accept? Sixteen of twenty.
4. And how many bad ones does it stop? Only twelve of twenty.
5. So eight bad reports can still go to a customer.

### 7. Read each miss

**Picture:** The terminal with the misses, and three groups: the words of good letters, the wish, the wrong sentence.

1. The counts say how often the checker fails. The misses say why.
2. So Mia reads all twelve of them.
3. Four good reports failed because of their words. One letter has the date in words, not in numbers.
4. Four bad reports go against the wish of the customer, such as the wrong pay day.
5. And four bad ones have a wrong sentence in the letter, for example: your money is on its way.

### 8. One small question

**Picture:** The message as a solid block goes to a model, a date comes out, and code compares it with the report.

1. A rule cannot read a wish in free text. A model can.
2. So Mia asks a model one small question, and she gives it only the message.
3. Which day does the customer ask for?
4. The model answers with a date. It does not judge the report.
5. Then code compares this date with the pay date. They are different, so code writes a new defect.

### 9. Count again

**Picture:** The same two trays with the new counts, and the first version of the question with its mistake.

1. Now the checker stops sixteen of the twenty bad reports, and it still accepts sixteen good ones.
2. The last four bad ones have a wrong sentence, and no rule reads what a sentence means.
3. And four good letters still fail. Such a mistake costs time, but it does no harm.
4. A question to a model needs a test too.
5. In the first version, the model took a failed payment for one that the customer did not know.
6. Mia made the words more exact. Then the answer was right in three of three runs.

### 10. Let it repair

**Picture:** A glass tray with three defects as solid blocks. They go back to the model, and in the next round the tray is empty.

1. Now Mia trusts the checker enough for the next step: the repair loop.
2. For our customer, the first check finds three defects: the late fee, the total, and the day.
3. Code sends these defects back to the model, together with its last report.
4. Most hints hold the right value. The model puts it in, and it writes the letter again to fit.
5. The checker reads the new report. No defect is open, and the letter goes out.

### 11. Thirty-six runs, before and after

**Picture:** Two rows of thirty-six solid tiles: before and after, in three colors: solved, wrong, stopped.

1. Mia runs the same thirty-six runs again, now with the checker and the repair.
2. Before, nine runs were solved, and twenty-seven wrong reports went out.
3. Now twenty-nine are solved, and seven stop with no letter.
4. And how many wrong ones go out? None, by these rules.
5. But a wrong sentence can still pass, because the test uses the same rules for the letter.
6. So a person still reads some of the letters each week.

### 12. Know when it is stuck

**Picture:** The number of open defects round by round, and the rule in code that stops the loop.

1. Why do seven runs stop? More rounds did not help them.
2. After each round, code counts the open defects.
3. If the number does not drop for two rounds, the loop is stuck.
4. If an old defect comes back, it is stuck too. And three repairs are the limit.
5. Then code stops the loop, and a person gets the case with the list of open defects.
6. This is a good end. The customer gets a late letter, and not a wrong one.

### 13. When do you need this?

**Picture:** Three questions from top to bottom, each with its choice at the right.

1. When do you build a checker?
2. Can code compare the answer with data? Then write rules, and use them for repairs.
3. Is one part only in free text? Then ask a model one small question, and let code decide.
4. Is it a matter of taste, such as a friendly tone? Then a person or a tested judge reads it.
5. And if a wrong answer costs almost nothing, a checker is too much work.

### 14. Dos and don’ts

**Picture:** Two columns: four things to do and three things not to do, each with its reason.

1. Do test the checker with good and with bad reports.
2. Do count both mistakes, and read each miss.
3. Do write the right value into the hint.
4. Do stop when two rounds bring nothing.
5. Do not ask the model that wrote the report: is it right?
6. Do not trust a checker because it is quiet.
7. And do not say that no wrong answer goes out. Say: none by these rules.

### 15. The whole picture, and your turn

**Picture:** The helper, the checker with its test, the repair arrow, the customer and the person. Then three things to do.

1. Look at the whole picture one more time.
2. The helper writes, and the checker reads. You tested this checker with labels.
3. A report with defects goes back. A good one goes to the customer, and a stuck one to a person.
4. Now run the test with the forty reports of this lesson.
5. Find the good letter with the date in words.
6. Change the rule so that it accepts this letter, and watch both counts.
