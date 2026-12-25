# Multi-agent setups: storyboard

**Claim:** Split only work whose parts do not depend on each other, give each worker the shared facts, and check each part before anybody uses it.

**The idea:** Two AI agents build two halves of one feature, and the halves do not fit. At home, Sam sees the same: two painters work at the same time in two bedrooms, but in the bathroom one wrong pipe becomes a wrong wall. So Sam gives chains to one agent, separate files to many workers, writes the shared form into each brief, and checks each result with code.

| Real thing | In the story |
|---|---|
| The lead agent | The site manager |
| The workers | The crews |
| The brief | The work order |
| The checker in code | The tape measure |

## Where the comparison stops

1. Crews in one house can talk and see the work of the others. A worker sees only its brief.
2. The runs with the two functions and the twelve files are real, with qwen3.5:4b on our computer. The numbers of Google and Anthropic come from their own reports.
3. The days, the centimeters and the prices are examples.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Two halves that do not meet |  | 42 s |
| 2 | The two halves |  | 26 s |
| 3 | Two painters |  | 24 s |
| 4 | One wrong pipe |  | 29 s |
| 5 | The names in the app |  | 27 s |
| 6 | Ten tries with two workers |  | 27 s |
| 7 | One agent, or one agreement |  | 31 s |
| 8 | Work without a wall |  | 25 s |
| 9 | The checker is code |  | 41 s |
| 10 | When a team helps |  | 28 s |
| 11 | A mistake moves on |  | 30 s |
| 12 | A brief in four parts |  | 24 s |
| 13 | The price of a team |  | 27 s |
| 14 | When to use a team |  | 37 s |
| 15 | Dos and don'ts |  | 35 s |
| 16 | The whole picture, and your turn |  | 35 s |

Total: about 8:06.

### 1. Two halves that do not meet

**Picture:** Two agents build one bridge from two sides. Each half gets a tick. The halves come together, and there is a step in the middle: one side has the name dollars, the other the name amount. The app rides on and falls into the gap. Then the name, Multi-agent setup, and the promise.

1. You ask your assistant for one new feature in your app, and to be fast, it starts two AI agents.
2. Each agent is a model that works alone: one builds the left half, and one builds the right half.
3. Both agents report: done, and each half looks good.
4. But when you put them together, they do not fit: one half says dollars, and the other says amount.
5. Your app stops with an error, and you paid for two agents and got no feature.
6. Such a team is a multi-agent setup: several agents work on one task.
7. In this video, you see which work you can split, what each agent must know, and how you check it.

### 2. The two halves

**Picture:** Claude Code starts two agents. Two editors with the real code of the two halves, and the real error under them.

1. Sam is a developer, and this feature is a message for bills that are late.
2. The first agent writes the function that makes a bill.
3. The second agent writes the function that makes the message from this bill.
4. In its bill, the money has the name: dollars.
5. But this function looks for the name: amount.
6. So the app stops with an error: no field has the name amount.

### 3. Two painters

**Picture:** Two bedrooms, each with a painter. At the right two time lines: one painter needs two days, two painters need one.

1. Sam knows this from home, because he renovates two bedrooms and a bathroom.
2. A site manager plans the work for him, and she sends the crews.
3. She sends two painters, one to each bedroom.
4. They work at the same time, because no painter needs the room of the other.
5. So both bedrooms are ready after one day, and not after two.

### 4. One wrong pipe

**Picture:** The bathroom. The plan says 80, the pipe is at 100, the hole in the tiles is at 100 too, and the cabinet does not fit.

1. The bathroom is different, because each crew needs the work before it.
2. The plan puts the pipe eighty centimeters from the corner, but the plumber puts it at one hundred.
3. The tiler does not know the plan, so the hole in the tiles is also at one hundred.
4. Then the cabinet comes, its hole for the pipe is at eighty, and it does not fit.
5. More crews do not help here, but a tape measure after each crew does.

### 5. The names in the app

**Picture:** A lead block gives three briefs to three workers, each in its own box of glass. Their notes go through a gate to the lead.

1. In an app, the same roles have names.
2. The site manager is the lead agent: a model that plans the work and gives out the parts.
3. Each crew is a worker: one more agent, for one part only.
4. The work order is the brief: the text that the worker gets, and the only thing that it knows.
5. And the tape measure is the checker: it tests each part before anybody uses it.

### 6. Ten tries with two workers

**Picture:** Two boxes of glass with a wall between them. The real key names and units of the two workers. A row of ten tries.

1. Back to the feature: was this only bad luck?
2. Sam starts the two workers ten times, and no try works.
3. In nine tries, the names of the fields are different, and in one, a half is wrong alone.
4. The reason is the wall between them: a worker sees its own brief, and no choice of the other.
5. One worker writes dollars, the other one looks for amount, and nobody tells them.

### 7. One agent, or one agreement

**Picture:** Three rows with ten tries: two workers, one agent, two workers with one agreement. Then the line of the agreement.

1. Sam tries two other ways, ten times each.
2. First, one agent writes both halves, and eight of the ten tries work.
3. It sees both halves at the same time, so its names match.
4. Then two workers again, but both briefs hold the names of the fields, so now the names match.
5. Only four tries work, because one half alone can still be wrong, so you must check it too.
6. So decide the names first, write them into each brief, and test each half.

### 8. Work without a wall

**Picture:** Twelve files as blocks, each one goes to its own worker. The old call and the new call.

1. Now Sam gets another job: his app must change to a new payment library.
2. The old call is in twelve files, and no file needs the result of another file.
3. This is like the two bedrooms, so a team can do it.
4. Each worker gets one file and the same brief.
5. All of them can start at the same time, and this step is called the fan-out.

### 9. The checker is code

**Picture:** Two trays with thirty-six files from three runs: twelve workers have 26 right, one agent has 34. Between them the real change that a test found.

1. But a worker can also make a mistake, so each file goes through a check.
2. This checker is no model: it is a test that runs the new code and compares the payments.
3. In three runs, the workers had twenty-six of thirty-six files right.
4. Some workers changed more than the brief said, such as a function name, and the test found it.
5. Then one agent got all twelve files in one call, also three times, and thirty-four were right.
6. These files are small, so one agent can read them all, and it sees that they are alike.
7. So measure one agent first, because a split that is possible is not always a gain.

### 10. When a team helps

**Picture:** Bars to scale, one agent is 100. Finance task: a team with a lead reaches 181. Planning task: the teams reach 61 to 30.

1. Is a team better than one agent? Larger tests show both answers.
2. Google Research tested one hundred eighty setups.
3. One task was about finance, and its parts can run at the same time.
4. There, a team with a lead agent was eighty-one percent better than one agent.
5. Another task was a plan, and each step needs the step before.
6. There, every team was worse than one agent, by thirty-nine to seventy percent.

### 11. A mistake moves on

**Picture:** A bill of 48.20 goes as 482.00 into a total and a budget. Under it three bars: 1, 17.2, 4.4.

1. In a chain of agents, one mistake moves on like the wrong pipe.
2. A bill says forty-eight dollars, but one worker reads four hundred eighty-two.
3. The lead agent adds it to a total, and another worker plans a budget from this total.
4. The Google study also measured how strongly mistakes spread, and it sets one agent as one.
5. A team without a checker reached up to seventeen point two.
6. With a lead agent that checks, the value was four point four.

### 12. A brief in four parts

**Picture:** The real brief for one file, four lines, each with its name.

1. A worker knows only its brief, so write it like a ticket for a new teammate.
2. First the goal: change this file to the new payment library.
3. Then the facts that all parts share: the new call, and that cents are a whole number.
4. Then the form of the result: the complete file, and nothing else.
5. And last the limit: change nothing else.

### 13. The price of a team

**Picture:** Two bars on one scale: one agent, and a team. Then the numbers of Anthropic: 4 times and 15 times.

1. A team also costs more, because each worker reads its brief and writes its result.
2. With our example prices, one agent reads a long text for about seven cents.
3. Five workers and a lead agent do this work for about thirteen cents.
4. Anthropic measured its own research system: a team used about fifteen times the tokens of a chat.
5. So split only if the result gets better, or if you must have it faster.

### 14. When to use a team

**Picture:** Three places. Then three questions from top to bottom.

1. You meet this choice in an assistant for code, in a research tool, and with many documents.
2. Three questions help you to choose.
3. Does one part need the result of another part?
4. Then use one agent for this chain, because each step stays in one memory.
5. Do the parts share a form, such as the names of the fields?
6. Then decide this form first, and write it into each brief.
7. Are the parts really separate, and is the text too much for one call?
8. Then use a lead agent with workers, and a checker for each result.

### 15. Dos and don'ts

**Picture:** Two columns.

1. Some habits keep a team of agents useful.
2. Start with one agent, and measure it.
3. Draw an arrow from each part to the part that needs it.
4. Give each worker a goal, the shared facts, a form and a limit.
5. Check each result with code before the next step uses it.
6. Do not split a chain of steps.
7. Do not let two workers change the same file.
8. Do not trust the word: done.
9. And do not start a team for a small job, because each agent costs tokens.

### 16. The whole picture, and your turn

**Picture:** The bridge one more time: first the agreement as a line for both sides, then the halves meet and the app drives over. Then three steps.

1. Look at the bridge from the start one more time.
2. First, you decide where the two halves meet, and this goes into both briefs.
3. Then each agent builds its half, and a check looks at each one.
4. Now the halves fit, and your app goes over.
5. Your turn: take one task of your own, and write down its parts.
6. Draw the arrows between them, and give only the parts without an arrow to different workers.
7. Then compare the team with one agent: which one is right more often, and what does it cost?
