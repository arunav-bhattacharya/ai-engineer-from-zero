# Agent frameworks: storyboard

**Claim:** A framework gives you the parts of an agent on the first day, and it also makes choices that you do not see, so take it for one hard part and look at what it does.

**The idea:** A customer gets the same question two times. Max finds the cause in the framework, repairs his graph, compares the common libraries, and learns which parts must stay in his own code.

| Real thing | In the story |
|---|---|
| The furniture | The loop, the pause, the record |
| The wires in the wall | The choices that you do not see |
| A house that you built | Your own loop |

## Where the comparison stops

1. The wires of a flat stay the same. A framework can change with each update.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One yes, two messages |  | 36 s |
| 2 | Who sent the second message? |  | 34 s |
| 3 | What a framework packs |  | 34 s |
| 4 | The furnished flat |  | 28 s |
| 5 | The flat is the framework |  | 28 s |
| 6 | LangGraph: steps with a pause |  | 30 s |
| 7 | It starts again from the first line |  | 35 s |
| 8 | One step for each action |  | 32 s |
| 9 | A text that you did not write |  | 37 s |
| 10 | The library of OpenAI |  | 30 s |
| 11 | The library of Claude |  | 31 s |
| 12 | For Java and Kotlin |  | 34 s |
| 13 | What stays with you |  | 35 s |
| 14 | Framework, or your own loop? |  | 33 s |
| 15 | Dos and don'ts |  | 33 s |
| 16 | The whole picture, and your turn |  | 30 s |

Total: about 8:40.

### 1. One yes, two messages

**Picture:** A customer with a phone. A closed box, the framework, sends a card with a question. The yes flies in. Then the same card comes out again and turns to clay. The box turns to glass, and inside you see a wheel that starts again at line one.

1. Your bill app sends a message to a customer: pay eighty-four twenty to City Power?
2. The customer says yes. And then the same message comes again.
3. Did the payment work? The customer does not know, and calls your support team.
4. This line is in your code only one time. But the agent framework starts the step again.
5. A framework gives you an agent in a few lines. It also makes choices that you do not see.
6. In this video, you see what the common frameworks do, what they hide, and when you need none.

### 2. Who sent the second message?

**Picture:** The issue on GitHub, Max, and the log: one run, the message, the pause, the yes, the message again.

1. Max is the developer of this app, and the second message is now an issue on GitHub.
2. He reads his code. The line that sends the message is there one time.
3. Then he reads the log of one run. The message goes out, and the agent waits.
4. The customer says yes, and the message goes out again.
5. No error is in the log, and the money went out only one time.
6. His line is right, but something runs it two times. So Max looks at the framework under his code.

### 3. What a framework packs

**Picture:** 3D: blocks with names fall into a box of glass with the name framework.

1. An agent is a model in a loop. It asks for a tool, and your code runs it.
2. You can write this loop yourself. It is about fifty lines of code.
3. A framework is a library that has this loop and more parts around it.
4. It keeps the chat, and it can stop and wait for a person.
5. It saves the work of a run, and it records each call to the model.
6. You get all these parts with one library. But somebody else decided how they work.

### 4. The furnished flat

**Picture:** 3D: a living room with a lamp, a chair and a table. The lamp goes on and off, and a dashed line shows the wire in the wall.

1. Max knows this from his flat. He rents it with all the furniture in it.
2. On the first day, he can sit, eat and sleep there. This saves him weeks of work.
3. But one evening, the lamp goes on and off.
4. Max did not put the wires into the wall, so he does not know where to look.
5. If he builds his own house, he knows each wire. But this takes a year.

### 5. The flat is the framework

**Picture:** A table that fills row by row: in the flat, in the code, what to do.

1. A framework is like this flat.
2. The furniture is the parts that work on the first day: the loop, the pause, the record.
3. The wires in the wall are the choices that you do not see.
4. A choice can be a step that runs again, or a text that goes to the model.
5. So you do not have to build each house yourself. But look into the walls before you move in.

### 6. LangGraph: steps with a pause

**Picture:** 3D: three blocks in a row, send and wait in one step, then pay. A saver under them keeps a copy after each step.

1. The app of Max uses LangGraph. In LangGraph, you draw an agent as a graph.
2. Each box is a step, and each arrow says which step comes next.
3. After each step, a part named the checkpointer saves the work of the run.
4. That is why it can stop, wait for the customer for three days, and go on.
5. Max has two steps. The first one sends the message and waits for the yes. The second one pays.

### 7. It starts again from the first line

**Picture:** 3D: the first step as three blocks, one for each line. A marker goes down to the pause, and after the yes it jumps to the top.

1. Where does the first step go on after the yes?
2. You think: at the line where it stopped. But LangGraph starts the step again from its first line.
3. The first line sends the message. So it goes out a second time.
4. Then the code comes to the pause again. Now the answer is there, so it does not stop.
5. This is not a fault of LangGraph. Its documents say it clearly. But you must know it.
6. Think of a line that pays money in this place. It also runs two times.

### 8. One step for each action

**Picture:** The pull request: one step becomes two. Under it the terminal with the count before and after.

1. Now the repair is easy. Max makes two steps from the first one.
2. One step only sends the message, and the next step only waits.
3. After the yes, only the step that waits starts again.
4. He runs both forms. The old one sends two messages, and the new one sends one.
5. The rule is short: before a pause, change nothing in the world.
6. If this is not possible, give the action a key. Then your code knows the second one and skips it.

### 9. A text that you did not write

**Picture:** The logged request: the tool that Max wrote, and one more tool with a name and a text that came from the library.

1. A second hidden choice is a text for the model.
2. In the library of OpenAI, one agent can pass the chat to another agent. This is called a handoff.
3. For the model, a handoff is one more tool. The library writes its name and its text.
4. Nobody in your team wrote this text, but the model reads it in each call.
5. In our test, it was fifty more tokens in each call. And no question went to the wrong agent.
6. So this text is fine. But the next version can change it, and only your log shows that.

### 10. The library of OpenAI

**Picture:** The code of a small agent with the logo, and what comes with it.

1. LangGraph is not the only choice. Two companies that make models also have a library for agents.
2. The one from OpenAI is a light loop. You write the tools for it.
3. It is good when several agents work together, and one passes the chat to another one.
4. It also has checks for the input and the output, called guardrails.
5. And it records each run, so you can see each call to the model and to a tool.

### 11. The library of Claude

**Picture:** The code of a small agent with the logo, and the tools that are already in it.

1. The one from Anthropic is the engine of Claude Code, as a library.
2. It brings its own tools: it can read files, change files and run commands.
3. So it is good for work on files and code.
4. For example, an agent can read a failed test and repair the bug.
5. Before a tool runs, the rules that you set decide: run it, ask a person, or refuse.
6. Read these rules first, because such an agent can also delete a file.

### 12. For Java and Kotlin

**Picture:** An interface in the editor with two marks, and the list of choices for the Java world.

1. These libraries are for Python and TypeScript. But many services run on Java or Kotlin.
2. With LangChain4j, you write an interface. It has a method and the instruction for the model.
3. The library writes the code that calls the model. It works in Quarkus and in Spring Boot.
4. Koog comes from JetBrains, and it is made for Kotlin.
5. These libraries change fast. One part of LangChain4j for agents is still a beta version.
6. So write the exact version into your project, and read the changes before an update.

### 13. What stays with you

**Picture:** A table: the part, what the framework gives, what you must still do.

1. You saw what the libraries give you. But none of them makes your agent safe.
2. Three parts stay with you. The first one is the approval. Your code says when it needs a yes.
3. The second one is a crash: what happens when the server stops in the middle?
4. A framework can save the steps. But your code must not pay two times.
5. The third one is the tests. Only your questions show if the answers are right.
6. Keep these three parts in your own code, so you can change the framework later.

### 14. Framework, or your own loop?

**Picture:** Three questions, each with yes and what to do.

1. You meet this question at the start of each project with an agent.
2. Do you want to learn, or do you have one agent with a few tools? Then write your own loop.
3. Do you need one hard part, such as a pause of three days? Then take a framework for this part.
4. Does your agent work on files and code? Then take a library that brings these tools.
5. Does your team already have a system for long jobs? Then use it, and add the call to the model.

### 15. Dos and don'ts

**Picture:** Two columns: do and do not, each line with its reason.

1. Log the exact request, because it shows the texts that you did not write.
2. Test the crash and the pause, because there the hidden choices show up.
3. Write down why you took this framework, because the next developer will ask.
4. Do not choose by a short demo, because a demo has no pause and no crash.
5. Do not send or pay before a pause, because this line can run again.
6. Do not use three frameworks in one app, because then nobody knows all the walls.

### 16. The whole picture, and your turn

**Picture:** A track: the job, one hard part, a small test, the log, the decision. Then one thing to do.

1. Look at the way of Max one more time.
2. He starts with the job, and he names the one part that is hard.
3. He takes a framework only for this part, and he reads the log of one run.
4. Now take your own agent, or the small graph from the page.
5. Count how many times each line runs when the agent waits and goes on.
6. Then you know one wire in the wall, and you can decide.
