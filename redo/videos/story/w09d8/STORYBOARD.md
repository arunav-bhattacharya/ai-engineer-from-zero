# Multi-agent frameworks: CrewAI and AutoGen: storyboard

**Claim:** A framework gives a team its order and its stop rule. Your code must keep the check and the payment.

**The idea:** Nina wants to pay one power bill, and two agents work on it. She knows two ways to organize people from the summer party of her street: a board with tickets, or a table with a leader and a clock. CrewAI is the board, and a group chat is the table. In both, the helpers only write a note, and Nina keeps the cash box.

| Real thing | In the story |
|---|---|
| The agents | The helpers |
| The tasks of a crew | The tickets on the board |
| The rule that picks the next speaker | The leader of the meeting |
| The rule that ends the chat | The clock |
| The proposal | The note with the price |
| Your code with the pay tool | Nina with the cash box |

## Where the comparison stops

1. People remember the meeting. An agent reads the whole chat again at each turn, and you pay for it. Step 9 says it.
2. The numbers of calls are one test with a small local model.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A team for one bill | Flat | 16 s |
| 2 | Fast to build, real money | Flat | 15 s |
| 3 | By hand, or with a framework | Flat | 27 s |
| 4 | A board, or a table | 3D | 24 s |
| 5 | Two styles of teams | Both | 21 s |
| 6 | CrewAI: tasks in order | Flat | 25 s |
| 7 | Two decisions about CrewAI | Flat | 17 s |
| 8 | One chat, two rules | Flat | 23 s |
| 9 | The table and the chat | 3D | 25 s |
| 10 | Which library to take | Flat | 21 s |
| 11 | Your code keeps the money | Flat | 27 s |
| 12 | Who opens the cash box | 3D | 16 s |
| 13 | A clerk that never stops | Flat | 19 s |
| 14 | The cap forces an answer | Flat | 20 s |
| 15 | One job, three builds | Flat | 23 s |
| 16 | Pick by what you control | Flat | 26 s |
| 17 | When one agent is enough | Flat | 33 s |
| 18 | The team proposes, your code pays | Flat | 30 s |

Total: about 6:49.

### 1. A team for one bill

**Picture:** The bill app of Nina with her message. The clerk and the planner come in at their words.

1. Nina opens her bill app and writes: pay my power bill in full on its due date.
2. You decide to build a team for her.
3. One agent, the clerk, finds the bill.
4. A second agent, the planner, proposes the payment.

### 2. Fast to build, real money

**Picture:** The proposal and the bank account. A wrong proposal moves real money.

1. A framework makes such a team fast to build.
2. But a wrong proposal can move real money.
3. So what does the framework do for you, and when is one agent the better choice?
4. Keep that question in mind.

### 3. By hand, or with a framework

**Picture:** You carry text from one agent to the other. Then a frame with four parts takes over.

1. You can connect the two agents by hand.
2. You call the clerk, and you paste its answer into the planner's prompt.
3. You decide who goes next, and you decide when to stop.
4. A framework for agent teams gives you these parts ready.
5. It holds the agents and their instructions.
6. It gives them a shared space.
7. It has a rule for who works next, and a rule for the end.

### 4. A board, or a table

**Picture:** A room with a board of tickets, then a table with helpers, a leader and a clock.

1. Nina knows two ways to organize people, because she plans the summer party of her street.
2. The first way is a board on the wall, with one ticket for each helper.
3. One helper finishes a ticket, and gives the result to the next helper.
4. The second way is a meeting at a table.
5. A leader says who speaks next, and a clock ends the meeting.

### 5. Two styles of teams

**Picture:** Left the tickets, right the shared chat. Both end in a proposal, then a person, then your code.

1. Two styles are common.
2. CrewAI works like a project team with tickets: each agent gets a task.
3. A group chat works like a meeting: the agents speak in turns.
4. On the page, you build the same helper in both styles.
5. In both, the agents only propose.
6. A person approves, and then your code pays.

### 6. CrewAI: tasks in order

**Picture:** Role, goal and backstory become the system prompt. Two tasks, and the result goes into the next prompt.

1. In CrewAI, a team is called a crew.
2. You give each agent a role, a goal and a short backstory.
3. CrewAI turns them into the system prompt, the instructions that the model reads first.
4. Task one goes to the clerk: find the power bill.
5. Task two goes to the planner: propose one payment.
6. The tasks run in order, and CrewAI pastes the clerk's result into the planner's prompt.

### 7. Two decisions about CrewAI

**Picture:** Two switches: memory and usage data.

1. Two extras need a decision from you.
2. The memory feature makes extra model calls to decide what to save.
3. And CrewAI sends anonymous usage data to its makers, unless you turn that off.
4. In a crew, the list of tasks decides who works next.

### 8. One chat, two rules

**Picture:** The shared chat with turns of the clerk and the planner, and the two rules beside it.

1. A group chat has no list of tasks.
2. The clerk and the planner share one conversation.
3. Each agent reads all of it, adds one message, and then the next agent speaks.
4. Two rules control this chat.
5. The first rule picks the next speaker.
6. The second rule ends the chat, for example after six messages, or when the proposal is ready.

### 9. The table and the chat

**Picture:** The table again. The helpers, the leader and the clock get the names of the software.

1. A group chat works like the table of Nina.
2. The helpers at the table are the agents.
3. The leader is the rule that picks the next speaker.
4. The clock is the rule that ends the chat.
5. But the picture is not exact.
6. People remember the meeting, and an agent reads the whole chat again each time it speaks.
7. You pay for each of these reads.

### 10. Which library to take

**Picture:** AutoGen in maintenance, its archive in November 2026, and Agent Framework as the successor.

1. Many teams know this style from AutoGen, a library from Microsoft.
2. But AutoGen gets only maintenance, and Microsoft archived its code in November twenty twenty-six.
3. Its successor is Microsoft Agent Framework.
4. Start new projects with that one, and use AutoGen only to read older code.
5. In a group chat, always write the rule that ends it.

### 11. Your code keeps the money

**Picture:** The proposal goes through the check and the yes of Nina, and only then to the pay tool.

1. Now the planner proposes to pay Nina's power bill.
2. Who lets the money move?
3. Not the agents, because they have no tool that pays.
4. Your code takes over.
5. First it checks that the bill belongs to Nina and is unpaid.
6. It also checks that the amount is not more than she owes.
7. Then Nina sees the exact payment and says yes.
8. Only then does your code pay.

### 12. Who opens the cash box

**Picture:** A helper gives a note to Nina. The cash box stays with her.

1. At the party, the helpers do not hold the money.
2. A helper writes a note: what to buy, and what it costs.
3. Nina reads the note, and she compares it with her list.
4. Only she opens the cash box.

### 13. A clerk that never stops

**Picture:** The clerk calls the same tool again and again, up to the cap.

1. You also set a step cap, a limit on how often an agent can call its tools.
2. In one test with a fake model, the clerk called its search tool again and again.
3. Pause, and make a guess.
4. What does the framework do at the cap: does it stop with an error?

### 14. The cap forces an answer

**Picture:** The real message of the cap, the proposal NONE, and the check that blocks it.

1. It gives no error.
2. It makes the agent answer anyway, and that answer can be wrong.
3. In our test, the planner then proposed a bill that does not exist.
4. The check in the code blocked it before Nina saw it.
5. A step cap forces an answer, so check every result after the run.

### 15. One job, three builds

**Picture:** Three builds with three model calls each.

1. Did the team do the job better than one agent?
2. For this small job, it saved nothing.
3. Your own loop, with one agent, needs three model calls when the model behaves.
4. It finds the bill, schedules the payment and replies.
5. The crew needed three calls in our test.
6. The group chat needed three too, and each of them has two agents.

### 16. Pick by what you control

**Picture:** The text of the crew against the text of the chat, then three choices.

1. But the crew sent a little more than twice as much text as the group chat.
2. We measured that offline, with a fake model server.
3. Most of the extra text was CrewAI's own wording.
4. So pick by what you must control.
5. For roles and tasks, take CrewAI.
6. For turns in a shared chat, take Agent Framework.
7. For steps that you draw as a graph, take LangGraph.

### 17. When one agent is enough

**Picture:** A chain of steps for one agent, and parallel parts with a check for a team.

1. In a payment, each step needs the step before.
2. A second agent reads the same text again, and you pay for each read.
3. A wrong answer is also harder to trace.
4. So for Nina's bill, one agent with tools is enough.
5. Most agents in real use stay small.
6. In one study, sixty-eight percent of them ran at most ten steps before a person stepped in.
7. A team is worth its price when the work has parallel parts, and a checker can verify each part.
8. Without both, take one agent.

### 18. The team proposes, your code pays

**Picture:** What the framework gives, what it does not protect, and the task.

1. What does a framework do for you?
2. It gives a team its order, its shared space and its stop rule.
3. It does not protect Nina's money.
4. Let the agents read and propose, and keep the payment in your code.
5. Check every result, because a cap forces an answer.
6. Use one agent when each step needs the step before.
7. Now go to the lab on the page.
8. Set a very low step cap, and read what the crew proposes.
