# Check a plan before it runs: storyboard

**Claim:** Check the full plan before the first step, because some steps have no way back.

**The idea:** The model in the bill app of Victor writes a plan with six steps. Step three cancels his old payment, and step four needs a number that nobody gave. In his kitchen Victor has the same problem with a recipe: the sauce is on a page that he does not have. So he reads the page to the end before he cuts the fish. Code does the same with a plan: it follows each reference, and it rejects a plan with a gap, a circle or a cost over the limit.

| Real thing | In the story |
|---|---|
| The plan of the model | The recipe |
| A step with no way back (cancel the payment) | The cut in the fish |
| A value that no step makes | The sauce from page nine |
| The cost limit | The three hours until the guests come |
| The check | He reads the page to the end first |
| A step that gives no answer | The friend who brings the dessert |

## Where the comparison stops

1. A printed recipe almost never goes in a circle, and a plan of a model can. Step 9 shows it flat and says it.
2. Victor knows food, so he sees a wrong amount of salt. The check sees only that a value has a source. Step 13 says it.
3. The bill, the accounts and the prices of the tools are examples. The plans, counts and times come from runs of a small model on our computer.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The old payment is gone | Software | 34 s |
| 2 | Seventeen of twenty | Flat | 27 s |
| 3 | A recipe with a gap | 3D | 28 s |
| 4 | He reads to the end | 3D | 26 s |
| 5 | The recipe is the plan | Both | 27 s |
| 6 | Each value has a source | Flat | 33 s |
| 7 | The references give the order | Flat | 32 s |
| 8 | Four problems | Flat | 26 s |
| 9 | A circle | Flat | 30 s |
| 10 | Add the costs first | Both | 31 s |
| 11 | All problems in one message | Flat | 30 s |
| 12 | Only Victor knows it | Software | 30 s |
| 13 | What the check cannot see | Both | 31 s |
| 14 | The dessert does not come | 3D | 25 s |
| 15 | Read first, change later | Flat | 31 s |
| 16 | Keep a good plan | Both | 35 s |
| 17 | Try it | Both | 31 s |

Total: about 8:26.

### 1. The old payment is gone

**Picture:** Victor with his phone and the bill app at the left. The model writes a plan with six steps at the right. The app runs it: step three cancels the old payment, step four has no value and stops.

1. Victor has a new bank account, so he writes to his bill app.
2. Cancel my old payment to City Power, and pay this bill from my new account.
3. The language model in the app writes a plan: a list of six steps.
4. The app starts to run the plan, and step three cancels the old payment.
5. Step four needs the number of the new account, and nobody gave this number.
6. So the app stops: the old payment is gone, and no new payment exists.
7. How can the app find this gap before step one?

### 2. Seventeen of twenty

**Picture:** Twenty squares from a real run, 17 in red. Below the six steps as cards; the gap stands between step three and step four.

1. We gave this request to a small model twenty times.
2. Each time, the app ran the plan with no check.
3. In seventeen runs, the old payment was cancelled, and no new payment came.
4. The other three plans failed at the cancel step.
5. Each step alone looks right: find the bill, cancel the old payment, look at the balance, pay.
6. The gap is between the steps: one step needs a value that no other step makes.

### 3. A recipe with a gap

**Picture:** Victor in his kitchen, the fish on the table. At the right the copy of one page. He starts at once: the fish is cut, and then page nine is not there.

1. Victor knows this problem from his kitchen.
2. On Saturday he cooks for six guests, and he buys an expensive fish.
3. A friend gave him a copy of one page from a cookbook.
4. If he starts at the first line, he soon cuts the fish into pieces.
5. Then line four says: add the sauce from page nine.
6. He has no page nine, so he has no sauce.
7. And nobody can make this fish whole again.

### 4. He reads to the end

**Picture:** The same kitchen, the fish is whole. He reads the page line by line and marks two problems. The first page goes, and another recipe comes.

1. So Victor reads the full page first, and he does not touch the fish.
2. In line four he finds the sauce from page nine.
3. In line five he reads: leave the fish in the fridge for one night.
4. But his guests come in three hours.
5. He finds both problems, and the fish is still whole.
6. So he takes another recipe: it needs one hour, and he has everything for it.

### 5. The recipe is the plan

**Picture:** The kitchen at the left, the parts of the app at the right. Each real part comes in beside its object.

1. The recipe is the plan of the model.
2. The cut in the fish is the step that cancels the payment, because it has no way back.
3. The sauce from page nine is a value that no step makes.
4. The three hours are the limit of the plan.
5. And Victor reads to the end before the first cut: that is the check.
6. So your code must read the full plan before the first step runs.

### 6. Each value has a source

**Picture:** Three steps of the real plan as cards. The reference of step three points to step two. The reference of step four points to an empty place.

1. What does the code look for in a plan?
2. These are three steps from the real plan of the model.
3. Step three cancels a payment, and it reads the payment number from step two.
4. Such a pointer is called a reference, and it starts with a dollar sign.
5. Step four reads the new account from the input: the values that the app already has.
6. The app has no such value, so this reference points to an empty place.
7. Your code sees this gap in the text of the plan, before any step runs.

### 7. The references give the order

**Picture:** Six cards in the order of the file, the receipt first. Arrows come in, then the cards stand in the safe order.

1. Each reference is also an arrow from one step to another.
2. The payment needs the bill, and the receipt needs the payment.
3. What happens if the model writes the receipt in the first line?
4. The plan is still good, because the arrows show the right order.
5. Your code takes the first step that has all its values, and then it looks for the next one.
6. In our test, the receipt moved from the first place to the last place.
7. The name of this method is topological sort.

### 8. Four problems

**Picture:** A table that fills with the voice: four problems, each with an example from a plan.

1. Our check looks for four problems in a plan.
2. One: a step reads a value that nobody gives, as in the plan of Victor.
3. Two: a step reads from another step, but that step is not in the plan.
4. Three: some steps wait for each other in a circle.
5. Four: the plan can cost more than its limit.
6. If the check finds one of these problems, no step runs.

### 9. A circle

**Picture:** Three step cards in a triangle, with arrows from one to the next. Below the real message of the check.

1. A circle is easy to miss, because each step looks good alone.
2. Step one waits for step six, step six waits for step five, and step five waits for step one.
3. No step can go first, so this plan never starts.
4. A printed recipe almost never has a circle, but a model can write one.
5. We built this plan for a test, and the check found the circle.
6. Its message names each step on the way, so the model knows which arrows to change.

### 10. Add the costs first

**Picture:** Above: the time of the recipe against three hours. Below: the top price of the plan against its limit.

1. Some plans have no gap, but they cost too much.
2. The fish needs one night in the fridge, and Victor has only three hours.
3. He sees that before he starts, because he adds the times on the page.
4. Your code does the same with money: each tool has a top price for one call.
5. In our example, two steps use a model, for four cents and two cents at most.
6. Together they can cost six cents, but the limit is five, so the check rejects the plan.

### 11. All problems in one message

**Picture:** The plan, the check and the model in a row. Below two rows with ten runs: with all problems, with only the first one.

1. Who corrects a bad plan?
2. The check sends a message to the model, and the model writes a new plan.
3. We tested this with a plan that has three mistakes, ten times in each way.
4. When the message had all mistakes, one new plan was enough in all ten runs.
5. When it had only the first mistake, two of the ten runs needed three or four new plans.
6. Victor also reads to the last line, and he does not stop at the first problem.

### 12. Only Victor knows it

**Picture:** Two halves of the twenty plans: ten with a gap, ten with an invented name. One more rule stops them all. Then the app asks Victor.

1. One value in this plan only Victor knows: the number of his new account.
2. In ten of our twenty plans, the check found a gap.
3. The other ten plans hid the gap: the model wrote an invented name in place of the number.
4. So we added one rule: the number of an account must come from a reference.
5. Now the check stopped all twenty plans before the first step.
6. The app asks Victor for the number, and then the plan runs to its end.

### 13. What the check cannot see

**Picture:** At the left a line in a recipe: one kilo of salt. At the right a reference with a source, but with the wrong value.

1. The check sees that a value has a source, but not that the value is right.
2. In another test, the app gave the model the user number of Victor.
3. In fifteen of twenty plans, the model used it as the number of his account.
4. The check found no problem there, because this value has a source.
5. If a recipe says one kilo of salt, Victor sees the mistake, because he knows food.
6. The code does not know that, so ask the user before the money moves.

### 14. The dessert does not come

**Picture:** Victor in his kitchen with his phone. At the right a line of time from five to seven: he calls, nobody answers, at six he stops the wait.

1. Victor has a good recipe for his six guests, but the dessert comes from a friend.
2. At five he calls this friend, and nobody answers.
3. How long does he wait?
4. Not until seven, because then the guests sit at the table.
5. Victor sets a limit: he waits until six, and then he buys ice cream.
6. Now his dinner does not depend on one person who does not answer.

### 15. Read first, change later

**Picture:** Two rows with the steps of the plan. Above: step four gives no answer after the cancel. Below: the steps that only read come first, and nothing changed.

1. A step in a plan can also give no answer, and then the app waits without end.
2. So give each step a time limit: in our test it was half a second.
3. The bank did not send the balance, so the run stopped, and the error named step four.
4. But step three already cancelled the old payment.
5. So we changed the order: first the steps that only read, then the steps that change something.
6. Again the bank did not answer, but now the old payment was still there.

### 16. Keep a good plan

**Picture:** The model with twenty requests and twelve different plans. Then one saved file. Below the check of the saved plan after a tool is gone.

1. A good plan is only text, so the app can save it.
2. For the same request, our model wrote twelve different plans in twenty runs.
3. A saved plan is always the same, and it needs no new call to the model.
4. A new plan took about five and a half seconds, and the saved plan took less than one millisecond.
5. But check a saved plan again before each run.
6. We removed the tool that sends the receipt, and the check rejected the saved plan.
7. Victor keeps his good recipe too, and next time he looks into his fridge first.

### 17. Try it

**Picture:** The plan in the good order with ticks. At the right Victor, his old payment and his new payment. Below one thing to do.

1. Now the app of Victor checks the full plan before step one.
2. Each value has a source, no steps wait in a circle, and the cost is under the limit.
3. The steps that only read come first, and each step has a time limit.
4. So the app finds a gap while the old payment is still there.
5. Take a plan of your own, and mark the first step that has no way back.
6. Then ask at each step after it: where does each value come from?
