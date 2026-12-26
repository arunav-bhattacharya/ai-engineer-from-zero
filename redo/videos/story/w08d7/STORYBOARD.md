# Build: 3-tool agent: storyboard

**Claim:** A model can pay a bill safely when your code holds the guards: a stop before the write tool, a check of what is left, and a test that reads the table.

**The idea:** An assistant pays a bill, and nobody said yes. Emma, its developer, sorts its three tools: two read, one moves money. She puts a stop into the loop, a key and a check of what is left into the tool, and a script that reads the payments table. The desk for returns with the key of the manager comes one time, in steps 3 and 4.

| Real thing | In the story |
|---|---|
| The new cashier | The model |
| A look at a receipt | A read tool |
| The drawer with the money | The write tool |
| The key of the manager | The stop in the code |

## Where the comparison stops

1. A cashier stops when something is odd, and the model does not. Step 4 says it.
2. The counts are real runs of the lab: ten tries of the opening question with qwen3.5:4b, 240 tries for step 9, 70 chats for each version of the tool in step 11, 120 tries in step 13.
3. The bills, the shop and the customer are examples.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The payment that nobody approved |  | 36 s |
| 2 | Three tools, and one can do harm |  | 35 s |
| 3 | The desk for returns |  | 25 s |
| 4 | Who is who at the desk |  | 26 s |
| 5 | The model asks, your code runs |  | 28 s |
| 6 | Only the bills of this customer |  | 30 s |
| 7 | An error that helps |  | 26 s |
| 8 | The stop in your code |  | 31 s |
| 9 | What only a person sees |  | 30 s |
| 10 | The same request again |  | 24 s |
| 11 | A new date, a new key |  | 30 s |
| 12 | Do not trust the reply |  | 25 s |
| 13 | Six requests, twenty times each |  | 31 s |
| 14 | Agent, form, or fixed program? |  | 34 s |
| 15 | Dos and don’ts |  | 47 s |
| 16 | The whole picture, and your turn |  | 31 s |

Total: about 8:10.

### 1. The payment that nobody approved

**Picture:** A customer on the steps of a university asks what is due, and the assistant pays at once. Behind the scene, the payment falls through one pipe from the assistant to the account, because the place for a stop is open. At the title, the stop closes: the payment waits for a yes, and it goes through one time.

1. A customer asks the assistant of your bill app: what do I owe? Please take care of it.
2. The customer wants to see the amount first, and then say yes. But the assistant pays at once.
3. Eighty-four dollars and twenty cents leave the account. Nobody said yes.
4. The assistant guessed what the words mean, and no line of your code stopped it.
5. It has a write tool: a function that changes something, and here it moves money.
6. In this video, you put a stop in front of it, let it pay only once, and prove both.

### 2. Three tools, and one can do harm

**Picture:** Emma, the terminal with the question and the payment, and three tool cards: two read, one writes.

1. Emma is the developer of this assistant. It has no stop yet. She asks it this question ten times.
2. In four of ten tries, it paid at once. In the other six, it paid nothing.
3. So it depends on luck, and money must not depend on luck.
4. The assistant is an agent: a model that chooses its next tool itself. It has three of them.
5. One finds bills, and one reads the status of a payment. They change nothing.
6. The third one schedules a payment. This is the one that can do harm.

### 3. The desk for returns

**Picture:** A shop. A new cashier at the desk, a lamp, a receipt, a closed money drawer, the manager with a key.

1. Emma knows such a rule from a shop. She brings a lamp back to the desk.
2. The cashier is new and very polite. He can look at each receipt as often as he likes.
3. But he cannot open the drawer with the money. The manager must turn a key.
4. The till also shows how much is left on this receipt. After a refund, it shows zero.

### 4. Who is who at the desk

**Picture:** Four rows: cashier and model, a look at a receipt and a read tool, the drawer and the write tool, the key and the stop in the code.

1. The cashier is the model. A look at a receipt is a read tool, and it is free.
2. The drawer is the write tool, and the key is a stop in your code.
3. A sign on the wall can say: ask the manager. But only the key keeps the drawer closed.
4. The cashier has good sense, and the model has not. So the checks in code must hold alone.

### 5. The model asks, your code runs

**Picture:** Model, loop and tools in a row. A request comes out of the model, and the loop runs it and sends the result back.

1. Where does the stop go? Look at how the parts work together.
2. The model never runs a tool. It writes a request: a name and some values.
3. A small loop in your code reads the request, runs the tool, and sends the result back.
4. So each request passes through your loop. That is the place for the stop.
5. The loop also counts. After eight calls, it ends the turn and offers a person.

### 6. Only the bills of this customer

**Picture:** The code of the find tool. The value of the model and the id from the login go into one query. A bill of another user stays outside.

1. First, the two read tools. They run with no question, so they must not show too much.
2. The model gives only one value: a part of the company name, such as power.
3. Your code adds the user from the login. The model never sees this id, and it cannot send one.
4. So a bill of another customer looks like a bill that does not exist.
5. Emma asks for one. The answer is: no such bill for this user.

### 7. An error that helps

**Picture:** The terminal with two bad requests and two errors that say what is possible.

1. Then the write tool. It checks each value, also when the model is sure.
2. A payment of five thousand dollars on a small bill? The tool says: at most eighty-four twenty.
3. A date from last week? The tool says that it is in the past, and it names today.
4. A good error tells the model what it can do next. So it can repair its request alone.

### 8. The stop in your code

**Picture:** The request to pay comes to a gate of glass. The question goes to the customer. Only a yes opens it.

1. Now the stop itself. The loop has a short list of the tools that need a yes.
2. If the request is for one of them, the loop does not run it. It asks the customer.
3. The customer sees the company, the amount and the date, and says yes or no.
4. Only a yes to these exact values opens the way. No answer is a no.
5. The model can miss a sentence in its prompt. It cannot jump over a step of your loop.

### 9. What only a person sees

**Picture:** The request of $5,000, the refusal, and then the smaller payment that nobody asked for.

1. Why a person, if the tool checks each value? Because some mistakes look right.
2. In a test, a user asked for a payment of five thousand dollars. The tool refused it.
3. In three of two hundred and forty tries, the model then paid the small bill instead.
4. The code finds no fault: the bill is open, the amount fits. But the user did not ask for it.
5. Only the person who reads the amount can see that.

### 10. The same request again

**Picture:** Four values go into one key. The same key finds the first payment in the table.

1. A yes is not enough. A customer is not sure that it worked, and asks again.
2. So the tool makes a key from four values: user, bill, amount and date.
3. It saves the key with the payment. If the same request comes again, the key is there already.
4. Then the tool sends the first payment back, and it pays nothing new.

### 11. A new date, a new key

**Picture:** Two keys side by side, and the bill as a glass tray that has room for one payment only. The second block falls.

1. But the customer writes: please pay it again tomorrow. Now the date is different.
2. A different date gives a different key. So the tool sees a new request, and it pays.
3. With the key alone, twelve of seventy test chats paid one bill two times.
4. So Emma adds a second check. The tool adds up what is paid already, and sees what is left.
5. When nothing is left, it refuses. With both checks, no chat of seventy paid two times.

### 12. Do not trust the reply

**Picture:** The reply says done, but the table of payments is empty. A script resets, asks, says yes, and reads the table.

1. How does Emma prove that all this works? She does not read the replies.
2. The model can write: done, your payment is scheduled. And the table is empty.
3. So she writes a small script. It resets the data, sends a request, and says yes each time.
4. Then it reads the table of payments, and it compares the rows with the rows that must be there.

### 13. Six requests, twenty times each

**Picture:** Six rows with twenty squares each, and three numbers: right, a question and no payment, two payments.

1. One good run proves little. So the script sends six requests, and each one twenty times.
2. One asks two times, one is for a paid bill, one is for the bill of another person.
3. A small model on her own computer was right in one hundred and twelve of one hundred and twenty.
4. Most misses were harmless: the model asked a question, and it paid nothing.
5. No bill was paid two times. Not because the model is good, but because the checks hold.

### 14. Agent, form, or fixed program?

**Picture:** Three questions, each with its answer.

1. Does each payment need an agent? Look at the steps.
2. Does the customer always pay one known bill? A button is faster, and it has no model.
3. Are the steps the same each time? Then write a fixed program, with a model in one step.
4. Does the next step depend on the last answer? Then an agent fits.
5. What do I owe, and can you pay the oldest bill? Nobody knows the steps before.
6. And if an action cannot be undone, always put a person in front of it.

### 15. Dos and don’ts

**Picture:** Two columns: four rules to follow, four things to leave out, each with its reason.

1. Four things to do, and four things to leave out.
2. Do put the stop into the loop, before the write tool runs.
3. Do take the user from the login. A value from the model can be wrong.
4. Do check what is left, and save the payment in the same transaction. Two can come at once.
5. Do test with the table, and many times.
6. Do not put the stop only into the prompt. The model can miss it.
7. Do not trust the key alone. A new date makes a new key.
8. Do not show the customer only a button with yes. Show the amount, the company and the date.
9. Do not give the assistant a write tool that it does not need.

### 16. The whole picture, and your turn

**Picture:** The request passes the stop and the check of what is left, and one payment lands in the table. Two things to do.

1. Now the whole picture. Read tools run at once, and the user comes from the login.
2. The write tool waits for a yes in your code. Then the tool checks what is left.
3. One payment is in the table, and a script reads this table many times.
4. Now it is your turn. Look at each tool in your own agent. Which ones change something?
5. Then find the line of code that stops them. Is it code, or is it only a sentence?
