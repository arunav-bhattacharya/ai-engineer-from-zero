# Few-shot examples: storyboard

**Claim:** A solved example shows the model the form that you want. But the model also copies the accidents of the example, so give it examples that differ.

**The idea:** Jack wants one short label for each message of the parents, and more rules do not give one form. He knows this from the food boxes of his youth group: nobody reads the sheet with ten rules, but everybody can copy one finished box. That box has a toy bear in it, so also homes with no child get a bear. A second, different box repairs this. A prompt needs the same: examples that differ, and a test with other messages.

| Real thing | In the story |
|---|---|
| The model | A helper at the table |
| The rules in the prompt | The sheet with ten rules |
| A solved example | The finished box |
| A third part in the label that only this parent needs | The toy bear |
| A second, different example | The box for two adults, with no bear |
| The test | Jack opens ten boxes and compares them with the list |

## Where the comparison stops

1. The helpers still know the box on the next day. The model gets the examples again in each call. Step 5 says it.
2. The story of the boxes is invented. The labels and all counts of labels come from runs of a small local model (qwen3.5:4b).

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One short label for each message | Software | 36 s |
| 2 | Nobody reads ten rules | Club house | 28 s |
| 3 | One finished box | Club house | 23 s |
| 4 | One solved message | Both | 35 s |
| 5 | Why one example is enough for the form | Software | 31 s |
| 6 | Two places for the examples | Software | 31 s |
| 7 | A bear in each box | Club house | 31 s |
| 8 | The same accident in the labels | Software | 32 s |
| 9 | The form counts more than the answer | Software | 33 s |
| 10 | A second, different box | Club house | 26 s |
| 11 | A second, different example | Software | 31 s |
| 12 | Which examples to pick | Flat | 31 s |
| 13 | How many examples? | Flat | 30 s |
| 14 | Open ten boxes | Club house | 27 s |
| 15 | The test decides | Software | 33 s |
| 16 | Other examples for each message | Software | 29 s |
| 17 | Try it | Both | 27 s |

Total: about 8:34.

### 1. One short label for each message

**Picture:** Jack with his phone. Messages of the parents go through a small program to the model. Real labels come back, each in another form. Then the ten rules and four more real labels.

1. Jack leads a youth group, and the parents send him many messages.
2. He wants one short label for each message: the name of the child, then the subject.
3. So a small program sends each message to a model, with one rule: write one short label.
4. We ran this with ten messages, five times each.
5. In twenty-nine of the fifty labels, the name of the child is missing.
6. Jack writes ten rules, and now each label starts with the name.
7. But the form still changes: a colon, a comma, two words, five words.
8. What helps more than one more rule?

### 2. Nobody reads ten rules

**Picture:** The club room with a long table, food and boxes. Two helpers. At the right the sheet with ten rules, then two boxes with faults.

1. Jack knows this problem from the club house of his group.
2. The group packs food boxes for families in need.
3. A sheet has ten rules: cans at the bottom, bread on top, a card at the front, and more.
4. But the helpers want to start, and nobody reads the sheet to the end.
5. In the first box, a can lies on the bread.
6. The second box has no card, so nobody knows which family gets it.

### 3. One finished box

**Picture:** Jack puts one finished box on the table. Its parts get their names. Then three more boxes that look the same.

1. Jack does not write a longer sheet.
2. He packs one box himself, and he puts it in the middle of the table.
3. Now the helpers see where the cans go, where the bread goes, and where the card goes.
4. They pack the next boxes, and they compare each one with his box.
5. One finished box does the work of many rules.

### 4. One solved message

**Picture:** At the left helper, sheet and box, at the right model, rules and example. Then real labels in one form.

1. The model is like a helper at this table, and the prompt has the rules.
2. The finished box is a solved example: one message, together with the right label.
3. Jack adds one example to his prompt: the message from the mother of Mia, and her label.
4. The label says: Mia, absent, call back.
5. We ran the same fifty tests again.
6. Now forty-eight of the fifty labels start with the name, then a line, then the subject.
7. A prompt with only rules is called zero-shot, because it has zero examples.
8. With some solved examples, it is called few-shot.

### 5. Why one example is enough for the form

**Picture:** The text that the model gets: message, label, new message, and an empty place. The model fills it. Then two calls, and the bars of the tokens.

1. Why does this work?
2. A model writes the text that is most likely to come next.
3. The prompt shows a message and its label, and then a new message.
4. So the most likely next text is a label in the same form.
5. The helpers still know the box of Jack on the next day.
6. A model remembers nothing from one call to the next, so the program sends the example each time.
7. You pay for it each time: this call grows from forty-five to seventy-nine tokens.

### 6. Two places for the examples

**Picture:** Two requests side by side: the example between tags in the system prompt, and the example as an earlier turn of the chat. In both the real message is last.

1. An example can stand in two places of the request.
2. The first place is the system prompt, next to the rules, between two tags.
3. The second place is the chat: a user message with its label as the reply.
4. Then the model sees the example as its own earlier reply.
5. In our test, the form was right in both places.
6. In both places, the real message comes last.
7. If your list ends with a reply that you wrote, the current Claude models reject the request.

### 7. A bear in each box

**Picture:** The finished boxes, each one with a bear. The cards at the front: a family with children, two adults. Then the sample box of Jack.

1. At the end of the day, Jack looks into the finished boxes.
2. Each box has a toy bear in it.
3. This family has two children, so the bear is right.
4. But this box is for two adults, and they get a bear too.
5. The helpers did nothing wrong, because the box of Jack also had a bear.
6. He packed it for a family with children, but he did not say that.
7. So the helpers copied everything, also the part that was only for that family.

### 8. The same accident in the labels

**Picture:** The example with its third part. Below real labels with a third part that nobody asked for. Fifty squares.

1. The example in the prompt also has a bear: the words call back.
2. The mother of Mia asked for a call, so this label has a third part.
3. Our ten new messages are different: in none of them does a parent ask for a call.
4. But forty-six of the fifty labels got a third part.
5. For the nut allergy, the model wrote: avoid peanuts.
6. For the new address, it wrote: confirm delivery address.
7. Jack did not ask for this. The model copied the form, together with the accident.

### 9. The form counts more than the answer

**Picture:** The two examples with wrong labels. The form stays, one new label is wrong. At the right the two studies.

1. How much does a model learn from the answers in the examples?
2. Researchers tested this: they put random labels into the examples.
3. The accuracy went down only a little.
4. The model already knows many words, and the examples mostly show the task and the form.
5. We also gave two examples with wrong labels, and all fifty labels kept the form.
6. But wrong labels are still a risk: Max paid the camp fee, and one label says absent.
7. Another study found that models prefer the label that they see most often in the examples.

### 10. A second, different box

**Picture:** Two sample boxes side by side: with children and a bear, two adults and no bear. Then the next boxes.

1. What does Jack do about the bears?
2. He packs a second box and puts it next to the first one.
3. This box is for two adults, so it has no bear.
4. Now the helpers can compare: cans, bread and a card are in both boxes.
5. The bear is only in the box with children on the card.
6. So they look at the card first, and the next boxes are right.

### 11. A second, different example

**Picture:** The two examples. Two rows of fifty squares: one example, two examples. Then the messages that ask for a call.

1. The prompt gets a second example too: a parent sends a new phone number.
2. This parent does not want a call, so the label has only two parts.
3. With one example, only one of the fifty labels was right: a name, a subject, and nothing more.
4. With two different examples, thirty-six were right.
5. Then we sent other messages, where a parent does ask for a call.
6. Only five of these fifteen labels said call back.
7. So two examples are better, but they are not enough.

### 12. Which examples to pick

**Picture:** A list with five rows that fills with the voice; beside each row a small picture.

1. How do you pick a good example?
2. Take a message that looks like the real ones, with fake names in it.
3. Look at the wrong answers first, and pick examples for those cases.
4. Make the examples different, so that no accident is in all of them.
5. Keep a balance: do not show one kind of label much more often than the others.
6. Give one example for a message that fits nowhere, with the label other.
7. And write all labels in exactly the same form.

### 13. How many examples?

**Picture:** A table with four sources and their numbers.

1. How many examples do you need? The experts do not agree.
2. Anthropic says three to five.
3. Eugene Yan, an engineer who writes about prompts, uses at least twelve.
4. OpenAI says: reasoning models, which think in writing before they answer, often need none.
5. The authors of one such model, DeepSeek R one, saw that examples made its results worse.
6. They all tested different models with different tasks.
7. So no number is right for each case, and you need a small test.

### 14. Open ten boxes

**Picture:** Ten boxes in two rows in front of Jack with his list. The two sample boxes stand apart.

1. Jack also tests his boxes before they go to the families.
2. He opens ten boxes, and he compares each one with the list for that family.
3. His own two boxes do not count, because he packed them himself.
4. With your prompt, you do the same.
5. Collect twenty to thirty messages, and write the right label for each one.
6. Some of them become examples. The others are the test, and they never go into the prompt.

### 15. The test decides

**Picture:** A table with four rows, one to four examples, and two bars in each row. Real runs.

1. Jack wants to repair the missing calls, so he adds a third example, with a call.
2. The number of right calls goes from five to eleven of fifteen.
3. But the right short labels go down, from thirty-six to twenty-four of fifty.
4. Two of the three examples now have a third part, so the model adds it too often.
5. He adds a fourth example without a call, and the balance is back.
6. Now forty-three of fifty are right, and ten of the fifteen calls.
7. Without the test, he sees only one half of this.

### 16. Other examples for each message

**Picture:** A pool of solved examples as dots on a map of meaning. The new message comes in, the nearest ones go into the prompt. Two bars: 74 % and 94 %.

1. When you have many solved examples, you do not send all of them.
2. The program can pick new ones for each message.
3. It turns each message into a list of numbers, and similar messages get similar numbers.
4. A new message comes in, and the program takes the nearest examples.
5. This is called dynamic few-shot.
6. In a test by Anthropic, a simple prompt gave seventy-four percent right labels.
7. With five near examples for each message, ninety-four percent were right.

### 17. Try it

**Picture:** Four things to do at the left. At the right Jack with his two sample boxes and the label list.

1. Show the model a solved example when the form is hard to describe.
2. Then ask: which part of this example is only an accident?
3. Add a second example that is different in this part.
4. Test with messages that are not in the prompt, and run each one more than one time.
5. When you change the model, run the same test again.
6. Now take one prompt of yours, and put one solved example into it.
