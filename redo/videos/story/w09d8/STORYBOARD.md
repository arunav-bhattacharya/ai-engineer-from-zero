# Multi-agent frameworks: CrewAI and AutoGen: storyboard

**Claim:** A framework gives a team its order, its shared space and its end. It does not make the answer right, so your code keeps the check and the payment.

**The idea:** Sam builds a team of two agents for one bill, with two frameworks. He knows two ways to organize people from the summer party of his street: a board with tickets, or a meeting with a leader and a clock. CrewAI is the board, a group chat is the meeting. When an agent does not stop, the limit forces an answer, and this answer can be invented. So the agents only propose, his code checks and pays, and for this job, one agent is enough.

| Real thing | In the story |
|---|---|
| A crew with its tasks | The board with the tickets |
| A group chat | The meeting at a table |
| The rule that picks the next speaker | The leader |
| The rule for the end | The clock |
| The proposal | The note |
| Your code with the pay tool | Sam with the cash box |

## Where the comparison stops

1. People remember the meeting. An agent reads the full chat again at each turn, and you pay for it. Steps 5 and 10 say it.
2. The numbers of calls are one test with a small local model. The clerk that never stops is a test with a fake model server.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The limit makes it guess |  | 44 s |
| 2 | One bill, two agents |  | 28 s |
| 3 | What a framework gives you |  | 33 s |
| 4 | A board, or a table |  | 33 s |
| 5 | The same parts in the code |  | 31 s |
| 6 | CrewAI: one task for each agent |  | 27 s |
| 7 | The crew at work |  | 28 s |
| 8 | A group chat: two rules |  | 32 s |
| 9 | Which library for a group chat? |  | 28 s |
| 10 | Each agent reads everything again |  | 32 s |
| 11 | The limit gives no error |  | 38 s |
| 12 | Your code keeps the money |  | 29 s |
| 13 | One job, three builds |  | 35 s |
| 14 | When a team is worth it |  | 39 s |
| 15 | Dos and don’ts |  | 40 s |
| 16 | The whole picture, and your turn |  | 29 s |

Total: about 8:46.

### 1. The limit makes it guess

**Picture:** Two agents as solid blocks at the ends of a glass table. The messages of the first agent pile up on the table. A heavy limit falls on the pile, and an answer comes out at the other end: pay the bill NONE. It turns to clay. The name of the topic.

1. A developer builds a team of two AI agents. It must pay the power bill of a customer.
2. The first agent looks for the bill, but it asks the same thing again and again.
3. A limit on the number of calls stops it, and now the second agent must answer.
4. It has no bill, so it invents one, and it says: pay the bill with the name none.
5. No error comes. The team is finished, and its answer looks like each other answer.
6. Such a team is easy to build with a multi-agent framework: a library that connects the agents.
7. You see what a framework does for you, what it does not do, and when one agent is better.

### 2. One bill, two agents

**Picture:** Sam with the issue, his agent of today, and the plan for a team: a clerk and a planner.

1. Sam is the developer of a bill app, and its assistant already pays bills with one agent.
2. Now his team wants a new version: build it with several agents, and use a framework.
3. So Sam makes a plan. One agent, the clerk, finds the bill.
4. A second agent, the planner, reads what the clerk found, and proposes the payment.
5. He tries two frameworks, and he compares both with his one agent.

### 3. What a framework gives you

**Picture:** A glass box, the framework, that takes four solid blocks: the agents, the shared space, the order, and the end.

1. Sam can also connect two agents by hand.
2. Then he calls the clerk, and he puts its answer into the prompt of the planner.
3. A framework brings the parts for this. It holds the agents and their instructions.
4. It gives them a shared space, where one agent sees the work of the other.
5. It has a rule for who works next, and a rule for the end.
6. The model calls are the same. The framework only decides when they happen, and with which text.

### 4. A board, or a table

**Picture:** The hall of the street party with a board of tickets, then a meeting at a table with a leader and a clock.

1. Sam knows two ways to organize people, because he plans the summer party of his street.
2. The first way is a board on the wall, with one ticket for each helper.
3. One helper finishes a ticket, and gives the result to the next one.
4. The second way is a meeting at a table, where a leader says who speaks next.
5. A clock ends the meeting, even if nobody is finished.
6. And in both ways, the helpers only write a note. Sam alone opens the cash box.

### 5. The same parts in the code

**Picture:** A table with two columns: at the party, in the code.

1. Now the same in the code. The board is a crew, the team of the framework CrewAI.
2. The meeting is a group chat, for example in the Agent Framework of Microsoft.
3. The leader is the rule that picks the next speaker, and the clock is the rule for the end.
4. The note is a proposal, and Sam with the cash box is your own code.
5. One thing is different: people remember a meeting, but an agent reads the full chat each time.

### 6. CrewAI: one task for each agent

**Picture:** The code of the crew in the editor: two agents, two tasks, one crew.

1. Sam starts with CrewAI. He gives each agent a role and a goal.
2. Then he writes two tasks. Task one, for the clerk: find the bill.
3. Task two, for the planner: propose one payment. Its context is task one.
4. So CrewAI puts the result of the clerk into the prompt of the planner.
5. At the end, he puts the agents and the tasks into one crew, and he starts it.

### 7. The crew at work

**Picture:** The terminal with the real run: a proposal, three model calls, and the question to the person.

1. We ran this crew with a small model on our computer.
2. The clerk called its tool and found the bill, eighty-four dollars and twenty cents.
3. The planner proposed this payment, and the full run needed three model calls.
4. Two things in CrewAI need a decision. Its memory makes more model calls to choose what it keeps.
5. And it sends usage data to its makers, with no names, until you switch this off.

### 8. A group chat: two rules

**Picture:** The code of the group chat in the editor: who speaks next, and when it ends.

1. The second way is a group chat. It has no tasks, only one conversation.
2. Each agent reads all of it, and adds one message.
3. Sam writes two rules. The first one picks the next speaker: the clerk, then the planner.
4. The second one ends the chat: when the planner writes a proposal, or after four turns.
5. This rule looks only at the planner. So a wrong word of the clerk cannot end the chat.
6. This run needed three model calls too.

### 9. Which library for a group chat?

**Picture:** Three libraries in three rows: AutoGen, Agent Framework, AG2.

1. You find many examples of group chats with AutoGen, an older library of Microsoft.
2. But Microsoft does not build new things for it, and its code is now archived.
3. The next one is called Microsoft Agent Framework, and new projects start there.
4. A third name is AG two, a copy of AutoGen that volunteers continue.
5. So before you copy an example, look at the name of the library, and at its last release.

### 10. Each agent reads everything again

**Picture:** The chat as a stack of solid messages that grows. Each turn sends the full stack to the model.

1. A team has a price, and it is the text.
2. In turn one, the clerk reads the request.
3. In turn two, the planner reads the request and the message of the clerk.
4. With each turn, the chat gets longer, and the next agent reads all of it again.
5. CrewAI also adds its own words. In an offline test, it sent about twice as much text.
6. You pay for each of these words, and you do not see them in your code.

### 11. The limit gives no error

**Picture:** The run with the clerk that never stops: four tool calls, the text of the framework, and the proposal with the bill NONE.

1. In our run, the clerk found the bill. But what if an agent does not stop?
2. We tried this with a fake model that calls its tool each time and never answers.
3. Each framework has a limit for this, the step cap. We set it to four calls for each agent.
4. At the limit, CrewAI gives no error. It tells the agent: give your best final answer now.
5. The planner got no bill from the clerk, so it proposed one with the name none.
6. So a limit protects your money for model calls. It does not protect the money of the customer.

### 12. Your code keeps the money

**Picture:** Three gates of glass: the check in code, the yes of a person, and the payment. The wrong proposal falls at the first gate.

1. So Sam gives the agents only tools that read. No agent can pay.
2. The team proposes, and then his own code works.
3. First it checks the proposal: is it a bill of this customer, is it open, is the amount right?
4. The bill with the name none stops here.
5. Then the customer sees the exact payment, and says yes or no.
6. Only after a yes, the code pays, with exactly the same values.

### 13. One job, three builds

**Picture:** A table: one agent, the crew, the group chat, with agents, calls and text.

1. Now Sam compares the three builds for the same bill.
2. His own loop has one agent, and it needs three model calls: find, ask for the payment, and answer.
3. The crew needs three calls, and so does the group chat, each with two agents.
4. So the team saved no call, and CrewAI also adds its own text to each prompt.
5. And when an answer is wrong, he must read two prompts, and also the text of the framework.
6. Sam keeps his one agent, and he writes these numbers into the issue.

### 14. When a team is worth it

**Picture:** Three questions from top to bottom, each with the best choice at the right.

1. When is a team the better choice?
2. Does each step need the result of the step before? Then take one agent with tools.
3. Can parts of the work run at the same time, and can code check each one? Then take a team.
4. For example, thirty statements to read: one agent for each, and code checks each sum.
5. Then pick the framework by what you want to control.
6. For roles and tasks, take CrewAI. For turns in one chat, take Agent Framework.
7. LangGraph is the third way: you draw the steps as a graph, and each agent is one step in it.

### 15. Dos and don’ts

**Picture:** Two columns: four things to do and three things not to do, each with its reason.

1. Do build the job with one agent first, and count its calls.
2. Do set a limit for each agent, and one for the full run.
3. Do check each result in code, because a limit can force an answer.
4. Do let only the last agent end the chat. Then no other word can stop it.
5. Do not give an agent a tool that pays, also when the framework can ask a person.
6. Do not believe the call counter of a framework before you test it with the log of the model.
7. And do not copy an old example before you know if the library still lives.

### 16. The whole picture, and your turn

**Picture:** The team in its glass box, the proposal, the check, the person, and the payment. Then three things to do.

1. Look at the whole picture one more time.
2. The framework decides who works next, what they share, and when they stop.
3. The team only proposes. Your code checks, a person says yes, and your code pays.
4. Now take the crew of this lesson, and set its limit to one.
5. Read what it proposes, and see if your check stops it.
6. Then do the same job with one agent, and count the calls of both.
