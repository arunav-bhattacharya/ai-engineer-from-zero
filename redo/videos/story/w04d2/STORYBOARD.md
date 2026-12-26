# Few-shot examples: storyboard

**Claim:** A solved example gives the form that rules cannot give. But the model also copies the accidents of the example, so show each kind of result, test it, and check facts in code.

**The idea:** Jack wants all commit messages in one form, because a script reads them. Ten rules do not help, but one good message does. Then the model copies too much: the kind of the change and a ticket number. He knows this from the food boxes of his group, where each box got a toy bear. One more example is not enough for a small model. An example for each kind repairs half of the kinds, and only a check in code stops the invented tickets.

| Real thing | In the story |
|---|---|
| The model | The helpers at the table |
| The rules in the prompt | The sheet with ten rules |
| A solved example | The finished box |
| A part that is right only in this case, such as a ticket number | The toy bear |
| A second example that differs | The box for two adults, with no bear |

## Where the comparison stops

1. The helpers still know the box on the next day. The model gets the examples again in each call. Step 5 says it.
2. The app and the team are examples. All counts are real runs of commit_examples.py with qwen3.5:4b: ten changes, ten runs each. A larger model needs fewer examples.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The model copies too much |  | 44 s |
| 2 | A hundred messages, many forms |  | 41 s |
| 3 | One finished box |  | 24 s |
| 4 | A bear in each box |  | 27 s |
| 5 | The same in the prompt |  | 34 s |
| 6 | One solved example |  | 36 s |
| 7 | Why one example is enough |  | 29 s |
| 8 | The accidents come too |  | 34 s |
| 9 | What a model takes from examples |  | 30 s |
| 10 | One more example is not enough |  | 31 s |
| 11 | Which examples to pick |  | 30 s |
| 12 | Two places for the examples |  | 33 s |
| 13 | How many examples? | Flat | 32 s |
| 14 | What examples repair, and what not |  | 44 s |
| 15 | When to use examples |  | 29 s |
| 16 | Dos and don’ts |  | 37 s |
| 17 | The whole picture, and your turn |  | 28 s |

Total: about 9:23.

### 1. The model copies too much

**Picture:** Jack at his laptop. In his terminal, Claude Code writes four commit messages, and the script release_notes.py cannot read them. Behind the scene, four messages have four forms. One good message comes on top, and all others take its form. Then its ticket is copied too, and two of these tickets do not exist. At the end, code takes them away.

1. Jack lets an AI model write a short note for each change in his code: the commit message.
2. A script must read these messages, but each one has another form, and more rules do not help.
3. So he shows the model one good message, and now all of them have the same form.
4. Then he looks again: some messages name a ticket that does not exist, and the list is wrong.
5. The model copied the form, and it also copied an accident of the example. No error comes.
6. Such solved examples in the text for a model are called few-shot examples.
7. You see what one example does, which other examples you need, and where only code helps.

### 2. A hundred messages, many forms

**Picture:** Jack, the script for the release notes, the form that it needs, and the messages of a real run with one rule and with ten rules.

1. Jack is a developer, and his team builds an app that pays bills.
2. Each Friday, a small script reads the commit messages and makes a list of all changes.
3. The script needs one form: the kind of change, the part of the app, and then the text.
4. We tested this for him: a small model got ten changes with one rule, ten times each.
5. Only one of the hundred messages had this form.
6. Then Jack writes ten rules into the rules file of the assistant that writes his code.
7. We ran the test again with ten rules, and not one of the hundred messages had the form.

### 3. One finished box

**Picture:** The club room with the long table, the sheet with ten rules, one finished box and its copies.

1. Jack knows this problem from his Saturdays, when his group packs food boxes for families.
2. A sheet has ten rules, but the helpers want to start, and nobody reads it to the end.
3. So Jack packs one box himself, and he puts it in the middle of the table.
4. Now the helpers see where each thing goes, and they copy his box.

### 4. A bear in each box

**Picture:** Three finished boxes, each with a toy bear, also the box for two adults. Then a second box with no bear.

1. But at the end, each box has a toy bear in it, also a box for two adults.
2. The box of Jack was for a family with children, but he did not say that.
3. So he packs a second box for two adults, with no bear, and puts it next to the first one.
4. Now the helpers compare the two, and they see that the bear is only for children.

### 5. The same in the prompt

**Picture:** A table with two columns: at the table, in the prompt.

1. Now the same with a model. The helpers are the model, and the sheet is the rules in your prompt.
2. The finished box is a solved example: a result as you want it.
3. The bear is an accident: a part that is right only in this one case.
4. The second box is an example that differs in this part.
5. One thing is not the same: the helpers still know the box on the next day.
6. A model forgets it, so your program sends the examples again in each call.

### 6. One solved example

**Picture:** The rules file in the editor with one new line, the good message of the team, and the fifty results before and after.

1. Jack takes the ten rules out, and he writes one good message of his team into the file.
2. It has three parts: the kind, feat, the part of the app, cards, and the text, delete an old card.
3. Feat is short for feature: the app can do something new. And at the end stands a ticket number.
4. We ran the same test again, and ninety-eight of the hundred messages had the right form.
5. A prompt with only rules is called zero-shot, because it has zero examples.
6. With some solved examples, it is called few-shot.

### 7. Why one example is enough

**Picture:** The text that the model reads, block by block: the rule, the good message, the change. The next block has the same form.

1. Why does one example do more than ten rules?
2. A model writes the text that is most likely to come next.
3. It reads the rule, then a good message, and then a new change.
4. So the most likely next text is a message in the same form.
5. The model learns nothing that stays: the example is only a part of the text in this call.
6. So you also pay for it in each call.

### 8. The accidents come too

**Picture:** The good message with its two accidents marked: the kind feat, and the ticket. Then the results: twelve of fifty, and twenty-four of a hundred.

1. But this example has two accidents: its change was a new feature, and it had a ticket.
2. Five of our ten changes are clearly something else: a repair, a test, or a new name.
3. The model saw these five changes fifty times, and only twelve times it wrote the right kind.
4. Almost all the others say feat, as in the example.
5. And twenty-four of the hundred messages have a ticket number, but the change named no ticket.
6. The form is right almost each time, so nobody sees this fast.

### 9. What a model takes from examples

**Picture:** Two studies as two cards: random labels, and the most frequent label.

1. How much does a model learn from the answers in the examples?
2. Researchers tested this with a similar job: the model gave a label to each text.
3. They put random labels into the examples, and the right answers went down only a little.
4. So the examples mostly show the task and the form.
5. Another study found that models prefer the label that they see most often.
6. So if all your examples say feat, you get feat.

### 10. One more example is not enough

**Picture:** The file with a second message, and the results with one and with two examples side by side.

1. So Jack adds a second message, and it differs in both accidents.
2. This one says: test, login, add a test for an empty password. It has no ticket.
3. The helpers at the table understood after one more box, but this small model does not.
4. We ran the test again: seven right kinds of fifty, and twelve before.
5. And twenty invented tickets, with twenty-four before.
6. So a second example is not always the cure, and only a test tells you this.

### 11. Which examples to pick

**Picture:** A list with five rules for a good example, each with a small picture.

1. How do you pick a good example?
2. Look at the wrong results first, and pick examples for these cases.
3. Take real cases, but use fake names and fake numbers in them.
4. Make the examples different, so that no accident is in all of them.
5. Show each kind of result at least one time, and each kind about equally often.
6. And write all of them in exactly the same form, because the model also copies your mistakes.

### 12. Two places for the examples

**Picture:** A request with its messages: the examples in the system prompt between tags, or as earlier turns of the chat. The real input is last.

1. In your own program, an example can stand in two places of the call to the model.
2. The first place is the system prompt, the instructions of your program, between two tags.
3. The second place is the chat: a message from the user, and the good answer as the reply.
4. Then the model sees the example as its own earlier answer.
5. In both places, the real input comes last.
6. Do not add the start of the answer after it, because the current Claude models reject this.

### 13. How many examples?

**Picture:** A table with four sources and their numbers.

1. How many examples do you need? The experts do not agree.
2. Anthropic says three to five.
3. Eugene Yan, an engineer who writes about prompts, uses at least twelve.
4. OpenAI says: reasoning models, which think in writing before they answer, often need none.
5. The authors of one such model, DeepSeek R one, saw that examples made its results worse.
6. They all tested different models with different tasks.
7. So no number is right for each case, and you need a small test.

### 14. What examples repair, and what not

**Picture:** A table with the results of two and four examples, and of one more rule. Then a small check in code.

1. Jack reads the wrong messages. The model never saw a repair or a help page as an example.
2. So he adds one message for each: fix and docs.
3. Now twenty-five of the fifty kinds are right. The kinds with no example are still mostly wrong.
4. But seventeen of the hundred messages still have an invented ticket.
5. So he adds a rule: write a ticket number only if the change names one. Now it is thirty-two.
6. A ticket number is a fact, and examples and rules cannot make sure of a fact.
7. So he takes the rule out, and a check in code compares each ticket with the change.
8. After this check, no invented ticket is left.

### 15. When to use examples

**Picture:** Three questions from top to bottom, each with the best choice at the right.

1. When do you use examples? First, try a short rule with no example.
2. Is the form hard to describe, but easy to show? Then add a few examples that differ.
3. Must a part be exactly right, such as a ticket number? Then check it in code.
4. Do you have hundreds of solved cases? Then let your program pick the most similar ones each time.
5. This is called dynamic few-shot, and the lesson text shows it.

### 16. Dos and don’ts

**Picture:** Two columns: four things to do and three things not to do, each with its reason.

1. Do run the prompt with no example first, so that you can compare.
2. Do add examples that differ, with one for each kind of result.
3. Do keep some cases for the test, and never put them into the prompt.
4. Do run the test again when you change the model.
5. Do not put real customer data into an example, because it can come out in an answer.
6. Do not add a long list of rare cases, because you pay for them in each call.
7. And do not trust a perfect form, because the content can still be wrong.

### 17. The whole picture, and your turn

**Picture:** The rule, two examples that differ, the change, the model, the message, and the check in code. Then three things to do.

1. So this is the whole prompt: one short rule, a few examples that differ, and then the real input.
2. The model copies the form, and your code checks the facts.
3. Now take one prompt of yours that gives a new form each time.
4. Put one good result into it, and run it ten times.
5. Then ask: which part of my example did the model copy, and is it right each time?
