# Tool calling: storyboard

**Claim:** The model only writes a request. Your code checks it, runs the tool, and sends back one result for each request.

**The idea:** The chat assistant of Alice's bill app invents the amount of her bill, because the model cannot see the bills. In a shoe shop, the seller cannot see the stockroom either, so the seller sends a ticket with a style and a size. A colleague checks the ticket, goes to the shelf, and sends back the box.

| Real thing | In the story |
|---|---|
| The user | Alice, the customer |
| The model | The seller on the shop floor |
| Your code | The colleague in the stockroom |
| The database | The shelves |
| The tool call: a name and arguments | The ticket: a style and a size |
| The id of the call | The number on the ticket |
| The tool result | The box, or a note that comes back |

## Where the comparison stops

1. When a ticket gets no reply, a seller asks again, but a model can invent the answer. Step 12 says it.
2. The names of the formats (Claude, OpenAI, Ollama) and strict mode are only in the lesson.
3. The bill is example data of the course. All answers and counts come from runs of qwen3.5:4b on our computer; the counts of steps 12 and 13 come from the lesson.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | An amount from nowhere | Software | 29 s |
| 2 | What the model can see | Flat | 19 s |
| 3 | A shoe in size 38 | Shoe shop | 21 s |
| 4 | The ticket | Shoe shop | 19 s |
| 5 | The colleague checks it | Stockroom | 24 s |
| 6 | The same in the app | Both | 23 s |
| 7 | What the model gets | Flat | 27 s |
| 8 | The model writes a request | Software | 22 s |
| 9 | Your code does the work | Flat | 22 s |
| 10 | The answer | Software | 28 s |
| 11 | Two bills, two tickets | Flat | 20 s |
| 12 | When a result is lost | Both | 23 s |
| 13 | Say what went wrong | Flat | 27 s |
| 14 | A right form, a wrong bill | Flat | 22 s |
| 15 | Try it | Both | 22 s |

Total: about 5:48.

### 1. An amount from nowhere

**Picture:** Alice with her phone. The chat: her question and the real invented answer, 54.32 dollars. Then the bill of the company with 84.20 dollars. A row of 20 tries, 12 of them invented.

1. Alice pays her bills with an app, and she asks its chat assistant about one of them.
2. How much is it, and when is it due?
3. The assistant says: fifty-four dollars and thirty-two cents, on the fifth of next month.
4. But the real bill is eighty-four dollars and twenty cents, on the twenty-eighth of December.
5. We asked a small model the same question twenty times.
6. Twelve times it invented an amount, and eight times it said that it cannot see the bill.

### 2. What the model can see

**Picture:** At the left the question goes into the model. At the right, behind a wall, the database with the bills. The code of the app stands between them: it can read both.

1. The bill is in the database of the company.
2. The model never saw this database.
3. It gets only the words of Alice, and it writes text that looks right.
4. But the code of the app can read the database.
5. So the model needs a way to ask the code.

### 3. A shoe in size 38

**Picture:** The shoe shop: a bench, a wall with one shoe of each style, the seller, a door to the stockroom. Alice holds a shoe.

1. Alice sees the same problem in a shoe shop.
2. She likes a shoe on the wall, and she needs it in size thirty-eight.
3. The other sizes are in the stockroom, behind a door.
4. The seller cannot see the shelves from the shop floor.
5. A good seller does not guess, because Alice wants the real shoe.

### 4. The ticket

**Picture:** The seller types on a small device. The ticket from near: number 14, style 207, size 38. It goes to the stockroom.

1. So the seller writes a ticket and stays with Alice.
2. The ticket says what the seller needs: style two hundred seven, size thirty-eight.
3. It also has its own number, fourteen.
4. A colleague in the stockroom gets the ticket.
5. The seller only asks, and the colleague does the work.

### 5. The colleague checks it

**Picture:** The stockroom with shelves full of boxes. The colleague reads the ticket, takes one box from the shelf, and the box goes back with the number 14.

1. The colleague reads each ticket before the walk to the shelf.
2. On some tickets the size is missing, and they go back with a note: write the size.
3. This ticket is complete, so the colleague takes the box from the shelf.
4. The box goes to the shop floor with the number of the ticket.
5. Now the seller knows the answer, and Alice gets her shoe.

### 6. The same in the app

**Picture:** Two columns, the shop at the left and the app at the right: the seller and the model, the ticket and the tool call, the colleague and your code, the shelves and the database, the box and the result.

1. An app can work in the same way.
2. The seller is the model, because it talks to the user.
3. The colleague is your code, and the shelves are the database.
4. The ticket is a tool call.
5. A tool is a function that your code can run, and a call is the request to run it.
6. The box is the tool result.

### 7. What the model gets

**Picture:** The description of one tool as three parts: the name get_bill, what it does, and the field bill_id. It goes to the model with the question of Alice.

1. The seller must know what a ticket can ask for.
2. So your code tells the model about each tool, in three parts.
3. The first part is the name: get bill.
4. The second part says what the tool does, and when to use it.
5. The third part is the field that the model must fill in: the ID of the bill.
6. All of this goes to the model together with the question of Alice.

### 8. The model writes a request

**Picture:** The real output of the model: type tool_use, the id, the name get_bill, the input BILL-1001, and the stop reason tool_use.

1. This time the model does not write an amount.
2. It writes a request: get bill, with the ID from the question.
3. The request also has its own id, like the number on the ticket.
4. Then the model stops, and it gives the reason: tool use.
5. The model ran nothing, and it still does not know the amount.

### 9. Your code does the work

**Picture:** The request goes through three checks: Is this tool in the list? Is the field right? Is it a bill of Alice? Then the code reads the row in the database.

1. Now your code reads the request, as the colleague read the ticket.
2. Is this tool in the list?
3. Is the field filled in correctly?
4. Is this a bill of Alice, or a bill of another person?
5. Only then does your code read the database.
6. It finds one row: eighty-four twenty, on the twenty-eighth of December.

### 10. The answer

**Picture:** The result goes back with the same id. The messages stand in a row: question, request, result. The chat shows the real new answer. A row of 20 tries, 19 right.

1. Your code sends this row back to the model, with the same id.
2. The model keeps nothing between two calls, so your code sends the question and the request again.
3. Now the model can read the amount, and it answers Alice.
4. Bill one thousand one is eighty-four dollars and twenty cents.
5. We ran this twenty times, and nineteen answers had the right amount and date.
6. One run stopped without an answer, and no run invented an amount.

### 11. Two bills, two tickets

**Picture:** Alice asks about two bills. The model writes two requests with two ids. The two results come back, each one next to the request with the same id.

1. Next, Alice asks about two bills in one question.
2. The model writes two requests in one reply, and each one has its own id.
3. Your code runs both, and it sends back two results.
4. The id shows which result belongs to which request.
5. So each request gets exactly one result.

### 12. When a result is lost

**Picture:** The seller waits at the door and asks again. Next to it the model with two requests and no result. A row of 20 runs, 8 of them invented. The real invented answer: 45 and 120 dollars.

1. What happens if a result does not come back?
2. A seller asks the colleague again.
3. A model does not always do that.
4. We left out both results on purpose, and we ran it twenty times.
5. In eight runs, the model invented the amounts.
6. One answer said forty-five dollars and one hundred twenty dollars, and nothing in it looked wrong.

### 13. Say what went wrong

**Picture:** A table with three rows that fill one at a time: the text of the error, the system rule, how many of 20 runs invented an amount: 6, 4, 0.

1. So send a result also when your code did not run the tool.
2. The words of this result are important.
3. With only the words wrong arguments, the model invented an amount in six of twenty runs.
4. Then the text also said what to do next, and it was four of twenty.
5. Then we added one rule for the model: if you have no result, say so.
6. With this rule, it invented nothing in twenty runs.

### 14. A right form, a wrong bill

**Picture:** Alice asks about her water bill, without an ID. A row of 20 runs: 9 ask for the ID, 11 guess one, and 3 of these are right. A request that looks correct: bill_id BILL-1001, but it is the bill for power.

1. One problem stays.
2. Alice asks: how much is my water bill?
3. Her question has no ID.
4. In nine of twenty runs, the model asked her for the ID.
5. In eleven runs, it guessed one, and only three guesses were the water bill.
6. A guessed ID has the right form, so only your code can find the mistake.

### 15. Try it

**Picture:** A list with four things to do. At the right the trip: model, request, your code, result, model.

1. Look at your own app, and find one fact that the model cannot know.
2. Write a tool for it: a name, a description and its fields.
3. Check each request in your code before you run it.
4. Send back one result for each request, also when something fails.
5. And tell the model to say so when it has no result.
