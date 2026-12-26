# Prompt templates and versions: storyboard

**Claim:** Treat a prompt like code: change a copy, test it on saved tickets, switch, and keep the old version.

**The idea:** Sam is on call, and an alarm names a payment that does not exist. Somebody took one rule out of the live prompt. The recipe card on the fridge comes one time, near the start: Sam changed the only card, and the old amount was gone. After that, the story is only the work: the prompt moves into the repo, each call logs its version, and a shorter version four goes through a pull request, a golden set and a switch in the config.

| Real thing | In the story |
|---|---|
| The live version of the prompt | The card on the fridge |
| A new version | The second card, number four |
| The golden set | Bread, rolls and pizza from one dough |
| The old version in the repo | Card three in the drawer |

## Where the comparison stops

1. The same card gives almost the same bread each time. A model can give another reply for the same prompt, so each ticket runs three times.
2. The amounts on the card are examples. The replies, the hashes and the counts are from real runs of qwen3.5:4b on a laptop. Twelve runs are a small test. Over all our runs, the reference for the ticket about the login was wrong in 6 of 17 replies of version 4, and in 1 of 15 of version 3.
3. The model can make this mistake with the rule too, but much less often.
4. The settings page, the pull request and the names are examples.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One rule less, a wrong message |  | 44 s |
| 2 | The right form, the wrong fact |  | 38 s |
| 3 | Three questions with no answer |  | 26 s |
| 4 | The only recipe card |  | 28 s |
| 5 | A second card |  | 25 s |
| 6 | The same steps for a prompt |  | 26 s |
| 7 | The prompt moves into the repo |  | 31 s |
| 8 | Fill all slots one time |  | 32 s |
| 9 | An empty slot must stop the code |  | 24 s |
| 10 | The version and the hash in the log |  | 31 s |
| 11 | Change a copy, not the live text |  | 31 s |
| 12 | Saved tickets with the right answer |  | 30 s |
| 13 | The test stops version four |  | 28 s |
| 14 | Repair, switch, and a way back |  | 31 s |
| 15 | When do you need all this? |  | 31 s |
| 16 | Dos and don’ts |  | 48 s |
| 17 | The whole picture, and your turn |  | 37 s |

Total: about 9:00.

### 1. One rule less, a wrong message

**Picture:** Sam at night in the kitchen, and on the phone an alarm with three fields: the payment number is app, and this payment does not exist. Behind the scene, the prompt with its four rules: one rule falls out and is gone, and there is no old copy. Then three versions stand one behind the other, and version two with all its rules comes back to the front.

1. At night, an alarm of the app wakes Sam, a developer. It says: check payment number app.
2. No payment has such a number. Sam looks for nothing, and a customer waits.
3. An AI model writes these alarms. A text with rules tells it how: this text is the prompt.
4. That day, somebody took out one rule: if a fact is missing, write the word unknown.
5. So the model made up a number. No test stopped it, and the old text is gone.
6. Prompt versions prevent this. Each change is a new copy with a number, and the old one stays.
7. In this video, you see how to keep prompts as code, test each change, and go back.

### 2. The right form, the wrong fact

**Picture:** The ticket of the customer, the reply of the model with three fields, the log line with status ok, and the settings page with only one text.

1. The next morning, Sam looks at the case. The app pays bills, and the customer wrote a ticket.
2. This ticket was short: I cannot log in to the app at all.
3. The model fills three fields for the alarm: the issue, the amount and the payment number.
4. The ticket has no amount, and the model wrote unknown. But for the number, it wrote app.
5. The log, the list of all calls of the app, shows no error, because the reply has the right form.
6. The prompt is on a settings page. Sam opens it, and he finds one text with no history.

### 3. Three questions with no answer

**Picture:** Three questions of Sam as rows. Each one has an empty answer: the log, the test, the old text.

1. Sam has three questions now. Which prompt made this reply? The log does not say it.
2. What else did the change break? Nobody ran a test.
3. What was the old text? The settings page keeps no copy.
4. For code, his team has an answer to each of these questions.
5. A prompt can change the app as much as code can, so it needs the same care.

### 4. The only recipe card

**Picture:** The kitchen of Sam with one card on the fridge. He changes the water. The bread is good, the pizza sticks, the old amount is gone.

1. Sam knows this from his kitchen. One card on the fridge has the recipe for his dough.
2. From this dough, he bakes bread, rolls and pizza.
3. One day the bread is too dry, so he writes a new amount of water on the card.
4. The next bread is good, but now the pizza dough sticks to the table.
5. And he cannot go back, because the old amount is gone from the card.

### 5. A second card

**Picture:** Card three on the fridge, card four on the table. Bread, rolls and pizza from card four. The fridge and the drawer.

1. The next time, Sam writes a number on the card: three. This card stays on the fridge.
2. He makes a second card with the number four, and he changes the water only there.
3. Then he bakes all three with card four: bread, rolls and pizza.
4. Only when all three are good, card four goes on the fridge, and card three goes into a drawer.

### 6. The same steps for a prompt

**Picture:** A table: each part of the kitchen and its partner in the software.

1. Now put the prompt in the place of the recipe. The card on the fridge is the live version.
2. The second card is a new version, a copy with its own number.
3. Bread, rolls and pizza are a golden set: saved cases that you run again after each change.
4. And the drawer is your repo: the folder where a tool with the name git keeps each old text.

### 7. The prompt moves into the repo

**Picture:** The file ticket_summary.py in the editor. A solid block with the rules and a block with the ticket join to the finished prompt.

1. Sam writes the lost rule again. Then the prompt gets a new home: a file in the repo.
2. The file has the fixed text, a version number and one function, the prompt builder.
3. The builder takes a ticket, and it returns the finished prompt.
4. The fixed rules come first, and the ticket comes last.
5. An empty ticket stops right here, before any call to the model.
6. And each change of this file is now visible in a pull request.

### 8. Fill all slots one time

**Picture:** A solid plate with two slots. The words of the customer and the account number drop in. A second pass changes the words of the customer.

1. Sam uses a function. Other teams keep the prompt as a text file with slots, a prompt template.
2. A slot is a name in braces, such as ticket or language. Your code fills it for each call.
3. Now a customer types the name of a slot into the ticket: account number.
4. If your code fills the text two times, the second pass puts a real account number there.
5. So fill all slots in one pass. Then the words of the customer stay as they are.

### 9. An empty slot must stop the code

**Picture:** The plate with one empty slot. Without a check, the prompt with the hole goes to the model. With a check, the terminal shows the real error.

1. And what if your code forgets one slot, for example the language?
2. Then the model gets a prompt with a hole in it, and no error comes.
3. So let the code look for empty slots before the call.
4. It stops, and it names the slot that has no value: language.
5. A loud error is better than a strange prompt.

### 10. The version and the hash in the log

**Picture:** One log line with its fields. The text goes into the hash, one word changes, and the hash is another one.

1. Now each call writes one line into the log of the app.
2. It has the name of the prompt, the version, the model and a hash.
3. A hash is a short code that a program calculates from a text.
4. Change one word in the prompt, and the hash is another one.
5. So the hash finds an edit, also when somebody forgets to change the version number.
6. With this line, each reply leads you to the exact text that made it.

### 11. Change a copy, not the live text

**Picture:** Version three stays in the rack. A copy with the number four comes next to it, and one rule changes. The pull request shows the two lines.

1. Some time later, a teammate wants shorter alarms, because the screen of a phone is small.
2. Now nobody touches version three. The teammate copies it to version four, and changes the copy.
3. The long sentence about missing facts goes out, and two new words come in: be concise.
4. Then the teammate opens a pull request, a page on GitHub where others check a change first.
5. The change looks small and good. Nobody can see in the text what it will break.

### 12. Saved tickets with the right answer

**Picture:** The four tickets of the golden set as a table: the ticket, the amount, the reference. The check in code.

1. For this, the team has a golden set: four saved tickets, each with the right amount and reference.
2. The first ticket has both facts, and two tickets have only one of them.
3. The last one has no fact at all: I cannot log in. The right answer is unknown, two times.
4. A short program sends each ticket to the model, and compares the fields.
5. The replies of a model vary, so each ticket runs three times. That makes twelve runs.

### 13. The test stops version four

**Picture:** The check in the pull request, twelve runs as squares for version three and version four, and the failed ticket.

1. GitHub starts this test for each pull request that changes a prompt.
2. Version three passes eleven of twelve runs. The team asks for ninety percent, so this is enough.
3. Version four passes only ten.
4. The report names the ticket that failed two times: I cannot log in. The number is app again.
5. This is the fault of that night. But now the check is red, and the change cannot go live.

### 14. Repair, switch, and a way back

**Picture:** The rack with version three and version four. The rule comes back, the check is green, the live sign moves to version four, and it can go back.

1. The teammate puts the sentence back. For a short alarm, the issue now gets ten words, not fifteen.
2. The test runs again: eleven of twelve, and the check is green.
3. Sam approves it, but the app still runs version three.
4. One line in the config, the settings file, now switches a few customers to version four.
5. The alarms are good, so all customers get it. Version three stays in the repo.
6. If something goes wrong, the same line switches back.

### 15. When do you need all this?

**Picture:** Three questions, each with its answer: try an idea, an app in production, people who do not write code.

1. Do you try an idea alone, in a chat window? Then you need no version and no test.
2. Does your app send this prompt each day? Then it needs the repo, a version and a golden set.
3. Must people who write no code change it? Then use a prompt registry.
4. This is a service that keeps prompts and versions outside your code. Langfuse is one example.
5. It needs the same tests, and a rule for who can change the live version.

### 16. Dos and don’ts

**Picture:** Two columns with four rules each.

1. Four rules help you here. Give each prompt one file and one builder, so that everybody finds it.
2. Log the version and the hash with each call, so that you can explain each reply.
3. Run the golden set after each change of the prompt, and also after a change of the model.
4. Read the runs that fail, because sometimes the test is wrong, and not the prompt.
5. And do not edit the live text. Without the old copy, you have no way back.
6. Do not take a rule out only because it looks long. Test it first.
7. Do not put passwords or customer data into a prompt, because people copy prompts.
8. And do not leave the only copy with one company. Open AI closed its store for prompts.

### 17. The whole picture, and your turn

**Picture:** The way of a change: file, copy, golden set, switch, log. Then the three things to do.

1. Look at the whole way one more time. The prompt is a file in the repo, with a version number.
2. A change is a new copy, and the golden set tests it.
3. A line in the config makes it live, and the log shows which version made each reply.
4. If the alarm rings again, Sam knows the text, the test and the way back.
5. Now take one prompt out of your own code, and give it a file and a version number.
6. Then save three real inputs with the right answers, and run them before your next change.
