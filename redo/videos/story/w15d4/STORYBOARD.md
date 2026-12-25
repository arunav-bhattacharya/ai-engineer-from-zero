# Repair only the failed branch: storyboard

**Claim:** Split a long answer into parts, run only the failed part again, and give each copy and each sum to code.

**The idea:** Mia's app writes a whole report again for one wrong fee. In a restaurant, only the steak goes back to the kitchen, and the salad stays on the table. So she splits the report into four parts, and each part has a key. But now the model gets the sums wrong, and the graph solves fewer cases. In the restaurant, the till adds up the bill. In the app, code does it.

| Real thing | In the story |
|---|---|
| The plan and the letter: the work of the model | The waiter with the order |
| The money part in code | The till |
| The part with the fault | The steak that goes back |
| The saved result under its key | The salad on the table |
| A fault in the plan | A wrong order: all of it again |

## Where the comparison stops

1. A cook sees that a dish is the same as before. The graph sees only that the text of the prompt is the same.
2. The keys, the two versions of the line and the tokens have no partner in the restaurant. They are flat.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One wrong fee | Flat | 27 s |
| 2 | One steak goes back | 3D | 25 s |
| 3 | Four parts | Flat | 25 s |
| 4 | Who reads from whom | Flat | 20 s |
| 5 | A key for each part | Flat | 27 s |
| 6 | Only the failed branch | Flat | 27 s |
| 7 | The salad stays | 3D and flat | 23 s |
| 8 | Five of thirty-six | Flat | 20 s |
| 9 | Three numbers at one time | Flat | 27 s |
| 10 | A few words, sixteen runs | Flat | 23 s |
| 11 | The till does the sum | 3D | 21 s |
| 12 | Two parts in code | Flat | 23 s |
| 13 | Twenty-nine again | Flat | 25 s |
| 14 | Who made it cheap? | Flat | 23 s |
| 15 | The place of the fault | Flat | 24 s |
| 16 | What Mia takes with her | Flat | 26 s |

Total: about 6:26.

### 1. One wrong fee

**Picture:** Mia and the report with eleven fields. One fee is wrong, and all eleven fields are written again.

1. Mia has an app that writes a report about a bill payment that came back.
2. The report has eleven fields, with the fees, the total and a letter.
3. A checker reads each field, and it finds one wrong fee.
4. So the model writes the whole report again.
5. This loop is good: it solves twenty-nine of thirty-six runs.
6. But it writes everything again, only for one number.
7. Can it write less?

### 2. One steak goes back

**Picture:** A restaurant: the waiter with Mia at the table, the kitchen, and the till. The steak goes back, and the salad stays.

1. Mia knows a better way from a restaurant.
2. The waiter listens to her, and he writes down her order.
3. The kitchen makes a steak and a salad.
4. The till adds up the bill, and nobody does the sum in his head.
5. Then the steak comes back, because it is not done.
6. The kitchen makes only the steak again, and the salad stays on the table.

### 3. Four parts

**Picture:** The data at the left, and four parts that come one by one, with what each one writes.

1. Mia splits the report in the same way.
2. First, code reads the data: the payment, the bill, the accounts and the rules.
3. Then the model writes four parts, with one small prompt for each.
4. The first part copies the facts, and the second one is the plan.
5. The third part is the money: two fees and a total.
6. The fourth part is the letter to the customer.

### 4. Who reads from whom

**Picture:** The graph with its arrows, and the list of the checker with one field that belongs to the money.

1. Facts and plan need only the data.
2. The money needs the plan, because a late payment costs more.
3. The letter reads all three parts.
4. These arrows make a graph.
5. The checker gives a list of faults, and each fault names one field.
6. So code knows which part failed.

### 5. A key for each part

**Picture:** A prompt becomes a key. The key opens the saved result, or the model runs.

1. How does the graph know which part it must write again?
2. Each part has a key, a short code that a program makes from its full prompt.
3. The result of the part is saved under this key.
4. Before each call, the graph looks for the key.
5. If the key is there, the graph takes the saved result, and the model does not run.
6. If the prompt changes, the key changes, and the part runs again.

### 6. Only the failed branch

**Picture:** A table with the four parts and two rounds. In the second round, only the money and the letter run.

1. Now look at one case.
2. In the first round, the model writes all four parts, and two fields are wrong.
3. Both of them are in the money part.
4. The graph puts the fault into the prompt of that part.
5. So the money gets a new key, and it runs again.
6. The letter reads the money, so it runs again too.
7. Facts and plan keep their keys, and they cost nothing.

### 7. The salad stays

**Picture:** The objects of the restaurant above, the parts of the graph below. Each pair comes at its word.

1. Back in the restaurant, the salad on the table is the saved result.
2. The steak is the part with the fault.
3. But if the waiter wrote down the wrong order, the kitchen makes all of it again.
4. That is a fault in the plan.
5. The saved results also help after a crash.
6. The graph takes them, and it goes on.

### 8. Five of thirty-six

**Picture:** Two rows with thirty-six runs each: the loop, and then the graph.

1. Does the graph solve more cases than the loop?
2. The model is the same, and each prompt is smaller.
3. Pause, and make a guess.
4. The loop solves twenty-nine of thirty-six runs.
5. The graph solves only five.
6. It sends no wrong report out, but thirty-one runs stop with an open fault.

### 9. Three numbers at one time

**Picture:** A receipt with the right numbers, and beside it the numbers of the model.

1. The reason is the money part.
2. Its three numbers must be right at the same time.
3. The payment is one hundred seven dollars and ten cents.
4. The two fees are twenty-five and thirty dollars.
5. So the total is one hundred sixty-two dollars and ten cents.
6. The model gets the total right, but it writes zero for the first fee.
7. In other runs, it corrects one fee and breaks the other one.

### 10. A few words, sixteen runs

**Picture:** Two versions of one line of the prompt, each with its bar of solved runs.

1. Perhaps the prompt is bad.
2. Mia changes one line, the line that names the fault.
3. Both versions give the right number.
4. With the first version, the graph solves twenty-one runs, and with the second one only five.
5. A few other words move the result by sixteen runs.
6. A sum must not depend on the words of a prompt.

### 11. The till does the sum

**Picture:** The restaurant again: the waiter with his words, and the till with the bill. The model and the code stand below them.

1. Who can keep three numbers right?
2. In the restaurant, nobody asks the waiter to add up the bill.
3. The till does it, and it is right each time.
4. In the app, the till is code.
5. The waiter keeps the work with words.
6. That is the model, with the plan and the letter.

### 12. Two parts in code

**Picture:** The two lines of Python, and the four parts with their new owner.

1. Code copies the facts, because a copy has one right answer.
2. Code also works out the money, with two short lines.
3. The return costs twenty-five dollars.
4. The late fee is thirty, if the pay date is after the due date.
5. Then the code adds up the total.
6. The model still reads the message, makes the plan and writes the letter.

### 13. Twenty-nine again

**Picture:** The solved runs and the tokens of the loop and of the graph with code, side by side.

1. Now the same graph solves twenty-nine of thirty-six runs, as many as the loop.
2. It uses about one fifth of the tokens, the small pieces of text that a model reads and writes.
3. And the words of that one line do not matter any more.
4. Seven runs still stop.
5. In most of them, the customer must add an account first, and the small model does not see it.

### 14. Who made it cheap?

**Picture:** Two repairs side by side: only the failed branch, and all the parts. The same number of calls.

1. The graph is cheap now.
2. But did the repair of only one part make it cheap?
3. Mia tests it: in each repair, all the parts of the model run again.
4. It solves the same number of runs.
5. In the runs that both ways solved, both used exactly one hundred calls.
6. So the small prompts and the code made it cheap.

### 15. The place of the fault

**Picture:** The graph two times: a fault at the start, and a fault at the end.

1. Why did the repair save nothing?
2. When a part failed, it was the plan.
3. The plan is at the start, so the money and the letter must run again anyway.
4. A fault near the end is different.
5. If only the letter is wrong, one call repairs it, and not four.
6. So look where your runs fail, before you build a repair for one part.

### 16. What Mia takes with her

**Picture:** The graph one more time, with four rules and the task.

1. Can the app write less for one wrong fee?
2. Yes, if you split the report into parts, by what each part reads.
3. Give each part a key, so that a good result stays.
4. Give each copy and each sum to code.
5. And measure where the faults are, before you promise that it saves money.
6. Now go to the task on the page: change one line of the prompt, and measure again.
