# Graph repair: fix one step, keep the rest: storyboard

**Claim:** When one step is wrong, run only that step and the steps that use it, then check again.

**The idea:** A bill app gives an old rule to a customer. Alice, the developer, finds one bad step of six in the trace. The comparison comes one time: the plans of a house, where only one sheet, the set and the check are new. After it, only the work of Alice: the graph, the stale steps, the key of a result, the same rule in a Gradle build, a real run, what LangGraph runs again, a pass with hashes, a merge step, the test and the pull request.

| Real thing | In the story |
|---|---|
| The result of a step | One sheet of the plans |
| The memo from three branches | The full set of plans |
| The check of the memo | The clerk at the city office |
| The cache with good results | The drawer with the finished sheets |

## Where the comparison stops

1. A person sees that a sheet is new. Code cannot see it, so it needs a key for each result: step 6.
2. The full new run of LangGraph has no partner in the plans, so step 9 shows it on the graph.
3. The question and the fee are example data. The runs of the lab, of LangGraph and of Gradle are real.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One old fact in the answer |  | 35 s |
| 2 | Six steps for one answer |  | 29 s |
| 3 | The steps are a graph |  | 21 s |
| 4 | One thin pipe |  | 31 s |
| 5 | Follow the arrows |  | 28 s |
| 6 | A key for each result |  | 29 s |
| 7 | Your build does this each day |  | 20 s |
| 8 | Three calls, not six |  | 34 s |
| 9 | What your framework runs again |  | 28 s |
| 10 | The place of the fault |  | 19 s |
| 11 | A pass for one exact memo |  | 31 s |
| 12 | Two changes, one memo |  | 27 s |
| 13 | The test and the pull request |  | 20 s |
| 14 | When is it worth the work? |  | 24 s |
| 15 | Dos and don’ts |  | 31 s |
| 16 | The whole path, and your turn |  | 33 s |

Total: about 7:19.

### 1. One old fact in the answer

**Picture:** A customer gets a wrong answer about a late fee. Six blocks stand in a graph. One block is red, and the red goes on to the memo and the check. Then only three of the six blocks light up again.

1. A customer asks your bill app: do I pay a late fee when I pay one day late?
2. The app says: yes, five dollars. But this rule is old, and today three days are free.
3. The app made this answer in six steps, and only one step used the old page.
4. You repair this step, and then your code runs all six again. You pay for each one.
5. Graph repair is the better way: run again only what the fault can reach.
6. In this video, you find these steps, keep the good ones, and learn when an old check counts.

### 2. Six steps for one answer

**Picture:** The issue on GitHub, and the trace of the run: six model calls. One of them has an old source.

1. Alice is the developer of this app, and the wrong answer is now an issue on GitHub.
2. She opens the trace, the record of this run. It has six steps, each with one call to a model.
3. The first step makes a plan. Then two steps look for sources, and one reads the table of fees.
4. The next step writes a memo, a short answer with its sources. The last step checks it.
5. The fault is in step two: its source is six years old.

### 3. The steps are a graph

**Picture:** The six steps as blocks with arrows between them.

1. Alice draws the steps as blocks. An arrow means: this step reads that result.
2. The three steps in the middle read only the plan, so they run at the same time.
3. The memo reads all three, and the check reads the memo.
4. Blocks with arrows are a graph. Each of the three steps in the middle is a branch.

### 4. One thin pipe

**Picture:** An architect with the plans of a house. One sheet is wrong: the water. Only this sheet and the full set are new.

1. Think of the plans for a house. An architect draws the floor of each room.
2. From this sheet, three people draw the water, the wires and the heating.
3. The architect puts all sheets into one set, and the city office checks the set.
4. The clerk finds one fault: a water pipe is too thin.
5. So the water sheet is new, and the set is new, and the clerk reads it again.
6. The floor, the wires and the heating stay in the drawer. Nobody draws them again.

### 5. Follow the arrows

**Picture:** The same graph. The red spreads from the source to the memo and the check. Three blocks stay as they are.

1. In the app, a sheet is the result of a step, and the drawer is a store for good results.
2. Now start at the fault, and follow the arrows.
3. The memo reads the old source, and it can be wrong. The check read this memo, so it is old.
4. The name for such a result is stale: something that it reads has changed.
5. The plan, the other source and the fees never read the old page. They can stay.

### 6. A key for each result

**Picture:** Four small blocks fall into one box, and a short code comes out. One letter changes, and the code changes.

1. How does the code know which results are still good? It gives each result a key.
2. Into the key go the instruction, the name of the model, and all results that the step reads.
3. From this text, code makes a hash: a short code that changes when one letter changes.
4. The app keeps each result under its key. Such a store is a cache.
5. Before a step runs, code makes the key again. The key is there? Then no model call is necessary.

### 7. Your build does this each day

**Picture:** The terminal with a real Gradle build. One file changed: two tasks stay, three tasks run.

1. You know this from your build. Alice changes one file, and starts Gradle.
2. Two tasks did not run. Gradle says: up to date, because their files are the same.
3. The task for the changed file runs, then the app, and then the check.
4. It is the same rule: same input, same result, no work.

### 8. Three calls, not six

**Picture:** The new instruction in the editor, and the real run in the terminal: three calls, and a full run with six.

1. Now Alice does this for the answer. Step two gets a new instruction: use a source from this year.
2. A new instruction gives a new key, so this step runs.
3. Its result is new, so the memo and the check get new keys too, and they run.
4. The other three keys are the same, and their results come from the cache.
5. This is a real run on our computer. The repair needs three calls, and a full run needs six.
6. It saves about forty percent of the tokens, the small pieces of text that you pay for.

### 9. What your framework runs again

**Picture:** The graph two times: five blocks light up, then three. At the side, the one line that makes the difference.

1. Many teams use a library for such a graph, for example LangGraph.
2. It saves the state after each step, so you can go back to the point after the plan.
3. Alice does this, and counts. Five steps run again, also the two good branches.
4. The cache of LangGraph does not help yet. Its key holds the full state, and the repair changes it.
5. So Alice writes a key with only the fields that a step reads. Now three steps run.

### 10. The place of the fault

**Picture:** Three small graphs: a fault at the end, in a branch, and at the start.

1. How much do you save? This depends on the place of the fault.
2. If only the check is wrong, one step runs again.
3. If one branch is wrong, three of six steps run.
4. And if the plan is wrong, all six run, because each step reads the plan. Then you save nothing.

### 11. A pass for one exact memo

**Picture:** The memo gets one more line after the check. A simple yes lets it through. A pass with a hash stops it.

1. The memo is good now, and the check says: passed. Then somebody adds one more line to the memo.
2. If the code keeps only a yes, the app still sends the memo, with a line that nobody checked.
3. On GitHub, you know the better way: a new commit can make an old approval invalid.
4. So the pass keeps the hash of the memo, the hash of each source, and the version of the check.
5. Before the app sends the memo, code compares these hashes. So a late change stops here.

### 12. Two changes, one memo

**Picture:** Two steps write the memo back, and one change is lost. Then two drafts go into one merge step, and both stay.

1. One more fault comes from steps that run at the same time.
2. Say that Alice adds two steps after the memo. One makes the start shorter, and one adds a risk.
3. Each one writes the full memo back. The last one wins, and the first change is lost.
4. So each step sends only its own part, and one merge step writes the memo.
5. If both change the same part, the merge step reports a conflict, as Git does.

### 13. The test and the pull request

**Picture:** A test in the editor, its result in the terminal, and the pull request.

1. Alice writes one test for the repair. It breaks one branch, and counts the calls.
2. The test wants three new calls, and three old keys.
3. A second test changes the memo after the check, and wants an error.
4. The tests pass. A teammate reads the pull request, says yes, and the issue is closed.

### 14. When is it worth the work?

**Picture:** A list that fills row by row: the graph at the left, the way at the right.

1. A graph with many branches and slow steps? Then a cache with keys saves a lot.
2. Three short steps that you repair two times in a year? Run all of them again.
3. A step that sends money or an email? Before you run it again, check that it is not done yet.
4. A chat with one model call has no graph, so it needs none of this.

### 15. Dos and don’ts

**Picture:** Two columns that fill row by row, four rules in each, each with its reason.

1. Do show each thing that a step reads as an arrow.
2. Do put the model and the instruction into the key.
3. Do count what your framework runs again.
4. Do compare the hashes in the last moment, before you send.
5. Do not keep only a yes as the result of a check.
6. Do not let two steps write the full memo.
7. Do not trust the cache for facts that change each day.
8. And do not build this for a graph that you never repair.

### 16. The whole path, and your turn

**Picture:** The path as blocks: the fault, the arrows, the keys, the new pass. Then a sheet with three tasks.

1. Look at the whole path one more time.
2. A check finds a fault in one step.
3. The arrows show each result that is stale, and the keys keep the good ones.
4. The new memo gets a new check, and the pass counts only for this memo.
5. Now draw the steps of one of your own agents, with an arrow for each result that a step reads.
6. Mark one step as wrong, and follow the arrows.
7. Count the steps that you can keep. These are the calls that you do not pay for again.
