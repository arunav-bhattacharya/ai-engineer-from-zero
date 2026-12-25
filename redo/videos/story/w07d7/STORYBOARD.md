# Build: eval suite for your bot: storyboard

**Claim:** One command runs every check through one adapter, and a gate stops each change that fails, so nobody has to remember anything.

**The idea:** The checks are a charger, the bot is the wall of a hotel, and the adapter is the travel plug between them. The gate works like a car inspection: one bad brake stops the car, even when all the rest is good.

| Real thing | In the story |
|---|---|
| Checks and runner | The charger |
| Adapter | The travel plug |
| Bot | The wall |
| Gate | The car inspector |
| Special cases | The brakes |

## Where the comparison stops

1. A travel plug only changes the form of the contacts. The adapter also gives back the answer in a fixed form.
2. An inspection is one clear yes or no. The suite gives a rate with a margin, so a small move can be chance.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One of five scripts | Flat | 25 s |
| 2 | One command, one scorecard | Flat | 19 s |
| 3 | Check the test set first | Flat | 19 s |
| 4 | Only one file knows the bot | Flat | 28 s |
| 5 | A charger in another country | 3D | 16 s |
| 6 | The adapter is a travel plug | 3D and flat | 22 s |
| 7 | Two of three | Flat | 18 s |
| 8 | Every trial must pass | Flat | 27 s |
| 9 | Bad brakes stop the car | 3D | 21 s |
| 10 | Small moves can be chance | Flat | 17 s |
| 11 | Read from the top | Flat | 28 s |
| 12 | The bot or the case? | Flat | 23 s |
| 13 | A job in the cloud | Flat | 24 s |
| 14 | Never lower the gate | Flat | 18 s |
| 15 | A grid of twenty-four setups | Flat | 25 s |
| 16 | A rule before the scores | Flat | 24 s |
| 17 | One command and a gate | Flat | 31 s |

Total: about 6:24.

### 1. One of five scripts

**Picture:** Daniel and five scripts. He runs one, the other four stay grey. The release waits behind a question.

1. Daniel changed the prompt of the bot that answers questions about bills.
2. The release is tomorrow.
3. Five scripts can tell him if the change is safe.
4. But it is late, so he runs only one of them.
5. Nobody sees what the other four can find.
6. How does he build one test that always runs, and that stops a bad change?
7. Keep that question in mind.

### 2. One command, one scorecard

**Picture:** The terminal with one command. The test set goes through the bot and becomes a scorecard. Twenty-one cases: eighteen to answer, three to refuse.

1. Daniel puts all the checks behind one command.
2. It sends every test question through the bot, prints a scorecard, and saves the results.
3. The test set has twenty-one cases.
4. The bot must answer eighteen of them, and it must refuse three.
5. The bot itself does not change.

### 3. Check the test set first

**Picture:** A case with a wrong fact. The small script finds it, before any call to the bot.

1. Before the first run, he checks the test set.
2. A case with a wrong fact makes every later result wrong, and nobody sees why.
3. A small script finds such cases, before any call to the bot.
4. A script that a person must remember is a script that a person skips.

### 4. Only one file knows the bot

**Picture:** Four tools with lines to the bot. The bot changes, and the lines break. Then the adapter stands between them and gives one fixed form.

1. The bot will change.
2. Later in the course, it becomes an agent that uses tools.
3. If every check knows how the bot returns its answer, then every check breaks on that day.
4. So only one small file knows the bot.
5. This file is the adapter.
6. It calls the bot, and it returns the result in one fixed form.
7. That form holds the question, the answer, the text that the search found, and the sources.

### 5. A charger in another country

**Picture:** Daniel in a hotel room with his suitcase. At the right, large: the charger, the wall that does not fit, and the travel plug between them.

1. Daniel knows this problem from his travels.
2. In a hotel in another country, his charger does not fit the wall.
3. He does not buy a new charger.
4. He puts a small travel plug between the charger and the wall.

### 6. The adapter is a travel plug

**Picture:** The charger, the plug and the wall in one row. Below each one its part in the software. Then another wall comes, and only the plug changes.

1. Think of a travel plug.
2. Your charger stays the same in every country, and only the small plug changes.
3. The checks are the charger, and the bot is the wall.
4. When Daniel builds a new bot, he changes the adapter and nothing else.
5. One file knows the bot.
6. The checks know only the fixed form.

### 7. Two of three

**Picture:** One question goes three times through the bot. Two passes and one fail.

1. A model can give a different answer each time.
2. So the runner can ask each question three times.
3. Each run is a trial.
4. One case passes two of its three trials.
5. Pause, and make a guess.
6. Does that case pass?

### 8. Every trial must pass

**Picture:** The case is a fail. Then the gate with its two rules: eighty percent, and the special cases.

1. It fails.
2. A customer gets one answer, and not a vote of three.
3. So a case passes only when every trial passes.
4. Then comes the gate, the rule that stops a bad change.
5. It stops the change when fewer than eighty percent of the cases pass.
6. It also stops it when one special case fails.
7. These cases hold personal data, such as a card number, or a trick question.

### 9. Bad brakes stop the car

**Picture:** A car in the workshop with an inspector. The list at the right fills: lights, tires, brakes. The brakes fail, and the car stays.

1. A car inspection works in the same way.
2. The inspector tests the lights, the tires and the brakes.
3. One small fault does not always stop the car.
4. But with bad brakes, the car stays off the road, even when all the rest is good.
5. The brakes are the special cases, and the inspector is the gate.

### 10. Small moves can be chance

**Picture:** A scale from fifty to one hundred percent, with a wide band around eighty percent.

1. Be careful with small moves.
2. With only twenty-one cases, the pass rate can be wrong by about seventeen points.
3. A move of one or two cases can be chance, so run it again.
4. Count a case as passed only when every trial passes.

### 11. Read from the top

**Picture:** The real scorecard, line by line, with a mark at the part that the voice names.

1. The gate says no.
2. Now Daniel must find out why, so he reads the scorecard from the top.
3. The first lines name each case that failed, with the reason.
4. Next come the rates for each check and for each group of cases.
5. They show which kind of failure grows.
6. Then come the cases that changed.
7. The total pass rate comes near the end.
8. It says that something moved, but not what.

### 12. The bot or the case?

**Picture:** One failed case, two ways: repair the case with the docs open, or repair the bot. Two commits.

1. For each failed case, he asks one question.
2. Is the bot wrong, or is the case wrong?
3. In a first run, some faults are in the test set itself.
4. He repairs those first, with the docs open, and he saves that change alone.
5. Then he repairs the bot.
6. Read the lines that name cases before you read the one large number.

### 13. A job in the cloud

**Picture:** A change goes through the four steps of the cloud job. At the right the longer run of the night.

1. Now nobody has to remember the command.
2. A job in the cloud runs the same steps for every change that waits for review.
3. This is called continuous integration.
4. The job for a change uses only the free parts.
5. Every night, a longer run adds three trials and a paid judge.
6. That is eighteen calls to the judge, usually under five cents a night.

### 14. Never lower the gate

**Picture:** The red build and the line with the gate. The easy edit is crossed out. The two right repairs stay.

1. Late in the day, the build is red.
2. One small edit can make it green: lower the gate from eighty to seventy percent.
3. Daniel does not do it.
4. Never lower the gate to get a green build.
5. Repair the bot, or repair a wrong case.

### 15. A grid of twenty-four setups

**Picture:** Four settings with their values. Their mixes fill a grid of twenty-four squares.

1. The suite tells Daniel if one setup is good.
2. But which setup is the best?
3. He tries every mix of four settings.
4. How large is a piece of text?
5. How many pieces does the model read?
6. Does the search also use keywords?
7. And does a second model sort the results again?
8. That makes twenty-four setups.
9. This is a grid.

### 16. A rule before the scores

**Picture:** The grid gets scores. The four best write answers. The rows within one case of the best stay, and the cheapest one wins.

1. All twenty-four get a score for the search, because that is cheap.
2. Only the four best also write answers.
3. Several setups are almost equal, and one case of difference is chance.
4. So the script takes every setup within one case of the best.
5. From those, it picks the cheapest and fastest.
6. Write the rule for the winner before you see the scores.

### 17. One command and a gate

**Picture:** The whole path: change, adapter, checks, scorecard, gate. The four rules. Then the task for the lab.

1. Daniel no longer has to remember five scripts.
2. One command runs every check, a cloud job runs it for each change, and a gate stops a bad one.
3. Keep one adapter between the bot and the checks.
4. Pass a case only when every trial passes.
5. Read the failed cases before the total.
6. And never lower the gate to get a green build.
7. Now go to the lab on the page.
8. Run the suite two times with no change, and see which cases move.
