# Open models and fine-tuning in one picture: storyboard

**Claim:** Fix a weak AI feature in the cheapest place first, and let a small test give the score: the prompt, then RAG, then training.

**The idea:** Kate is a developer. Her ticket bot gives one refund ticket in five the wrong label, and a colleague wants to train a model. She writes thirty tickets as a test, adds one rule to the prompt, and all thirty are right. Then she looks at open models: the license, the score, the data and the memory. She knows the order from her first job: a rule costs a minute, a price list keeps the facts, and a course costs weeks.

| Real thing | In the story |
|---|---|
| The model | The new colleague |
| The wrong label | The wrong tray |
| The prompt | The rule that Kate told him |
| RAG | The price list on the desk |
| Fine-tuning | The course |
| An old fact in the weights | An old price in his head |

## Where the comparison stops

1. A colleague learns from each talk. A model does not: it needs the rule in each call.
2. The memory and the license of an open model have no partner in the office. The video shows them flat.
3. The scores are real runs of open models on our computer. The company and the tickets are examples.
4. The numbers for memory are the example 8B shape of the lesson. The limit is the real value of a Mac with 32 GB.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The letter in the wrong box |  | 43 s |
| 2 | An issue for Kate |  | 29 s |
| 3 | The wrong tray |  | 33 s |
| 4 | Three tools, three changes | Flat | 21 s |
| 5 | Each tool in the office |  | 26 s |
| 6 | First, thirty tickets as a test |  | 37 s |
| 7 | One clear rule more |  | 34 s |
| 8 | The late fee changes | Flat | 33 s |
| 9 | A label is a habit | Flat | 30 s |
| 10 | Who holds the weights? |  | 31 s |
| 11 | The page of an open model |  | 37 s |
| 12 | The same tickets, another model |  | 44 s |
| 13 | Data, cost and control |  | 35 s |
| 14 | Count the weights | Flat | 31 s |
| 15 | The text needs memory too | Flat | 30 s |
| 16 | Which one, and when? |  | 34 s |
| 17 | Dos and don'ts |  | 37 s |
| 18 | The whole picture, and your turn |  | 36 s |

Total: about 10:00.

### 1. The letter in the wrong box

**Picture:** The owner of a small shop, the phone with the message, and behind the scene the AI model that sorts letters into two boxes. One refund letter in five falls into the wrong box, and the pile grows. At the title: training is the big fix. With one clear rule, all letters go to the right box.

1. A customer writes to your company: I paid a late fee by your mistake, please pay it back.
2. Your bot reads each message with an AI model, and sends it to the right team.
3. But this one lands in the wrong box, and nobody in that team can pay money back.
4. One refund message in five goes the same way, and the pile grows each day.
5. One fix is fine-tuning: you train the model a little more, on your own examples.
6. But it is the slowest fix, and sometimes one clear rule in the instructions is enough.
7. In this video, you see which fix comes first, when to train, and what a model license allows.

### 2. An issue for Kate

**Picture:** Kate, the message with the wrong label, the issue of the refund team, then the idea of a colleague.

1. Kate is a developer, and she builds such a bot for Pay River, a bill company.
2. Her bot gives each message one of four labels, and the label chooses the team.
3. This morning, the refund team opens an issue: one refund ticket in five has the wrong label.
4. A colleague has an idea: train a model on our old tickets.
5. Kate says: first I look for a fix that is faster and costs less.

### 3. The wrong tray

**Picture:** An office. A colleague behind a desk with three trays, then the rule, the price list and the course.

1. Kate knows this problem from her first job, in an office with a lot of mail.
2. A new colleague put the letters into three trays, and one bill in five went into the wrong tray.
3. So first she told him one clear rule: a letter with an amount to pay goes into the blue tray.
4. For the prices, she gave him the list, and he looked there before he answered a customer.
5. A course of some weeks is slow and expensive, so it was only for mistakes that stayed.

### 4. Three tools, three changes

**Picture:** The call to the model grows: the prompt, the text that RAG finds, the model itself.

1. You have three tools, and each one changes something different.
2. The prompt changes what you send to the model.
3. RAG changes what the model can read, because your code finds the right text and adds it.
4. Fine-tuning changes the model itself, because you train it a little more on your own examples.

### 5. Each tool in the office

**Picture:** The three tools at the right, each one joined to its thing in the office.

1. Each tool has its place in that office.
2. The prompt is the rule that she told him.
3. RAG is the price list, because he read the right line before he answered.
4. Fine-tuning is the course, because it changes the colleague himself.
5. The rule cost one minute, and the course costs weeks.
6. So the order for the bot is the same: the cheapest fix first.

### 6. First, thirty tickets as a test

**Picture:** The editor with a file of tickets, then the terminal with the score and the two mistakes.

1. Back at her desk, Kate does not change the bot yet, because first she needs a score.
2. She writes a file with thirty short tickets, and next to each ticket stands the right label.
3. A small program sends each ticket to the model and compares the two labels.
4. Such a test is called an eval.
5. She runs it, and the model gets twenty-eight of thirty right.
6. Both mistakes are refund tickets, and there are ten of them, so this is one in five.
7. Both tickets mention a late fee, but the customer wants the money back.

### 7. One clear rule more

**Picture:** The prompt in the editor: the old line, then a green rule and two examples. Below, the terminal with the new score.

1. Now Kate changes only one thing: the prompt.
2. The old prompt gives the names of the four labels, and nothing more.
3. So the model must guess what to do when a refund ticket mentions a late fee.
4. She adds one rule: money back is always a refund, because another team sends the money.
5. And she adds two examples: a refund, and a question about the late fee.
6. Then she runs the same thirty tickets again, and all thirty are right.
7. This took minutes, and no training.

### 8. The late fee changes

**Picture:** The fee drops from 35 to 25 dollars. One document changes, and the model with the old fee stays behind.

1. The bot also answers questions, for example about the late fee.
2. Now this fee changes, from thirty-five dollars to twenty-five.
3. Pause, and make a guess.
4. Is training a good way to teach the bot the new fee?
5. No.
6. The fee is a fact, and facts change.
7. With RAG, you edit one document, and the next answer has the new fee.
8. After training, the old fee can still come out of the model, and each change needs a new run.

### 9. A label is a habit

**Picture:** Two columns: facts and habits, and the tool of each one.

1. The label of a ticket is different.
2. It is a habit, because the bot must do it in the same way for every ticket.
3. A fixed set of labels, a format and a tone are habits.
4. Training can teach a habit.
5. But the prompt comes first here too.
6. Train only when the eval still shows a gap after a better prompt.
7. RAG changes what the model knows.
8. Fine-tuning changes how it behaves.

### 10. Who holds the weights?

**Picture:** A file of numbers on a laptop, and a model behind the wall of its vendor.

1. The labels are right now, but the manager of Kate asks: whose model is this, and may we use it?
2. The main part of a model is its weights, the numbers that it learned.
3. An open model gives you those weights as a file on your own disk.
4. A closed model runs only on the servers of its vendor, and your code reaches it over the network.
5. The bot of Kate uses an open model, and it runs on her own computer.

### 11. The page of an open model

**Picture:** The page of an open model on Hugging Face: name, license, files. Then three licenses in a table.

1. For the second question, Kate opens the page of her model.
2. The page is on Hugging Face, a site where companies share their models.
3. It shows the size, the files with the weights, and the license.
4. The license says what you may do with the model.
5. This one lets her change the model and sell a product with it, if she keeps the notices.
6. Others add limits.
7. One well-known model needs a separate license above seven hundred million users a month.
8. So read the license before you build a product on a model.

### 12. The same tickets, another model

**Picture:** The terminal with one changed setting, then a table: model, right labels, size.

1. The bot must run on a small server later, so Kate also tests a smaller model.
2. The program and the prompt stay the same, because only the name of the model changes.
3. The smaller model needs about half of the memory.
4. But it gets twenty-eight of thirty right, and both mistakes are new.
5. Two questions about automatic payments get the label late fee.
6. So the score of one model says nothing about another one, and each model needs its own run.
7. Kate keeps the larger model, because it has all thirty right and still fits into the memory.
8. A closed model can take the same test, with the name of its vendor and a key.

### 13. Data, cost and control

**Picture:** A table with two columns fills with the three questions.

1. The score is not the only question, so Kate also asks where the data goes.
2. With an open model on your machine, the message of a customer never leaves it.
3. A closed model reads the message at the vendor.
4. Next, she asks how the cost grows.
5. Your own hardware costs money at the start, and then each token is cheap.
6. A token is a small piece of text, and a vendor bills you for each one.
7. The vendor can also retire its model, but you keep your own file.

### 14. Count the weights

**Picture:** Eight billion times two bytes, then times half a byte, as bars on one scale.

1. The open model has one more price, and that is memory.
2. The weights must fit, and so must the working data of the model.
3. The first rule is a small multiplication.
4. Take a model with eight billion weights.
5. At two bytes for each weight, it needs sixteen gigabytes.
6. At four bits, which is half a byte, it needs only four.
7. The smaller form loses some quality, so run your eval on the form that you plan to ship.

### 15. The text needs memory too

**Picture:** Bars of the working data beside the weights, and the limit of the graphics processor.

1. The working data comes on top.
2. The model keeps notes about each token that it read, and these notes grow with the text.
3. For an example model of this size, a very long text adds about seventeen gigabytes.
4. That is more than the four gigabytes of the model itself.
5. A Mac with thirty-two gigabytes gives about twenty-seven of them to the graphics processor.
6. So count the weights and the text together.
7. Both must fit.

### 16. Which one, and when?

**Picture:** A table that fills row by row: what you see, and what fits.

1. So which fix or which model do you take, and when?
2. A rule is not clear to the model: change the prompt, and stop when the score is good.
3. The model needs a fact that changes: use RAG.
4. A habit is still wrong after a better prompt: then training is worth its price.
5. The data must stay inside your company: take an open model.
6. The job is hard and the quality matters most: take a closed model.
7. Many teams use both kinds in one product.

### 17. Dos and don'ts

**Picture:** Two columns: three things to do, three things not to do, each with its reason.

1. Three things to do, and three things not to do.
2. Write the test before the fix, because a good guess is not a score.
3. Change one thing at a time, so you know what helped.
4. Test the model in the size that you plan to run, because a smaller form loses some quality.
5. Do not train facts into a model, because the old fact can stay in it.
6. Do not use a download before you read its license.
7. And do not forget what training costs: when the vendor replaces the model, you must train again.

### 18. The whole picture, and your turn

**Picture:** The ladder of the three fixes with the score at each step, then the file with the choice, then three things to do.

1. This is the whole picture.
2. The score comes first, and then the prompt.
3. RAG is for facts, and training is for a habit that stays wrong.
4. Kate writes her choice into a file in the repository: the model, its license and the score.
5. With this file, the next developer knows why the bot uses this model.
6. Now it is your turn: write ten real messages with the right label.
7. Run them, and note the score.
8. Then add one clear rule to the prompt, and run the same ten again.
