# Pick and scope the project: storyboard

**Claim:** Three jobs and one write action are enough, if you finish them and measure them.

**The idea:** Zoe wants to show a project to a hiring manager. Her first plan is too big to finish. In her kitchen she made the same mistake with twelve dishes, and three dishes were better. So the helper gets three jobs, one write action, two pages before any code, a number for each goal, and only fake data.

| Real thing | In the story |
|---|---|
| The project | The dinner |
| One job of the app | One dish |
| The scope | The menu, and the dishes that she does not cook |
| The tests with their numbers | The taste of each dish |

## Where the comparison stops

1. A dinner ends after one evening. An app stays, so the canvas also has a field for the upkeep. Step 11 says it.
2. The chance of twelve steps in a row is a calculated example. It treats each step as independent.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A plan that is too big | Flat | 24 s |
| 2 | A few minutes, and real numbers | Flat | 26 s |
| 3 | Too thin | Flat | 22 s |
| 4 | Twelve dishes for one evening | 3D | 20 s |
| 5 | Three dishes, three jobs | Flat | 22 s |
| 6 | Old parts, new project | Flat | 16 s |
| 7 | Each step can fail | Flat | 19 s |
| 8 | Twelve steps, half the answers | Flat | 16 s |
| 9 | Two limits | Flat | 18 s |
| 10 | Two pages before code | Flat | 22 s |
| 11 | The canvas | Flat | 21 s |
| 12 | The scope | Both | 22 s |
| 13 | A number, not a wish | Flat | 20 s |
| 14 | Goals and guardrails | Flat | 19 s |
| 15 | Fake data only | Flat | 24 s |
| 16 | Small, and finished | Both | 19 s |

Total: about 5:29.

### 1. A plan that is too big

**Picture:** Zoe in front of a whiteboard. Five agents, a cluster and a voice, all connected. Then most lines break.

1. Zoe wants a job as an AI engineer.
2. So she plans one last project, and she will show it to a hiring manager.
3. Her first plan has five agents, a cluster of servers, and a voice.
4. On the whiteboard, this plan looks great.
5. But a plan of this size never works from start to end.
6. What can she build in its place?

### 2. A few minutes, and real numbers

**Picture:** The hiring manager and the page of a project. The page fills: correct answers, cost, time, what broke.

1. A hiring manager opens the project and gives it a few minutes.
2. In this time, the manager must see numbers.
3. How many test questions does the app answer correctly?
4. What does one answer cost, and how long does it take?
5. The manager must also see what the app does when something goes wrong.
6. This list is advice from people who hire, because no large lab publishes its own rules.

### 3. Too thin

**Picture:** One question, one model, one answer. Around it four empty places: tests, numbers, sources, a plan for errors.

1. One kind of project does not help her.
2. It sends a question to a model, and it shows the answer.
3. Nothing else is around the model, so people call it a thin wrapper.
4. It has no test, no numbers, and no plan for a wrong answer.
5. Zoe needs more than this, but much less than five agents.

### 4. Twelve dishes for one evening

**Picture:** The kitchen of Zoe. A long menu with twelve dishes and an empty table. Then a menu with three dishes, and three plates.

1. Zoe knows the problem of a plan that is too big from her own kitchen.
2. One evening she invited friends, and she planned twelve dishes.
3. When her friends came, no dish was ready.
4. The next time, she chose only three dishes.
5. She had time to taste each one, and all three were good.

### 5. Three dishes, three jobs

**Picture:** Three plates become three jobs of the Bill-pay helper: answer, look up, prepare a payment.

1. Her project is the dinner, and each job of the app is one dish.
2. Zoe chooses a helper for people who pay bills.
3. First, the helper answers questions from the documents, and it names the source.
4. Second, it looks up the bills of the user.
5. Third, it prepares one payment, and the user must say yes before it runs.

### 6. Old parts, new project

**Picture:** Four parts from earlier projects at the left. Arrows bring them into the new folder of the helper.

1. Zoe does not start from nothing.
2. The search over the documents, the tests, the bill tools, and the approval step exist already.
3. She built each of them earlier in this course.
4. The new code imports these parts, so she copies nothing.

### 7. Each step can fail

**Picture:** A chain of twelve steps. Each step is good in 95 of 100 cases.

1. Why are three jobs enough for this project?
2. Each answer of the app needs some steps, and each step can fail.
3. Assume that each step works in ninety five of one hundred cases.
4. Pause, and make a guess.
5. How often do twelve steps in a row all work?

### 8. Twelve steps, half the answers

**Picture:** Bars from the page: 95, 86, 77, 66 and 54 percent for 1, 3, 5, 8 and 12 steps.

1. With three steps, about eighty six of one hundred answers are good.
2. With twelve steps, only about fifty four are good.
3. This is a rough calculation, and not a measurement.
4. But it shows why a small system is easier to make reliable.

### 9. Two limits

**Picture:** Two limits on a card: three jobs, one write action. The other ideas move to a list of cuts, each with a reason.

1. So Zoe sets two limits.
2. The helper does three jobs at most.
3. And it has exactly one write action.
4. A write action changes data or moves money, and here it schedules a payment.
5. She cuts all other ideas, and she writes down why.

### 10. Two pages before code

**Picture:** Two pages, and a scale of time: a cut on paper costs a minute, a cut in code costs days. Then the first question.

1. Before Zoe writes any code, she writes two pages.
2. A cut on paper costs one minute, but a cut in a half-built project costs days.
3. The first page is the canvas, and it starts with one question.
4. Does this need AI at all?
5. If a simple rule or a database query does the job, she uses that.

### 11. The canvas

**Picture:** The canvas as a grid with nine fields. The last four become navy, one after the other.

1. The canvas has nine short fields.
2. It names the problem, the users, and the data.
3. Four fields need the most care, because AI work is different there.
4. They are the risks, the person who checks, the cost, and the upkeep.
5. Upkeep is the work after the launch, for example new tests when the model changes.

### 12. The scope

**Picture:** The second page with two lists: in the scope, out of the scope. At the side the menu of the evening.

1. The second page is the scope.
2. It says what the helper does, and it also says what it does not do.
3. In the kitchen, this is the menu, and a list of dishes that Zoe does not cook.
4. Later, the manager can ask why a part is missing.
5. Then Zoe has an answer, because she wrote the reason down.

### 13. A number, not a wish

**Picture:** The goal fast answers and a clock at nine seconds. Then the goal with a number and a line at four seconds.

1. Zoe writes a goal into her scope, and the goal is fast answers.
2. Then a demo takes nine seconds.
3. Did it fail?
4. Nobody can say, because the goal has no number.
5. So she writes a new goal: under four seconds.
6. Now a test can say yes or no.

### 14. Goals and guardrails

**Picture:** Three levels with their numbers, then the guardrails. At the right the output of the script.

1. She sets a number for the users, for the product, and for the system.
2. Other numbers must never get worse, and they are called guardrails.
3. For example, a payment without a yes from the user happens zero times.
4. A small script reads the scope, and it finds each goal without a number.

### 15. Fake data only

**Picture:** The real database behind a closed door. At the other side the invented bills, the made-up documents, the test card.

1. Which data can the helper use?
2. Zoe works at a payment company, and the real data is only one query away.
3. She does not touch it.
4. Her bills, her users, and her documents are all invented.
5. Even the card is a test card, and only its last four digits appear.
6. If a full card number is in the scope, the script finds it.

### 16. Small, and finished

**Picture:** Zoe at her table with three plates. The plan as a list, then the task.

1. Now Zoe has a plan that she can finish.
2. It has three jobs and one write action.
3. It has clear limits, a number for each goal, and only fake data.
4. Now open the page, and choose your own project.
5. Write its scope, and let the script check it.
