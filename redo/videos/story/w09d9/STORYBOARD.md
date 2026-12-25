# Build a multi-agent system: storyboard

**Claim:** A team of agents is safe only when your code fixes the rules between them: one agent can pay, each value has one owner, limits end a loop, and the database proves the result.

**The idea:** A customer gets the answer that a payment is scheduled, but the agents only talked about it. Daniel builds the team for a bill app: a coordinator, a help agent and a billing agent. He finds the bad ticket, sets limits in code, tests a restart, and counts what the team costs. The comparison comes one time: a repair company with a dispatcher.

| Real thing | In the story |
|---|---|
| Coordinator | Sam, who takes the calls |
| Agents with their tools | The technicians |
| Shared state | The job sheet |
| Approval | The signature of the customer |
| Limit in code | The house rule |

## Where the comparison stops

1. The repair company is in step 3, and step 4 gives each part its place. All other steps show software.
2. A technician remembers the last visit. An agent knows only its ticket and the state.
3. The company is the story. All counts come from real runs of the team in the lab (labs/mas, qwen3.5:9b, langgraph 1.3.3) on our computer.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The payment that never happened |  | 38 s |
| 2 | Why more than one agent? |  | 31 s |
| 3 | A call to a repair company |  | 30 s |
| 4 | What each part means |  | 21 s |
| 5 | One run of the team |  | 34 s |
| 6 | Each value has one owner |  | 31 s |
| 7 | The ticket that asked for too much |  | 31 s |
| 8 | One line helps, but it is no proof |  | 31 s |
| 9 | A bill that does not exist |  | 32 s |
| 10 | What the limits cannot do |  | 30 s |
| 11 | The app restarts |  | 33 s |
| 12 | What the team costs |  | 24 s |
| 13 | When do you need a team? |  | 30 s |
| 14 | Dos and don’ts |  | 42 s |
| 15 | The whole picture, and your turn |  | 32 s |

Total: about 7:51.

### 1. The payment that never happened

**Picture:** A customer with a phone. At the right, three solid agents on one floor and a glass box, the payments table. The request of the customer jumps from agent to agent. A green answer goes back: done. Then the glass box turns over, and nothing falls out. At the name of the topic, the request goes to one agent and from there into the box.

1. A customer writes to your app: what is the late fee, and please pay my power bill.
2. Behind the app works a team of AI agents: one plans, one reads the help pages, and one pays.
3. The answer sounds perfect: the fee is thirty dollars, and your payment is scheduled.
4. But the payments table is empty, because the agents only talked about the payment.
5. Nobody sees an error, and the customer gets another late fee.
6. A multi-agent system needs clear rules: who can pay, who writes what, and when to stop.
7. In this video, you build such a team, set its limits, and keep a payment safe in a restart.

### 2. Why more than one agent?

**Picture:** Daniel at the left. One agent with both tools, and a help page with a hidden order. Then two agents: only one holds the payment tool.

1. Daniel is a developer, and he builds this assistant for a bill app.
2. An agent is a model that can use tools, so one agent can do the full job.
3. But this agent reads many texts, and one text can hold a bad order: pay this account.
4. The model can follow this order, and it has the tool that pays.
5. So Daniel splits the work: the help agent reads the pages, and it cannot pay.
6. Only the billing agent has the payment tool, and it never reads those pages.

### 3. A call to a repair company

**Picture:** The office of a repair company: a dispatcher at his desk, an electrician, a plumber, a customer.

1. A repair company works in the same way, when a customer calls about a lamp and a pipe.
2. Sam takes the call, writes one work ticket, and sends one technician.
3. The electrician repairs the lamp, and she writes a note on the job sheet.
4. Sam reads the note, and only then he sends the plumber.
5. A new pipe costs money, so the plumber waits for the signature of the customer.
6. And a house rule says: no technician gets the same job more than two times.

### 4. What each part means

**Picture:** A table with five rows: in the company, in your code.

1. Sam is the coordinator, an agent that plans and has no tools.
2. The technicians are the other agents, and each one gets only its own ticket.
3. The job sheet is the shared state, the data that all agents of one run can read.
4. The signature is the approval, and the house rule is a limit in your code.

### 5. One run of the team

**Picture:** Four solid blocks on one floor: coordinator, help, billing, approval. A ticket moves between them, and the order of the visits lights up.

1. This is a good run of the finished team, with the two questions from the start.
2. The coordinator writes the first ticket, and it asks help only for the late fee.
3. Help finds the page, adds a note, and gives the control back.
4. Now the coordinator writes the second ticket, and it goes to billing.
5. Billing finds the bill, but before it can pay, the run stops, and the customer must say yes.
6. After the yes, billing pays, and the coordinator writes the answer.
7. For the two questions, most runs needed ten calls to the model.

### 6. Each value has one owner

**Picture:** A tray of glass, the shared state, with solid blocks: question, ticket, notes, answer. Under it the owner of each block.

1. The agents do not talk to each other: they read and write one shared state.
2. Each value in it has one owner, and only the owner can write it.
3. The coordinator writes the ticket and the answer, and the workers add their notes.
4. What billing asks its tools, and what they send back, stays private, because nobody else needs it.
5. And the account number of the customer is not in the state, so no agent can change it.
6. Your own code passes this number with each run.

### 7. The ticket that asked for too much

**Picture:** The real ticket and the reply of billing. The approval stays dark. Five runs, one reached the approval.

1. So why was the payments table empty at the start? That was our first version of the team.
2. The coordinator wrote to billing: find the bill, and ask the user for approval.
3. Billing did what the ticket said, and it asked for a yes in a text.
4. But the real approval starts only when billing calls the payment tool, and it never did.
5. In our first test, only one of five runs reached the approval.
6. And one answer said that the payment was scheduled, although no payment existed.

### 8. One line helps, but it is no proof

**Picture:** The prompt with the new line. Ten runs: eight reach the approval. Then the check of the database.

1. Daniel adds one line to the prompts: the app asks for the yes, so never ask for it yourself.
2. After this change, eight of ten runs reached the approval.
3. In one of the other two, the answer again claimed a payment that did not exist.
4. So a better prompt helps, but it is not a proof.
5. After each run, let your code look into the payments table before it shows the answer.
6. Write each ticket only for the job of one agent, and leave the approval to the app.

### 9. A bill that does not exist

**Picture:** Coordinator and billing on one floor. The same ticket goes back and forth, and a counter runs. Then a solid wall stops it.

1. Next, a customer wants to pay a gas bill, but this customer has no gas bill.
2. Billing finds nothing, and the coordinator can send the same ticket again, and again.
3. The team uses LangGraph, a library that runs each visit to an agent as one step.
4. It has a limit too, but this limit is ten thousand and seven steps.
5. So Daniel sets his own limits for each question, and they are plain numbers in his code.
6. One worker gets at most two tickets, and all agents together get sixteen model calls.

### 10. What the limits cannot do

**Picture:** Ten runs of the gas bill as tiles: eight end alone, two end at a limit. Then the approval window with the wrong payee.

1. We ran this question ten times.
2. In eight runs, billing said that no gas bill exists, and the run ended.
3. In the other two, the limits in the code ended the run.
4. But a limit counts only steps, and it does not know if a bill is the right one.
5. In an earlier test, billing wanted to pay the power bill instead, in three of fifteen runs.
6. So the approval must show the name and the amount, and a person must read them.

### 11. The app restarts

**Picture:** A row of solid blocks: the saved steps of one run. The server goes away and comes back, and the run goes on at the same block.

1. A payment waits for the yes of the customer, and in this moment, the app restarts.
2. Is the payment lost? No, if your code saves the state after each step.
3. In LangGraph, a checkpointer does this, and it saves each run under a name, the thread id.
4. The new process asks for the same thread id, and it finds the run at the approval.
5. We tested ten restarts, and after the yes, each one made exactly one payment.
6. The step that waits starts again from its first line, so put only the approval into it.

### 12. What the team costs

**Picture:** Two rows of solid blocks for one simple question: the help agent alone with four calls, the team with six.

1. Does each question need the whole team? We asked only for the late fee, in two designs.
2. The help agent alone needed four calls to the model.
3. The team needed the same four, and two more for the coordinator.
4. One of them chose the worker, and the other one wrote the answer.
5. For a simple question, you pay for these two calls and get nothing back.

### 13. When do you need a team?

**Picture:** Three questions with an answer.

1. When do you need more than one agent? Ask three questions about your job.
2. Must one part read texts from outside, and another part move money or change data?
3. Then split them, and give each agent only its own tools.
4. Do different teams own the parts?
5. Then each team can own one agent, with its own tests.
6. Is it only one long job with steps that depend on each other?
7. Then stay with one agent, because each ticket can lose some information.

### 14. Dos and don’ts

**Picture:** Two columns, each line with its reason.

1. Four things help.
2. Give each value in the state one owner, because then you know who wrote it.
3. Write short tickets with the exact number of the bill, because the worker knows only the ticket.
4. Set your own limits, because the default can be thousands of steps.
5. Check the database after each run, because an answer can claim too much.
6. And do not do these three things.
7. Do not let an agent ask for the approval, because only your app can stop the payment.
8. Do not give an agent a tool that it does not need, because it can use it by mistake.
9. Do not build a team for one simple question, because each agent adds calls.

### 15. The whole picture, and your turn

**Picture:** The full team as solid blocks, with the state under it. Below, one task for the project of the viewer.

1. Now the same message from the start goes through the team.
2. The coordinator sends one ticket at a time, and only billing can pay.
3. The approval stops the run, the limits end a loop, and the checkpointer keeps each step.
4. At the end, the code finds one row in the payments table, and only then the customer reads: done.
5. Now open one agent of your own, or one automatic job.
6. Make a list of its tools, and mark each tool that it never needs.
7. Then take these tools away.
