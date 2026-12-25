# Harness, loop and graph: storyboard

**Claim:** Write what done means, add one layer at a time, and test your checker on answers that a person judged.

**The idea:** The assistant of Emma's bill app gives the right amount and the wrong company, and the automatic check says yes. A cake shop has the same problem with a wedding cake for Emma's café. It starts with an order form, and then it adds one layer at a time: a kitchen, a helper who sends a wrong cake back, a fixed order of people, and the look of the owner. The helper also makes mistakes, so the owner tests the helper on ten cakes that he already judged.

| Real thing | In the story |
|---|---|
| The model | The baker |
| The run contract | The order form |
| The harness: tools, limits, permissions | The kitchen: oven, timer, closed box with nuts |
| The check and the loop | The helper, who compares the cake with the form and sends a wrong one back |
| The graph | The fixed order: baker, decorator, packer |
| The approval gate | The look of the owner at each wedding cake |
| A right field and a wrong sentence | Three ticks on the form, and the words Happy birthday on a wedding cake |
| The labeled answers | Ten photos of cakes that the owner already judged |

## Where the comparison stops

1. A finished cake stays the same, but a model writes a new answer in each run. Step 14 says it.
2. The words of the vendors, the 1,000 simulated runs, the threshold of the judge and the method for 100 labels are only in the lesson.
3. The bills and payments are example data of the course. The five numbers of the helper are example numbers. All other numbers are from the lesson and its lab.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The right amount, the wrong company | Software | 25 s |
| 2 | A cake for a wedding | Cake shop | 27 s |
| 3 | The run contract | Both | 31 s |
| 4 | The kitchen is the harness | Both | 27 s |
| 5 | The loop | Cake shop | 28 s |
| 6 | The same loop in the app | Software | 25 s |
| 7 | Why the form comes first | Both | 30 s |
| 8 | A fixed order: the graph | Both | 33 s |
| 9 | The last look | Both | 22 s |
| 10 | One layer at a time | Flat | 28 s |
| 11 | Happy birthday | Both | 33 s |
| 12 | Ten photos | Both | 25 s |
| 13 | Forty answers | Flat | 29 s |
| 14 | A second checker | Flat | 31 s |
| 15 | Try it | Both | 22 s |

Total: about 6:55.

### 1. The right amount, the wrong company

**Picture:** Emma with her phone and the chat. The answer says City Power. At the right the bill of Metro Water, and the automatic check with its ticks.

1. Emma pays the water bill of her café with an app, and she asks its assistant about it.
2. Did my payment go through, and how much do I still owe?
3. The assistant says: it failed, so pay forty-one dollars and seventy-five cents to City Power.
4. The amount is right, but this bill comes from Metro Water.
5. The app checks each answer before Emma sees it, and this check said yes.

### 2. A cake for a wedding

**Picture:** The cake shop: the kitchen, the owner, and later the baker. Emma orders. At the right the order form fills line by line.

1. How do you build an app that stops such an answer?
2. A cake shop has the same problem, because a wrong cake must not leave the shop.
3. Emma orders a wedding cake there, for a party in her café.
4. The owner does not start with the oven. He starts with an order form.
5. Three layers, the names Lucy and Paul, and no nuts.
6. Now the baker knows when this cake is done.

### 3. The run contract

**Picture:** At the left the baker and the order form with their real names. At the right the real contract in code, line by line.

1. In the app, the model is the baker, because it makes the answer.
2. The order form is the run contract, and a run is the work on one question.
3. Your code reads this contract before the model starts.
4. The task tells the model what to write about each payment.
5. Required is the list of checks that each answer must pass.
6. Forbidden are the steps that the app must not take, such as a new payment.
7. And the limits stop the run after three attempts.

### 4. The kitchen is the harness

**Picture:** The kitchen with the oven, the timer and a closed box with nuts. At the right the same three things in the app, inside one frame: the harness.

1. The baker also needs a kitchen, and the owner sets it up.
2. The oven does the work that no hand can do.
3. The timer says when to stop.
4. And for this cake, the nuts stay in a closed box.
5. The app has a kitchen too: the code around the model.
6. This code gives the model its tools, sets the limits, and closes what is not allowed.
7. Its name is the harness.

### 5. The loop

**Picture:** First the owner finds two faults: a cake with two layers, and a cake with nuts. Then the helper gets the order form. The cake with two layers goes back to the baker, and comes again with three. A round arrow joins the two.

1. At first the owner looks at each cake himself, and he finds two faults: too few layers, and nuts.
2. So he gives the order form to a helper, who looks for these faults.
3. This cake has two layers, but the form says three.
4. The helper sends it back, with a note: one layer is missing.
5. The baker adds the layer, and the helper looks again.
6. Bake, compare, send back, and bake again: this is a loop.

### 6. The same loop in the app

**Picture:** The output of the lab: attempt 1 with its message, attempt 2 with all checks. Under it the same round trip: model, check, message back.

1. This is the loop in the app, with a question about two payments.
2. The first answer names only one of them.
3. The check compares this answer with the contract, and it finds the fault.
4. The loop sends the message of the check back to the model.
5. The second answer names both payments, and all checks pass.
6. Without a good answer, the loop stops after three attempts.

### 7. Why the form comes first

**Picture:** A baker without a form. Then three real runs without the contract in the prompt, and three real runs with it.

1. What if the baker never sees the order form? Then the helper sends back cake after cake.
2. An answer must name its sources, and in our first version the model did not know their names.
3. So the model invented names, and only one of three runs gave an accepted answer.
4. Then we put the contract into the prompt, the text that the model reads.
5. Now all three runs passed at the first attempt.
6. The loop found the fault, but the repair was in the contract.

### 8. A fixed order: the graph

**Picture:** The shop with a baker, a decorator and a packer. At the right three boxes with arrows, and then the steps of the app in the same boxes.

1. Soon the shop has many orders, and one person cannot do all the work.
2. So a decorator writes the words on the cake, and a packer puts it into a box.
3. The decorator waits for the baker, and the packer waits for the decorator.
4. Draw each person as a box, and each wait as an arrow: this is a graph.
5. In the app, each box is one step, and each arrow is a result that the next step needs.
6. More boxes are also more places for a fault, so the graph comes after the loop.

### 9. The last look

**Picture:** The owner in front of the wedding cake at the door. At the right the app asks a person before a payment.

1. A birthday cake with a fault is a small loss.
2. But a wedding has only one day, so the owner looks at each wedding cake himself.
3. In the app, this is an approval gate: a person says yes before the next step.
4. The time of a person is expensive, so put a gate only where a fault costs a lot.

### 10. One layer at a time

**Picture:** Five layers, one on the other like a cake: contract, checks, loop, graph, gate. Each one comes in at its word.

1. So the app grows like a cake, one layer on the other.
2. First comes one question with its contract, and then the checks.
3. The loop needs the message of a check, so it comes third.
4. Then comes the graph, and the gate is the last one.
5. Add a new layer only when the layer under it works with real questions.
6. This order is advice from people who build agents. We found no study that tested it.

### 11. Happy birthday

**Picture:** The large wedding cake with the words Happy birthday. The form with three ticks. Then a good cake with the names in the other order, and a cross.

1. But the check of the app said yes to the wrong company. How can this happen?
2. The helper makes the same mistake with the cake for Emma.
3. Three layers, the right names, no nuts: each line of the form gets a tick.
4. But the cake says happy birthday, and the form has no line about these words.
5. The helper also stops a good cake, only because it says Paul and Lucy, and not Lucy and Paul.
6. So a checker makes two kinds of mistakes: a bad one passes, and a good one stops.

### 12. Ten photos

**Picture:** Ten photos of cakes in two rows, five good and five bad. The helper puts a tick or a cross on each one. Then two numbers.

1. So the owner must test the helper, and he uses old cakes for this test.
2. The shop has photos of its cakes, and he takes ten of them.
3. He already judged these cakes: five are good, and five are bad.
4. The helper sees each photo with its form, but not the answer of the owner.
5. Then the owner counts two numbers: good cakes that pass, and bad cakes that stop.

### 13. Forty answers

**Picture:** Forty small cards in two groups, twenty good and twenty bad. The rules sort them. A real good answer that stopped, and the real bad one that passed.

1. We tested the check of our app in the same way, with forty answers.
2. First we judged each answer by hand: twenty are good, and twenty are bad.
3. The check passed fourteen good answers, and it stopped six, only because of their format.
4. It stopped eight bad answers, but twelve bad ones passed.
5. Each of the twelve has the right fields and a wrong sentence, such as pay City Power.
6. This check reads the fields, but it does not read the sentence.

### 14. A second checker

**Picture:** Three pairs of bars: the rules, the judge, and both together. Good answers that pass, bad answers that stop.

1. So we added a judge: a model that reads the full answer and gives it a grade.
2. The judge alone stopped only ten of the twenty bad answers.
3. The first check and the judge together stopped fourteen, but six bad ones still passed.
4. And they let only thirteen good answers pass, so each new check has a price.
5. One thing is different from the cake shop. A finished cake stays the same.
6. But a model writes something new in each run, so test it more than one time.

### 15. Try it

**Picture:** A list with four things to do. At the right the wedding cake with the right words, and the form with its ticks.

1. Write down what done means before the first run.
2. Add one layer, and test it with real questions before you add the next one.
3. Take ten answers of your app, and mark each one good or bad, with a reason.
4. Give the same ten to your checker, and count both kinds of mistakes.
5. Trust the checker only after this test.
