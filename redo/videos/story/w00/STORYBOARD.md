# The whole map, in one sitting: storyboard

**Claim:** An AI engineer builds a product around one model call, and each other area of the field does one job for that call.

**The idea:** The model is like a worker whom an agency sends for one day. Each day another person comes: able, but with no knowledge of the company or of yesterday. So the office must give this worker all that the work needs.

| Real thing | In the story |
|---|---|
| Model | The worker of today |
| Prompt | The task note |
| RAG | The right binder, open at the right page |
| Tools | The request form |
| Evals | The review of the answers |
| Production | The log of the office |
| Fine-tuning | A training course |

## Where the comparison stops

1. A real worker learns during the day and can act alone. The model never changes from a chat, and it can only ask the code to act.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Zoe needs one map | Flat | 18 s |
| 2 | A product around a model | Flat | 29 s |
| 3 | A new worker each day | 3D | 25 s |
| 4 | One token at a time | Flat | 22 s |
| 5 | Each call starts from zero | Flat | 24 s |
| 6 | A note for the worker | 3D | 20 s |
| 7 | Five parts stop the guess | Flat | 26 s |
| 8 | The right binder first | 3D and flat | 21 s |
| 9 | How the search finds the text | Flat | 26 s |
| 10 | One good answer proves little | Flat | 23 s |
| 11 | Read first, then write checks | Flat | 20 s |
| 12 | The model asks for a tool | Flat | 26 s |
| 13 | The loop of an agent | Flat | 28 s |
| 14 | One server for two apps | Flat | 16 s |
| 15 | A team is not always better | Flat | 35 s |
| 16 | Many users, many calls | Flat | 24 s |
| 17 | A text can hide an order | Flat | 25 s |
| 18 | Change the model last | Flat | 28 s |
| 19 | The whole map in one office | 3D | 31 s |
| 20 | Draw the map from memory | Flat | 23 s |

Total: about 8:07.

### 1. Zoe needs one map

**Picture:** Zoe at the left. Her task as a card, then three guides, each with another word on its cover. At the end an empty map with a question mark.

1. Zoe gets a new task: she must build a helper that answers questions about bills.
2. She knows backend code.
3. But each guide that she opens starts with a different word: RAG, agents, evals.
4. So before she writes code, she needs one map of the whole field.

### 2. A product around a model

**Picture:** A lab trains the model. Zoe calls it from her code. Around it, the parts that she knows. Then the model gives two answers to one input.

1. Zoe does not train a model.
2. A model is a program that learned its behavior from data, and a large lab trained it.
3. She calls it from her code, and she builds a reliable product around it.
4. Most of this work is familiar to her: AP Is, queues, logs and cost limits.
5. The model is the new part.
6. It can give two different answers to the same input.
7. It can also sound sure, and be wrong.

### 3. A new worker each day

**Picture:** The office with a desk. A worker comes in, then another one on the next day. The model takes the place of the worker.

1. The office of Zoe has too much work, so an agency sends a worker.
2. Each day, the agency sends another person.
3. This person reads a lot, and writes well.
4. But they know nothing about the company, and nothing about yesterday.
5. The model is like this worker.
6. So one model call is in the middle of the map.
7. The other areas help that call.

### 4. One token at a time

**Picture:** The sentence of the page grows by one token. Bars show the chance of each next token.

1. The helper sends text, and the model writes the answer one token at a time.
2. A token is a short word, or a part of a long word.
3. For each step, the model gives a probability to every possible next token.
4. Then one of them is picked.
5. That is why the same question can get two different answers.

### 5. Each call starts from zero

**Picture:** Two calls, one below the other. The second one does not have the name. Then the chat app sends all the messages again.

1. Zoe tells the model her name in one call.
2. In the next call, she asks only: what is my name?
3. Pause, and make a guess.
4. What does the model say?
5. It cannot know.
6. Each call starts from zero, and a chat never changes the model.
7. A chat app only seems to remember, because it sends the whole conversation again each time.

### 6. A note for the worker

**Picture:** The worker at the desk, and the task note of Zoe. It is large at the right: only one line, and three open questions.

1. A prompt is the text that you send to the model.
2. In the office, it is the task note that Zoe puts on the desk.
3. Her first note says only: answer the customer.
4. The worker is able, but knows nothing about the product.
5. So the worker must guess the rest.

### 7. Five parts stop the guess

**Picture:** The prompt fills part by part. At the right the versions of the file.

1. So she adds the task, the facts and the rules.
2. She also says what form the answer has, and what to say when the model is not sure.
3. That last part stops a guess.
4. A small change in the words can change the output a lot.
5. So she keeps each prompt in a file, with a version.
6. She changes one thing at a time, and then she tests again.

### 8. The right binder first

**Picture:** The customer asks about a late fee. The binder of the fee policy comes to the desk. Below, the same three things in the software.

1. A customer asks about a late fee.
2. The worker of today never read the fee policy, so they can only guess.
3. So Zoe puts the right binder on the desk, open at the right page.
4. RAG does the same for the model.
5. It finds the right text first, and then the model answers from that text.

### 9. How the search finds the text

**Picture:** A document in three chunks, each with its numbers. The question finds the nearest one, and it goes into the prompt.

1. Before any question, the code divides the documents into small chunks.
2. For each chunk, it stores a list of numbers that stands for the meaning.
3. When a question comes, the code finds the chunks with the nearest meaning.
4. It puts them into the prompt.
5. But the search can bring the wrong chunk, and then the answer is wrong too.
6. So when an answer is wrong, check first what the search found.

### 10. One good answer proves little

**Picture:** A set of questions with pass and fail. Then the math of three runs.

1. One good answer proves little, because the next one can be different.
2. So Zoe writes evals.
3. An eval is a set of realistic questions, with a check that gives each answer a pass or a fail.
4. Take a task that passes in seventy-five percent of its runs.
5. The chance that it passes three times in a row is only about forty-two percent.

### 11. Read first, then write checks

**Picture:** Records in a pile, notes in groups, and one check for each group.

1. Before she writes a check, Zoe reads thirty or more real records of the helper.
2. She notes each failure, puts the notes in groups, and repairs the largest group first.
3. Then each group gets a check of its own.
4. She runs the evals after each change, so a new fault shows at once.

### 12. The model asks for a tool

**Picture:** The customer, the code and the model. The request and the result go between them.

1. Now a customer asks: did my payment go through?
2. No document knows this.
3. The model must ask for a tool.
4. A tool is a function in the code of Zoe.
5. She sends the model a description of it.
6. The model replies with a request to use the tool.
7. Her code checks the request, and runs the function.
8. Then the result goes back to the model.

### 13. The loop of an agent

**Picture:** Four boxes in a circle. A step limit and a cost limit stop it.

1. An agent repeats this loop until the task is done.
2. The model chooses each next step, so each run can be different.
3. If you know the steps before, write them in normal code.
4. That is cheaper, and easier to test.
5. A confused agent can repeat its loop without an end, so give it a step limit and a cost limit.
6. And remember who acts.
7. The model only asks, and your code does the work.

### 14. One server for two apps

**Picture:** Two apps and three tools: six lines. Then one server in the middle.

1. Then a second app wants the same tools.
2. For this, Zoe uses MCP, an open standard.
3. She writes one server for her tools, and each app that knows the standard can use them.
4. Her code still checks each call.

### 15. A team is not always better

**Picture:** Left the study of research, right the study of a plan. Below, the steps of a payment.

1. Her manager asks for a team of agents.
2. The evidence goes two ways.
3. In one study by Anthropic, the workers of a team searched at the same time.
4. The team did much better than one agent on research.
5. It also used about fifteen times the tokens of a chat.
6. In a study by Google, each step of a task needed the step before it.
7. There, every team did worse than one agent.
8. A payment is a task of that second kind.
9. So divide a task only when its parts can run alone.

### 16. Many users, many calls

**Picture:** Two bars for the cost of one day. Then the trace of one request.

1. Real users bring many calls, and small prices become large.
2. In the example of the page, the helper gets one hundred thousand calls a day.
3. A larger model costs seven hundred dollars a day, and a small one costs thirty-five.
4. A user also says that the helper was wrong.
5. So Zoe records each step of a request in a trace, and the trace shows the reason.

### 17. A text can hide an order

**Picture:** A message goes through the checks in code. A text with a hidden order. Three things that must not come together.

1. Her code also checks what goes in and what comes out.
2. It hides a card number, for example.
3. One risk is new.
4. Text that the model reads can hide an order, and the model can obey it.
5. No filter repairs this fully.
6. So never give one agent these three together.
7. Private data, text from outside, and a way to send data out.

### 18. Change the model last

**Picture:** Four stairs: prompt, RAG, tools, fine-tuning. Then the document and the tuned model side by side.

1. Fine-tuning is the only area that changes the model itself.
2. It trains the model a little more, on your own examples.
3. Zoe tries it last.
4. A better prompt comes first, for the words and the form of an answer.
5. RAG comes next, for facts, and tools come after that, for actions.
6. A document changes in minutes, but a tuned model needs new training.
7. And without evals, she cannot know if the new model is better.

### 19. The whole map in one office

**Picture:** The office again. The note, the binder, the request form, the review, the log and the course come one by one, each with the name of its area.

1. Now the map is complete, and one worker sits in the middle.
2. The prompt is the note, and RAG brings the right binder.
3. A tool is a request form: the worker asks, and the office does the work.
4. Evals review the answers, and production keeps a log of each step.
5. Fine-tuning sends the worker to a training course, and it comes last.
6. But a real worker learns during the day.
7. The model remembers nothing between calls, so your code sends all that it needs.

### 20. Draw the map from memory

**Picture:** The six stages of the course as a path. Then a sheet of paper with the map, first empty, then drawn.

1. The course goes through each area again, slowly, with code that runs.
2. At the end, Zoe has a bill helper that she can show.
3. On a busy day, read the lesson and do its test.
4. Do the larger task later.
5. Now take a sheet of paper, and draw this map from memory.
6. Then compare it with the diagram on the page.
