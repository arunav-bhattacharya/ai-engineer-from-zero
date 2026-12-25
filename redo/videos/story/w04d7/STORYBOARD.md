# Build: ticket classifier: storyboard

**Claim:** Write a rule for tickets that fit two labels, compare with labels that a person chose, and read each miss.

**The idea:** The ticket of Grace says that a stranger changed her email. A program gives it the label for lost passwords, and it waits in the wrong queue. At the desk of her school, a boy with a headache fits two places too: the quiet room and the doctor. A written rule decides, and twenty old cases show if a new helper sorts well. A classifier needs the same: a tie-break rule, a test set with known answers, and a separate count of the dangerous cases.

| Real thing | In the story |
|---|---|
| The classifier | The new helper at the front desk |
| The labels | The quiet room and the doctor |
| The tie-break rule | The written rule: after a fall, the doctor wins |
| The test set with gold labels | Twenty old cases with known answers |
| Recall for fraud | The count of the falls on the head |

## Where the comparison stops

1. A helper learns from his mistakes. The classifier changes only when somebody changes the prompt.
2. The JSON, the parser and the schema have no partner at the school. They stay flat.
3. The tickets and the bill app are made up. The scores 74 and 94 percent are from the classification guide of Anthropic.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The wrong queue | Flat | 20 s |
| 2 | What a classifier returns | Flat | 30 s |
| 3 | Study the data first | Flat | 27 s |
| 4 | Two labels fit | Flat | 18 s |
| 5 | The boy with a headache | 3D | 27 s |
| 6 | A written rule | 3D and flat | 18 s |
| 7 | A difficult ticket | Flat | 27 s |
| 8 | Three prompts, one change | Flat | 27 s |
| 9 | Guess the score | Flat | 22 s |
| 10 | Read the reply | Flat | 23 s |
| 11 | Count fraud alone | Flat | 31 s |
| 12 | Twenty old cases | 3D and flat | 19 s |
| 13 | Is seventeen better? | Flat | 23 s |
| 14 | Read the misses | Flat | 22 s |
| 15 | Only labels from the set | Flat | 18 s |
| 16 | What real tickets need | Flat | 27 s |
| 17 | What you can trust | Flat | 30 s |

Total: about 6:50.

### 1. The wrong queue

**Picture:** The ticket of Grace goes through a program into the queue for lost passwords. The stranger in her account.

1. Grace writes to her bill app.
2. Someone changed the email on her account, and now she cannot log in.
3. A program reads her ticket and gives it a label.
4. It sees a login problem, so the ticket goes to the queue for lost passwords.
5. There it waits, while a stranger has her account.

### 2. What a classifier returns

**Picture:** The right label, then the ticket goes in and three things come out: category, priority, reason. Seven labels.

1. The right label was fraud.
2. So how do you know that your program gives the right labels?
3. Keep that question in mind.
4. The program that failed Grace is a classifier.
5. It puts each input into one label from a fixed set.
6. In this lesson, you build a better one.
7. It reads a ticket, and it returns three things: a category, a priority, and a short reason.
8. The category is one of seven, such as fees, fraud or a failed payment.

### 3. Study the data first

**Picture:** Twenty test tickets as squares, number 11 is Grace. Fourteen solved examples apart from them.

1. Before any call to a model, study the data.
2. You get twenty test tickets, and one of them is the ticket of Grace.
3. A person already chose the correct labels for them.
4. You also get fourteen solved examples, and none of them is a test ticket.
5. This matters.
6. If the prompt already contains the answer, the test proves nothing.
7. Know your labels and your data before you call a model.

### 4. Two labels fit

**Picture:** Two circles of labels around one ticket. The rule fraud wins makes the choice.

1. The ticket of Grace fits two categories.
2. It is a login problem, and it is fraud.
3. But each ticket gets exactly one.
4. So the prompt needs a tie-break rule, and the rule is: fraud wins.
5. A missed fraud case costs the customer money.

### 5. The boy with a headache

**Picture:** The front desk of a school, a boy, the new helper. At the right the two places: quiet room and doctor.

1. Grace is a teacher, and the front desk of her school has the same problem.
2. A boy comes to the desk with a headache.
3. That fits a sick child, and a sick child rests in a quiet room.
4. But he also fell on his head in the break.
5. That fits an accident, and an accident goes to a doctor.
6. A new helper hears the word headache, and he sends the boy to the quiet room.

### 6. A written rule

**Picture:** The rule on the wall. Then helper and classifier, places and labels, rule and prompt side by side.

1. So the school writes a rule: after a fall on the head, the doctor wins.
2. Now the helper does not need to guess.
3. The helper is your classifier, and the two places are two of its labels.
4. The written rule is the tie-break rule in your prompt.

### 7. A difficult ticket

**Picture:** The rules in the prompt. The ticket with the late fee: the word leads to the wrong label, the rule to the right one.

1. The prompt also explains each category in one line, and it says when a priority is high.
2. Some test tickets are difficult on purpose.
3. One customer writes that a late fee shows up two times.
4. That sounds like a double payment, but only the fee was doubled.
5. So the right category is fees.
6. Small models often miss a ticket like this.
7. When a ticket fits two labels, a written rule must decide.

### 8. Three prompts, one change

**Picture:** Three prompts as stacks: rules, rules and seven examples, rules and four similar examples.

1. Do solved examples in the prompt give better labels?
2. They can, but you must measure it.
3. You run three prompts on the same twenty tickets.
4. The first prompt has only the rules.
5. The second adds seven examples, one for each category.
6. The third adds the four examples that are most similar to the ticket.
7. All else stays the same.
8. So if the scores differ, the examples are the reason.

### 9. Guess the score

**Picture:** Two bars on one scale: 74 and, after the pause, 94 percent.

1. Anthropic did a test like this with sixty-eight tickets.
2. The simple prompt got seventy-four percent right.
3. Pause, and make a guess.
4. How far did the score go with similar examples in the prompt?
5. It went to ninety-four percent.
6. Your own result can differ.
7. Change one thing in each run, and hold the rest still.

### 10. Read the reply

**Picture:** A reply goes through two checks. Three replies: one right, one with an invented label, one that is only text.

1. Now your script must decide if a reply is right.
2. First, it finds the labels in the reply, and it drops any text where the model was thinking.
3. Then it checks that both labels are in the allowed set.
4. If a model invents a label, the reply counts as wrong.
5. If the script cannot read the reply, that also counts as wrong.

### 11. Count fraud alone

**Picture:** A table with five tickets, gold label and predicted label. Accuracy, then recall for fraud.

1. Then the script compares the labels with the gold labels.
2. A gold label is the answer that a person decided is correct.
3. The share of matches is the accuracy.
4. But one score can hide the ticket of Grace.
5. So the script also counts the fraud tickets alone.
6. If two tickets are real fraud, and it finds one, it caught fifty percent.
7. This number is called recall.
8. Count fraud on its own, because one missed case costs far more than a small mistake.

### 12. Twenty old cases

**Picture:** The desk of the school again, twenty cards with known answers, and the falls on the head in a row of their own.

1. The school tests a new helper in the same way.
2. Grace takes twenty old cases, and she knows the right place for each child.
3. The helper sorts them, and Grace compares his answers with hers.
4. Then she counts the falls on the head alone, because one miss can hurt a child.

### 13. Is seventeen better?

**Picture:** Two rows of twenty tickets. Then the range of the score: wide with 20, narrow with 400.

1. Say that one prompt gets seventeen of twenty tickets right, and another gets sixteen.
2. Is the first one better?
3. You do not know.
4. With twenty tickets, one ticket is five points.
5. A score of eighty percent really means a value between about sixty-two and ninety-eight percent.
6. With four hundred tickets, the range is much smaller, from about seventy-six to eighty-four.

### 14. Read the misses

**Picture:** Three misses, each with its cause and its repair.

1. So read the misses before you read the score.
2. Each miss tells you what to repair.
3. If the format is bad, repair that first.
4. If a rule is unclear, write it again.
5. And sometimes the gold label itself is wrong.
6. The score tells you where to search.
7. The misses tell you what to fix.

### 15. Only labels from the set

**Picture:** The server lets only labels from the set pass. The shape is right, the label can be wrong.

1. Your classifier works on the test tickets.
2. Real tickets need a few more things.
3. Let the server of the model enforce the labels, so that it can write only labels from your set.
4. This guarantees the shape of the reply, but the label can still be wrong.

### 16. What real tickets need

**Picture:** The way of a bad reply: one more try, then a person. Then a larger test and one bar for each category.

1. When a reply is bad, try one more time.
2. If the second reply is bad also, send the ticket to a person.
3. Do the same with each ticket that gets the label general.
4. Then grow the test set to a few hundred tickets, and measure each category alone.
5. One weak category can hide inside a good total.
6. A fixed set of labels protects the format.
7. Only a test can protect Grace.

### 17. What you can trust

**Picture:** Five rules as cards come at their word, with Grace and her ticket in the right queue.

1. How do you know that the labels are right?
2. You compare them with labels that a person chose, and you read each miss.
3. Write a rule for tickets that fit two labels.
4. Change one thing in each run.
5. Count fraud on its own.
6. And do not trust a small gap on twenty tickets.
7. Now go to the task on the page.
8. Run the three prompts, write down each miss, and choose the prompt that you want to ship.
