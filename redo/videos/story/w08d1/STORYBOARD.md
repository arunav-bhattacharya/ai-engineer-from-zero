# Tool calling: storyboard

**Claim:** The model only writes a request. Your code checks it, runs the tool, and sends back one result for each request.

**The idea:** The chat assistant of the bill app invents the amount of a bill, because the model cannot see the bills. The shoe shop comes one time: the seller cannot see the stockroom and sends a ticket. After that, the story is only the work of Alice, a developer: she writes the tool, its description and its checks, runs it, and repairs what goes wrong.

| Real thing | In the story |
|---|---|
| The model | The seller on the shop floor |
| The tool call | The ticket: a style and a size |
| The number of the call | The number on the ticket |
| Your code | The colleague in the stockroom |
| The database | The shelves |
| The tool result | The box that comes back |

## Where the comparison stops

1. The shoe shop is in steps 3 and 4, and step 6 looks back at it in one sentence. All other steps show software.
2. When a ticket gets no reply, a seller asks again. A model can invent the answer: step 12.
3. The bills are example data of the course. The answers and counts are real runs of qwen3.5:4b on our computer. The issue, the pull request and the failed test are examples.
4. The names of the formats (Claude, OpenAI, Ollama) and strict mode are only on the page.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The amount that nobody read |  | 41 s |
| 2 | An amount from nowhere |  | 28 s |
| 3 | What the model can see |  | 26 s |
| 4 | A shoe in size 38 |  | 34 s |
| 5 | The same in the app |  | 29 s |
| 6 | Write a tool and describe it |  | 37 s |
| 7 | The model writes a request |  | 31 s |
| 8 | Your code checks, then reads |  | 33 s |
| 9 | The result goes back |  | 33 s |
| 10 | The repair in the terminal |  | 44 s |
| 11 | Your coding assistant does the same |  | 36 s |
| 12 | Two bills, two requests |  | 22 s |
| 13 | When a result is lost |  | 28 s |
| 14 | Say what went wrong |  | 38 s |
| 15 | A right form, a wrong bill |  | 42 s |
| 16 | When to use a tool, and when not |  | 39 s |
| 17 | Dos and don’ts |  | 51 s |
| 18 | The whole picture, and your turn |  | 32 s |

Total: about 10:23.

### 1. The amount that nobody read

**Picture:** A customer asks for the amount of a bill, and the app answers with a wrong one. The real bill lies in a drawer of a cabinet, your database. The drawer opens for the viewer and shuts again: the model cannot look in there. Then the model asks, the drawer opens, and the real bill comes out.

1. A customer asks your app: how much is my power bill?
2. An AI model writes the answer: fifty-four dollars and thirty-two cents. It sounds sure.
3. But the real bill is eighty-four dollars and twenty cents, and it is in your database.
4. The model cannot look in there. It does not say so: it invents an amount, and no error comes.
5. Now the customer pays too little, and next month a late fee comes.
6. The way out is tool calling: the model asks for a fact, and your code gets it.
7. In this video, you see how the model asks, what your code checks, and when no call is necessary.

### 2. An amount from nowhere

**Picture:** The chat of the bill app with the invented amount, the issue on GitHub, and a window with twenty tries: twelve of them invented.

1. Alice is a developer, and her team builds an app that shows bills and pays them.
2. This morning, this problem waits for her as an issue on GitHub.
3. The customer asked for bill one thousand one, and the amount and the date were both false.
4. Alice asks a small model the same question twenty times.
5. Twelve times it invents an amount, and eight times it says that it cannot see the bill.

### 3. What the model can see

**Picture:** At the left the question goes to the model. At the right, behind a wall, the database with the bills. The code of the app stands between them and can read both.

1. The bill is in the database of the company, and the model never saw this database.
2. It gets only the words of the customer, and it writes text that looks right.
3. But the code of the app can read the database.
4. So the model needs a way to ask the code.
5. A tool is that way: a function in your code that the model can ask for.

### 4. A shoe in size 38

**Picture:** The only step with the shoe shop. The shop floor at the left, the stockroom at the right. The ticket goes to the stockroom, and the box comes back.

1. Alice knows this problem from a shoe shop.
2. She needs a shoe in size thirty-eight, and it is in the stockroom, behind a door.
3. The seller cannot see the shelves, and a good seller does not guess.
4. So the seller writes a ticket: style two hundred seven, size thirty-eight.
5. The ticket also has its own number, fourteen.
6. A colleague in the stockroom checks the ticket and takes the box from the shelf.
7. The box comes back with the number of the ticket, and Alice gets her shoe.

### 5. The same in the app

**Picture:** A table that fills row by row: the seller is the model, the ticket is the tool call, the colleague is your code, the shelves are the database, the box is the tool result.

1. An app works in the same way, so give each part its place.
2. The seller is the model, because it talks to the customer.
3. The ticket is a tool call: the model asks for one tool and gives the details.
4. The colleague is your code, and the shelves are the database.
5. The box is the tool result: the facts that your code sends back.
6. From here on, look only at the app.

### 6. Write a tool and describe it

**Picture:** At the left the function in the editor. At the right the description with its three parts, which goes to the model.

1. Alice opens the code of the app and writes a normal Python function, get bill.
2. It takes the ID of a bill, and it returns the bill from the database.
3. The model never sees this code, so Alice also writes a description in three parts.
4. The first part is the name: get bill.
5. The second part says what the tool does, and when to use it.
6. The third part is the input that the model must fill in: the ID of the bill.
7. The app sends this description to the model together with each question.

### 7. The model writes a request

**Picture:** The question and the description go into the model. Its real output in the terminal: tool_use, a number, the name, the ID of the bill, and the stop reason.

1. The customer asks the same question again, and now the model also gets the description.
2. This time the model does not write an amount.
3. It writes a request: get bill, with the ID from the question.
4. The request also has its own number, like the ticket in the shoe shop.
5. Then the model stops, and it says why: tool use, so it waits for a tool.
6. The model ran nothing, and it still does not know the amount.

### 8. Your code checks, then reads

**Picture:** The request at the left, three checks one after the other in the middle, the database at the right. The row lights up only after the third tick.

1. Your code gets the request, and it asks three questions before it does anything.
2. Is this tool in the list?
3. Is the input filled in correctly?
4. Is this a bill of this customer, or a bill of another person?
5. For this check, your code takes the customer from the login, and never from the model.
6. All three answers are yes, so your code runs the function, and the function reads the database.
7. It finds one row: eighty-four twenty, on the twenty-eighth of December.

### 9. The result goes back

**Picture:** The four messages of one conversation, one after the other: question, request, result, answer. Next to them the two calls to the model.

1. Your code sends this row back to the model, with the same number as the request.
2. The model keeps nothing between two calls.
3. So your code sends all of it again: question, description and request, and now also the result.
4. Now the model can read the amount, and it writes the answer for the customer.
5. It stops again, and this time it says end turn, so the answer is complete.
6. So one question goes to the model two times, and your code works between them.

### 10. The repair in the terminal

**Picture:** The real run in the terminal, then twenty tries as squares, then the pull request that closes the issue.

1. Alice starts the new program in her terminal, with the question from the issue.
2. The first reason is tool use, and under it stands the request with the ID of the bill.
3. The second reason is end turn, and the answer has the right amount and the right date.
4. One good run is no proof, so she asks the same question twenty times.
5. Nineteen answers are right, and no run invents an amount.
6. One run gives no answer, and in that case the app can ask again.
7. She opens a pull request, the page that shows her change to the team.
8. A teammate reads the three checks and says yes, and the team closes the issue.

### 11. Your coding assistant does the same

**Picture:** A terminal with Claude Code at the left. At the right the trip: the model asks for a command, Claude Code runs it, the output goes back; then the same with a file.

1. A coding assistant, such as Claude Code, works with tools too.
2. Alice asks it: why does this test fail?
3. The model cannot see her laptop, so it writes a request: run the tests.
4. Claude Code is the program on her laptop, and it runs the command.
5. The output goes back to the model as the result, and then the model asks for a file.
6. Claude Code reads the file and sends back its text.
7. So the model asks and the program does the work, the same as in the bill app.

### 12. Two bills, two requests

**Picture:** One question about two bills. Two requests with two numbers, and two results, each one next to the request with the same number.

1. Next, a customer asks about two bills in one question.
2. The model writes two requests in one reply, and each one has its own number.
3. Your code runs both, and it sends back two results in one message.
4. The number shows which result belongs to which request.
5. So each request gets exactly one result.

### 13. When a result is lost

**Picture:** The two requests with no result, a row of twenty tries with eight invented, and the real invented answer next to the real amounts.

1. What happens if a result does not come back?
2. The database can be too slow, or your code can have a bug.
3. Alice leaves out both results on purpose, and she runs this test twenty times.
4. In eight runs, the model invents the amounts.
5. One answer says forty-five dollars and one hundred twenty dollars, and nothing in it looks wrong.
6. The real amounts are eighty-four twenty and forty-one seventy-five.

### 14. Say what went wrong

**Picture:** A table with three rows: what the result says, the rule for the model, and how many of twenty runs invented an amount.

1. Sometimes the request is wrong, so your code does not run the tool.
2. It still sends a result, and the words in it are important.
3. Alice compares three versions, twenty runs for each.
4. The first one says only that the input is wrong. The model invents an amount in six runs.
5. The second one also says: call get bill again with the ID. Now it is four runs.
6. The third one has the same words, and a rule for the model: if you have no result, say so.
7. With this rule, the model invents nothing in twenty runs.

### 15. A right form, a wrong bill

**Picture:** The question with no ID, and twenty tries: nine ask, eight guess the wrong bill, three guess the right one. Then the second tool, list_bills, and twenty new tries.

1. One problem stays: a customer asks how much the water bill is, and gives no ID.
2. In nine of twenty runs, the model asks the customer for the ID.
3. In eleven runs, it guesses an ID, and only three guesses are the water bill.
4. A wrong guess is still a real ID, and the customer owns this bill, so all checks say yes.
5. So Alice adds a second tool, list bills: it gives the ID and the company of each bill.
6. Now the model asks for the list first, and then for the water bill.
7. In twenty new runs, seventeen answers are right, three runs give no answer, and no run guesses.

### 16. When to use a tool, and when not

**Picture:** Three questions from top to bottom, and the best choice for each one at the right.

1. Not every question needs a tool, so ask three questions first.
2. Can the model answer from the text that it has?
3. If yes, use no tool: it can translate a message or make a long text short by itself.
4. Does your code already know which fact is necessary?
5. If yes, your code reads it first and puts it into the prompt, the text that the model gets.
6. Must the model choose what to look up, or start an action, such as a payment?
7. Then use a tool, and remember its price: one more call to the model, and more text in each call.

### 17. Dos and don’ts

**Picture:** Two columns: four things to do, four things not to do, each with its reason.

1. A tool gives a model access to real data, so follow a few rules.
2. Check each request in your code, because the model can fill in a wrong ID.
3. Send one result for each request, or the model can invent the missing one.
4. When a tool fails, say what to do next, and the model can repair its request.
5. Tell the model to say so when it has no result.
6. Do not ask the model who the customer is, because only the login can prove it.
7. Do not let a tool pay a bill before a person says yes, because money is hard to get back.
8. Do not offer a tool that nobody needs, because its description goes with each call.
9. And do not trust one good run, because the next one can be different.

### 18. The whole picture, and your turn

**Picture:** The full trip one time: customer, app, model, checks, database. Under it three things to write for the own project.

1. Look at the whole trip one more time.
2. The app sends the question and the description of the tools to the model.
3. The model writes a request, and your code checks it and runs the function.
4. The result goes back with the same number, and the model writes the answer.
5. Now open a project of your own, and find one fact that the model cannot know.
6. Write three things for it: a function, a description, and a check of the user.
