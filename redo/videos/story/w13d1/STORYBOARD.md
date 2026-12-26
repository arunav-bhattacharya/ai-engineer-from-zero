# Tracing: storyboard

**Claim:** Record each step of a message as a span with its time, keep the private words out, and read the tree from the top to the first step that looks wrong.

**The idea:** The helper of a bill app gives a bad reply, and the log has one line. Daniel cannot see which of three steps failed. A new bathroom has the same problem: the bill has one line, but a work list has one line for each job, and smaller jobs under it. A trace is such a list for one message: one span for each step, with its time, its facts and its parent.

| Real thing | In the story |
|---|---|
| One log line for the full message | A bill with one line |
| The trace | The work list |
| A span | One line of the list |
| A child span | A smaller job under a job |
| The first step that looks wrong | The shower with no seal |

## Where the comparison stops

1. A work list is a proof for the customer. A trace is only for the developer, and it can have gaps. Step 4 says it.
2. The times come from single runs with small local models. The bathroom is an example.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The closed box |  | 37 s |
| 2 | Three steps, one fault |  | 27 s |
| 3 | The new bathroom |  | 30 s |
| 4 | The same in the helper |  | 30 s |
| 5 | The tree of one question |  | 28 s |
| 6 | One block around each step |  | 26 s |
| 7 | How a span finds its parent |  | 26 s |
| 8 | Numbers in, words out |  | 25 s |
| 9 | Find the right tree |  | 23 s |
| 10 | Read from the top |  | 41 s |
| 11 | Where does the time go? |  | 27 s |
| 12 | Where do you keep your traces? |  | 32 s |
| 13 | Dos and don’ts |  | 35 s |
| 14 | The whole picture, and your turn |  | 32 s |

Total: about 6:59.

### 1. The closed box

**Picture:** A question goes as a solid block into a closed, dark box, the helper. A wrong reply comes out and turns to clay. The log has one line. Then the box becomes glass, and three steps stand in it. The name of the topic.

1. A customer asks the helper of a bill app: can I schedule a payment for next year?
2. The helper says that it does not know. But the help pages have the rule.
3. So one step in the helper failed. The log has only one line: a question, one second, no answer.
4. It is like a closed box. The developer sees what goes in and what comes out, and nothing between.
5. Tracing opens this box. Your code writes down each step, with its time.
6. You learn how to record the steps, what to leave out, and how to find the one that failed.

### 2. Three steps, one fault

**Picture:** Daniel with the issue, and the three steps of the helper in a row, each with a question mark.

1. Daniel is the developer of this helper, and he must repair it.
2. He knows that three steps run for each question.
3. The router, a small model call, picks the way for the message.
4. The search looks for the right text in the help pages.
5. The answer step, a second model call, writes the reply.
6. Each of them can be the fault. If he only guesses, he can repair the wrong one.

### 3. The new bathroom

**Picture:** The bathroom with water on the floor, Daniel, and two papers: a bill with one line, and a work list with lines under lines.

1. Daniel knows this problem from his new bathroom. Water runs out of the shower.
2. The bill says only: one bathroom, three days. This does not help him.
3. A good company gives him a work list. Each job has one line, with a name and the time.
4. Some jobs have smaller jobs inside. Under the plumber, he reads: the pipes, and the shower.
5. He reads it from the top. At the shower, the seal is missing. Now he knows whom to call.

### 4. The same in the helper

**Picture:** A table with two columns: in the bathroom, in the helper.

1. Now the same in the helper. The work list is a trace, the record of one message and its reply.
2. Each line is a span: one step, with a start and an end.
3. A job inside a job is a child. So all spans of one message make a tree.
4. One thing is different: a work list is a proof for the customer.
5. A trace is only for you, and a crash can leave gaps. It is never the proof of a payment.

### 5. The tree of one question

**Picture:** Four solid bars, one under the other. The top one is the full turn, and the three below are as long as their time.

1. This is the tree for the question of the customer, from a real run.
2. At the top is the full turn: the message, and all that happens until the reply.
3. Under it are its children: the router, the search, and the answer step.
4. Each bar is as long as its time. The full turn took about one second.
5. The answer step took most of it, and the search needed only ten thousandths of a second.

### 6. One block around each step

**Picture:** The code of one span in the editor, and the line that it writes into the file.

1. In Python, a span is a with block around one step.
2. At the start, the span gets an id, and its clock runs.
3. Your code works inside the block, and it adds facts, such as the route.
4. At the end, the span writes one line into a file, with its time.
5. And if the step fails? The block still ends, and the line has the name of the error.

### 7. How a span finds its parent

**Picture:** A glass tray, the variable, with one place. The turn stands in it, then the router takes the place, and at its end the turn comes back.

1. How does a span know its parent?
2. One variable always holds the span that you are in now.
3. The turn opens first, and it goes into this variable.
4. Then the router opens. It finds its parent there, and it takes the place.
5. When the router ends, the turn comes back. So the search finds the right parent too.
6. And you pass no ids through your functions by hand.

### 8. Numbers in, words out

**Picture:** Solid blocks fall into the glass tray of a span: model, tokens, time, stop. The block with the words of the customer stays outside.

1. What do you write into a span?
2. The name of the model, the number of tokens, the time, and the reason why the model stopped.
3. But not the question, and not the reply. They can hold private data, and many people read logs.
4. For a test with fake data, Daniel can switch the text on.
5. Even then, a mask hides card numbers, email addresses, and phone numbers.

### 9. Find the right tree

**Picture:** The terminal with the command for problems only, and the reply that carries its trace id.

1. After one day, the file has many trees.
2. A small viewer prints them, and one option shows only the turns with a problem.
3. But a customer who complains does not know your file.
4. So each reply also carries its trace id, the number that all spans of this turn share.
5. With this id, Daniel finds the right tree in seconds.

### 10. Read from the top

**Picture:** The real tree in the terminal, line by line, with the first wrong step at the end.

1. Now Daniel opens the tree of the bad reply, and he reads it from the top.
2. The router says: this is a question about the rules. This is right.
3. The search kept four texts. The tree has only their names, so he opens the first one.
4. It says: at most sixty days ahead. So the search found the rule.
5. The answer step has a note: the model refused. It had the rule, and it did not use it.
6. So Daniel works on the prompt of the answer step, and he does not touch the search.
7. If the search loses the rule, the answer fails too. So stop at the first step that looks wrong.

### 11. Where does the time go?

**Picture:** The tree of a payment request as solid bars: three long ones for the model, two that are almost nothing for the tools.

1. A trace also shows where the time goes.
2. Another customer asks for a payment. The helper calls a model three times, and uses two tools.
3. In our test, the full turn took nine seconds, and the model calls took almost all of it.
4. The two tools together needed less than four thousandths of a second.
5. So a faster tool saves nothing here. A shorter prompt or a smaller model can help.

### 12. Where do you keep your traces?

**Picture:** Three questions from top to bottom, each with its choice at the right.

1. Which tools do you need for this?
2. Does your program make only one model call? Then one log line is enough.
3. Is it your own project, with several steps? Then a file and a small viewer are enough.
4. Does a team look at the traces? Then take a viewer in the browser, such as Phoenix or Langfuse.
5. A hosted viewer has a limit or a price for each span. So count your spans first.
6. They all know the same names for spans, because OpenTelemetry is the common standard.

### 13. Dos and don’ts

**Picture:** Two columns: four things to do and three things not to do, each with its reason.

1. Do give each step its own span: the router, the search, each model call, and each tool.
2. Do write down numbers and names: the model, the tokens, the time.
3. Do send the trace id with each reply.
4. Do read a tree from the top.
5. Do not trace only the model call. Then a fault in the search looks like a fault of the model.
6. Do not write the words of customers into the log of the live app.
7. And do not mask the ids of your spans. Then a span loses its tree.

### 14. The whole picture, and your turn

**Picture:** The message, the tree of spans, the file, the viewer, and the first wrong step. Then three things to do.

1. Look at the whole picture one more time.
2. Each step opens a span, finds its parent, and writes one line at its end.
3. The lines of one message make a tree, and the tree shows the step that failed.
4. Now send the question of the customer to the helper of this lesson, and print its tree.
5. Then ask the helper to pay a bill, and find the slowest step of this turn.
6. At the end, look into the file: are the words of the customer in it?
