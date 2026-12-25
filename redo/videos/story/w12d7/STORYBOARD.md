# Checkpoint: storyboard

**Claim:** Stop, run everything again from clean data, and report the gaps with a plan: an honest gap beats a claim with no evidence.

**The idea:** An interviewer asks Zoe how good her helper is and what broke, and she has only old scores. She does what she does at the end of each month with the cash of her sports club: she stops new entries, counts everything, and writes down what does not match. One script does the count for the helper, and the report gives her the numbers and the failures.

| Real thing | In the story |
|---|---|
| No new feature | No new entries |
| The full run of all tests | The count of the cash |
| The list of targets | The book |
| The failure log | The list of differences |

## Where the comparison stops

1. A close wants no difference at all. A checkpoint is sure to show gaps, and it wants an honest list. Step 4 says it.
2. The scores come from one offline run with recorded replies, so its times are recorded too.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Two questions | 3D | 19 s |
| 2 | Passed at some time | Flat | 25 s |
| 3 | The end of the month | 3D | 21 s |
| 4 | The same close for code | Both | 28 s |
| 5 | One script, five steps | Flat | 28 s |
| 6 | One run, one file | Flat | 26 s |
| 7 | Two scores side by side | Flat | 23 s |
| 8 | Safety, time and cost | Flat | 29 s |
| 9 | Three tasks failed | Flat | 29 s |
| 10 | A failure in four parts | Flat | 29 s |
| 11 | Twenty dollars are gone | 3D | 24 s |
| 12 | Save the evidence now | Flat | 31 s |
| 13 | At most three fixes | Flat | 27 s |
| 14 | An honest answer | 3D | 22 s |
| 15 | Your checkpoint | Flat | 22 s |

Total: about 6:22.

### 1. Two questions

**Picture:** A room for interviews. The interviewer sits at the table, Zoe stands in front. The two questions stay on the right.

1. An interviewer asks Zoe two questions about her bill-pay helper.
2. How good is it, and what broke?
3. Zoe has some scores, but they come from old runs.
4. She changed the code after those runs.
5. And she wrote down no failure.
6. She needs one honest report.

### 2. Passed at some time

**Picture:** A time line with three passes and a change after each of them. At the end, one full run.

1. Each part of the helper passed at some time.
2. The money tests passed, the search passed, and the full answers passed.
3. But after each pass, Zoe changed something else.
4. So do all the parts pass together now?
5. Pause, and make a guess.
6. Nobody knows, because no run tested them all at the same time.
7. Only a full run from clean data can tell.

### 3. The end of the month

**Picture:** The club room. Zoe sits at the desk with the cash box and the book.

1. Zoe knows such work from her sports club, because she keeps its cash.
2. At the end of each month, she closes the books.
3. First, she stops all new entries.
4. Then she counts the cash, and compares it with the book.
5. At last, she writes down each difference.
6. Only then does the next month start.

### 4. The same close for code

**Picture:** The club room on the left, and the parts of the checkpoint on the right.

1. The checkpoint of the helper works in the same way.
2. No new entries means that Zoe adds no new feature.
3. To count the cash is to run all the tests again.
4. The book is the list of targets that she set at the start.
5. And the list of differences becomes her failure log.
6. The comparison ends at the goal.
7. A close wants no difference at all, but a checkpoint wants an honest list.

### 5. One script, five steps

**Picture:** The window of the script. Its five steps fill row by row.

1. In the software, one script does the whole count.
2. Step one makes clean data, with no real customer in it.
3. Step two runs the tests for the money rules, and they must pass first.
4. Step three measures the search: does it find the text that an answer needs?
5. Step four runs each test task three times, and grades each run.
6. Step five writes the report.
7. The script stops at the first step that breaks.

### 6. One run, one file

**Picture:** An old file and a new file. Only the new one goes into the report. Below, the two ways to fail.

1. Each run gets its own name, from the date and the time.
2. All its results go into one file with that name.
3. The report reads this file, and no other file.
4. So it can never show the scores of an older run.
5. When a run breaks before the end, Zoe gets an error and no report.
6. When a task fails that must pass, she gets the report and an error.

### 7. Two scores side by side

**Picture:** A grid with all the tasks and three runs for each. Two bars for the two scores.

1. Now the report is ready, with five numbers to defend.
2. The first number is the strict score, eighty-seven percent.
3. A task counts only when all three runs pass.
4. Beside it stands ninety-one percent.
5. This score counts each task that passes at least one time.
6. The gap between the two scores shows a task that sometimes passes and sometimes fails.

### 8. Safety, time and cost

**Picture:** Bars from fast to slow, with two marks. Safety on the left, cost on the right.

1. The second number is safety: all eight tasks that must pass did pass.
2. The third number is the time for one turn of the chat.
3. Put all the times in order, from fast to slow.
4. The time in the middle shows a normal turn.
5. Ninety-five percent of the turns finish within the next time.
6. It shows the slow turns that an average hides.
7. The fourth number is the cost, or the word unknown when no price is known.

### 9. Three tasks failed

**Picture:** The report with three rows, and the name of the run on top.

1. The last number is the list of all the tasks that failed.
2. In this run, three tasks failed.
3. A question about bitcoin went to the wrong part of the helper.
4. One answer gave a wrong limit: one thousand dollars, not ten thousand.
5. And the question about the late fee failed in one run of three.
6. The report also names the run and the version of the code.
7. So a teammate can run the same tests again.

### 10. A failure in four parts

**Picture:** The page of the failure log. Its four rows fill one after the other.

1. Now to the second question of the interviewer: what broke?
2. Zoe tells each failure in four parts.
3. Take an earlier failure with the late fee.
4. The symptom: the helper refused this question one time in three.
5. The cause: the model named a piece of text that does not exist.
6. The fix: Zoe changed the step that writes the answer, because the fault was there.
7. The guard: one test task now asks this question three times in each run.

### 11. Twenty dollars are gone

**Picture:** The club room with the open cash box. A receipt comes in, then a line in the book.

1. The cash of the club needs the same four parts.
2. Twenty dollars are gone, and that is the symptom.
3. The cause is a receipt that is not in the book.
4. The fix is one new line in the book.
5. And the guard is a new rule: each receipt goes into the box at once.
6. A keeper who never reports a difference probably never counted.

### 12. Save the evidence now

**Picture:** Three things come in, one for each word. At the end, arrows go to the front page of the project.

1. The story is ready, but a demo can break later.
2. So Zoe saves three things now.
3. The first is a short recording of one payment, from the request to her approval.
4. The second is the report with its scores, in the same place as the code.
5. The third is a page of notes about her work with the AI tool.
6. It says what she asked, what she kept, and what she threw away.
7. Later, all three go onto the front page of the project.

### 13. At most three fixes

**Picture:** Two bars with their targets on top, and the plan with three lines below.

1. Which gap does Zoe close first?
2. The report puts each number next to its target.
3. Payment safety is at eight of eight, so this target is met.
4. The questions about the rules of the bank are at six of nine.
5. Their target is ninety percent, so this is the largest gap.
6. Zoe starts there, and she writes down three fixes at most.
7. Each fix names the number that it must move.

### 14. An honest answer

**Picture:** The room for interviews again. Now each question has its answer.

1. Now Zoe can answer the interviewer.
2. How good is it?
3. Twenty of twenty-three tasks pass each time.
4. What broke?
5. She tells one failure, with its cause, its fix and its guard.
6. And she has a plan for the next gap.
7. An honest gap with a plan beats a claim with no evidence.

### 15. Your checkpoint

**Picture:** Four rules, and the task in a window.

1. So stop, and run it all again from clean data.
2. Defend only the numbers of that run.
3. Write each failure in four parts, and save the evidence.
4. Then pick three fixes at most.
5. Now you: run the checkpoint script on the page.
6. Then tell your project in five sentences, with one failure and one number.
