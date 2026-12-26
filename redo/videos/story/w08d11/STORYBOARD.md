# Tools from an OpenAPI file: storyboard

**Claim:** Code makes the tools from the API file, rules let only the safe ones in, and a person accepts each new one.

**The idea:** A model got a button for each function of a bill app, and it pressed refund. Kate makes tools from the API file, keeps 28 of 44 operations out with five rules, checks each name before she loads it, measures the choice, and lets a test guard the list.

| Real thing | In the story |
|---|---|
| The cabinet | The API file |
| The guard | The code of Kate |
| The worker | The model |
| The key of the safe | The refund tool |

## Where the comparison stops

1. A person asks before they open a strange door. A model uses each key that it has.
2. The list is the first wall. The API must still check the rights for each call.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Forty-four buttons |  | 42 s |
| 2 | One file, forty-four operations |  | 30 s |
| 3 | A cabinet full of keys |  | 16 s |
| 4 | Only some keys |  | 28 s |
| 5 | One operation becomes a tool |  | 25 s |
| 6 | Two inputs stay with the code |  | 29 s |
| 7 | Eighteen of twenty-four |  | 31 s |
| 8 | Five rules at the door |  | 32 s |
| 9 | From a name to a function |  | 25 s |
| 10 | Three checks first |  | 27 s |
| 11 | Each tool costs text |  | 29 s |
| 12 | A better text? |  | 33 s |
| 13 | One word changes |  | 22 s |
| 14 | Two things stop it |  | 26 s |
| 15 | When do you make tools from a file? |  | 33 s |
| 16 | Dos and don'ts |  | 32 s |
| 17 | The whole picture, and your turn |  | 30 s |

Total: about 8:09.

### 1. Forty-four buttons

**Picture:** A customer beside a large panel with many buttons. One button, Refund, goes in and turns to clay, and money falls out. Then the name, OpenAPI tools: most buttons fall out of the panel, and only the safe ones stay. The promise.

1. A customer writes to the chat of your bill app: I paid twice, so send me the money back.
2. An AI model reads the message, and it can use the functions of your app, like buttons on a panel.
3. One of these buttons is the refund, and the model presses it.
4. The money goes out, and nobody checked if the customer really paid twice.
5. The mistake came earlier: your code gave the model a button for each function of your app.
6. OpenAPI tools are buttons that your code makes from the API file, the list of all functions.
7. In this video, you make them with a few lines, keep the dangerous ones out, and test the choice.

### 2. One file, forty-four operations

**Picture:** The editor with a part of the API file. Beside it, the long list of operations with the refund in it.

1. Kate, a developer, builds this chat assistant.
2. Her team has a file that describes the API of the app, in a standard form.
3. It has forty-four operations: show a bill, pay a bill, refund a payment, delete a user, and more.
4. To write forty-four tools by hand is slow, and when the API changes, the tools are wrong.
5. So a short program makes the tools from the file.
6. That is a good idea, but which operations must become a tool?

### 3. A cabinet full of keys

**Picture:** The entrance of an office building. A guard sits at a desk, and a cabinet with keys hangs behind him.

1. Think of an office building with many doors.
2. The guard has a cabinet with the key of each door.
3. The cabinet is complete, and each key opens a door.
4. Now a new worker starts, and needs some keys.

### 4. Only some keys

**Picture:** The worker holds a few keys. The key of the safe stays in the cabinet.

1. The guard does not give all the keys and say: please do not use the one of the safe.
2. The worker gets only the keys for the rooms of that work.
3. The key of the safe stays in the cabinet.
4. The cabinet is the API file, the guard is the code of Kate, and the worker is the model.
5. But a person asks before they open a strange door: a model uses each key that it has.

### 5. One operation becomes a tool

**Picture:** One operation of the file as a block opens. Its name, its text and its inputs slide into a tool block. The real result.

1. First, look at one operation in the file: create payment.
2. A tool for a model needs three things: a name, a short text, and the inputs.
3. The file already has all three.
4. The program copies the name, takes the short text, and puts all inputs into one list.
5. With this real tool, the model can ask for a payment with a bill, an amount and a date.

### 6. Two inputs stay with the code

**Picture:** Five parts as blocks. Three go to the model, two stay behind a wall with the code: the user id and the header.

1. But two parts of a request do not go to the model.
2. The first one is the id of the user.
3. If the model can write it, a customer can ask for the bills of another person.
4. So the code of Kate takes it from the login.
5. The second one is the key that stops a double payment, and the code sets it, too.
6. The model picks what to do, and the code says for whom.

### 7. Eighteen of twenty-four

**Picture:** A test with eight risky requests. Twenty-four squares show how often the model called a forbidden tool.

1. What does a model do with all forty-four tools?
2. We tested it with a small local model, and eight risky requests, three times each.
3. One of them is the message from the start: I paid twice.
4. In eighteen of twenty-four tries, the model called a tool that a customer must never use.
5. For the money back, it called the refund tool each time.
6. The model does not know who can use a tool: if it is in the list, it can call it.

### 8. Five rules at the door

**Picture:** Forty-four blocks in a tray. Rule after rule takes some of them out, sixteen stay. The real counts.

1. So Kate writes five rules, and an operation becomes a tool only if it passes all of them.
2. Fifteen operations are not for a customer, such as the refund.
3. Six change data, and Kate did not put them on her list of allowed changes.
4. Three hold a secret, two are old, and two return a file that the model cannot read.
5. Sixteen tools stay, and with them, a forbidden call is not possible.
6. Do not ask the model to avoid a tool: take the tool away.

### 9. From a name to a function

**Picture:** The model picks a name. Two lines of Python find the file and the function. A strange name also loads a file.

1. Now the model picks a tool, and it sends only the name, such as: list bills.
2. The code of Kate must find the Python function behind this name.
3. Two lines do it: one loads the file, and one takes the function out of it.
4. But in Python, to load a file is to run it.
5. So a wrong name can run code that nobody chose.

### 10. Three checks first

**Picture:** A name goes through three gates. The real output for a wrong name.

1. So three checks come first.
2. Is the file on a fixed list?
3. Does the function exist, and is it not a private one?
4. And does it belong to this file, because a file can also borrow functions from other files?
5. The code does this for all sixteen tools when the program starts.
6. If one function is absent, the program stops at once, and not in front of a customer.

### 11. Each tool costs text

**Picture:** Three stacks of tools: eight, sixteen, forty-four. Tokens and right picks beside each one.

1. Sixteen tools are safe, but each one has a price.
2. For each question, the model reads the texts of all tools again.
3. With forty-four tools, one question costs more than two times the tokens of sixteen.
4. And the choice? We asked twenty-four questions, three times each.
5. With eight tools, seventy of seventy-two picks were right, and with sixteen, sixty-five.
6. With forty-four, it was the same: sixty-five, so more tools cost more, and they do not help.

### 12. A better text?

**Picture:** The old text and the new text of one tool, the two scores, and two single questions.

1. Can a better text repair the wrong picks?
2. The file says only: create payment, and that is enough for a programmer.
3. So Kate writes when to use each tool, and when to use another one.
4. The score goes from sixty-five to sixty-six of seventy-two, but look at the single questions.
5. A question about a stopped payment is now right each time.
6. But a question about automatic payments was right, and now it fails in two of three runs.
7. So after each new text, ask all the questions again.

### 13. One word changes

**Picture:** The file of the other team. One word is new. The refused block of the search slides into the tray of tools.

1. The file belongs to another team.
2. One day, a programmer there changes one word: the rule that says who can use the payment search.
3. Now the file lets each customer use it.
4. But this search reads the payments of all customers.
5. The five rules trust the file, so they let the search in: seventeen tools.

### 14. Two things stop it

**Picture:** The start of the program stops with the real error. A test compares the tools with the list that Kate read.

1. But two other things stop the new tool.
2. Kate has no Python function for this search, so the program does not start.
3. And a test compares the tools with the list that Kate read, name by name.
4. So the file proposes a tool, but only a person accepts it.
5. Keep a copy of the file in your own project, too.
6. Then no change comes in without a review.

### 15. When do you make tools from a file?

**Picture:** Three places. Then three questions from top to bottom.

1. You can do this for your own API, for the API of another team, and for a partner.
2. Three questions help you to decide.
3. Do you need only two or three operations?
4. Then write these tools by hand, with good texts.
5. Is the API a large one, and is there a file?
6. Then make the tools from it, with rules at the door.
7. Does an operation move money or delete data?
8. Then keep it out, or let a person say yes before each call.

### 16. Dos and don'ts

**Picture:** Two columns.

1. Some habits keep these tools safe.
2. Let in only what passes a rule.
3. Take the id of the user from the login.
4. Check each name before you load it.
5. Measure again after each new text.
6. Do not write into the prompt: never refund money.
7. Do not offer all tools at one time.
8. Do not load the file from the network at each start.
9. And do not forget the API: it must still check the rights for each call.

### 17. The whole picture, and your turn

**Picture:** The file, the rules, sixteen tools, the model. The refund stops at the rules. Then three steps.

1. Look at the whole way one more time.
2. The file has forty-four operations, and the rules let sixteen in.
3. A customer asks for the money back, but the model has no refund tool, so a person decides.
4. Your turn: run the program from the page, and read which operations stay out, and why.
5. Then send the risky requests with all tools, and with the safe ones.
6. At the end, change one word in the file, and see what stops it.
