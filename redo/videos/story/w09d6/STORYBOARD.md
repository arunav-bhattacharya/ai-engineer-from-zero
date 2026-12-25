# Frameworks tour (LangGraph, LangChain4j, agent SDKs): storyboard

**Claim:** Take a framework when it gives you one feature that you need and you can see what it sends, and keep approvals, durability and tests in your own hands.

**The idea:** Max wrote his agent by hand, and a teammate asks why he did not use a framework. A framework is like a furnished flat: Max can move in on one day, but somebody else put the wires behind the walls. When a lamp flickers, he does not know where its wire goes. The hidden wires of a framework are the prompts and descriptions that it sends to the model.

| Real thing | In the story |
|---|---|
| The framework | A furnished flat |
| The loop, the memory, the approvals | The furniture that is there already |
| The hidden prompts | The wires behind the walls |
| A strange answer of the agent | The lamp that flickers |
| The log of each request | A plan of the wires |

## Where the comparison stops

1. The wires of a flat do nothing after you move in. The hidden text of a framework goes to the model on every call and changes what it does.
2. Names and versions of the libraries are from the page. They change fast.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Why no framework? | Flat | 31 s |
| 2 | A framework packs the parts | Flat | 24 s |
| 3 | A furnished flat | 3D | 25 s |
| 4 | The lamp flickers | 3D | 18 s |
| 5 | The text that Max did not write | Flat | 23 s |
| 6 | Log the exact request | Flat | 14 s |
| 7 | LangGraph: a graph that pauses | Flat | 26 s |
| 8 | The first line runs twice | Flat | 21 s |
| 9 | Write after the pause | Flat | 13 s |
| 10 | A light loop for your tools | Flat | 26 s |
| 11 | A loop with its own tools | Flat | 28 s |
| 12 | A pair for Kotlin | Flat | 25 s |
| 13 | Other choices, and their versions | Flat | 25 s |
| 14 | The job comes first | Flat | 18 s |
| 15 | What makes Max safe | Flat | 32 s |
| 16 | When it earns its place | 3D | 22 s |
| 17 | Count the runs | Flat | 10 s |

Total: about 6:19.

### 1. Why no framework?

**Picture:** Max and his teammate. At the left the three files that Max wrote, at the right one import.

1. Max wrote the agent of a bill app by hand.
2. He wrote the loop that calls the model and runs the tools.
3. He wrote the approval step, and he made the run survive a crash.
4. Then a teammate asks why.
5. A framework gives all of this in one import.
6. Max wants to say that it depends, but that is not an answer.
7. So when does a framework earn its place, and when is your own loop better?
8. Keep that question in mind.

### 2. A framework packs the parts

**Picture:** The parts of a framework in one box, and next to them the files of Max with their number of lines.

1. An agent framework is a library that packs the parts of an agent for you.
2. Most of them offer a tool loop, some memory, and pauses for approval.
3. Many also record each model call.
4. Max already owns these parts, and they are short.
5. His loop is about fifty lines.
6. The approval step and the durable run are about a hundred lines each.

### 3. A furnished flat

**Picture:** Max in a living room with furniture. The furniture and the wires in the wall get their names.

1. Think of Max when he rents a furnished flat.
2. He moves in fast, because the table, the chair and the lamp are there already.
3. Somebody else chose them, and somebody else put the wires behind the walls.
4. A framework is a flat like that.
5. The furniture is the loop, the memory and the approvals.
6. The wires are the texts that the framework sends to the model.

### 4. The lamp flickers

**Picture:** The lamp goes on and off. The path of its wire has a question mark. At the right, the same for an agent.

1. One evening, the lamp in this flat flickers.
2. Max did not put in its wire, so he can only guess where the wire goes.
3. An agent can surprise him in the same way.
4. It does something strange, and the cause is a text that Max never saw.

### 5. The text that Max did not write

**Picture:** The list of tools that the model gets: two from Max, one from the library.

1. So what does Max lose with a framework?
2. He loses sight of some choices.
3. For example, in the Open AI agents library, one agent can pass the conversation to another agent.
4. The model sees this as an extra tool.
5. Its name and description come from the library, not from Max.
6. The model reads that text on every call.

### 6. Log the exact request

**Picture:** The guide with its advice, and the request between framework and model goes into a log.

1. Anthropic gives the same advice in its guide on agents: start with direct calls to the model.
2. It does not say never.
3. So before you trust a framework, log the exact request that it sends.

### 7. LangGraph: a graph that pauses

**Picture:** Three nodes with edges, the checkpointer below them with one saved state after each step.

1. Max tries LangGraph first.
2. LangGraph draws an agent as a graph.
3. Each node is a step, and each edge says what runs next.
4. A part called the checkpointer saves the state after each step.
5. Max builds three steps: propose a payment, wait for a yes, and pay.
6. At the waiting step, the run stops and its state is saved.
7. Later the yes arrives, and the run continues.

### 8. The first line runs twice

**Picture:** The code of the waiting step and the real output of the lab.

1. Pause, and make a guess.
2. Where does the waiting step continue: at the line where it stopped, or somewhere else?
3. It starts again from its first line.
4. In the lab, the step prints its first line two times.
5. A print does no harm.
6. But a write above the pause also happens two times.

### 9. Write after the pause

**Picture:** Two versions of the step: the write above the pause and the write below it. Then the key and the store.

1. So put each write after the pause.
2. Or give it a key, so that the second write changes nothing.
3. And do not keep the saved state in memory only, because a restart loses it.

### 10. A light loop for your tools

**Picture:** The loop, the tools of Max, the handoff to the refund agent and the guardrail.

1. The big model companies have libraries of their own.
2. They look similar, but they do different jobs.
3. The one from Open AI is a light loop, and you bring the tools.
4. It adds handoffs, where one agent passes the conversation to another agent.
5. It also adds guardrails, which are checks on the input or the output.
6. One of Max's agents can pass a question about refunds to another agent.

### 11. A loop with its own tools

**Picture:** The loop of Claude Code with files and commands behind a permission check. Then the choice in two rows.

1. The one from Anthropic brings its own tools.
2. It has the loop and the tools of Claude Code, the coding agent for the terminal.
3. So it can read files, change files and run commands.
4. Before each tool call, a permission system checks the call.
5. So the choice follows the work.
6. If your agent has its own business tools, the first one fits.
7. If your agent works on files and code, start with the second one.

### 12. A pair for Kotlin

**Picture:** A Quarkus service with an interface that becomes code, and Temporal below it.

1. Max's services do not run on Python.
2. They run on Quarkus, in Kotlin, and Temporal keeps the long jobs alive.
3. For such a team, the least new work is a pair.
4. Quarkus LangChain4j makes the model call a normal part of a service.
5. You write an interface, and the library writes the code that calls the model.
6. Temporal keeps each run alive, as it does today.

### 13. Other choices, and their versions

**Picture:** A table of the other libraries, and a warning about the versions.

1. Other choices exist.
2. Koog comes from JetBrains, and it is made for Kotlin first.
3. Spring AI is the natural pick for a team on Spring Boot.
4. Be careful with the versions.
5. One LangChain4j module for agents is still experimental, and its docs say so.
6. Even the sources disagree on the latest release.
7. Pick the tools that your team can already run and debug.

### 14. The job comes first

**Picture:** A table with the job at the left and the choice at the right. It fills row by row.

1. Now Max can answer his teammate.
2. He starts with the job, and the choice follows.
3. To learn, write your own loop, because you see every message.
4. For a mostly fixed workflow in Python, take LangGraph.
5. For work on files and code, take the Claude library.

### 15. What makes Max safe

**Picture:** The agent of Max: any loop in the middle, and three things below that he keeps.

1. Max's agent moves money, and every step needs a record.
2. So his answer is his own loop inside Temporal, or a framework that runs through Temporal.
3. But a framework does not make an agent reliable by itself.
4. Three things do that, and Max already built them.
5. The run survives a crash.
6. A person approves each payment, in code.
7. And tests check the results.
8. Pick any loop for the job.
9. Keep the approvals, the durable run and the tests under your own control.

### 16. When it earns its place

**Picture:** Max in his flat again, now with a plan of the wires. The list of rules grows at the right.

1. When does a framework earn its place?
2. When it gives you one specific feature that you need, and you can see what it sends to the model.
3. Start with your own loop.
4. Log the exact request of any framework.
5. In LangGraph, put each write after the pause.
6. And keep approvals, durability and tests in your own hands.

### 17. Count the runs

**Picture:** The commands of the lab.

1. Now go to the lab on the page.
2. Run the small graph, count how many times the waiting step starts, and explain why.
