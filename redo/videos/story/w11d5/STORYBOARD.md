# Build: small fine-tune: storyboard

**Claim:** A trained model proves itself only on messages that it never saw, in the same form as in its training.

**The idea:** A small model is perfect on its practice messages, and fails on the first message in other words. A clerk in a mail room makes the same mistake: he knows each practice letter by its stamp. Olivia trains an adapter on her Mac, stops at the lowest validation loss, tests it in the same form, compares three scores, and tests the served copy again.

| Real thing | In the story |
|---|---|
| The small model | The new clerk |
| A label | One of the six trays |
| The training set | The practice pile |
| The test set | Letters that the clerk never saw |
| Overfitting | The clerk who knows only the stamps |

## Where the comparison stops

1. A clerk can tell you why a letter went into a tray. The model gives only the label.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Perfect in training |  | 42 s |
| 2 | Long rules in each call |  | 30 s |
| 3 | A new clerk in the mail room |  | 24 s |
| 4 | He knows the stamps |  | 18 s |
| 5 | Each part has its place |  | 26 s |
| 6 | Three groups of messages |  | 24 s |
| 7 | What the training changes |  | 27 s |
| 8 | The full job: one settings file |  | 29 s |
| 9 | The full job: watch two numbers |  | 26 s |
| 10 | Stop at step twenty-five |  | 23 s |
| 11 | The same form in the test |  | 34 s |
| 12 | Three scores on the same messages |  | 30 s |
| 13 | The full job: make one model |  | 31 s |
| 14 | The full job: test the copy |  | 27 s |
| 15 | When fine-tuning helps |  | 26 s |
| 16 | Dos and don'ts |  | 32 s |
| 17 | The whole picture, and your turn |  | 24 s |

Total: about 7:54.

### 1. Perfect in training

**Picture:** A customer with a phone, and a thick board with four holes. Each practice message is a solid piece that fits its hole exactly. A new message with the same meaning is longer: it hits the edge of its hole, turns to clay and falls.

1. You train a small AI model to sort the messages of your customers.
2. The practice messages all go to the right place, and the training error falls to zero.
3. So you put the model into your app. A customer writes: do not pay my internet bill on its own.
4. In your practice messages, this wish has other words. So the model picks the wrong label.
5. The wrong team gets the message, and next month the money leaves the account again.
6. The model learned its examples by heart.
7. This happens fast in fine-tuning: you train a ready model again, with your own examples.
8. In this video, you see how to train on a laptop, when to stop, and how to test the result.

### 2. Long rules in each call

**Picture:** Olivia, the prompt of her support bot with the long rules, and the plan: a small model that needs one line.

1. Olivia is a developer, and her support bot gives each message one of six labels.
2. For this, the bot sends the rules for the labels to a large model, with each message.
3. These rules have one hundred and ten tokens, small pieces of text. Each one costs time and money.
4. Her idea: train the six labels into a small open model. Then one line is enough as a prompt.
5. But she knows the danger: a perfect training can hide a bad model. So she needs a plan.

### 3. A new clerk in the mail room

**Picture:** A mail room with six trays, a new clerk and a pile of practice letters. Then letters that the clerk never saw.

1. Think of a new clerk in a mail room, who must put each letter into one of six trays.
2. You give him a practice pile. On each letter, you wrote the right tray.
3. He sorts the pile again and again, and soon he makes no mistake.
4. Is he ready? You cannot know that from this pile.
5. So you test him with letters that he never saw.

### 4. He knows the stamps

**Picture:** The same room. The clerk looks at the stamps. A new letter goes into the wrong tray.

1. And the clerk fails, because he did not read the letters.
2. He learned each one by its stamp, and a new letter has another stamp.
3. More practice with the same pile makes this worse.
4. So you stop the practice on the day when he is best with new letters.

### 5. Each part has its place

**Picture:** Two columns: the mail room and the training. Five rows come in one after the other.

1. In the training, the clerk is the small model, and each tray is one label.
2. The practice pile is the training set: messages with their right label.
3. The new letters are the test set, and the model never trains on them.
4. The clerk who knows only the stamps has a name: overfitting.
5. And the day to stop is a step in the training: the one with the best result on new messages.

### 6. Three groups of messages

**Picture:** Three trays of glass with small blocks: 192 for the training, 48 to find the right moment, 48 for the test.

1. Olivia has two hundred and eighty-eight messages, each with its label.
2. One hundred and ninety-two are for the training.
3. Forty-eight are for checks during the training. This validation set tells her when to stop.
4. The last forty-eight are the test set. She uses it only at the end.
5. In both small groups, the wording is new: the model never saw these sentences in the training.

### 7. What the training changes

**Picture:** A large solid block, the frozen model, and a thin plate on top of it, the adapter. Only the plate changes its colour during the training.

1. Can a laptop train a model? Yes, if the model is small, and most of it stays as it is.
2. Olivia takes a model with two billion numbers. In four-bit form, it needs less than two gigabytes.
3. During the training, these numbers are frozen.
4. Only a small add-on learns, the adapter. It has less than one percent of the numbers.
5. This way to train is called LoRA. On our test Mac, the full run took about two minutes.

### 8. The full job: one settings file

**Picture:** The file intent_lora.yaml in the editor. The lines for the model, the label, the steps and the learning rate light up one after the other.

1. The tool for the training is MLX, a library for the chip of a Mac.
2. Olivia writes the settings into one file. It names the model and the folder with the messages.
3. One line says: grade only the label that the model writes. The text of the customer is not graded.
4. One step shows four messages to the model.
5. With one hundred steps, the model sees each message about two times.
6. And the learning rate is the size of each small change.

### 9. The full job: watch two numbers

**Picture:** The command in the terminal, and the real table with two columns: the loss on practice messages, the loss on new messages.

1. Then she starts the training with one command, and she watches two numbers.
2. Each number is a loss, a score for the error of the model. Lower is better.
3. The training loss comes from the practice messages. In our run, it fell to zero by step sixty.
4. The validation loss comes from the forty-eight messages with new wording.
5. It fell too, and it was lowest at step twenty-five. Then it went up again.

### 10. Stop at step twenty-five

**Picture:** Two rows of solid columns for the steps 25, 50, 75 and 100. The lowest column of the second row turns green, the later ones turn to clay.

1. Look at both numbers after step twenty-five.
2. On the practice messages, the model gets better and better.
3. On new messages, it gets worse. So from here on, it learns the examples by heart.
4. This is overfitting, and you see it only if you look at both numbers.
5. Olivia trains again with only twenty-five steps, because the first run saved no copy from there.

### 11. The same form in the test

**Picture:** Two prompts side by side. In both, the message is the same, but the last line is different. The second one ends with an open think tag.

1. Now the test, and here waits a trap. A model learns the form of a prompt too.
2. In the training, each prompt ended in one exact form, and then came the label.
3. This model can also think: before it answers, it writes notes. In MLX, this is on by default.
4. Then the prompt ends in another form, and the model writes notes in place of a label.
5. So the score falls toward zero, but the model still knows the labels.
6. Use the same first line and the same form in the training, in the test and in the app.

### 12. Three scores on the same messages

**Picture:** Three rows for the same 48 messages: the small model alone, the long rules, the adapter. The fields for the scores are empty. One message is about two points.

1. One score alone says little. Olivia needs three, on the same forty-eight messages.
2. First, the small model alone, with no training.
3. Second, the long rules from before, with no training. This is the score to beat.
4. Third, the small model with the adapter.
5. One message is about two points. So a difference of one or two messages can be chance.
6. We show no scores, because your own run decides.
7. If the adapter does not win clearly, keep the long rules.

### 13. The full job: make one model

**Picture:** The thin plate sinks into the large block. Below it the command, and a request to the server with one line and the answer payment_status.

1. The adapter wins, and now the bot must use it.
2. An adapter is only a set of changes. So Olivia fuses it: a tool writes the changes into the model.
3. The result is one normal model in a folder.
4. It has about four gigabytes now, because each number has sixteen bits again, and not four.
5. She starts a small server on her Mac, and sends a message: has the water bill been paid yet?
6. The prompt is one line now. The answer is one label: payment status.

### 14. The full job: test the copy

**Picture:** The same test runs two times: on the adapter, and on the server. Two bars with the same length get a tick, a shorter one gets a cross.

1. Is she done? Not yet, because the served model is a new copy.
2. So she runs the same test again, and this time each message goes through the server.
3. The score must be the same as before, because only the place of the model changed.
4. If the copy is worse, the server probably uses another form for the prompt.
5. Then the function that the bot already calls uses the new model. The app stays as it is.

### 15. When fine-tuning helps

**Picture:** A table with four cases and what to do in each of them.

1. When do you train a model, and when not?
2. The same small task runs many thousand times each day: a small trained model can save money.
3. The answer must always have one fixed form or tone: training can help.
4. The model needs facts, such as prices or rules: do not train them. Put them into the prompt.
5. And if you have no test set yet, begin with that, and not with the training.

### 16. Dos and don'ts

**Picture:** Two columns with three rules each, each with its reason.

1. Keep the test messages out of the training, because the model can learn them by heart.
2. Watch both losses, because only the second one shows when to stop.
3. Test the served copy again, because its prompt can have another form.
4. Do not trust a training loss of zero, because it says nothing about new messages.
5. Do not change two settings at one time, because then you cannot see which one helped.
6. And do not train before you have the score of a good prompt, because maybe you need no training.

### 17. The whole picture, and your turn

**Picture:** The way of one small model: messages, training, stop, test, fuse, test again. Below it the task.

1. This is the way of one small model.
2. Split the messages, train the adapter, and stop at the lowest validation loss.
3. Then test it with new messages, fuse it, and test the served copy.
4. Now it is your turn: think of one label that your app gives to texts.
5. Write ten real messages for it. Then write the same wishes in other words: this is your test.
