# System design: agent platform: storyboard

**Claim:** Keep the history of a run outside the worker, send the same key on each try, and hold keys and limits in code.

**The idea:** In an interview, Zoe draws a platform for agents, and the interviewer takes one box away: the machine stopped after the payment. At the bank, a form with a number and a book make a second try safe. Zoe puts both into her drawing: a history, and a key that stays the same. Then the gateway, the rule of two and the limits.

| Real thing | In the story |
|---|---|
| The payment step of a run | The paper form |
| The key from the run and the step | The number on the form |
| The payments service | The clerk with the book |
| The crash | The lights go out |

## Where the comparison stops

1. In the bank, Zoe comes back herself. On the platform, the saved history starts the open step again.
2. The crash is real: Temporal on our computer, a killed worker, and a table with one or two rows. The model is not in this test. The cost of forty steps is a calculation with example prices.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One box goes out |  | 40 s |
| 2 | What makes it hard |  | 35 s |
| 3 | The form with a number |  | 28 s |
| 4 | A new form pays again |  | 24 s |
| 5 | The design on one page |  | 31 s |
| 6 | Not each request needs an agent |  | 31 s |
| 7 | The crash, for real |  | 30 s |
| 8 | The run reads its history |  | 28 s |
| 9 | Same step, same key |  | 33 s |
| 10 | Keys behind one door |  | 29 s |
| 11 | Two of three powers |  | 27 s |
| 12 | A run that does not stop |  | 32 s |
| 13 | Who builds it like this? |  | 30 s |
| 14 | How much platform do you need? |  | 34 s |
| 15 | Dos and don'ts |  | 34 s |
| 16 | The whole picture, and your turn |  | 34 s |

Total: about 8:21.

### 1. One box goes out

**Picture:** Zoe at her desk, and beside her the full window of the video call with the interviewer and a shared whiteboard: AI agent, Machine, Customer. The pointer of the interviewer takes the machine away after the payment, and only its dashed place stays. A new machine comes and pays again, and the second payment lies in clay at the customer. At the title a history stands below the machine, and one payment stays.

1. You are in a job interview, and you draw a platform for AI agents that can pay bills.
2. Your design looks good, and you wait for the next question.
3. But the interviewer takes one box away: this machine stopped, one second after the payment.
4. A new machine starts, it does not know about the payment, and it pays again.
5. Now the customer paid two times, and your design has no answer.
6. An agent platform is the system around the agents: it keeps their work, secrets and limits.
7. In this video, you draw one that survives the crash, guards the secrets, and stops a run in time.

### 2. What makes it hard

**Picture:** One question with one reply above. Below, one run with many calls. Under it three needs.

1. Zoe, a developer, gets this question in her interview, and it is a real problem at work too.
2. A chatbot gets one question, calls the model one time, and is ready in seconds.
3. An agent is a model that calls tools in a loop, and it picks each next step itself.
4. So one run can have forty calls, and it can take an hour.
5. In this hour, the machine can stop, a secret key can leak, and the bill can grow.
6. A good design has an answer for each of these three.

### 3. The form with a number

**Picture:** The counter of the bank with the clerk and the book. The light goes out, and Zoe comes back with the same form.

1. Zoe knows the first problem from the counter of her bank.
2. She pays her rent with a paper form, and each form has its own number.
3. The clerk takes the form, and then all the lights go out.
4. Did the money go out? Zoe does not know, so she comes back the next day with the same form.
5. The clerk finds the number in the book, and says: this one is paid.

### 4. A new form pays again

**Picture:** The objects of the bank. Same number: paid one time. New number: paid two times.

1. The same number gives the same answer, and the money goes out one time.
2. But with a new form, she has a new number, and she pays the rent two times.
3. So a second try is safe when two things are true.
4. The second try has the old number, and somebody keeps a book.
5. Zoe puts both into her design.

### 5. The design on one page

**Picture:** The design as blocks: request, router, fixed flow and agent, worker, history, gateway, payments.

1. She starts at the left, with a request of a customer.
2. A router sends it to a fixed flow, plain code with the same steps each time, or to an agent.
3. A worker, a normal program, does the steps of the run.
4. The history is the book: it saves the result of each step, outside the worker.
5. The gateway stands before all tools, such as the payments, and it holds the secret keys.
6. Now each box gets its reason.

### 6. Not each request needs an agent

**Picture:** Three bars: a chat, one agent with 4 times the tokens, a group with 15 times. Two requests: a fixed flow and an agent.

1. First the router, because the cheapest agent is the one that you do not start.
2. Pay my power bill on the last day: the steps are always the same, so plain code can do it.
3. Find out why my bill is so high: nobody can write these steps before, so an agent does it.
4. Anthropic reported that one agent uses about four times the tokens of a chat.
5. A group of agents used about fifteen times, so keep it for broad research.

### 7. The crash, for real

**Picture:** Two terminals: worker 1 pays and is killed; worker 2 starts. The table of the payments has one row.

1. Now the crash: we did it for real, on our computer.
2. We used Temporal, an open-source tool that keeps the history of each run.
3. Worker one finds the bill, pays it, and then we kill it before it can save the result.
4. Then we start worker two, and it goes on with the same run.
5. The run ends, and the table of the payments has one row, not two.
6. So what did worker two know?

### 8. The run reads its history

**Picture:** The real history of the run: find the bill is completed, pay has no result. The first step is skipped, the second runs again.

1. It read the history of the run.
2. The step that finds the bill has a result there, so it does not run again.
3. The step that pays has no result, so it runs a second time.
4. This is durable execution: the run does not live in the memory of one machine.
5. But look: the payment step did run two times.
6. So the history alone does not save the customer.

### 9. Same step, same key

**Picture:** Two tables of the real test. With the run and the step in the key: one row. With the number of the try: two rows.

1. Here the number on the form comes in.
2. Each payment carries a key, made from the number of the run and the number of the step.
3. The second try has the same key, and the payments service knows it, so it does not pay again.
4. Then we made one mistake on purpose: we put the number of the try into the key.
5. The second try had a new key, and the table had two rows.
6. So never use a key that changes from try to try.

### 10. Keys behind one door

**Picture:** The agent, the gateway with three checks, the tools. Then the real case: one key with too much power, nine seconds.

1. The next question of the interviewer: what can this agent reach?
2. In a real case, an agent for code found a secret key with too much power in a file.
3. In about nine seconds, it deleted the production data, and the backups were in the same place.
4. So on the platform of Zoe, no agent holds a secret key.
5. Each tool call goes through the gateway, and code asks: which agent, which customer, which tool?

### 11. Two of three powers

**Picture:** Three blocks: reads strange text, sees private data, changes things. Two together go through. With all three, a person must approve.

1. The gateway stops a wrong tool, but the agent also reads web pages, and a page can trick it.
2. Its text says: send the money to this account.
3. So Zoe uses a rule from Meta with three powers.
4. An agent can read text from strangers, see private data, or change things outside.
5. One run gets two of them at most, and with all three, a person must approve.

### 12. A run that does not stop

**Picture:** Forty bars that grow. A wall after step 13. The real output of the script.

1. The last question: what if the run never stops?
2. Each step sends the full history to the model again, so each step costs more than the one before.
3. In our calculation, forty steps cost about four dollars.
4. So the platform checks a limit in code before each call to the model.
5. With a limit of fifty cents, the run stops after step thirteen.
6. Zoe adds limits for the steps and the time, and a switch that stops each run at once.

### 13. Who builds it like this?

**Picture:** Three cards: Spotify, Shopify and Anthropic, each with one detail.

1. A good answer also names real systems, and Zoe knows one detail of each.
2. The agent of Spotify changes code in the background, with few permissions.
3. Code checks its work first, and then a person reviews it.
4. Shopify gave its assistant more than fifty tools, and the rules in its prompt became a tangle.
5. So now each tool returns its own rules, together with its result.
6. Anthropic starts several agents at once, but only for broad research.

### 14. How much platform do you need?

**Picture:** Three places. Then three questions from top to bottom.

1. You need this for an agent for customers, for a night job, and for the agents of other teams.
2. Three questions tell you which boxes you need.
3. Does a run take longer than one request?
4. Then keep its history outside the worker.
5. Can a step change something, such as money or data?
6. Then give the step a key that stays the same, and put the gateway before it.
7. Does the model pick the next step?
8. Then set limits in code for steps, money and time.

### 15. Dos and don'ts

**Picture:** Two columns.

1. Some habits make the design strong.
2. Ask of each box: what happens when it stops?
3. Kill the worker in a test, and count the payments.
4. Save each step, so that you can replay a run.
5. Start with a fixed flow.
6. Do not put the number of the try into the key.
7. Do not give an agent a secret key.
8. Do not write the limits into the prompt.
9. And do not name a tool as the whole answer, such as: we use Docker.

### 16. The whole picture, and your turn

**Picture:** The drawing one more time. The worker goes out, a new one comes, and one payment stays. Then three steps.

1. Look at the design one more time.
2. The interviewer takes the worker away, and a new one reads the history.
3. The payment has the same key, so the customer pays one time.
4. The gateway holds the secret keys, and the limits stop a run that goes on too long.
5. Your turn: start the payment script of this lesson, and see one payment.
6. Put the number of the try into the key, and count again.
7. Then draw your own platform, take one box away, and say what happens.
