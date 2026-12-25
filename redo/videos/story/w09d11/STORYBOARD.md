# A2A: agents talking to agents (with Google ADK): storyboard

**Claim:** Give work to another team's agent as a task that you follow: read its card, check each token, and share only what the card promises.

**The idea:** The help agent now belongs to another team, so the coordinator cannot call it as a function. It is the difference between a drill and a plumber: the drill makes a hole at once, and the plumber takes a job, works for days and can ask a question. A2A is the standard for such jobs: a card, a message, a task with a state. When the caller stops its wait, the job goes on, so an order that is sent again is done two times.

| Real thing | In the story |
|---|---|
| A tool over MCP | The drill |
| The agent of another team | The plumber |
| The Agent Card | His business card |
| The task with its id and state | The job with its number |
| Input required | His question about the tiles |
| A retry after a timeout | The same job, ordered again |

## Where the comparison stops

1. A plumber remembers his past jobs. A remote agent knows only what its task holds.
2. The login, the fingerprint of the card and the history of a reply have no partner in the bathroom. They stay flat.
3. The card, the task id and the states come from the page. The time lines are examples, but the double work is a real test.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Another team owns the agent | Flat | 30 s |
| 2 | A tool, or an agent | Flat | 27 s |
| 3 | A drill, or a plumber | 3D | 28 s |
| 4 | One standard for all agents | Flat | 22 s |
| 5 | The Agent Card says what it can do | Flat | 28 s |
| 6 | Download the card only after a change | Flat | 14 s |
| 7 | A task comes back | Flat | 19 s |
| 8 | A task can wait for you | Flat | 18 s |
| 9 | The job of the plumber | 3D | 27 s |
| 10 | Wait, read events, or ask | Flat | 17 s |
| 11 | One small server, one new import | Flat | 22 s |
| 12 | Share only what the card promises | Flat | 30 s |
| 13 | The login and the time limit | Flat | 23 s |
| 14 | The work goes on | Flat | 16 s |
| 15 | Two plumbers for one job | 3D | 25 s |
| 16 | More parts to run | Flat | 15 s |
| 17 | When A2A is worth it | Flat | 23 s |
| 18 | Read the card, follow the task | Flat | 29 s |

Total: about 6:53.

### 1. Another team owns the agent

**Picture:** Daniel asks the coordinator about the debit card. The help agent moves out of your program, onto the server of another team. The old function call breaks.

1. Daniel asks your team of agents a simple question.
2. Is there a fee if I pay by debit card?
3. Your help agent knows the answer.
4. But another team now runs that agent as its own service, on its own server.
5. Until now, your coordinator called it as a function.
6. That does not work any more.
7. So how does your agent give work to an agent that belongs to someone else, and still stay safe?
8. Keep that question in mind.

### 2. A tool, or an agent

**Picture:** Two columns that fill with the voice: a tool over MCP, and the agent of another team.

1. You already know one way to connect things to an agent: MCP, the standard for tools.
2. A tool is a function.
3. You call it, and a second or two later you have the result.
4. Daniel's question goes to something else.
5. The help agent can take minutes.
6. It keeps its state between turns, and it can ask you a question.
7. You cannot see inside it, and you do not need to.

### 3. A drill, or a plumber

**Picture:** The bathroom of Daniel. The drill makes a hole at once. Then the plumber comes, who works for days and asks a question.

1. Daniel knows this difference from the work in his bathroom.
2. A drill is a tool: he presses the button, and it makes a hole at once.
3. But for the new pipes, he needs a plumber.
4. That work takes days, and Daniel does not see each part of it.
5. The plumber can also ask him a question in the middle.
6. So a tool is like the drill, and the agent of another team is like the plumber.

### 4. One standard for all agents

**Picture:** Without the standard: a line of code for each agent. With A2A: one line. MCP goes down to the tools, A2A goes across to other agents.

1. For this, an open standard exists, with the name A2A.
2. That means agent to agent.
3. One agent sends work to another agent, and follows the work to its end.
4. Without it, each team invents its own way, and you write new code for every agent.
5. So use MCP for tools, and A2A for agents of other teams.

### 5. The Agent Card says what it can do

**Picture:** The coordinator reads a small file from the fixed address. The real fields of the card come in one by one.

1. Before the first call, your coordinator must learn what the help agent can do.
2. So it reads the Agent Card, a small file at a fixed address on the agent's server.
3. The card says who the agent is, and where to call it.
4. It lists the skills, with examples.
5. The help agent's card has our question in it: is there a fee if I pay by debit card?
6. The card also says how a caller must log in.

### 6. Download the card only after a change

**Picture:** The copy of the card with its fingerprint, compared with the fingerprint on the server.

1. Your coordinator can keep a copy of the card.
2. Each version of the card has a fingerprint.
3. So the coordinator downloads the card again only after a change.
4. Read the card before you call.

### 7. A task comes back

**Picture:** The question goes out. A task with the id t-81 comes back, and its state goes from working to completed.

1. Now the coordinator sends Daniel's question.
2. What comes back first is a task, with an id and a state.
3. At first, the state says working.
4. The help agent searches its docs.
5. At the end, the state says completed, and the task holds the answer with its sources.

### 8. A task can wait for you

**Picture:** The states of a task as a path: submitted, working, input required, and the four end states.

1. A task can also stop in the middle.
2. If the agent needs more from you, the state says that it waits for your input.
3. You send the next message to the same task, and the work goes on.
4. A task can also fail, or the agent can reject it.

### 9. The job of the plumber

**Picture:** The bathroom: the card, the job number, the question about the tiles, the finished bathroom. Each part has its name in A2A.

1. A job for the plumber goes the same way.
2. Daniel reads his business card, and he sends him the job: new pipes for the bathroom.
3. The plumber gives the job a number, and he starts to work.
4. In the middle he asks: do you want white tiles, or green tiles?
5. Daniel answers under the same number: green. So the work goes on.
6. At the end, the bathroom is ready, and the plumber closes the job.

### 10. Wait, read events, or ask

**Picture:** Three ways to get the result, as three time lines.

1. You can wait for the end, or read a stream of events.
2. For long work, you can also ask for the state from time to time.
3. So do not think of a call with a result.
4. Think of a task that you follow.

### 11. One small server, one new import

**Picture:** The help agent in a server. In the coordinator, one line of code changes.

1. Perhaps other teams want to call your agent.
2. You put a small server around it, and the agent itself stays the same.
3. On your side, the coordinator changes in one place.
4. It imports a new function that calls the remote agent.
5. The function returns the same kind of result, so the rest of the team sees no difference.

### 12. Share only what the card promises

**Picture:** The home version has two tools: docs and bills. The remote version has only the docs. Then the reply with the internal call in its history.

1. But do not share the agent exactly as you use it at home.
2. The first version of the help agent can also read a user's bills.
3. If you serve that version, anyone with the token can get those bills.
4. So the remote version gets only the search in the docs.
5. Also read one full reply before you share.
6. In our test with Google's agent library, the reply also carried the agent's internal tool call.
7. Give the remote version only what its card promises.

### 13. The login and the time limit

**Picture:** Two calls to the server: one with a right token, one with a wrong token. Then a time line with the limit of the caller.

1. The call now crosses a network, and two things need care.
2. The first is the login.
3. The card describes it, but the card does not check anything.
4. If your code does not check the token, nobody does.
5. The second is time.
6. Suppose that the help agent is slow, and your coordinator stops its wait at the time limit.

### 14. The work goes on

**Picture:** Two time lines, the caller and the server. The caller stops, the task goes on, and the retry starts it again.

1. Pause, and make a guess.
2. What happens to the work on the other side?
3. It goes on.
4. In our test, the slow task finished after the caller left.
5. Then the retry started the same work a second time.

### 15. Two plumbers for one job

**Picture:** Daniel sends the job again, and a second plumber comes into the same bathroom. Then the rule for the software.

1. Daniel can make this mistake with the plumber too.
2. He waits for a message, and he hears nothing.
3. So he sends the same job again, as a new job.
4. But the first job never stopped, and now two plumbers do the same work.
5. A timeout ends only your wait.
6. So ask for the state of the task first, or retry only when a repeat is safe.

### 16. More parts to run

**Picture:** Four new parts come in: a server, a token, a card, two logs. The bar of the time: almost all of it is the model.

1. This standard gives you more parts to run: a server, a token and a card.
2. You also have two logs to read when something fails.
3. On one Mac, the extra time was small, because the model calls take most of it.

### 17. When A2A is worth it

**Picture:** A table: another team, long work, another language take A2A. The billing agent in the same program is a function call.

1. The parts pay off when another team or company owns the agent.
2. They also pay off when the work runs long, or when the agent uses another language.
3. Your billing agent is different.
4. It runs in the same program as the coordinator, so a plain function call is enough.
5. Take the protocol for a border between teams, not inside one program.

### 18. Read the card, follow the task

**Picture:** The whole trip in one picture: card, message, task, answer. The four rules below. Then the lab with the short time limit.

1. How does your agent give work to another team's agent?
2. It reads the card, sends a message, and follows the task to its end.
3. Check every token in your own code.
4. Remember that a timeout ends only your wait.
5. Share only what the card promises.
6. And inside one program, call a function.
7. Now go to the lab on the page.
8. Set a short time limit, and count how many times the server does the work.
