# Build: small fine-tune: storyboard

**Claim:** A trained model proves itself only on messages that it never saw, in the same format as its training.

**The idea:** Olivia trains a small adapter that knows six labels. Its score on the training rows says little, because a model can learn rows by heart. She compares it to a clerk in a mail room who sorts letters into six trays: she tests him with new letters, she stops the practice in time, and she keeps the address on the same side.

| Real thing | In the story |
|---|---|
| The adapter | The new clerk in the mail room |
| A label | One of the six trays |
| The training rows | The practice pile |
| The test rows | The letters that he never saw |
| The prompt format | The side of the letter with the address |

## Where the comparison stops

1. A clerk can say why a letter goes to a tray. The model gives only the label.
2. The frozen base model has no partner in the mail room.
3. The losses are from one real run of the lesson. The final scores depend on the run of the viewer.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A small model for six labels | Flat | 32 s |
| 2 | The rules in each call | Flat | 22 s |
| 3 | Three groups of rows | Flat | 23 s |
| 4 | A new clerk in the mail room | 3D | 21 s |
| 5 | Two billion frozen numbers | Flat | 23 s |
| 6 | What fits on a Mac | Flat | 20 s |
| 7 | Only the label counts | Flat | 23 s |
| 8 | The size of each change | Flat | 18 s |
| 9 | The training loss falls to zero | Flat | 18 s |
| 10 | The second loss goes up | Flat | 25 s |
| 11 | He knows each letter by its stamp | 3D | 25 s |
| 12 | Stop at step twenty-five | Flat | 13 s |
| 13 | The prompt must end the same way | Flat | 27 s |
| 14 | Three scores, the same rows | Flat | 27 s |
| 15 | The address on the back | 3D | 20 s |
| 16 | Fuse the adapter into the model | Flat | 15 s |
| 17 | Test the served copy again | Flat | 30 s |
| 18 | Four rules for a trained model | Flat | 32 s |

Total: about 6:52.

### 1. A small model for six labels

**Picture:** Olivia at her Mac. The bot sends the long rules with each message. A perfect score in training, a miss on a new message.

1. Olivia has a support bot that sorts messages about bills.
2. With each message, the bot sends the same long rules to the model again.
3. She wants a small model that already knows the labels.
4. She can train one on her own Mac, in about two minutes.
5. But a model can learn its examples by heart.
6. Then it looks perfect in training, and it fails on the next new message.
7. So how does Olivia know that her trained model really works?
8. Keep that question in mind.

### 2. The rules in each call

**Picture:** One call: the long rules above the short message. Then the plan: a prompt of one line.

1. Olivia's bot knows six labels, such as late fee and autopay.
2. The rules for them take about one hundred ten tokens, and a token is a small piece of text.
3. The bot sends them with each call.
4. Her plan is to train the labels into a small open model.
5. Then a prompt of one line can be enough.

### 3. Three groups of rows

**Picture:** A model with a small adapter on top. The rows in three groups: 192, 48 and 48. The test group gets a lock.

1. She trains an adapter, a small file of extra numbers on top of the model.
2. One hundred ninety-two rows are for the training.
3. Forty-eight more rows show when to stop.
4. The last forty-eight rows are the test, and their wording never appears in the training.
5. Keep the test rows out of the training, and score them one time, at the end.

### 4. A new clerk in the mail room

**Picture:** The mail room with six trays. The practice pile with the right tray on each letter, and a second pile of unseen letters.

1. Olivia knows this from the mail room of her office.
2. A new clerk learns to put letters into six trays.
3. Olivia gives him a pile of letters that already show the right tray.
4. Then she tests him with letters that he never saw.
5. The clerk is the adapter, and each tray is one label.

### 5. Two billion frozen numbers

**Picture:** The base model in a Mac: 1.7 GB, frozen. The adapter beside it, less than one percent.

1. A laptop can train a model, if the model is small.
2. Olivia's model has about two billion numbers.
3. In a compressed form, it takes less than two gigabytes.
4. During the training, these numbers stay frozen.
5. Only the adapter learns, and it holds less than one percent of the numbers.
6. That is why the run fits on a Mac.

### 6. What fits on a Mac

**Picture:** A scale of model sizes: up to 4 billion on the Mac, above 14 billion in the cloud.

1. On our test Mac, the full run took about two minutes.
2. Your time can be different.
3. A Mac with thirty-two gigabytes is comfortable with models up to about four billion numbers.
4. For models above about fourteen billion, rent a GPU in the cloud.
5. Freeze the model, and train only the small adapter.

### 7. Only the label counts

**Picture:** The settings file. One row with the graded part. 100 steps of four rows are about two passes.

1. One small file holds the settings, and three of them are worth a thought.
2. The first one says what counts as a mistake.
3. Olivia grades only the label, and never the customer's question.
4. The second one is the number of steps.
5. One step shows the model four rows.
6. In one hundred steps, it sees each row about two times.

### 8. The size of each change

**Picture:** Two settings that both make the update larger: the learning rate and the scale.

1. The third one is the learning rate, the size of each small change.
2. For an adapter, it is about ten times larger than for the training of a full model.
3. Another setting, the scale, also makes each update larger.
4. So change the learning rate and the scale together.

### 9. The training loss falls to zero

**Picture:** The chart of the run draws its first line, from step 20 to step 100.

1. Now the training runs, and Olivia watches two numbers.
2. Each one is a loss, a score for how far off the guesses are.
3. Lower is better.
4. The first loss comes from the training rows.
5. In our run, it fell to zero by step sixty.

### 10. The second loss goes up

**Picture:** The second line in the same chart: lowest at step 25, then higher. The name: overfitting.

1. Pause, and make a guess.
2. Is the model at its best when this number is zero?
3. No, because the second loss tells another story.
4. This loss comes from rows that the training never shows.
5. It was lowest at step twenty-five, and then it went up again.
6. After that step, the adapter learned its rows by heart.
7. This problem has the name overfitting.

### 11. He knows each letter by its stamp

**Picture:** The clerk and the same pile, no mistake. A new letter goes into the wrong tray.

1. In the mail room, Olivia saw the same problem.
2. The clerk practised with the same pile again and again.
3. Soon he knew each letter by its stamp, and he made no mistake.
4. Then a new letter came, and he put it into the wrong tray.
5. So she stopped the practice when he was best with new letters.
6. A model that learns by heart is like this clerk.

### 12. Stop at step twenty-five

**Picture:** Two ways to keep the adapter from step 25, and the rule.

1. So Olivia keeps the adapter from about step twenty-five.
2. She can train again with fewer steps, or save a copy at each check.
3. Stop where the loss on unseen rows is lowest.

### 13. The prompt must end the same way

**Picture:** The end of a training row and the end of two test prompts. One is the same, one leaves the think tag open.

1. A low loss is only a signal.
2. The real score is the number of right labels on the test rows.
3. One trap waits here.
4. In the training, each prompt ended in one exact format.
5. If the test uses another format, the model sees a shape that it does not know.
6. In the lab, you break the format on purpose.
7. The model still knows the labels, but the score falls toward zero.

### 14. Three scores, the same rows

**Picture:** A table with three empty scores for the same 48 rows. One row is about two points.

1. So use the same system line and the same format as in the training.
2. Then compare three scores on the same forty-eight rows.
3. They come from the model alone, the long prompt, and the adapter.
4. The page gives no final score, because your run decides.
5. One row is about two points.
6. So a gap of one or two rows is only noise.
7. Score unseen rows, in the same format as the training.

### 15. The address on the back

**Picture:** The clerk with a letter whose address is on the other side. The trays are the same, and he does not know where to look.

1. The clerk had one more bad day.
2. In his practice, the address was always on the front of the letter.
3. In the test, the address was on the back.
4. He still knew the six trays, but he did not know where to look.
5. The side with the address is the prompt format.

### 16. Fuse the adapter into the model

**Picture:** The model and the adapter become one normal model folder.

1. The adapter wins, and Olivia wants to use it in her bot.
2. An adapter alone is only a set of changes.
3. So she fuses it: a tool adds the changes to the model, and saves one normal model.

### 17. Test the served copy again

**Picture:** The bot sends one line to the server on the Mac. The same test runs against the server.

1. Then she serves this model on her Mac.
2. The bot now sends one line, and it gets a label back.
3. But she does not trust the copy yet.
4. She runs the same test again, against the server.
5. If the score is lower, the server probably uses another prompt format.
6. Use this small server only for your own tests.
7. Its makers do not recommend it for production.
8. Fuse the adapter, then check that the served copy gets the same score.

### 18. Four rules for a trained model

**Picture:** Four rules, one after the other, and the three scores of the task.

1. How does Olivia know that her model works?
2. She scores it on messages that it never saw, and she compares it with the long prompt.
3. Remember four rules.
4. Keep the test rows out of the training.
5. Stop when the loss on unseen rows is lowest.
6. Use the same prompt format everywhere.
7. And score the served copy again.
8. Now go to the task on the page.
9. Train the adapter, and write down three scores: the model alone, the long prompt and the adapter.
