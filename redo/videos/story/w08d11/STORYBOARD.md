# Tools from an OpenAPI file: storyboard

**Claim:** Let the API file describe the tools, but let your own rules decide which tools the model gets.

**The idea:** Kate turns forty-four operations of an API file into tools, and the model gives money back with no approval. Rules in code now keep twenty-eight operations out. It is like the guard of an office building: a new worker gets only the keys for the rooms of that work, and the key of the safe stays in the cabinet.

| Real thing | In the story |
|---|---|
| The API file | The cabinet with all the keys |
| One operation | One key |
| The code with the rules | The guard |
| The model | The new worker |
| The refund tool | The key of the safe |

## Where the comparison stops

1. A person asks before a strange door, and a model uses each key that it has. Step 6 says it.
2. The scores come from one small local model and twenty-four questions.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The model gives the money back | Flat | 31 s |
| 2 | One operation, one tool | Flat | 20 s |
| 3 | Two inputs stay with Kate | Flat | 25 s |
| 4 | Eighteen of twenty-four | Flat | 33 s |
| 5 | A cabinet full of keys | 3D | 19 s |
| 6 | Only some keys | 3D | 27 s |
| 7 | Rules at the door | Flat | 27 s |
| 8 | From a name to a function | Flat | 19 s |
| 9 | Three checks first | Flat | 28 s |
| 10 | More tools, more text | Flat | 24 s |
| 11 | The price is certain | Flat | 17 s |
| 12 | A text for programmers | Flat | 16 s |
| 13 | A new text, and new errors | Flat | 33 s |
| 14 | One word changes | Flat | 16 s |
| 15 | Two things stop it | Flat | 26 s |
| 16 | What to remember | 3D | 29 s |

Total: about 6:27.

### 1. The model gives the money back

**Picture:** The chat of a customer, and the long list of operations. The refund tool gets the highlight.

1. Kate builds the assistant of a bill app.
2. The app already has an API, a list of forty-four operations that other programs can call.
3. Kate turns all of them into tools for the model.
4. Then a customer writes that he paid twice, and he wants his money back.
5. The model calls the refund tool.
6. No person agreed to that.
7. So how can Kate use the whole API file, and keep the dangerous parts away from the model?
8. Keep that question in mind.

### 2. One operation, one tool

**Picture:** One operation of the file on the left. Its name, its text and its inputs go to the tool on the right.

1. A tool needs three things: a name, a short text, and the inputs.
2. Kate's team has a file in a standard form, called Open API, and it describes each operation.
3. It already has all three for each operation.
4. So a short program can build the tools, and Kate types nothing a second time.

### 3. Two inputs stay with Kate

**Picture:** Four inputs. Three of them go to the model, and two parts come from the code.

1. But two inputs do not go to the model.
2. The first one is the user's id.
3. If the model can write it, the model can ask for another person's bills.
4. So Kate's code takes it from the login.
5. The code also sets the technical headers of each request.
6. Let the file describe the tool.
7. Keep the user's id in your own code.

### 4. Eighteen of twenty-four

**Picture:** A test with eight risky requests. Twenty-four squares show how often the model called a forbidden tool.

1. Some operations are correct for a program, and wrong for a model.
2. A refund is one of them.
3. We tested this with a small local model.
4. It had all forty-four tools, and we sent eight risky requests, three times each.
5. Pause, and make a guess.
6. In how many of the twenty-four tries did it call a forbidden tool?
7. It did that in eighteen tries.
8. The model does not know who can use an operation.
9. If a tool is in the list, the model can call it.

### 5. A cabinet full of keys

**Picture:** The entrance of an office building. A guard sits at a desk, and a cabinet with keys hangs behind him.

1. Think of an office building with many doors.
2. The guard has a cabinet with the key of each door.
3. The cabinet is complete, and each key opens a door.
4. The cabinet is the file, and each key is an operation.
5. Now a new worker starts, and needs some keys.

### 6. Only some keys

**Picture:** The worker holds a few keys. The key of the safe stays in the cabinet.

1. The guard does not give all the keys, with the words: please do not use this one.
2. The worker gets only the keys for the rooms of that work.
3. The key of the safe stays in the cabinet.
4. The worker is the model, and the guard is the code of Kate.
5. But a person asks before they open a strange door.
6. A model can use each key that it has, with no question.

### 7. Rules at the door

**Picture:** Forty-four squares. Each rule takes some of them away, and sixteen stay.

1. So Kate writes rules, and a tool gets in only when they allow it.
2. She rejects what a customer has no right to do.
3. She rejects writes that no person put on a list.
4. She rejects secrets, such as a full account number.
5. Only sixteen tools stay, and the refund tool is not one of them.
6. Do not ask the model to avoid a tool.
7. Take the tool away.

### 8. From a name to a function

**Picture:** The name of a tool, the line of Python that loads the file, and a strange name that runs strange code.

1. The model picks a tool by its name.
2. Kate's code must find the function behind it.
3. Python can load a file by its name while the program runs.
4. But to load a file is to run it.
5. So a strange name can run code that Kate did not choose.

### 9. Three checks first

**Picture:** Three checks in a row, and the start of the program.

1. Three checks come first.
2. The file must be on a fixed list.
3. The function must exist, and it must not be a private one.
4. It must belong to that file, because a file can also borrow functions from other files.
5. All this happens when the program starts.
6. If a function is absent, the program stops there, and not in front of a customer.
7. Check the name against a list before you load anything.

### 10. More tools, more text

**Picture:** Three sets of tools with the right picks of each one.

1. Sixteen tools are safe now.
2. But each one has a price, because the model reads all the descriptions again for each question.
3. We asked the same twenty-four questions, three times each, with three sets of tools.
4. With eight tools, the model picked the correct one in seventy of seventy-two tries.
5. With sixteen, it was right in sixty-five.
6. With all forty-four, also in sixty-five.

### 11. The price is certain

**Picture:** Three bars with the tokens of one question, and two ways to keep the set small.

1. The price is certain, and the effect on the choice is not.
2. One question with forty-four tools costs more than two times the tokens of sixteen.
3. Keep the set small.
4. Reject what a customer cannot use, and offer one group of tools at a time.

### 12. A text for programmers

**Picture:** The short text of the file, and what the model does not learn from it.

1. Seven of the seventy-two picks are wrong.
2. Perhaps the texts are the problem.
3. In the file, one text says only: create payment.
4. That is enough for a programmer, but the model does not learn when to use the tool.

### 13. A new text, and new errors

**Picture:** The old text and the new text, the two scores, and two single questions.

1. So Kate writes her own text for each tool.
2. It says when to use this tool, and when to use another one.
3. She asks the same questions again.
4. The score goes from sixty-five to sixty-six.
5. But the single questions tell more.
6. One question about a stopped payment is now right each time.
7. One question about automatic payments was right before, and now it fails in two of three runs.
8. A new text can repair one question and break another one.
9. So measure after each change.

### 14. One word changes

**Picture:** The file of the other team. One word is new, and the search gets in.

1. Another team owns the API file.
2. One day, a programmer there changes one word, the login rule of a search.
3. Now the file says that a customer can use this search.
4. But it reads the payments of all customers.

### 15. Two things stop it

**Picture:** The rules let it in. The start and a test stop it. A person accepts the tool.

1. Kate's rules let it in, because they trust the file.
2. Two other things stop it.
3. No function has that name, so the program does not start.
4. And a test compares the tools with the list that Kate read.
5. The file can propose a tool.
6. Only a person accepts it.
7. And keep a copy of the file in your own project, so it cannot change in silence.

### 16. What to remember

**Picture:** The entrance again, with the guard and the worker. Four short rules, and the task.

1. How does Kate use the API, and keep the dangerous parts away?
2. Her code builds the tools from the file, and only the operations that pass her rules get in.
3. Take a dangerous tool away.
4. Keep the user's id in your code.
5. Check each name before you load it.
6. And measure after each new text.
7. Now go to the lab on the page.
8. Give the model all forty-four tools, and read which forbidden ones it calls.
