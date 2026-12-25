# Build a multi-agent system: storyboard

**Claim:** Give the payment tool to one agent, and let your code hold the limits, the approval and the saved state.

**The idea:** Nina asks for a fee and a payment in one message. A coordinator sends one ticket to an agent that reads the docs, and one ticket to an agent that can pay. A repair company works in the same way: one dispatcher, one ticket for each technician, one job sheet, and a signature before a repair that costs money. Limits in code stop loops, and saved state keeps a payment that waits.

| Real thing | In the story |
|---|---|
| The coordinator | Sam, who takes the call and writes the tickets |
| The shared state | The job sheet |
| The help agent and the billing agent | The electrician and the plumber |
| The approval | Nina's signature before the new pipe |
| The visit limit | The house rule: no technician gets the same job more than twice |

## Where the comparison stops

1. A technician remembers the last visit. An agent knows only what the ticket and the state give it. Step 7 says it.
2. The restart and the saved state have no partner in the repair company. Steps 15 and 16 show them flat.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One message, two requests | Flat | 22 s |
| 2 | Only one agent can pay | Flat | 10 s |
| 3 | A team of three agents | Flat | 27 s |
| 4 | One run of the team | Flat | 20 s |
| 5 | A call to a repair company | 3D | 15 s |
| 6 | A signature for the new pipe | 3D and flat | 19 s |
| 7 | Each person has a partner in code | 3D and flat | 22 s |
| 8 | One owner for each key | Flat | 26 s |
| 9 | What stays out of the state | Flat | 26 s |
| 10 | A ticket that asks for too much | Flat | 24 s |
| 11 | One line in the prompt | Flat | 19 s |
| 12 | A bill that does not exist | Flat | 19 s |
| 13 | Your own limits in code | Flat | 16 s |
| 14 | No limit catches a wrong bill | Flat | 20 s |
| 15 | The app restarts at the stop | Flat | 25 s |
| 16 | Ten restarts, one payment each | Flat | 21 s |
| 17 | Two more calls for one question | Flat | 23 s |
| 18 | When a split pays off | Flat | 19 s |
| 19 | The whole team again | Flat and 3D | 24 s |
| 20 | Restart it on your Mac | Flat | 9 s |

Total: about 6:47.

### 1. One message, two requests

**Picture:** Nina's message; the two requests split; one agent holds the docs and the payment tool

1. Nina writes one message with two requests.
2. How much is the late fee?
3. And pay my power bill.
4. The first request needs the help docs.
5. The second one moves money.
6. If one agent does both jobs, then the agent that reads the docs also holds the tool that pays.
7. You do not want that.

### 2. Only one agent can pay

**Picture:** Three empty places for a team, one payment tool with a lock, one open question

1. So how do you build a small team where only one agent can pay, and no payment gets lost?
2. Keep that question in mind.

### 3. A team of three agents

**Picture:** The coordinator, help and billing come in at their words, then the stop before a payment

1. You build the team in LangGraph, a library that runs agents as a graph of steps.
2. Three agents share the work.
3. The coordinator reads Nina's message, and it writes one ticket at a time.
4. The help agent gets the ticket about the fee.
5. It can search the docs, and it cannot pay.
6. The billing agent gets the ticket about the bill.
7. Before each payment, the run stops, and Nina must say yes.

### 4. One run of the team

**Picture:** The two tickets with their results; ten model calls as cells

1. In one run on our test Mac, help answered thirty dollars, with its source.
2. Billing stopped at the power bill, and scheduled the payment after the yes.
3. Most runs of this question made ten model calls.
4. The reason for this split is permission.
5. Only one agent holds the payment tool.

### 5. A call to a repair company

**Picture:** Nina's kitchen with a dark lamp and a leak; Sam at the desk of the repair company writes a ticket

1. A repair company works with the same plan.
2. Nina calls, because a lamp is dark and a pipe leaks.
3. Sam takes the call at his desk.
4. He writes one work ticket, and he sends one technician.

### 6. A signature for the new pipe

**Picture:** The same kitchen: the lamp is on, the plumber waits; the job sheet grows at the right

1. The electrician repairs the lamp, and writes a note on the job sheet.
2. Sam reads the note, and then he sends the plumber.
3. A new pipe costs money, so the plumber stops and waits for Nina's signature.
4. A house rule also says that no technician gets the same job more than twice.

### 7. Each person has a partner in code

**Picture:** Sam, the job sheet, the technicians, the signature and the rule, each over its part in the software

1. Sam is your coordinator, and the job sheet is the shared state.
2. The two technicians are your two agents.
3. The signature is the yes before a payment.
4. The house rule is a limit in your code.
5. But a technician remembers the last visit.
6. An agent knows only what the ticket and the state give it.

### 8. One owner for each key

**Picture:** The table of the shared state with its owners; the private messages stay outside

1. The agents must know what the others did.
2. So they all read one shared state, a set of named values.
3. Each name is a key.
4. Each key has one owner.
5. The coordinator writes the ticket and the final answer.
6. Each worker adds one note, and then control goes back to the coordinator.
7. Billing keeps its own messages in a private place, and the coordinator never reads them.

### 9. What stays out of the state

**Picture:** The user id comes from the code; a question in a note goes into the answer

1. One value is not in the state at all: Nina's user id.
2. Your code passes it with each run, so no agent can change it.
3. Sharing also has a cost, because one agent's text becomes input for the next one.
4. In one run, billing ended its note with a question.
5. The coordinator then put that question into its answer.
6. Give every key one owner, and keep private notes private.

### 10. A ticket that asks for too much

**Picture:** The ticket, the chat text without the tool, one of five runs, the empty payments table

1. Our first coordinator wrote tickets that asked for too much.
2. One ticket told billing to present the payment to the user for approval.
3. So billing asked Nina for a yes in plain text, and it never called the payment tool.
4. Only one of five runs reached the real approval stop.
5. One answer even said that the payment was scheduled, and the payments table was empty.

### 11. One line in the prompt

**Picture:** The new prompt line; eight of ten runs; two rules

1. We added one line to each prompt.
2. The app asks for the yes, so never ask for one.
3. After that, eight of ten runs reached the stop.
4. Two rules follow.
5. Write each ticket for only that worker's job.
6. And check the payments table, not the answer.

### 12. A bill that does not exist

**Picture:** The same ticket goes to billing again and again; a counter with a question mark

1. Now Nina asks to pay her gas bill, but she has no gas bill.
2. Billing finds nothing and says so.
3. The coordinator can send the same ticket again, and then again.
4. Pause, and make a guess.
5. After how many steps does LangGraph stop such a loop by itself?

### 13. Your own limits in code

**Picture:** The default limit against the two limits of the lesson as lines of code

1. In the version of this lesson, the default limit is ten thousand and seven steps.
2. So you add your own limits in code.
3. One worker gets at most two tickets for a question.
4. The whole question gets at most sixteen model calls.

### 14. No limit catches a wrong bill

**Picture:** Ten runs as cells; then the approval with a wrong payee

1. In eight of ten runs, billing said that no such bill exists, and the run ended.
2. Our limits ended the other two.
3. But no limit catches a wrong bill.
4. In three of fifteen earlier runs, billing asked to pay the power bill instead.
5. So Nina must read the name before she says yes.

### 15. The app restarts at the stop

**Picture:** The run stops, the process goes away, the saved file stays, a new process finds the stop

1. Nina wants to pay her water bill, and the run waits for her yes.
2. At that moment, the app restarts.
3. Is the payment lost?
4. The payment still waits, if your code saves the state after each step.
5. LangGraph calls this part a checkpointer.
6. It stores each run under a name, the thread id.
7. With the same thread id, the new process finds the same stop.

### 16. Ten restarts, one payment each

**Picture:** Ten tries as cells, each with one payment; the approval step stands alone

1. We tested this restart.
2. In ten of ten tries that reached the stop, the payment still waited.
3. After the yes, each try made exactly one payment.
4. Keep the approval in a step of its own.
5. After a restart, LangGraph runs that step again from its first line.
6. So nothing else must happen in it.

### 17. Two more calls for one question

**Picture:** Four calls against four and two calls

1. Does every question need the team?
2. We asked only for the late fee, in two designs.
3. The help agent alone needed four model calls.
4. The team needed the same four, and two more.
5. The coordinator used one to choose the worker, and one to write the answer.
6. For one question about the docs, those two calls buy nothing.

### 18. When a split pays off

**Picture:** Three reasons; then a tool goes away from an agent that never needs it

1. So a split does not save calls.
2. It pays off when agents need different permissions, or when different teams own them.
3. It also helps when one agent has too many tools.
4. Find one agent in your own code with a tool that it never needs.
5. Take it away.

### 19. The whole team again

**Picture:** The team map returns and each rule gets its place

1. How do you build a team where only one agent can pay?
2. You give the payment tool to one agent, and you let the app ask for the yes.
3. Give each shared key one owner.
4. Keep each ticket narrow.
5. Put your own limits in code.
6. Save the state, so a restart loses nothing.
7. And trust the payments table, not the answer.

### 20. Restart it on your Mac

**Picture:** Three actions of the lab as cards in a row

1. Now go to the lab on the page.
2. Stop the app while a payment waits, start it again, and say yes.
