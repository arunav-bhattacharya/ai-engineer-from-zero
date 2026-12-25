# System design: agent platform: storyboard

**Claim:** Save each step of a run, and send the same key when a payment step runs again, so the customer pays one time.

**The idea:** An agent pays a bill, the machine crashes, and the agent starts again. Zoe knows a safe second try from her bank: each paper form has a number. When the lights go out, she comes back with the same form, and the clerk finds the number in the book. The platform does the same with a key. Around it, Zoe puts a gateway for the tools and limits in code.

| Real thing | In the story |
|---|---|
| The payment step of a run | The paper form |
| The key from the run and the step | The number of the form |
| The payments service | The clerk with the book |
| The crash | The lights go out |
| The number of the try in the key | A new form with a new number |

## Where the comparison stops

1. In the bank, Zoe comes back herself. On the platform, the saved history starts the open step again.
2. The gateway, the limits and the real systems have no partner in the bank. They are flat.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Paid, and then a crash | Flat | 28 s |
| 2 | A run is not a chat | Flat | 18 s |
| 3 | What a run needs | Flat | 27 s |
| 4 | Does this need an agent? | Flat | 24 s |
| 5 | Four times, fifteen times | Flat | 29 s |
| 6 | The run reads its history | Flat | 30 s |
| 7 | Same step, same key | Flat | 19 s |
| 8 | The form with a number | 3D | 27 s |
| 9 | The number is the key | 3D and flat | 24 s |
| 10 | The try is not in the key | Flat | 12 s |
| 11 | Nine seconds | Flat | 18 s |
| 12 | One front door for all tools | Flat | 14 s |
| 13 | Two of three powers | Flat | 25 s |
| 14 | The run that does not stop | Flat | 21 s |
| 15 | Each step costs more | Flat | 23 s |
| 16 | Real systems, the same choices | Flat | 32 s |
| 17 | How it never charges twice | Flat | 27 s |

Total: about 6:36.

### 1. Paid, and then a crash

**Picture:** Zoe in the interview, the agent that pays, the machine that stops, and the second start.

1. Zoe is in her next design round.
2. The interviewer wants a platform that runs AI agents, and one of the agents pays bills.
3. The agent sends a payment, and the payment goes through.
4. A moment later, the machine crashes, before it saves the result.
5. Then the agent starts again.
6. It does not know that the customer already paid.
7. How does Zoe build a platform that never charges twice?
8. Keep that question in mind.

### 2. A run is not a chat

**Picture:** A chat with one question and one reply above, a run with many calls below.

1. A chatbot gets one question, and it sends one reply.
2. An agent is a model that calls tools in a loop, and it picks each next step itself.
3. So one run can make many calls, and it can last for minutes.
4. It can also move money.

### 3. What a run needs

**Picture:** Five needs of a platform come one by one, and the usual short answer that is not enough.

1. So Zoe needs a safe place for the state of a run.
2. Code from an agent needs a closed box to run in.
3. She also needs limits for tools and money, a record of each run, and walls between customers.
4. The usual mistake is to say "we use Docker" and stop.
5. Say what can go wrong, and who can cause it.
6. A run is long, it has state, and it can act.

### 4. Does this need an agent?

**Picture:** A fixed path in code at the left, and a model that picks its own path at the right.

1. Now a request arrives: pay my power bill on the due date.
2. Does this need an agent?
3. No.
4. The path is known, so plain code can do it.
5. In a workflow, the model works inside steps that you wrote.
6. In an agent, the model chooses the steps.
7. Zoe keeps the agent for tasks where nobody can write the path in advance.

### 5. Four times, fifteen times

**Picture:** Bars with the tokens of a chat, of one agent and of a group of agents.

1. Cost is the second reason.
2. Anthropic reported that one agent uses about four times the tokens of a chat.
3. Tokens are the small pieces of text that you pay for.
4. A group of agents used about fifteen times the tokens.
5. Such a group can pay for broad research, where many searches run at once.
6. For a payment, one agent is enough, and often you need none.
7. Use a fixed flow first, and an agent only where it pays.

### 6. The run reads its history

**Picture:** A list of saved steps. After the crash, the finished steps are skipped, and one step is open.

1. Now we return to the crash.
2. The payment went through, but the result is lost.
3. Pause, and make a guess.
4. What stops a second charge when the agent starts again?
5. A rule in the prompt cannot do it.
6. Two things work together.
7. First, each run is a durable workflow, which saves its progress step by step.
8. Temporal is an open-source tool for this.
9. After the crash, the run reads its history, and it skips each finished step.

### 7. Same step, same key

**Picture:** The first try and the second try send one key to the payments service.

1. But the payment step has no saved result, so it runs again.
2. Here the second thing helps.
3. Each payment carries a key, made from the run and the step.
4. The second try sends the same key.
5. The payments service knows this key, so it returns the first result.

### 8. The form with a number

**Picture:** The counter of the bank with the clerk and the book. The light goes out, and Zoe comes back with the same form.

1. Zoe knows a safe second try from the counter of her bank.
2. She pays her rent with a paper form, and each form has its own number.
3. The clerk takes the form, and then all the lights go out.
4. Did the money go out?
5. Zoe does not know, so she comes back the next day with the same form.
6. The clerk finds the number in the book, and says: this one is paid.

### 9. The number is the key

**Picture:** The objects of the bank above, the parts of the platform below.

1. The form of Zoe is the payment step, and its number is the key.
2. The clerk with the book is the payments service.
3. The moment without light is the crash.
4. The same number gives the same answer, and the money goes out one time.
5. But if Zoe takes a new form, it has a new number.
6. Then she pays the rent two times.

### 10. The try is not in the key

**Picture:** Two keys side by side: with and without the number of the try, and the payments in the store.

1. The number of the try must never be a part of the key.
2. In our test, that one change made two payments.
3. Same step, same key, one charge.

### 11. Nine seconds

**Picture:** The agent, the key with too much power, and the production volume with its backups.

1. One payment is safe now.
2. But what else can this agent reach?
3. In a real case, a coding agent found a key with too much power in an unrelated file.
4. It deleted a production volume in about nine seconds, and the backups were on the same volume.

### 12. One front door for all tools

**Picture:** The agents at the left, the gateway with its three checks, and the tools at the right.

1. So Zoe's agents never hold real keys.
2. Each tool call goes through a gateway, one front door for all tools.
3. The gateway checks which agent calls, for which customer, and which tools it may use.

### 13. Two of three powers

**Picture:** Three powers in a row, a session with two of them, and a person for all three.

1. A web page can also hide an instruction for the agent.
2. So Zoe uses a rule from Meta with three powers.
3. An agent can read text that nobody trusts, see private data, or change things outside.
4. One session gets two of these at most.
5. If it needs all three, a person approves the risky steps.
6. Give an agent only the access that its task needs.

### 14. The run that does not stop

**Picture:** The same call again and again, and the limits in code before each call.

1. Now a run does not stop.
2. It calls the same tool again and again.
3. What ends it?
4. Zoe puts the limits in code, and the code checks them before each model call.
5. She limits the steps, the dollars and the time.
6. And she adds a switch that stops a run at once.

### 15. Each step costs more

**Picture:** Forty bars that grow, and the line of fifty cents after step thirteen.

1. The money grows fast, because the model has no memory.
2. Each step sends the full history again.
3. In our example, a run of forty steps costs about four dollars.
4. A cap of fifty cents stops it after step thirteen.
5. She also records each step, to replay a run later.
6. Check the budget in code, before you call the model.

### 16. Real systems, the same choices

**Picture:** Three cards: Spotify, Shopify and Anthropic, each with one detail.

1. Zoe names systems that made the same choices.
2. Spotify has an agent that changes code in the background.
3. It runs with few permissions, and code checks its work before a person reviews it.
4. Shopify gave its assistant more than fifty tools, and the rules in its prompt became a tangle.
5. The repair was to send each piece of guidance together with the tool result.
6. Anthropic uses several agents at once, but only for broad research.
7. Know one or two details of each system, because the interviewer asks.

### 17. How it never charges twice

**Picture:** The run, the key and one payment, then the other rules, and the practice.

1. How does Zoe's platform never charge twice?
2. It saves each step, and it sends the same key when a payment step runs again.
3. Use a fixed flow when the path is known.
4. Keep real keys away from the agent.
5. And let code hold the limits for steps, money and time.
6. Now go to the practice with the payment key on the page.
7. Break the key on purpose, and count the payments.
