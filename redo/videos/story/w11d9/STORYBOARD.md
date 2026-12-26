# Dataset engineering for fine-tuning: storyboard

**Claim:** Good training data shows the many ways in which real people write, with labels that people agree on, and no copies.

**The idea:** Olivia is the developer of a small model that labels messages. It learned from 192 correct examples, but they are copies of only 24 sentences. The comparison comes one time: Jack learns 24 sentences from a phrase book, and the waiter in Rome uses none of them. Then Olivia takes 1,200 real rows through a script, repairs a rule that missed personal data, keeps the test apart, and measures if more rows help.

| Real thing | In the story |
|---|---|
| The small model | Jack |
| The training file with few sentences | The phrase book |
| The copies of one sentence | The eight rounds |
| A real customer | The waiter in Rome |

## Where the comparison stops

1. Jack can doubt his book. A model copies a wrong label as firmly as a right one.
2. The messages are fake data of the lab. The counts of the steps 8, 10 and 12 are the real output of the lab scripts.
3. The scores of the steps 1, 12 and 13 come from the small word-count model of the lab (naive Bayes), not from a fine-tuned language model. The 36 messages with new words are written by hand. The 149 rows of step 13 are from qwen3.5:4b, and a person read them. The count for the old kind is the mean of 20 samples.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Many rows, few sentences |  | 39 s |
| 2 | What good examples need |  | 36 s |
| 3 | A trip with a small phrase book |  | 28 s |
| 4 | The book is the training file |  | 19 s |
| 5 | Real messages, with real problems |  | 33 s |
| 6 | Hide personal data first |  | 30 s |
| 7 | Do two people agree? |  | 37 s |
| 8 | The full job: one pipeline |  | 35 s |
| 9 | What is a near copy? |  | 37 s |
| 10 | The full job: twelve strange rows |  | 37 s |
| 11 | Keep the test apart |  | 35 s |
| 12 | Does more data help? |  | 42 s |
| 13 | New words from another model |  | 41 s |
| 14 | Two texts to read first |  | 35 s |
| 15 | When do you have enough? |  | 28 s |
| 16 | Dos and don’ts |  | 26 s |
| 17 | The whole picture, and your turn |  | 30 s |

Total: about 9:27.

### 1. Many rows, few sentences

**Picture:** A customer on the street asks about a fee, and the small model answers: Autopay. That is wrong. Its training examples stand as a high pile with the number 192. Then the layers show their sentences: eight times the same one. The pile falls together to one layer, and the number is 24. Real messages with other words come on it, and then the name of the topic.

1. A customer writes to a bill app: who added this fee to my water bill?
2. A small AI model reads the message, and it says: this is about autopay. That is wrong.
3. But the model learned from one hundred ninety-two examples, and each one is correct.
4. So look at these examples again, and put equal sentences together.
5. Only twenty-four sentences are left. The model saw each one eight times, and nothing else.
6. The repair is in the data. This work is called dataset engineering.
7. In this video, you turn real messages into good examples, and you measure if more examples help.

### 2. What good examples need

**Picture:** Olivia, the training file with two rows, and three blocks: quality, coverage, quantity.

1. Olivia is the developer of this model. It gives each message a label, its topic, such as late fee.
2. One training example is one line in a file: the message, and its right label.
3. A script wrote her first file. It took a few sentences, and it changed only the company name.
4. Good examples need three things. Quality: the label is right, and the format is right.
5. Coverage: the examples show the many ways in which real people write.
6. And quantity: there are enough of them.
7. Olivia has quality. She misses coverage.

### 3. A trip with a small phrase book

**Picture:** A café in Rome. Jack with his book, the waiter speaks fast.

1. Her friend Jack once learned from too few sentences too.
2. Before a trip to Rome, he learned twenty-four sentences from a small book.
3. He said each one eight times, with the name of another town, and he made no mistake.
4. Then he sat in a café. The waiter spoke fast, and used none of these sentences.
5. Jack did not need more rounds with the book. He needed to hear many people.

### 4. The book is the training file

**Picture:** Four rows: Jack and the model, the book and the file, the eight rounds and the copies, the waiter and the customer.

1. The model is Jack, and the book is the training file.
2. The eight rounds are the copies of each sentence.
3. The waiter is the customer, who writes in new words.
4. One thing is different. Jack can doubt his book, but a model cannot doubt a wrong label.

### 5. Real messages, with real problems

**Picture:** The export file with four messages. Each one has another problem: an address, a wrong label, a copy, no text.

1. So Olivia needs real messages. She gets an export of the support chat, with twelve hundred rows.
2. These messages have new words, but nobody wrote them for a model.
3. Some have a card number or an email address in them. A model can repeat such a text later.
4. Some have a wrong label, because the support team was in a hurry.
5. Many are copies: the same sentence with another greeting.
6. And some are only a question mark. So each row needs a check before it goes in.

### 6. Hide personal data first

**Picture:** The editor with the rule for card numbers and addresses. One message before and after.

1. The first job is the personal data. Code hides it before a row goes into any other file.
2. A few rules in code find card numbers, account numbers, phone numbers and email addresses.
3. Each one gets a fixed word in its place, such as: card, or: email.
4. The sentence stays the same, so the model can still learn from it.
5. Use the same words in your live app, so both texts look the same to the model.

### 7. Do two people agree?

**Picture:** Two people and twenty messages in 3D. 17 answers are equal, but all of them have the same common label. For the late fee, they never agree.

1. The second job is the labels. For a first try, Olivia and a colleague label twenty messages alone.
2. They agree on seventeen of them. That sounds good.
3. But look closer: all seventeen have the same label, the most common one.
4. For the late fee, they did not agree one single time.
5. A score named kappa takes such luck away. One is perfect, zero is luck. Here it is low.
6. A model cannot learn a label that people do not agree on.
7. So they write one clear rule for each label, and they try twenty new messages.

### 8. The full job: one pipeline

**Picture:** A funnel in 3D: 1,200 rows go in, and each step takes some away. At the end: 526 rows.

1. Now all rows go through one script, and the order is important.
2. First it hides the personal data in all twelve hundred rows.
3. Then it removes two hundred sixty-nine exact copies.
4. Next it removes rows with no text or no valid label, and rows where the rules missed something.
5. Then come three hundred five near copies. This is the largest group.
6. Forty-six rows go to a person, because similar messages had different labels.
7. Five hundred twenty-six rows are left: four hundred nineteen for the training, the rest for tests.

### 9. What is a near copy?

**Picture:** Two messages, cut into runs of three words. The equal runs move together, and a counter shows the share.

1. How does code find a near copy? The two texts are not equal.
2. It cuts each message into runs of three words, one after the other.
3. Turn off autopay for gas has three of these runs.
4. With a hello in front of it, the message has four, and three of them are the same.
5. So the two messages share three of four runs, and that is seventy-five percent.
6. Olivia sets the limit at seventy percent, so only one of them stays.
7. For thousands of rows, a method named MinHash does the same with a quick estimate.

### 10. The full job: twelve strange rows

**Picture:** The terminal with the twelve rows, an address with two exclamation marks, the repaired rule and the new count.

1. One count of the script looks strange: twelve rows still had personal data in them.
2. The script threw them away, so they are safe. But why did the first rule miss them?
3. Olivia prints these rows, and she sees it at once.
4. In each address, there are two exclamation marks in the place of the dot.
5. So she repairs the rule in one line, and she runs the script again.
6. Now the count is zero, and the addresses are hidden.
7. Read the rows that your script throws away. They show the mistakes of the script.

### 11. Keep the test apart

**Picture:** Two boxes of glass: training and test. A message that is close to a test message goes out. All messages of one customer stay on one side.

1. A test shows how good the model is, so its messages must stay out of the training.
2. If the model saw a question before, its good score says nothing.
3. The script removes each training row that is close to a message in a test file.
4. Then it splits the rest: about eighty percent for the training, and the others for tests.
5. All messages of one customer stay on one side, because a person repeats the same words.
6. And the copies go away before the split. After it, they are already on both sides.

### 12. Does more data help?

**Picture:** The terminal and a curve. On the own test: 96, 100, 100 percent. On 36 messages with new words: 15 of 36.

1. Now Olivia has four hundred nineteen rows for the training. Are they enough? She measures it.
2. She trains on a quarter of the rows, then on half, and then on all of them.
3. This is called a learning curve. If the score still climbs, more rows of this kind can help.
4. Her score is ninety-six percent, then one hundred, and then one hundred again.
5. The curve is flat at the top. But the test has the same kind of sentences as the training.
6. So she writes thirty-six messages with new words. Here, only fifteen are right.
7. So more rows of the same kind do not help. The model needs new words.

### 13. New words from another model

**Picture:** A language model writes 149 messages. A person drops 51 of them. Three columns: 15 of 36 before, 15 with more old rows, 18 with the new words.

1. Where do new words come from? Real messages are the best source, but they need time.
2. A language model can write more of them, in many styles: angry, short or polite.
3. Olivia lets a model write one hundred forty-nine messages, and then she reads each one.
4. One says: stop the bill. But its label is: schedule a payment. She drops fifty-one such rows.
5. With the other ninety-eight, eighteen of the thirty-six messages are right, not fifteen.
6. With ninety-eight more rows of the old kind, the number stays at fifteen.
7. New words help a little, but with so few messages it can be luck. Real messages stay the core.

### 14. Two texts to read first

**Picture:** Left the terms of the large model, right the license of the small model. Both need a yes.

1. A large model can also answer real messages, here with a label. This is called distillation.
2. For new messages and for answers, read two texts first. One has the terms of the large model.
3. Many providers do not allow you to build a model that competes with them.
4. The terms often do not say what this means exactly, so ask the legal team of your company.
5. The other one is the license of the small model. It says what you may do with it.
6. Both must say yes, before you start.

### 15. When do you have enough?

**Picture:** Three questions in a column, each with the answer at the right.

1. How many examples do you need? Start small, and ask three questions.
2. Did fifty good examples change nothing? Then look at the task and the prompt first.
3. Does the curve still climb? Then collect more rows of the same kind.
4. Is the curve flat, but new messages are wrong? Then you need new words, or better labels.
5. And if a prompt already does the job, you need no training at all.

### 16. Dos and don’ts

**Picture:** Two columns: four things to do, and three things not to do.

1. Do read fifty rows with your own eyes, before you write any code.
2. Do hide personal data first.
3. Do remove the copies before you split.
4. Do test with messages in new words.
5. Do not count rows. Count different sentences.
6. Do not train on a label that people do not agree on.
7. Do not throw rows away without a look at them.

### 17. The whole picture, and your turn

**Picture:** The way of the rows in 3D: export, hide, copies, labels, split, and the training. Under it, the table for the own data.

1. So this is the whole picture.
2. Real messages come in, and the personal data goes out first.
3. The copies go away, people check the labels, and the test stays apart.
4. The curve tells you if you need more rows, or other rows.
5. Now it is your turn.
6. Run the lab on the page, and read the twelve rows that the script throws away.
7. Then count: how many different sentences does your own data have?
