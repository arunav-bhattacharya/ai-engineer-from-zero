# CI/CD: eval gates and deploy: storyboard

**Claim:** A pipeline asks the real bot on every change of an AI file, compares it with main, and lets users in only after a test of the new version.

**The idea:** The pipeline is a restaurant kitchen: the cook tastes the new soup and the old soup, sends the new soup to one table first, and keeps the old recipe card on the wall.

| Real thing | In the story |
|---|---|
| Smoke eval | The spoon of soup |
| Main branch | The old soup |
| Small share of users | One table |
| Old version | The recipe card on the wall |

## Where the comparison stops

1. The taste of a cook is steady, but a model changes its answers from run to run. So the gate allows one lost case.
2. A cook tastes with one tongue. The eval has ten written cases, and it sees only those.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One number changes | Flat | 27 s |
| 2 | The tests ask a fake model | Flat | 20 s |
| 3 | Three loops | Flat | 28 s |
| 4 | Cheap checks first | Flat | 27 s |
| 5 | A trap in the filter | Flat | 20 s |
| 6 | Seven of ten | Flat | 17 s |
| 7 | One lost case is allowed | Flat | 21 s |
| 8 | Some cases must always pass | Flat | 23 s |
| 9 | The cook tastes first | 3D | 26 s |
| 10 | Free by day, paid at night | Flat | 19 s |
| 11 | Keys stay out of the code | Flat | 27 s |
| 12 | Test it with no users | Flat | 25 s |
| 13 | The way back | Flat | 17 s |
| 14 | Pin each layer | Flat | 14 s |
| 15 | A new model in four steps | Flat | 23 s |
| 16 | One table first | 3D | 22 s |
| 17 | The whole pipeline | Flat | 31 s |

Total: about 6:27.

### 1. One number changes

**Picture:** Sam changes one number in the search file. The unit tests are green. In the chat of the bot, two real questions get a refusal.

1. Sam raises one number in the bill-pay bot, because some answers are off topic.
2. Every unit test passes.
3. The change looks safe.
4. But now the bot refuses two real questions about AutoPay.
5. Customers ask these questions, and the help pages answer them.
6. No unit test tells Sam.
7. So how can a pipeline find a worse bot, when all the tests are green?
8. Keep that question in mind.

### 2. The tests ask a fake model

**Picture:** Left: the unit tests ask a fake model. Right: the eval sends questions through the real bot and scores the answers.

1. Why did the unit tests miss it?
2. They use a fake model.
3. So they never read a real answer from the bot.
4. Only an eval reads real answers.
5. An eval sends test questions through the bot, and it scores the results.
6. That is slow, and sometimes it costs money.

### 3. Three loops

**Picture:** Three rows: each pull request, each merge, each night. Each row fills with its checks, from cheap to paid.

1. The pipeline has three loops.
2. Each pull request gets fast checks with no model.
3. If an AI file changed, it also gets a smoke eval, which is a small set of questions.
4. Each merge runs the same checks, and then it builds and deploys the bot.
5. And each night, the full set runs, three times for each question.
6. A paid model grades those answers.
7. Run cheap checks often, and run paid checks rarely.

### 4. Cheap checks first

**Picture:** The first job with no model. Then the filter reads the changed files, and the eval starts.

1. The first job runs on every pull request, and it calls no model.
2. It finds broken code and faults of the chat page.
3. In the lab, this is seventeen tests, and they need no key.
4. The eval needs minutes, so it waits for a reason.
5. A filter reads which files changed.
6. Prompts, model names and search settings can change the answers.
7. Sam changed a search setting, so the eval starts.

### 5. A trap in the filter

**Picture:** Two filters. One skips the whole workflow, and the merge stays blocked. One skips a job, and the merge is open.

1. One trap waits in this filter.
2. GitHub can require a check before a merge.
3. If the filter skips the whole workflow, that check never reports, and the merge stays blocked.
4. If the filter skips only one job, the check counts as a success.
5. So filter the job, and never the whole workflow.

### 6. Seven of ten

**Picture:** Ten squares for the version of Sam, seven green. Then ten squares for main, nine green.

1. Now the smoke eval runs ten questions through Sam's version.
2. The page gives example numbers for this.
3. Seven questions pass.
4. Is that bad?
5. You need the result of the main branch, on the same ten questions.
6. Main had nine.

### 7. One lost case is allowed

**Picture:** The guess, then the gate: one lost case passes, two lost cases do not. The output names the two questions.

1. Pause, and make a guess.
2. How many lost cases does the gate allow before it blocks the merge?
3. It allows one.
4. A model changes its answers a little from run to run, so one lost case can be chance.
5. Sam lost two, so the gate blocks the merge, and it names the two questions.

### 8. Some cases must always pass

**Picture:** The strict cases: a card number and an attack. Then Sam puts the old number back.

1. Some cases get no such margin.
2. A test with a card number, or a test with an attack, must always pass.
3. If it passed on main and fails now, the gate blocks the change at once.
4. Sam reads the two names, and puts the old number back.
5. Compare with main on the same questions, and write down how much noise you accept.

### 9. The cook tastes first

**Picture:** A restaurant kitchen. The recipe looks right on paper. The cook tastes the new soup and the old soup. The new one stays in the kitchen.

1. A restaurant kitchen has the same problem.
2. The cook changes the recipe of the soup.
3. On paper, the new recipe looks right, and so did the unit tests.
4. But the cook tastes a spoon of the new soup, and then a spoon of the old soup.
5. The spoon is the smoke eval, and the old soup is the main branch.
6. If the new soup is worse, it stays in the kitchen.

### 10. Free by day, paid at night

**Picture:** Two columns: the free small model for each change, and the paid judge at night with a limit.

1. On a pull request, the eval uses a small local model on the test machine.
2. That run is free.
3. The paid judge works only at night, and its key has a monthly limit.
4. For a Claude key, make a workspace of your own, because the default one cannot have a limit.

### 11. Keys stay out of the code

**Picture:** The secret store, a stranger with no secrets, and the signed note that Google Cloud trades for short access.

1. Keys live in the secret store of GitHub, and never in the code.
2. If a stranger sends a pull request from a copy of your project, that run gets no secrets.
3. For the cloud, it is better to store no key at all.
4. GitHub can give each run a signed note with the name of the project.
5. Google Cloud trades this note for access that ends soon.
6. A key that you never store cannot leak.

### 12. Test it with no users

**Picture:** Users go to the old version. The script asks the new version. Then the users move.

1. The change is merged, and it must reach the users.
2. The pipeline starts the new version next to the old one.
3. The new version has an address of its own, but no user goes there.
4. A small script asks it a few real questions.
5. If the answers are right, all users move to the new version.
6. Then the script asks the same questions again, at the real address.

### 13. The way back

**Picture:** The last check fails, and the users go back to the old version. Without an old version, there is no way back.

1. If that last check fails, the users go back to the old version at once.
2. This works only if an old version exists.
3. So create the service one time by hand, before the first automatic deploy.
4. Prove the new version before the users see it.

### 14. Pin each layer

**Picture:** Three layers with a pin: packages, image, model.

1. The pipeline tested one exact version.
2. Ship that version, and no other.
3. So Sam pins each layer: the packages, the image and the model.
4. A pin is a fixed version that does not move.

### 15. A new model in four steps

**Picture:** Four steps from the left to the right: all the tests, hidden answers, ten percent of the users, everybody.

1. One day, Sam wants a new model.
2. First, that model goes through all the tests.
3. Next, it answers a copy of real questions, and users never see those answers.
4. Then it gets a small share of the users, for example ten percent.
5. Sam watches the votes, the errors and the cost.
6. If they stay good, the model gets everybody.

### 16. One table first

**Picture:** The restaurant again. One table gets the new soup, and the cook watches. The old recipe card is on the wall.

1. The kitchen does this too.
2. The new soup goes to one table first, and the cook watches the guests.
3. The old recipe card stays on the wall.
4. If the guests do not like the soup, the old one comes back at once.
5. That table is the small share of the users, and the card is the old version.

### 17. The whole pipeline

**Picture:** The path of a change from left to right, with the four rules. Then the task for the lab.

1. How can a pipeline find a worse bot, when all the tests are green?
2. It asks the real bot, and it compares the result with main.
3. Run cheap checks on every change.
4. Allow one lost case, but never a lost safety case.
5. Test a new version with no users, and keep the old one ready.
6. And pin what you tested.
7. Now go to the lab on the page.
8. Mark two passing cases as failed, and watch the gate block the change.
