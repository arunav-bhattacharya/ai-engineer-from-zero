# When fine-tuning is worth it: storyboard

**Claim:** Fine-tune a model for a habit that stays the same, and give it the facts from a document.

**The idea:** A support bot puts wrong labels on messages and invents a late fee. A training repairs only the labels. Daniel learns the same in a post office: after hundreds of letters his hand finds the right box, but he reads each price in the book, because prices change. So train for habits, use RAG for facts, and measure a good prompt before you train.

| Real thing | In the story |
|---|---|
| The fine-tune | Daniel's practice with hundreds of letters |
| The right label | The right box for a letter |
| The document with the fees | The price book on the counter |
| RAG | The look into the book before he answers |

## Where the comparison stops

1. Daniel learns a new rule from one email, but a trained model needs another training run. Step 7 says it.
2. The adapters, the merge and the vendor scores have no partner in the post office. Steps 12 to 18 show them flat.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One bot, two faults | Flat | 20 s |
| 2 | Only one fault goes away | Flat | 12 s |
| 3 | One step of training | Flat | 20 s |
| 4 | A label is a habit, a fee is a fact | Flat | 34 s |
| 5 | Practice in a post office | 3D and flat | 17 s |
| 6 | A price from the book | 3D and flat | 17 s |
| 7 | Practice and the book | 3D and flat | 18 s |
| 8 | Worth the work? | Flat | 20 s |
| 9 | When training is the wrong choice | Flat | 32 s |
| 10 | First a test, then a number | Flat | 26 s |
| 11 | Forty of forty-eight | Flat | 21 s |
| 12 | Three jobs in one model | Flat | 19 s |
| 13 | One adapter for each job | Flat | 18 s |
| 14 | A merge of models | Flat | 16 s |
| 15 | The hosted training closes | Flat | 16 s |
| 16 | Three places for the training | Flat | 20 s |
| 17 | A high score from a vendor | Flat | 25 s |
| 18 | Her own test decides | Flat | 17 s |
| 19 | Which tool for which fault? | Flat | 23 s |
| 20 | Your baseline first | Flat | 11 s |

Total: about 6:42.

### 1. One bot, two faults

**Picture:** Olivia and the support bot; a wrong label and an invented fee; the idea of a training

1. Olivia runs the support bot of a company that pays bills for its customers.
2. The bot has two faults.
3. It puts wrong labels on messages, and it invents a late fee that does not exist.
4. A teammate wants to fine-tune the model.
5. Fine-tuning means more training on your own examples.

### 2. Only one fault goes away

**Picture:** The two faults side by side with the cost of a training between them

1. But training costs work, and it repairs only one of the two faults.
2. Which one does it repair, and when is it worth the work?
3. Keep that question in mind.

### 3. One step of training

**Picture:** An example goes in, the answer is far off, the weights move a tiny step; a counter of examples

1. Training shows the model one example, and measures how far off its answer was.
2. Then it moves the weights, the numbers inside the model, by a tiny step.
3. It repeats this for hundreds of examples.
4. Pause, and make a guess.
5. Which fault can this repair: the wrong labels, or the invented fee?

### 4. A label is a habit, a fee is a fact

**Picture:** Left the six labels with many equal pushes, right the fee with a weak push, then the document

1. It repairs the labels.
2. The same six labels come back in every example, so each step pushes the same way.
3. The labels become a habit.
4. A fee is a fact.
5. It gets only a weak push, and it mixes with other facts.
6. When the fee changes, the model still holds the old number.
7. So the fee belongs in a document.
8. Your code finds the right passage and adds it to the question.
9. This method has the name RAG.
10. Fine-tune for habits, and use RAG for facts.

### 5. Practice in a post office

**Picture:** A post office with six boxes on the wall; Daniel sorts letters, first with a list, then without it

1. Daniel is new in a post office.
2. He puts each letter into one of six boxes.
3. On the first day he reads a list for each letter, and he is slow.
4. After hundreds of letters, his hand finds the right box without the list.

### 6. A price from the book

**Picture:** The same post office with a customer and a parcel; the price book opens at the right

1. Then a customer asks for the price of a parcel.
2. Daniel does not guess the price from memory.
3. He opens the price book on the counter, and reads the number.
4. When a price changes, the post office replaces one page of the book.

### 7. Practice and the book

**Picture:** Sorted letters over the fine-tune, the price book over RAG; the limit below

1. Daniel's practice is the fine-tune, and the right box is the right label.
2. The price book is your document, and RAG is the look into the book.
3. But Daniel also learns a new rule from one email.
4. A trained model needs another training run for that.

### 8. Worth the work?

**Picture:** Three signs for a training; the long prompt against the short prompt

1. Olivia's labels are a habit.
2. But is the training worth the work?
3. It pays off for one narrow job that stays the same and runs very often.
4. A trained model needs only a short prompt, so each call is cheaper and faster.
5. A small model can also learn such a job.

### 9. When training is the wrong choice

**Picture:** Four signs against it; three kinds of data with their training

1. Sometimes training is the wrong choice.
2. The job is broad, or its rules change often.
3. Or you have no examples with the exact answer.
4. Hundreds of pages of documentation are not examples.
5. Your data also decides the kind of training.
6. With exact answers, the model learns to copy them.
7. With pairs of a better and a worse reply, it learns a tone.
8. With a program that scores each try, it learns from the scores.
9. Train for a job that is narrow, stable and frequent.

### 10. First a test, then a number

**Picture:** A path with four stations: test messages, better prompt, documents, baseline

1. Olivia does not train yet.
2. First, she writes test messages with the right label for each.
3. Without such a test, she cannot tell later if the training helped.
4. Then she improves the prompt as far as it goes.
5. If the bot needs facts, she adds the documents.
6. Now she measures again, and this score is her baseline.
7. The baseline is the result of the simplest approach that works.

### 11. Forty of forty-eight

**Picture:** Forty-eight squares, forty green; the number to beat; the base model retires

1. The page shows an example from the local model.
2. It labels forty of forty-eight messages correctly.
3. That is eighty-three percent, and your own number can be different.
4. Olivia trains only if a clear gap is left.
5. When the base model retires, she must train again.
6. Build the test and the baseline before you train.

### 12. Three jobs in one model

**Picture:** Three jobs pull at one model; one change starts the run again

1. Now Olivia has three jobs, and not one.
2. The bot must label messages, read receipts and write replies in the style of the company.
3. She can train one model on all three jobs.
4. But then the jobs can pull against each other, and one change means a new run for all three.

### 13. One adapter for each job

**Picture:** One frozen base model with three small files on top

1. She can also train an adapter for each job.
2. An adapter is a small file of extra numbers on top of a base model that does not change.
3. The three adapters share one base.
4. She can change one of them, and the other two stay the same.

### 14. A merge of models

**Picture:** Several models go into one; the score of each job goes down; the choice for payments

1. The third way is a merge.
2. It combines several trained models into one, with no extra training.
3. But the merged model can be worse at each job.
4. For a payments team, separate adapters are often the easiest to run.

### 15. The hosted training closes

**Picture:** A time line with the end of the hosted training and of its models

1. Next, Olivia needs a place for the training.
2. In December twenty twenty-six, Open AI shut down its self-serve fine-tuning for all customers.
3. Models that customers trained there stop later, together with their base models.
4. So you now mostly train open models.

### 16. Three places for the training

**Picture:** Olivia at her desk; Mac, rented GPU and hosted service; what stays with her

1. Olivia can train an adapter on her own Mac.
2. She can also rent a GPU, or use a hosted service.
3. In this course, you train on the Mac.
4. A vendor can withdraw a service that you rent.
5. An adapter that you trained, and the open model under it, stay with you.

### 17. A high score from a vendor

**Picture:** The table of the vendor with two questions beside it

1. A vendor shows Olivia a small trained model for banking questions.
2. The post claims almost eighty-nine percent right answers.
3. A large model from Open AI gets about eighty-three.
4. She asks two questions.
5. Who gave the scores?
6. A second model graded the answers, and no person did.
7. Did the test questions stay out of the training?
8. The post is not clear about that.

### 18. Her own test decides

**Picture:** A test that is in the training against a test that stays out

1. If the model saw the test in training, the score shows only its memory.
2. So Olivia checks the model on her own messages, and she keeps them out of the training.
3. Before you trust a score, ask who graded it, and what the training saw.

### 19. Which tool for which fault?

**Picture:** The two faults again, each with its tool; three rules

1. Which fault does the training repair?
2. Only the labels.
3. The late fee comes from a document, and the bot reads it for each question.
4. Remember the rules.
5. Fine-tune for habits, and use RAG for facts.
6. Measure a good prompt first, and train only for a gap that is left.
7. Keep the test out of the training.

### 20. Your baseline first

**Picture:** The command of the page and three requests with three tools

1. Now go to the task on the page.
2. Get your baseline on the forty-eight test messages.
3. Then decide for three requests: a prompt, RAG or a fine-tune.
