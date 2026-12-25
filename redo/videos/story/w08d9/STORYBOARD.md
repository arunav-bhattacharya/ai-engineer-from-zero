# LangGraph hands-on: state, streaming, approvals: storyboard

**Claim:** Save the chat after each step, stop before the payment, and pay only in the node after the stop.

**The idea:** Rosa asks an agent to pay a bill, and a restart loses her request. A city office does not lose a file: each desk adds a page, a clerk keeps a copy, and the boss signs before the next desk pays. LangGraph does the same with the state, the checkpointer and the stop.

| Real thing | In the story |
|---|---|
| The state | The file with a number |
| A node | A desk that adds a page |
| The checkpointer | The clerk who copies the file |
| The thread | The number of the file |
| The stop for a yes | The file waits for the signature |

## Where the comparison stops

1. A real clerk continues where the work stopped. The graph starts the node again from its first line. The video says this in a step of its own.
2. The counts are the runs of the page on one test Mac.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Her request is gone | Flat | 25 s |
| 2 | The chat lives in memory | Flat | 24 s |
| 3 | The same restart, two versions | Flat | 26 s |
| 4 | A file in the city office | 3D | 31 s |
| 5 | State, nodes and edges | Flat | 21 s |
| 6 | The five nodes for Rosa | Flat | 16 s |
| 7 | Only the loop moves | Flat | 12 s |
| 8 | A copy after each step | Flat | 19 s |
| 9 | Memory, file or database | Flat | 13 s |
| 10 | Copies stay, and steps choose | Flat | 22 s |
| 11 | The stop before the payment | Flat | 19 s |
| 12 | Again from the first line | Flat | 18 s |
| 13 | A clerk who forgets the night | 3D | 24 s |
| 14 | Forty tries with a restart | Flat | 20 s |
| 15 | Drafts that go away | Flat | 23 s |
| 16 | A run needs a limit | Flat | 19 s |
| 17 | What the graph hides | Flat | 33 s |
| 18 | Read the trace | Flat | 15 s |
| 19 | Rosa pays one time | Flat | 30 s |

Total: about 6:49.

### 1. Her request is gone

**Picture:** Rosa and the bill agent. The agent waits for her yes. The server restarts, and the chat is empty.

1. Rosa asks the bill agent to pay her power bill.
2. The agent stops, and it waits for her yes.
3. In that moment, the server restarts.
4. The chat was only in memory.
5. So her request is gone, and nobody tells her.
6. How does an agent keep a waiting payment through a restart, and then pay it exactly one time?
7. Keep that question in mind.

### 2. The chat lives in memory

**Picture:** The loop with its list in memory. The process ends, the list goes. Three hard things.

1. The agent of today is a loop in Python, and the chat is a list in its memory.
2. When the process ends, the list ends with it.
3. Three things are hard to add to such a loop.
4. The chat must survive a restart.
5. A stop must wait for a person, for minutes or for days.
6. And the screen must show each step.

### 3. The same restart, two versions

**Picture:** The loop and the graph after the restart: 0 messages against 6 messages and the open question.

1. Lang Graph is a Python library for these three things.
2. It runs an agent as a graph, which means steps, and rules for the next step.
3. We stopped both versions while the payment of Rosa waited, and we started them again.
4. The loop came back with nothing.
5. The graph came back with the chat, and it still waited for her yes.
6. A chat in memory goes away with the process.

### 4. A file in the city office

**Picture:** A city office with three desks and a copier. The file goes from desk to desk, with a copy after each desk.

1. Rosa knows a better way from the city office.
2. She asks for a permit, and her request goes into a file with a number.
3. The file goes from desk to desk, and each desk adds a page.
4. After each desk, a clerk copies the file and keeps the copy.
5. At the last desk, the boss must sign, so the file waits.
6. If the office closes for the night, the copy is still there in the morning.
7. A graph does the same with a chat.

### 5. State, nodes and edges

**Picture:** The state as a sheet that goes along, the nodes as steps, the edges as rules.

1. A graph has three parts.
2. The first is the state, the data that all steps share.
3. It holds the messages and the yes of Rosa.
4. The second is the nodes.
5. A node is one step, and it is a plain function.
6. The third is the edges, the rules that say which node runs next.

### 6. The five nodes for Rosa

**Picture:** The graph of the page: route, agent, tools, approve, check.

1. For Rosa, the first node puts a label on her message.
2. The agent node calls the model.
3. The tools node runs what the model asks for.
4. The approve node waits for a person.
5. The last node checks the reply.

### 7. Only the loop moves

**Picture:** What stays and what moves. The code of the approve node returns only one key.

1. The prompts, the tools and the checks stay the same.
2. Only the loop moves into the graph.
3. A node returns only its change, and an edge picks the next node.

### 8. A copy after each step

**Picture:** The checkpointer keeps a copy after each node, under the name of the thread. Rosa sends only a new message.

1. After each step, a part of Lang Graph saves the state.
2. This part is the checkpointer.
3. It saves under a name for the conversation, and that conversation is called a thread.
4. When Rosa writes again, your code sends only her new message.
5. Lang Graph loads the rest.

### 9. Memory, file or database

**Picture:** The three savers in a table: what stays after a restart, and for whom.

1. Where does it save?
2. In memory, for a first try, and then a restart still loses everything.
3. In a file, for development.
4. Or in a Postgres database, for real customers.

### 10. Copies stay, and steps choose

**Picture:** The pile of old copies. The first node reads only the new message: Yes gets a greeting.

1. Nothing removes the old copies, so you must delete them yourself.
2. And a step can read less than the full thread.
3. The first node reads only the new message.
4. In one run, a bare "yes" got a greeting, and "yes, pay it" went the right way.
5. Use memory for a first try, and a database for customers.

### 11. The stop before the payment

**Picture:** The graph stops at approve. The server restarts. The thread waits at the same node. Where does it continue?

1. Now the agent wants to pay.
2. The graph goes to the approve node, and one call stops it there.
3. The server restarts, and the thread still waits at the same node.
4. Pause, and make a guess.
5. Rosa says yes.
6. Where does the approve node continue?

### 12. Again from the first line

**Picture:** The code of the approve node. The marker jumps to the first line. The payment is in another node.

1. It starts again from its first line.
2. Lang Graph does not remember the place inside a node.
3. So if the node pays before the stop, it can pay two times.
4. The approve node only reads and asks.
5. The payment comes later, in the tools node.

### 13. A clerk who forgets the night

**Picture:** The city office again. The clerk starts the file again. The boss signs, and the next desk pays.

1. A real clerk knows in the morning what is already done.
2. But think of a clerk who forgets the night, and starts the file again from the top.
3. If this clerk pays first and then asks the boss, the money goes out two times.
4. So this desk only reads the file, and asks for the signature.
5. The boss signs, and only then the next desk pays.

### 14. Forty tries with a restart

**Picture:** The table of the page: 20 of 20 with a yes, 20 of 20 with a no.

1. We tested this with a restart in the middle.
2. With a yes, twenty of twenty tries left exactly one payment.
3. With a no, twenty of twenty left none.
4. And a yes in the chat is not the approval.
5. Only the stop in code is.
6. Change nothing before the stop.

### 15. Drafts that go away

**Picture:** Rosa reads a draft, and the check replaces it. 22 drafts, 7 replaced. Progress first, text after the check.

1. Rosa sees the words while the model writes them.
2. But this has a risk.
3. After the model, a last node checks the reply, and it can replace it.
4. In our run, it replaced seven of twenty-two drafts.
5. The better way is to show her the progress first, such as the name of each step.
6. Send the text only after the check.

### 16. A run needs a limit

**Picture:** The step limit on a scale: 9 used, 14 set, the default is 10,007.

1. The second risk is a run that does not end.
2. Lang Graph has a limit on steps, but the default is more than ten thousand.
3. The lab uses fourteen, and a question with two parts took nine.
4. Show progress, send only checked text, and set your own step limit on each run.

### 17. What the graph hides

**Picture:** The gains, the hidden history, and the smaller model in the check: 18 of 22 against 7 of 22.

1. The graph gives Rosa a chat that survives, and a payment that waits.
2. It also hides some things from you.
3. The full history goes to the model on each turn, and nothing makes it shorter.
4. The graph also hid a mistake of ours.
5. The agent used one model, and the check used a smaller one, because that was the default.
6. With the smaller model, the check replaced eighteen of twenty-two drafts.
7. With the same model in both places, it replaced seven.
8. The code now uses one model for both.

### 18. Read the trace

**Picture:** The trace file: one line for each node.

1. How do you find such a fault?
2. Read the trace.
3. It is a file that shows what each node returned.
4. A framework does work for you, so read the trace to see what it did.

### 19. Rosa pays one time

**Picture:** Rosa with her payment. The list of what to do, then the lab.

1. The payment of Rosa survives because the graph saves its state after each step.
2. It runs one time because the payment comes after the stop, in another node.
3. Save threads in a database when you have customers.
4. Change nothing before a stop.
5. Show progress, and send only checked text.
6. And set your own step limit.
7. Now go to the lab on the page.
8. Ask for a payment, stop the program at the approval, and start it again.
