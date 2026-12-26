# LangGraph hands-on: state, streaming, approvals: storyboard

**Claim:** Save the state after each step, stop before the payment, and pay only in the node after the stop.

**The idea:** Daniel is the developer of an agent that pays bills. A restart loses the request of Rosa while the agent waits for her yes. The comparison comes one time, near the start: a file that goes from desk to desk in a city office, a clerk who copies it, and a boss who signs. After it, the story is only the work of Daniel: one node, the graph, the saved thread, the stop, the trap of two payments, the test, the draft, the limit and the trace.

| Real thing | In the story |
|---|---|
| The state | The file |
| A node | A desk that adds one page |
| An edge | The way to the next desk |
| The checkpointer | The clerk who makes the copies |
| The thread id | The number of the file |

## Where the comparison stops

1. A clerk continues where the work stopped. A graph starts the node again from its first line. Step 10 says it.
2. The counts of steps 12, 13 and 14 are the runs of the page on one test Mac.
3. The run with two payments is a small graph with no model, langgraph 1.3.3.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A yes that comes too late |  | 38 s |
| 2 | The chat is a list |  | 32 s |
| 3 | A file in the city office |  | 28 s |
| 4 | The office in your code |  | 32 s |
| 5 | One node, one change |  | 29 s |
| 6 | The request goes through the graph |  | 40 s |
| 7 | A copy after each step |  | 30 s |
| 8 | Memory or a file |  | 28 s |
| 9 | Stop for a person |  | 30 s |
| 10 | The trap: two payments |  | 36 s |
| 11 | Ask in one node, pay in the next |  | 36 s |
| 12 | Test the restart |  | 36 s |
| 13 | Do not show a draft |  | 33 s |
| 14 | A limit and a trace |  | 42 s |
| 15 | Do you need a graph? |  | 36 s |
| 16 | Dos and don’ts |  | 38 s |
| 17 | The whole picture, and your turn |  | 34 s |

Total: about 9:38.

### 1. A yes that comes too late

**Picture:** The payment of Rosa is a solid block in a glass box, the memory of the server. The server restarts, the glass goes, and the block falls. Then her yes gets only a hello. At the end the block stands in a new box, a saved thread.

1. Rosa asks the agent in her bill app: pay my power bill.
2. An agent is an AI model that can use tools. It finds the bill, and it waits for her yes.
3. In that moment, the server restarts.
4. Her request was only in the memory of the server, so it is gone.
5. Rosa says yes, and the agent only says hello. Her bill stays open.
6. LangGraph is a library that saves the work of an agent after each step.
7. In this video, you see how to build such an agent, how it waits, and how it pays one time.

### 2. The chat is a list

**Picture:** Daniel, the issue on GitHub, and the loop in the editor with its list.

1. Daniel is a developer, and this agent is his code.
2. The issue on GitHub says: a customer said yes after a deploy, and nothing was paid.
3. He opens the code, and he finds a loop and a list.
4. The list holds the messages, and the loop calls the model again and again.
5. Python keeps this list in memory, so it ends when the process ends.
6. His loop needs two new things: it must save its work, and its wait must survive a restart.

### 3. A file in the city office

**Picture:** The city office with three desks, the copier and the boss. The file of the permit goes from desk to desk.

1. A city office saves its work too, and it can wait for days.
2. A person asks for a permit, and the request goes into a file with a number.
3. The file goes from desk to desk, and each desk adds one page.
4. After each desk, a clerk makes a copy of the file.
5. The last desk needs the signature of the boss, so the file stays there until the boss signs.

### 4. The office in your code

**Picture:** Five rows: the thing of the office at the left, the name in LangGraph at the right.

1. LangGraph has a name for each of these things.
2. The file is the state: the data that all steps share.
3. A desk is a node: one step, and you write it as a function.
4. The way to the next desk is an edge: a rule that picks the next node.
5. The clerk with the copies is the checkpointer.
6. The number of the file is the thread id: one thread is one chat.
7. Nodes and edges together are the graph.

### 5. One node, one change

**Picture:** The code of the approve node, and the state as a glass box with three blocks. Only one block changes.

1. Start with the smallest part, one node.
2. It is a normal Python function: the state goes in, and a small change comes out.
3. Look at the state of the chat with Rosa.
4. It has the messages, a label for the type of question, and a field with the name approved.
5. This node returns only one field: approved is true.
6. LangGraph puts this one field into the state, and the messages stay as they are.

### 6. The request goes through the graph

**Picture:** Five solid blocks: route, agent, tools, approve, check. A small block, the request, goes from one to the next.

1. Now follow the request of Rosa. The agent has five nodes.
2. The first node, route, puts a label on it: this is about her account.
3. The second node, agent, calls the model, and the model asks for a search of her bills.
4. The third node, tools, does this search, and the result goes back to the model.
5. Now the model asks for the payment. This needs a person, so the edge goes to approve.
6. After her yes, the node tools pays. The last node, check, tests the reply before Rosa gets it.
7. Daniel keeps his prompts and his tools: only the loop is new.

### 7. A copy after each step

**Picture:** The glass box of the server at the left, the glass box of the thread at the right with one block for each step. The server goes, the thread stays.

1. Where is the request when the server restarts?
2. After each node, the checkpointer saves a copy of the state. This copy is a checkpoint.
3. Here are the copies of one thread, after route, agent, tools, and agent again.
4. Now the server stops, and its memory is empty.
5. The new server gets the same thread id, and it loads the last copy.
6. So the chat is back, and the graph knows that approve is the next node.

### 8. Memory or a file

**Picture:** The terminal with two real runs: in memory and in a file. Under it three choices.

1. But the copies help only if they are in a safe place.
2. Daniel tests two places, and he starts the program again each time.
3. With the copies in memory, the new program finds zero messages.
4. With the copies in a file, it finds four, and it asks for the yes again.
5. A file is good on your own computer.
6. For real customers, use a database, such as Postgres.

### 9. Stop for a person

**Picture:** The approve node in the editor, the phone of Rosa, and the line that continues the thread.

1. How does the graph wait for Rosa?
2. The approve node calls one function: interrupt.
3. The graph stops there, its state is saved, and the question goes to the app.
4. Rosa sees the bill and the amount, and she can answer now or in two days.
5. When she taps yes, the app sends her answer to the same thread.
6. Now interrupt gives this yes back to the node, and the graph goes on, also on a new server.

### 10. The trap: two payments

**Picture:** A node with a payment line before the stop. The terminal shows two payments for one bill.

1. This design has a trap, and you must know it.
2. Think of a node that pays first, and then asks for the yes.
3. Rosa says yes. Which line of the node runs next?
4. Not the line after the stop: the whole node starts again from its first line.
5. The checkpoint keeps the state, but it does not keep the place inside a function.
6. So the first line pays again, then interrupt gives the yes back, and the node ends.
7. This is a real run: one bill, one yes, and two payments.

### 11. Ask in one node, pay in the next

**Picture:** Two solid blocks, approve and tools. The yes goes through approve twice, the money block comes out of tools one time.

1. The repair is small: the stop and the payment go into two nodes.
2. Approve only reads the bill and asks, so it can run two times and nothing bad happens.
3. Its result, approved, goes into the state.
4. The node tools comes after it, and it pays only if approved is true.
5. The same test again: approve starts two times, and the bill is paid one time.
6. And if the server stops inside tools? The payment tool first looks if the bill is still open.
7. The rule is short: change nothing before the stop.

### 12. Test the restart

**Picture:** The table of the test: twenty tries with yes, twenty with no. Then the chat with a yes that is not the approval.

1. Daniel does not trust one good run, so he writes a test.
2. Each try asks for the payment, stops the program, starts it again, and gives an answer.
3. Twenty tries say yes, and each one leaves exactly one payment.
4. Twenty tries say no, and no money moves.
5. The test reads the payments in the database, not the words of the chat.
6. In some tries, the model also asked in the chat: do you confirm this payment?
7. A yes to that question is only text. The money goes only after the stop in the code.

### 13. Do not show a draft

**Picture:** The phone with a draft that the check replaces. Then the same phone with the names of the steps.

1. Rosa must also see that the agent works, because a run can take some seconds.
2. LangGraph can send each word to the app while the model writes it.
3. But these words are a draft, and the check node can still replace them.
4. In our test, it replaced seven of twenty-two drafts.
5. So Rosa reads an answer, and then it changes in front of her.
6. Show her the steps first, such as: I look for your bill.
7. Then show the text that passed the check.

### 14. A limit and a trace

**Picture:** The default limit against the limit of the lab, and the trace file with one line for each node.

1. A saved graph can still surprise you, so add a limit and a trace.
2. First, a model can ask for tools again and again, and each step costs time and money.
3. LangGraph has a limit, but the default is more than ten thousand steps.
4. One step is one run of a node. A long question took nine, so Daniel sets the limit to fourteen.
5. Second, a library hides work from you, so write a trace: one line for each node.
6. This is how we found a mistake: the check node used a small model, and nobody saw it.
7. The small model replaced eighteen of twenty-two drafts, and the larger one only seven.

### 15. Do you need a graph?

**Picture:** Three questions, top to bottom, each with an example and a choice.

1. When do you use a graph like this? Ask three questions.
2. Does one call to the model give the answer, as in a summary? Then write a function.
3. Does the agent finish in one request, and nobody must say yes? Then a simple loop is enough.
4. Must the chat survive a restart, or must a person say yes first?
5. Then use a graph with a database, for example for payments, refunds or a change in production.
6. Does your team already have a workflow tool, such as Temporal? It can also keep such a wait.

### 16. Dos and don’ts

**Picture:** Two columns with four rows each.

1. Now some dos and don'ts.
2. Do keep the threads of your customers in a database.
3. Do put each payment, email or delete in a node after the stop.
4. Do test it: stop the program at the approval, and start it again.
5. Do set your own limit for the steps.
6. Do not change anything before the stop in a node.
7. Do not take a yes in the chat as an approval.
8. Do not show a draft as the answer.
9. And do not keep old copies forever: delete them with a job that runs each night.

### 17. The whole picture, and your turn

**Picture:** The graph with the request, the thread in the glass box, the yes, and one payment. Then three tasks.

1. Look at the request of Rosa one more time.
2. It goes from node to node, and a copy goes into her thread after each one.
3. At approve, the graph stops, and a restart changes nothing.
4. Her yes goes to the same thread, and the next node pays one time.
5. Daniel merges the change, and he closes the issue.
6. Now it is your turn: ask the agent of the lab for a payment, and stop it at the approval.
7. Start it again, say yes, and count the payments.
