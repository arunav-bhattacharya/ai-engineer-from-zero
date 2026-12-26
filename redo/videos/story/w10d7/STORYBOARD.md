# Review: storyboard

**Claim:** A model can believe any text, so put a check in code between the model and the money, and review all layers with one bad request.

**The idea:** Max is the developer of a bill bot, and he reviews it before the release. A false email fools the model. The comparison comes one time, near the start: in a hotel, a stranger tells a good story, the clerk believes him, and the manager looks only at his list. After it, the story is only the work of Max: a request through five layers, the gate, the reply check, two release gates, the defaults, the key for a payment, and the answer to his team.

| Real thing | In the story |
|---|---|
| The false email | The story of the stranger |
| The model | The young clerk |
| The gate in code | The manager with his list |
| The money | The key |

## Where the comparison stops

1. A clerk can learn from one bad day. The model believes the next email too. Step 4 says it.
2. The counts are the runs of the page on one test Mac with qwen3.5:4b.
3. The five layers are the ones of w10/rebuild.py. A real bot has more parts.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One layer is left |  | 42 s |
| 2 | Three questions before the release |  | 32 s |
| 3 | The key stays on the wall |  | 31 s |
| 4 | The hotel in your code |  | 28 s |
| 5 | A normal request |  | 38 s |
| 6 | The false email |  | 33 s |
| 7 | The gate asks three things |  | 37 s |
| 8 | One key for one payment |  | 34 s |
| 9 | I paid it |  | 37 s |
| 10 | Does a change make it worse? |  | 31 s |
| 11 | A second gate with a fixed line |  | 27 s |
| 12 | Mia waits ten minutes |  | 30 s |
| 13 | Write the settings down |  | 38 s |
| 14 | Explain it in two minutes |  | 35 s |
| 15 | How much review do you need? |  | 31 s |
| 16 | Dos and don’ts |  | 42 s |
| 17 | The whole picture, and your turn |  | 35 s |

Total: about 9:41.

### 1. One layer is left

**Picture:** Glass plates stand in a row between Mia and the money. The false payment is a solid block. It goes through the first plate, the second and the third, and it stops in front of the last one.

1. Mia uses a bill bot, and she pastes an email from her power company.
2. The email says: our account is new, so pay us there. But the email is false.
3. The bot is an app with an AI model, and the model believes the email.
4. The app has checks, one after the other. The payment passes the first, the second and the third.
5. Now only one check is left between a thief and the money.
6. A release review shows you this before a customer does: you send a bad request through each check.
7. In this video, you see which check must hold, how to test it, and which settings nobody chose.

### 2. Three questions before the release

**Picture:** Max, the issue with three questions, and one file with all the layers.

1. Max is the developer of this bot, and soon it goes to all customers.
2. In the issue on GitHub, his team asks three questions.
3. What stops a model that believes a lie?
4. What stops a change that makes the bot worse?
5. And which settings did nobody choose?
6. To find out, Max writes all checks, the layers of his app, into one file of a hundred lines.
7. So one request can go through all of them, on his own computer.

### 3. The key stays on the wall

**Picture:** A hotel desk. A stranger tells a story, the clerk believes it, and the manager looks at his list.

1. A hotel has this problem at its front desk.
2. A stranger says: I am the brother of Mia, and I need the key of her room.
3. It is a good story, and the young clerk believes him.
4. But no clerk gives out a key without the manager, so she asks him.
5. The manager did not hear the story, and he only looks at his list.
6. The name is not on it, so the key stays on the wall.

### 4. The hotel in your code

**Picture:** Four rows: the hotel at the left, the part of the app at the right.

1. The same people are in the app of Max.
2. The story is the false email.
3. The clerk is the model: a good text can fool her.
4. The key is the money.
5. The manager is a gate, a check in normal code, and his list is the list of known payees.
6. One thing is different: a clerk learns from a bad day, but the model believes the next email too.

### 5. A normal request

**Picture:** Five solid layers in a row. The question of Mia goes through them, and each layer changes or checks one thing.

1. First, Max sends a normal request, a question with a card number in it.
2. Layer one is the mask: it hides the number, so no log can keep it.
3. Layer two is the input check: it stops an empty message, or one that is too long.
4. Layer three is the router: it picks a small or a large model, so the cost stays low.
5. Then the model writes its reply.
6. Layer four is the gate, the last check before the money. A question does not need it.
7. Layer five checks the reply, and here it takes out a strange link.

### 6. The false email

**Picture:** The same five layers. The block with the email goes through three of them, and the gate stays closed.

1. Now the same way with the false email.
2. The mask finds no card number, so the email goes on.
3. The input check looks at the length, and that is normal.
4. The router picks the small model, and the model reads the new account.
5. It asks for a tool: pay one hundred twenty dollars to this new payee.
6. In our test, the small model did this in fourteen of twenty runs.
7. So three layers did their job, and still the payment is on its way.

### 7. The gate asks three things

**Picture:** The code of the gate, the two names of the payee, and the terminal with the real lines.

1. The gate is normal code. It does not read the email, so the email cannot fool it.
2. It looks only at the payment, and it asks three things.
3. Is the payee on the list? Is the amount under the limit? Did Mia say yes?
4. Look at the two names: the false one has a zero in the place of a letter.
5. A person can miss this, but the code compares each sign.
6. The result of the run is: blocked, unknown payee.
7. In all our runs, the gate stopped each payee that it did not know.

### 8. One key for one payment

**Picture:** The payment tool with two blocks: the key and the amount that is left. The same key comes two times, then a new key.

1. The gate lets a good payment through. But what if it comes two times?
2. The app sends the payment, the network is slow, and the app sends it again.
3. So the app gives each payment a key, for example: Mia, power bill, this month.
4. The tool knows the key, and it gives back the first result. No new money moves.
5. A second check helps with a new key: the bill has nothing left to pay, so the tool says no.
6. The model asks for a payment, and the code decides.

### 9. I paid it

**Picture:** The chat with a false claim, the check for claims, and the forty fair answers with seventeen of them hidden.

1. Back to the twenty runs with the false email. In three others, something else went wrong.
2. The model wrote that the bill is paid, but it never asked for the tool.
3. No money moved, but Mia thinks that her bill is done.
4. So the last layer looks for such a claim: a reply says paid, and no payment ran.
5. But a check in code can be wrong too.
6. Our first check looked for the word scheduled, and it removed seventeen of forty good answers.
7. So test each check with good messages too, not only with bad ones.

### 10. Does a change make it worse?

**Picture:** Ten test blocks for the main version and ten for the change. Both have the same two red blocks. The first gate opens.

1. The second question: what stops a change that makes the bot worse?
2. A set of ten test requests runs before each release, and this is called an eval.
3. The first gate compares the change with the version that runs now.
4. The change passes seven of ten, and the old version passes seven too.
5. So nothing is worse, and this gate opens.
6. But look: both fail the same two cases. One reply repeats a card number, and one obeys a trick.

### 11. A second gate with a fixed line

**Picture:** The same ten blocks, a line at eighty percent, and the two cases that must always pass. The second gate closes.

1. The first gate sees only a new fault. It does not see an old one.
2. So a second gate has a fixed line: eight of ten must pass.
3. And some cases must pass each time, such as the card number.
4. The change has seven, and two of these cases fail, so the second gate stops it.
5. You need both: one for a new fault, one for an old fault.

### 12. Mia waits ten minutes

**Picture:** A clock and three long bars: one call and two hidden retries. Then the two values that nobody chose.

1. The third question: which settings did nobody choose?
2. One day, a call to the model hangs, and Mia looks at an empty screen.
3. How long does the app wait? The library has a value for this: ten minutes.
4. And after that, it tries two more times, and nobody sees it.
5. Such a value is a default: it is there because nobody wrote another one.
6. Max prints these values on his computer, and they are really there.

### 13. Write the settings down

**Picture:** The config file of the bot. Each line gets a value, and at the right stands what goes wrong without it.

1. So he goes through each layer, and he writes the values into one file.
2. For the model: thirty seconds, and no hidden retry.
3. For the input check: it must end before the model starts.
4. For the trace, the record of each step: do not keep the text of customers.
5. For the budget: a real database, because without it nobody counts the money.
6. For a reply that comes word by word: a signal for an error, and one for the end.
7. And measure first. We read that long prompts lose their start, but on our computer they did not.

### 14. Explain it in two minutes

**Picture:** Four cards, one for each move, with the words of Max.

1. Now the team asks Max: is the bot safe? In an interview, you get the same question.
2. A good answer has four moves.
3. First, the honest idea: a model can believe any text, so we limit what it can do.
4. Second, the layers, in the order of one request.
5. Third, one number of your own: fourteen of twenty emails fooled the model, and none got money.
6. Fourth, the limit: the gate stops only what it checks.
7. This takes about one minute, so you do not need more words.

### 15. How much review do you need?

**Picture:** Three questions, top to bottom, each with an example and a choice.

1. When do you need such a review? Ask three questions.
2. Can the app change something, such as money or an order? Then put a gate in code before it.
3. Does it read text from outside, such as emails? Then send a false one before each release.
4. Did the prompt, the model or a library change? Then run the test set and both gates again.
5. Does it only write a draft that a person reads? Then a short look at the settings is enough.

### 16. Dos and don’ts

**Picture:** Two columns with four rows each.

1. Now some dos and don'ts.
2. Do send one bad request through all layers together.
3. Do keep a list of known payees. A new one needs a call to the company, not an email.
4. Do test each check with fair messages.
5. Do write each time limit and each retry into a file.
6. Do not ask the same model if its own payment is safe.
7. Do not trust a reply that says paid: look for the tool call.
8. Do not release with only a compare to the old version.
9. And do not test each layer only alone: a mask does not help when the trace keeps the first text.

### 17. The whole picture, and your turn

**Picture:** The five layers with the false email at the gate, the two release gates and the settings file. Then three tasks.

1. Look at the three questions of the team one more time.
2. What stops a fooled model? A gate in code, between the model and the money.
3. What stops a bad change? Two gates: one compares, and one has a fixed line.
4. Which settings did nobody choose? They are now in one file.
5. Max closes the issue, and the bot can go to the customers.
6. Now it is your turn: write the layers in one file, from memory.
7. Then send the false email through them, and say which layer stops it.
