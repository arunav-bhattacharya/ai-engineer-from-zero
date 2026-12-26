# Ship it with its limits: storyboard

**Claim:** Rules give a number, but only a person who reads the output knows what it is worth: ship both numbers, with the limits.

**The idea:** Mia wants to ship the new version of her AI helper. Thirty-six of forty runs are green, but three green letters are wrong. The comparison comes one time, near the start: a used car with a list full of ticks and a cold heater. After it, the story is only her work on the pull request: the same cases before and after, cases that she kept back, the letters that she reads, two numbers, a pass with hashes, a note for a person, and the limits.

| Real thing | In the story |
|---|---|
| The rules that give the score | The list with ticks |
| A person who reads the letters | The first drive |
| The pass with its hashes | The signature with the date |
| The list of limits | The note with open points |

## Where the comparison stops

1. A car stays the same, but the helper writes a new letter each time. Step 4 says it.
2. The points of the car list are examples. All numbers of the helper are the runs of the page.
3. An AI model read the letters, and no person from a bank. Step 9 says it.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Green, and still wrong |  | 40 s |
| 2 | Can we ship it? |  | 34 s |
| 3 | The list and the first drive |  | 34 s |
| 4 | The car in your release |  | 30 s |
| 5 | The same cases, before and after |  | 33 s |
| 6 | Keep some cases back |  | 35 s |
| 7 | Now read the letters |  | 27 s |
| 8 | Right fields, wrong sentence |  | 37 s |
| 9 | Report two numbers |  | 27 s |
| 10 | A pass for one exact report |  | 31 s |
| 11 | The bill changes after the check |  | 29 s |
| 12 | The last yes comes from the customer |  | 24 s |
| 13 | The runs that are not green |  | 32 s |
| 14 | Write down the limits |  | 30 s |
| 15 | How much of this do you need? |  | 25 s |
| 16 | Dos and don’ts |  | 37 s |
| 17 | The whole picture, and your turn |  | 36 s |

Total: about 9:02.

### 1. Green, and still wrong

**Picture:** Mia at her laptop, her terminal with the test run: 36 of 40 solved. She opens one green run and reads its letter: we propose a dispute. Nobody asked for it, and the line turns red. Then a wall of forty runs: the checks read fields, dates and amounts, and no check reads the sentences. Two more green runs turn red.

1. You test your AI helper with forty runs, and thirty-six of them are green.
2. One green run is this letter to a customer: we propose a dispute.
3. But nobody asked for a dispute. The bank account is closed, so the app needs a new one.
4. Your checks compare fields, dates and amounts, so they do not see it.
5. Two more green runs are wrong too, and no error comes.
6. This is why you ship an AI helper with its limits: a number, and what this number cannot see.
7. In this video, you see how to read the runs, lock a check, and write down the limits.

### 2. Can we ship it?

**Picture:** The pull request of Mia with the question of the team, and the path of a letter through the rules.

1. Mia is the developer of this helper, and today she wants to ship the new version.
2. On her pull request, the team asks: is it better than the old one, and can we trust it?
3. For example, the payment for a power bill came back, because the account is closed.
4. The helper finds the reason, makes a plan, and writes a letter to the customer.
5. Rules in code check each letter, and they give the number.
6. So Mia needs a fair number, and a person who looks behind it.

### 3. The list and the first drive

**Picture:** A used car, an inspector with a list, and the first drive. The heater is not on the list.

1. Think of a used car. An inspector has a list with forty points, and thirty-six get a tick.
2. Then you drive the car for ten minutes. You turn on the heater, and only cold air comes.
3. You look at the list, and it has no line for the heater.
4. The list is not wrong, but it sees only what is on it.
5. So you use the list, and you also drive the car.
6. At the end, the inspector signs, with the date, and writes a note with the open points.

### 4. The car in your release

**Picture:** Four rows: the car at the left, the release of the helper at the right.

1. Your release needs the same things.
2. The list is your set of rules in code, and it gives the score.
3. The drive is a person who reads the letters.
4. The signature with the date is a pass: it is good for the car as it was on that day.
5. The note with open points is your list of limits.
6. One thing is different: the car stays the same, but the helper writes a new letter each time.

### 5. The same cases, before and after

**Picture:** Two rows of solid blocks for the old and the new helper: solved, wrong letters out, stopped.

1. First, the fair number. Mia runs the old helper and the new one on the same twenty cases.
2. Each case runs two times, because a model does not always give the same answer.
3. The solved runs go from eight to thirty-six.
4. Then the wrong letters that go out. By the rules, they go from twenty to zero.
5. Look at this second number first, because a wrong letter harms a customer.
6. And one solved case costs less: from forty thousand tokens to less than two thousand.

### 6. Keep some cases back

**Picture:** Twenty case blocks. Twelve go into the box for work, eight go into a closed box.

1. This number can still be too good. Do you see why?
2. You repair your code until your cases pass, so these cases always look good at the end.
3. For this reason, Mia kept eight of the twenty cases back. She did not use them for a repair.
4. Twelve work cases, two runs each: the new helper solves twenty of twenty-four.
5. Eight cases that she kept back, two runs each: it solves sixteen of sixteen.
6. So the repairs also help with new cases. But sixteen runs are few, so she does not promise much.

### 7. Now read the letters

**Picture:** The solved runs as a stack of letters. Mia reads them, and three turn red.

1. Now comes the part that many teams leave out: Mia reads the output.
2. Thirty-two of the green runs end with a letter. In the other four, the payment is unknown.
3. Make a guess: how many of these letters are wrong?
4. Three are wrong, and each of them passed all the rules.
5. This is the heater of the helper: no rule asks for it, so no rule sees it.

### 8. Right fields, wrong sentence

**Picture:** The report of one case. The fields are green, and one sentence of the letter is red.

1. Look at the report behind the first letter. The action field says: add account. That is right.
2. The total is right too, and the field for the pay date is empty. That is also right.
3. But one sentence in the letter says: we propose a dispute.
4. Can you write a rule for this? Yes: compare the word dispute with the action field.
5. But another letter calls a good account closed. That is a new kind of fault.
6. So a rule stops a fault that you know. You read to find the faults that you do not know.

### 9. Report two numbers

**Picture:** The comment of Mia on the pull request, with both numbers.

1. So Mia writes two numbers on the pull request.
2. By the rules, it is thirty-six of forty. After the reading, it is thirty-three.
3. She also writes who read the letters.
4. For our run, this was an AI model, and no person from a bank. So she writes that too.
5. If you have thousands of runs, read a part of them, and read again after each change of a rule.

### 10. A pass for one exact report

**Picture:** A report goes into a solid block for the pass. The pass holds the hash of the report, the hashes of the data and the version of the rules.

1. Now think of the live app. A good letter is ready. Can it still go out one hour later?
2. Only if nothing changed after the check, so the code writes a pass.
3. The pass has a hash of the report: a short code that is different after each change.
4. It also has one hash for each input, such as the payment, the bill and the accounts.
5. And it has the version of the rules, because a new rule can give a new answer.

### 11. The bill changes after the check

**Picture:** The due date of the bill moves. Two hashes are compared at the exit, and the pass is stale.

1. One minute later, the company gives more time: the bill is now due at the end of January.
2. So the payment is not late any more. But the letter still has a late fee of thirty dollars.
3. At the exit, the code makes each hash again and compares it with the pass.
4. The hash of the bill is different.
5. So the pass is stale, which means too old, and the letter does not go out.

### 12. The last yes comes from the customer

**Picture:** The proposal on the phone of the customer, with the status and the button.

1. And if nothing changed? Then the customer gets a proposal, and not a payment.
2. Its status is: waiting for customer.
3. No function in this project can move money.
4. The customer reads the proposal in the app, and says yes or no.
5. This is important, because a pass does not see the meaning. A wrong sentence can have a good pass.

### 13. The runs that are not green

**Picture:** The four stopped runs, and the note for the person who takes them.

1. Go back to the test. The four runs that are not green stopped, and a person takes them.
2. This person needs a good start, so the code writes a note with the reason.
3. The note also has the last draft, and a clear name: draft not accepted. So nobody sends it.
4. All four runs have the same cause: the customer has no other account for the payment.
5. So Mia sends this kind of case to a person from the start, until the helper can do it.

### 14. Write down the limits

**Picture:** The limits stand next to the number on the release page.

1. The last part is short, and it helps the team most: what did nobody measure?
2. All cases are invented, they are in English, and they have one kind of problem.
3. One author wrote the cases and the rules, so the same wrong idea can be in both.
4. And nobody measured the time of the person who takes a stopped case.
5. Now the team can decide: first a small test with real messages, and not all customers at once.

### 15. How much of this do you need?

**Picture:** Three questions, top to bottom, each with an example and a choice.

1. How much of this do you need at work? Ask three questions.
2. Does a developer read each answer first, as with code? Then the number of your tests is enough.
3. Does the answer go to a customer? Then read the output, and write down the limits.
4. Can the answer move money or change data? Then add a pass, and a yes from a person.

### 16. Dos and don’ts

**Picture:** Two columns with four rows each.

1. Now some dos and don'ts.
2. Do run the old and the new version on the same cases.
3. Do keep some cases back until the end.
4. Do read the output again after each change of a rule.
5. Do write down what you did not measure.
6. Do not report only the number of the rules.
7. Do not repair your code with a case that you kept back. Then it is a work case.
8. Do not send a result when its data changed after the check.
9. And do not leave out the runs that stopped.

### 17. The whole picture, and your turn

**Picture:** The path to the release as four blocks, and then three tasks.

1. Look at the whole path to a release.
2. Run the old and the new version on the same cases, and read the output.
3. Give a pass to each good report, and let a person say the last yes.
4. Then ship it with two numbers and a list of limits.
5. Now it is your turn. Take ten answers of your own AI feature that passed the tests.
6. Read each one from the first word to the last, and count the wrong ones.
7. Then write one line about a thing that you did not measure.
