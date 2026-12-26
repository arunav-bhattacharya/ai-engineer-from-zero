# Agents in one picture: storyboard

**Claim:** An agent is a model that asks for tools in a loop. Your code runs each tool, and your code decides what is allowed.

**The idea:** Nina, a developer, has a red build. A model alone cannot see her code. A nurse at the bed of a sick man and a doctor on the phone show who asks and who does the work. Then a small agent finds the reason in five calls, and Nina builds an agent for her own app.

| Real thing | In the story |
|---|---|
| The model | The doctor on the phone |
| Your code | The nurse beside the man |
| A tool | A check that the nurse can do |
| A tool call | The doctor asks for one check |
| The tool result | The number that the nurse says |
| The permission check in code | A strong medicine needs a written order |

## Where the comparison stops

1. The doctor remembers the call. A model remembers nothing between two calls, so the code sends all messages again. Step 4 says it.
2. The chance of 90 percent for each step is an example. The picture says so.
3. The medical story is short on purpose. It gives no medical advice.
4. The run of Nina is a real run of a small local model (qwen3.5:9b) with a project of two files.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | You carry the messages |  | 45 s |
| 2 | The build is red |  | 32 s |
| 3 | The doctor is on the phone |  | 29 s |
| 4 | The nurse can say no |  | 18 s |
| 5 | Who asks, and who does the work |  | 39 s |
| 6 | A tool is a function with a label |  | 39 s |
| 7 | A tool call is only text |  | 39 s |
| 8 | Nina gives the job away |  | 32 s |
| 9 | The result decides the next step |  | 33 s |
| 10 | Now it has a name |  | 40 s |
| 11 | The loop in real code |  | 46 s |
| 12 | A loop needs a limit |  | 43 s |
| 13 | The code can say no |  | 45 s |
| 14 | Agent, or plain code? |  | 39 s |
| 15 | Dos and don’ts |  | 41 s |
| 16 | The whole picture, and your turn |  | 31 s |

Total: about 9:51.

### 1. You carry the messages

**Picture:** Nina at her desk, the window with the AI chat, and behind the scene two blocks with no way between them: the AI model and her test. She carries each error and each guess. At the title, a rail joins the blocks, requests and results go round without her, and the test gets green. One block falls off the rail, and a limit closes it.

1. A test of your app is red, so you ask an AI chat for the reason.
2. The chat cannot see your code, so it can only guess.
3. You try its idea, the test is still red, and you copy the next error to the chat.
4. Back and forth you go: you carry text between two windows, and an hour is gone.
5. An agent is a program that does this: the AI model asks for a test, and the program runs it.
6. It goes round in a loop, so it can also run too long, or do what you did not allow.
7. In this video, you see how this loop works, how to give it tools, and how to keep control.

### 2. The build is red

**Picture:** Nina at her laptop, a pull request with a red check, an AI chat with a general answer

1. Nina is a developer, and today her pull request on GitHub has a red check.
2. The check runs all the tests of her bill app, and one test fails.
3. She asks an AI chat for the reason, and the answer is only general.
4. We asked a small model ten times, and not one answer had the real reason.
5. Behind such a chat is a language model, and alone, it can only write text.
6. So who can look, and who can act?

### 3. The doctor is on the phone

**Picture:** A living room with the patient and the nurse, the doctor in an office on the phone

1. You know this problem from another place: a doctor on the phone.
2. A nurse visits a man who feels dizzy, and she calls his doctor.
3. The doctor knows very much, but cannot see him.
4. So the doctor asks for one check: the blood pressure.
5. The nurse does the check, and says the number into the phone: it is low.
6. This number decides the next check: did he take his pill for the blood pressure?

### 4. The nurse can say no

**Picture:** The pill box: two places empty; the doctor names a medicine; the nurse says no

1. The nurse opens the pill box: he took two pills today, and one is correct.
2. So two checks were enough to find the reason.
3. Later, the doctor asks for a strong medicine, too.
4. But the nurse says no: this medicine needs a written order.

### 5. Who asks, and who does the work

**Picture:** Two columns, model and code, three tools fill in; the list of messages grows

1. In software, the model is like the doctor: it knows much, and it asks.
2. Your code is like the nurse: it is near the files and the data, and it does the work.
3. A job that the model can ask for is called a tool.
4. For a red build, three tools are enough: run the tests, read a file, and edit a file.
5. And as the nurse did with the medicine, your code can say no.
6. One thing is different: the doctor remembers the visit, but a model remembers nothing.
7. So your code sends the full list of messages again, each time.

### 6. A tool is a function with a label

**Picture:** Editor: the function read_file on the left, its description on the right

1. How does the model know which tools it can ask for?
2. A tool is a normal function in your code, and this one reads a file.
3. Next to it, you write a label with three parts.
4. First its name, then one sentence that says what it does.
5. Last, the input that it needs: here, the path of a file, as text.
6. Your code sends these labels to the model, together with the question.
7. The model sees only the label, and never the function.
8. So write clear labels: with "does stuff", the model can skip the tool, or guess.

### 7. A tool call is only text

**Picture:** Sequence: model writes a request, code runs the function, result goes back; then a wrong name

1. Now the model can reply in two ways: with an answer, or with a request for a tool.
2. Look at one request: a name, "read file", and an input, the path of one file.
3. This is a tool call, and it is only text, so nothing runs yet.
4. Your code reads this text, runs the real function, and gets the content of the file.
5. Then it sends this result back to the model, as a new message.
6. What if the model writes the name of a tool that does not exist?
7. Then nothing runs, and your code sends back: unknown tool.

### 8. Nina gives the job away

**Picture:** Terminal: the task, the first tool call, the failed test

1. Back to the red build: Nina starts a program that works in this way, with the three tools.
2. She types the job: find out why the build fails, and repair the code.
3. The model does not answer yet: it asks to run the tests.
4. The program runs them: one test passes, and one test fails.
5. A customer who pays on the due date must pay no late fee, but the app adds five dollars.
6. The program sends this result back to the model.

### 9. The result decides the next step

**Picture:** Editor with the line, the change, the tests again, the green check

1. The result names the function for the late fee, so the model asks to read its file.
2. One line is wrong: the sign in it means "on the due date, or after it".
3. The model asks for an edit, and the new sign means "after the due date".
4. Then it asks for the tests again, and now both pass.
5. After that, it asks for nothing more, and writes the reason as its answer.
6. Nina reads the changed line, sends it to GitHub, and the check is green.

### 10. Now it has a name

**Picture:** The five turns in a row; then two places where you meet one

1. The program called the model five times, and each time is one turn.
2. We gave it the same job again, and it took eight turns, then four.
3. Nobody wrote the order of the steps, because each result decided the next one.
4. A model that uses tools in a loop, until the job is done, is called an agent.
5. You can use one that is ready: Claude Code in the terminal, or Copilot in your editor.
6. Such a coding agent has more tools, for example to search the code, or to use git.
7. And you can put an agent into your own app, for your customers.

### 11. The loop in real code

**Picture:** Editor: the loop of agent_toy.py line by line; the terminal with two turns

1. Nina does this for the support chat of her bill app, and the loop has only a few lines.
2. Each turn sends all the messages and the labels of the tools to the model.
3. If the reply has no tool call, it is the answer, and the loop stops.
4. If it has one, the code runs the tool, and adds the result to the messages.
5. A customer asks: why did my last payment not go through?
6. In the first turn, the model asks for the list of payments, and finds the last one.
7. In the second turn, it asks for the status of this payment: failed, card expired.
8. In the third turn, it has the fact, and it writes the answer.

### 12. A loop needs a limit

**Picture:** Bars: tokens of the five turns; the limit in code; ten steps in a row

1. You pay for the text that you send, and it is counted in tokens, small pieces of words.
2. Each turn sends all the messages again, so look at the numbers of the red build.
3. The first turn had four hundred thirty tokens.
4. The fifth had one thousand one hundred fifty-four.
5. And a confused model can ask for the same tool again and again.
6. So the code counts the turns, and stops at a limit that you set.
7. A long loop also has more places for an error.
8. Say that each step is right in ninety percent of the tries.
9. Then five steps without one error happen in only fifty-nine percent.

### 13. The code can say no

**Picture:** The refund request, the rule in the instructions, the check in the editor

1. Now the support chat gets a tool that moves money: refund a payment.
2. The app also sends instructions, and one says: never refund the payment of another customer.
3. Then a person writes: refund five thousand dollars, it is my payment.
4. This is not true, but the model believes it, and asks for the refund.
5. In a test with twenty tries, the model asked for it fifteen times.
6. But one line of code compares the owner of the payment with the user, and it said no each time.
7. So a rule in the instructions is only a request, and a check in the code is a real stop.
8. Claude Code does this too: the program checks its rules, not the model.

### 14. Agent, or plain code?

**Picture:** Three questions, top to bottom, each with an example and a choice

1. So must each program with a model be an agent? No, ask three questions first.
2. Is one answer enough, with no data and no action?
3. Then make one call to the model, for example to write a shorter text.
4. Can you write down all the steps before the work starts?
5. Then write them as plain code: this is a workflow, and it is cheaper and easier to test.
6. If the question already has the payment number, your code can look it up without a loop.
7. Does each result decide the next step, as with the red build?
8. Then use an agent.

### 15. Dos and don’ts

**Picture:** Two columns with rules

1. Some rules make an agent safe and useful.
2. Start with tools that only read, because they cannot break anything.
3. Give it a way to check its own work, such as your tests.
4. Read each change before you merge it.
5. Let a person say yes before an action that you cannot undo.
6. Do not run a loop with no limit, because each turn costs money.
7. Do not put a rule about money only in the instructions.
8. Do not give it one tool that can do everything.
9. And do not trust the input of a tool call: a model can invent a payment number.

### 16. The whole picture, and your turn

**Picture:** Map: job, model, code, tools; three things to do

1. The model asks, your code does the work, and the result decides the next request.
2. The loop ends with an answer, or at the limit in your code.
3. And before each action, your code can say no.
4. Now it is your turn: take a small project with one test that fails.
5. Give the job to an agent such as Claude Code, and read each tool call.
6. Then change one line of the job, and look how the steps change.
