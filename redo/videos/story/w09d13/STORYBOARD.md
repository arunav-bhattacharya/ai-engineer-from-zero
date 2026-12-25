# Do instructions and skills help a coding agent?: storyboard

**Claim:** To know which file helps your coding agent, test no file, each file alone and both, repeat each trial, and show a range next to each result.

**The idea:** Victor gives his coding agent two files, and it solves every task the next day. He praises the wrong file, and ten teams copy it. So he builds a fair test with a small local model: six tasks with hidden tests, three repeats, four settings. The comparison comes one time, near the start: no coffee and no phone on the same day, and one good night.

| Real thing | In the story |
|---|---|
| The house rules and the skill | No coffee, and no phone |
| One trial | One night |
| The repeats | More nights of each kind |
| The record | The notebook |

## Where the comparison stops

1. Victor feels how he slept. The code of an agent needs a test. Step 5 says it.
2. The ten teams in step 1 are an example. The seventy-two trials are real runs with qwen3.5:4b on our Mac. The agent gets one try for each task, and no tools.
3. Another model or other tasks give other numbers. The way of the test stays the same.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The wrong file gets the praise |  | 34 s |
| 2 | Two files for an agent |  | 33 s |
| 3 | One good night |  | 20 s |
| 4 | Four kinds of nights |  | 15 s |
| 5 | From the nights to the agent |  | 16 s |
| 6 | Two switches, four settings |  | 24 s |
| 7 | Tasks with a hidden test |  | 34 s |
| 8 | One trial is luck |  | 20 s |
| 9 | Write down what you tested |  | 27 s |
| 10 | The full job: seventy-two trials |  | 20 s |
| 11 | A range for each number |  | 22 s |
| 12 | Compare two large groups |  | 28 s |
| 13 | Read the wrong answers |  | 27 s |
| 14 | What Victor writes to the team |  | 23 s |
| 15 | When a paid agent runs |  | 25 s |
| 16 | When do you need this test? |  | 20 s |
| 17 | Dos and don’ts |  | 31 s |
| 18 | The whole picture, and your turn |  | 27 s |

Total: about 7:26.

### 1. The wrong file gets the praise

**Picture:** A coding agent as a large block. Two files click into it, and six tasks turn green. Victor praises one file, and copies of it fly to ten other projects. There, nothing gets better. Then the name of the topic.

1. Victor gives his agent for code two new files, and the next day it solves every task.
2. He tells everybody: the file with the house rules did it.
3. So ten teams copy this file into their projects.
4. But nothing gets better there. Later, a test shows that the other file helped.
5. Two things changed on one day, and nobody tested them one by one.
6. You need a fair test: no file, each file alone, and both, and each one three times.
7. In this video, you build this test, run it, and read the result without a mistake.

### 2. Two files for an agent

**Picture:** The folder tree of the project with the two files, and what each one says. When each one is loaded.

1. What are these two files? Victor is a developer, and an AI agent writes code in his project.
2. The first file has the name agents md. It holds the house rules, and the agent loads it each time.
3. One rule says: write short and simple code.
4. The second file is a skill. It explains one kind of work, here the work with money.
5. One line says: round half a cent up. An agent loads a skill only when the task needs it.
6. Both cost tokens in each call, so you want to know if they help.

### 3. One good night

**Picture:** The bedroom of Victor. A bad week, then two changes on one day, and one good night.

1. Victor knows this problem from his own nights. For one week, he slept badly.
2. Then he drank no coffee after lunch, and he also left his phone in the kitchen.
3. That night he slept well, and he said: it was the phone.
4. But perhaps it was the coffee, or only a good night.

### 4. Four kinds of nights

**Picture:** Four kinds of nights in a square, and a notebook with one line for each night.

1. To find out, he needs four kinds of nights: no change, no coffee, no phone, and both.
2. He repeats each kind, because no two nights are the same.
3. And each morning, he writes one line into a notebook.

### 5. From the nights to the agent

**Picture:** Five pairs: coffee and phone, the two files; a night, one trial; the repeats; the notebook, the record. One line for the difference.

1. The coffee and the phone are the two files, and one night is one trial of the agent.
2. The notebook is the record of each trial.
3. One thing is different: Victor feels how he slept, but the code of an agent needs a test.

### 6. Two switches, four settings

**Picture:** Two switches, and four solid blocks: none, rules, skill, both. A half test covers only two of them.

1. Each file is a switch: it is there, or it is not there.
2. Two switches have four settings: none, the rules, the skill, and both.
3. Can Victor save time, and test only none and both?
4. That test can show that the two files together help, but not which one did it.
5. So he runs all four. This plan has a name: a factorial design.

### 7. Tasks with a hidden test

**Picture:** The task of a colleague, the source file, and the hidden test in the editor.

1. What does the agent do in one trial? Victor takes six small tasks from his project.
2. One task says, as a colleague writes it: the late fee must charge two percent of the amount.
3. The task does not say how to round. For some amounts, the fee has half a cent.
4. A hidden test knows the right answer: round it up, so one sixty-nine and not one sixty-eight.
5. The agent never sees this test, so it cannot write code only for the test.
6. One such run is a trial, and it is a success when the hidden test passes.

### 8. One trial is luck

**Picture:** The same task three times, with different results. Then the sum: six tasks, three repeats, four settings.

1. The same agent can give another answer each time, so one trial can be luck.
2. Victor runs each task three times in each setting.
3. Six tasks, three repeats and four settings make seventy-two trials.
4. He uses a small model on his own Mac. It is free, and it gets one try for each task.

### 9. Write down what you tested

**Picture:** One line of the record in the terminal. The file changes, and the short code changes too.

1. What if somebody improves one sentence of the skill in the middle of the test?
2. The file keeps its name, but the later trials load another text.
3. So each trial writes one line: the task, the setting, the model, and the result.
4. It also writes a hash of each file, a short code that a program makes from the text.
5. One changed letter gives a new hash, so Victor never mixes two texts in one result.

### 10. The full job: seventy-two trials

**Picture:** The terminal with the four result lines, and four solid bars.

1. Victor starts the script, and later he reads four lines.
2. With no file, five of eighteen trials succeed.
3. With the house rules alone, it is three.
4. With the skill alone, it is eleven, and with both files thirteen.
5. Both files together look best. But is this true, or is it luck?

### 11. A range for each number

**Picture:** Each result gets a glass range on a scale from 0 to 100 percent. The ranges are wide, and they overlap.

1. Eighteen trials are few, so how sure is each number?
2. Give each one a range: the true rate lies somewhere in it, most of the time.
3. For no file, the range goes from twelve to fifty-one percent.
4. For the skill alone, it goes from thirty-nine to eighty.
5. The two ranges overlap a lot, so these two numbers alone prove nothing.

### 12. Compare two large groups

**Picture:** The four blocks build two groups: with the skill and without it. Then two other groups: with the rules and without them.

1. But a plan with four settings helps here: each trial counts for both files.
2. Thirty-six trials had the skill, and thirty-six had not. So compare these two large groups.
3. With the skill, twenty-four trials succeed. Without it, only eight.
4. These two ranges do not touch, so the skill helps.
5. Do the same for the house rules: sixteen with them, and also sixteen without them.
6. These two ranges are the same, so he sees no clear difference.

### 13. Read the wrong answers

**Picture:** Three answers of the agent in the editor: with no file, with the skill, and with the skill but wrong.

1. The numbers do not tell you why, so Victor opens some answers.
2. With no file, the agent cuts the half cent away. The code looks fine, but the fee is wrong.
3. With the skill, it rounds the half cent up, as the file says.
4. But one answer with the skill refuses an amount of zero, and this is wrong for a fee.
5. So Victor makes the line about valid amounts clearer, and he must run the test again.

### 14. What Victor writes to the team

**Picture:** The issue with three sentences, each with its proof.

1. Now he can write three honest sentences to the team.
2. The skill helps on these six tasks, with this model.
3. For the house rules, he sees no clear difference. He does not write that they are bad.
4. Are both files better than the skill alone? This needs more trials.
5. More repeats make the ranges smaller, and then he can answer this question too.

### 15. When a paid agent runs

**Picture:** Three gates in front of a paid run: the budget, the version, the same plan.

1. What changes when the agent costs money?
2. First, somebody must approve the budget, because seventy-two trials of a large agent cost money.
3. Second, write down the version of the tool, because an update can change each result.
4. Third, keep the tasks, the tests and the plan as they are.
5. So try the full plan with a small model first, because a fault in the plan costs nothing there.

### 16. When do you need this test?

**Picture:** Three questions with their answers.

1. Do you need this test for each small change?
2. Do you only repair a wrong word in a file? Then no.
3. Do you want other teams to copy the file? Then yes, test it first.
4. Do you get a new model or a new version of the tool? Then run the same test again.

### 17. Dos and don’ts

**Picture:** Two columns, each line with its reason.

1. Take these rules with you.
2. Test each file alone, because two changes at once hide the cause.
3. Hide the test from the agent, because it can write code only for the test.
4. Show the range next to each number, because few trials can lie.
5. Do not believe one good day, because each run is different.
6. Do not say worse when the ranges overlap. Say: no clear difference.
7. And do not keep a file that does not help, because it costs tokens in each call.

### 18. The whole picture, and your turn

**Picture:** The four settings, the trials, the record and the ranges as a chain. Then one thing to do.

1. Look at the whole picture one more time.
2. Two files give four settings, and each one gets the same tasks, three times.
3. Hidden tests decide, and each trial leaves one line in the record.
4. A range next to each number shows what you can say, and what you cannot say.
5. Now take one file that you wrote for your agent.
6. Write six tasks with hidden tests, and run them with the file and without it.
