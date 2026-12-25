# Review: storyboard

**Claim:** To explain how an agent gets ready for production, follow one payment from the tools to the tests.

**The idea:** In an interview you know every piece, but the answer needs an order. It is like the way to a station: ten street names do not help, and one way does. Follow one payment through the system: the tools, the gate, the durable run, the log and the tests. For each choice, name both sides and say what decides.

| Real thing | In the story |
|---|---|
| A piece that you know | A street of the city |
| The path of one payment | The one way to the station |
| The two sides of a debate | The short way with stairs and the flat way at the river |
| The shape of the task | The heavy suitcase |
| The list of the lessons | The map of the woman |

## Where the comparison stops

1. A way through a city stays the same. An agent can choose differently on each run, so the controls stay outside the model.
2. The numbers come from the page of the lesson, with their sources.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One question from Victor | 3D | 30 s |
| 2 | The way to the station | 3D | 27 s |
| 3 | First come the tools | Flat | 19 s |
| 4 | Then comes the gate | Flat | 28 s |
| 5 | One agent becomes a team | Flat | 17 s |
| 6 | When does a team help? | Flat | 22 s |
| 7 | The agent of another team | Flat | 16 s |
| 8 | Look into the database | Flat | 23 s |
| 9 | Three times in a row | Flat | 28 s |
| 10 | A number with its source | Flat | 16 s |
| 11 | What Google measured | Flat | 27 s |
| 12 | MCP or the command line? | Flat | 17 s |
| 13 | Two more debates | Flat | 29 s |
| 14 | Two ways to the station | 3D | 26 s |
| 15 | Questions in any order | Flat | 28 s |
| 16 | The crash while a payment waits | Flat | 20 s |
| 17 | First the place on the map | 3D | 17 s |
| 18 | Follow one payment | Flat | 30 s |

Total: about 6:59.

### 1. One question from Victor

**Picture:** Victor and you at a table in an office. The pieces lie around with no order: tools, approval, durable run, team.

1. Victor interviews you for a job as an AI engineer.
2. He describes an agent that pays bills, and he asks one question.
3. How do you make it ready for production?
4. You know the pieces from this section: the tools, the approval, the durable run, the team.
5. But you know them one by one, and Victor wants one answer in about two minutes.
6. So how do you put the pieces in an order that another person can follow?
7. Keep that question in mind.

### 2. The way to the station

**Picture:** A small city with a river, a bridge, a park, a church and a station. Ten streets light up with no order. Then one way goes from the start to the station.

1. Victor knows such an answer from a trip to a new city.
2. He asked a man for the way to the station.
3. The man named ten streets, but he named them in no order.
4. Every street was right, and Victor still did not know the way.
5. Then a woman showed him one way: over the bridge, through the park, and past the church.
6. The streets are your pieces, and the way is one payment.

### 3. First come the tools

**Picture:** One payment starts its way: login, MCP server with three tools, one agent.

1. Follow one payment through the system, and the order comes by itself.
2. First come the tools.
3. An MCP server offers them to the agent.
4. The user's id comes from the login, never from the model.
5. One agent does the whole job, because each step needs the step before.

### 4. Then comes the gate

**Picture:** The proposal, the gate with its points, the payment. A frame of Temporal around it, and a log under it.

1. Then comes the gate.
2. The model proposes a payment, and your code holds it.
3. The yes belongs to one exact request, with one approver and a deadline.
4. Silence means no.
5. Around all of this, Temporal records each step, so a crash loses nothing.
6. Let only Temporal retry, because two layers of retries multiply.
7. And a log links the proposal, the decision and the payment.
8. The model proposes, and only your code pays.

### 5. One agent becomes a team

**Picture:** A coordinator, a billing agent and a help agent. The same gate stands before the payment.

1. Now Victor turns the one agent into a team.
2. What changes?
3. Less than you expect.
4. A coordinator sends each job to one worker, and only the billing agent can pay.
5. The gate still waits for a yes, in your code.

### 6. When does a team help?

**Picture:** Work in parallel parts against work in steps. Then a row of checks, and the first red one names the agent.

1. Start your answer with a warning.
2. A team helps when the work splits into parallel parts.
3. In a test of planning work, where each step needs the last, every team did worse than one agent.
4. Then say how you test the team.
5. You check each place where it can fail, and the first failed check names the agent to fix.

### 7. The agent of another team

**Picture:** A border between two teams. A call over A2A goes to the other side, and a check of the login stands on that way.

1. An agent can also belong to another team.
2. Then you call it over A two A, the standard between agents.
3. You check the login in your own code.
4. A team adds new parts, but no new trust in the model.

### 8. Look into the database

**Picture:** The reply says paid, but the table counts. Two tries with one key give one row.

1. Victor asks how you prove that it works.
2. You use the tests that you already know, in new places.
3. You check the database, and not the reply.
4. No payment must exist without an approval.
5. A retry can send the same payment again, so each payment carries a unique key.
6. The second try finds the first payment, and pays nothing.

### 9. Three times in a row

**Picture:** Rows of runs: 90 percent for one, 73 for three in a row, 59 for five.

1. You also run each case more than one time.
2. Suppose that a run works ninety percent of the time.
3. Pause, and make a guess.
4. How often does it work three times in a row?
5. It works three times in a row only about seventy-three percent of the time.
6. Five times in a row, it is fifty-nine percent.
7. So one good run proves little.
8. Count a case only when every try passes.

### 10. A number with its source

**Picture:** The gain of a team on research, and its price in tokens.

1. A few numbers make your answer credible, if you can name the source.
2. Anthropic built a team of agents for research.
3. It did about ninety percent better than one agent.
4. But it used about fifteen times the tokens of a chat.

### 11. What Google measured

**Picture:** A scale with a zero line: parallel work goes up, planning goes down. Then the errors with a checker and without one.

1. Google measured other work.
2. Parallel tasks in finance gained eighty-one percent.
3. Planning in steps did thirty-nine to seventy percent worse.
4. The same study looked at mistakes.
5. With no checker, errors grew up to seventeen times.
6. With a checker, they grew up to about four times.
7. Each number comes from one study, on one date.
8. Check the source again before you use a number in a design review.

### 12. MCP or the command line?

**Picture:** Two columns for local tools and for shared tools.

1. Good sources disagree on some choices, and Victor listens for both sides.
2. Take the first one: MCP, or plain command-line tools?
3. For local tools, the command line can save many tokens.
4. For shared tools with a login, both sides agree that MCP fits.

### 13. Two more debates

**Picture:** One agent or many, a framework or your own loop. Under each debate stands what decides.

1. The second one: one agent or many?
2. Many agents did well on research.
3. But parallel agents miss each other's context, and their choices can clash.
4. So the shape of the task decides.
5. The third one: a framework or your own loop?
6. Your own loop shows you everything.
7. A framework solves real problems, such as saved progress.
8. So decide for each feature.
9. Learn when you choose each option, and what can go wrong.

### 14. Two ways to the station

**Picture:** The same city: a short way with stairs, a long flat way at the river. The suitcase decides.

1. Victor met such a choice in the same city.
2. Two ways led to the station.
3. The way through the park was short, but it had many stairs.
4. The way along the river was longer, but it was flat.
5. With a heavy suitcase, the long way was better.
6. So a good answer names both ways, and it asks about the suitcase.
7. The suitcase is the shape of your task.

### 15. Questions in any order

**Picture:** A mixed stack of questions. One question about two amounts, and the gate that compares them.

1. In an interview, the questions come in any order.
2. So mix them when you practice.
3. This feels harder, because you must first find the idea that a question needs.
4. The interview tests exactly that skill.
5. Try one now.
6. The person approved about eighty dollars, and the agent asks to pay more than eight hundred.
7. Which part stops it?
8. The gate does, because it compares the exact request with the yes.

### 16. The crash while a payment waits

**Picture:** The record of one run in Temporal: the wait, the crash, the new worker, the payment.

1. Try another one.
2. The worker crashes while a payment waits for a day.
3. What happens to the run?
4. Temporal has the record, so the run continues.
5. If a question stops you, ask which lesson it belongs to.
6. When you can name the lesson, half the answer is there.

### 17. First the place on the map

**Picture:** The woman finds the station and then the museum on her map. The map is the list of lessons.

1. The woman in the city did this too.
2. One visitor asked for the station, and the next one asked for the museum.
3. Each time, she first found the place on her map, and then she showed the way.
4. Your list of lessons is that map.

### 18. Follow one payment

**Picture:** The full path of one payment, and four short rules under it.

1. How do you put the pieces in order?
2. Follow one payment: the tools, the gate, the durable run, the log, and then the tests.
3. The approval lives in your code, and silence means no.
4. One agent does work in steps, and a team does parallel work with a checker.
5. Count a test only when every try passes.
6. And give both sides of a debate.
7. Now go to the page, and answer the seven mixed questions out loud, with no notes.
