# A2A: agents talking to agents (with Google ADK): storyboard

**Claim:** Give work to the agent of another team as a task that you follow: read its card, check each token, and share only what the card promises.

**The idea:** Daniel is the developer of a team of agents in a bill app. The help agent moves to the server of another team, and his import breaks. The comparison comes one time, near the start: a drill gives a result at once, and a plumber takes a job with a number and asks a question. After it, the story is only the work of Daniel: the card, the first message, the states of a task, the new import, his own server, the token and the timeout.

| Real thing | In the story |
|---|---|
| A tool over MCP | The drill |
| The agent of another team | The plumber |
| The Agent Card | His business card |
| The task with its id | The job with its number |
| Input required | His question about the tiles |

## Where the comparison stops

1. A plumber remembers your last job. A remote agent knows only what its task holds. Step 4 says it.
2. The address of the help agent and the task id are examples of the page.
3. The double work after a timeout is a real test of the page, with a time limit of half a second.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The agent that moved away |  | 42 s |
| 2 | One import, and nothing behind it |  | 33 s |
| 3 | A drill, or a plumber |  | 32 s |
| 4 | The plumber in your code |  | 37 s |
| 5 | Read the Agent Card |  | 40 s |
| 6 | Send a message, get a task |  | 31 s |
| 7 | The life of a task |  | 43 s |
| 8 | Ways to wait |  | 37 s |
| 9 | One import changes |  | 33 s |
| 10 | The server around the agent |  | 33 s |
| 11 | Share only what the card promises |  | 38 s |
| 12 | The card does not check anything |  | 29 s |
| 13 | The work goes on |  | 32 s |
| 14 | Is a repeat safe? |  | 39 s |
| 15 | Do you need A2A? |  | 35 s |
| 16 | Dos and don’ts |  | 45 s |
| 17 | The whole picture, and your turn |  | 39 s |

Total: about 10:19.

### 1. The agent that moved away

**Picture:** Kate in the park with the chat of her bill app. Behind the scene, two servers: the help agent moves to the server of another team, its place in the app is switched off, and the question stops there. At the end, A2A joins the two servers, and the question arrives.

1. Kate asks the chat of her bill app: is there a fee for a debit card?
2. The app has a help agent for this: a program with an AI model that reads the help pages.
3. But last night, another team moved this agent to its own server.
4. Your app cannot call it like a function any more, so this part of the chat is switched off.
5. Kate only reads: the help service is not available.
6. A2A means agent to agent: an open standard, so that one agent can give work to another.
7. In this video, you see how to find such an agent, follow its work, and share your own agent.

### 2. One import, and nothing behind it

**Picture:** Daniel, the issue on GitHub, and the import in the editor. The other team gives him only an address.

1. Daniel is the developer of the chat in this app.
2. One agent, the coordinator, reads each question and gives it to the agent that knows it.
3. This morning, the issue on GitHub says: questions about fees get no answer.
4. He opens the code: the import of the help agent is switched off, because its folder is gone.
5. The other team gives him only a web address.
6. So he has three questions: what can he ask, how does he log in, and how long does it take?

### 3. A drill, or a plumber

**Picture:** A bathroom. First the drill makes a hole at once. Then the plumber comes with a card, gives the job a number, and asks about the tiles.

1. Think of the work in a new bathroom.
2. A drill is a tool: you press the button, and the hole is there at once.
3. For the pipes, you call a plumber, and you read his business card first.
4. He gives your job a number, and the work takes days.
5. You do not see each part of it, but you can ask for the state of the job.
6. And in the middle, he asks you: do you want white tiles or green tiles?

### 4. The plumber in your code

**Picture:** Five rows: the bathroom at the left, the word of the standard at the right.

1. Each part of this has a name in your code.
2. The drill is a tool, for example over MCP, the standard for tools: a function with a quick result.
3. The plumber is the agent of another team, and A2A is the standard for a talk with it.
4. His business card is the Agent Card.
5. The job with its number is a task with an id.
6. His question about the tiles is a state of the task: input required.
7. One thing is different: a plumber remembers your last job, but the agent knows only this task.

### 5. Read the Agent Card

**Picture:** The terminal with curl and the card. Three solid blocks come out of it: what it can do, where to call it, how to log in.

1. The first step is the card, and it costs one request.
2. The Agent Card is a small file, and it is always at the same path on the server.
3. Daniel gets it with curl, a program that calls a web address.
4. The skills say what the agent can do: it answers questions about the rules of bill payments.
5. The interface says where to call it, and which version of A2A it speaks.
6. The security part says how to log in: with a token, a secret text in each request.
7. The other team gave him this token. Only one question is open: how long does it take?

### 6. Send a message, get a task

**Picture:** The request in the editor and the reply. The message goes over as a solid block, and a task with an id comes back.

1. Now Daniel sends the first message.
2. A message says who speaks, and it has one or more parts. Here one part is the text of Kate.
3. The reply is not only a text. It is a task.
4. The task has an id, and it has a state: completed.
5. The answer is in an artifact: that is the name for a result of a task.
6. Here it has two parts: the text for Kate, and the sources as data.

### 7. The life of a task

**Picture:** The states as solid blocks: submitted, working, completed. A second way goes to input required and back.

1. Why a task, and not only a text? Because work can take minutes, or even days.
2. First the state is submitted: the agent has the work.
3. Then it is working: the agent looks into its help pages.
4. At the end, it is completed, and the result is there.
5. But the agent can also need more from you, for example: which country do you pay from?
6. Then the state is input required, and the task stops until you answer.
7. Your answer goes to the same task, with the same id, and the work goes on.
8. A task can also end as failed, canceled or rejected, so your code must look at the state.

### 8. Ways to wait

**Picture:** Three rows with time lines: wait, stream, ask again. Then a small note about the call back.

1. How does Daniel wait for the end? He has a choice.
2. For a short task, he sends the message and waits for the reply.
3. For a task of some minutes, he can read a stream: the agent sends each new state.
4. For a task of some hours, he closes the connection, and he asks again later with the id.
5. This request has the name get task.
6. The other agent can also call back: it sends a request to his server when the task changes.
7. Questions about fees are short, so he takes the first way.

### 9. One import changes

**Picture:** The coordinator in the editor: one line goes, one line comes. Then the phone of Kate with the answer and its source.

1. Daniel puts the card, the message and the wait into one function with the old name: ask agent.
2. It looks at the state of the task, and it returns the text and the sources, as before.
3. So the coordinator changes in one line only, the import.
4. The billing agent and the rest of the app see no difference.
5. Daniel sends only the question: no account number, and no old messages of Kate.
6. Kate asks again, and now she gets the answer and the help page behind it.

### 10. The server around the agent

**Picture:** A small server around the agent: the request comes in, the agent works, the task goes out.

1. Now the other side: what did the other team do? Daniel looks, because soon he must share an agent.
2. They put a small server around the help agent, and the agent itself stays as it is.
3. One class takes the request and calls the function of the agent.
4. One helper reports the states: working, then the artifact, then completed.
5. With the agent library of Google, one line of code does this.
6. Its A2A part is still an experiment, so test it well before customers use it.

### 11. Share only what the card promises

**Picture:** The agent as a glass box with two tools, the help pages and the bills of the users. The block with the bills goes out.

1. But do not share an agent exactly as you use it inside your app.
2. The help agent had two tools: one for the help pages, and one for the bills of a user.
3. With such an agent on a server, each caller with the token can ask for these bills.
4. So the shared version keeps only the search in the help pages.
5. Also read one full reply before you share.
6. In our test, the reply of the Google library had more in it than the answer.
7. It also showed which tool the agent used, and what this tool gave back.

### 12. The card does not check anything

**Picture:** A request with a wrong token goes to the server. The card says bearer token, but only the code line with the check closes the way.

1. The next point is the login.
2. The card says that a caller needs a token, but this is only information.
3. If your code does not look at the token, everybody can call your agent.
4. So check it in your own code, for each request.
5. A request with the wrong token gets the number four hundred one, and no work starts.
6. Give each calling team its own token, so that you can take one away.

### 13. The work goes on

**Picture:** The caller stops its wait, but the block of the first work stays and grows. The retry starts a second block next to it.

1. Back to the open question, the time. It has a trap.
2. The coordinator waits twenty seconds, and then it stops its wait.
3. What happens to the work on the other server?
4. It goes on, because a timeout ends only your wait.
5. Then the code sends the same message again, and the same work starts a second time.
6. We tested this with a very short time limit.
7. The caller had already given up, but the server did the work two times.

### 14. Is a repeat safe?

**Picture:** Two rows: a question can go twice, a payment cannot. The payment asks for the state of the task first.

1. Two times the same work: is this bad? It depends on the work.
2. To read a help page two times costs a little money, and nobody gets hurt.
3. A payment, an order or an email two times is a real problem.
4. So before you try again, use the task id, and ask for the state of the first task.
5. Is it still working? Then wait, or cancel it.
6. But a caller that waits for the end can lose the connection before it gets the id.
7. So for long work, send the message with return immediately: the id comes first, then the work.

### 15. Do you need A2A?

**Picture:** Three questions, top to bottom, each with an example and a choice.

1. Where do you need A2A in your own work? Ask three questions.
2. Are both agents in the same program? Then call a function, as before.
3. Do you need one quick action, such as a search? Then use a tool, for example with an MCP server.
4. Does another team or company own the agent, or does the work take long?
5. Then use A2A, for example for a partner who checks a bill for two days.
6. It is not free: you run a server and a token, and you read two logs after an error.

### 16. Dos and don’ts

**Picture:** Two columns with four rows each.

1. Now some dos and don'ts.
2. Do read the card first, and stop when the version of the agent is not the one you know.
3. Do look at the state of the task before you use the answer.
4. Do send only the text that the other agent needs.
5. Do send one id for each question, a trace id, and write it into the logs of both servers.
6. Do not trust a card for the login: check each token in your code.
7. Do not try again before you know that a repeat is safe.
8. Do not share an agent with more tools than its card promises.
9. And do not use A2A inside one program: a function is easier.

### 17. The whole picture, and your turn

**Picture:** The two servers, the bridge, the card, the message and the task. Then three tasks.

1. Look at the question of Kate one more time.
2. The coordinator reads the card, and it sends a message with the token.
3. The other server checks the token, and it makes a task with an id.
4. The task goes from working to completed, and the artifact carries the answer back.
5. Daniel tries again only for questions, because these are safe to repeat. He closes the issue.
6. Now it is your turn: start the agent of the lab, and read its card with curl.
7. Then send one message, set a very short time limit, and count the work in the log of the server.
