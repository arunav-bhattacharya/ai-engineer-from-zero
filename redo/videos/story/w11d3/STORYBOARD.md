# When fine-tuning is worth it: storyboard

**Claim:** Fine-tune a model for a habit that stays the same, take facts from a document, and train only when a test shows a gap that a good prompt leaves.

**The idea:** Olivia is the developer of a support bot with two mistakes: wrong labels and an invented fee. Her manager wants to train an own model. She repairs the fee with one line of text, measures the labels, improves the prompt, and answers with numbers. The comparison comes one time, near the start: a new worker in a post office who learns the boxes by practice and reads the prices in a book.

| Real thing | In the story |
|---|---|
| The fine-tuning | The practice with hundreds of letters |
| The right label | The right box |
| The document with the fees | The price book |
| RAG | The look into the book |

## Where the comparison stops

1. Daniel learns a new rule from one email, but a model needs a new training. Step 5 says it.
2. The two weeks in step 1 are an example. The numbers of the tests are real runs with qwen3.5:4b on our computer.
3. Adapters, the merge and the score of the vendor have no partner in the post office.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Two mistakes, one training |  | 41 s |
| 2 | The question of the manager |  | 33 s |
| 3 | Practice in a post office |  | 19 s |
| 4 | A price from the book |  | 19 s |
| 5 | Practice for the bot, and a book |  | 24 s |
| 6 | One step of training |  | 30 s |
| 7 | A habit stays, a fact fades |  | 35 s |
| 8 | The fee needs one line of text |  | 28 s |
| 9 | A test before all else |  | 34 s |
| 10 | A better prompt first |  | 32 s |
| 11 | When is a training worth it? |  | 30 s |
| 12 | What you win when it fits |  | 27 s |
| 13 | Your data picks the method |  | 28 s |
| 14 | Three jobs, one model |  | 31 s |
| 15 | Where do you train? |  | 25 s |
| 16 | A very good number |  | 30 s |
| 17 | Dos and don’ts |  | 37 s |
| 18 | The answer for the manager |  | 30 s |

Total: about 8:52.

### 1. Two mistakes, one training

**Picture:** A large block, the model of the bot, with two red marks: wrong label, wrong fee. Hundreds of example cards fly into it. One mark turns green. A customer asks for the fee, and the other mark stays red. Then the name of the topic.

1. Your support bot makes two mistakes: it picks wrong labels, and it invents a late fee.
2. So your team collects hundreds of examples and trains the AI model. This takes two weeks.
3. After the training, the labels are right.
4. Then a customer asks: how much is the late fee? And the bot invents a number again.
5. The team did good work, but it took the wrong tool for this mistake.
6. This work has a name: fine-tuning. You train a ready model a little more, with your own examples.
7. In this video, you see what it repairs, what it does not repair, and when it is worth the work.

### 2. The question of the manager

**Picture:** Olivia, the issue of her manager on GitHub, and the log with the two faults.

1. Olivia is a developer, and her support bot makes the same two mistakes. Nobody has trained it yet.
2. Her manager opens an issue: other teams train their own model. Do we need one too?
3. Olivia opens the log, the list of all messages and answers.
4. A customer wants to stop autopay, the automatic payments, and the bot picks another label.
5. Another customer asks for the late fee, and the bot names a number that stands in no document.
6. She must answer with numbers, and she has none.

### 3. Practice in a post office

**Picture:** A post office. Daniel, six boxes, a pile of letters. First a list in his hand, later no list.

1. Think of Daniel, who is new in a post office and has two jobs.
2. The first job is to put each letter into one of six boxes, and he needs a list for it.
3. After hundreds of letters, his hand finds the right box without the list.

### 4. A price from the book

**Picture:** The counter with the price book. A customer with a parcel. One page of the book is new.

1. The second job is to tell customers the price of a parcel, and practice does not help here.
2. Daniel opens the price book on the counter, and he reads the number.
3. When a price changes, one page of the book is new, and Daniel needs no new practice.

### 5. Practice for the bot, and a book

**Picture:** Four pairs: practice and fine-tuning, box and label, price book and document, look and RAG. One line for the difference.

1. The practice is the fine-tuning, and the right box is the right label.
2. The price book is the document with the fees.
3. Your code finds the right lines and adds them to the prompt, the text for the model. That is RAG.
4. One thing is different: Daniel learns a new rule from one email, but a model needs a new training.

### 6. One step of training

**Picture:** The model as a glass block with small dials inside. One example goes in, a guess comes out, and the dials turn a little.

1. So what does training change in the model?
2. A model holds billions of numbers, and they have the name weights.
3. You show it one example: a message, and the label that you want.
4. The model makes a guess, and the training measures how far off the guess was.
5. Then it moves the weights by a very small step, so that the right label gets more likely.
6. One step changes almost nothing, but hundreds of steps do.

### 7. A habit stays, a fact fades

**Picture:** Two rows of small pushes. The label gets thirty-two pushes in the same direction. The fee gets one push, and then its number changes.

1. Think of one hundred ninety-two examples for six labels, so each label comes thirty-two times.
2. So the same label gets a push in the same direction again and again, and it becomes a habit.
3. If you add one or two examples with the fee, their push is weak, and the number does not stay.
4. Next month the fee changes, but the weights still hold the old number.
5. And the model cannot tell you where a number in its weights comes from.
6. So train for habits, and take facts from a document.

### 8. The fee needs one line of text

**Picture:** The terminal with the two runs: no document, and one line of document.

1. Olivia can prove this in one minute, with no training.
2. First she asks the model for the late fee with no document.
3. In five tries, it names three different fees, and each one sounds sure.
4. Then she adds one line from the help docs to the prompt, and now all five answers are right.
5. So the invented fee is a job for a document, and nobody has to train for it.

### 9. A test before all else

**Picture:** Forty-eight messages with the right label in the editor, and the result of the first run in the terminal.

1. The wrong labels are a habit, so here a training can help.
2. But Olivia does not train yet, because she does not know how bad the bot is.
3. She takes forty-eight messages with the right label. This is the test, and no training sees it.
4. Then she runs the bot on all of them. Its prompt has only the names of the six labels.
5. Thirty-five of the forty-eight labels are right, so thirteen are wrong.
6. This number is her baseline: the result that each new idea must beat.

### 10. A better prompt first

**Picture:** The editor with the new lines in the prompt, and three results as bars.

1. Now she wants a better prompt, but she does not use the test for it. Else it proves nothing.
2. So she reads the misses of forty-eight other messages, and she looks for a reason.
3. The names of the labels are not clear enough. For the bot, a monthly payment is a normal payment.
4. So she writes one line for each label, and now the test gives forty-six of forty-eight.
5. For a training, only two messages are left to repair, and this is a very small gain.

### 11. When is a training worth it?

**Picture:** Three questions with their answers.

1. So when is it worth the work? Olivia writes down three questions.
2. Does the bot miss a fact? Then use a document, and do not train.
3. Do the rules change often, or is the job very broad? Then keep the prompt.
4. A trained model still follows the rules of last month.
5. Is it one small job, always the same, and very often?
6. Then a training can pay off, if the test still shows a gap.

### 12. What you win when it fits

**Picture:** Two prompts as bars, and the sum for one month at an example price.

1. What does a training give you then? A shorter prompt, and often a smaller model.
2. The lines for the labels take one hundred twenty-five tokens: small pieces of text.
3. A trained model knows the labels already, so one short line is enough.
4. With two million messages a day, this saves thousands of dollars a month, at an example price.
5. With a few thousand messages, the same training saves almost nothing.

### 13. Your data picks the method

**Picture:** Three kinds of data as cards, each with its method.

1. What do you need for it? Examples, and not documents.
2. With a message and its exact label, the model learns to copy the label.
3. With a good reply and a bad reply to the same message, it learns a tone.
4. With a program that gives points to each try, it learns to get more points.
5. One hundred pages of help text are none of these, so they belong in a document search.

### 14. Three jobs, one model

**Picture:** A base model as a large block, three small adapters that click into it. Then the merge.

1. Soon the team has three jobs: labels, receipts, and replies in the tone of the company.
2. Must Olivia train three large models? No, she trains an adapter for each job.
3. An adapter is a small file of extra numbers on top of a model that does not change.
4. She can change one adapter, and the other two jobs stay as they are.
5. You can also mix trained models into one, but then each job can get worse, so test each one again.

### 15. Where do you train?

**Picture:** Three places: her Mac, a rented GPU, a hosted service. The service with a closed door.

1. A small open model can learn on her own Mac.
2. For a larger one, she rents a computer with a strong graphics card.
3. A hosted service does all the work for you, but it can close.
4. In December twenty twenty-six, OpenAI ended this service for all customers.
5. An open model and the adapter that you trained stay on your own disk.

### 16. A very good number

**Picture:** The web page of a vendor with 88.8%, two questions, and the own test.

1. A vendor sells a small trained model for banks. Almost nine of ten labels are right, it says.
2. Olivia asks two questions. Who checked the labels? A second model did, and no person.
3. Did the model see the test in its training? The page of the vendor is not clear about it.
4. A model that saw the test shows its memory, and not its skill.
5. So a new model must pass her own forty-eight messages, and only this number counts.

### 17. Dos and don’ts

**Picture:** Two columns, each line with its reason.

1. Take these rules with you before you train.
2. Write the test first, because without it you do not see if the training helped.
3. Make the prompt as good as you can, because this costs hours and not weeks.
4. Plan the next training now, because your model gets old when its base model goes away.
5. Do not train for facts, because prices and rules change.
6. Do not train when two people disagree about the right label. The model learns the same confusion.
7. And do not trust a score if you do not know what the training saw.

### 18. The answer for the manager

**Picture:** The note of Olivia in the issue. Then one thing to do.

1. Olivia now answers her manager with half a page.
2. The late fee comes from a document, and this is ready today.
3. A better prompt gives forty-six of forty-eight right labels, and before it was thirty-five.
4. So the answer is: not now. A training comes back on the list if the misses cost too much money.
5. Now look at your own bot, and take its last ten mistakes.
6. Write one word next to each: habit, or fact.
