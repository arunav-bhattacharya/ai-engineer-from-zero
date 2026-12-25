# Open models and fine-tuning in one picture: storyboard

**Claim:** Fix a weak AI feature in the cheapest place first: the prompt, then RAG, then fine-tuning.

**The idea:** A ticket bot puts one refund ticket in five under the wrong label. Kate knows this from her office, where a new colleague puts bills into the wrong tray. A clear rule costs a minute, a price list keeps the facts fresh, and a course is the slowest and most expensive fix. The prompt, RAG and fine-tuning have the same order.

| Real thing | In the story |
|---|---|
| The model | The new colleague |
| The wrong label | The wrong tray |
| The prompt | The rule that Kate tells him |
| RAG | The price list on the desk |
| Fine-tuning | The course |
| An old fact in the weights | An old price in his head |

## Where the comparison stops

1. A colleague learns from each talk. A model does not: it needs the rule in each call.
2. The memory and the license of an open model have no partner in the office. The video shows them flat.
3. The numbers for memory are the example 8B shape of the lesson. The limit is the real value of a Mac with 32 GB.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A wrong label | Flat | 15 s |
| 2 | One ticket in five | Flat | 22 s |
| 3 | The wrong tray | 3D | 29 s |
| 4 | Three tools, three changes | Flat | 19 s |
| 5 | Each tool in the office | Both | 20 s |
| 6 | Score first, then the prompt | Flat | 25 s |
| 7 | A hidden cost | Flat | 11 s |
| 8 | The late fee changes | Flat | 27 s |
| 9 | A new price list | 3D | 19 s |
| 10 | A label is a habit | Flat | 27 s |
| 11 | Who holds the weights? | Flat | 17 s |
| 12 | Open weights, not open source | Flat | 15 s |
| 13 | Read the license | Flat | 22 s |
| 14 | Is the quality enough? | Flat | 23 s |
| 15 | Data, cost and control | Flat | 27 s |
| 16 | Many teams use both | Flat | 9 s |
| 17 | Count the weights | Flat | 29 s |
| 18 | The text needs memory too | Flat | 27 s |
| 19 | The cheapest place first | Both | 31 s |

Total: about 6:55.

### 1. A wrong label

**Picture:** Kate with her phone, her message, the ticket bot and the label late fee. The ticket goes to the wrong team.

1. Kate paid a bill twice, and she writes to the company Pay River: please send one back.
2. A ticket bot reads her message and gives it the wrong label.
3. So her ticket goes to the wrong place, and she waits.

### 2. One ticket in five

**Picture:** Five refund tickets, one with the wrong label. Then the idea of a teammate, with its time and cost.

1. She is not alone.
2. The bot puts one refund ticket in five under the wrong label.
3. A teammate has an idea: train a model on our old tickets.
4. That is the slowest fix, and the most expensive one.
5. So what do you fix first, and when is training the right answer?
6. Keep that question in mind.

### 3. The wrong tray

**Picture:** The office of Kate. A colleague behind a desk with three trays, then the rule, the price list and the course.

1. Kate knows this problem from her own small company.
2. A new colleague puts the letters into three trays, and one bill in five goes into the wrong tray.
3. So first she tells him one clear rule: a letter with an amount to pay goes into the blue tray.
4. For the prices, she gives him the list, and he looks there before he answers a customer.
5. A course of some weeks is slow and expensive, so she pays for it only if he still makes mistakes.

### 4. Three tools, three changes

**Picture:** The call to the model grows: the prompt, the text that RAG finds, the model itself.

1. You have three tools, and each one changes something different.
2. The prompt changes what you send to the model.
3. RAG changes what the model can read, because your code finds the right text and adds it.
4. Fine-tuning changes the model itself, because you train it a little more on your own examples.

### 5. Each tool in the office

**Picture:** The three tools at the right, each one joined to its thing in the office.

1. Each tool has its place in the company of Kate.
2. The prompt is the rule that she tells him.
3. RAG is the price list, because he reads the right line before he answers.
4. Fine-tuning is the course, because it changes the colleague himself.
5. The rule costs one minute, and the course costs weeks.

### 6. Score first, then the prompt

**Picture:** An eval table with a score, then the prompt with a rule, a reason and an example.

1. Before you use any of them, write an eval.
2. An eval is a set of test tickets with the right labels, and it gives each fix a score.
3. Without it, you cannot know if a change helped.
4. Then start with the prompt.
5. Give a clear rule for each label, with a reason and an example.
6. This takes minutes, and it often repairs a wrong label with no training.

### 7. A hidden cost

**Picture:** A new model of the vendor arrives, and the training starts again. A stair of three costs.

1. Fine-tuning also has a hidden cost.
2. When the vendor replaces the model, you must train again.
3. So fix the problem in the cheapest place first.

### 8. The late fee changes

**Picture:** The fee drops from 35 to 25 dollars. One document changes, and the model with the old fee stays behind.

1. Now the late fee at Pay River changes, from thirty-five dollars to twenty-five.
2. Pause, and make a guess.
3. Is training a good way to teach the bot the new fee?
4. No.
5. The fee is a fact, and facts change.
6. With RAG, you edit one document, and the next answer has the new fee.
7. After training, the old fee can still come out of the model, and each change needs a new run.

### 9. A new price list

**Picture:** The office again: a new list on the desk, and the old price in the head of the colleague.

1. The prices of Kate change too, each spring.
2. She does not send her colleague to a new course for that.
3. She puts a new price list on his desk, and he reads the new price there.
4. If he learned the old price by heart, he can still say it to a customer.

### 10. A label is a habit

**Picture:** Two columns: facts and habits, and the tool of each one.

1. The label of Kate is different.
2. It is a habit, a pattern that the bot needs in every reply.
3. A fixed set of labels, a format and a tone are habits.
4. Training can teach a habit.
5. But the prompt comes first here too.
6. Train only when the eval still shows a gap after a better prompt.
7. RAG changes what the model knows.
8. Fine-tuning changes how it behaves.

### 11. Who holds the weights?

**Picture:** A file of numbers on a laptop, and a model behind the wall of its vendor.

1. To train a model yourself, you need its weights, the numbers that it learned.
2. An open model gives you those weights as a file on your own disk.
3. A closed model runs only on the servers of its vendor, and your code reaches it over the network.

### 12. Open weights, not open source

**Picture:** Three things of a release, and which ones an open model gives.

1. Many people say open source for each model that they can download.
2. The official definition asks for more.
3. The release must also share the code, and enough detail about the training data.
4. So this course says open weights.

### 13. Read the license

**Picture:** A table of models and their licenses fills row by row.

1. A download is also not always free to use in a product.
2. Some licenses let you change the model and sell your product, if you keep the notices.
3. Others add limits.
4. One well-known model needs a separate license above seven hundred million users a month.
5. So read the license before you build a product on a model.

### 14. Is the quality enough?

**Picture:** A time line with a gap of four months, then the small job and the eval.

1. Now you can use both kinds of model for the tickets.
2. Which one fits?
3. Start with quality.
4. One research group compared the best models of each kind.
5. On average, the open ones were about four months behind.
6. For a small and clear job, such as labels on tickets, that often does not matter.
7. Your own eval decides.

### 15. Data, cost and control

**Picture:** A table with two columns fills with the three questions.

1. Then ask where the data goes.
2. With an open model on your machine, the message of Kate never leaves it.
3. A closed model reads the message at the vendor.
4. Next, ask how the cost grows.
5. Your own hardware costs money at the start, and then each token is cheap.
6. A vendor bills you for each token.
7. The vendor can also retire its model, but you keep your own file.

### 16. Many teams use both

**Picture:** One app with two ways: a closed and an open model.

1. Many teams use both.
2. They use a closed model where quality matters most, and an open one where data must stay inside.

### 17. Count the weights

**Picture:** Eight billion times two bytes, then times half a byte, as bars on one scale.

1. The open model has one more price, and that is memory.
2. The weights must fit, and so must the working data of the model.
3. The first rule is a small multiplication.
4. Take a model with eight billion weights.
5. At two bytes for each weight, it needs sixteen gigabytes.
6. At four bits, which is half a byte, it needs only four.
7. The smaller form loses some quality, so run your eval on the form that you plan to ship.

### 18. The text needs memory too

**Picture:** Bars of the working data beside the weights, and the limit of the graphics processor.

1. The working data comes on top.
2. The model keeps notes about each token that it read, and these notes grow with the text.
3. For an example model of this size, a very long text adds about seventeen gigabytes.
4. That is more than the model itself.
5. A Mac with thirty-two gigabytes gives about twenty-seven of them to the graphics processor.
6. So count the weights and the text together.
7. Both must fit.

### 19. The cheapest place first

**Picture:** The order of the fixes with Kate, then the task.

1. For the ticket of Kate, fix the prompt first, and let an eval give the score.
2. Training comes last, and only for a habit that the prompt did not repair.
3. Put facts in a document, and let RAG find them.
4. Read the license before you use an open model in a product.
5. And count the memory for the weights and for the text.
6. Now go to the page.
7. Write three refund tickets, add one clear rule to the prompt, and compare the labels again.
