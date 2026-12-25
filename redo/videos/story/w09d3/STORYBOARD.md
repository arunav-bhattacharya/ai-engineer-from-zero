# Multi-agent setups: storyboard

**Claim:** Split only work whose parts do not depend on each other, and check each result before anybody builds on it.

**The idea:** Sam asks his AI app what changed in forty contracts, more text than many models can read in one call. At home, a site manager sends two painters to two bedrooms at the same time. In the bathroom, the tiler needs the pipe of the plumber, so one wrong pipe becomes a wrong wall, unless the manager measures first. The app works the same way: a lead agent, workers with a brief, and a checker in code.

| Real thing | In the story |
|---|---|
| The lead agent | The site manager |
| The workers | The crews |
| The brief of a worker | The work order of a crew |
| The fan-out | The manager sends all crews from one place |
| Parts without an arrow between them | Two bedrooms |
| Steps in a chain | The bathroom: pipe, tiles, cabinet |
| The checker in code | The tape measure, held against the plan |
| The cost in tokens | The invoice of each crew |

## Where the comparison stops

1. Crews in one house can talk and see the work of the others. A worker sees only its brief. Step 13 says it.
2. The prices, the days and the centimeters are examples. The run and the checker are real, with qwen3.5:4b on our computer.
3. The value 17.2 against 4.4 is the error amplification of the Google study, from the record of the runs. It does not say that 17 times more answers are wrong.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Forty contracts | Software | 26 s |
| 2 | Two bedrooms | Rooms | 25 s |
| 3 | The bathroom | Rooms | 25 s |
| 4 | One wrong pipe | Rooms | 25 s |
| 5 | The tape measure | Rooms | 25 s |
| 6 | The same in the app | Both | 33 s |
| 7 | One worker for each contract | Software | 26 s |
| 8 | A small real run | Software | 25 s |
| 9 | The checker is code | Code | 32 s |
| 10 | When a team helps | Flat | 26 s |
| 11 | A mistake in a chain | Flat | 32 s |
| 12 | Split or not | Flat | 33 s |
| 13 | A brief in four parts | Both | 30 s |
| 14 | The invoice | Both | 28 s |
| 15 | Try it | Both | 20 s |

Total: about 6:50.

### 1. Forty contracts

**Picture:** Sam with his phone and the chat of his AI app. At the right a pile of forty contracts, a bar of 8,000 tokens for one, and a long bar of 320,000 tokens.

1. Sam looks after office buildings, and his company has forty contracts with suppliers.
2. He asks his AI app: what changed in these contracts?
3. Each contract has about eight thousand tokens, the small pieces of text that a model reads.
4. Together, that makes three hundred twenty thousand tokens.
5. Many models cannot read so much text in one call.
6. So the app must split the work, but which work can it split?

### 2. Two bedrooms

**Picture:** A site manager with a plan. Two bedrooms, each with a painter. At the right two time lines: one painter needs two days, two painters need one day.

1. Sam knows this question from home, because he renovates two bedrooms and a bathroom.
2. A site manager plans the work for him, and she sends the crews.
3. One painter needs one day for each bedroom.
4. So the manager sends two painters, one to each bedroom.
5. They work at the same time, because no painter needs the room of the other.
6. After one day, both bedrooms are ready.

### 3. The bathroom

**Picture:** The bathroom with an open wall. The pipe comes, then the tiles with a hole, then the cabinet. At the right three days, one after the other, joined by arrows.

1. The bathroom needs three crews.
2. First, the plumber puts a water pipe on the wall.
3. Then the tiler covers the wall with tiles, with a hole for the pipe.
4. Last, a cabinet goes on the wall, and its back has a hole for the pipe.
5. These crews cannot work at the same time, because each one needs the work before it.
6. So this room takes three days.

### 4. One wrong pipe

**Picture:** The wall from near with a scale in centimeters. The plan says 80, the pipe is at 100. The hole in the tiles is at 100 too. The cabinet has its hole at 80 and does not fit.

1. Now the plumber makes a mistake.
2. The plan says that the pipe is eighty centimeters from the corner.
3. The plumber puts it at one hundred.
4. The tiler does not know the plan, so the hole in the tiles is at one hundred too.
5. Then the cabinet comes with its hole at eighty, and it does not fit.
6. One wrong pipe is now also a wrong wall.

### 5. The tape measure

**Picture:** The same wall without tiles. The site manager with a tape measure and the plan: 80 on the plan, 100 on the tape. The pipe moves to 80, and then the tiles come.

1. A good site manager does not wait until the end.
2. She comes after the plumber and before the tiler.
3. She holds a tape measure against the wall, and she looks at the plan.
4. The plan says eighty, but the tape says one hundred.
5. So the plumber moves the pipe now, and this takes one hour.
6. Behind the tiles, the same repair costs a new wall.

### 6. The same in the app

**Picture:** The house at the left and the app at the right, row by row: site manager and lead agent, crew and worker, work order and brief, one place with many lines and fan-out, tape measure and checker.

1. An AI app can split its work in the same way.
2. The site manager is the lead agent: a model that plans the work and gives out the parts.
3. Each crew is a worker: one more agent, but for one part only.
4. The work order of a crew is the brief: the text that the worker gets.
5. The manager sends all crews from one place, and the lines open like a hand fan.
6. So this step is called the fan-out.
7. The tape measure is the checker: it compares each result with the source.

### 7. One worker for each contract

**Picture:** The lead agent at the left, five of the forty workers with one contract each, the checker, forty short notes, and one answer for Sam.

1. Now the app can answer the question of Sam.
2. The lead agent gives each contract to its own worker.
3. One contract is short enough, so the worker can read all of it.
4. No worker needs the result of another, so all of them can start at the same time.
5. A checker compares each note with its contract.
6. Then the lead agent reads forty short notes, and it writes one answer.

### 8. A small real run

**Picture:** Two bills, the real brief of the worker, two real notes with a tick, and the real summary. Three model calls.

1. We ran this with two bills, one for power and one for water.
2. Each worker gets the same brief: one line with the payee, the amount and anything unusual.
3. But each worker sees only its own bill.
4. Both notes come back, and the checker finds both amounts in the bills.
5. Then one more call writes the summary from the two notes.
6. So this run makes three model calls.

### 9. The checker is code

**Picture:** The four real lines of the checker. Under them three notes: the right amount passes, one dollar more stops, an amount without the dollar sign stops.

1. This checker is not a model, but a few lines of code.
2. It takes each dollar amount from the note, and it looks for it in the bill.
3. The first note has the right amount, so it passes.
4. The second note says one dollar more, so the code stops it.
5. In one of our runs, a worker wrote the right amount without the dollar sign.
6. The code cannot check this amount, so it stops this note too.
7. The lead agent never builds on a note that did not pass.

### 10. When a team helps

**Picture:** Bars to scale, one agent is 100. Finance task: a team with a lead reaches 181. Planning task: the teams reach 61 to 30.

1. Is a team of agents better than one agent?
2. Google Research tested one hundred eighty setups.
3. One task was about finance, and its parts can run at the same time.
4. There, a team with a lead agent was eighty-one percent better than one agent.
5. Another task was a plan, and each step needs the step before.
6. There, every team was worse than one agent, by thirty-nine to seventy percent.

### 11. A mistake in a chain

**Picture:** A bill of 48.20 dollars, read as 482.00, goes into a total and into a budget. Under it three bars on one scale: one agent 1, a lead that checks 4.4, no checker 17.2.

1. In a chain of agents, a mistake moves on like the wrong pipe.
2. A worker reads a bill of forty-eight dollars as four hundred eighty-two dollars.
3. The lead agent adds it to a total, and another worker plans a budget from this total.
4. Now one wrong number sits in three places.
5. The same study measured how strongly mistakes spread, and one agent has the value one.
6. A team without a checker reached seventeen point two.
7. With a lead agent that checks, the value was four point four.

### 12. Split or not

**Picture:** Three tasks with their arrows: forty contracts without arrows, a payment as a chain of four steps, a search for a cause as a chain of questions.

1. So before you split a task, ask which part needs the result of another part.
2. The forty contracts need nothing from each other, like the two bedrooms, so split them.
3. To pay a bill, an app finds it, checks the amount, sends the money and confirms the payment.
4. Each step needs the step before, like the bathroom, so one agent does all four.
5. Why was the heating off last night?
6. This looks like many searches, but each new question depends on the last answer.
7. So one agent keeps this task too.

### 13. A brief in four parts

**Picture:** Two painters who talk, and two workers with a wall between them. Two notes, one in dollars and one in cents. Then the work order of the painter beside the brief of a worker, part by part.

1. One thing is different: two painters can talk, but a worker sees only its brief.
2. So one worker can write dollars, another one can write cents, and then the sum is wrong.
3. Write each brief like a good work order, with four parts.
4. First the goal: list the changes in this contract.
5. Then the form of the result: three lists, so that code can check them.
6. Then the source: only the text of this contract.
7. And last the limit: no advice.

### 14. The invoice

**Picture:** Invoices of the crews, each with a line for the trip. Then two bars on one scale: one agent 0.0675 dollars, five workers and a lead 0.1275 dollars.

1. Each crew sends an invoice, and each invoice has a line for the trip.
2. In the app, each worker costs extra tokens for its brief and its note.
3. With our example prices, one agent reads a long statement for about seven cents.
4. Five workers and a lead agent do this work for about thirteen cents.
5. That is nearly two times the price.
6. So test both ways, and split only if the answer gets better or faster.

### 15. Try it

**Picture:** A list with four things to do. At the right the house: two bedrooms with no arrow between them, and the bathroom with the site manager and her tape measure.

1. Take one task of your own, and write down its parts.
2. Draw an arrow from each part to the part that needs its result.
3. Parts without an arrow between them can go to different workers.
4. Parts in a chain stay with one agent.
5. And check each result before anybody builds on it.
