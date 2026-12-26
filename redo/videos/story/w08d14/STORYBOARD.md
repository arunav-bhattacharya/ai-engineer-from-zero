# Harness, loop and graph: storyboard

**Claim:** Write down what done means, add one part around the model at a time, and test your check on answers that a person marked.

**The idea:** The agent of a bill app gives the right amount and the wrong company, and the check says yes. Helen builds the agent again in order: a contract, a harness, a loop, a graph and a gate, and she tests the check itself. The comparison comes one time: a cake shop with an order form.

| Real thing | In the story |
|---|---|
| The order form | The run contract |
| The kitchen | The harness |
| The helper who sends a cake back | The loop |
| Baker, decorator, packer | The graph |

## Where the comparison stops

1. The cake shop is in step 3, and step 4 gives each part its place. All other steps show software.
2. A finished cake stays the same, but a model writes a new answer in each run.
3. The bills and payments are example data. The three names harness, loop and graph are a way to look at agents, not a standard.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The right amount, the wrong company |  | 45 s |
| 2 | Where to start? |  | 29 s |
| 3 | A cake for a wedding |  | 30 s |
| 4 | What each part means |  | 23 s |
| 5 | Write down what done means |  | 25 s |
| 6 | Three ways to end |  | 26 s |
| 7 | The harness runs one attempt |  | 36 s |
| 8 | The loop acts after each attempt |  | 29 s |
| 9 | What the loop hides |  | 35 s |
| 10 | The graph puts steps in order |  | 33 s |
| 11 | One layer at a time |  | 34 s |
| 12 | Test the check itself |  | 33 s |
| 13 | Now read the sentence |  | 42 s |
| 14 | Which part do you need? |  | 27 s |
| 15 | Dos and don’ts |  | 43 s |
| 16 | The whole picture, and your turn |  | 30 s |

Total: about 8:41.

### 1. The right amount, the wrong company

**Picture:** A customer in the hall of her house, the chat with the agent, and behind the scene the list of the check. Four things are right, so the check says yes. The company is not on the list. The customer pays City Power, and the water bill stays open. At the end, the company is on the list, and only then the check says yes.

1. A customer asks your app: did my payment for the water go through?
2. The agent answers: it failed, so pay forty-one dollars and seventy-five cents to City Power.
3. Your check looks at the format, the status, the amount and the sources.
4. All four are correct, so the check says yes, and the customer sees the answer.
5. But this water comes from Metro Water. The customer trusts the answer and pays City Power.
6. So the money goes to the wrong company, and the water bill stays open.
7. In this lesson, you build an agent from three parts: a harness, a loop and a graph.
8. You write down what done means, add one part at a time, and test the check itself.

### 2. Where to start?

**Picture:** Helen at the left. Her parts as solid blocks: the model, two tools, the check. Under them, the open question.

1. Helen is a developer, and she finds this answer in the log of her app.
2. Her agent is a model, together with the code around it.
3. The code gives the model two tools: one reads a payment, and one reads a bill.
4. Then a check in code reads the answer, before the customer sees it.
5. But nobody wrote down what a correct answer is.
6. So where does Helen start, and which part comes next?

### 3. A cake for a wedding

**Picture:** The cake shop with the kitchen, the baker, the helper, the decorator and the packer. At the right, the order form with three lines.

1. A cake shop has the same problem, because a wrong cake must not leave the shop.
2. So the owner writes an order form first: three layers, two names, and no nuts.
3. The baker has a kitchen, with an oven, a timer, and a closed box for the nuts.
4. A helper compares each cake with the form, and sends a wrong one back.
5. Then the cake goes to the decorator, and after that to the packer, always in this order.

### 4. What each part means

**Picture:** A table with four rows: in the cake shop, in your app.

1. The order form is the run contract: it says what done means for one task.
2. The kitchen is the harness: the tools and the limits around the model.
3. The helper is the loop: it checks each attempt, and it asks for a repair.
4. And the fixed order is the graph: a step waits for the result of the step before.

### 5. Write down what done means

**Picture:** The real contract in the editor. At the right, what each line means.

1. Helen starts with the contract, before she writes any other code.
2. The task says what the answer must tell the customer.
3. The required checks say when the answer is done.
4. Some steps are forbidden, such as a new payment.
5. The limits stop the work after three attempts.
6. Her code reads the contract first, so the model cannot change what done means.

### 6. Three ways to end

**Picture:** One solid block for the run, and three places for its end: accepted, blocked, exhausted. Under each one, a real output line.

1. With this contract, each run ends in one of three ways.
2. Accepted means that the answer passed all the checks.
3. Blocked means that something is missing, such as a payment that no tool knows.
4. Exhausted means that all three attempts are used, and the last answer still fails a check.
5. A person looks at the last two, so a rejected answer never goes to the customer.

### 7. The harness runs one attempt

**Picture:** A tray of glass around the model with three tools results that come in. The payment tool stands outside, closed.

1. Now the first part around the model: the harness, the code that runs one attempt.
2. It calls the tools, and it puts their results into the text for the model.
3. Here the question is about two payments: the first one went through, and the second one failed.
4. So the harness also reads the open bill, and this bill names the company: Metro Water.
5. Now the model has the correct name, but it can still write a wrong one.
6. And the tool that pays is not in the list, so the model cannot call it.

### 8. The loop acts after each attempt

**Picture:** A ring of three blocks: write, check, send back. Under it, the real output of the run with two attempts.

1. The second part is the loop, and it acts after each attempt.
2. The first answer names only one of the two payments.
3. The check is a function in her code, and it compares the answer with the contract.
4. It finds the fault, and the loop sends its message back to the model.
5. The second answer names both payments, and all checks pass.
6. Without a good answer, the loop stops after the third attempt.

### 9. What the loop hides

**Picture:** Two rows of ten solid tiles: the prompt without the names of the sources, the prompt with them. A clay tile is a run with wrong sources.

1. A loop can also hide a fault, because it repairs the same thing again and again.
2. Each answer must name its sources, and the contract permits only two names.
3. In one version, our prompt did not tell the model these names.
4. In ten of ten runs, the sources were wrong, and each repair cost one more attempt.
5. Then we put the names into the prompt, and this fault came in zero of ten runs.
6. Do you see the same message again and again? Then repair the prompt, and not each answer.

### 10. The graph puts steps in order

**Picture:** Three solid blocks with arrows: read the payment, read the bill, write the answer. The results move along the arrows.

1. The third part is the graph: the steps, and the order between them.
2. Read the payment, read the bill, and then write the answer.
3. Each box is a step, and each arrow brings a result to the next step.
4. A step starts only when it has all the results that it needs.
5. But each new box is one more place for a fault, so give each box its own small contract.
6. And many agents need no graph, because one box with a loop is enough.

### 11. One layer at a time

**Picture:** Five solid layers, one on the other: contract, checks, loop, graph, gate. Next to each layer, the reason.

1. So in which order do you build all this?
2. First comes one task with its contract, and then the checks for the faults that you really saw.
3. The loop is third, because it needs the message of a check.
4. Then comes the graph, but only if one step must wait for another one.
5. The last layer is a gate: a person says yes, at the place where a fault is expensive.
6. This order is advice from people who build agents, and we found no study that tested it.

### 12. Test the check itself

**Picture:** Two trays of glass with twenty tiles each: good answers, bad answers. The tiles that the check judged wrongly turn to clay.

1. But why did the check say yes to the wrong company?
2. Helen tests it with forty answers that a person marked: twenty good ones and twenty bad ones.
3. The check accepted fourteen good answers, and it stopped six, only because of their format.
4. It stopped eight bad answers, but the other twelve passed.
5. An answer has fields, such as the status and the amount, and it has a sentence for the customer.
6. The check reads the fields, but in these twelve, the fault is in the sentence.

### 13. Now read the sentence

**Picture:** The twelve bad answers with a fault in the sentence as solid tiles. A small check in code stops three. A second model, the judge, reads the rest.

1. So Helen adds a small check in code, and this one reads the sentence.
2. Each company, amount and date in it must come from the results of the tools.
3. It stops three of the twelve, also our City Power answer, and it stops no good one.
4. For the other faults, she needs a reader that understands text: a judge, a second model.
5. In three runs, the first check and the judge together stopped fifteen to nineteen of twenty.
6. So some bad answers still passed, and at most thirteen of the twenty good ones were accepted.
7. So each check has a price, and you want to know both numbers before you trust it.

### 14. Which part do you need?

**Picture:** Three rows as a decision: tools, faults that the model can repair, steps that wait.

1. Not each app needs all three parts, so ask three questions.
2. Does the model use tools?
3. Then you need a harness, with a limit for each call.
4. Does your check find faults that the model can repair?
5. Then you need a loop, with a fixed number of attempts.
6. Must one step wait for the result of another one?
7. Then you need a graph.

### 15. Dos and don’ts

**Picture:** Two cards with a list each.

1. Do these four things.
2. Write the contract before the first run, because later you only see what you got.
3. Test each layer with real questions before you add the next one.
4. Keep the message of each failed check, because it shows you which part to repair.
5. Mark some answers by hand, and test your check with them.
6. And do not do these three things.
7. Do not start with the graph, because then you cannot find the step with the fault.
8. Do not let a loop run without an end, because each attempt costs money.
9. Do not think that accepted means true, because it only means that your checks passed.

### 16. The whole picture, and your turn

**Picture:** The full path as solid blocks: contract, harness, check and loop, graph. Under it, one task for the project of the viewer.

1. So the wrong company from the start does not pass now, because a check reads the sentence.
2. The contract says what done means, and the harness runs one attempt.
3. The loop repairs what the check finds, and the graph puts the steps in order.
4. Now take ten answers of your own app.
5. Mark each one good or bad, and write down one reason.
6. Give the same ten to your check, and count its mistakes of both kinds.
