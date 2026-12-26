# Check a plan before it runs: storyboard

**Claim:** Check the full plan before the first step, because some steps have no way back.

**The idea:** The bill app of Victor runs the plan of an AI model at once. Step three cancels the old payment, step four has no value, and the customer has no payment at all. Victor writes a check that follows each reference, finds a safe order and stops a bad plan before a tool gets a call.

| Real thing | In the story |
|---|---|
| The plan of the model | The recipe |
| A step with no way back (cancel the payment) | The cut in the fish |
| A value that no step makes | The sauce from page nine |
| The check | He reads the page to its end first |

## Where the comparison stops

1. Victor knows food, so he sees a wrong amount of salt. The check sees only that a value has a source. Steps 4 and 11 say it.
2. A circle, a price limit and a time limit have no partner in the recipe. Their steps show the real thing.
3. The bill, the accounts and the prices of the tools are examples. The plans, counts and times come from runs of a small model (qwen3.5:4b) on our computer.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The payment that is gone |  | 43 s |
| 2 | Seventeen of twenty |  | 30 s |
| 3 | A recipe with a gap |  | 27 s |
| 4 | Each part gets its place |  | 31 s |
| 5 | A plan is only text |  | 36 s |
| 6 | Where does each value come from? |  | 27 s |
| 7 | The arrows give the order |  | 30 s |
| 8 | Four problems |  | 33 s |
| 9 | Steps in a circle |  | 29 s |
| 10 | All problems in one message |  | 29 s |
| 11 | What the check cannot see |  | 39 s |
| 12 | The full job: the check in the code |  | 34 s |
| 13 | The full job: read first, change later |  | 41 s |
| 14 | The full job: the pull request |  | 30 s |
| 15 | When do you check the full plan? |  | 30 s |
| 16 | Dos and don’ts |  | 38 s |
| 17 | The whole picture, and your turn |  | 33 s |

Total: about 9:22.

### 1. The payment that is gone

**Picture:** A row of thick dominoes, the steps of a plan. The first one falls and pushes the next one. The third one throws the old payment off the floor. The place of the fourth one is empty, so the row stops, and the new payment stays behind.

1. A customer writes to your bill app: cancel my old payment, and pay this bill from my new account.
2. An AI model writes a plan with six steps, and your app starts it at once.
3. Step three cancels the old payment, and this step has no way back.
4. But step four needs the number of the new account, and nobody gave this number.
5. So the app stops in the middle: the old payment is gone, and the bill is not paid.
6. You need a plan check: code that reads the full plan before the first step runs.
7. In this video, you build this check, you find a safe order, and you see what it cannot find.

### 2. Seventeen of twenty

**Picture:** Victor, an issue on GitHub, and the terminal with the result of twenty runs.

1. Victor is a developer, and this app is his work.
2. He gives the request of the customer to the same small model, twenty times.
3. In seventeen runs, the old payment is cancelled, and nothing is paid.
4. In the other three, the cancel step fails, and nothing is paid there too.
5. Victor looks at one plan, and each step alone looks right.
6. The fault is between the steps: one step needs a value that no other step makes.

### 3. A recipe with a gap

**Picture:** The kitchen of Victor. A fish on the table, a page of a cookbook, and one line that needs another page. He reads to the end before he cuts.

1. Victor knows this problem from his kitchen.
2. He has an expensive fish for six guests, and one page of a cookbook from a friend.
3. Line three says: cut the fish. Line four says: add the sauce from page nine.
4. He does not have page nine. And nobody can make a cut fish whole again.
5. So Victor reads the page to its end first, and then he takes the knife.

### 4. Each part gets its place

**Picture:** A table: the recipe is the plan, the cut is a step with no way back, the sauce is a value that no step makes, reading to the end is the check.

1. Now put the real parts in their places.
2. The recipe is the plan that the model writes.
3. The cut in the fish is the step that cancels the payment: it has no way back.
4. The sauce from page nine is a value that no step makes.
5. Victor reads to the end before he cuts, and this is the check in your code.
6. One thing is different: Victor knows food, but your code knows only what the plan says.

### 5. A plan is only text

**Picture:** The plan as a JSON file. Two pointers light up: one to step two, one to the input. Then the input list, with an empty place.

1. Why can code check a plan? Because the plan is only text, before it runs.
2. The model writes each step with the name of a tool and the values for it.
3. Some values are known, and others come from an earlier step.
4. Step three says: take the payment number from step two. This pointer is called a reference.
5. Step four says: take the new account from the input, the values that the app already has.
6. The app has no such value. So the reference points to an empty place, and your code can see it.

### 6. Where does each value come from?

**Picture:** The six dominoes stand on the floor. An arrow goes from each value to its source. One arrow ends at an empty place, and nothing has moved yet.

1. So the check asks one question at each step: where does each value come from?
2. Step three reads from step two. Step two is in the plan, so this is good.
3. Step five reads the bill from step one, and this is good too.
4. Step four reads the new account, and this value has no source.
5. The check says no, and no step runs. The old payment is still there.

### 7. The arrows give the order

**Picture:** The same dominoes in a wrong order: the receipt is first. The arrows show what each step waits for, and the receipt moves to the last place.

1. The arrows show one more thing: the order.
2. In one of our tests, the model wrote the receipt in the first place.
3. The receipt needs the payment, so it cannot be first. But the plan is still good.
4. Your code takes the first step that has all its values, and puts it in the new row.
5. Then it looks again, until no step is left. The receipt comes last.
6. The name of this method is topological sort.

### 8. Four problems

**Picture:** A table with four problems and one small example for each. Below, the sum of the costs against the limit.

1. The check looks for four problems, and each one stops the plan.
2. One: a step reads a value that nobody gives, such as the new account.
3. Two: a step reads from another step, and this step is not in the plan.
4. Three: some steps wait for each other in a circle.
5. Four: the plan costs too much. Each tool has a top price, so your code can add them first.
6. Four cents and two cents are six cents. The limit is five, so no step runs.

### 9. Steps in a circle

**Picture:** Three dominoes in a circle. Each one has an arrow to the next one, and none of them can start.

1. The circle is the hardest one to see, because each step looks good alone.
2. The balance waits for the message, the message waits for the payment request.
3. And the payment request waits for the balance. So no step can be first.
4. Your code finds it this way: it follows the arrows, and it comes back to a step that it knows.
5. The error names the full way, so everybody can see which arrow to change.

### 10. All problems in one message

**Picture:** A plan with three mistakes. The check sends a message back to the model. Two rows of ten runs show how many new plans were necessary.

1. Who corrects a bad plan? The model gets the message of the check, and writes a new plan.
2. Do not stop at the first problem. Collect all of them.
3. We tested two messages for a plan with three mistakes, ten times each.
4. The first message had all mistakes, and one new plan was enough each time.
5. The second message had only one mistake, and two of the ten runs needed three or four new plans.

### 11. What the check cannot see

**Picture:** Two plans. One has an empty reference, the other one has an invented name. Then a rule in the code, and the question to the customer.

1. The check has a limit: it sees that a value has a source, but not that the value is right.
2. In ten of our twenty plans, the model hid the gap: it wrote a name, such as new account.
3. This is a plain text and no reference, so the check found nothing.
4. Victor adds one rule: the number of an account must be a reference. Now all twenty plans stop.
5. In another test, fifteen of twenty plans used the user number as the account number.
6. No check can find this. So show the account and the amount to the customer, and ask for a yes.

### 12. The full job: the check in the code

**Picture:** The list of the job with four questions, and the code: the plan, the check, and then the run.

1. Back to the app. Question one: where does the check go?
2. It goes between the model and the first step, and it gets the full plan.
3. Victor writes one function. It collects all problems, and it raises one error at the end.
4. With the rule for the account number, each of the twenty plans stops before the first step.
5. Question two: who gives the missing number? The app asks the customer.
6. The answer goes into the input. Now the plan has no gap, and it runs to its end.

### 13. The full job: read first, change later

**Picture:** The dominoes again. The step that asks the bank for the balance gives no answer. In the first order, the old payment is already gone. In the second order, it is still there.

1. Question three: what if a step gives no answer?
2. Victor sets a time limit for each step: half a second in his test.
3. The bank does not send the balance, and the run stops. But the old payment is already gone.
4. So he adds a rule: when two steps are free to go, the one that only reads goes first.
5. The bank is silent again, and the run stops again. Now the old payment is still there.
6. But if the payment itself is silent, look at the bank first. Perhaps it went through.
7. And the cancel step can wait for the new payment. Then the customer always has one.

### 14. The full job: the pull request

**Picture:** The terminal with seven test cases, the pull request, and the closed issue.

1. Question four: how does this stay repaired?
2. Victor writes a small bad plan for each problem, and a test for each one.
3. Each test must stop before a tool gets a call.
4. Then he opens a pull request, a page on GitHub that shows his change.
5. A teammate asks: does the check slow the app down? No, it takes less than a millisecond.
6. The change goes live. The next customer gets a question, and then the payment.

### 15. When do you check the full plan?

**Picture:** Four cases with their answers. One of them is a deploy workflow.

1. When do you need this check? Ask four questions.
2. Can a step delete, pay or send something? Then check the full plan first.
3. Does your deploy turn off the old version? That is a plan too, so check its values first.
4. Does the plan only read data? Then a check at each step is enough, because nothing gets lost.
5. Is the order always the same? Then write it in code, and do not ask a model for a plan.

### 16. Dos and don’ts

**Picture:** Two columns, each rule with its reason.

1. A few rules keep a plan safe.
2. Check the full plan before the first step, because a later check comes too late.
3. Put the steps that only read first, because they can stop and nothing is lost.
4. Give each step its own time limit, so that the error names the step that is silent.
5. Do not trust the order in the text, because only the references show what must wait.
6. Do not let the model invent a number. Ask the person who knows it.
7. Do not run a saved plan without a new check, because a tool can change.

### 17. The whole picture, and your turn

**Picture:** Model, check, customer, run. The dominoes stand, and they fall only after the check. Below: what to do now.

1. Look at the whole picture one more time.
2. The model writes a plan, and the check reads all of it.
3. A gap, a circle or a price over the limit goes back to the model or to the customer.
4. Only a good plan starts, and the steps that only read come first.
5. Now take a plan of your own, for example a deploy.
6. Mark the first step that has no way back.
7. Then ask at each later step: where does each value come from?
