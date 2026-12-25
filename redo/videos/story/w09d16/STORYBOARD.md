# Fix one branch, keep the rest: storyboard

**Claim:** When one step is wrong, run only that step and the steps that use it, then check again.

**The idea:** A helper in the bill app of Sam answers a question in six steps, and one step used an old source. In the plans for Sam's second bathroom, the city finds one thin water pipe. Only the water sheet, the full set and the check are done again, because each sheet has a version in its corner. In the app, code makes this version: a hash of all that a step reads.

| Real thing | In the story |
|---|---|
| One step of the graph | One sheet of the plans |
| The key of a step | The version in the corner |
| The memo from the three branches | The full set of plans |
| The check of the memo | The clerk at the city office |
| The pass with its hashes | The stamp with the version that the clerk read |
| The merge step | The architect, who makes the set |
| The cache with good results | The drawer with the finished sheets |

## Where the comparison stops

1. A person can forget to write a new version, but a hash comes from the text itself. Step 15 says it.
2. The fork of LangGraph, which runs five steps again, has no place in the plans. Step 10 shows it on the flat graph.
3. The question is example data of the course. The runs are real runs of the lab and of qwen3.5:4b.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One day late | Software | 20 s |
| 2 | Six steps | Software | 25 s |
| 3 | One old source | Software | 22 s |
| 4 | A second bathroom | Plans | 27 s |
| 5 | One thin pipe | Plans | 23 s |
| 6 | The version in the corner | Plans | 21 s |
| 7 | Follow the arrows | Both | 28 s |
| 8 | The key of a step | Software | 32 s |
| 9 | Three calls, not six | Software | 32 s |
| 10 | Five steps, not three | Software | 31 s |
| 11 | How much do you save? | Software | 24 s |
| 12 | An old stamp | City office | 24 s |
| 13 | A pass for one exact memo | Software | 29 s |
| 14 | Two changes, one text | Both | 28 s |
| 15 | The limit | Both | 23 s |
| 16 | Try it | Software | 22 s |

Total: about 6:51.

### 1. One day late

**Picture:** Sam with his phone and the chat of the bill app. At the right an empty memo.

1. Sam asks his bill app: do I pay a late fee when I pay one day late?
2. A helper in the app must first look up some facts.
3. It works in six steps, and each step is one call to a model.
4. The result is a memo: a short text with the answer and its sources.

### 2. Six steps

**Picture:** The graph grows from left to right: plan, three branches, memo, check. Each arrow comes at its word.

1. The first step makes a plan: which facts do we need?
2. Then three steps run at the same time, because they do not need each other.
3. One looks for a source that says yes, and one for a source that says no.
4. The third one reads the table of fees.
5. The next step reads all three results and writes the memo.
6. The last step checks the memo.

### 3. One old source

**Picture:** The check marks the step with the yes source. The memo gets a mark too. Then all six steps light up for a full new run.

1. The check finds a fault: the source that says yes is too old.
2. So the memo is wrong too, because it used this source.
3. The simple repair is to run all six steps again.
4. But then you pay again for each step, also for the good ones.
5. Which steps must run again, and which results can stay?

### 4. A second bathroom

**Picture:** The office of an architect. At the right the floor plan, then three sheets: water, wires, heating.

1. Sam knows the answer from the plans for his second bathroom.
2. An architect draws the floor plan of the house.
3. From this plan, three people draw the water pipes, the wires and the heating.
4. They work at the same time, because each one knows only one trade.
5. Then the architect puts the four sheets together into one set.
6. The city must allow the work, so a clerk at the city office reads the set.

### 5. One thin pipe

**Picture:** The six places of the plans in the same layout as the graph. The clerk marks the thin pipe. Water sheet, set and check turn red, the others go to the drawer.

1. The clerk finds one fault: a water pipe is too thin.
2. So the plumber draws a new water sheet.
3. The set has this sheet in it, so the architect makes a new set.
4. And the clerk must read the new set.
5. The floor plan, the wires and the heating stay in the drawer.
6. Sam does not pay for them again.

### 6. The version in the corner

**Picture:** Three sheets, large, with the version in the corner. Water goes from version 1 to version 2. The set has a list of its sheets with their versions.

1. How does the architect know which sheets are new?
2. Each sheet has a version in its corner.
3. The new water sheet has version two, and the wire sheet still has version one.
4. The set has a list with the version of each sheet.
5. So one new sheet gives the set a new version too.

### 7. Follow the arrows

**Picture:** Above the plans, small, below the graph of the app in the same layout. A red mark walks along the arrows from the yes source to the memo and to the check.

1. In the app, each step is one sheet.
2. The memo is the set, and the check is the clerk.
3. Steps with arrows between them are a graph, and each arrow means: this step reads that result.
4. Start at the wrong step and follow the arrows.
5. Each step on the way can carry the fault, so its result is stale: too old to use.
6. The arrows reach the memo and the check, but not the other three.

### 8. The key of a step

**Picture:** Four things go into one box: name, instruction, model, results that it reads. Out comes a short code. It opens a place in the store.

1. The version of a step is a key, and code makes it.
2. It takes the name of the step, its instruction, the model and the results that the step reads.
3. From this text, it makes a hash: a short code that changes when one letter changes.
4. The app keeps each result in a store under its key, and this store is a cache.
5. Before a step runs, code makes the key and looks into the cache.
6. If the key is there, the old result is good, and the model has no work.

### 9. Three calls, not six

**Picture:** A table of the real run: six steps, the key of the first run, the key after the repair. Three keys change. At the right the bars of the tokens.

1. This is a real run with a small model on our computer.
2. The wrong step gets a new instruction: use a source from this year only.
3. A new instruction gives a new key, so this step runs.
4. Its result is new, so the memo gets a new key, and then the check.
5. The other three keys are the same, so these steps do not run.
6. The repair needs three calls and about six hundred tokens.
7. A full new run needs six calls and more than one thousand tokens.

### 10. Five steps, not three

**Picture:** The graph with a saved point after the plan. Five steps light up. Then the key from the full state, and then the key from the fields that a step reads: three steps light up.

1. Many teams use a library for such a graph, for example LangGraph.
2. It saves the state after each step, and you can go back to a saved point with your repair.
3. We went back to the point after the plan, and five steps ran again.
4. Each step after that point runs again, also the two good branches.
5. Its cache did not help, because it makes the key from the full state.
6. Then we made the key only from the fields that a step reads, and three steps ran.

### 11. How much do you save?

**Picture:** Bars of a small study: a change in a side branch, and a change in the middle. Then the graph with a wrong plan: all six steps are stale.

1. How much you save depends on the place of the fault.
2. A small study compared a repair with a full new text.
3. After a change in a side branch, the repair needed about thirty times fewer tokens.
4. After a change in the middle, it needed only about a quarter fewer.
5. And if the plan itself is wrong, all six steps are stale, and you save nothing.

### 12. An old stamp

**Picture:** The city office. The clerk puts a stamp on set version 2. The door gets wider: set version 3. The builder compares the two numbers and does not start.

1. Now the clerk finds no fault and puts a stamp on the set.
2. The stamp names the version that the clerk read: version two.
3. Then Sam wants a wider door, so the architect makes version three.
4. Does the old stamp count for version three?
5. No, because nobody at the city read this version.
6. The builder compares the two numbers and does not start.

### 13. A pass for one exact memo

**Picture:** The memo with a pass. One line is added. Left the simple pass: sent. Right the pass with hashes: STALE, the real output.

1. In the app, the check passes the memo, and then a step adds one more line.
2. A simple note still says passed, so the app sends a memo that nobody checked.
3. So each pass keeps a hash of the memo, a hash of each source and the version of the check.
4. Before the app sends the memo, code makes the hashes again and compares them.
5. In our run, the simple pass let the change through, and the pass with hashes stopped it.

### 14. Two changes, one text

**Picture:** Two people with a copy of the same set. The second copy replaces the first, and one change is lost. Then two drafts go to the architect, and both changes are in the set.

1. One more fault can happen when two people change the same set.
2. Each one takes a copy, changes it and puts the full copy back.
3. The second copy replaces the first one, so the first change is lost.
4. So each one sends only a draft, and the architect puts both changes into the set.
5. In the app, one merge step does this work.
6. In our run, full copies lost one of two changes, and the merge lost none.

### 15. The limit

**Picture:** At the left a sheet with an empty corner. At the right a hash. Below a step that reads a file with no arrow.

1. One thing is different in the app.
2. A person can forget the new version in the corner, but a hash comes from the text itself.
3. A fault can still hide: a step reads a file, and the graph has no arrow for it.
4. Then no key changes, and the old result stays.
5. So show each thing that a step reads as an arrow.

### 16. Try it

**Picture:** Four rows with a small picture.

1. Draw the steps of one of your agents, with an arrow for each result that a step reads.
2. Mark one step as wrong, follow the arrows, and count the steps that you can keep.
3. Give each step a key from all that it reads.
4. And keep the hashes with each pass, so that an old pass never counts for a new text.
