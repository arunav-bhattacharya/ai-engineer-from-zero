# Prompt templates and versions: storyboard

**Claim:** Treat a prompt like code: change a copy, test it on saved tickets, and only then switch.

**The idea:** One new word in a live prompt stops the pager of Sam. He knows this problem from his kitchen: he changed the only card with his dough recipe, and the old amount was gone. Now he writes a second card, bakes bread, rolls and pizza with it, and only then puts it on the fridge. A prompt gets the same care: a new version, a golden set, a switch in the config, and a log line for each call.

| Real thing | In the story |
|---|---|
| The live prompt | The recipe card on the fridge |
| The new version | The second card, number four |
| The golden set | Bread, rolls and pizza from one dough |
| The switch in the config | The new card goes on the fridge |
| The old version in the repo | Card three in the drawer |

## Where the comparison stops

1. The same card gives almost the same bread each time. A model can give another reply for the same prompt, so each ticket runs three times. Step 17 says it.
2. The builder, the slots, the log and the registry have no partner in the kitchen. The video shows them flat.
3. The amounts on the card are examples. The tickets, the code, the error and the counts come from the page.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One word, and no summary | Flat | 20 s |
| 2 | How do you change it safely? | Flat | 12 s |
| 3 | Why this is hard to find | Flat | 22 s |
| 4 | Prompts move into your code | Flat | 19 s |
| 5 | The only card in the kitchen | 3D | 31 s |
| 6 | One builder for each prompt | Flat | 16 s |
| 7 | The three jobs of the builder | Flat | 28 s |
| 8 | Fill all slots in one pass | Flat | 30 s |
| 9 | An empty slot must stop the code | Flat | 17 s |
| 10 | Change a copy, then switch | Flat | 24 s |
| 11 | A second card beside the first | 3D | 25 s |
| 12 | Log the version and the hash | Flat | 24 s |
| 13 | Saved tickets with their answers | Flat | 12 s |
| 14 | Bread, rolls and pizza | 3D | 28 s |
| 15 | Version four loses one rule | Flat | 15 s |
| 16 | The ticket with no amount | Flat | 18 s |
| 17 | Three runs, checked by code | Flat | 14 s |
| 18 | Your repo or a registry? | Flat | 24 s |
| 19 | Two rules for both places | Flat | 19 s |
| 20 | Copy, test, switch | Flat | 29 s |

Total: about 7:07.

### 1. One word, and no summary

**Picture:** The ticket, the model and the pager of Sam with four lines. The word "briefly" comes into the prompt. The pager gets one line and then stays empty.

1. Sam is on call for a bill app.
2. A model turns each ticket of a customer into four short lines for his pager.
3. Then a teammate adds one word to the prompt: briefly.
4. Now some replies come back as one line.
5. The code that reads four lines fails, and Sam gets no summary.

### 2. How do you change it safely?

**Picture:** The prompt with its new word between the app and the model. No test. The question.

1. It was only one word, and nobody ran a test.
2. So how do you change a live prompt, and not break the system around it?
3. Keep that question in mind.

### 3. Why this is hard to find

**Picture:** Two prompts and one answer with no name on it. Then a new model below the same prompt.

1. A prompt change can change your system as much as a code change.
2. The new word changed the format of the reply.
3. Two more things make this hard.
4. If you do not know which prompt produced an answer, you cannot debug that answer.
5. And a new model is also a change, even when nobody edited a file.

### 4. Prompts move into your code

**Picture:** The store of OpenAI closes. The prompt moves into the repo of the team, with review and tests.

1. Open AI once stored prompts for its customers on its own servers.
2. It closed that service in November twenty twenty-six.
3. It now tells teams to move prompts into their own code, because review and tests are easier there.
4. A prompt that you edit live is a quick repair with no way back.

### 5. The only card in the kitchen

**Picture:** The kitchen of Sam with one card on the fridge. He changes the water. The bread is good, the pizza sticks, the old amount is gone.

1. Sam knows this problem from his own kitchen.
2. One card on his fridge has the recipe for dough.
3. From this dough he bakes bread, rolls and pizza.
4. One day the bread is too dry, so he changes the amount of water on the card.
5. The next bread is good, but now the pizza dough sticks to the table.
6. And he cannot go back, because the old amount is gone from the card.
7. That card is a live prompt, and Sam changed it with no test.

### 6. One builder for each prompt

**Picture:** The folder prompts with its file. The builder takes the ticket and gives the finished prompt.

1. So move the prompt of Sam into your repo, the folder where git keeps your code.
2. Give it one function with a clear name.
3. This function is a prompt builder.
4. It takes the ticket, and it returns the finished prompt.

### 7. The three jobs of the builder

**Picture:** The real code of the builder beside its three jobs.

1. The builder does three jobs.
2. It puts the fixed rules first, and the ticket last.
3. This order helps the cache, because the start of the prompt stays the same.
4. It stops an empty ticket before any call to the model.
5. And it gives a version number and a hash.
6. A hash is a short code that changes when the text changes.
7. One prompt, one builder, in a place where a review sees each change.

### 8. Fill all slots in one pass

**Picture:** A template with slots. A customer types the name of a slot. Two passes change his words, one pass does not.

1. Some teams keep prompts in template files.
2. A template is fixed text with named slots, and your code fills the slots for each call.
3. Now think of a customer who types the name of a slot in the ticket.
4. It can be the slot for the account number.
5. If your code fills the template two times, the second pass puts a real account number there.
6. So fill all slots in one pass.
7. Then the text of the customer stays as it was.

### 9. An empty slot must stop the code

**Picture:** The template with one empty slot, and the real error of the code.

1. After that, check that no slot is empty.
2. An empty slot sends a strange prompt to the model, and you get no error.
3. Your code must stop and name the missing slot.
4. A loud failure is better than a prompt with a hole in it.

### 10. Change a copy, then switch

**Picture:** Version three with the live sign. A copy with the number four. The setting in the config changes from three to four.

1. The app of Sam now runs version three of the prompt, and you want to improve it.
2. Do not touch version three.
3. Copy it to version four, and change only the copy.
4. Test the copy.
5. Then switch the active version in your config, the settings file of the app.
6. Version three stays in the repo, so the way back is one changed setting.

### 11. A second card beside the first

**Picture:** Card three on the fridge, card four on the table. A small dough. The two ways: the fridge or the old card.

1. In his kitchen, Sam now works in the same way.
2. Card number three stays on the fridge.
3. He writes a second card with the number four, and he changes the water only there.
4. He makes a small dough with card four.
5. If it is good, card four goes on the fridge, and card three goes into a drawer.
6. If it is bad, card three is still there.

### 12. Log the version and the hash

**Picture:** One log line with its fields. A changed text gives another hash. A small part of the traffic gets version four.

1. With every call, log the version and the hash.
2. The hash catches a person who changed the text and forgot the new number.
3. Keep the model name with the prompt also: another model can act differently.
4. And give a new version to a small part of the traffic first.
5. Never edit a live prompt.
6. Make a new version, test it, and then switch.

### 13. Saved tickets with their answers

**Picture:** The golden set of the lesson: four tickets with the amount that each one must give.

1. How do you test version four?
2. You use a golden set.
3. This is a small group of saved tickets, with the output that you expect for each one.

### 14. Bread, rolls and pizza

**Picture:** Sam bakes all three with card four. Two are good, the pizza dough sticks. Each one is a saved ticket.

1. Sam has such a set in his kitchen: bread, rolls and pizza.
2. He knows how each of the three must be.
3. So he bakes all three with card four, before it goes on the fridge.
4. The bread is good, and the rolls are good, but the pizza dough sticks.
5. With only the bread, he does not see this fault.
6. Each of the three is one saved ticket, and the good result is the output that he expects.

### 15. Version four loses one rule

**Picture:** The changed lines of the prompt: one rule is gone. Version three passes 12 of 12 runs.

1. Take an example from the page.
2. A teammate writes a shorter version four.
3. One rule is gone: what to do when the ticket does not give a fact.
4. Version three passes twelve of twelve runs.

### 16. The ticket with no amount

**Picture:** The ticket, a guess, and the reply $0.00. 8 of 12 squares are green. Then the rule comes back.

1. Pause, and make a guess.
2. What does version four do with a ticket that names no amount?
3. It writes zero dollars.
4. Only eight of twelve runs pass, and every failure is a ticket with no amount.
5. When the rule comes back, all twelve runs pass.

### 17. Three runs, checked by code

**Picture:** Four tickets with three runs each. The check of the format and the amount. The two moments for the test.

1. Run each ticket a few times, because the replies of a model vary.
2. Let code check the format and the exact amount.
3. Run the golden set on every prompt change, and on every model change.

### 18. Your repo or a registry?

**Picture:** Two columns: the files in git and a registry.

1. Must the prompts stay in the repo?
2. Start there, because git already keeps each version, and it adds no service that can fail.
3. The other choice is a prompt registry.
4. This is a service that stores prompts outside your code.
5. Take one when people outside engineering must change prompts without a new release.
6. A registry also needs access control and tests of its own.

### 19. Two rules for both places

**Picture:** The app writes the version in its log. No secrets in the prompt. The closed store.

1. In both cases, the running app logs which version it used.
2. And in both cases, keep secrets and customer data out of the prompt.
3. Remember also the closed service.
4. A store that one company owns can go away.
5. Keep your prompts in a place that you control.

### 20. Copy, test, switch

**Picture:** The way of a change in one line: builder, new version, golden set, switch, log. Then the task.

1. One word broke the pager of Sam.
2. To change a live prompt safely, you treat it like code.
3. Give each prompt one builder function in your repo.
4. Never edit the live version.
5. Make a new one, and let the golden set decide.
6. Log the version and the hash with every call.
7. Now go to the task on the page.
8. Delete one rule from the prompt, run the golden check, and find the case that fails.
