# Build: ticket classifier: storyboard

**Claim:** Write a rule for tickets that fit two labels, test with labels that a person chose, and count the dangerous label alone.

**The idea:** A program puts a stolen account into the box for forgotten passwords. At the desk of a school, a boy with a headache fits two places too, and a written rule decides. Helen writes such rules, tests two prompts on twenty tickets, and sees the same accuracy, but only one of them finds each fraud ticket.

| Real thing | In the story |
|---|---|
| The classifier | The new helper at the front desk |
| Two labels | The quiet room and the doctor |
| The tie-break rule | The written rule: after a fall, the doctor wins |

## Where the comparison stops

1. A helper learns from his mistakes. The classifier changes only when somebody changes the prompt.
2. The tickets and the bill app are made up. The replies and the scores are real runs of qwen3.5:4b on our computer.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The ticket in the wrong box |  | 37 s |
| 2 | The wrong queue |  | 28 s |
| 3 | Two labels fit |  | 20 s |
| 4 | The boy with a headache |  | 28 s |
| 5 | A written rule |  | 19 s |
| 6 | The rules in the prompt |  | 29 s |
| 7 | Tickets with known answers |  | 24 s |
| 8 | Read the reply |  | 25 s |
| 9 | Eighteen of twenty |  | 22 s |
| 10 | Count fraud alone |  | 34 s |
| 11 | Read the misses |  | 35 s |
| 12 | Three prompts, one change |  | 32 s |
| 13 | Is one ticket better? |  | 24 s |
| 14 | What real tickets need |  | 33 s |
| 15 | When to use such a classifier |  | 38 s |
| 16 | Dos and don'ts |  | 36 s |
| 17 | The whole picture, and your turn |  | 35 s |

Total: about 8:20.

### 1. The ticket in the wrong box

**Picture:** A beam with the words AI model stands on three bins: Fees, Fraud, Passwords. The ticket about the changed email slides past Fraud and drops into Passwords. Two others drop on it, and it turns to clay. The bin Fraud shows the empty place. Then the name, Classifier, and the promise.

1. A customer writes to your support app: someone changed my email, and now I cannot log in.
2. An AI model reads each ticket and puts it into one box. This one goes into the wrong box.
3. There it waits with the forgotten passwords, and nobody hurries.
4. But this is fraud: a stranger has the account, and can pay bills with the money of your customer.
5. Such a program is a classifier: it gives each text one label from a fixed set.
6. In this video, you write rules for the labels, test them, and count the dangerous mistakes.

### 2. The wrong queue

**Picture:** The ticket page, the prompt with only the names of the labels, and the real reply in the terminal: account access.

1. This happened to Helen, a developer: her bill app gets many tickets each day.
2. Her program sends each ticket to a model, and it gets back a short piece of JSON.
3. In it are three values: a category, a priority, and a reason.
4. The category is one of seven names, such as fees, fraud or account access.
5. For the stolen account, the model chose account access, because the customer cannot log in.

### 3. Two labels fit

**Picture:** The ticket block between two boxes of glass, account access and fraud. The prompt says nothing about it.

1. This is not a stupid mistake, because the ticket fits two categories.
2. It is a login problem, and it is fraud.
3. But each ticket gets exactly one.
4. The prompt of Helen gives only the names of the labels.
5. So the model must guess which one wins.

### 4. The boy with a headache

**Picture:** The front desk of a school, a boy, the new helper. At the right the two places: quiet room and doctor.

1. Helen knows this problem from the front desk of a school.
2. A boy comes to the desk with a headache.
3. That fits a sick child, and a sick child rests in a quiet room.
4. But he also fell on his head in the break.
5. That fits an accident, and an accident goes to a doctor.
6. A new helper hears the word headache, and he sends the boy to the quiet room.

### 5. A written rule

**Picture:** The rule on the wall. Then helper and classifier, places and labels, rule and prompt side by side.

1. So the school writes a rule: after a fall on the head, the doctor wins.
2. Now the helper does not need to guess.
3. The helper is your classifier, and the two places are two of its labels.
4. The written rule is the tie-break rule in your prompt.

### 6. The rules in the prompt

**Picture:** The prompt file in the editor: a line for each category, the tie-break rule with its reason, the priority. Then the real reply: fraud.

1. Helen writes rules like this into her prompt.
2. First, each category gets one line that explains it.
3. Then comes the tie-break rule: if a ticket fits fraud and another category, choose fraud.
4. The reason stands next to it: a missed fraud case costs the customer money.
5. The rules also say which tickets get a high priority, such as each fraud ticket.
6. She sends the same ticket again, and now the label is fraud.

### 7. Tickets with known answers

**Picture:** Twenty test tickets as blocks in a box of glass, each with its gold label. Fourteen solved examples in a second box, with a wall between them.

1. One good answer is not a test.
2. So Helen takes twenty test tickets, and a person chose the right labels for each of them.
3. These labels are called gold labels.
4. A second list has fourteen solved examples for later prompts, and none of them is a test ticket.
5. If the prompt already contains the answer, the test proves nothing.

### 8. Read the reply

**Picture:** A reply goes through two checks. Three replies: one right, one with an invented label, one that is only text.

1. Then a script must decide if each reply is right.
2. First, it finds the labels in the reply, and it drops the notes that the model made before.
3. Then it checks that both labels are in the allowed set.
4. If a model invents a label, the reply counts as wrong.
5. If the script cannot read the reply, that also counts as wrong.

### 9. Eighteen of twenty

**Picture:** The terminal with two real runs: the old prompt and the prompt with the rules, eighteen of twenty each. Two equal bars.

1. Helen runs the script two times, one time with each prompt.
2. The old prompt with only the names gets eighteen of twenty categories right.
3. This share of right answers is called accuracy.
4. The prompt with the rules also gets eighteen of twenty.
5. The two scores are the same, so did the rules change nothing?

### 10. Count fraud alone

**Picture:** The three fraud tickets as blocks. Old prompt: two in the box, one falls out as clay. With the rules: three in the box.

1. Helen looks at the misses, and now she sees the difference.
2. The old prompt missed the stolen account.
3. The rules missed two harmless tickets, about a bank account and a late fee.
4. So she counts the fraud tickets alone, and three of the twenty are fraud.
5. The old prompt finds two of the three, and the rules find all three.
6. This number is called recall: how many of the real fraud tickets the program finds.
7. Count the dangerous label alone, because the accuracy cannot show it.

### 11. Read the misses

**Picture:** A table with the two real misses: the ticket, the cause, the repair.

1. The rules still miss two tickets, and each miss tells Helen what to repair.
2. One customer writes that a late fee shows up two times.
3. The model sees two times, and it chooses duplicate charge, but no payment was taken twice.
4. The repair is one more sentence in the rules, or one example.
5. Another customer asks for a second bank account, and the model chooses autopay.
6. Here, the name general is not clear, so Helen writes a better line for it.
7. And sometimes the gold label itself is wrong.

### 12. Three prompts, one change

**Picture:** Three prompts as trays: rules, rules and seven examples, rules and four similar examples. Then the real scores.

1. Can solved examples in the prompt repair the last two misses?
2. Helen measures it: she runs three prompts on the same twenty tickets.
3. The first prompt has only the rules.
4. The second adds seven examples, one for each category.
5. The third adds the four examples that are most similar to the ticket.
6. With seven examples, nineteen tickets are right, and with the four similar ones also nineteen.
7. The late fee is right now, but the second bank account is still wrong.

### 13. Is one ticket better?

**Picture:** Two rows of twenty tickets. Then the range of the score: wide with 20, narrow with 400.

1. Nineteen with examples, and eighteen with only the rules: is one more ticket really better?
2. Nobody knows yet, because the test is small.
3. With twenty tickets, one ticket is five points.
4. A score of eighty percent really means a value between about sixty-two and ninety-eight percent.
5. With four hundred tickets, the range is much smaller, from about seventy-six to eighty-four.

### 14. What real tickets need

**Picture:** A gate that lets only labels from the set pass. A bad reply gets one more try, then a person.

1. The classifier works on the test tickets, but real tickets need more.
2. The server that runs the model can help: it lets the model write only labels from your set.
3. This guarantees the shape of the reply, but the label can still be wrong.
4. When a reply is bad, try one more time, and then send the ticket to a person.
5. Do the same with each ticket that gets the label general.
6. And save the tickets that a person corrects, because they make the test set grow.

### 15. When to use such a classifier

**Picture:** Three places. Then three questions from top to bottom.

1. You meet this job at work in many places: support tickets, issues on GitHub, and emails.
2. Three questions help you to choose the way.
3. Can one exact word decide, such as an error code?
4. If yes, write normal code, because it is fast and it costs nothing.
5. Do you have many thousand texts with labels, and must each answer come in milliseconds?
6. If yes, train a small model of your own.
7. Must the program understand messy text, with few examples and rules that change?
8. If yes, use a model with a prompt, as Helen did.

### 16. Dos and don'ts

**Picture:** Two columns.

1. Some habits keep a classifier honest.
2. Write one line for each label, and a rule for tickets that fit two.
3. Test with tickets that are not in the prompt.
4. Count the dangerous label alone.
5. Give a person the tickets that the program cannot decide.
6. Do not accept a label that is not in your set.
7. Do not change the prompt and the model in the same run.
8. Do not trust a gap of one ticket.
9. And do not put private data of customers into a test file.

### 17. The whole picture, and your turn

**Picture:** The machine with the boxes one more time: the ticket goes into the box Fraud. Then three steps.

1. Look at the whole picture one more time.
2. A ticket comes in, the rules tell the model what each label means, and the ticket gets one label.
3. The test set shows how often this is right, and recall shows if a fraud ticket gets lost.
4. Now the ticket of the stolen account goes into the right box.
5. Your turn: run the three prompts from the page of this lesson.
6. Write down each miss, and find the rule that is not clear.
7. Then change one rule, and run the test again.
